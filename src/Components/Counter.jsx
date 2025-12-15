import React, { useState } from "react";

const Counter=()=>{
    const [count, setCount] = useState(13);
    const [value,setSwastik] = useState("Swastik Sharma");
    
    return(
    <div>
        <p>Count Components -> {count}</p>
        <p> Name: {value}</p> 
        <p>{count%2===0 ? "Even Number" : "Odd Number" }</p>

        <button onClick = {() => setCount(count+1)}> increment </button>
        <button onClick = {()=> setCount(count-1)}> decrement </button>

        <button onDoubleClick={
            ()=>setSwastik("Satvik Sharma")
        }> Change</button>

    </div>
    );
}

export default Counter;