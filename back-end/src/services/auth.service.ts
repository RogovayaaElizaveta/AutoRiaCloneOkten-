import { templatesConstants } from "../constants/email.constants";
import { ActionTokenTypeEnum } from "../enums/action-token-type.enum";
import { EmailEnum } from "../enums/email.enum";
import { StatusCodesEnum } from "../enums/status.codes";
import { ApiErrors } from "../errors/api.errors";
import { IAuth } from "../interfaces/auth.interface";
import { ITokenPair } from "../interfaces/token.interface";
import { IUser ,IUserCreateDTO } from "../interfaces/user.Interface";
import { tokenRepository } from "../repositories/token.repository";
import { userRepository } from "../repositories/user.repository";
import { emailService } from "./email.service";
import { passwordService } from "./password.service";
import { tokenService } from "./token.service";
import { userService } from "./user.service";
import { getDefaultPermissions } from './permissions';


class AuthService{
    public async signUp(
user:IUserCreateDTO,

    ):Promise<{user:IUser;tokens:ITokenPair}>{
        await userService.isEmailUnoque(user.email);
        const password =await passwordService.hashPassword(user.password);
        const newUser =await userRepository.create({...user ,password});
        const tokens = tokenService.generateTokens({
             userId:newUser._id,
             role:newUser.role,

        });
        await tokenRepository.create({...tokens,_userId:newUser._id});

   let token =   tokenService.generateActionToken({userId:newUser._id ,role:newUser.role},ActionTokenTypeEnum.ACTIVATE);

        await emailService.sendEmail(newUser.email,
            emailConstants[EmailEnum.ACTIVATE],
            {name:newUser.name , url:`$\{config.FRONTEND_URL/activate/${token}`});
        return {user:newUser,tokens};
    }
    public async singIn(dto:IAuth):Promise<{user:IUser,tokens:ITokenPair}>{
    const user =await userRepository.getByEmail(dto.email);

    if(!user.isActive){
        throw new ApiErrors("Email or password invalid ",StatusCodesEnum.FORBIDDEN);
    }
    const isValidPassword =await passwordService.comparePassword(dto.password ,user.password);
    if(!user){
        throw new ApiErrors("Email or password invalid " ,StatusCodesEnum.UNAUTHORIZED);
    }

    if(!isValidPassword){
        throw new ApiErrors('Invalid email or password ' ,StatusCodesEnum.UNAUTHORIZED);
    }
    const tokens = tokenService.generateTokens({
        userId:user._id,
        role:user.role,
    });

    await tokenRepository.create({ ...tokens,_userId:user._id});
    return {user,tokens} ;

    }


    public async activate(token:string):Promise<IUser[]>{
        const {userId} = tokenService.verifyToken(token,ActionTokenTypeEnum.ACTIVATE);
  const user =    await  userService.updateById(userId,{isActive:true}) ;
      return user;
    }


    public async recoveryPasswordRequest(user:IUser):Promise<void>{
        const token =tokenService.generateActionToken({userId:user._id,role:user.role},ActionTokenTypeEnum.RECOVERY);
             const url = `${config.FRONTEND_URI}/recovery/${token}`;
             await emailService.sendEmail(user.email,emailConstants[EmailEnum.RECOVERY],{url});
    }
    public async recoveryPassword(token:string,password:string):Promise<IUser>{
const {userId} = tokenService.verifyToken(token,ActionTokenTypeEnum.RECOVERY);
   const hashedpassword =   await passwordService.hashPassword(password);
     return await userService.updateById(userId,{password:hashedpassword});
    
    }
    

}

export const authService =new AuthService();