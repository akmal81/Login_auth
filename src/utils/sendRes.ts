import { Res, ISendRes } from "../types";


const sendRes = <T>(
    res: Res,
    {
        message,
        data,
        err
    }: ISendRes<T>,
    status: number
) => {
    res.status(status).json(
        {
            success: !err,
            message: message,
            data: err ? null : data
        }
    )
}

export default sendRes;