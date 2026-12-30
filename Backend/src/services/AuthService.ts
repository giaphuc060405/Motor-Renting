import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { pool } from "../utils/db.ts";



export async function login(email: string, password: string) {
    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
        throw new Error("Missing environment variable JWT_SECRET");
    }
    const { rows } = await pool.query(
        'SELECT * FROM employees WHERE email = $1',
        [email]
    )

    if (rows.length === 0) {
        throw new Error('Invalid email or password');
    }

    const user = rows[0];

    const isPasswordValid = await bcrypt.compare(password, user.password_hash);

    if (!isPasswordValid) {
        throw new Error('Invalid email or password');
    }

    const userData = { id: user.id, full_name: user.full_name, email: user.email };

    const token = jwt.sign(
        userData,
        jwtSecret,
        { expiresIn: (process.env.JWT_EXPIRE ?? "1d") as jwt.SignOptions["expiresIn"] }
    );

    return { token, user: userData };
}
