import { Module } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { StockLedgerController } from './stock-ledger.controller';
import { StockLedgerService } from './stock-ledger.service';

@Module({
  controllers: [StockLedgerController],
  providers: [StockLedgerService, PrismaService],
})
export class StockLedgerModule {}
