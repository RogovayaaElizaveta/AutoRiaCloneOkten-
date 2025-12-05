import { NextFunction } from "express";
import { StatusCodesEnum } from "../enums/status.codes";
import { ApiErrors } from "../errors/api.errors";
import { tokenService } from "../services/token.service";
import { IRefresh, ITokenPayload } from "../interfaces/token.interface";
import { RoleEnum } from "../enums/role.enum";
import { userService } from "../services/user.service";
import { TokenTypeEnum } from "../enums/token-type.enum";

class AuthMiddleware{
    public async checkAccessToken(req:Request,res:Response,next:NewableFunction){
        try{
      const authorizationHeader =req.headers.authorization;
     
      if(!authorization){
        throw new ApiErrors('No token provided',StatusCodesEnum.UNAUTHORIZED);
      }


     const accessToken =authorizationHeader.split('')[1];
     if(!accessToken){
        throw new ApiErrors('No token provided',StatusCodesEnum.UNAUTHORIZED);
     }
    const tokenPayload = tokenService.verifyToken(accessToken ,TokenTypeEnum.ACCESS);
  const isTokenExists  =  await  tokenService.isTokenExist(accessToken ,TokenTypeEnum.ACCESS);
      if(!isTokenExists){
        throw new ApiErrors('Invalid token ',StatusCodesEnum.UNAUTHORIZED);
      }
    const isActive =   await userService.isActive(tokenPayload.userId);
    if(!isActive){
   throw new ApiErrors("Account is nit active",StatusCodesEnum.FORBIDDEN);
    }
      req.res.locals.tokenPayload=tokenPayload;
   next()

        }catch(e){
            next(e);
        }
    }
    public async checkRefreshToken(req:Request,res:Response,next:NextFunction){
        try{
 const {refreshToken} =req.body as IRefresh;
    if(!refreshToken){
        throw new ApiErrors('No refresh token provided  ',StatusCodesEnum.FORBIDDEN);
    }
   
    const tokenPayload= tokenService.verifyToken(
        refreshToken,TokenTypeEnum.REFRESH
    );
    const isTokenExist =await tokenService.isTokenExist(refreshToken,TokenTypeEnum.REFRESH);
    if(!isTokenExist){
        throw new ApiErrors(
            "Invalid token ",StatusCodesEnum.FORBIDDEN
        );
    }
    req.res.locals.tokenPayload=tokenPayload;
        }catch(e){
            next(e);
        }
    }
    public isAdmin(req:Request,res:Response,next:NextFunction){
        try{
         const {role} =req.res.locals.tokenPayload as ITokenPayload;
         if(role=== RoleEnum.ADMIN){
            throw new ApiErrors("No has permissions",StatusCodesEnum.FORBIDDEN);
         };
   next()

        }catch(e){
            next(e);
        }
    }
}

export const authMiddleware = new AuthMiddleware();