import { useState } from 'react'
import axios from 'axios'
import { AuthToken } from '../App'
import './AuthPage.css'

interface AuthPageProps {
  onLogin: (data: AuthToken) => void
}

type AuthMode = 'login' | 'register'

export default function AuthPage({ onLogin }: AuthPageProps) {
  const [mode, setMode] = useState<AuthMode>('login')
  const [email, setEmail] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const API_URL = 'https://strategy-agents-backend-production.up.railway.app/api'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const url = mode === 'login' 
        ? `${API_URL}/auth/login`
        : `${API_URL}/auth/register`

      const response = await axios.post(url, {
        email,
        username: mode === 'register' ? username : undefined,
        password,
      })

      if (response.data.success && response.data.data) {
        onLogin(response.data.data)
      } else {
        setError(response.data.message || 'Authentication failed')
      }
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
        err.message ||
        'An error occurred'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-box">
        <div className="auth-header">
          <h1>Strategy Agents 🤖</h1>
          <p>Automated Crypto Trading Signals</p>
        </div>

        <div className="auth-tabs">
          <button
            className={mode === 'login' ? 'active' : ''}
            onClick={() => setMode('login')}
          >
            Login
          </button>
          <button
            className={mode === 'register' ? 'active' : ''}
            onClick={() => setMode('register')}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {error && <div className="error">{error}</div>}

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
            />
          </div>

          {mode === 'register' && (
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="username"
                required
              />
            </div>
          )}

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              minLength={8}
            />
            {mode === 'register' && (
              <small>Password must be at least 8 characters</small>
            )}
          </div>

          <button type="submit" disabled={loading} className="auth-button">
            {loading ? 'Loading...' : mode === 'login' ? 'Login' : 'Create Account'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            {mode === 'login' 
              ? "Don't have an account? " 
              : 'Already have an account? '}
            <button
              onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
              className="link-button"
            >
              {mode === 'login' ? 'Sign up' : 'Log in'}
            </button>
          </p>
        </div>
      </div>

      <div className="auth-info">
        <h2>🎯 What is Strategy Agents?</h2>
        <ul>
          <li><strong>8 AI Trading Agents</strong> - Automated signal generation</li>
          <li><strong>User-Custodied</strong> - You control your wallet</li>
          <li><strong>Solana Native</strong> - Lightning-fast, low fees</li>
          <li><strong>Signal-Only</strong> - You approve all trades</li>
          <li><strong>Real-Time Alerts</strong> - Telegram + Dashboard</li>
        </ul>
      </div>
    </div>
  )
}
