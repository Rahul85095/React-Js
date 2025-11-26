import React, {useState} from "react";
export function Stateman(){
    const [count, setCount]=useState(9);
   function counter(e){
    setCount(e.target.value)
   }
    return(
        <div>
            <input type="text" value={count} onChange={counter} placeholder="enter detail"/>
            <h2>This is state management{count}</h2>
        </div>
    )
}
