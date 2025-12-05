import { ICar } from "../interfaces/car.interface";
import { Car } from "../models/car.model";

class CarRepository {
    public getAll():Promise<ICar[]>{
        return Car.find();
    }

     public create(car:ICar):Promise<ICar>{
        return Car.create(car);
    }

}


export const carRepository = new CarRepository();