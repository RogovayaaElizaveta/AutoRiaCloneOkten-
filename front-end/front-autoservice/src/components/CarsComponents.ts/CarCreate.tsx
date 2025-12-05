import { Car } from "../../../../../src/models/car.model";
import { useAppDispatch } from "../../hooks/reduxHooks";
import { ICar } from "../../interfaces/cars.interface";
import { carsAction } from "../../redux/slices/CarSlice";

const CarCreate =()=>{
    const dispatch =useAppDispatch();
    const {register,handleSubmit} =useForm();

const save:SubmitHandle<ICar>=async (car) =>{
dispatch(carsAction.create({car}))
};

    return(
        <form onSubmit={handleSubmit(save)}>
            <input type="text" placeholder={'name'} {...register('name')}/>
          <input type="text" placeholder={'price'} {...register('price')}/>
           <input type="text" placeholder={'model'} {...register('model')}/>
          <button>Login</button>
          <button>Login</button>
        </form>
    )
}
export {CarCreate};