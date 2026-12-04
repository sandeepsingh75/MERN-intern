import React, { useContext } from 'react'
import { NameContext } from '../App'

const Students = (props) => {
    const nameHandler = () =>{
        const name = prompt("Please enter student name")
        props.setName(name)
    }

    const {name, setName} = useContext(NameContext)
  return (
    <div>
      <h1>Student Name: {props.name ? props.name : "none"}</h1>
      {/* <h1>Student Name: {props?.name && props.name}</h1> */}
      <button onClick={nameHandler}>Change name</button>
    </div>
  )
}

export default Students
