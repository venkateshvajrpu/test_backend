import { Inject, Injectable } from '@nestjs/common';
import { ADMIN_USER_REPOSITORY } from '../../../facade/identity.tokens';
import type { AdminUserRepository } from '../domain/admin-user.repository';

@Injectable()
export class GetCurrentAdminUseCase {
  constructor(
    @Inject(ADMIN_USER_REPOSITORY)
    private readonly adminUserRepository: AdminUserRepository,
  ) {}

  findByEmail(email: string) {
    return this.adminUserRepository.findByEmail(email.toLowerCase());
  }

  findById(id: string) {
    return this.adminUserRepository.findById(id);
  }
}
