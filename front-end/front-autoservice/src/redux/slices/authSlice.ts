import { authService } from "../../../../../src/services/auth.service.ts"
import IUser from "../interfaces/user.interface.ts"
interface IState{
    me:IUser,
    error:boolean 
},


const initialState:IState ={
    me:null,
    error:null
},


const  login  =createAsyncThunk<IUser,{user:IAuth}>(
    'authSlice/login',
    async  ({user}, {rejectWithValue}) =>{
    try{
     return await authService.login(user)
    }catch(e){
        return  rejectWithValue(e)
    }
}
);

const  me  =createAsyncThunk<IUser,void>(
    'authSlice/me',
    async  (, {rejectWithValue}) =>{
    try{
   const {data } = await authService.me();
   return data
    }catch(e){
        return  rejectWithValue(e)
    }
}
);





const authSlice = createSlice({
    name:"authSlice",
    initialState,
    reducers:{},
    extraReducers:builder =>
        builder 
    .addCase(login.fulfilled,(state,action)=>{
        state.me =action.payload
    })
    .addCase(me.fulfilled,(state,action) =>{
        state.me =action.payload
    })

      .addMatcher(isRejected(login),state=>{
        state.error =true
    })


   .addMatcher(isFulfilled(login),state=>{
      state.error =false
    })

    
});


const {reducer:authReducer ,action} =authSlice;

const authAction ={
...action,
login
}


export {
    authAction,authReducer
}