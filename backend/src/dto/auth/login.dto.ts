import { EmailField, RequiredStringField } from './fields';

export class LoginDto {
  @EmailField()
  email: string;

  @RequiredStringField('S3curePassw0rd')
  password: string;
}
