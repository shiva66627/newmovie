import { IUser } from "../models/user";
export interface LoginResponseDto{
    isSuccess:boolean;
    message:string;
    user:IUser;
    token:string;
}