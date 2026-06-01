import { Module } from '@nestjs/common';
import { GetDashboardSummaryUseCase } from './application/get-dashboard-summary.use-case';
import { AdminDashboardController } from './presentation/admin-dashboard.controller';

@Module({
  controllers: [AdminDashboardController],
  providers: [GetDashboardSummaryUseCase],
  exports: [GetDashboardSummaryUseCase],
})
export class DashboardModule {}
