import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
function Leagues({sidebar}) {
const[display,setdisplay]=useState([])



const api="http://localhost:5000/competitions"


const getapi=async()=>{
  try {
    const response= await fetch(api)
    if (!response.ok) {
      console.error(`HTTP Error: ${response.status}`);
      return;
    }
    const data=await response.json()
    console.log(data);
    setdisplay(data)
  } catch (err) {
    console.error("Failed to fetch leagues:", err);
  }
}


useEffect(()=>{
getapi()
},[])


  return (
    <div className='px-6 py-10 text-white'>

            <Sidebar open={sidebar}/>

<div className='flex text-white'>
  <Link to="/">      <button className='mt-19 p-5 rounded-4xl cursor-pointer text-white bg-blue-700'>Back</button>
</Link>

<h1 className='mt-22 font-bold text-red-700 text-4xl ml-53'>POPULAR TOURNAMNETS</h1>
</div>


      <div className='text-white grid grid-cols-3 sm:grid-cols-2 md:grid-cols-3 mt-44 gap-6'>




{
  display.map((item)=>{


return(

<div className='bg-gray-900 gap-x-99 rounded-2xl p-9 items-center text-center ' key={item.id}>

<h2 className='inline-block ml-10 align-middle text-lg font-semibold'>{item.name}</h2>
<img className='inline-block align-middle w-10 h-10 object-contain mr-10' src={item.emblem} alt="" />

</div>




)



  })
}





      </div>
      
    </div>
  )
}

export default Leagues
