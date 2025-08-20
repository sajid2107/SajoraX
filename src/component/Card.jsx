import React from 'react'
import { LuBicepsFlexed } from "react-icons/lu";
import { GiBiceps } from "react-icons/gi";

function Card({name,image,id,price,qty}) {
  return (
    <div className='w-[250px] h-[300px] bg-white p-3 m-5 rounded-lg
     flex flex-col gap-3 hover:border-2 border-green-400'>
        <div className='w-[100%] h-[60%] overflow-hidden'>
            <img src={image} alt="kaju" className='object-cover' />
        </div>
        <div className='text-2xl font-semibold'>
            {name}
        </div>
        <div className='flex justify-between font-semibold text-green-400'>
         Rs. {price}
         <div className='flex justify-center items-center font-semibold gap-0 text-green-400' > 
          <LuBicepsFlexed className='text-3xl'/><LuBicepsFlexed className="text-3xl" />
  
          </div>
        </div>
        <button className='bg-green-200  p-3 w-full rounded-lg transition-all hover:bg-green-400 cursor-pointer
        hover:scale-105 transition-all duration-400'>Add to Card</button>
    </div>
  )
}

export default Card