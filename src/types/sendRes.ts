export interface ISendRes<T> {
    message: string;
    data?: T;
    err?: boolean
}