import { pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";


export const usersTable = pgTable("users", {
 id: uuid("id").primaryKey().defaultRandom(),
 fullName: varchar("fullName", {length: 100}).notNull(),
 email: varchar("email").notNull().unique(),
 password: varchar("password").notNull(),
 createdAt: timestamp("created_at").defaultNow()
});