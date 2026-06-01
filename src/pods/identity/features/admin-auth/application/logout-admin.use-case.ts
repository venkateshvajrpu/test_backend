import { Injectable } from '@nestjs/common';
import { Request } from 'express';

@Injectable()
export class LogoutAdminUseCase {
  execute(req: Request): Promise<void> {
    return new Promise((resolve, reject) => {
      req.session.destroy((error) => {
        if (error) {
          reject(error);
          return;
        }

        resolve();
      });
    });
  }
}
