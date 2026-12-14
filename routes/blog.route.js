import express from "express";
import { newBlog, getBlog, getMyBlogs, getSingleBlog, updateBlog, deleteBlog } from "../controllers/blog.controller.js";
import auth from "../middleware/auth.js";

const blogRouter = express.Router();

blogRouter.post("/new", auth, newBlog);
blogRouter.get("/all", getBlog);
blogRouter.get("/myblogs", auth, getMyBlogs);
blogRouter.get("/:id", getSingleBlog);
blogRouter.put("/:id", auth, updateBlog);
blogRouter.delete("/:id", auth, deleteBlog);

export default blogRouter;