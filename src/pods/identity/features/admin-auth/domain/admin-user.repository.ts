import { AdminUserEntity } from '../../../../../database/primary/entities/admin-user.entity';

export interface AdminUserRepository {
  findByEmail(email: string): Promise<AdminUserEntity | null>;
  findById(id: string): Promise<AdminUserEntity | null>;
}
