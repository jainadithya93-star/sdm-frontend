import React from 'react'
import { useState,useEffect } from 'react'
export default function State() {
    // const[state,setState]=useState{InitialValue}
    const [text,setText]=useState("none")
    const[number,setNumber]=useState(0)
    const add=()=>[setNumber(number+1)]
    const sub=()=>[setNumber(number-1)]
    const [color,setColor]=useState(false)
    //turnary operator to give background colour with condition
    //syntax
    //condition? true block: false block:
    //using of useEffect
    //syntax
    //useEffect(function,[dependency array])
    useEffect(()=>{
        console.log("Hi yhis is you")
    },[number,color])
  return (
    <div style={{backgroundColor:color?"yellow":"white"}}>
        <p>{text}</p>
        <button onClick={()=>setText("MongoDB")}>Change text</button>
        <br />
        <button onClick={add}>+</button>
        <p>{number}</p>
        <button onClick={sub}>-</button>
        <button onClick={()=>setColor(!color)}>google</button>

    </div>
  )
}
