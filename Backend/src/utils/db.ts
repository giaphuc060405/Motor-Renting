import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
    throw new Error("No enviroment variable DATABASE_URL in file .env");
}

export const pool = new Pool({
    connectionString
});

export async function closePool(): Promise<void> {
    await pool.end();
}