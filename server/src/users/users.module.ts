import { Module } from '@nestjs/common';
import { UserService } from './users.service';
import { UserController } from './users.controller';
import { PrismaService } from 'src/prisma/prisma.service';
import { NotificationClientModule } from 'src/notifications/notification-client.module';
import { RolesGuard } from 'src/auth/roles.guard';

@Module({
  imports: [NotificationClientModule],
  providers: [UserService, PrismaService, RolesGuard],
  controllers: [UserController],
})
export class UserModule {}
