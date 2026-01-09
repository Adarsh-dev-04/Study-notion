import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './Components/Navbar'
import { Route,Routes } from 'react-router'
import Home from './Pages/Home'
import Dashboard from './Pages/Dashboard'
import Login from './Pages/Login'
import Signup from './Pages/Signup'
import PrivateRoute from './Components/PrivateRoute'

function App() {
  const [isLoggedIn, setisLoggedIn] = useState(false);
  return (
    <div className='w-screen h-screen bg-[#000814] flex flex-col'>
      <Navbar isLoggedIn={isLoggedIn} setisLoggedIn={setisLoggedIn}/>
      
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Login setisLoggedIn={setisLoggedIn} isLoggedIn={isLoggedIn}/>}/>
        <Route path='/dashboard' element={
          <PrivateRoute isLoggedIn={isLoggedIn}>
            <Dashboard/>
          </PrivateRoute>
          }/>
        <Route path='/signup' element={<Signup setisLoggedIn={setisLoggedIn}/>}/>

      </Routes>
    </div>
  )
}

export default App
