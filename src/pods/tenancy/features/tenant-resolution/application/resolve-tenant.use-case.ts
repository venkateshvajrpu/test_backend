import { BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TenancyFacade } from '../../../facade/tenancy.facade';

@Injectable()
export class ResolveTenantUseCase {
  constructor(
    private readonly tenancyFacade: TenancyFacade,
    private readonly configService: ConfigService,
  ) {}

  async execute(hostname: string, headerTenantId?: string) {
    const subdomain = this.extractSubdomain(hostname);
    const normalizedHeader = headerTenantId?.trim().toLowerCase();

    if (subdomain && normalizedHeader && subdomain !== normalizedHeader) {
      throw new BadRequestException(
        'Tenant context conflict between subdomain and x-tenant-id',
      );
    }

    const tenantSlug = subdomain ?? normalizedHeader;
    if (!tenantSlug) {
      throw new BadRequestException('Tenant context missing');
    }

    return this.tenancyFacade.resolveTenant(tenantSlug);
  }

  private extractSubdomain(hostname: string): string | undefined {
    const baseDomain = this.configService.get<string>('baseDomain') ?? 'localhost';
    const host = hostname.split(':')[0].toLowerCase();

    if (host === baseDomain || host === 'localhost' || host === '127.0.0.1') {
      return undefined;
    }

    if (host.endsWith(`.${baseDomain}`)) {
      return host.replace(`.${baseDomain}`, '').split('.')[0];
    }

    const parts = host.split('.');
    if (parts.length > 2) {
      return parts[0];
    }

    return undefined;
  }
}
