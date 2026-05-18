/*
  Warnings:

  - You are about to drop the column `address` on the `StoreProfile` table. All the data in the column will be lost.
  - You are about to drop the column `phone` on the `StoreProfile` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[code]` on the table `StoreProfile` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `addressLine1` to the `StoreProfile` table without a default value. This is not possible if the table is not empty.
  - Added the required column `city` to the `StoreProfile` table without a default value. This is not possible if the table is not empty.
  - Added the required column `closingTime` to the `StoreProfile` table without a default value. This is not possible if the table is not empty.
  - Added the required column `code` to the `StoreProfile` table without a default value. This is not possible if the table is not empty.
  - Added the required column `country` to the `StoreProfile` table without a default value. This is not possible if the table is not empty.
  - Added the required column `createdBy` to the `StoreProfile` table without a default value. This is not possible if the table is not empty.
  - Added the required column `currency` to the `StoreProfile` table without a default value. This is not possible if the table is not empty.
  - Added the required column `openingTime` to the `StoreProfile` table without a default value. This is not possible if the table is not empty.
  - Added the required column `status` to the `StoreProfile` table without a default value. This is not possible if the table is not empty.
  - Added the required column `storePhone` to the `StoreProfile` table without a default value. This is not possible if the table is not empty.
  - Added the required column `type` to the `StoreProfile` table without a default value. This is not possible if the table is not empty.
  - Added the required column `workingDays` to the `StoreProfile` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "StoreProfile" DROP COLUMN "address",
DROP COLUMN "phone",
ADD COLUMN     "addressLine1" TEXT NOT NULL,
ADD COLUMN     "addressLine2" TEXT,
ADD COLUMN     "city" TEXT NOT NULL,
ADD COLUMN     "closingTime" TEXT NOT NULL,
ADD COLUMN     "code" TEXT NOT NULL,
ADD COLUMN     "country" TEXT NOT NULL,
ADD COLUMN     "createdBy" TEXT NOT NULL,
ADD COLUMN     "currency" TEXT NOT NULL,
ADD COLUMN     "managerName" TEXT,
ADD COLUMN     "managerPhone" TEXT,
ADD COLUMN     "mapsLink" TEXT,
ADD COLUMN     "notes" TEXT,
ADD COLUMN     "openingTime" TEXT NOT NULL,
ADD COLUMN     "poBox" TEXT,
ADD COLUMN     "status" TEXT NOT NULL,
ADD COLUMN     "storeEmail" TEXT,
ADD COLUMN     "storePhone" TEXT NOT NULL,
ADD COLUMN     "type" TEXT NOT NULL,
ADD COLUMN     "updatedBy" TEXT,
ADD COLUMN     "vatNumber" TEXT,
ADD COLUMN     "vatRegistered" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "workingDays" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "StoreProfile_code_key" ON "StoreProfile"("code");
