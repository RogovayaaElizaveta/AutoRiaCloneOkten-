
import {createSlice} from "@reduxjs/toolkit";
import { ICar } from "../../interfaces/cars.interface"
import { carService } from "../../service/carSevice";
interface IState{
    cars:ICar[],
    trigger:boolean
}

const initialState:IState={
    cars:[],
    trigger:null
}

  const getAll =       createAsyncThunk<ICar[],void>(
    'pizzaSlice/getAll',
 async (,{rejectWithValue})=>{
        try{
   const data =await carService.getAll();
   return data
        }catch(e){
            return rejectWithValue
        }
    }
);
const create =       createAsyncThunk<ICar,{cars:ICar}>(
    'pizzaSlice/create',
 async ({cars},{rejectWithValue})=>{
        try{
   const data =await carService.create(cars);
   return data
        }catch(e){
            return rejectWithValue
        }
    }
)

  const createCar =         createSlice({
    name:'carsSlice',
    initialState,
    reducers:{},
    extraReducers:builder=>
        builder

    .addCase(getAll.fulfilled,(state ,action) =>{
        state.cars =action.payload
    })
    .addCase(create.fulfilled,(state,action)=>{
        state.trigger =!state.trigger;
    })
});

const {reducer:carsReducer ,acrion} =createSlice;

const carsAction ={
    ...actions,
    getAll()

}

export {
careSlice,
carsAction
}

const {reducer:carsReducer,action} =createSlice;

const carAction ={
    ...action,
    getAll,
    create
}

export {
    carsReducer
}