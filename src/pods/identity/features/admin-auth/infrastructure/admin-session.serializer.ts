import { Injectable } from '@nestjs/common';
import { PassportSerializer } from '@nestjs/passport';
import { GetCurrentAdminUseCase } from '../application/get-current-admin.use-case';

@Injectable()
export class AdminSessionSerializer extends PassportSerializer {
  constructor(private readonly getCurrentAdminUseCase: GetCurrentAdminUseCase) {
    super();
  }

  serializeUser(
    user: { id: string },
    done: (error: Error | null, id?: string) => void,
  ) {
    done(null, user.id);
  }

  async deserializeUser(
    id: string,
    done: (error: Error | null, user?: unknown) => void,
  ) {
    try {
      const admin = await this.getCurrentAdminUseCase.findById(id);
      if (!admin) {
        done(null, false);
        return;
      }

      done(null, {
        id: admin.id,
        email: admin.email,
        tenantId: admin.tenantId,
        tenantSlug: admin.tenant.slug,
      });
    } catch (error) {
      done(error as Error);
    }
  }
}
