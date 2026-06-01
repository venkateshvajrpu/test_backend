import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AdminUserEntity } from '../../../../../database/primary/entities/admin-user.entity';
import { AdminUserRepository } from '../domain/admin-user.repository';

@Injectable()
export class TypeormAdminUserRepository implements AdminUserRepository {
  constructor(
    @InjectRepository(AdminUserEntity)
    private readonly adminRepository: Repository<AdminUserEntity>,
  ) {}

  findByEmail(email: string) {
    return this.adminRepository.findOne({ where: { email } });
  }

  findById(id: string) {
    return this.adminRepository.findOne({ where: { id } });
  }
}
