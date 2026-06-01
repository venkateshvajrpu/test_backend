import { Module } from '@nestjs/common';
import { TenantResolutionMiddleware } from '../../common/middleware/tenant-resolution.middleware';
import { PrimaryDatabaseModule } from '../../database/primary/primary.module';
import { TenantDatabaseModule } from '../../database/tenant/tenant.module';
import { TenancyFacade } from './facade/tenancy.facade';
import { TENANCY_FACADE } from './facade/tenancy.tokens';
import { TenantResolutionModule } from './features/tenant-resolution/tenant-resolution.module';

@Module({
  imports: [PrimaryDatabaseModule, TenantDatabaseModule, TenantResolutionModule],
  providers: [
    TenancyFacade,
    TenantResolutionMiddleware,
    {
      provide: TENANCY_FACADE,
      useExisting: TenancyFacade,
    },
  ],
  exports: [
    TenancyFacade,
    TENANCY_FACADE,
    TenantResolutionModule,
    TenantResolutionMiddleware,
  ],
})
export class TenancyModule {}
