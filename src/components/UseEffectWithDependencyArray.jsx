import React from 'react'
import { useState, useEffect } from 'react'

const UseEffectWithDependencyArray = () => {

    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log("Count changed:", count);
    }, [count]);

    return (
        <div>
            <h1>UseEffect With Dependency Array</h1>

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

export default UseEffectWithDependencyArray