'use client'
import { useState } from "react";


const Counter = () => {
    const[count,setCount]=useState(0)
    console.log('Counter component rendered');
    return (
        <div>
           <h2 className="text-3xl font-semibold" >Counter:{count}</h2>
           <button onClick={()=>setCount(count+1)}  className="btn btn-primary">Increment</button>
        </div>
    );
};

export default Counter;