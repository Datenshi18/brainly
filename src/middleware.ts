import jwt from "jsonwebtoken";
import type { Request, Response, NextFunction } from "express";

export interface AuthRequest extends Request {
    userId?: string;
}

const JWT_SECRET = process.env.JWT_SECRET!;

export const authMiddleware = (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(403).json({
            msg: "Token missing"
        });
    }

    const token = authHeader.split(" ")[1]!;

    try {
        const decoded = jwt.verify(token, JWT_SECRET) as any

        req.userId = decoded.id;

        next();
    } catch {
        return res.status(403).json({
            msg: "Invalid token"
        });
    }
};

export default authMiddleware;