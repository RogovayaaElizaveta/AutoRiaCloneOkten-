import React from 'react'
import { useAppDispatch, useAppSelector } from '../../hooks/reduxHooks'
import { carsAction } from '../../redux/slices/CarSlice';

const  Cars =()  =>{
 const {cars} = useAppSelector(state =>state.cars);
 const dispatch = useAppDispatch();

useEffect(() =>{
dispatch(carsAction.getAll())
},[]);


  return (
    <div>
      {cars.map(cars=><Cars key={cars._id} cars={cars}>)}
    </div>
  )
}
