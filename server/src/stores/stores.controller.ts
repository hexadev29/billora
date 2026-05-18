import {
  Controller,
  Post,
  UseGuards,
  Body,
  Get,
  Param,
  Put,
} from '@nestjs/common';
import { StoresService } from './stores.service';
import { JwtAuthGuard } from 'src/auth/jwt.guard';
import { CreateStoreDto } from './dto/create-store.dto';
import { CurrentUser } from 'src/auth/current-user.decorator';
import { UpdateStoreDto } from './dto/update-store.dto';
import type { AuthenticatedUser } from 'src/auth/authenticated-user.type';
@Controller('/api/v1/stores')
export class StoresController {
  constructor(private storesService: StoresService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  createStore(
    @Body() dto: CreateStoreDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.storesService.createStore(dto, user);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  getStores() {
    return this.storesService.getStores();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  getStoreById(@Param('id') id: string) {
    return this.storesService.getStoreById(id);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  updateStore(@Param('id') id: string, @Body() dto: UpdateStoreDto) {
    return this.storesService.updateStore(id, dto);
  }

  @Post(':id/users')
  @UseGuards(JwtAuthGuard)
  addUserToStore(
    @Param('id') storeId: string,
    @Body() body: { userId: string; role: string },
  ) {
    return this.storesService.addUserToStore(storeId, body.userId, body.role);
  }
}
