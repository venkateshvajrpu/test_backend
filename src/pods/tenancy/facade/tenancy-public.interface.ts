import { TenantEntity } from '../../../database/primary/entities/tenant.entity';

export interface TenancyPublicInterface {
  resolveTenant(slug: string): Promise<TenantEntity>;
  getTenantConnection(tenant: TenantEntity): Promise<unknown>;
}
