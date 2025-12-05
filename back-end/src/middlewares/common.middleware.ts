import { NextFunction, Request,Response } from "express";
import { isObjectIdOrHexString } from "mongoose";
import { ApiErrors } from "../errors/api.errors";
import {ObjectSchema} from 'joi'
import { StatusCodesEnum } from "../enums/status.codes";
class CommonMiddleware{

public isIdValidate(key:string) {
    return (req:Request ,res:Response, next:NewableFunction) =>{
        try{
            const id =req.params[key];
          if(!isObjectIdOrHexString(id)){
            throw new Error(` [${key}]:${id} Invalid id`);

          }
          next();
        }catch(e){
             next(e);
        }
    }
}

public validateBody(validator:ObjectSchema){
return async (req:Request,res:Response,next:NewableFunction)=>{
    try{
    req.body =await validator.validateAsync(req.body);
    }catch(e){
    next(new ApiErrors (e.details[0].message,400));
    }
}
}

public isFileExist() {
  return async (req:Request,res:Response,next:NextFunction) =>{
    try{

    if(!req.file){
      throw new ApiErrors("No file uploaded ",StatusCodesEnum.BED_REQUEST);
    }
    next();
    }catch(e){
      next(e);
    }
  }
}


public query(validator:ObjectSchema){
return async (req:Request,res:Response,next:NewableFunction)=>{
    try{
    req.query =await validator.validateAsync(req.query);
    }catch(e){
    next(new ApiErrors (e.details[0].message,400));
    }
}
}




}

export const commonMiddleware =new CommonMiddleware();