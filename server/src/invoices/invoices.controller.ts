import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt.guard';
import { Roles } from 'src/auth/roles.decorator';
import { RolesGuard } from 'src/auth/roles.guard';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { UpdateInvoiceDto } from './dto/update-invoice.dto';
import { InvoicesService } from './invoices.service';

@Controller('/api/v1/invoices')
export class InvoicesController {
  constructor(private readonly invoicesService: InvoicesService) {}

  @Post()
  @Roles('OWNER')
  @UseGuards(JwtAuthGuard, RolesGuard)
  createInvoice(@Body() dto: CreateInvoiceDto) {
    return this.invoicesService.createInvoice(dto);
  }

  @Put(':invoiceNo')
  @Roles('OWNER')
  @UseGuards(JwtAuthGuard, RolesGuard)
  updateInvoice(
    @Param('invoiceNo') invoiceNo: string,
    @Body() dto: UpdateInvoiceDto,
  ) {
    return this.invoicesService.updateInvoice(invoiceNo, dto);
  }

  @Get()
  @Roles('OWNER')
  @UseGuards(JwtAuthGuard, RolesGuard)
  getInvoices(
    @Query('page') page?: string,
    @Query('size') size?: string,
    @Query('q') q?: string,
  ) {
    const parsedPage = Number(page ?? 0);
    const parsedSize = Number(size ?? 100);
    return this.invoicesService.getInvoices(parsedPage, parsedSize, q);
  }

  @Get(':invoiceNo')
  @Roles('OWNER')
  @UseGuards(JwtAuthGuard, RolesGuard)
  getInvoiceByInvoiceNo(@Param('invoiceNo') invoiceNo: string) {
    return this.invoicesService.getInvoiceByInvoiceNo(invoiceNo);
  }

  @Delete(':invoiceNo')
  @Roles('OWNER')
  @UseGuards(JwtAuthGuard, RolesGuard)
  deleteInvoice(@Param('invoiceNo') invoiceNo: string) {
    return this.invoicesService.deleteInvoice(invoiceNo);
  }
}
