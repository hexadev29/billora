-- CreateTable
CREATE TABLE "AppSettings" (
    "id" TEXT NOT NULL DEFAULT 'default',
    "companyName" TEXT NOT NULL DEFAULT '',
    "phoneNumber" TEXT NOT NULL DEFAULT '',
    "address" TEXT NOT NULL DEFAULT '',
    "logoFileName" TEXT,
    "currency" TEXT NOT NULL DEFAULT '',
    "productCodePrefix" TEXT NOT NULL DEFAULT 'C/',
    "invoiceFormat" TEXT NOT NULL DEFAULT 'INV-{YYYY}-{###}',
    "purchaseOrderFormat" TEXT NOT NULL DEFAULT 'PO-{YYYY}-{###}',
    "vatNumber" TEXT NOT NULL DEFAULT '',
    "autoBackupEnabled" BOOLEAN NOT NULL DEFAULT true,
    "backupFrequency" TEXT NOT NULL DEFAULT 'daily',
    "retentionPeriod" TEXT NOT NULL DEFAULT '30_days',
    "lastBackupAt" TIMESTAMP(3),
    "lastBackupSizeMb" DOUBLE PRECISION,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AppSettings_pkey" PRIMARY KEY ("id")
);
