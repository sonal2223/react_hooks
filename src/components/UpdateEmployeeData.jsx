import React from 'react'
import { useState } from 'react';

const UpdateEmployeeData = () => {

    const [employee, setEmployee] = useState({
        name: "Sonal",
        designation: "React Developer",
        salary: 2000,
        age: 21
    });

    
    const updateEmployee = () => {
        setEmployee(prev => ({
            ...prev,
            salary: prev.salary + 4000
        }));
    }

    return (
        <div>
            <div className="container mt-4">

                <h2>Employee Details</h2>

                <h2>Name: {employee.name}</h2>
                <h2>Designation: {employee.designation}</h2>
                <h2>Salary: {employee.salary}</h2>
                <h2>Age: {employee.age}</h2>

                <button
                    className="btn btn-primary"
                    onClick={updateEmployee}>
                    Update Salary
                </button>

            </div>
        </div>
    )
}

export default UpdateEmployeeData