import express from "express";
import dotenv from "dotenv";
import userRouter from "./routes/user.route.js";
import blogRouter from "./routes/blog.route.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/accounts/api", userRouter);
app.use("/blogs/api", blogRouter);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});