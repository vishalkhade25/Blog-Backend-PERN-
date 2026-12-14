import usersTable from "../models/user.model.js";
import { db } from "../config/db.js";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';

const login = async (req, res) => {
    try {
        const { username,password }  = req.body;
        if(!username || !password || username.trim() === "" || password.trim() === ""){
            return res.status(400).json({message:"Please enter all required details"});
        }

        const [user] = await db.select().from(usersTable).where(eq(usersTable.username, username));

        if(!user){
            return res.status(400).json({message:"There is no such user exist"})
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if(!isMatch){
            return res.status(401).json({message : "Password is incorrect"});
        }

        const token = jwt.sign({
            userId : user.id,
            username : user.username
        }, process.env.JWT_SECRET, {expiresIn : "7d"})

        return res.status(200).json({message:"Login successful", token})
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const register = async (req, res) => {
    try {
        const { username, password } = req.body;

        if(!username || !password || username.trim() === "" || password.trim() === ""){
            return res.status(400).json({message:"Please enter all required details"});
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const [user] = await db.insert(usersTable).values({username,password: hashedPassword}).returning();

        const token = jwt.sign({
            userId : user.id,
            username : user.username
        }, process.env.JWT_SECRET, {expiresIn : "7d"})

        res.status(201).json({message:"Registered Successfully", user, token});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export { login, register };