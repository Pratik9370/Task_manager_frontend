import { useContext, useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import TaskStates from './Contexts/TaskStates';
import Login from './Components/Login';
import Home from './Components/Home'
import ProtectedRoute from './Components/ProtectedRoute';
import Signup from './Components/Signup';
import Navbar from './Components/Navbar';

function App() {

  return (
    <>
      <TaskStates>
        <BrowserRouter>
        <Navbar/>
          <Routes>
            <Route path='/signup' element={<Signup />}></Route>
            <Route path='/login' element={<Login />}></Route>
            <Route path='/' element={<ProtectedRoute><Home /></ProtectedRoute>}></Route>
          </Routes>
        </BrowserRouter>
      </TaskStates>
    </>
  )
}

export default App
