import React from 'react'

const Button = ({className, type, value}) => {
  return (
    <button className={className}>{value}</button>
  )
}

export default Button
