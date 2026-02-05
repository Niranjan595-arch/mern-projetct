import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
function LeagueDetails({sidebar}) {
  const { code } = useParams()
  const [display, setDisplay] = useState([])

  const api = `http://localhost:5000/competitions/${code}/standings`

  const fetchapi = async () => {
    try {
      const data = await fetch(api)
      if (!data.ok) {
        console.error(`HTTP Error: ${data.status}`);
        return;
      }
      const response = await data.json()
      setDisplay(response?.standings?.[0]?.table || [])
      console.log(response?.standings?.[0]?.table || []);
    } catch (err) {
      console.error("Failed to fetch standings:", err);
    }
  }

  useEffect(() => {
    fetchapi()
  }, [code])

  return (
    <div className="min-h-screen text-white mt-45 p-6">
                  <Sidebar open={sidebar}/>

      <div className="max-w-7xl mx-auto text-white rounded-xl shadow-md overflow-x-auto">
              <div className='flex justify-between'>
                <h1 className='mt-2 mb-9 font-bold text-4xl ml-111'>{code}</h1>

              <Link to="/matches"><button className='bg-blue-700 text-black p-5 cursor-pointer'>Back</button></Link>

              </div>
        <table className="w-full border-collapse">
          <thead className="bg-gray-900 text-white">
            <tr>
              <th className="px-3 py-3 text-left">Pos</th>
              <th className="px-3 py-3 text-left">Team</th>
              <th className="px-3 py-3">P</th>
              <th className="px-3 py-3">W</th>
              <th className="px-3 py-3">D</th>
              <th className="px-3 py-3">L</th>
              <th className="px-3 py-3">GF</th>
              <th className="px-3 py-3">GA</th>
              <th className="px-3 py-3">GD</th>
              <th className="px-3 py-3 font-bold">Pts</th>
            </tr>
          </thead>

          <tbody>
            {display.map((item) => (
              <tr
                key={item.team.id}
                className="border-b "
              >
                <td className="px-3 py-4 font-semibold">
                  {item.position}
                </td>

                <td className="px-3 py-2 flex items-center gap-2">
                  <img
                    src={item.team.crest}
                    alt={item.team.name}
                    className="w-6 h-6"
                  />
                  <span className="font-medium">
                    {item.team.name}
                  </span>
                </td>

                <td className="text-center">{item.playedGames}</td>
                <td className="text-center">{item.won}</td>
                <td className="text-center">{item.draw}</td>
                <td className="text-center">{item.lost}</td>
                <td className="text-center">{item.goalsFor}</td>
                <td className="text-center">{item.goalsAgainst}</td>
                <td className="text-center">{item.goalDifference}</td>
                <td className="text-center font-bold ">
                  {item.points}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default LeagueDetails
