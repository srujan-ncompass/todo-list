import { applyDecorators } from '@nestjs/common';
import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsByteLength,
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

export const EmailField = () =>
  applyDecorators(
    ApiProperty({ example: 'jane@example.com' }),
    Transform(({ value }: { value: unknown }) =>
      typeof value === 'string' ? value.trim().toLowerCase() : value,
    ),
    IsEmail(),
    MaxLength(254),
  );

// bcrypt ignores everything past 72 bytes.
export const NewPasswordField = () =>
  applyDecorators(
    ApiProperty({ example: 'S3curePassw0rd', minLength: 8, maxLength: 72 }),
    IsString(),
    MinLength(8),
    IsByteLength(0, 72),
  );

export const RequiredStringField = (example: string) =>
  applyDecorators(
    ApiProperty({ example }),
    IsString(),
    IsNotEmpty(),
    MaxLength(200),
  );
