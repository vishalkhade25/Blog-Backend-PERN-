import { db } from "../config/db.js";
import blogTable from "../models/blog.model.js";
import usersTable from "../models/user.model.js";
import { eq, and } from "drizzle-orm";

const newBlog = async (req,res) => {
    try {
        const { title, content } = req.body;

        if(!title || !content){
            return res.status(400).json({message:"Please provide complete information"})
        }

        if(!req.user.userId){
            return res.status(401).json({message:"Login First"});
        }

        const [newBlog] = await db.insert(blogTable).values({title, content, userId : req.user.userId}).returning();

        return res.status(201).json({message:"New Blog Created Successfully", newBlog});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const getBlog = async (req, res) => {
    try {
        const allBlogs = await db.select().from(blogTable);

        if(allBlogs.length === 0){
            return res.status(200).json({message:"No blogs to show", allBlogs});
        }
        return res.status(200).json({message:"Fetched all blogs", allBlogs});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const getMyBlogs = async (req, res) => {
    try {
        const id = req.user.userId;
        const myBlogs = await db.select().from(blogTable).innerJoin(usersTable, eq(blogTable.userId, usersTable.id)).where(eq(blogTable.userId, id));
        if(myBlogs.length === 0){
            return res.status(200).json({message:"You have not posted any myBlogs"});
        }

        return res.status(200).json({myBlogs});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const getSingleBlog = async (req, res) => {
    try {
        const { id } = req.params;

        const [singleBlog] = await db.select({
            blog: blogTable, 
            author : {
                id : usersTable.id,
                username : usersTable.username
            }}).from(blogTable).innerJoin(usersTable, eq(blogTable.userId ,usersTable.id)).where(eq(blogTable.id, Number(id)));

            if(!singleBlog){
                return res.status(404).json({message: "Blog not found"});
            }

            return res.status(200).json({singleBlog});

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const updateBlog = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content } = req.body;
        const userId = req.user.userId;

        if (!title && !content) {
            return res.status(400).json({
                message: "Please provide at least one field to update"
            });
        }

        const [updatedBlog] = await db
            .update(blogTable)
            .set({
                ...(title !== undefined && { title }),
                ...(content !== undefined && { content })
            })
            .where(
                and(
                    eq(blogTable.id, Number(id)),
                    eq(blogTable.userId, userId)
                )
            )
            .returning();

        if (!updatedBlog) {
            return res.status(404).json({
                message: "Blog not found or you are not authorized to update it"
            });
        }

        return res.status(200).json({
            message: "Blog updated successfully",
            updatedBlog
        });

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const deleteBlog = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.userId;

        const [deletedBlog] = await db.delete(blogTable).where(
            and(
                eq(blogTable.id, id),
                eq(blogTable.userId, userId)
            )
        ).returning();

        if (!deletedBlog) {
            return res.status(404).json({
                message: "Blog not found or you don't have permission to delete this blog"
            });
        }

        return res.status(200).json({message:"Blog Deleted successfully"});

    } catch (error) {
        return res.status(500).json({ message: error.message });   
    }
}


export { newBlog, getBlog, getMyBlogs, getSingleBlog, updateBlog, deleteBlog };