/**
 * Auth service unit tests.
 */

import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { ConflictException, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { AuthService } from './auth.service';
import { PrismaService } from '@/prisma/prisma.service';
import { MailService } from '@/modules/mail/mail.service';
import { AuditService } from '@/modules/audit/audit.service';

jest.mock('bcrypt');

describe('AuthService', () => {
  let service: AuthService;
  let prisma: jest.Mocked<PrismaService>;

  const mockUser = {
    id: 'user-1',
    email: 'test@printflow.com',
    passwordHash: 'hashed',
    firstName: 'Test',
    lastName: 'User',
    role: 'OWNER',
    isActive: true,
    companyId: 'company-1',
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: PrismaService,
          useValue: {
            user: {
              findUnique: jest.fn(),
              update: jest.fn(),
              create: jest.fn(),
            },
            company: { create: jest.fn() },
            emailVerification: { create: jest.fn(), delete: jest.fn(), findUnique: jest.fn() },
            refreshToken: {
              create: jest.fn(),
              findUnique: jest.fn(),
              update: jest.fn(),
              updateMany: jest.fn(),
            },
            passwordReset: { create: jest.fn(), findUnique: jest.fn(), update: jest.fn() },
            $transaction: jest.fn((fn) => fn({
              company: { create: jest.fn().mockResolvedValue({ id: 'company-1', name: 'Test Co' }) },
              user: { create: jest.fn().mockResolvedValue({ ...mockUser, isEmailVerified: false, twoFactorEnabled: false, phone: null, avatar: null, lastLoginAt: null, createdAt: new Date(), updatedAt: new Date() }) },
              emailVerification: { create: jest.fn() },
            })),
          },
        },
        {
          provide: JwtService,
          useValue: { sign: jest.fn().mockReturnValue('access-token') },
        },
        {
          provide: ConfigService,
          useValue: { get: jest.fn().mockReturnValue('15m') },
        },
        {
          provide: MailService,
          useValue: { sendVerificationEmail: jest.fn(), sendPasswordResetEmail: jest.fn() },
        },
        {
          provide: AuditService,
          useValue: { log: jest.fn() },
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    prisma = module.get(PrismaService);
  });

  describe('login', () => {
    it('should throw UnauthorizedException for invalid email', async () => {
      (prisma.user.findUnique as jest.Mock).mockResolvedValue(null);

      await expect(
        service.login({ email: 'wrong@test.com', password: 'pass' }),
      ).rejects.toThrow(UnauthorizedException);
    });

    it('should throw UnauthorizedException for invalid password', async () => {
      (prisma.user.findUnique as jest.Mock).mockResolvedValue(mockUser);
      (bcrypt.compare as jest.Mock).mockResolvedValue(false);

      await expect(
        service.login({ email: 'test@printflow.com', password: 'wrong' }),
      ).rejects.toThrow(UnauthorizedException);
    });

    it('should return tokens on successful login', async () => {
      (prisma.user.findUnique as jest.Mock)
        .mockResolvedValueOnce(mockUser)
        .mockResolvedValueOnce({ ...mockUser, isEmailVerified: true, twoFactorEnabled: false });
      (bcrypt.compare as jest.Mock).mockResolvedValue(true);
      (prisma.user.update as jest.Mock).mockResolvedValue(mockUser);
      (prisma.refreshToken.create as jest.Mock).mockResolvedValue({});

      const result = await service.login({ email: 'test@printflow.com', password: 'Password123!' });

      expect(result).toHaveProperty('accessToken');
      expect(result).toHaveProperty('refreshToken');
      expect(result).toHaveProperty('user');
    });
  });

  describe('register', () => {
    it('should throw ConflictException if email exists', async () => {
      (prisma.user.findUnique as jest.Mock).mockResolvedValue(mockUser);

      await expect(
        service.register({
          email: 'test@printflow.com',
          password: 'Password123!',
          firstName: 'Test',
          lastName: 'User',
          companyName: 'Test Co',
        }),
      ).rejects.toThrow(ConflictException);
    });
  });
});
