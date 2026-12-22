import { ConfigService } from '@nestjs/config';
import { AppEnv } from '../enums/app-env.enum';

export function frontendUrl(config: ConfigService): string {
  const key =
    config.getOrThrow<AppEnv>('APP_ENV') === AppEnv.Hosted
      ? 'FRONTEND_URL_HOSTED'
      : 'FRONTEND_URL_LOCAL';
  return config.getOrThrow<string>(key).replace(/\/+$/, '');
}
