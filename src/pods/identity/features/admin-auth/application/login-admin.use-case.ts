import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { AdminUserEntity } from '../../../../../database/primary/entities/admin-user.entity';
import { TenantEntity } from '../../../../../database/primary/entities/tenant.entity';
import { ADMIN_USER_REPOSITORY } from '../../../facade/identity.tokens';
import type { AdminUserRepository } from '../domain/admin-user.repository';

@Injectable()
export class LoginAdminUseCase {
  constructor(
    @Inject(ADMIN_USER_REPOSITORY)
    private readonly adminUserRepository: AdminUserRepository,
  ) {}

  async execute(
    email: string,
    password: string,
    tenant: TenantEntity,
  ): Promise<AdminUserEntity> {
    const admin = await this.adminUserRepository.findByEmail(
      email.toLowerCase(),
    );

    if (!admin || admin.tenantId !== tenant.id) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isValid = await bcrypt.compare(password, admin.passwordHash);
    if (!isValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return admin;
  }
}
