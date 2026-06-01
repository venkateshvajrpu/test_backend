import { Module } from '@nestjs/common';
import { IdentityFacade } from './facade/identity.facade';
import { IDENTITY_FACADE } from './facade/identity.tokens';
import { AdminAuthModule } from './features/admin-auth/admin-auth.module';

@Module({
  imports: [AdminAuthModule],
  providers: [
    IdentityFacade,
    {
      provide: IDENTITY_FACADE,
      useExisting: IdentityFacade,
    },
  ],
  exports: [IdentityFacade, IDENTITY_FACADE, AdminAuthModule],
})
export class IdentityModule {}
