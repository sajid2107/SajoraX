import React from 'react'
import Navbar from '../component/Navbar.jsx'
import Categories from './Categories.jsx'
import Card from '../component/Card.jsx'


function Home() {
  return (
    <div className='bg-gray-200'>
<Navbar />
<div className='flex flex-wrap justify-center items-center  m-2 p2'>
{Categories.map((item)=>{
return <div key={item.id} className="flex flex-col items-center justify-center w-[120px] h-[120px] m-2 p-3 b
 bg-white rounded-lg shadow hover:scale-105 transition-transform duration-300"
 >
  {item.icon}
 <span className="text-sm mt-2 font-semibold text-gray-700">{item.name} </span>    
</div>

})}
</div>
<Card />
    </div>
  )
}

export default Home