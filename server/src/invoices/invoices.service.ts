import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { UpdateInvoiceDto } from './dto/update-invoice.dto';

type InvoiceLineInput = {
  sku?: string | null;
  description?: string;
  quantity?: number;
  unitPrice?: number;
  discountRate?: number;
  taxRate?: number;
};

@Injectable()
export class InvoicesService {
  constructor(private prisma: PrismaService) {}

  private normalizeInvoiceLines(lines: InvoiceLineInput[] | undefined) {
    if (!Array.isArray(lines) || lines.length === 0) {
      throw new BadRequestException('At least one invoice line is required.');
    }

    const normalizedLines = lines
      .map((line) => {
        const quantity = Math.max(0, Number(line.quantity ?? 0));
        const unitPrice = Math.max(0, Number(line.unitPrice ?? 0));
        const discountRate = Math.min(
          100,
          Math.max(0, Number(line.discountRate ?? 0)),
        );
        const taxRate = Math.min(100, Math.max(0, Number(line.taxRate ?? 0)));

        const lineSubtotal = quantity * unitPrice;
        const lineDiscount = (lineSubtotal * discountRate) / 100;
        const taxable = Math.max(0, lineSubtotal - lineDiscount);
        const lineTax = (taxable * taxRate) / 100;

        return {
          sku: line.sku?.trim() || null,
          description: line.description?.trim(),
          quantity,
          unitPrice,
          discountRate,
          taxRate,
          lineSubtotal,
          lineDiscount,
          lineTax,
        };
      })
      .filter((line) => line.description && line.quantity > 0);

    if (normalizedLines.length === 0) {
      throw new BadRequestException(
        'At least one valid invoice line is required.',
      );
    }

    return normalizedLines;
  }

  private calculateInvoiceTotals(
    lines: ReturnType<InvoicesService['normalizeInvoiceLines']>,
    invoiceDiscountRateInput?: number,
    shippingFeeInput?: number,
  ) {
    const subtotal = lines.reduce((sum, line) => sum + line.lineSubtotal, 0);
    const lineDiscountTotal = lines.reduce(
      (sum, line) => sum + line.lineDiscount,
      0,
    );
    const taxTotal = lines.reduce((sum, line) => sum + line.lineTax, 0);

    const invoiceDiscountRate = Math.min(
      100,
      Math.max(0, Number(invoiceDiscountRateInput ?? 0)),
    );
    const shippingFee = Math.max(0, Number(shippingFeeInput ?? 0));

    const invoiceDiscount =
      (Math.max(0, subtotal - lineDiscountTotal) * invoiceDiscountRate) / 100;

    const total =
      Math.max(0, subtotal - lineDiscountTotal - invoiceDiscount) +
      taxTotal +
      shippingFee;

    return {
      subtotal,
      lineDiscountTotal,
      taxTotal,
      invoiceDiscountRate,
      shippingFee,
      invoiceDiscount,
      total,
    };
  }

  async createInvoice(dto: CreateInvoiceDto) {
    if (!dto.customerName?.trim()) {
      throw new BadRequestException('Customer name is required.');
    }

    if (!dto.invoiceNo?.trim()) {
      throw new BadRequestException('Invoice number is required.');
    }


    if (!Array.isArray(dto.lines) || dto.lines.length === 0) {
      throw new BadRequestException('At least one invoice line is required.');
    }

    const normalizedLines = this.normalizeInvoiceLines(dto.lines);
    const {
      subtotal,
      lineDiscountTotal,
      taxTotal,
      invoiceDiscountRate,
      shippingFee,
      invoiceDiscount,
      total,
    } = this.calculateInvoiceTotals(
      normalizedLines,
      dto.invoiceDiscountRate,
      dto.shippingFee,
    );

    return this.prisma.invoice.create({
      data: {
        invoiceNo: dto.invoiceNo,
        status: dto.status ?? 'draft',
        storeId: dto.storeId ?? null,
        currency: dto.currency ?? 'AED',
        issueDate: dto.issueDate,
        dueDate: dto.dueDate ?? null,
        paymentTerms: dto.paymentTerms ?? null,
        customerName: dto.customerName.trim(),
        customerEmail: dto.customerEmail?.trim() || null,
        customerPhone: dto.customerPhone?.trim() || null,
        customerTRN: dto.customerTRN?.trim() || null,
        billingAddress: dto.billingAddress?.trim() || null,
        notes: dto.notes?.trim() || null,
        internalNotes: dto.internalNotes?.trim() || null,
        shippingFee,
        invoiceDiscountRate,
        subtotal,
        lineDiscountTotal,
        invoiceDiscount,
        taxTotal,
        total,
        lines: {
          create: normalizedLines.map((line) => ({
            sku: line.sku,
            description: line.description!,
            quantity: line.quantity,
            unitPrice: line.unitPrice,
            discountRate: line.discountRate,
            taxRate: line.taxRate,
          })),
        },
      },
      include: {
        lines: true,
      },
    });
  }

  async updateInvoice(invoiceNo: string, dto: UpdateInvoiceDto) {
    const existingInvoice = await this.getInvoiceByInvoiceNo(invoiceNo);
    const nextCustomerName =
      dto.customerName !== undefined
        ? dto.customerName.trim()
        : existingInvoice.customerName;

    if (!nextCustomerName) {
      throw new BadRequestException('Customer name is required.');
    }

    const normalizedLines = this.normalizeInvoiceLines(
      dto.lines ?? existingInvoice.lines,
    );
    const {
      subtotal,
      lineDiscountTotal,
      taxTotal,
      invoiceDiscountRate,
      shippingFee,
      invoiceDiscount,
      total,
    } = this.calculateInvoiceTotals(
      normalizedLines,
      dto.invoiceDiscountRate ?? existingInvoice.invoiceDiscountRate,
      dto.shippingFee ?? existingInvoice.shippingFee,
    );

    return this.prisma.invoice.update({
      where: { invoiceNo },
      data: {
        status: dto.status ?? existingInvoice.status,
        storeId:
          dto.storeId !== undefined ? dto.storeId || null : existingInvoice.storeId,
        currency: dto.currency ?? existingInvoice.currency,
        issueDate: dto.issueDate ?? existingInvoice.issueDate,
        dueDate:
          dto.dueDate !== undefined ? dto.dueDate || null : existingInvoice.dueDate,
        paymentTerms:
          dto.paymentTerms !== undefined
            ? dto.paymentTerms || null
            : existingInvoice.paymentTerms,
        customerName: nextCustomerName,
        customerEmail:
          dto.customerEmail !== undefined
            ? dto.customerEmail.trim() || null
            : existingInvoice.customerEmail,
        customerPhone:
          dto.customerPhone !== undefined
            ? dto.customerPhone.trim() || null
            : existingInvoice.customerPhone,
        customerTRN:
          dto.customerTRN !== undefined
            ? dto.customerTRN.trim() || null
            : existingInvoice.customerTRN,
        billingAddress:
          dto.billingAddress !== undefined
            ? dto.billingAddress.trim() || null
            : existingInvoice.billingAddress,
        notes:
          dto.notes !== undefined ? dto.notes.trim() || null : existingInvoice.notes,
        internalNotes:
          dto.internalNotes !== undefined
            ? dto.internalNotes.trim() || null
            : existingInvoice.internalNotes,
        shippingFee,
        invoiceDiscountRate,
        subtotal,
        lineDiscountTotal,
        invoiceDiscount,
        taxTotal,
        total,
        lines: {
          deleteMany: {},
          create: normalizedLines.map((line) => ({
            sku: line.sku,
            description: line.description!,
            quantity: line.quantity,
            unitPrice: line.unitPrice,
            discountRate: line.discountRate,
            taxRate: line.taxRate,
          })),
        },
      },
      include: {
        lines: true,
        store: true,
      },
    });
  }

  async getInvoices(page = 0, size = 100, q?: string) {
    const safePage = Number.isFinite(page) && page >= 0 ? Math.floor(page) : 0;
    const safeSize =
      Number.isFinite(size) && size > 0 ? Math.floor(size) : 100;
    const search = q?.trim();

    const where = search
      ? {
          OR: [
            {
              invoiceNo: {
                contains: search,
                mode: 'insensitive' as const,
              },
            },
            {
              customerName: {
                contains: search,
                mode: 'insensitive' as const,
              },
            },
            {
              status: {
                contains: search,
                mode: 'insensitive' as const,
              },
            },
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
      this.prisma.invoice.findMany({
        where,
        include: {
          lines: true,
          store: true,
        },
        orderBy: { createdAt: 'desc' },
        skip: safePage * safeSize,
        take: safeSize,
      }),
      this.prisma.invoice.count({ where }),
    ]);

    return {
      content,
      page: safePage,
      size: safeSize,
      totalElements,
      totalPages: Math.max(1, Math.ceil(totalElements / safeSize)),
    };
  }

  async getInvoiceByInvoiceNo(invoiceNo: string) {
    const invoice = await this.prisma.invoice.findUnique({
      where: { invoiceNo },
      include: { lines: true, store: true },
    });

    if (!invoice) {
      throw new NotFoundException('Invoice not found.');
    }

    return invoice;
  }

  async deleteInvoice(invoiceNo: string) {
    await this.getInvoiceByInvoiceNo(invoiceNo);

    await this.prisma.invoice.delete({
      where: { invoiceNo },
    });

    return {
      success: true,
      message: 'Invoice deleted successfully.',
    };
  }
}
