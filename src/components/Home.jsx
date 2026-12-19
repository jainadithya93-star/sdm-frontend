import React from 'react'
import {useNavigate} from"react-router-dom"
export default function Home() {
  const nav=useNavigate();
  // const hanuma=()=>{}
  return (
    <div>this status is code
      <button onClick={()=>nav("/adi")}>About</button>
      <button onClick={()=>nav("/adithya")}>Product</button>
      <button onClick={()=>nav("/state")}>State</button>
      <button onClick={()=>nav("/form")}>Form</button>
    </div>
  )
}
