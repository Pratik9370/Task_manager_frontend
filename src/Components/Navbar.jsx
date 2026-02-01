import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { TaskContext } from "../Contexts/TaskContext";

export default function Navbar() {
  const { setIsAuthenticated, fetchLogout, isAuthenticated } = useContext(TaskContext);
  const navigate = useNavigate();

  const handleLogout = async() => {
    setIsAuthenticated(false);
    await fetchLogout()
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center shadow-md">
 
      <h1 className="text-xl font-bold cursor-pointer" onClick={() => navigate("/")}>
        Task Manager
      </h1>

      {isAuthenticated &&<button
        onClick={fetchLogout}
        className="bg-white text-blue-600 px-4 py-1 rounded hover:bg-gray-100 transition"
      >
        Logout
      </button>}
    </nav>
  );
}
