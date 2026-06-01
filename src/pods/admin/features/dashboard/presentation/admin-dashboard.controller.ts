import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { AuthenticatedGuard } from '../../../../../common/guards/authenticated.guard';
import type { RequestWithTenant } from '../../../../../common/types/request-with-tenant.type';
import { GetDashboardSummaryUseCase } from '../application/get-dashboard-summary.use-case';

@Controller('admin/dashboard')
@UseGuards(AuthenticatedGuard)
export class AdminDashboardController {
  constructor(
    private readonly getDashboardSummaryUseCase: GetDashboardSummaryUseCase,
  ) {}

  @Get('summary')
  summary(@Req() req: RequestWithTenant) {
    return this.getDashboardSummaryUseCase.execute(req.tenant?.slug ?? '');
  }
}
