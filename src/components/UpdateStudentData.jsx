import React from 'react'
import { useState } from 'react';

const UpdateStudentData = () => {
     const [student, setStudent] = useState({
            name:"Sonal",
            age:21,
            city:"palus",
            course:"React"
        });
        const updateStudent =()=>{
            setStudent({
                ...student ,age:25
            })
        }
  return (
    <div>
        <div className="container">
          <h3>{student.name}</h3>
          <h3>{student.age}</h3>
          <h3>{student.city}</h3>
          <h3>{student.course}</h3>
          <button className='btn btn-primary' onClick={updateStudent}>Update Age</button>
        </div>
    </div>
  )
}

export default UpdateStudentData