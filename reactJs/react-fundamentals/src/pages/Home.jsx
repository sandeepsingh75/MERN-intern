import React from 'react'
import {useSelector, useDispatch} from 'react-redux';
import {increment,decrement,reset,incrementByValue} from "../features/counter/counterSlice"

const Home = () => {
  const count = useSelector((state)=>state?.counter?.count);
  const dispatch = useDispatch();
  console.log("count:", count)

  const incrementByValueHandler = () =>{
    const number = prompt("Please enter a number");
    console.log(typeof(number))
    dispatch(incrementByValue(parseInt(number)));
  }
  return (
    <div className='my-2'>
      <h1>Counter:{count}</h1>
      <button  className='bg-blue-400 m-3 p-2 rounded-xl' onClick={()=>dispatch(increment())}>Increment</button>
      <button className='bg-blue-400 m-3 p-2 rounded-xl' onClick={()=> dispatch(decrement())}>Decrement</button>
      <button className='bg-blue-400 m-3 p-2 rounded-xl' onClick={()=>dispatch(reset())}>Reset</button>
      <button className='bg-blue-400 m-3 p-2 rounded-xl' onClick={incrementByValueHandler}>IncrementByValue</button>
    </div>
  )
}

export default Home
