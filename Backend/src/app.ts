import express, { type Express, type Request, type Response } from 'express';
import AuthRoute from './routes/AuthRoute.ts';

const app: Express = express();

app.use(express.json());

app.get('/', (req: Request, res: Response) => {
    res.send('Hello world!');
})

app.use('/api/v1/auth', AuthRoute);

export default app;