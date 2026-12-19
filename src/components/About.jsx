import React from 'react'
import {useNavigate} from"react-router-dom"
export default function About() {
  const nav=useNavigate();
  return (
    <div>
      <button onClick={()=>nav("/adithya")}>Product</button>
      <button onClick={()=>nav("/")}>Home</button>
      </div>
  )
}
