import { NextFunction, RequestHandler } from "express"
import { Req, Res } from "../types"
import sendRes from "../utils/sendRes"


 /*
    what is catchAsync function 
    is a higher order function to reduce write try catch block
    
    How its works?

    it takes a function as a parameter return a function
     *it return a async function with try catch block
     * it takes parameter req, res, next 
     */

export const catchAsync = (fn: RequestHandler) => {
    return async (req: Req, res: Res, next: NextFunction) => {
        try {
            await fn(req, res, next)
        } catch (error: any) {
            sendRes(res, {
                message: error.message,
                err: true
            }, 500)
        }
    }

}