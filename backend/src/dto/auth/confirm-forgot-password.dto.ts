import { NewPasswordField, RequiredStringField } from './fields';

export class ConfirmForgotPasswordDto {
  @RequiredStringField('token-from-the-email-link')
  token: string;

  @NewPasswordField()
  newPassword: string;
}
