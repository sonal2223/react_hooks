import React from 'react'
import { useState } from 'react';

const AddListArray = () => {
    const [items, setItems]=useState(["HTML","CSS"]);
    const addItem =()=>{
        setItems([...items, "React", "java"]);
    }
  return (
    <div>
        <div className="container">
            <h1>Technologies List</h1>
            {items.map((item, index)=>(
             <p kay={index}>{item}</p>
            ))}

            <button className='btn btn-success' onClick={addItem}>Add Technologies</button>
         </div>
    </div>
  )
}

export default AddListArray