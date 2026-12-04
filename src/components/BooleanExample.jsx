import React from 'react'
import { useState } from 'react'

const BooleanExample = () => {
    const [showPassword,setshowPassword]=useState(false);
    const [like, setLike]=useState(false);
  return (
    <div>
       <div className="container">
        <div className="row">
            <h2>Show Password</h2>
            <input type={showPassword ? "text" : "password"} className='form-control ' value="admin123" readOnly/>
            <button className="btn btn-primary col-md-3 m-2" onClick={() => setshowPassword(!showPassword)}>
                {showPassword ? "Hide Password" : "Show Password"}
            </button>
        </div>
       </div>
       <div className="container">
        <div className="row">
            <h2>Like Button</h2>
            <h3>{like ? "Like👍" : "Unlike👎"}</h3>
            <button className="btn btn-primary col-md-3 m-2" onClick={() => setLike(!like)}>
                {like ? "Unlike" : "Like"}
            </button>
        </div>
       </div>
    </div>
  )
}

export default BooleanExample