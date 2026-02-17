import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import Home from './pages/Home'
import LearningPath from './pages/LearningPath'
import Game from './pages/Game'
import AdminPanel from './pages/AdminPanel'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Profile from './pages/Profile'

function App() {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [userRole, setUserRole] = useState(localStorage.getItem('userRole'))

  useEffect(() => {
    if (token) {
      setUser({ token })
    }
  }, [token])

  const handleLogin = (newToken, role = 'user') => {
    setToken(newToken)
    setUserRole(role)
    localStorage.setItem('token', newToken)
    localStorage.setItem('userRole', role)
  }

  const handleLogout = () => {
    setToken(null)
    setUserRole(null)
    localStorage.removeItem('token')
    localStorage.removeItem('userRole')
    setUser(null)
  }

  return (
    <Router>
      <div className="app">
        <Navigation user={token} userRole={userRole} onLogout={handleLogout} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home userRole={userRole} token={token} />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/signup" element={<Signup onLogin={handleLogin} />} />
            <Route path="/learning-path/:category" element={<LearningPath />} />
            <Route path="/game" element={<Game token={token} />} />
            <Route path="/admin" element={<AdminPanel token={token} />} />
            <Route path="/profile" element={<Profile token={token} />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
