import { model, Schema } from "mongoose";
import { ICar } from "../interfaces/car.interface";

const carSchema =new Schema(
    {
        name:{type:String ,required:true},
         price:{type:Number ,required:true},
          model:{type:String ,required:true},
          
    },
    {timestamps:true ,versionKey:false},
);


export const Car =model<ICar>("car",carSchema);