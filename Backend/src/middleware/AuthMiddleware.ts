import jwt from 'jsonwebtoken';
import { type Request, type Response, type NextFunction } from 'express';

function authMiddleware (req: Request, res: Response, next: NextFunction) {
    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
        return res.status(500).json({
            message: 'Missing environment variable JWT_SECRET'
        });
    }

    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({
                message: 'Authorization header is missing'
            });
        }

        const token = authHeader.startsWith('Bearer ')
        ? authHeader.slice(7)
        : authHeader;

        if (!token) {
            return res.status(401).json({
                message: 'Token is missing'
            })
        }

        const decoded = jwt.verify(token, jwtSecret);
        req.user = decoded;
        next()

    } catch (error) {
        const message = error instanceof Error ? error.message : 'Invalid token';
        return res.status(401).json({
            message
        })
    }
}

export default authMiddleware;