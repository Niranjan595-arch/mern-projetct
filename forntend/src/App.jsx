import React, { useState } from "react";
import Header from "./components/Header";
import Hero from "./pages/Hero";
import Leagues from "./pages/Leagues";
import Matches from "./pages/Matches";
import LeagueDetails from "./pages/LeagueDetails";
import Matchdetails from "./pages/Matchdetails";
import Mytteam from "./pages/Mytteam";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Admin from "./pages/Admin/Admin";
import Viewmyteam from "./pages/Viewmyteam";
import AdminUserTeam from "./pages/AdminUserTeam";
import { Route, Routes } from "react-router-dom";
import AdminRoute from "./pages/Admin/AdminRoute";
function App() {
  const [sidebar, setsidebar] = useState(false);

  const togglefuction = () => {
    setsidebar(!sidebar);
  };

  return (
    <div>
      <Header toggle={togglefuction} />

      <Routes>
        <Route path="/" element={<Hero sidebar={sidebar} />} />
        <Route path="/leagues" element={<Leagues sidebar={sidebar} />} />
        <Route path="/matches" element={<Matches sidebar={sidebar} />} />
        <Route path="/myteam" element={<Mytteam sidebar={sidebar} />} />
        <Route path="/league/:code" element={<LeagueDetails sidebar={sidebar} />} />
        <Route path="/league/:code/matches" element={<Matchdetails sidebar={sidebar} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/ViewTeam" element={<Viewmyteam />} />

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <Admin />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/team/:userId"
          element={
            <AdminRoute>
              <AdminUserTeam />
            </AdminRoute>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
