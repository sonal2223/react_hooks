import React , {useState, useEffect} from 'react'

const UseEffectDigitalClock = () => {
    const [time, setTime] =useState(new Date());

    useEffect (()=> {
        const clock =setInterval(()=>{
            setTime(new Date())
        }, 1000);
        return () =>{
            clearInterval(clock);
        }
    }, []);
  return (
    <div>
       <h1>Digital clock</h1>
       <h3 className='text-success'>{time.toLocaleTimeString()}</h3>
       <h3 className='text-danger'>{time.toLocaleDateString()}</h3>
    </div>
  )
}

export default UseEffectDigitalClock