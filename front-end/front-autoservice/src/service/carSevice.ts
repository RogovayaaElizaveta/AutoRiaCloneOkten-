import { urls } from "../constants/urls";
import { ICar } from "../interfaces/cars.interface";
import { IRes } from "../types/respType";
import { apiService } from "./api.service";

const carService ={
    create(data:ICar):IRes<ICar>{
        return apiService.post<ICar>(urls.cars,data);
    },
    getAll():IRes<ICar>{
        return apiService.get(urls.cars)
    }
}


export{
    carService
}