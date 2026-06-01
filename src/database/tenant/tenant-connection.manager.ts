import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DataSource } from 'typeorm';
import { TenantEntity } from '../primary/entities/tenant.entity';

@Injectable()
export class TenantConnectionManager implements OnModuleDestroy {
  private readonly connections = new Map<string, DataSource>();

  constructor(private readonly configService: ConfigService) {}

  async getConnection(tenant: TenantEntity): Promise<DataSource> {
    const existing = this.connections.get(tenant.id);
    if (existing?.isInitialized) {
      return existing;
    }

    const dataSource = new DataSource({
      type: 'mariadb',
      host: this.configService.get<string>('db.host'),
      port: this.configService.get<number>('db.port'),
      username: this.configService.get<string>('db.username'),
      password: this.configService.get<string>('db.password'),
      database: tenant.dbName,
      entities: [],
      synchronize: this.configService.get<boolean>('syncDb'),
      logging: this.configService.get<string>('nodeEnv') === 'development',
    });

    await dataSource.initialize();
    this.connections.set(tenant.id, dataSource);
    return dataSource;
  }

  async onModuleDestroy() {
    await Promise.all(
      [...this.connections.values()].map(async (connection) => {
        if (connection.isInitialized) {
          await connection.destroy();
        }
      }),
    );
  }
}
