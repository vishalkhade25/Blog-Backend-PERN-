import { integer, pgTable, timestamp, varchar } from "drizzle-orm/pg-core";

const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  username: varchar({length :255}).notNull().unique(),
  password: varchar({length :255}).notNull(),
  createdAt : timestamp().defaultNow()
});

export default usersTable;