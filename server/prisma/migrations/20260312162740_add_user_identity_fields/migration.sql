-- AlterTable
ALTER TABLE "User" ADD COLUMN     "dob" TIMESTAMP(3),
ADD COLUMN     "documentId" TEXT,
ADD COLUMN     "documentType" TEXT,
ADD COLUMN     "status" TEXT DEFAULT 'Active';
