import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreatePurchaseOrderDto } from './dto/create-purchase-order.dto';
import { UpdatePurchaseOrderDto } from './dto/update-purchase-order.dto';

type PurchaseOrderLineInput = {
  productCode?: string;
  productName?: string;
  quantity?: number;
  unitCost?: number;
};

@Injectable()
export class PurchaseOrdersService {
  constructor(private prisma: PrismaService) {}

  private normalizeLines(lines: PurchaseOrderLineInput[] | undefined) {
    if (!Array.isArray(lines) || lines.length === 0) {
      throw new BadRequestException(
        'At least one purchase-order line is required.',
      );
    }

    const normalizedLines = lines
      .map((line) => {
        const quantity = Math.max(0, Number(line.quantity ?? 0));
        const unitCost = Math.max(0, Number(line.unitCost ?? 0));
        const lineTotal = quantity * unitCost;

        return {
          productCode: line.productCode?.trim(),
          productName: line.productName?.trim(),
          quantity,
          unitCost,
          lineTotal,
        };
      })
      .filter(
        (line) => line.productCode && line.productName && line.quantity > 0,
      );

    if (normalizedLines.length === 0) {
      throw new BadRequestException(
        'At least one valid purchase-order line is required.',
      );
    }

    return normalizedLines;
  }

  private calculateTotals(
    lines: ReturnType<PurchaseOrdersService['normalizeLines']>,
    shippingFeeInput?: number,
    vatRateInput?: number,
  ) {
    const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0);
    const shippingFee = Math.max(0, Number(shippingFeeInput ?? 0));
    const vatRate = Math.min(100, Math.max(0, Number(vatRateInput ?? 0)));
    const vatTotal = (subtotal * vatRate) / 100;
    const total = subtotal + vatTotal + shippingFee;

    return {
      subtotal,
      shippingFee,
      vatRate,
      vatTotal,
      total,
    };
  }

  async createPurchaseOrder(dto: CreatePurchaseOrderDto) {
    if (!dto.poNumber?.trim()) {
      throw new BadRequestException('PO number is required.');
    }

    if (!dto.supplier?.trim()) {
      throw new BadRequestException('Supplier is required.');
    }

    const normalizedLines = this.normalizeLines(dto.lines);
    const { subtotal, shippingFee, vatRate, vatTotal, total } =
      this.calculateTotals(normalizedLines, dto.shippingFee, dto.vatRate);

    return this.prisma.purchaseOrder.create({
      data: {
        poNumber: dto.poNumber.trim(),
        status: dto.status ?? 'draft',
        supplier: dto.supplier.trim(),
        storeId: dto.storeId ?? null,
        createdDate: dto.createdDate,
        expectedDate: dto.expectedDate ?? null,
        paymentTerms: dto.paymentTerms?.trim() || null,
        note: dto.note?.trim() || null,
        shippingFee,
        vatRate,
        subtotal,
        vatTotal,
        total,
        lines: {
          create: normalizedLines.map((line) => ({
            productCode: line.productCode!,
            productName: line.productName!,
            quantity: line.quantity,
            unitCost: line.unitCost,
          })),
        },
      },
      include: {
        lines: true,
        store: true,
      },
    });
  }

  async updatePurchaseOrder(poNumber: string, dto: UpdatePurchaseOrderDto) {
    const existingOrder = await this.getPurchaseOrderByNumber(poNumber);
    const nextSupplier =
      dto.supplier !== undefined ? dto.supplier.trim() : existingOrder.supplier;

    if (!nextSupplier) {
      throw new BadRequestException('Supplier is required.');
    }

    const normalizedLines = this.normalizeLines(dto.lines ?? existingOrder.lines);
    const { subtotal, shippingFee, vatRate, vatTotal, total } =
      this.calculateTotals(
        normalizedLines,
        dto.shippingFee ?? existingOrder.shippingFee,
        dto.vatRate ?? existingOrder.vatRate,
      );

    return this.prisma.purchaseOrder.update({
      where: { poNumber },
      data: {
        status: dto.status ?? existingOrder.status,
        supplier: nextSupplier,
        storeId:
          dto.storeId !== undefined ? dto.storeId || null : existingOrder.storeId,
        createdDate: dto.createdDate ?? existingOrder.createdDate,
        expectedDate:
          dto.expectedDate !== undefined
            ? dto.expectedDate || null
            : existingOrder.expectedDate,
        paymentTerms:
          dto.paymentTerms !== undefined
            ? dto.paymentTerms.trim() || null
            : existingOrder.paymentTerms,
        note: dto.note !== undefined ? dto.note.trim() || null : existingOrder.note,
        shippingFee,
        vatRate,
        subtotal,
        vatTotal,
        total,
        lines: {
          deleteMany: {},
          create: normalizedLines.map((line) => ({
            productCode: line.productCode!,
            productName: line.productName!,
            quantity: line.quantity,
            unitCost: line.unitCost,
          })),
        },
      },
      include: {
        lines: true,
        store: true,
      },
    });
  }

  async getPurchaseOrders(page = 0, size = 100, q?: string) {
    const safePage = Number.isFinite(page) && page >= 0 ? Math.floor(page) : 0;
    const safeSize = Number.isFinite(size) && size > 0 ? Math.floor(size) : 100;
    const search = q?.trim();

    const where = search
      ? {
          OR: [
            { poNumber: { contains: search, mode: 'insensitive' as const } },
            { supplier: { contains: search, mode: 'insensitive' as const } },
            { status: { contains: search, mode: 'insensitive' as const } },
            {
              store: {
                name: {
                  contains: search,
                  mode: 'insensitive' as const,
                },
              },
            },
          ],
        }
      : undefined;

    const [content, totalElements] = await Promise.all([
      this.prisma.purchaseOrder.findMany({
        where,
        include: {
          lines: true,
          store: true,
        },
        orderBy: { createdAt: 'desc' },
        skip: safePage * safeSize,
        take: safeSize,
      }),
      this.prisma.purchaseOrder.count({ where }),
    ]);

    return {
      content,
      page: safePage,
      size: safeSize,
      totalElements,
      totalPages: Math.max(1, Math.ceil(totalElements / safeSize)),
    };
  }

  async getPurchaseOrderByNumber(poNumber: string) {
    const purchaseOrder = await this.prisma.purchaseOrder.findUnique({
      where: { poNumber },
      include: {
        lines: true,
        store: true,
      },
    });

    if (!purchaseOrder) {
      throw new NotFoundException('Purchase order not found.');
    }

    return purchaseOrder;
  }

  async deletePurchaseOrder(poNumber: string) {
    await this.getPurchaseOrderByNumber(poNumber);

    await this.prisma.purchaseOrder.delete({
      where: { poNumber },
    });

    return {
      success: true,
      message: 'Purchase order deleted successfully.',
    };
  }
}
