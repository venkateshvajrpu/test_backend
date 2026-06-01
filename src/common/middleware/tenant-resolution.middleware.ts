import {
  BadRequestException,
  Injectable,
  NestMiddleware,
} from '@nestjs/common';
import { NextFunction, Response } from 'express';
import { ResolveTenantUseCase } from '../../pods/tenancy/features/tenant-resolution/application/resolve-tenant.use-case';
import { RequestWithTenant } from '../types/request-with-tenant.type';

@Injectable()
export class TenantResolutionMiddleware implements NestMiddleware {
  constructor(private readonly resolveTenantUseCase: ResolveTenantUseCase) {}

  async use(req: RequestWithTenant, _res: Response, next: NextFunction) {
    try {
      const headerTenantId = req.headers['x-tenant-id'] as string | undefined;
      req.tenant = await this.resolveTenantUseCase.execute(
        req.hostname,
        headerTenantId,
      );
      next();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unable to resolve tenant';
      next(new BadRequestException(message));
    }
  }
}
