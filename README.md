
# Blog Backend API (PERN)

## 📌 Overview

A simple Blog REST API built using Node.js, Express.js, PostgreSQL, and Drizzle ORM.

This project allows users to register, log in, and manage their blogs with JWT-based authentication and authorization.

I implemented this project purely for learning purposes to understand the PERN stack, PostgreSQL, Drizzle ORM, database relationships, SQL queries, and backend API development.

**Note:** This is a backend-only project. No frontend has been implemented.

## 🛠️ Tech Stack

- **Node.js** – JavaScript runtime
- **Express.js** – Backend framework
- **PostgreSQL** – Relational database
- **Neon** – Cloud PostgreSQL database
- **Drizzle ORM** – Database ORM
- **pg** – PostgreSQL driver
- **bcryptjs** – Password hashing
- **jsonwebtoken** – JWT authentication
- **dotenv** – Environment variable management
- **Postman** – API testing

## 🚀 Features

- User Registration and Login
- Password hashing using bcrypt
- JWT-based authentication
- Create, Read, Update and Delete blogs
- Get all blogs
- Get blogs created by the logged-in user
- Get a single blog with author details
- Authorization to prevent users from modifying other users' blogs
- One-to-Many relationship between Users and Blogs

## 📡 API Documentation

Base URLs:

- User APIs: `http://localhost:5000/accounts/api`
- Blog APIs: `http://localhost:5000/blogs/api`

### User Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/accounts/api/register` | Register a new user |
| POST | `/accounts/api/login` | Login user |

### Blog Routes

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/blogs/api/new` | Create a blog | Required |
| GET | `/blogs/api/all` | Get all blogs | Not Required |
| GET | `/blogs/api/myblogs` | Get logged-in user's blogs | Required |
| GET | `/blogs/api/:id` | Get a single blog | Not Required |
| PUT | `/blogs/api/:id` | Update a blog | Required |
| DELETE | `/blogs/api/:id` | Delete a blog | Required |

### Authentication

For protected routes, pass the JWT token in the request headers:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## ⚙️ Project Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone <YOUR_REPOSITORY_URL>
cd blog_backend_PERN
```

### 2. Initialize Node.js Project

If starting from scratch:

```bash
npm init -y
```

Configure ES Modules in `package.json`:

```json
{
  "type": "module"
}
```

### 3. Install Dependencies

Install the required packages:

```bash
npm install express pg drizzle-orm dotenv bcryptjs jsonwebtoken
```

Install Drizzle Kit as a development dependency:

```bash
npm install -D drizzle-kit
```

### 4. Create a Neon Database

1. Visit [Neon](https://neon.tech/).
2. Create an account or log in.
3. Create a new project.
4. Select your preferred region.
5. Create the PostgreSQL database.
6. Open the Dashboard.
7. Navigate to the Connect section.
8. Select the database and obtain the connection string.
9. Copy the connection string.

The connection string will look similar to:

```text
postgresql://username:password@host/database?sslmode=require
```

Keep this connection string private.

### 5. Configure Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL=your_neon_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

- `DATABASE_URL`: Neon PostgreSQL connection string.
- `JWT_SECRET`: Secret key used for signing JWT tokens.
- `PORT`: Port on which the Express server runs.

### 6. Configure Drizzle ORM

Create `drizzle.config.js` in the root directory:

```javascript
import dotenv from "dotenv";
dotenv.config();

export default {
    schema: "./models",
    out: "./drizzle",
    dialect: "postgresql",
    dbCredentials: {
        url: process.env.DATABASE_URL,
    },
};
```

**Configuration explanation:**

- `schema`: Location of database schema files.
- `out`: Directory where migration files will be generated.
- `dialect`: Specifies PostgreSQL.
- `dbCredentials`: Database connection details.

### 7. Configure PostgreSQL Connection

Create `config/db.js`:

```javascript
import dotenv from "dotenv";
dotenv.config();

import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

const db = drizzle({ client: pool });

export { pool, db };
```

**Explanation:**

- `Pool` manages PostgreSQL database connections.
- `connectionString` connects the application to Neon.
- `drizzle()` initializes Drizzle ORM using the PostgreSQL connection pool.
- `db` is used throughout the application to execute database queries.
- `pool` can be used to close database connections when required.

### 8. Create Database Models

Create a `models` folder.

Inside it, create:

- `user.model.js`
- `blog.model.js`

Define your PostgreSQL tables using Drizzle's `pgTable()`.

Example:

```javascript
import { integer, pgTable, varchar, timestamp } from "drizzle-orm/pg-core";

const usersTable = pgTable("users", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    username: varchar({ length: 255 }).notNull().unique(),
    password: varchar({ length: 255 }).notNull(),
    createdAt: timestamp().defaultNow(),
});

export default usersTable;
```

Create the blog model with a foreign key referencing `users.id`.

This establishes a One-to-Many relationship:

- One user can have multiple blogs.
- Each blog belongs to one user.

### 9. Generate and Apply Migrations

After defining the database models, generate migration files:

```bash
npx drizzle-kit generate
```

This generates SQL migration files inside the configured `drizzle` directory.

Apply the migrations to Neon:

```bash
npx drizzle-kit migrate
```

Your tables will now be created in the Neon PostgreSQL database.

You can verify the tables using the Neon SQL Editor.

**Important:** Whenever you modify your database schema, generate and apply the required migrations again.

### 10. Create Database Relations

Create `models/relation.js` to define ORM-level relationships between users and blogs.

Drizzle relations help retrieve related records conveniently.

The database-level foreign key is defined using `.references()`, while `defineRelations()` describes the relationships to Drizzle ORM.

### 11. Insert Dummy Data (Optional)

Create `seed.js` to insert sample users and blogs.

The seed script uses:

- `bcrypt.hash()` to hash passwords.
- `db.insert()` to insert users.
- `.returning()` to retrieve generated user IDs.
- Those IDs to associate blogs with their respective users.

Run:

```bash
node seed.js
```

**Note:** The provided seed script is not idempotent. Running it repeatedly can cause duplicate username errors.

### 12. Configure Express Server

Create `index.js`:

- Initialize Express.
- Enable `express.json()` middleware.
- Import user and blog routers.
- Register API routes.
- Start the server.

Run the application:

```bash
node index.js
```

Server:

```text
http://localhost:5000
```

### 13. Test APIs Using Postman

Test all endpoints using Postman.

For protected routes:

1. Register a user.
2. Log in using the registered credentials.
3. Copy the JWT token from the response.
4. Select the Authorization tab in Postman.
5. Choose Bearer Token.
6. Paste the JWT token.
7. Send the protected API request.

## 📚 Concepts Practised

- PostgreSQL database configuration
- Neon cloud database
- Drizzle ORM configuration
- Schema definition and migrations
- Primary keys and foreign keys
- One-to-Many relationships
- SQL SELECT, INSERT, UPDATE and DELETE
- WHERE conditions and INNER JOIN
- Drizzle `.returning()`
- REST API development
- Express routes, controllers and middleware
- Password hashing with bcrypt
- JWT authentication
- Authorization and ownership checks
- API testing with Postman

## 👤 Author

**Vishal Khade**

B.Tech Information Technology Student

GitHub: [**@vishalkhade25**](https://github.com/vishalkhade25)

---

⭐ If you find this project useful, consider giving the repository a star!
#   B l o g - B a c k e n d - P E R N -  
 