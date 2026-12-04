import React from 'react'

const InputField = ({id,name,type,value,onChange,className, required, placeholder, error}) => {
  return (
    <div>

   <input id={id} name={name} type={type} value={value} onChange={onChange} className={className} required={required} placeholder={placeholder} />

    {error && (
        <p className="text-red-500 text-sm mt-1">
          {error}
        </p>
      )}
    </div>
  )
}

export default InputField
