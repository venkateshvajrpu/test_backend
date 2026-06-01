import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TenantResolutionMiddleware } from './common/middleware/tenant-resolution.middleware';
import configuration from './config/configuration';
import { validateEnv } from './config/env.validation';
import { PrimaryDatabaseModule } from './database/primary/primary.module';
import { AdminModule } from './pods/admin/admin.module';
import { BillingModule } from './pods/billing/billing.module';
import { IdentityModule } from './pods/identity/identity.module';
import { TenancyModule } from './pods/tenancy/tenancy.module';
import { HealthController } from './health.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      validate: validateEnv,
    }),
    PrimaryDatabaseModule,
    TenancyModule,
    IdentityModule,
    AdminModule,
    BillingModule,
  ],
  controllers: [HealthController],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(TenantResolutionMiddleware)
      .exclude({ path: 'health', method: RequestMethod.GET })
      .forRoutes('*');
  }
}
