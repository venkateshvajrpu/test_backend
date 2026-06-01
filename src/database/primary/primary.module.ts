import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminUserEntity } from './entities/admin-user.entity';
import { SessionAuditEntity, SessionEntity } from './entities/session.entity';
import { TenantEntity } from './entities/tenant.entity';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'mariadb',
        host: configService.get<string>('db.host'),
        port: configService.get<number>('db.port'),
        username: configService.get<string>('db.username'),
        password: configService.get<string>('db.password'),
        database: configService.get<string>('db.name'),
        entities: [
          TenantEntity,
          AdminUserEntity,
          SessionEntity,
          SessionAuditEntity,
        ],
        synchronize: configService.get<boolean>('syncDb'),
        logging: configService.get<string>('nodeEnv') === 'development',
      }),
    }),
    TypeOrmModule.forFeature([
      TenantEntity,
      AdminUserEntity,
      SessionEntity,
      SessionAuditEntity,
    ]),
  ],
  exports: [TypeOrmModule],
})
export class PrimaryDatabaseModule {}
