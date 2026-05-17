import { Req, Res } from "../../types";
import sendRes from "../../utils/sendRes";
import userService from "./user.service";
import { catchAsync } from "../../shared/catchAsync";


const createUser = catchAsync(
    async (req: Req, res: Res) => {
        const result = await userService.createUser(req.body)
        sendRes(res,
            {
                message:"User Created successfully!",
                data:result.rows[0],
                err:false
            },
            200
        )
    }
)

export const userController = {
    createUser
}