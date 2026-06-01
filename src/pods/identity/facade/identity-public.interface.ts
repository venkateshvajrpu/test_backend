import { AdminUserEntity } from '../../../database/primary/entities/admin-user.entity';

export interface IdentityPublicInterface {
  findAdminByEmail(email: string): Promise<AdminUserEntity | null>;
  findAdminById(id: string): Promise<AdminUserEntity | null>;
}
