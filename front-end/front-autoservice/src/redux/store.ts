import {configureStore} from "@reduxjs/toolkit";
import { authReducer } from "./slices/authSlice";
import { carsAction, carsReducer } from "./slices/CarSlice";


  const store =     configureStore({
    reducer:{auth:authReducer,
        cars:carsReducer,
        carsAction
    }
  });


  type RootState =ReturnType<typeof store.getState>
  type AppDispatch =typeof store.dispatch

  export {
    store
  }


  export type{
    RootState,
    AppDispatch,

  }
