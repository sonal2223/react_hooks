import React from 'react'
import { useState } from 'react'

const NumberExample = () => {
    const [count, setCount] = useState(0);
    const [quantity, setQuantity] =useState(1);
    const [price, setPrice] =useState(100);
  return (
    <div>
        <h2>Example Counter</h2>
        <div className="container">
            <div className="row">
                <div className="col-md-4">
                      <div className="card">
                          <h3>Count: {count}</h3>
                          <button className="btn btn-success col-md-2 m-2" onClick={() => setCount(quantity + 1)}>
                              +
                          </button>
                          <button className="btn btn-danger col-md-2 m-2" onClick={() => setCount(quantity - 1)}>
                              -
                          </button>
                      </div>
                </div>
                <div className="col-md-4">
                    <h3>Product Quantity</h3>
                    <h3>Product Quantity:{quantity}</h3>
                    <button className="btn btn-success m-2" onClick={() => setQuantity(quantity + 1)}>
                        +
                    </button>
                    <button className="btn btn-danger m-2"disabled={quantity===1} onClick={() => setQuantity(quantity - 1)}>
                        -
                    </button>
                </div>
                <div className="col-md-4">
                    <h3>Price Calculator</h3>
                    <h3>Product Price:{price}</h3>
                    <button className="btn btn-success m-2" onClick={() => setPrice(price + 100)}>
                        +
                    </button>
                    <button className="btn btn-danger m-2" disabled={price === 100} onClick={() => setPrice(price - 100)}>
                        -
                    </button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default NumberExample