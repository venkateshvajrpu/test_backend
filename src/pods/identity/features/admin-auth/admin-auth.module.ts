import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { PrimaryDatabaseModule } from '../../../../database/primary/primary.module';
import { ADMIN_USER_REPOSITORY } from '../../facade/identity.tokens';
import { GetCurrentAdminUseCase } from './application/get-current-admin.use-case';
import { LoginAdminUseCase } from './application/login-admin.use-case';
import { LogoutAdminUseCase } from './application/logout-admin.use-case';
import { AdminLocalStrategy } from './infrastructure/admin-local.strategy';
import { AdminSessionSerializer } from './infrastructure/admin-session.serializer';
import { TypeormAdminUserRepository } from './infrastructure/typeorm-admin-user.repository';
import { AdminAuthController } from './presentation/admin-auth.controller';

@Module({
  imports: [PrimaryDatabaseModule, PassportModule.register({ session: true })],
  controllers: [AdminAuthController],
  providers: [
    LoginAdminUseCase,
    LogoutAdminUseCase,
    GetCurrentAdminUseCase,
    AdminLocalStrategy,
    AdminSessionSerializer,
    {
      provide: ADMIN_USER_REPOSITORY,
      useClass: TypeormAdminUserRepository,
    },
  ],
  exports: [GetCurrentAdminUseCase, ADMIN_USER_REPOSITORY],
})
export class AdminAuthModule {}
