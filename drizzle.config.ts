import type { Config } from 'drizzle-kit';

export default {
  schema: 'src-electron/drizzle/schema.ts',
  out: 'drizzle',
  driver: 'better-sqlite3',
  dbCredentials: {
    url: './dev-data.db',
  },
} satisfies Config;