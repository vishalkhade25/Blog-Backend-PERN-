import jwt from 'jsonwebtoken';

const auth = async (req,res,next) => {
    try {
        const authHeader = req.headers.authorization;
        const token = authHeader.split(" ");
        if(!token){
            return res.status(401).json({
            message: "No token provided",
            });
        }
        const decoded = jwt.verify(token[1], process.env.JWT_SECRET);
        req.user = decoded;
        next()
    } catch (error) {
        return res.status(401).json({
        message: "Invalid token",
        });
    }
}

export default auth;