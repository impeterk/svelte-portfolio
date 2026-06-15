import { defineConfig } from 'drizzle-kit';

if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not set');
const dialect = process.env.NODE_ENV === 'dev' ? 'sqlite' : 'turso';
console.log(dialect);

export default defineConfig({
	schema: './src/lib/server/db/schema.ts',
	dialect: dialect,
	dbCredentials: { url: process.env.DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN || '' },
	verbose: true,
	strict: true
});
