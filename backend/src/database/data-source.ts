import { DataSource, DataSourceOptions } from 'typeorm';
import { PasswordResetToken } from '../entities/password-reset-token.entity';
import { PendingRegistration } from '../entities/pending-registration.entity';
import { Task } from '../entities/task.entity';
import { User } from '../entities/user.entity';
import { Init1797933178663 } from './migrations/1797933178663-Init';

export const dataSourceOptions = (url: string): DataSourceOptions => ({
  type: 'postgres',
  url,
  entities: [User, PendingRegistration, PasswordResetToken, Task],
  migrations: [Init1797933178663],
  migrationsRun: true,
  uuidExtension: 'pgcrypto',
});

export default new DataSource(
  dataSourceOptions(process.env.DATABASE_URL ?? ''),
);
