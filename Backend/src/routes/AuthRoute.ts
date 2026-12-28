import express, { type Request, type Response } from 'express';
import * as AuthController from '../controllers/AuthController.ts'

const router = express.Router();

router.post('/login', (req: Request, res: Response) => AuthController.login(req, res));

export default router;