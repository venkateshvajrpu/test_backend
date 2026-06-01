import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { RequestWithTenant } from '../types/request-with-tenant.type';

@Injectable()
export class AuthenticatedGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<RequestWithTenant>();

    if (request.isAuthenticated?.()) {
      return true;
    }

    throw new UnauthorizedException('Authentication required');
  }
}
