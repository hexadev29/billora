import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { NotificationClientService } from 'src/notifications/notification-client.service';
import { JwtService } from '@nestjs/jwt/dist/jwt.service';

describe('AuthService', () => {
  let service: AuthService;

  const mockPrismaService = {};
  const mockJwtService = {};
  const mockNotificationClient = {};

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
        {
          provide: JwtService,
          useValue: mockJwtService,
        },
        {
          provide: NotificationClientService,
          useValue: mockNotificationClient,
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
