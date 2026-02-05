import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function AdminUserTeam() {
  const [players, setPlayers] = useState([]);
  const { userId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const res = await fetch(`http://localhost:5000/myteam/${userId}`);
        if (!res.ok) {
          console.error(`HTTP Error: ${res.status}`);
          return;
        }
        const data = await res.json();
        setPlayers(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to fetch team:", err);
      }
    };
    fetchTeam();
  }, [userId]);

  const positionText = (type) => {
    if (type === 1) return "GK";
    if (type === 2) return "DEF";
    if (type === 3) return "MID";
    if (type === 4) return "FWD";
  };

  return (
    <div className="p-6 text-white min-h-screen">
      <button onClick={() => navigate(-1)} className="mb-4 bg-gray-700 px-3 py-1 rounded">Back</button>
      <h1 className="text-3xl mb-6">User Team</h1>
      {!players.length ? (
        <p>No players found</p>
      ) : (
        <div className="grid grid-cols-4 gap-4">
          {players.map(p => (
            <div key={p.id} className="bg-gray-900 p-4 rounded text-center">
              <p>{p.web_name}</p>
              <p>{positionText(p.element_type)}</p>
              <p className="text-yellow-400">Price: {p.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminUserTeam;
