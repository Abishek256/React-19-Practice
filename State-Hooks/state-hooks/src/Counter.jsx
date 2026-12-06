import {useState} from "react";

export const Counter = () =>{
    
    const [count, setCount] = useState(0);
    
    console.log("Counter component rendered with count : " + count);

    const onHandleClick = () =>{
        setCount(count + 1);
    }

    return <button onClick ={onHandleClick} > Count:{count}</button>
}