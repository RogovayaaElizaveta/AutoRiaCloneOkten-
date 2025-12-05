import { useAppDispatch, useAppSelector } from "../hooks/reduxHooks";
import { IAuth } from "../interfaces/auth.interface";
import { authAction } from "../redux/slices/authSlice";


const LoginPage =() =>{
    const {register,handleSubmit} =useForm<IAth>();
  const error = useAppSelector(state =>state.auth);
  const dispatch = useAppDispatch();
  const navigate  =useNavigate();
    const login :SubmitHandler<IAuth>=async (user) =>{
 const {meta:{requestStatus}} =  await  dispatch(authAction.login({user}));
 if(requestStatus === 'fulfilled'){
    navigate('/cars')
 }
    };
    return (
      <form onSubmit ={handleSubmit(login)}>
        <input type="text" placeholder={'emil'} {...register('email')}/>
          <input type="text" placeholder={'password'} {...register('password')}/>
          <button>Login</button>
         {error && <div>username or password incorrected </div>}
      </form>
    );
};

export {LoginPage};