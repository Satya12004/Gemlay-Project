import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './Pages/Login'
import { useGoogleLogin } from '@react-oauth/google'
import Home from './Pages/Home'
import {BrowserRouter,Routes,Route}  from 'react-router-dom'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
     <Routes>
      <Route path='/' element={<Login/>}/>
      <Route path='/home' element={<Home/>}/>
      
      </Routes> 
    </BrowserRouter>
  </>
  )
}

export default App
