import { INestApplication, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import { frontendUrl } from './config/app.config';
import { basicAuth } from './config/basic-auth';

export function setupApp(app: INestApplication) {
  app.use(
    helmet({
      // Would force https and break Swagger UI on plain-http setups.
      contentSecurityPolicy: {
        directives: { upgradeInsecureRequests: null },
      },
    }),
  );
  app.enableCors({
    origin: new URL(frontendUrl(app.get(ConfigService))).origin,
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.enableShutdownHooks();

  const config = app.get(ConfigService);
  app.use(
    ['/api/docs', '/api/docs-json', '/api/docs-yaml'],
    basicAuth(
      config.getOrThrow<string>('SWAGGER_USER'),
      config.getOrThrow<string>('SWAGGER_PASSWORD'),
    ),
  );

  const document = new DocumentBuilder()
    .setTitle('Todo API')
    .setDescription(
      'Log in, copy accessToken, click **Authorize**, then call 🔒 routes.',
    )
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  SwaggerModule.setup(
    'api/docs',
    app,
    () => SwaggerModule.createDocument(app, document),
    { swaggerOptions: { persistAuthorization: true } },
  );
}
