import React from 'react'
import { useState } from 'react';

const SearchInput = () => {
    const[search, setSearch] = useState("");
    const students = ["Samrudhi", "Sonal", "Neha","Pratik", "Karan", "Kagesh"]

    const filtered = students.filter(student => student.toLocaleLowerCase().includes(search.toLocaleLowerCase()))
  return (
    <div>
        <input
        className='form-control'
        placeholder='search Student'
        value={search}
        onChange={(e) =>setSearch(e.target.value)}/>
        {filtered.map((student, index)=>(
            <p key={index}>{student}</p>
        )
        )}
    </div>
  )
}

export default SearchInput