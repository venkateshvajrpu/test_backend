import { Module } from '@nestjs/common';
import { AdminFacade } from './facade/admin.facade';
import { ADMIN_FACADE } from './facade/admin.tokens';
import { DashboardModule } from './features/dashboard/dashboard.module';

@Module({
  imports: [DashboardModule],
  providers: [
    AdminFacade,
    {
      provide: ADMIN_FACADE,
      useExisting: AdminFacade,
    },
  ],
  exports: [AdminFacade, ADMIN_FACADE, DashboardModule],
})
export class AdminModule {}
