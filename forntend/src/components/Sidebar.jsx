import React from "react";
import { Link } from "react-router-dom";

function Sidebar({ open }) {
  return (
    <div
      className={`fixed top-0 left-0 h-screen mt-19 w-64 z-40 bg-gray-900 text-white
      transition-transform duration-300
      ${open ? "translate-x-0" : "-translate-x-full"}`}
    >
      <h1 className="p-6 text-xl font-bold">Menu</h1>

      <ul className="p-6 space-y-4">
       
               
<Link to="/myteam">

 <li className="flex items-center gap-2 cursor-pointer hover:text-red-400">
          <i className="fa-solid fa-plus"></i>
          My Team
        </li>




</Link>
        
       <Link to="/leagues"> <li className=" gap-2 mt-9 flex items-center cursor-pointer hover:text-red-400">
                    <i className="fa-solid fa-plus"></i>

          Leagues</li></Link>

<Link to="/matches"><li className= " gap-2 mt-9 flex items-center cursor-pointer hover:text-red-400">
                    <i className="fa-solid fa-plus"></i>

          Matches</li></Link>
          <Link to="/">  <li className="gap-2 mt-9 flex items-center cursor-pointer hover:text-red-400">
                    <i className="fa-solid fa-plus"></i>

          Home</li></Link>
      
      </ul>
    </div>
  );
}

export default Sidebar;
