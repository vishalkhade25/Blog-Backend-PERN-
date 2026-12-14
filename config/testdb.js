import { db,pool } from "./db.js";
import { sql } from "drizzle-orm";

try {
    const result = await db.execute(sql`SELECT 1 AS connected`);

    console.log("Database connected successfully!");
    console.log(result.rows);

} catch (error) {
    console.error("Database connection failed:", error);

} finally {
    await pool.end();
}