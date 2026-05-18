import {
  Body,
  Controller,
  Get,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt.guard';
import { Roles } from 'src/auth/roles.decorator';
import { RolesGuard } from 'src/auth/roles.guard';
import { CreateStockLedgerEntryDto } from './dto/create-stock-ledger-entry.dto';
import { StockLedgerService } from './stock-ledger.service';

@Controller('/api/v1/stock-ledger')
export class StockLedgerController {
  constructor(private readonly stockLedgerService: StockLedgerService) {}

  @Get()
  @Roles('OWNER')
  @UseGuards(JwtAuthGuard, RolesGuard)
  getStockLedger(
    @Query('page') page?: string,
    @Query('size') size?: string,
    @Query('q') q?: string,
    @Query('movementType') movementType?: string,
    @Query('from') from?: string,
    @Query('to') to?: string,
  ) {
    return this.stockLedgerService.getStockLedger(
      Number(page ?? 0),
      Number(size ?? 100),
      q,
      movementType,
      from,
      to,
    );
  }

  @Post('entries')
  @Roles('OWNER')
  @UseGuards(JwtAuthGuard, RolesGuard)
  createStockLedgerEntry(@Body() dto: CreateStockLedgerEntryDto) {
    return this.stockLedgerService.createStockLedgerEntry(dto);
  }
}
