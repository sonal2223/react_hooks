import React from 'react'
import { useState } from 'react';

const InputeState = () => {
    const [name, setName]=useState("");
    const [email, setEmail]=useState("")
  return (
    <div>
        <div className="container">
            <input 
            className='form-control'
            placeholder='Enter Name'
            value={name}
            onChange={(e) => setName(e.target.value)}/>

            <input 
            className='form-control'
            placeholder='Enter Name'
            value={email}
            onChange={(e) => setEmail(e.target.value)}/>

            <h3 className='mt-5'>Hello its {name}, my email id is {email}</h3>


            
        </div>
    </div>
  )
}

export default InputeState