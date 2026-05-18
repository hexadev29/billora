import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

function monthLabel(offset: number) {
  const date = new Date();
  date.setMonth(date.getMonth() + offset);
  return date.toLocaleDateString('en-US', { month: 'short' });
}

@Injectable()
export class ReportsService {
  constructor(private prisma: PrismaService) {}

  async getSummary() {
    const [invoices, products, stores] = await Promise.all([
      this.prisma.invoice.findMany({
        include: {
          lines: true,
          store: true,
        },
      }),
      this.prisma.product.findMany(),
      this.prisma.storeProfile.findMany(),
    ]);

    const productCostByCode = new Map(
      products.map((product) => [product.productCode, product.costPrice]),
    );

    const invoiceProfit = (invoice: (typeof invoices)[number]) =>
      invoice.lines.reduce((sum, line) => {
        const unitCost = line.sku ? (productCostByCode.get(line.sku) ?? 0) : 0;
        const lineSubtotal = line.quantity * line.unitPrice;
        const lineDiscount = (lineSubtotal * line.discountRate) / 100;
        const taxable = Math.max(0, lineSubtotal - lineDiscount);
        return sum + (taxable - unitCost * line.quantity);
      }, 0);

    const salesOverviewData = Array.from({ length: 4 }, (_, index) => {
      const start = new Date();
      start.setDate(start.getDate() - (3 - index) * 7);
      const end = new Date(start);
      end.setDate(end.getDate() + 6);
      const startKey = start.toISOString().slice(0, 10);
      const endKey = end.toISOString().slice(0, 10);
      const sales = invoices
        .filter((invoice) => invoice.issueDate >= startKey && invoice.issueDate <= endKey)
        .reduce((sum, invoice) => sum + invoice.total, 0);

      return {
        name: `Week ${index + 1}`,
        sales,
      };
    });

    const salesOverviewMax = Math.max(600000, ...salesOverviewData.map((item) => item.sales));
    const salesOverviewYTicks = Array.from({ length: 5 }, (_, index) =>
      Math.round((salesOverviewMax / 4) * index),
    );

    const profitTrendsData = Array.from({ length: 6 }, (_, index) => {
      const monthOffset = index - 5;
      const date = new Date();
      date.setMonth(date.getMonth() + monthOffset);
      const month = date.getMonth();
      const year = date.getFullYear();

      const profit = invoices
        .filter((invoice) => {
          const invoiceDate = new Date(invoice.issueDate);
          return (
            invoiceDate.getMonth() === month &&
            invoiceDate.getFullYear() === year
          );
        })
        .reduce((sum, invoice) => sum + invoiceProfit(invoice), 0);

      return {
        month: monthLabel(monthOffset),
        profit,
      };
    });

    const storePerformanceData = stores.map((store) => {
      const storeSales = invoices
        .filter((invoice) => invoice.storeId === store.id)
        .reduce((sum, invoice) => sum + invoice.total, 0);

      return {
        name: store.name,
        value: storeSales,
      };
    });

    const topSellingMap = new Map<string, number>();
    for (const invoice of invoices) {
      for (const line of invoice.lines) {
        const current = topSellingMap.get(line.description) ?? 0;
        topSellingMap.set(line.description, current + line.quantity * line.unitPrice);
      }
    }

    const topSellingProducts = Array.from(topSellingMap.entries())
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);

    return {
      salesOverviewData,
      salesOverviewYTicks,
      profitTrendsData,
      storePerformanceData,
      topSellingProducts,
    };
  }
}
