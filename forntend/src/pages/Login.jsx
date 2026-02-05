import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {
  const [password, setPassword] = useState("")
  const [email, setEmail] = useState("")

  const navigate = useNavigate()

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please fill all the fields")
      return
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })

      const data = await res.json()
      console.log("User from backend:", data.user);


      if (!res.ok) {
        alert(data.message || "Error occurred")
        return
      }
        localStorage.setItem("token", data.token);

          localStorage.setItem("user", JSON.stringify(data.user))
              console.log("User in localStorage:", localStorage.getItem("user"))



      alert("Login successful!")

      if (data.user.role === "admin") {
        navigate("/admin") 
      } else {
        navigate("/") 
      }

    } catch (error) {
      console.error(error)
      alert("Server error")
    }
  }

  return (
    <div className="min-h-screen flex justify-center items-center text-white">
      <div className="bg-gray-950 p-10 w-[450px] rounded-lg">

        <h1 className="text-2xl font-bold mb-8 text-center">Login</h1>

        <div className="flex items-center mb-6">
          <label className="w-28">Email</label>
          <input
            onChange={(e) => setEmail(e.target.value)}
            type="text"
            placeholder="Email"
            className="w-full border-2 border-white outline-none px-3 py-2 text-center focus:text-left placeholder:text-center focus:placeholder:text-left"
          />
        </div>

        <div className="flex items-center mb-8">
          <label className="w-28">Password</label>
          <input
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Password"
            className="w-full border-2 border-white outline-none px-3 py-2 text-center focus:text-left placeholder:text-center focus:placeholder:text-left"
          />
        </div>

        <button
          onClick={handleLogin}
          className="w-full bg-green-700 py-1 rounded-full font-semibold"
        >
          Login
        </button>

      </div>
    </div>
  )
}

export default Login
