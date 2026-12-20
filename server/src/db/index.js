import dotenv from "dotenv"
import { drizzle } from 'drizzle-orm/neon-http';
import { sql } from "drizzle-orm";
import chalk from "chalk";

dotenv.config();

export const db = drizzle(process.env.DATABASE_URL);

await db.execute(sql`select 1`);

console.log(chalk.yellow("Database connected successfully"));
