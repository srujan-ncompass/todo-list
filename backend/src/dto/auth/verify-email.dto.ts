import { RequiredStringField } from './fields';

export class VerifyEmailDto {
  @RequiredStringField('token-from-the-email-link')
  token: string;
}
