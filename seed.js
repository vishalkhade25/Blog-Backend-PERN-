
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { db, pool } from "./config/db.js";
import usersTable from "./models/user.model.js";
import blogTable from "./models/blog.model.js";

dotenv.config();

const seedData = async () => {
    try {
        // 1. Create dummy users
        const dummyUsers = [
            { username: "vishal_test", password: "Test@12345" },
            { username: "rahul_test", password: "Test@12345" },
            { username: "priya_test", password: "Test@12345" }
        ];

        const insertedUsers = [];

        for (const user of dummyUsers) {
            const hashedPassword = await bcrypt.hash(user.password, 10);

            const [insertedUser] = await db
                .insert(usersTable)
                .values({
                    username: user.username,
                    password: hashedPassword
                })
                .returning({
                    id: usersTable.id,
                    username: usersTable.username
                });

            insertedUsers.push(insertedUser);
        }

        // 2. Create dummy blogs
        const dummyBlogs = [
            {
                title: "Learning PERN Stack",
                content: "Learning PostgreSQL, Express, React and Node.js.",
                userId: insertedUsers[0].id
            },
            {
                title: "Understanding Drizzle ORM",
                content: "Drizzle ORM simplifies database operations.",
                userId: insertedUsers[0].id
            },
            {
                title: "My First Backend Project",
                content: "Building REST APIs using Express and PostgreSQL.",
                userId: insertedUsers[1].id
            },
            {
                title: "Understanding SQL Joins",
                content: "SQL joins help retrieve related data.",
                userId: insertedUsers[1].id
            },
            {
                title: "Why I Love Programming",
                content: "Programming helps solve real-world problems.",
                userId: insertedUsers[2].id
            }
        ];

        await db.insert(blogTable).values(dummyBlogs);

        console.log("Database seeded successfully!");
        console.log("Inserted users:", insertedUsers);
    } catch (error) {
        console.error("Seeding failed:", error);
    } finally {
        await pool.end();
    }
};

seedData();
