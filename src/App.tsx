import { useState, useEffect } from 'react'
import axios from 'axios'
import io from 'socket.io-client'
import AuthPage from './pages/AuthPage'
import DashboardPage from './pages/DashboardPage'
import './App.css'

export interface AuthToken {
  token: string
  user: {
    id: string
    email: string
    username: string
  }
}

function App() {
  const [authenticated, setAuthenticated] = useState(false)
  const [authToken, setAuthToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [socket, setSocket] = useState<any>(null)

  // Check if user is already logged in
  useEffect(() => {
    const token = localStorage.getItem('authToken')
    if (token) {
      setAuthToken(token)
      setAuthenticated(true)
      initializeWebSocket(token)
    }
    setLoading(false)
  }, [])

  // Initialize WebSocket connection
  const initializeWebSocket = (token: string) => {
    const newSocket = io('https://strategy-agents-backend-production.up.railway.app', {
      auth: {
        token,
      },
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5,
    })

    newSocket.on('connect', () => {
      console.log('WebSocket connected')
    })

    newSocket.on('disconnect', () => {
      console.log('WebSocket disconnected')
    })

    newSocket.on('error', (error: any) => {
      console.error('WebSocket error:', error)
    })

    setSocket(newSocket)
  }

  const handleLogin = (data: AuthToken) => {
    localStorage.setItem('authToken', data.token)
    setAuthToken(data.token)
    setAuthenticated(true)
    initializeWebSocket(data.token)
  }

  const handleLogout = () => {
    localStorage.removeItem('authToken')
    setAuthToken(null)
    setAuthenticated(false)
    socket?.disconnect()
    setSocket(null)
  }

  if (loading) {
    return <div className="loading">Loading...</div>
  }

  return (
    <div className="app">
      {authenticated && authToken ? (
        <DashboardPage token={authToken} socket={socket} onLogout={handleLogout} />
      ) : (
        <AuthPage onLogin={handleLogin} />
      )}
    </div>
  )
}

export default App
