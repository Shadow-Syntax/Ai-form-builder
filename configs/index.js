import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schema';

console.log('Database URL:', process.env.NEXT_PUBLIC_DATABASE_URL_CONFIG); // Debugging

const sql = neon(process.env.NEXT_PUBLIC_DATABASE_URL_CONFIG);
export const db = drizzle(sql, { schema });