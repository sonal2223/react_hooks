import React from 'react'
import { useState } from 'react'

const DisplayListArray = () => {
    const [items, setItems] = useState(["HTML","CSS","JS","Bootsrap"])
  return (
    <div>
         <div className="container">
            <h1>Technologies List</h1>
            {items.map((item, index)=>(
             <p kay={index}>{item}</p>
            ))}
         </div>
    </div>
  )
}

export default DisplayListArray