import { RoleEnum } from "../enums/role.enum";
import { IBase } from "./base.interface"

interface IUser extends IBase{
   _id:string;
    email:string;
    password:string;
    role:RoleEnum;
    isDeleted:boolean;
    avatar:string;
    isVerified:boolean;
    isActive:boolean;
    name:string;
    surname:string;
    age:number;
 
}

interface IUserQuery {
    pageSize:number;
    page:number;
    search?:string;
    order?:string;
}
 type IUserCreateDTO =Pick<IUser,"email"|"password" |"age">;

type IUserUpdateDTO =Pick<IUser,"email" >;

export type {IUser ,IUserCreateDTO,IUserUpdateDTO,IUserQuery};