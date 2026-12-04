import React from 'react'
import { useQuery } from '@tanstack/react-query';
import UserSkeleton from '../components/scaleton/UserSkeleton';
import Api from "../api/axiosInstance";

const User = () => {
  const fetchUsers = async () =>{
    const response = await  Api.get("/list");
    return response.data.data;
  }

  const {data, isLoading, isError, error} = useQuery({
    queryKey:["users"],
    queryFn: fetchUsers, 
    refetchOnWindowFocus:true
  })

  if(isLoading){
    return <UserSkeleton />
  }

  if(isError) {return <div> {error.message} </div>}
  return (
    <div className='bg-slate-200 p-5 mt-3 mx-2 rounded-lg min-h-[85vh]'>
      <h1 className='font-bold text-2xl'>User</h1>
      <ul>
        {
          data?.map((user)=>(
            <li key={user._id} className='bg-slate-400  my-2 font-bold text-md p-3 rounded-lg'>
            <span className='mr-20'> {user.name} </span>  
            <span className='mr-20'> {user.email} </span>
            <span className='mr-20'> {user.role} </span>  

            </li>
          ))
        }
      </ul>
    </div>
  )
}

export default User
