import bcrypt from "bcryptjs";
import { pool } from "../../config/db";
import { ILoginInfo } from "../../types";
import jwt from "jsonwebtoken";
import config from "../../config/env";

const login = async (payload: ILoginInfo) => {
    const { email, password } = payload;
    const isUserExists = await pool.query(
        `SELECT * FROM users WHERE email = $1`, [email]
    );

    if (isUserExists.rows.length === 0) {
        throw new Error("Invalid Credentials!!");
    }

    const user = isUserExists.rows[0];
    const matchedPassword = await bcrypt.compare(password,user.password);

    if(!matchedPassword){
        throw new Error("Invalid Credentials!!");
        
    };

    const jwtPayload = {
        id:user.id,
        name:user.name,
        email:user.email,
        role:user.role,
        isActive:user.is_active
    }

    const accessToken = jwt.sign(jwtPayload, config.secretKey as string, {expiresIn: "30d"});
    return accessToken;
}

export const authService = {
    login
}