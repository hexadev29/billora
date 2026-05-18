import {
  BadRequestException,
  Injectable,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateStockLedgerEntryDto } from './dto/create-stock-ledger-entry.dto';

type MovementType = 'stock_in' | 'stock_out' | 'transfer';

@Injectable()
export class StockLedgerService {
  constructor(private prisma: PrismaService) {}

  private normalizeMovementType(value?: string): MovementType {
    if (value === 'stock_in' || value === 'stock_out' || value === 'transfer') {
      return value;
    }

    throw new BadRequestException('Invalid movement type.');
  }

  private normalizeLines(lines: CreateStockLedgerEntryDto['lines']) {
    if (!Array.isArray(lines) || lines.length === 0) {
      throw new BadRequestException('At least one stock ledger line is required.');
    }

    const normalizedLines = lines
      .map((line) => ({
        productCode: line.productCode?.trim(),
        quantity: Math.max(0, Math.floor(Number(line.quantity ?? 0))),
      }))
      .filter((line) => line.productCode && line.quantity > 0);

    if (normalizedLines.length === 0) {
      throw new BadRequestException(
        'At least one valid stock ledger line is required.',
      );
    }

    return normalizedLines;
  }

  async getStockLedger(
    page = 0,
    size = 100,
    q?: string,
    movementType?: string,
    from?: string,
    to?: string,
  ) {
    const safePage = Number.isFinite(page) && page >= 0 ? Math.floor(page) : 0;
    const safeSize = Number.isFinite(size) && size > 0 ? Math.floor(size) : 100;
    const search = q?.trim();
    const normalizedMovementType =
      movementType?.trim() &&
      ['stock_in', 'stock_out', 'transfer'].includes(movementType.trim())
        ? movementType.trim()
        : undefined;

    const andFilters: Prisma.StockLedgerEntryWhereInput[] = [];

    if (normalizedMovementType) {
      andFilters.push({ movementType: normalizedMovementType });
    }

    if (from) {
      andFilters.push({ date: { gte: from } });
    }

    if (to) {
      andFilters.push({ date: { lte: to } });
    }

    if (search) {
      andFilters.push({
        OR: [
          { productCode: { contains: search, mode: 'insensitive' as const } },
          { productName: { contains: search, mode: 'insensitive' as const } },
          { reference: { contains: search, mode: 'insensitive' as const } },
          { store: { contains: search, mode: 'insensitive' as const } },
        ],
      });
    }

    const where = andFilters.length > 0 ? { AND: andFilters } : undefined;

    const [content, totalElements] = await Promise.all([
      this.prisma.stockLedgerEntry.findMany({
        where,
        orderBy: [{ date: 'desc' }, { createdAt: 'desc' }],
        skip: safePage * safeSize,
        take: safeSize,
      }),
      this.prisma.stockLedgerEntry.count({ where }),
    ]);

    return {
      content,
      page: safePage,
      size: safeSize,
      totalElements,
      totalPages: Math.max(1, Math.ceil(totalElements / safeSize)),
    };
  }

  async createStockLedgerEntry(dto: CreateStockLedgerEntryDto) {
    const movementType = this.normalizeMovementType(dto.movementType);
    const normalizedLines = this.normalizeLines(dto.lines);
    const reference = dto.reference?.trim();

    if (!dto.date?.trim()) {
      throw new BadRequestException('Date is required.');
    }

    if (!reference) {
      throw new BadRequestException('Reference is required.');
    }

    if (movementType === 'transfer') {
      const fromStore = dto.fromStore?.trim();
      const toStore = dto.toStore?.trim();

      if (!fromStore || !toStore) {
        throw new BadRequestException(
          'From store and to store are required for transfers.',
        );
      }

      if (fromStore === toStore) {
        throw new BadRequestException(
          'Transfer source and destination stores must be different.',
        );
      }
    } else if (!dto.store?.trim()) {
      throw new BadRequestException('Store is required.');
    }

    const products = await this.prisma.product.findMany({
      where: {
        productCode: {
          in: normalizedLines.map((line) => line.productCode!),
        },
      },
      select: {
        productCode: true,
        name: true,
      },
    });

    const productMap = new Map(
      products.map((product) => [product.productCode, product]),
    );

    const unresolvedProduct = normalizedLines.find(
      (line) => !productMap.has(line.productCode!),
    );

    if (unresolvedProduct) {
      throw new BadRequestException(
        `Product ${unresolvedProduct.productCode} was not found.`,
      );
    }

    const rows =
      movementType === 'transfer'
        ? normalizedLines.flatMap((line) => {
            const product = productMap.get(line.productCode!)!;
            return [
              {
                date: dto.date.trim(),
                productCode: line.productCode!,
                productName: product.name,
                movementType,
                quantity: -line.quantity,
                reference: `${reference} (out)`,
                store: dto.fromStore!.trim(),
                note: dto.note?.trim() || null,
              },
              {
                date: dto.date.trim(),
                productCode: line.productCode!,
                productName: product.name,
                movementType,
                quantity: line.quantity,
                reference: `${reference} (in)`,
                store: dto.toStore!.trim(),
                note: dto.note?.trim() || null,
              },
            ];
          })
        : normalizedLines.map((line) => {
            const product = productMap.get(line.productCode!)!;
            return {
              date: dto.date.trim(),
              productCode: line.productCode!,
              productName: product.name,
              movementType,
              quantity: movementType === 'stock_out' ? -line.quantity : line.quantity,
              reference,
              store: dto.store!.trim(),
              note: dto.note?.trim() || null,
            };
          });

    await this.prisma.stockLedgerEntry.createMany({
      data: rows,
    });

    return {
      success: true,
      message: 'Stock ledger entry created successfully.',
      rowsCreated: rows.length,
    };
  }
}
