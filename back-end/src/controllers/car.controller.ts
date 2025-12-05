import { NextFunction } from "express";
import { carService } from "../services/car.service";
import { StatusCodesEnum } from "../enums/status.codes";
import { ICarCreateDTO } from "../interfaces/car.interface";

class CarController {
    public async getAll(req:Request,res:Response,next:NextFunction){
        try{
       const data =await carService.getAll();
       res.status(StatusCodesEnum.OK).json(data);
        }catch(e){
            next(e);
        }
    }
 public async create(req:Request,res:Response,next:NextFunction){
        try{
       const car = req.body as ICarCreateDTO;
       const data =await carService.create(car);
       res.status(StatusCodesEnum.CREATED).json(data);
        }catch(e){
            next(e);
        }
    }

}

export const carController =new CarController();