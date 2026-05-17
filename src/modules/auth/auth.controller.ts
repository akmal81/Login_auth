import { catchAsync } from "../../shared/catchAsync";
import { Req, Res } from "../../types";
import sendRes from "../../utils/sendRes";
import { authService } from "./auth.service";

const login = catchAsync(
    async (req: Req, res: Res) => {
        const result = await authService.login(req.body)
        sendRes(res,
            {
                message: "Loin Successful!!",
                data: result,
                err: false
            },
            200
        )
    }
)
export const authController = {
    login,
}