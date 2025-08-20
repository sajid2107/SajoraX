import React, { useState } from 'react'
import Navbar from '../component/Navbar.jsx'
import Categories from './Categories.jsx'
import Card from '../component/Card.jsx'
import {food_items} from '../pages/food.js'

function Home() {
  let [cat,setCat]= useState(food_items);
let filterData =(category)=>{
if(category==="All"){
  setCat(food_items)
}else{
  let newList=food_items.filter((item)=>(item.food_category === category))
  setCat(newList)
}
}
  return (
    <div className='bg-gray-200'>
<Navbar />
<div className='flex flex-wrap justify-center items-center  m-2 p2'>
{Categories.map((item)=>{
return <div key={item.id} className="flex flex-col items-center justify-center w-[120px] h-[120px] m-2 p-3 b
 bg-white rounded-lg shadow hover:scale-105 transition-transform duration-300"onClick={()=>filterData(item.name)} >
  {item.icon}
{item.name}   
</div>
})}
</div>
{/* card section start div */}
  <div className='w-full gap-5 flex flex-wrap justify-center items-center '>
{cat.map((item)=>(
  <Card name={item.food_name} id={item.id} price={item.price} type={item.food_type}
       image={item.food_image} qty={item.food_quantity} />
))}
  </div>
    </div>
  )
}

export default Home