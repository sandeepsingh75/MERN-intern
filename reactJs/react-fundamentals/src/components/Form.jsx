import React, { useState } from 'react'

const Form = () => {
  const [data, setData] = useState({
    name:"",
    email:"",
    password:""
  })
  console.log("data:", data)

const onChangeHandler = (e) =>{
  const {name, value} = e.target;
  setData({...data, [name]:value})
console.log( name, value)
}

  return (
    <div style={{display:'flex' ,justifyContent:"center",alignItems:"center", flexDirection:"column" }}>
      <input name="name" type='text' placeholder='Enter your name' style={{padding:"5px", margin:"5px"}} onChange={onChangeHandler}/>
      <input name="email" type='email' placeholder='Enter your email' style={{padding:"5px", margin:"5px"}} onChange={onChangeHandler}/>
      <input name="password" type='password' placeholder='Enter your password' style={{padding:"5px", margin:"5px"}} onChange={onChangeHandler}/>
      <button  style={{padding:"5px", margin:"5px"}}>Submit</button>
    </div>
  )
}

export default Form
