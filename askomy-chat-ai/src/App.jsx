import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login'
import Askomy_Ai from './pages/Askomy_Ai';
import Auto_login from './components/Auto_login';

function App() {
  return (
    <BrowserRouter>
      <Routes>
      <Route path="/" element={<Auto_login />} />
      <Route path="/Login" element={<Login />} />
      <Route path="/Askomy_Ai" element={<Askomy_Ai />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App