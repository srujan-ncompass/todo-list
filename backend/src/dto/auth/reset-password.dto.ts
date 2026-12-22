import { NewPasswordField, RequiredStringField } from './fields';

export class ResetPasswordDto {
  @RequiredStringField('S3curePassw0rd')
  oldPassword: string;

  @NewPasswordField()
  newPassword: string;
}
