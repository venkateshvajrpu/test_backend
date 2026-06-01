import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { TypeormStore } from 'connect-typeorm';
import session from 'express-session';
import passport from 'passport';
import { DataSource } from 'typeorm';
import { AppModule } from './app.module';
import { SessionEntity } from './database/primary/entities/session.entity';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  const dataSource = app.get(DataSource);
  const sessionRepository = dataSource.getRepository(SessionEntity);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  app.enableCors({
    origin: configService.get<string>('frontendUrl'),
    credentials: true,
  });

  app.use(
    session({
      secret: configService.get<string>('session.secret') ?? 'change_me',
      resave: false,
      saveUninitialized: false,
      store: new TypeormStore({
        cleanupLimit: 2,
        limitSubquery: false,
        ttl: Math.floor(
          (configService.get<number>('session.cookieMaxAge') ?? 86400000) / 1000,
        ),
      }).connect(sessionRepository),
      cookie: {
        secure: configService.get<boolean>('session.cookieSecure'),
        httpOnly: configService.get<boolean>('session.cookieHttpOnly'),
        maxAge: configService.get<number>('session.cookieMaxAge'),
        sameSite: configService.get<'lax' | 'strict' | 'none'>(
          'session.cookieSameSite',
        ),
      },
    }),
  );

  app.use(passport.initialize());
  app.use(passport.session());

  const port = configService.get<number>('appPort') ?? 3000;
  await app.listen(port);
}

bootstrap();
