import {
  Body,
  Controller,
  Delete,
  Get,
  Header,
  Post,
  Put,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt.guard';
import { Roles } from 'src/auth/roles.decorator';
import { RolesGuard } from 'src/auth/roles.guard';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { existsSync, mkdirSync } from 'fs';
import { extname, join } from 'path';
import { UpdateSettingsDto } from './dto/update-settings.dto';
import { SettingsService } from './settings.service';

const logoUploadDir = join(process.cwd(), 'uploads', 'logos');

function ensureLogoUploadDir() {
  if (!existsSync(logoUploadDir)) {
    mkdirSync(logoUploadDir, { recursive: true });
  }
}

@Controller('/api/v1/settings')
export class SettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  @Get()
  @Roles('OWNER')
  @UseGuards(JwtAuthGuard, RolesGuard)
  getSettings() {
    return this.settingsService.getSettings();
  }

  @Put()
  @Roles('OWNER')
  @UseGuards(JwtAuthGuard, RolesGuard)
  updateSettings(@Body() dto: UpdateSettingsDto) {
    return this.settingsService.updateSettings(dto);
  }

  @Post('logo')
  @Roles('OWNER')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: (_request, _file, callback) => {
          ensureLogoUploadDir();
          callback(null, logoUploadDir);
        },
        filename: (_request, file, callback) => {
          const safeBase =
            file.originalname
              .replace(extname(file.originalname), '')
              .toLowerCase()
              .replace(/[^a-z0-9-]+/g, '-')
              .replace(/^-+|-+$/g, '')
              .slice(0, 40) || 'logo';

          callback(
            null,
            `${Date.now()}-${safeBase}${extname(file.originalname)}`,
          );
        },
      }),
      limits: { fileSize: 2 * 1024 * 1024 },
    }),
  )
  uploadLogo(@UploadedFile() file: { filename: string } | undefined) {
    return this.settingsService.uploadLogo(file?.filename);
  }

  @Delete('logo')
  @Roles('OWNER')
  @UseGuards(JwtAuthGuard, RolesGuard)
  removeLogo() {
    return this.settingsService.removeLogo();
  }

  @Post('backup-now')
  @Roles('OWNER')
  @UseGuards(JwtAuthGuard, RolesGuard)
  backupNow() {
    return this.settingsService.backupNow();
  }

  @Get('backup')
  @Roles('OWNER')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Header('Content-Type', 'application/json; charset=utf-8')
  downloadBackup() {
    return this.settingsService.downloadBackup();
  }
}
