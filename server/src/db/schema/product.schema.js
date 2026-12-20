import { pgTable, uuid, varchar, timestamp } from "drizzle-orm/pg-core";

export const productsTable = pgTable("products", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 100 }).notNull(),
  description: varchar("description", { length: 500 }).notNull(),
  price: varchar("price", { length: 20 }).notNull(),
  createdAt: timestamp("created_at").defaultNow()
});
