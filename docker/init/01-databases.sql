CREATE DATABASE IF NOT EXISTS platform_primary;
CREATE DATABASE IF NOT EXISTS tenant_demo_a;
CREATE DATABASE IF NOT EXISTS tenant_demo_b;

GRANT ALL PRIVILEGES ON platform_primary.* TO 'platform'@'%';
GRANT ALL PRIVILEGES ON tenant_demo_a.* TO 'platform'@'%';
GRANT ALL PRIVILEGES ON tenant_demo_b.* TO 'platform'@'%';
FLUSH PRIVILEGES;
