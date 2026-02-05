import React from 'react'
import Sidebar from '../components/Sidebar'
import img from "../assets/img.jpg"
import img1 from "../assets/gettyimages-157679426-612x612.jpg"

function Hero({sidebar}) {
  return (
    <div className='relative'>
      <Sidebar open={sidebar}/>
    <div
      className="w-screen h-154 relative bg-no-repeat bg-cover mt-19 bg-center"
      style={{ backgroundImage: `url(${img1})` }}
    >
      <div className="absolute inset-0 z-10 flex items-center  justify-center">
        <div className="text-white   w-[90%] h-[70%] font-bold bg-black/60 rounded-4xl text-center items-center px-6 py-3 ">
<h1 className='text-4xl'>WELCOME</h1>

<p className='mt-23 italic mb-5'>Football is more than a game — it’s passion, competition, and moments that bring fans  <br /> together. This app is a simple space to explore football matches and <br /> leagues, keeping the focus on the action and the teams you love.</p>
<p className='mb-14'>Welcome to football, where the action speaks for itself</p>
<span className='w-99'><i class="fa-solid fa-futbol"></i></span>
        </div>
      </div>
    </div>
    </div>
  )
}

export default Hero
