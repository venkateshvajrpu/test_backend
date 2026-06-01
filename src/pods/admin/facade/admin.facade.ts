import { Injectable } from '@nestjs/common';
import { GetDashboardSummaryUseCase } from '../features/dashboard/application/get-dashboard-summary.use-case';

@Injectable()
export class AdminFacade {
  constructor(
    private readonly getDashboardSummaryUseCase: GetDashboardSummaryUseCase,
  ) {}

  getDashboardSummary(tenantSlug: string) {
    return this.getDashboardSummaryUseCase.execute(tenantSlug);
  }
}
