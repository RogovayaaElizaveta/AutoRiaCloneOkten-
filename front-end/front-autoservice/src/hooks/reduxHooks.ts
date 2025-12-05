import {TypedUseSelectorHook,useSelector} from "react-redux";
import { AppDispatch, RootState } from "../redux/store";

const useAppSelector:TypedUseSelectorHook<RootState> =useSelector;
const useAppDispatch =() =>useAppDispatch<AppDispatch>()

export {
    useAppSelector,
    useAppDispatch
}