import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Admin() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const api = "http://localhost:5000/api/admin/teams";

  useEffect(() => {
    const getApi = async () => {
      const res = await fetch(api, {
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("token")}`,
        },
      });
      const result = await res.json();
      setData(Array.isArray(result) ? result : []);
      setLoading(false);
    };
    getApi();
  }, []);

  if (loading) return <p className="text-white">Loading admin dashboard...</p>;
  if (!data.length) return <p className="text-white">No teams found</p>;

  return (
    <div className="p-6 mt-52 text-white">
      <h1 className="text-4xl mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-3 gap-4">
        {data.map(item => (
          <div key={item._id} className="bg-gray-900 p-4 rounded">
            <p>User: {item.userId?.username || "Unknown"}</p>
            <p>Email: {item.userId?.email || "N/A"}</p>
            <button onClick={() => navigate(`/admin/team/${item.userId?._id}`)} className="bg-green-600 px-3 py-1 mt-2 rounded">View Team</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Admin;
