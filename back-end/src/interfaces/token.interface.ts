import { RoleEnum } from "../enums/role.enum";
import { IBase } from "./base.interface";

interface IToken extends IBase {
    _id:string ;
    accessToken :string;
    refreshToken:string;
    _userId:string;
}

type ITokenModel =Pick<IToken,"accessToken"|"refreshToken"|"_userId">

interface ITokenPayload {
    userId:string;
    role:RoleEnum;
}

type ITokenPair =Pick<IToken,"accessToken" | "refreshToken" >;
type IRefresh =Pick<IToken,"refreshToken">;
export {
    IToken,
    ITokenPayload,
    ITokenPair,
    IRefresh,
    ITokenModel
}