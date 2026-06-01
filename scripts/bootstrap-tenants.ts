import 'reflect-metadata';
import * as bcrypt from 'bcrypt';
import { DataSource } from 'typeorm';
import { AdminUserEntity } from '../src/database/primary/entities/admin-user.entity';
import { SessionAuditEntity, SessionEntity } from '../src/database/primary/entities/session.entity';
import { TenantEntity } from '../src/database/primary/entities/tenant.entity';

async function bootstrap() {
  const dataSource = new DataSource({
    type: 'mariadb',
    host: process.env.DB_HOST ?? '127.0.0.1',
    port: parseInt(process.env.DB_PORT ?? '3306', 10),
    username: process.env.DB_USER ?? 'platform',
    password: process.env.DB_PASSWORD ?? 'change_me_db_password',
    database: process.env.DB_NAME ?? 'platform_primary',
    entities: [TenantEntity, AdminUserEntity, SessionEntity, SessionAuditEntity],
    synchronize: true,
  });

  await dataSource.initialize();
  const tenantRepository = dataSource.getRepository(TenantEntity);
  const adminRepository = dataSource.getRepository(AdminUserEntity);

  const tenants = [
    {
      slug: 'demo-a',
      dbName: 'tenant_demo_a',
      displayName: 'Demo Vendor A',
    },
    {
      slug: 'demo-b',
      dbName: 'tenant_demo_b',
      displayName: 'Demo Vendor B',
    },
  ];

  for (const tenantSeed of tenants) {
    let tenant = await tenantRepository.findOne({
      where: { slug: tenantSeed.slug },
    });

    if (!tenant) {
      tenant = tenantRepository.create(tenantSeed);
      tenant = await tenantRepository.save(tenant);
    }

    const adminEmail = `admin@${tenantSeed.slug}.local`;
    const existingAdmin = await adminRepository.findOne({
      where: { email: adminEmail },
    });

    if (!existingAdmin) {
      const passwordHash = await bcrypt.hash('Admin@12345', 10);
      await adminRepository.save(
        adminRepository.create({
          email: adminEmail,
          passwordHash,
          tenantId: tenant.id,
        }),
      );
    }
  }

  await dataSource.destroy();
  console.log('Seed completed.');
}

bootstrap().catch((error) => {
  console.error(error);
  process.exit(1);
});
