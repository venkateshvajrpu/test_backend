import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-local';
import { RequestWithTenant } from '../../../../../common/types/request-with-tenant.type';
import { LoginAdminUseCase } from '../application/login-admin.use-case';

@Injectable()
export class AdminLocalStrategy extends PassportStrategy(Strategy, 'admin-local') {
  constructor(private readonly loginAdminUseCase: LoginAdminUseCase) {
    super({
      usernameField: 'email',
      passwordField: 'password',
      passReqToCallback: true,
    });
  }

  async validate(req: RequestWithTenant, email: string, password: string) {
    if (!req.tenant) {
      throw new UnauthorizedException('Tenant context required');
    }

    const admin = await this.loginAdminUseCase.execute(
      email,
      password,
      req.tenant,
    );

    return {
      id: admin.id,
      email: admin.email,
      tenantId: admin.tenantId,
      tenantSlug: admin.tenant.slug,
    };
  }
}
