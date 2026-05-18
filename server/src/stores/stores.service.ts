import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateStoreDto } from './dto/create-store.dto';
import { UpdateStoreDto } from './dto/update-store.dto';
import type { AuthenticatedUser } from 'src/auth/authenticated-user.type';
@Injectable()
export class StoresService {
  constructor(private prisma: PrismaService) {}

  async createStore(dto: CreateStoreDto, user: AuthenticatedUser) {
    return this.prisma.storeProfile.create({
      data: { ...dto, createdBy: user.userId },
    });
  }

  async getStores() {
    return this.prisma.storeProfile.findMany();
  }

  async getStoreById(id: string) {
    return this.prisma.storeProfile.findUnique({
      where: { id },
    });
  }

  async updateStore(id: string, dto: UpdateStoreDto) {
    return this.prisma.storeProfile.update({
      where: { id },
      data: dto,
    });
  }

  async addUserToStore(storeId: string, userId: string, role: string) {
    await this.prisma.storeUser.create({
      data: {
        storeId,
        userId,
        role,
      },
    });

    return {
      success: true,
      message: 'User added to store successfully',
    };
  }
}
