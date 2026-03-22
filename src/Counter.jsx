import { useState } from "react";

function Init(){
    console.log("init is executed") ;
    return Math.random() ;
}

export default function Counter(){

    const [count,setCount] = useState(Init());
    let incCount = ()=>{
       setCount ((currCount)=>{
        return currCount+1 ;
       })
       setCount ((currCount)=>{
        return currCount+1 ;
       })
    }
    return(
        <div>
            <h2>Count : {count}</h2>

            <button onClick={()=>setCount(count+1)}>
                Increase
            </button>
        </div>
    )
}