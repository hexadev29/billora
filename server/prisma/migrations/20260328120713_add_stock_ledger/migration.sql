-- CreateTable
CREATE TABLE "StockLedgerEntry" (
    "id" TEXT NOT NULL,
    "date" TEXT NOT NULL,
    "productCode" TEXT NOT NULL,
    "productName" TEXT NOT NULL,
    "movementType" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL,
    "reference" TEXT NOT NULL,
    "store" TEXT NOT NULL,
    "note" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "StockLedgerEntry_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "StockLedgerEntry_productCode_idx" ON "StockLedgerEntry"("productCode");

-- CreateIndex
CREATE INDEX "StockLedgerEntry_date_idx" ON "StockLedgerEntry"("date");

-- CreateIndex
CREATE INDEX "StockLedgerEntry_movementType_idx" ON "StockLedgerEntry"("movementType");

-- CreateIndex
CREATE INDEX "StockLedgerEntry_store_idx" ON "StockLedgerEntry"("store");

-- AddForeignKey
ALTER TABLE "StockLedgerEntry" ADD CONSTRAINT "StockLedgerEntry_productCode_fkey" FOREIGN KEY ("productCode") REFERENCES "Product"("productCode") ON DELETE RESTRICT ON UPDATE CASCADE;
