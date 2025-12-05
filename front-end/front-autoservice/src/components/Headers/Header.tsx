import { authService } from "../../../../src/services/auth.service";
import { useAppDispatch, useAppSelector } from "../../hooks/reduxHooks";
import { authAction } from "../../redux/slices/authSlice";
import css from '../../components/Headers/Header.module.css';
const Header =() =>{
    const {me} =useAppSelector(state=>state.auth);
    const dispatch =useAppDispatch();

    if(authService.getAccessToken()&& !me){
        dispatch(authAction.me())
    }
    return(
        <div className={css.Header}>
            me?
            <div>
                {me.name}
            </div>
            :
            <div>
                <Link to={'/login'}>Login</Link>
                <Link to={'/register'}>Register</Link>
            </div>

        </div>
    )
}

export {Header};