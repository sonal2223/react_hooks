import React from 'react'
import { useState, useEffect } from 'react'

const UseEffectEmptyArray = () => {

    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log("Component Mounted...");
    }, []);

    return (
        <div>
            <h1>UseEffect Empty Array</h1>

            <div className="container">
                <div className="row">
                    <h3>Count : {count}</h3>

                    <button onClick={() => setCount(count + 1)}>
                        Increment
                    </button>
                </div>
            </div>
        </div>
    )
}

export default UseEffectEmptyArray