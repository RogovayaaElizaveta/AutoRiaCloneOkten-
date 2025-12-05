import { StatusCodesEnum } from "../enums/status.codes";
import { IAuth } from "../interfaces/auth.interface";
import { ITokenPayload } from "../interfaces/token.interface";
import { IUserCreateDTO } from "../interfaces/user.Interface";
import { authService } from "../services/auth.service";
import { Response,Request,NextFunction } from "express";
import { userService } from "../services/user.service";
import { tokenService } from "../services/token.service";
import { tokenRepository } from "../repositories/token.repository";


class AuthController{
    public async signUp(req:Request,res:Response ,next:NewableFunction) {
        try{
    const  body = req.body as IUserCreateDTO;
    const data =await authService.signUp(body);
    res.status(StatusCodesEnum.CREATED).json(data);
        }catch(e){
            next(e);
        }
    }
    public async signIn(req:Request ,res:Response ,next:NextFunction){
        try{
     const dto =req.body as IAuth;
     const data =await authService.singIn(dto);
     res.status(StatusCodesEnum.OK).json(data);
        }catch(e){
            next(e);
        }
    }
    public async me(req:Request,res:Response,next:NextFunction){
        try{
          const tokenPayload =res.locals.tokenPayload as ITokenPayload;
          const {userId}  =tokenPayload;
          const user =await userService.getById(userId);
          res.status(StatusCodesEnum.OK);
            
        }catch(e){
                next(e);
            }
    }
    public async refresh(req:Request,res:Response,next:NextFunction){
        try{
         const {role,userId} =req.res.locals.tokenPayload as ITokenPayload;
       const tokens =  tokenService.generateTokens({role,userId});
       await tokenRepository.create({...tokens,_userId : userId});
        res.status(StatusCodesEnum.OK).json({tokens});
       
        }catch(e){
            next(e);
        }
    }

    public async activate(req:Request,res:Response,next:NextFunction){
        try{
      const {token} =req.params;
   const user =   await  authService.activate(token);
   res.status(StatusCodesEnum.OK).json(user);
        }catch(e){
            next(e);
        }
    }



    public async passwordRecoveryRequest(req:Request,res:Response,next:NextFunction){
        try{
        const {email} =req.body;
     const user =   await userService.getByEmail(email);
     if(user){
      await authService.recoveryPasswordRequest(user);
     }
       res.status(StatusCodesEnum.OK).json({
            details:"Check your email",
        });
    // const token =tokenService.generateActionToken({userId:user._id,role:user.role},ActionTokenTypeEnum.RECOVERY);
    // const url = `${config.FRONTEND_URI}/recovery/${token}`;
    // await emailService.sendEmail(email,emailConstants[EmailEnum.RECOVERY],{url});
        }catch(e){
            next(e);
        }
    }
    public async recoveryPassword(
        req:Request,res:Response,next:NextFunction
    ){
        try{
      console.log( req.query);
      const {token} = req.params as {token :string};
      const {password} =req.body;
      const user =await authService.recoveryPassword(token,password);
     // const {userId} = tokenService.verifyToken(token,ActionTokenTypeEnum.RECOVERY);
  // const hashedpassword =   await passwordService.hashPassword(password);
    // const user = await userService.updateById(userId,{password:hashedpassword});
     res.status(StatusCodesEnum.OK).json(user);
        }catch(e){
            next(e);
        }
    }

}

export const authController = new AuthController();