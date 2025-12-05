
import { Response,Request} from "express";
import { userService } from "../services/user.service";
import {   IUserQuery, IUserUpdateDTO } from "../interfaces/user.Interface";
import { StatusCodesEnum } from "../enums/status.codes";
import { ITokenPayload } from "../interfaces/token.interface";
import { ApiErrors } from "../errors/api.errors";
import { NextFunction } from "express-serve-static-core";
import { apiRouter } from "../routers/api.router";
class UserController {
    public async getAll(req:Request ,res:Response,next:NewableFunction) {
        try{
          const query =req.query as any as IUserQuery;
        const data =await userService.getAll(query);
      res.status(StatusCodesEnum.OK).json(data);
        }catch(e){
         next(e);
        }
     
}
//public async create (req:Request ,res:Response,next:NextFunction) {
   // try{
  //const user =req.body as IUserCreateDTO;
  //const data =await userService.create(user);
  //res.status(StatusCodesEnum.CREATED).json(data);
  //  }catch(e){
  //      next(e);
  //  }
//}
public async getById (req:Request ,res:Response,next:NewableFunction){
    try{
    const {id} = req.params;
  const data =await userService.getById(id)
  res.status(StatusCodesEnum.OK).json(data);
    }catch(e){
        next(e);
    }

}
public async updateById (req:Request ,res:Response,next:NewableFunction){
    try{
  const {id} = req.params;
  const user =req.body as IUserUpdateDTO;
  const data =await userService.updateById(id,user);
  res.status(StatusCodesEnum.OK).json(data);
    }catch(e){
        next(e);
    }
 
}
public async deleteById (req:Request ,res:Response,next:NewableFunction){
     try{
  const {id} = req.params;
  await userService.deleteById(id)
  res.status(StatusCodesEnum.NO_CONTENT).end();
    }catch(e){
        next(e);
    }

}

public async blockUser(req:Request,res:Response,next:NewableFunction){
    try{
  const {id:userId} =req.params;
 const {userId:myId} =req.res.locals.tokenPayload as ITokenPayload;


     console.log(userId,myId);

 if(userId ===myId){
    throw new ApiErrors("Not permitted ",StatusCodesEnum.FORBIDDEN);
 }

   const data =    await userService.blockUser(userId);
   res.status(StatusCodesEnum.OK).json(data);



    }catch(e){
        next(e);
    }
}



public async unBlockUser(req:Request,res:Response,next:NewableFunction){
    try{
  const {id:userId} =req.params;
 const {userId:myId} =req.res.locals.tokenPayload as ITokenPayload;
 if(userId ===myId){
    throw new ApiErrors("Not permitted ",StatusCodesEnum.FORBIDDEN);
 }

   const data =    await userService.unBlockUser(userId);
   res.status(StatusCodesEnum.OK).json(data);



    }catch(e){
        next(e);
    }
}
  public async uploadAvatar (req:Request ,res:Response,next:NextFunction){
    try{
  const {userId} =req.res.locals.tokenPayload as ITokenPayload;
    if(!userId){
      throw new ApiErrors("user not found",StatusCodesEnum.BED_REQUEST);
    }
    if(!req.file){
      throw new ApiErrors("No file uploaded",StatusCodesEnum.BED_REQUEST)
    }
   const data = await userService.updateById(userId,{avatar:req.file.path})
   res.status(StatusCodesEnum.OK).json(data)
    }catch(e){
      next(e);
    }
  }
}
export const userController = new UserController();