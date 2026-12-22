import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString, Matches, MaxLength } from 'class-validator';
import { EmailField, NewPasswordField, trim } from './fields';

export class SignupDto {
  @ApiProperty({ example: 'Jane Doe' })
  @Transform(trim)
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @EmailField()
  email: string;

  @NewPasswordField()
  password: string;

  @ApiProperty({ example: '+919876543210' })
  @Transform(trim)
  @Matches(/^\+?[0-9]{7,15}$/, {
    message: 'phone must be 7-15 digits, optional leading +',
  })
  phone: string;
}
