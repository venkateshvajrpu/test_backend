import { Injectable } from '@nestjs/common';
import { GetCurrentAdminUseCase } from '../features/admin-auth/application/get-current-admin.use-case';
import { IdentityPublicInterface } from './identity-public.interface';

@Injectable()
export class IdentityFacade implements IdentityPublicInterface {
  constructor(private readonly getCurrentAdminUseCase: GetCurrentAdminUseCase) {}

  findAdminByEmail(email: string) {
    return this.getCurrentAdminUseCase.findByEmail(email);
  }

  findAdminById(id: string) {
    return this.getCurrentAdminUseCase.findById(id);
  }
}
