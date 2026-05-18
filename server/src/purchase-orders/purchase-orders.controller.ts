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
import { CreatePurchaseOrderDto } from './dto/create-purchase-order.dto';
import { UpdatePurchaseOrderDto } from './dto/update-purchase-order.dto';
import { PurchaseOrdersService } from './purchase-orders.service';

@Controller('/api/v1/purchase-orders')
export class PurchaseOrdersController {
  constructor(private readonly purchaseOrdersService: PurchaseOrdersService) {}

  @Post()
  @Roles('OWNER')
  @UseGuards(JwtAuthGuard, RolesGuard)
  createPurchaseOrder(@Body() dto: CreatePurchaseOrderDto) {
    return this.purchaseOrdersService.createPurchaseOrder(dto);
  }

  @Put(':poNumber')
  @Roles('OWNER')
  @UseGuards(JwtAuthGuard, RolesGuard)
  updatePurchaseOrder(
    @Param('poNumber') poNumber: string,
    @Body() dto: UpdatePurchaseOrderDto,
  ) {
    return this.purchaseOrdersService.updatePurchaseOrder(poNumber, dto);
  }

  @Get()
  @Roles('OWNER')
  @UseGuards(JwtAuthGuard, RolesGuard)
  getPurchaseOrders(
    @Query('page') page?: string,
    @Query('size') size?: string,
    @Query('q') q?: string,
  ) {
    const parsedPage = Number(page ?? 0);
    const parsedSize = Number(size ?? 100);
    return this.purchaseOrdersService.getPurchaseOrders(parsedPage, parsedSize, q);
  }

  @Get(':poNumber')
  @Roles('OWNER')
  @UseGuards(JwtAuthGuard, RolesGuard)
  getPurchaseOrderByNumber(@Param('poNumber') poNumber: string) {
    return this.purchaseOrdersService.getPurchaseOrderByNumber(poNumber);
  }

  @Delete(':poNumber')
  @Roles('OWNER')
  @UseGuards(JwtAuthGuard, RolesGuard)
  deletePurchaseOrder(@Param('poNumber') poNumber: string) {
    return this.purchaseOrdersService.deletePurchaseOrder(poNumber);
  }
}
