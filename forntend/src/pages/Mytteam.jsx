import React, { useEffect, useState } from 'react'
import Sidebar from '../components/Sidebar'
import { useNavigate } from 'react-router-dom'

function Mytteam({ sidebar }) {
  const [display, setdisplay] = useState([])
  const [myteam, setmyteam] = useState(() => {
    const saved = localStorage.getItem("myteam")
    return saved ? JSON.parse(saved) : []
  })

  const navigate = useNavigate()

  const [search, setsearch] = useState("")
  const [budget, setbudget] = useState(50) 

  const api = "http://localhost:5000/fpl/players"

  const getapi = async () => {
    const res = await fetch(api)
    const data = await res.json()
    setdisplay(data.elements)
    console.log(data.elements)
  }

  useEffect(() => {
    getapi()
  }, [])

  useEffect(() => {
    localStorage.setItem("myteam", JSON.stringify(myteam))
  }, [myteam])

  const addItem = (plyr) => {
    const price = Number(plyr.now_cost) / 10 

    if (myteam.find(p => p.id === plyr.id)) {
      alert("Already taken")
      return
    }

    if (myteam.length >= 11) {
      alert("You can select only 11 players")
      return
    }

    if (plyr.element_type === 1) {
      const gk = myteam.some(p => p.element_type === 1)
      if (gk) {
        alert("Only 1 GK allowed")
        return
      }
    }

    if (budget - price < 0) {
      alert("Not enough fund")
      return
    }

    setmyteam([...myteam, { ...plyr, price }])
    setbudget(prev => prev - price)
  }

  const DeleteItems = (id) => {
    const player = myteam.find(p => p.id === id)
    if (!player || !player.price) return 
    setbudget(prev => prev + Number(player.price))
    setmyteam(myteam.filter(p => p.id !== id))
  }

  const positiongt = (type) => {
    if (type === 1) return "GK"
    if (type === 2) return "DEF"
    if (type === 3) return "MID"
    if (type === 4) return "FWD"
  }

  const filterdplys = display.filter(player =>
    player.web_name.toLowerCase().includes(search.toLowerCase())
  )

  const handleSave = async () => {
    const userStr = localStorage.getItem("user");
    if (!userStr) {
      alert("Please login first");
      navigate("/login");
      return;
    }
    const user = JSON.parse(userStr);
    const userId = user?.id
    console.log("Saving team for userId:", userId);

    if (myteam.length !== 11) {
      return alert("You must select exactly 11 players before saving!")
    }

    try {
      const res = await fetch(`http://localhost:5000/api/myteam/${userId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ players: myteam }),
      })
      const data = await res.json()
      alert("Team saved successfully!")

      setTimeout(() => {
        navigate("/ViewTeam")
      }, 8000);

    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div>
      <div className="text-white gap-10 flex mt-49">
        <Sidebar open={sidebar} />

        <div>
          <input
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => setsearch(e.target.value)}
            className="border border-white text-white bg-transparent mt-8 px-2 py-1 mr-2"
          />
          <button className="border border-white px-3 py-1">
            Search
          </button>

          <p className="mt-4 font-bold">Budget Left: {budget.toFixed(1)}</p>
        </div>

        <div className="w-full min-h-[200px] p-4">
          {myteam.length === 0 && <p>No players added</p>}

          <div className="grid grid-cols-6 gap-4">
            {myteam.map((item) => (
              <div
                key={item.id}
                className="text-white p-3 rounded-lg flex flex-col items-center"
              >
                <p className="mb-3 text-sm text-center">{item.web_name}</p>
                <p className="text-xs text-yellow-400">Price: {item.price.toFixed(1)}</p>

                <button onClick={() => DeleteItems(item.id)} className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded-full text-xs">
                  Delete
                </button>
              </div>
            ))}
            <button onClick={handleSave}>Save</button>
          </div>
        </div>
      </div>

      <div className="text-white grid grid-cols-5 mt-35 h-99 px-1 gap-6">
        {filterdplys.map((item) => (
          <div
            key={item.id}
            className="border-2 border-white w-36 flex flex-col px-4 py-11 outline-none bg-gray-900 text-center"
          >
            <p>{item.web_name}</p>
            <p>{positiongt(item.element_type)}</p>
            <p className="text-yellow-400">Price: {(item.now_cost / 10).toFixed(1)}</p>

            <button onClick={() => addItem(item)} className='mt-9 bg-green-800 cursor-pointer p-1 rounded-3xl'>Add</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Mytteam
