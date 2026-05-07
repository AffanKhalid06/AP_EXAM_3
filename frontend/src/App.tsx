import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useContext, type ReactNode } from 'react'
// import { AuthContext } from './context/AuthContext' 
// import Navbar from './components/Navbar'
// import Landing from "./pages/Landing"
import Login from "./pages/login"
import Signup from "./pages/signup"
import Lobby from "./pages/lobby"
// import Game from "./pages/Game"
// import UpdateProfile from "./pages/UpdateProfile"
// import History from "./pages/History"
import './App.css'
import './App.css'
import Landing from './pages/Landing'

function App() {

  return (
    <BrowserRouter>
      {/* <Route path='/' element={<Root />} /> */}
      <Routes>
        <Route path='/' element={<Landing />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Signup />} />
      </Routes>

    </BrowserRouter>


  )
}

export default App
