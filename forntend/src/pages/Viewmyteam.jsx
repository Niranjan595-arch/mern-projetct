import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

function Viewteam({ sidebar }) {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeam = async () => {
      const userStr = localStorage.getItem("user");
      if (!userStr) return;
      const user = JSON.parse(userStr);
      if (!user) return;
      const res = await fetch(`http://localhost:5000/myteam/${user.id}`);
      const data = await res.json();
      setTeam(Array.isArray(data) ? data : []);
      setLoading(false);
    };
    fetchTeam();
  }, []);

  const positionText = (type) => type === 1 ? "GK" : type === 2 ? "DEF" : type === 3 ? "MID" : "FWD";

  if (loading) return <p className="text-white">Loading...</p>;
  if (!team.length) return <p className="text-white">No team found</p>;

  return (
    <div className="flex mt-36 gap-10 text-white">
      <Sidebar open={sidebar} />
      <div className="p-6 w-full">
        <h1 className="text-2xl font-bold mb-4">My Team</h1>
        <div className="grid grid-cols-3 gap-4">
          {team.map(p => (
            <div key={p.id} className="bg-gray-900 p-2 rounded text-center">
              <p>{p.web_name}</p>
              <p>{positionText(p.element_type)}</p>
              <p>Price: {p.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Viewteam;
