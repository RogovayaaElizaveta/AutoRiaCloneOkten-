import { config } from "dotenv";
import { ITokenPair,ITokenPayload } from "../interfaces/token.interface";

import { Jwt } from "jsonwebtoken";
import { ApiErrors } from "../errors/api.errors";
import { StatusCodesEnum } from "../enums/status.codes";
import { tokenRepository } from "../repositories/token.repository";
import { TokenTypeEnum } from "../enums/token-type.enum";
import { ActionTokenTypeEnum } from "../enums/action-token-type.enum";

class TokenService{
    public generateTokens(payload :ITokenPayload):ITokenPair{
      const  accessToken =   jwt.sign(payload ,config.JWT_ACCESS_SECRET,{
              expiresIn:config.JWT_ACCESS_LIFETIME,
        } );
      const  refreshToken  =jwt.sign(payload ,config.JWT_REFRESH_SECRET,{
              expiresIn:config.JWT_REFRESH_LIFETIME,
        } );
        return {
       accessToken,
       refreshToken
        };
    }
    public verifyToken(token:string ,type :TokenTypeEnum| ActionTokenTypeEnum):ITokenPayload{
        try{
let secret:string;
   switch(type){
     case TokenTypeEnum.ACCESS:
     secret =config.JWT_ACCESS_SECRET;
     break;
      case TokenTypeEnum.REFRESH:
     secret =config.JWT_REFRESH_SECRET;
     break;
     case ActionTokenTypeEnum.ACTIVATE:
     secret =config.JWT_ACTIVATE_SECRET;
     break;
     case ActionTokenTypeEnum.RECOVERY:
     secret =config.JWT_RECOVERY_SECRET;
     break;
     default: throw new ApiErrors('INvalid  token type', StatusCodesEnum.BED_REQUEST);
}
 const verify = jwt.verify(token,secret) as ITokenPayload;
 return verify;
        }catch(e){
      throw new ApiErrors('INvalid  token type', StatusCodesEnum.UNAUTHORIZED);
        }
    }

    public generateActionToken(payload:ITokenPayload,type:ActionTokenTypeEnum):string{


        switch(type){
            case ActionTokenTypeEnum.ACTIVATE:
                secret =config.JWT_ACRIVATE_SECRET;
                expiresIn =config.JWT_ACTIVATE_LIFETIME;
            break;
            case ActionTokenTypeEnum.RECOVERY:
               secret =config.JWT_RECOVERY_SECRET;
                expiresIn =config.JWT_RECOVERY_LIFETIME;
            break;
            default :
            throw new ApiErrors("Invalid acrion token type",400);
        }
        return jwt.sign(payload ,secret ,{expiresIn});
    }

    public   async isTokenExist(token:string,type:TokenTypeEnum):Promise<boolean>{
     const iTokenPromise =   await  tokenRepository.findByParams({[type]:token});
     return !!iTokenPromise;
    }
}

export const tokenService =new TokenService();