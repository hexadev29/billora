import dotenv from 'dotenv';
dotenv.config();

import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const ownerEmail = 'yashjee200@gmail.com';
const defaultPassword = 'minerop@7890';

async function main() {
  const hashedPassword = await bcrypt.hash(defaultPassword, 10);

  const owner = await prisma.user.upsert({
    where: { email: ownerEmail },
    update: {
      password: hashedPassword,
      name: 'Yash Jee',
      role: 'OWNER',
      status: 'Active',
      active: true,
      emailVerified: true,
      phone: '+971500001111',
    },
    create: {
      email: ownerEmail,
      password: hashedPassword,
      name: 'Yash Jee',
      role: 'OWNER',
      status: 'Active',
      active: true,
      emailVerified: true,
      phone: '+971500001111',
    },
  });

  const staffUsers = await Promise.all([
    prisma.user.upsert({
      where: { email: 'operations@billora.test' },
      update: {
        password: hashedPassword,
        name: 'Operations Lead',
        role: 'MANAGER',
        status: 'Active',
        active: true,
        emailVerified: true,
      },
      create: {
        email: 'operations@billora.test',
        password: hashedPassword,
        name: 'Operations Lead',
        role: 'MANAGER',
        status: 'Active',
        active: true,
        emailVerified: true,
      },
    }),
    prisma.user.upsert({
      where: { email: 'sales@billora.test' },
      update: {
        password: hashedPassword,
        name: 'Sales Executive',
        role: 'STAFF',
        status: 'Active',
        active: true,
        emailVerified: true,
      },
      create: {
        email: 'sales@billora.test',
        password: hashedPassword,
        name: 'Sales Executive',
        role: 'STAFF',
        status: 'Active',
        active: true,
        emailVerified: true,
      },
    }),
  ]);

  await prisma.appSettings.upsert({
    where: { id: 'default' },
    update: {
      companyName: 'Billora Trading LLC',
      phoneNumber: '+971 4 555 0101',
      address: 'Warehouse District, Dubai, UAE',
      currency: 'AED',
      productCodePrefix: 'C/',
      invoiceFormat: 'INV-{YYYY}-{###}',
      purchaseOrderFormat: 'PO-{YYYY}-{###}',
      vatNumber: '100123456700003',
      autoBackupEnabled: true,
      backupFrequency: 'daily',
      retentionPeriod: '30_days',
      lastBackupAt: new Date(),
      lastBackupSizeMb: 0.24,
    },
    create: {
      id: 'default',
      companyName: 'Billora Trading LLC',
      phoneNumber: '+971 4 555 0101',
      address: 'Warehouse District, Dubai, UAE',
      currency: 'AED',
      productCodePrefix: 'C/',
      invoiceFormat: 'INV-{YYYY}-{###}',
      purchaseOrderFormat: 'PO-{YYYY}-{###}',
      vatNumber: '100123456700003',
      autoBackupEnabled: true,
      backupFrequency: 'daily',
      retentionPeriod: '30_days',
      lastBackupAt: new Date(),
      lastBackupSizeMb: 0.24,
    },
  });

  const stores = await Promise.all([
    prisma.storeProfile.upsert({
      where: { code: 'DXB-MAIN' },
      update: {
        name: 'Dubai Main Store',
        type: 'Main Location',
        status: 'active',
        currency: 'AED',
        addressLine1: 'Al Quoz Industrial Area',
        city: 'Dubai',
        country: 'UAE',
        storePhone: '+97145550101',
        storeEmail: 'dubai@billora.test',
        managerName: 'Omar Khan',
        managerPhone: '+971500002222',
        openingTime: '08:00',
        closingTime: '20:00',
        workingDays: 'Mon-Sat',
        vatRegistered: true,
        vatNumber: '100123456700003',
        createdBy: owner.id,
        updatedBy: owner.id,
      },
      create: {
        name: 'Dubai Main Store',
        code: 'DXB-MAIN',
        type: 'Main Location',
        status: 'active',
        currency: 'AED',
        addressLine1: 'Al Quoz Industrial Area',
        city: 'Dubai',
        country: 'UAE',
        storePhone: '+97145550101',
        storeEmail: 'dubai@billora.test',
        managerName: 'Omar Khan',
        managerPhone: '+971500002222',
        openingTime: '08:00',
        closingTime: '20:00',
        workingDays: 'Mon-Sat',
        vatRegistered: true,
        vatNumber: '100123456700003',
        createdBy: owner.id,
        updatedBy: owner.id,
      },
    }),
    prisma.storeProfile.upsert({
      where: { code: 'AUH-BR' },
      update: {
        name: 'Abu Dhabi Branch',
        type: 'Branch',
        status: 'active',
        currency: 'AED',
        addressLine1: 'Musaffah Industrial Zone',
        city: 'Abu Dhabi',
        country: 'UAE',
        storePhone: '+97125550101',
        storeEmail: 'abudhabi@billora.test',
        managerName: 'Sara Malik',
        managerPhone: '+971500003333',
        openingTime: '09:00',
        closingTime: '19:00',
        workingDays: 'Mon-Sat',
        vatRegistered: true,
        vatNumber: '100123456700003',
        createdBy: owner.id,
        updatedBy: owner.id,
      },
      create: {
        name: 'Abu Dhabi Branch',
        code: 'AUH-BR',
        type: 'Branch',
        status: 'active',
        currency: 'AED',
        addressLine1: 'Musaffah Industrial Zone',
        city: 'Abu Dhabi',
        country: 'UAE',
        storePhone: '+97125550101',
        storeEmail: 'abudhabi@billora.test',
        managerName: 'Sara Malik',
        managerPhone: '+971500003333',
        openingTime: '09:00',
        closingTime: '19:00',
        workingDays: 'Mon-Sat',
        vatRegistered: true,
        vatNumber: '100123456700003',
        createdBy: owner.id,
        updatedBy: owner.id,
      },
    }),
  ]);

  for (const store of stores) {
    await prisma.storeUser.upsert({
      where: {
        userId_storeId: {
          userId: owner.id,
          storeId: store.id,
        },
      },
      update: { role: 'OWNER' },
      create: {
        userId: owner.id,
        storeId: store.id,
        role: 'OWNER',
      },
    });
  }

  await prisma.storeUser.upsert({
    where: {
      userId_storeId: {
        userId: staffUsers[0].id,
        storeId: stores[0].id,
      },
    },
    update: { role: 'MANAGER' },
    create: {
      userId: staffUsers[0].id,
      storeId: stores[0].id,
      role: 'MANAGER',
    },
  });

  await prisma.storeUser.upsert({
    where: {
      userId_storeId: {
        userId: staffUsers[1].id,
        storeId: stores[1].id,
      },
    },
    update: { role: 'SALES' },
    create: {
      userId: staffUsers[1].id,
      storeId: stores[1].id,
      role: 'SALES',
    },
  });

  const products = await Promise.all([
    prisma.product.upsert({
      where: { productCode: 'C/1001' },
      update: {
        name: 'Copper Wire Roll',
        category: 'Electrical',
        costPrice: 185,
        openingStock: 60,
        reorderLevel: 10,
        unit: 'roll',
        status: 'ACTIVE',
      },
      create: {
        productCode: 'C/1001',
        name: 'Copper Wire Roll',
        category: 'Electrical',
        costPrice: 185,
        openingStock: 60,
        reorderLevel: 10,
        unit: 'roll',
        status: 'ACTIVE',
      },
    }),
    prisma.product.upsert({
      where: { productCode: 'C/1002' },
      update: {
        name: 'PVC Conduit Pipe',
        category: 'Electrical',
        costPrice: 32,
        openingStock: 140,
        reorderLevel: 25,
        unit: 'pcs',
        status: 'ACTIVE',
      },
      create: {
        productCode: 'C/1002',
        name: 'PVC Conduit Pipe',
        category: 'Electrical',
        costPrice: 32,
        openingStock: 140,
        reorderLevel: 25,
        unit: 'pcs',
        status: 'ACTIVE',
      },
    }),
    prisma.product.upsert({
      where: { productCode: 'C/1003' },
      update: {
        name: 'Industrial LED Panel',
        category: 'Lighting',
        costPrice: 120,
        openingStock: 45,
        reorderLevel: 8,
        unit: 'pcs',
        status: 'ACTIVE',
      },
      create: {
        productCode: 'C/1003',
        name: 'Industrial LED Panel',
        category: 'Lighting',
        costPrice: 120,
        openingStock: 45,
        reorderLevel: 8,
        unit: 'pcs',
        status: 'ACTIVE',
      },
    }),
    prisma.product.upsert({
      where: { productCode: 'C/1004' },
      update: {
        name: 'Safety Switch Gear',
        category: 'Protection',
        costPrice: 265,
        openingStock: 22,
        reorderLevel: 6,
        unit: 'pcs',
        status: 'ACTIVE',
      },
      create: {
        productCode: 'C/1004',
        name: 'Safety Switch Gear',
        category: 'Protection',
        costPrice: 265,
        openingStock: 22,
        reorderLevel: 6,
        unit: 'pcs',
        status: 'ACTIVE',
      },
    }),
  ]);

  const invoiceSeedData = [
    {
      invoiceNo: 'INV-2026-101',
      status: 'paid',
      storeId: stores[0].id,
      currency: 'AED',
      issueDate: '2026-03-10',
      dueDate: '2026-03-17',
      paymentTerms: 'Net 7',
      customerName: 'Emirates BuildTech',
      customerEmail: 'accounts@buildtech.test',
      customerPhone: '+971500004444',
      customerTRN: 'TRN-BT-001',
      billingAddress: 'Dubai Investment Park, Dubai',
      notes: 'Thank you for your business.',
      internalNotes: 'Priority contractor account.',
      shippingFee: 45,
      invoiceDiscountRate: 5,
      lines: [
        { sku: products[0].productCode, description: products[0].name, quantity: 8, unitPrice: 255, discountRate: 2, taxRate: 5 },
        { sku: products[2].productCode, description: products[2].name, quantity: 12, unitPrice: 170, discountRate: 0, taxRate: 5 },
      ],
    },
    {
      invoiceNo: 'INV-2026-102',
      status: 'pending',
      storeId: stores[1].id,
      currency: 'AED',
      issueDate: '2026-03-18',
      dueDate: '2026-04-01',
      paymentTerms: 'Net 14',
      customerName: 'Al Noor Electromech',
      customerEmail: 'finance@alnoor.test',
      customerPhone: '+971500005555',
      customerTRN: 'TRN-AN-884',
      billingAddress: 'Mussafah, Abu Dhabi',
      notes: 'Dispatch in two batches.',
      internalNotes: 'Follow up before due date.',
      shippingFee: 25,
      invoiceDiscountRate: 0,
      lines: [
        { sku: products[1].productCode, description: products[1].name, quantity: 30, unitPrice: 48, discountRate: 0, taxRate: 5 },
        { sku: products[3].productCode, description: products[3].name, quantity: 4, unitPrice: 355, discountRate: 3, taxRate: 5 },
      ],
    },
  ];

  for (const invoice of invoiceSeedData) {
    const subtotal = invoice.lines.reduce(
      (sum, line) => sum + line.quantity * line.unitPrice,
      0,
    );
    const lineDiscountTotal = invoice.lines.reduce(
      (sum, line) => sum + ((line.quantity * line.unitPrice) * line.discountRate) / 100,
      0,
    );
    const taxableAfterLineDiscounts = subtotal - lineDiscountTotal;
    const invoiceDiscount =
      (taxableAfterLineDiscounts * invoice.invoiceDiscountRate) / 100;
    const taxTotal = invoice.lines.reduce((sum, line) => {
      const lineSubtotal = line.quantity * line.unitPrice;
      const lineDiscount = (lineSubtotal * line.discountRate) / 100;
      return (
        sum + ((Math.max(0, lineSubtotal - lineDiscount) * line.taxRate) / 100)
      );
    }, 0);
    const total =
      taxableAfterLineDiscounts - invoiceDiscount + taxTotal + invoice.shippingFee;

    await prisma.invoice.upsert({
      where: { invoiceNo: invoice.invoiceNo },
      update: {
        status: invoice.status,
        storeId: invoice.storeId,
        currency: invoice.currency,
        issueDate: invoice.issueDate,
        dueDate: invoice.dueDate,
        paymentTerms: invoice.paymentTerms,
        customerName: invoice.customerName,
        customerEmail: invoice.customerEmail,
        customerPhone: invoice.customerPhone,
        customerTRN: invoice.customerTRN,
        billingAddress: invoice.billingAddress,
        notes: invoice.notes,
        internalNotes: invoice.internalNotes,
        shippingFee: invoice.shippingFee,
        invoiceDiscountRate: invoice.invoiceDiscountRate,
        subtotal,
        lineDiscountTotal,
        invoiceDiscount,
        taxTotal,
        total,
        lines: {
          deleteMany: {},
          create: invoice.lines,
        },
      },
      create: {
        invoiceNo: invoice.invoiceNo,
        status: invoice.status,
        storeId: invoice.storeId,
        currency: invoice.currency,
        issueDate: invoice.issueDate,
        dueDate: invoice.dueDate,
        paymentTerms: invoice.paymentTerms,
        customerName: invoice.customerName,
        customerEmail: invoice.customerEmail,
        customerPhone: invoice.customerPhone,
        customerTRN: invoice.customerTRN,
        billingAddress: invoice.billingAddress,
        notes: invoice.notes,
        internalNotes: invoice.internalNotes,
        shippingFee: invoice.shippingFee,
        invoiceDiscountRate: invoice.invoiceDiscountRate,
        subtotal,
        lineDiscountTotal,
        invoiceDiscount,
        taxTotal,
        total,
        lines: {
          create: invoice.lines,
        },
      },
    });
  }

  const poSeedData = [
    {
      poNumber: 'PO-2026-201',
      status: 'pending',
      supplier: 'Gulf Industrial Supply',
      storeId: stores[0].id,
      createdDate: '2026-03-05',
      expectedDate: '2026-03-24',
      paymentTerms: '30% advance',
      note: 'Restock fast-moving lighting items.',
      shippingFee: 80,
      vatRate: 5,
      lines: [
        { productCode: products[2].productCode, productName: products[2].name, quantity: 25, unitCost: 118 },
        { productCode: products[1].productCode, productName: products[1].name, quantity: 80, unitCost: 29 },
      ],
    },
    {
      poNumber: 'PO-2026-202',
      status: 'received',
      supplier: 'Desert Electrical Traders',
      storeId: stores[1].id,
      createdDate: '2026-02-28',
      expectedDate: '2026-03-12',
      paymentTerms: 'Net 15',
      note: 'Completed replenishment for Abu Dhabi branch.',
      shippingFee: 55,
      vatRate: 5,
      lines: [
        { productCode: products[0].productCode, productName: products[0].name, quantity: 18, unitCost: 178 },
        { productCode: products[3].productCode, productName: products[3].name, quantity: 10, unitCost: 255 },
      ],
    },
  ];

  for (const po of poSeedData) {
    const subtotal = po.lines.reduce(
      (sum, line) => sum + line.quantity * line.unitCost,
      0,
    );
    const vatTotal = (subtotal * po.vatRate) / 100;
    const total = subtotal + vatTotal + po.shippingFee;

    await prisma.purchaseOrder.upsert({
      where: { poNumber: po.poNumber },
      update: {
        status: po.status,
        supplier: po.supplier,
        storeId: po.storeId,
        createdDate: po.createdDate,
        expectedDate: po.expectedDate,
        paymentTerms: po.paymentTerms,
        note: po.note,
        shippingFee: po.shippingFee,
        vatRate: po.vatRate,
        subtotal,
        vatTotal,
        total,
        lines: {
          deleteMany: {},
          create: po.lines,
        },
      },
      create: {
        poNumber: po.poNumber,
        status: po.status,
        supplier: po.supplier,
        storeId: po.storeId,
        createdDate: po.createdDate,
        expectedDate: po.expectedDate,
        paymentTerms: po.paymentTerms,
        note: po.note,
        shippingFee: po.shippingFee,
        vatRate: po.vatRate,
        subtotal,
        vatTotal,
        total,
        lines: {
          create: po.lines,
        },
      },
    });
  }

  await prisma.stockLedgerEntry.deleteMany({
    where: {
      reference: {
        in: ['SEED-OPEN', 'SEED-SALE', 'SEED-TRANSFER (out)', 'SEED-TRANSFER (in)'],
      },
    },
  });

  await prisma.stockLedgerEntry.createMany({
    data: [
      {
        date: '2026-03-01',
        productCode: products[0].productCode,
        productName: products[0].name,
        movementType: 'stock_in',
        quantity: 20,
        reference: 'SEED-OPEN',
        store: 'Dubai Main',
        note: 'Initial top-up',
      },
      {
        date: '2026-03-12',
        productCode: products[2].productCode,
        productName: products[2].name,
        movementType: 'stock_out',
        quantity: -6,
        reference: 'SEED-SALE',
        store: 'Dubai Main',
        note: 'Customer dispatch',
      },
      {
        date: '2026-03-20',
        productCode: products[1].productCode,
        productName: products[1].name,
        movementType: 'transfer',
        quantity: -15,
        reference: 'SEED-TRANSFER (out)',
        store: 'Dubai Main',
        note: 'Inter-store transfer',
      },
      {
        date: '2026-03-20',
        productCode: products[1].productCode,
        productName: products[1].name,
        movementType: 'transfer',
        quantity: 15,
        reference: 'SEED-TRANSFER (in)',
        store: 'Abu Dhabi Branch',
        note: 'Inter-store transfer',
      },
    ],
  });

  console.log('Sample data ready');
  console.log(`Owner email: ${ownerEmail}`);
  console.log(`Owner password: ${defaultPassword}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
