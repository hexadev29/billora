import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

type ChartBucket = {
  name: string;
  sales: number;
  profit: number;
};

function startOfToday() {
  return new Date().toISOString().slice(0, 10);
}

function formatAED(value: number) {
  return `AED ${value.toLocaleString('en-AE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function dayLabel(offset: number) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return date.toLocaleDateString('en-US', { weekday: 'short' });
}

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async getSummary() {
    const today = startOfToday();
    const chartDays = Array.from({ length: 7 }, (_, index) => {
      const offset = index - 6;
      const date = new Date();
      date.setDate(date.getDate() + offset);
      return {
        key: date.toISOString().slice(0, 10),
        label: dayLabel(offset),
      };
    });

    const [
      invoices,
      products,
      purchaseOrders,
      stores,
    ] = await Promise.all([
      this.prisma.invoice.findMany({
        include: {
          lines: true,
          store: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.product.findMany(),
      this.prisma.purchaseOrder.findMany({
        include: { store: true, lines: true },
      }),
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
        const lineRevenue = taxable + (taxable * line.taxRate) / 100;
        return sum + (lineRevenue - unitCost * line.quantity);
      }, 0);

    const todayInvoices = invoices.filter((invoice) => invoice.issueDate === today);
    const totalSalesToday = todayInvoices.reduce((sum, invoice) => sum + invoice.total, 0);
    const totalProfitToday = todayInvoices.reduce((sum, invoice) => sum + invoiceProfit(invoice), 0);
    const lowStockItems = products
      .filter((product) => product.openingStock <= product.reorderLevel)
      .sort((a, b) => a.openingStock - b.openingStock)
      .slice(0, 5)
      .map((product) => ({
        name: product.name,
        sku: product.productCode,
        units: product.openingStock,
        min: product.reorderLevel,
      }));

    const pendingDeliveries = purchaseOrders.filter(
      (order) => order.status.toLowerCase() === 'pending',
    ).length;

    const recentInvoices = invoices.slice(0, 5).map((invoice) => ({
      name: invoice.customerName,
      id: invoice.invoiceNo,
      date: invoice.issueDate,
      amount: formatAED(invoice.total),
      status:
        invoice.status.toLowerCase() === 'paid'
          ? 'paid'
          : invoice.status.toLowerCase() === 'overdue'
            ? 'overdue'
            : 'pending',
    }));

    const chartData: ChartBucket[] = chartDays.map((day) => {
      const dayInvoices = invoices.filter((invoice) => invoice.issueDate === day.key);
      return {
        name: day.label,
        sales: dayInvoices.reduce((sum, invoice) => sum + invoice.total, 0),
        profit: dayInvoices.reduce((sum, invoice) => sum + invoiceProfit(invoice), 0),
      };
    });

    const chartMax = Math.max(
      30000,
      ...chartData.flatMap((bucket) => [bucket.sales, bucket.profit]),
    );
    const chartYAxisTicks = Array.from({ length: 5 }, (_, index) =>
      Math.round((chartMax / 4) * index),
    );

    const storesById = new Map(stores.map((store) => [store.id, store]));
    const storeSummaries = stores
      .map((store) => {
        const storeInvoices = invoices.filter((invoice) => invoice.storeId === store.id);
        const storeSales = storeInvoices.reduce((sum, invoice) => sum + invoice.total, 0);
        return {
          name: store.name,
          sales: formatAED(storeSales),
          orders: storeInvoices.length,
          growth: 0,
        };
      })
      .sort((a, b) => {
        const aSales = Number(a.sales.replace(/[^\d.-]/g, ''));
        const bSales = Number(b.sales.replace(/[^\d.-]/g, ''));
        return bSales - aSales;
      })
      .slice(0, 5);

    const kpis = [
      {
        title: 'Total Sales Today',
        value: formatAED(totalSalesToday),
        change: '0.0%',
        positive: true,
      },
      {
        title: 'Total Profit Today',
        value: formatAED(totalProfitToday),
        change: '0.0%',
        positive: totalProfitToday >= 0,
      },
      {
        title: 'Low Stock Count',
        value: `${lowStockItems.length} Items`,
        change: '0.0%',
        positive: false,
      },
      {
        title: 'Pending Deliveries',
        value: `${pendingDeliveries} Orders`,
      },
    ];

    return {
      kpis,
      lowStockItems,
      stores: storeSummaries,
      recentInvoices,
      chartData,
      chartYAxisTicks,
    };
  }
}
