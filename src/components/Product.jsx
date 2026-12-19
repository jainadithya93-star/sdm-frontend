import React from 'react'
import Components from './Components'
import Hra from '../assets/image.png'
import {useNavigate} from"react-router-dom"
export default function Product() {
  const nav=useNavigate();
     return (
    <div style={{display:"flex", gap:"10px"}}>
      <button onClick={()=>nav("/adi")}>About</button>
      <button onClick={()=>nav("/")}>Home</button>
       <Components image={Hra} name={"adithya"} price={1000000} />
    <Components image={Hra} name={"Tata"} price={1200000}/>
    <Components image={Hra} name={"Narmada"} price={1800000}/>
    <Components image={Hra} name={"Hayan"} price={1900000}/>
    </div>
  )
}
