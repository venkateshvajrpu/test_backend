import { Request } from 'express';
import { TenantEntity } from '../../database/primary/entities/tenant.entity';

export interface AuthenticatedAdmin {
  id: string;
  email: string;
  tenantId: string;
  tenantSlug: string;
}

export type RequestWithTenant = Request & {
  tenant?: TenantEntity;
  user?: AuthenticatedAdmin;
};
