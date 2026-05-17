import dotenv from "dotenv";
import path from "path"

dotenv.config(
    {
        path: path.join(process.cwd(), '.env')
    }
);

const config = {
    port : process.env.PORT,
    connstr:process.env.CONNSTR,
    secretKey:process.env.SECRET_KEY,
    accessTokenExpire:process.env.ACCESS_TOKEN_EXPIRE
};

export default config;