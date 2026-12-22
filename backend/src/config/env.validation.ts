import { plainToInstance, Type } from 'class-transformer';
import {
  IsEmail,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  Max,
  Min,
  MinLength,
  ValidateIf,
  validateSync,
} from 'class-validator';
import { AppEnv } from '../enums/app-env.enum';

const url = { require_tld: false, require_protocol: true };

class Env {
  @IsEnum(AppEnv)
  APP_ENV: AppEnv;

  @ValidateIf((env: Env) => env.APP_ENV === AppEnv.Local)
  @IsUrl(url)
  FRONTEND_URL_LOCAL: string;

  @ValidateIf((env: Env) => env.APP_ENV === AppEnv.Hosted)
  @IsUrl(url)
  FRONTEND_URL_HOSTED: string;

  @IsString()
  @IsNotEmpty()
  DATABASE_URL: string;

  @MinLength(32)
  JWT_SECRET: string;

  @IsOptional()
  @IsString()
  JWT_EXPIRES_IN?: string;

  @IsString()
  @IsNotEmpty()
  SWAGGER_USER: string;

  @MinLength(12)
  SWAGGER_PASSWORD: string;

  @IsString()
  @IsNotEmpty()
  SMTP_HOST: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(65535)
  SMTP_PORT: number;

  @IsString()
  @IsNotEmpty()
  SMTP_USERNAME: string;

  @IsString()
  @IsNotEmpty()
  SMTP_PASSWORD: string;

  @IsEmail()
  SMTP_FROM_EMAIL: string;
}

export function validateEnv(config: Record<string, unknown>) {
  const errors = validateSync(plainToInstance(Env, config));
  if (errors.length) {
    const names = errors.map((error) => error.property).join(', ');
    throw new Error(`Invalid or missing env vars: ${names}`);
  }
  return config;
}
