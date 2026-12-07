import React from 'react'
import { useState } from 'react'

const StudentDetailsObject = () => {
    const [student, setStudent] = useState({
        name:"Sonal",
        age:21,
        city:"palus",
        course:"React"
    })
  return (
    <div> 
        <div className="container">
          <h3>{student.name}</h3>
          <h3>{student.age}</h3>
          <h3>{student.city}</h3>
          <h3>{student.course}</h3>
        </div>
    </div>
  )
}

export default StudentDetailsObject