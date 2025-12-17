import { useState } from 'react'
import './App.css'
import AuthPage from './pages/AuthPage'
import Navbar from './components/Navbar/Navbar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
      <AuthPage/>
    </>
  )
}

export default App
