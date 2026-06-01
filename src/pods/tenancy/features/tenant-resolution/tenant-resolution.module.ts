import { Module } from '@nestjs/common';
import { ResolveTenantUseCase } from './application/resolve-tenant.use-case';

@Module({
  providers: [ResolveTenantUseCase],
  exports: [ResolveTenantUseCase],
})
export class TenantResolutionModule {}
