import React from 'react'
import image1 from '../assets/image1.jpg'
import { LuVegan } from "react-icons/lu";


function Card() {
  return (
    <div className='w-[250px] h-[300px] bg-white p-3 m-5'>
        <div className='w-full h-[60%] overflow-hidden'>
            <img src={image1} alt="kaju" />
        </div>
        <div>
            Pista
        </div>
        <div>
          <span>  Rs 499/--</span>
          <span className='w-[40px] h-[40px] bg-green-400 '><LuVegan /> </span>
        </div>
    </div>
  )
}

export default Card