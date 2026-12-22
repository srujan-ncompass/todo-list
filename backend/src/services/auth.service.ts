import {
  BadRequestException,
  ConflictException,
  GoneException,
  Injectable,
  Logger,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { QueryFailedError, Repository } from 'typeorm';
import { ConfirmForgotPasswordDto } from '../dto/auth/confirm-forgot-password.dto';
import { LoginDto } from '../dto/auth/login.dto';
import { ResetPasswordDto } from '../dto/auth/reset-password.dto';
import { SignupDto } from '../dto/auth/signup.dto';
import { PasswordResetToken } from '../entities/password-reset-token.entity';
import { PendingRegistration } from '../entities/pending-registration.entity';
import { User } from '../entities/user.entity';
import type { JwtPayload } from '../interfaces/jwt-payload.interface';
import { MailService } from './mail.service';
import { TokenService } from './token.service';

const SALT_ROUNDS = 12;
const VERIFY_TTL_MS = 72 * 60 * 60 * 1000;
const RESET_TTL_MS = 10 * 60 * 1000;
// Compared against when the email is unknown, so timing doesn't reveal it.
const DUMMY_HASH = bcrypt.hashSync('dummy-password', SALT_ROUNDS);

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    @InjectRepository(User) private readonly users: Repository<User>,
    @InjectRepository(PendingRegistration)
    private readonly pending: Repository<PendingRegistration>,
    @InjectRepository(PasswordResetToken)
    private readonly resets: Repository<PasswordResetToken>,
    private readonly jwt: JwtService,
    private readonly mail: MailService,
    private readonly tokens: TokenService,
  ) {}

  async signup({ name, email, phone, password }: SignupDto) {
    if (await this.users.existsBy({ email })) {
      throw new ConflictException('Email already registered');
    }
    const { token, tokenHash, expiresAt } = this.tokens.create(VERIFY_TTL_MS);
    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    await this.pending.upsert(
      { name, email, phone, passwordHash, tokenHash, expiresAt },
      ['email'],
    );
    try {
      await this.mail.sendVerification(email, name, token);
    } catch (error) {
      this.logger.error('Verification mail failed', error);
      throw new ServiceUnavailableException(
        'Could not send the verification email, try again',
      );
    }
    return { message: 'Check your email to verify your account' };
  }

  async verifyEmail(token: string) {
    const tokenHash = this.tokens.hash(token);
    const found = await this.pending.findOneBy({ tokenHash });
    if (!found) throw new BadRequestException('Invalid or used token');
    if (found.expiresAt <= new Date()) {
      await this.pending.delete({ tokenHash });
      throw new GoneException('Token expired, sign up again');
    }

    const { name, email, phone, passwordHash } = found;
    try {
      await this.users.manager.transaction(async (manager) => {
        const { affected } = await manager.delete(PendingRegistration, {
          tokenHash,
        });
        if (!affected) throw new BadRequestException('Invalid or used token');
        await manager.insert(User, { name, email, phone, passwordHash });
      });
    } catch (error) {
      if (error instanceof QueryFailedError) {
        const { code } = error.driverError as { code?: string };
        if (code === '23505') {
          throw new ConflictException('Email already registered');
        }
      }
      throw error;
    }
    return { message: 'Email verified, you can log in', email };
  }

  async login({ email, password }: LoginDto) {
    const user = await this.users.findOneBy({ email });
    const matches = await bcrypt.compare(
      password,
      user?.passwordHash ?? DUMMY_HASH,
    );
    if (!user || !matches) {
      throw new UnauthorizedException('Wrong email or password');
    }
    return this.issueToken(user);
  }

  async resetPassword(
    user: User,
    { oldPassword, newPassword }: ResetPasswordDto,
  ) {
    if (!(await bcrypt.compare(oldPassword, user.passwordHash))) {
      throw new BadRequestException('Old password is wrong');
    }
    if (oldPassword === newPassword) {
      throw new BadRequestException(
        'New password must differ from the old one',
      );
    }
    await this.changePassword(user.id, newPassword);
    const updated = await this.users.findOneByOrFail({ id: user.id });
    return this.issueToken(updated);
  }

  async forgotPassword(email: string) {
    const user = await this.users.findOneBy({ email });
    if (user) {
      const { token, tokenHash, expiresAt } = this.tokens.create(RESET_TTL_MS);
      await this.resets.upsert({ userId: user.id, tokenHash, expiresAt }, [
        'userId',
      ]);
      // Not awaited: response time must not reveal whether the account exists.
      void this.mail
        .sendPasswordReset(user.email, user.name, token)
        .catch((error) => this.logger.error('Reset mail failed', error));
    }
    return { message: 'If that account exists, a reset link has been sent' };
  }

  async confirmForgotPassword({
    token,
    newPassword,
  }: ConfirmForgotPasswordDto) {
    const tokenHash = this.tokens.hash(token);
    const found = await this.resets.findOneBy({ tokenHash });
    if (!found) throw new BadRequestException('Invalid or used token');
    const { affected } = await this.resets.delete({ tokenHash });
    if (!affected) throw new BadRequestException('Invalid or used token');
    if (found.expiresAt <= new Date()) {
      throw new GoneException('Token expired, request a new link');
    }
    await this.changePassword(found.userId, newPassword);
    return { message: 'Password updated, log in with the new one' };
  }

  private async changePassword(userId: string, newPassword: string) {
    const passwordHash = await bcrypt.hash(newPassword, SALT_ROUNDS);
    await this.users.manager.transaction(async (manager) => {
      await manager.update(User, userId, { passwordHash });
      await manager.increment(User, { id: userId }, 'tokenVersion', 1);
      await manager.delete(PasswordResetToken, { userId });
    });
  }

  private async issueToken(user: User) {
    const payload: JwtPayload = { sub: user.id, ver: user.tokenVersion };
    return { accessToken: await this.jwt.signAsync(payload) };
  }
}
