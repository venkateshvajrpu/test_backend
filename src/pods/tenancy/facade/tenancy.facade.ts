import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TenantConnectionManager } from '../../../database/tenant/tenant-connection.manager';
import { TenantEntity } from '../../../database/primary/entities/tenant.entity';
import { TenancyPublicInterface } from './tenancy-public.interface';

@Injectable()
export class TenancyFacade implements TenancyPublicInterface {
  constructor(
    @InjectRepository(TenantEntity)
    private readonly tenantRepository: Repository<TenantEntity>,
    private readonly tenantConnectionManager: TenantConnectionManager,
  ) {}

  async resolveTenant(slug: string): Promise<TenantEntity> {
    const tenant = await this.tenantRepository.findOne({
      where: { slug, isActive: true },
    });

    if (!tenant) {
      throw new NotFoundException(`Tenant '${slug}' not found`);
    }

    return tenant;
  }

  async getTenantConnection(tenant: TenantEntity) {
    if (!tenant.dbName) {
      throw new BadRequestException('Tenant database is not configured');
    }

    return this.tenantConnectionManager.getConnection(tenant);
  }
}
