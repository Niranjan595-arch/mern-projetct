import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import { height } from '@fortawesome/free-brands-svg-icons/fa11ty'
function Matches({sidebar}) {
const[display,setdisplay]=useState([])
const[page,setpage]=useState(1)


const itemperpage=3


const lastindex=page * itemperpage;
const firsindex=lastindex-itemperpage


const currententpage=display.slice(firsindex,lastindex)

const  totalpage=Math.ceil(display.length/itemperpage)


const api="http://localhost:5000/competitions"


const getapi=async()=>{

  const  response= await  fetch(api)
  const  data=await  response.json()
  console.log(data);
  setdisplay(data)
  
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

<h1 className='mt-22 font-bold text-green-300 text-4xl ml-53'>EXPLORE THE TOURNAMNETS ⚽️</h1>
</div>


      <div className='text-white grid grid-cols-3 sm:grid-cols-2 md:grid-cols-3 mt-44 gap-6'>




{
  currententpage.map((item)=>{


return(

<div className='bg-gray-950 border border-white   hover:scale-95 hover:bg-gray-950 gap-x-99 rounded-2xl p-11 items-center text-center ' key={item.id}>

<Link to={`/league/${item.code}`}><h2 className='inline-block cursor-pointer ml-8 align-middle text-lg font-semibold'>{item.name}</h2></Link>

<div className='flex  justify-between  gap-9'>
  <Link to={`/league/${item.code}`}>
  <button className='mt-9 cursor-pointer  hover:scale-100'>Standing</button>

  </Link>
    <Link to={`/league/${item.code}/matches`}>
    <button className='mt-9'>Matches</button>

    </Link>



</div>

</div>




)



  })
}
<div className='mt-30 flex justify-center items-center   gap-19'>

<button className='bg-amber-900 text-black p-5 rounded-3xl cursor-pointer'

onClick={()=>setpage(page-1)}
disabled={page===1}





>Prev</button>
<span className='px-4 py-2'>page {page} of {totalpage}</span>
<button className='rounded-3xl bg-green-700 text-black cursor-pointer p-5'
onClick={()=>setpage(page+1)}

disabled={page===totalpage}

>Next</button>






</div>




      </div>
      
    </div>
  )
}

export default Matches
