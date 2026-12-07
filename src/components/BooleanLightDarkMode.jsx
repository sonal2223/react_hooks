import React from 'react'
import { useState } from 'react'

const BooleanLightDarkMode = () => {
    const [dark, setDark] =useState(false);
  return (
    <div>
        <div className={`container p-3  ${dark ? "bg-dark text-white" :"bg-light text-dark"}`}></div>
        <h3>{dark ? "Dark Mode" : "Light Mode"}</h3>
        <button className='btn btn-primary' onClick={()=> setDark(!dark)}>change Teame</button>
    </div>
  )
}

export default BooleanLightDarkMode