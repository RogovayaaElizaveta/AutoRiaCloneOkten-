import { ICar, ICarCreateDTO } from "../interfaces/car.interface";
import { Car } from "../models/car.model";
import { carRepository } from "../repositories/car.repositories";

class CarService {
    public getAll():Promise<ICar[]>{
        return carRepository.getAll();
    }
    public create(car :ICarCreateDTO):Promise<ICar>{
        return Car.create(car);
    }
}

export const carService = new CarService();