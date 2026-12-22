import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createTransport, Transporter } from 'nodemailer';
import { frontendUrl } from '../config/app.config';

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

@Injectable()
export class MailService {
  private readonly transporter: Transporter;

  constructor(private readonly config: ConfigService) {
    const port = Number(config.getOrThrow('SMTP_PORT'));
    this.transporter = createTransport({
      host: config.getOrThrow<string>('SMTP_HOST'),
      port,
      secure: port === 465,
      requireTLS: port !== 465,
      auth: {
        user: config.getOrThrow<string>('SMTP_USERNAME'),
        pass: config.getOrThrow<string>('SMTP_PASSWORD'),
      },
      connectionTimeout: 10_000,
    });
  }

  sendVerification(to: string, name: string, token: string) {
    return this.send(to, name, {
      subject: 'Verify your email',
      action: 'Verify email',
      path: 'verify-email',
      token,
      expiry: '72 hours',
    });
  }

  sendPasswordReset(to: string, name: string, token: string) {
    return this.send(to, name, {
      subject: 'Reset your password',
      action: 'Reset password',
      path: 'reset-password',
      token,
      expiry: '10 minutes',
    });
  }

  private async send(
    to: string,
    name: string,
    mail: Record<'subject' | 'action' | 'path' | 'token' | 'expiry', string>,
  ) {
    const link = `${frontendUrl(this.config)}/${mail.path}?token=${mail.token}`;
    const ignore = 'Did not ask for this? Ignore this email.';
    await this.transporter.sendMail({
      from: this.config.getOrThrow<string>('SMTP_FROM_EMAIL'),
      to,
      subject: mail.subject,
      text: `Hi ${name},\n\n${mail.action}: ${link}\n\nExpires in ${mail.expiry}. ${ignore}`,
      html: `<p>Hi ${escapeHtml(name)},</p>
<p><a href="${link}" style="background:#2563eb;color:#fff;padding:10px 18px;border-radius:6px;text-decoration:none">${mail.action}</a></p>
<p>Expires in ${mail.expiry}. ${ignore}</p>`,
    });
  }
}
