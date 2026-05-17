import express from "express";
import { Req, Res } from "./types";
import sendRes from "./utils/sendRes";
import { IndexRoutes } from "./router";

const app = express();

// mddleware
app.use(express.json());

// home
app.get('/', (req: Req, res: Res) => {
    sendRes(res,
        {
            message: "User Login And auth",
            err:false
        },
        200
    )
})

//* api
// create user api 
app.use('/api/v1', IndexRoutes)

// *authentication api
// app.use('/api/v1/auth')

export default app;