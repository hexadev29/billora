import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { NotificationClientService } from '../notifications/notification-client.service';
import { error } from 'console';
import type {
  AuthMessageResponse,
  AuthTokenResponse,
  VerifyOtpResponse,
} from './dto/auth-response.dto';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private notificationClient: NotificationClientService,
  ) {}

  async login(email: string, password: string): Promise<AuthMessageResponse> {
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return {
        success: false,
        message: 'Invalid email or password',
      };
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return {
        success: false,
        message: 'Invalid email or password',
      };
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    await this.prisma.otpToken.create({
      data: {
        email: user.email,
        otp: otp,
        expiryTime: new Date(Date.now() + 5 * 60 * 1000), // 5 minutes from now
      },
    });

    await this.notificationClient.sendOtp(user.email, otp);

    return {
      success: true,
      message: 'OTP sent to email',
    };
  }

  async verifyOtp(email: string, otp: string): Promise<VerifyOtpResponse> {
    const record = await this.prisma.otpToken.findFirst({
      where: {
        email,
        otp,
        used: false,
      },
    });

    if (!record) {
      return {
        success: false,
        message: 'Invalid OTP',
      };
    }

    if (record.expiryTime < new Date()) {
      return {
        success: false,
        message: 'OTP expired',
      };
    }

    await this.prisma.otpToken.update({
      where: { id: record.id },
      data: { used: true },
    });

    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    const stores = await this.prisma.storeUser.findMany({
      where: {
        userId: user?.id,
      },
      include: {
        store: true,
      },
    });

    if (user?.role === 'OWNER') {
      const token = this.jwtService.sign({
        userId: user?.id,
        name: user?.name,
        email: user?.email,
        role: user?.role,
      });
      return {
        success: true,
        message: 'Login successful',
        accessToken: token,
      };
    } else {
      return {
        success: true,
        message: 'Store selection required',
        stores: stores.map((entry) => ({
          storeId: entry.store.id,
          storeName: entry.store.name,
          role: entry.role ?? 'STAFF',
        })),
      };
    }
  }

  async selectStore(
    userId: string,
    storeId: string,
  ): Promise<AuthTokenResponse> {
    const relation = await this.prisma.storeUser.findUnique({
      where: {
        userId_storeId: {
          userId,
          storeId,
        },
      },
    });

    if (!relation) {
      throw new error('User does not belong to this store');
    }

    const token = this.jwtService.sign({
      userId: userId,
      storeId: storeId,
      role: relation.role,
    });

    return {
      success: true,
      message: 'Store selected successfully',
      accessToken: token,
    };
  }
}
