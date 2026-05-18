import { Injectable } from '@nestjs/common';
import { existsSync, unlinkSync } from 'fs';
import { join } from 'path';
import { PrismaService } from 'src/prisma/prisma.service';
import { UpdateSettingsDto } from './dto/update-settings.dto';

@Injectable()
export class SettingsService {
  constructor(private prisma: PrismaService) {}

  private get settingsRepo() {
    return (this.prisma as unknown as { appSettings: any }).appSettings;
  }

  private async ensureSettingsRow() {
    return this.settingsRepo.upsert({
      where: { id: 'default' },
      update: {},
      create: { id: 'default' },
    });
  }

  async getSettings() {
    return this.ensureSettingsRow();
  }

  async updateSettings(dto: UpdateSettingsDto) {
    await this.ensureSettingsRow();

    return this.settingsRepo.update({
      where: { id: 'default' },
      data: {
        companyName: dto.companyName?.trim(),
        phoneNumber: dto.phoneNumber?.trim(),
        address: dto.address?.trim(),
        logoFileName: dto.logoFileName?.trim() || null,
        currency: dto.currency?.trim(),
        productCodePrefix: dto.productCodePrefix?.trim(),
        invoiceFormat: dto.invoiceFormat?.trim(),
        purchaseOrderFormat: dto.purchaseOrderFormat?.trim(),
        vatNumber: dto.vatNumber?.trim(),
        autoBackupEnabled: dto.autoBackupEnabled,
        backupFrequency: dto.backupFrequency?.trim(),
        retentionPeriod: dto.retentionPeriod?.trim(),
      },
    });
  }

  async uploadLogo(fileName?: string) {
    await this.ensureSettingsRow();

    return this.settingsRepo.update({
      where: { id: 'default' },
      data: {
        logoFileName: fileName ? `/uploads/logos/${fileName}` : null,
      },
    });
  }

  async removeLogo() {
    const settings = await this.ensureSettingsRow();
    const storedPath = settings.logoFileName as string | null | undefined;

    if (storedPath?.startsWith('/uploads/logos/')) {
      const fileName = storedPath.replace('/uploads/logos/', '');
      const absolutePath = join(process.cwd(), 'uploads', 'logos', fileName);

      if (existsSync(absolutePath)) {
        unlinkSync(absolutePath);
      }
    }

    return this.settingsRepo.update({
      where: { id: 'default' },
      data: {
        logoFileName: null,
      },
    });
  }

  async backupNow() {
    await this.ensureSettingsRow();

    return this.settingsRepo.update({
      where: { id: 'default' },
      data: {
        lastBackupAt: new Date(),
        lastBackupSizeMb: 0.24,
      },
    });
  }

  async downloadBackup() {
    const settings = await this.ensureSettingsRow();
    const stores = await this.prisma.storeProfile.findMany({
      orderBy: { createdAt: 'asc' },
    });

    return {
      generatedAt: new Date().toISOString(),
      settings,
      stores,
    };
  }
}
