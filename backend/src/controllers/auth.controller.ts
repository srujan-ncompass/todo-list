import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { CurrentUser } from '../decorators/current-user.decorator';
import { Public } from '../decorators/public.decorator';
import { ConfirmForgotPasswordDto } from '../dto/auth/confirm-forgot-password.dto';
import { ForgotPasswordDto } from '../dto/auth/forgot-password.dto';
import { LoginDto } from '../dto/auth/login.dto';
import { ResetPasswordDto } from '../dto/auth/reset-password.dto';
import { SignupDto } from '../dto/auth/signup.dto';
import { VerifyEmailDto } from '../dto/auth/verify-email.dto';
import { User } from '../entities/user.entity';
import { AuthService } from '../services/auth.service';

@ApiTags('auth')
@Throttle({ default: { limit: 10, ttl: 60_000 } })
@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Public()
  @Post('signup')
  @HttpCode(HttpStatus.ACCEPTED)
  @ApiOperation({ summary: 'Sign up: mails a verify link, valid 72 h' })
  signup(@Body() dto: SignupDto) {
    return this.auth.signup(dto);
  }

  @Public()
  @Post('verify-email')
  @ApiOperation({ summary: 'Verify the emailed token and create the account' })
  verifyEmail(@Body() dto: VerifyEmailDto) {
    return this.auth.verifyEmail(dto.token);
  }

  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Log in: returns accessToken' })
  login(@Body() dto: LoginDto) {
    return this.auth.login(dto);
  }

  @ApiBearerAuth()
  @Post('reset-password')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Change password while logged in: new accessToken' })
  resetPassword(@CurrentUser() user: User, @Body() dto: ResetPasswordDto) {
    return this.auth.resetPassword(user, dto);
  }

  @Public()
  @Post('forgot-password')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Mail a reset link, valid 10 min' })
  forgotPassword(@Body() dto: ForgotPasswordDto) {
    return this.auth.forgotPassword(dto.email);
  }

  @Public()
  @Post('forgot-password/confirm')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Set a new password with the emailed token' })
  confirmForgotPassword(@Body() dto: ConfirmForgotPasswordDto) {
    return this.auth.confirmForgotPassword(dto);
  }
}
