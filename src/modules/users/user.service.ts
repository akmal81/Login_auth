import { pool } from "../../config/db";
import { IUser } from "../../types";
import bcrypt from "bcryptjs";

class UserService {
    async createUser(payload: IUser) {

        const { name, email, password, role, is_active } = payload;
        const isUserExists = await pool.query(
            `SELECT * FROM users WHERE email = $1`, [email]
        )
        if(isUserExists.rows.length > 0){
            throw new Error("This email already has an account");
            
        }
        const hashPassword = await bcrypt.hash(password, 10);
        const result = await pool.query(
            `INSERT INTO users(name, email, password, role, is_active)
            VALUES($1, $2, $3, $4 , $5) RETURNING *
            `, [name, email, hashPassword, role, is_active]
        );
        delete result.rows[0].password
        return result;

    }
}

export default new UserService()