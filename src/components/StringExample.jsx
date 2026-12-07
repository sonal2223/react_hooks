import React from 'react'
import { useState } from 'react'

const StringExample = () => {
    const [name, setName] = useState("Sonal");
    const [city, setCity] = useState("Pune");
   const [college, setCollege] = useState("Shivaji University");
  return (
    <div>
        <div className="container">
            <div className="row">
                <h2>Change Name</h2>
                <h4>Hello , {name}</h4>
                <button className="btn btn-primary col-md-3" onClick={() => setName("Samruddhi")}>Change Name</button>
            </div>
        </div>
        <div className="container">
            <div className="row">
                <h2>Change City</h2>
                <h4>Hello , {city}</h4>
                <button className="btn btn-primary col-md-3" onClick={() => setCity("Mumbai")}>Change City</button>
            </div>
        </div>

        <div className="container mt-4">
            <div className="row">

                <h2>Change College</h2>
                <h4>My University: {college}</h4>

                <button
                    className="btn btn-success col-md-3"
                    onClick={() => setCollege("Pune University")}>
                    Change College
                </button>

            </div>
        </div>
    </div>
  )
}

export default StringExample