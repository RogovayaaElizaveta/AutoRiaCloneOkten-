import { IBase } from "./base.interface";


 interface ICar extends IBase{
    _id:string;
    name:string;
    price:number;
    model:string;
    
}

type ICarCreateDTO =Pick<ICar,"model"|"name"|"price">;

export  type{
ICar,ICarCreateDTO
}