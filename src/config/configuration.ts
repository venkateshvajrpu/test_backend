export default () => ({
  nodeEnv: process.env.NODE_ENV ?? 'development',
  appPort: parseInt(process.env.APP_PORT ?? '3000', 10),
  frontendUrl: process.env.FRONTEND_URL ?? 'http://localhost:4200',
  baseDomain: process.env.BASE_DOMAIN ?? 'localhost',
  db: {
    host: process.env.DB_HOST ?? '127.0.0.1',
    port: parseInt(process.env.DB_PORT ?? '3306', 10),
    username: process.env.DB_USER ?? 'platform',
    password: process.env.DB_PASSWORD ?? '',
    name: process.env.DB_NAME ?? 'platform_primary',
  },
  session: {
    secret: process.env.SESSION_SECRET ?? 'change_me_session_secret',
    cookieSecure: process.env.SESSION_COOKIE_SECURE === 'true',
    cookieHttpOnly: process.env.SESSION_COOKIE_HTTP_ONLY !== 'false',
    cookieMaxAge: parseInt(process.env.SESSION_COOKIE_MAX_AGE ?? '86400000', 10),
    cookieSameSite: (process.env.SESSION_COOKIE_SAME_SITE ?? 'lax') as
      | 'lax'
      | 'strict'
      | 'none',
  },
  syncDb: process.env.SYNC_DB === 'true',
});
