import React from 'react'
import { useState } from 'react';

const RemoveListArray = () => {

    const [items, setItems] = useState(["HTML", "CSS", "Java", "React"]);

    const deleteItem = (index) => {
        setItems(items.filter((item, i) => i !== index));
    }

    return (
        <div>
            <div className="container mt-4">

                <h1>Technologies List</h1>

                {items.map((item, index) => (
                    <div key={index}>
                        <p>{item}</p>

                        <button
                            className='btn btn-danger mb-3'
                            onClick={() => deleteItem(index)}>
                            Delete
                        </button>
                    </div>
                ))}

            </div>
        </div>
    )
}

export default RemoveListArray