import type { Request, Response } from 'express';
import * as AuthService from '../services/AuthService.ts';

export async function login(req: Request, res: Response) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            });
        }

        const token = await AuthService.login(email, password);

        return res.status(200).json({
            token
        });
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Login Failed';
        return res.status(401).json({
            message
        })
    }
}