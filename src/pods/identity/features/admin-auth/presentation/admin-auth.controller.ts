import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthenticatedGuard } from '../../../../../common/guards/authenticated.guard';
import type { RequestWithTenant } from '../../../../../common/types/request-with-tenant.type';
import { LogoutAdminUseCase } from '../application/logout-admin.use-case';
import { LoginDto } from './dto/login.dto';

@Controller('admin/auth')
export class AdminAuthController {
  constructor(private readonly logoutAdminUseCase: LogoutAdminUseCase) {}

  @Post('login')
  @HttpCode(200)
  @UseGuards(AuthGuard('admin-local'))
  login(@Req() req: RequestWithTenant) {
    return {
      id: req.user?.id,
      email: req.user?.email,
      tenantId: req.user?.tenantId,
      tenantSlug: req.user?.tenantSlug,
    };
  }

  @Post('logout')
  @HttpCode(204)
  @UseGuards(AuthenticatedGuard)
  async logout(@Req() req: RequestWithTenant) {
    await new Promise<void>((resolve, reject) => {
      req.logout((error) => {
        if (error) {
          reject(error);
          return;
        }

        resolve();
      });
    });

    await this.logoutAdminUseCase.execute(req);
  }

  @Get('me')
  @UseGuards(AuthenticatedGuard)
  me(@Req() req: RequestWithTenant) {
    return {
      id: req.user?.id,
      email: req.user?.email,
      tenantId: req.user?.tenantId,
      tenantSlug: req.user?.tenantSlug,
    };
  }
}
