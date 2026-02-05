import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Register() {

const[username,setusername]=useState("")
const[email,setemail]=useState("")
const[password,setpassword]=useState("")
const[role,setrole]=useState("user")
const navigate=useNavigate()

const handleClick=async()=>{

console.log(username,email,password);

const Userdetails= {
  username,
  email,
  password,
  role
}


try {
const res=await fetch("http://localhost:5000/api/auth/register",{

method: "POST",
 headers: { "Content-Type": "application/json" },
  body: JSON.stringify(Userdetails),


})

const data= await  res.json()

if (!res.ok) {

  alert(data.msg || data.message || "Error occurred");
  return
  
}

alert("Registration successful!")
      navigate("/login")

  
} catch (error) {
  console.log(error);
  
  
}








}




  return (
    <div className="min-h-screen flex justify-center items-center text-white">
      <div className="bg-gray-950 p-10 w-[450px] rounded-lg">

        <h1 className="text-2xl font-bold mb-8 text-center">Register</h1>

        <div className="flex items-center mb-6">
          <label className="w-28">Username</label>
          <input
          onChange={(e)=>setusername(e.target.value)}
            type="text"
            placeholder="Username"
            className="
              w-full border-2 border-white outline-none
              px-3 py-2
              text-center
              focus:text-left
              placeholder:text-center
              focus:placeholder:text-left
            "
          />
        </div>

        <div className="flex items-center mb-6">
          <label className="w-28">Email</label>
          <input
                    onChange={(e)=>setemail(e.target.value)}

            type="text"
            placeholder="Email"
            className="
              w-full border-2 border-white outline-none
              px-3 py-2
              text-center
              focus:text-left
              placeholder:text-center
              focus:placeholder:text-left
            "
          />
        </div>

        <div className="flex items-center mb-8">
          <label className="w-28">Password</label>
          <input
                    onChange={(e)=>setpassword(e.target.value)}

            type="text"
            placeholder="Password"
            className="
              w-full border-2 border-white outline-none
              px-3 py-2
              text-center
              focus:text-left
              placeholder:text-center
              focus:placeholder:text-left
            "
          />
        </div>

        <button onClick={handleClick} className="w-full bg-green-700 py-1 rounded-full font-semibold">
          Sign Up
        </button>

      </div>
    </div>
  )
}

export default Register
