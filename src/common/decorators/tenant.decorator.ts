import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { RequestWithTenant } from '../types/request-with-tenant.type';

export const CurrentTenant = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<RequestWithTenant>();
    return request.tenant;
  },
);
