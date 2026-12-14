import usersTable from "./user.model.js";
import { integer, pgTable, text, timestamp, varchar } from "drizzle-orm/pg-core";

const blogTable = pgTable("blogs",{
    id : integer().primaryKey().generatedAlwaysAsIdentity(),
    title : varchar({length : 255}).notNull(),
    content : text().notNull(),
    userId : integer("user_id").notNull().references(()=>usersTable.id),
    createdAt : timestamp().defaultNow()
})

export default blogTable;