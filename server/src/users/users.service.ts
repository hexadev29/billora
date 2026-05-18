import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { NotificationClientService } from 'src/notifications/notification-client.service';
import bcrypt from 'bcrypt';
@Injectable()
export class UserService {
  constructor(
    private prisma: PrismaService,
    private notificationClient: NotificationClientService,
  ) {}

  async createUser(dto: CreateUserDto) {
    const plainPassword = this.generatePassword();
    const hashedPassword = await bcrypt.hash(plainPassword, 10);

    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        password: hashedPassword,
        name: dto.name,
        phone: dto.phone,
        dob: dto.dob,
        documentType: dto.documentType,
        documentId: dto.documentId,
        role: dto.role,
        status: dto.status,
        perms: dto.perms,
      },
    });

    await this.notificationClient.sendCredentials(user.email, plainPassword);

    return {
      success: true,
      message: 'User created successfully',
    };
  }

  generatePassword(length = 12) {
    const chars =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+';
    let password = '';
    for (let i = 0; i < length; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    return password;
  }

  getUsers() {
    return this.prisma.user.findMany();
  }
}
