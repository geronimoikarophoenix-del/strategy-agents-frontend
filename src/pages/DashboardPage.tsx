import { useState, useEffect } from 'react'
import axios from 'axios'
import PortfolioTab from '../components/PortfolioTab'
import SignalTab from '../components/SignalTab'
import TradeTab from '../components/TradeTab'
import AgentTab from '../components/AgentTab'
import PerformanceTab from '../components/PerformanceTab'
import NotificationTab from '../components/NotificationTab'
import WalletTab from '../components/WalletTab'
import SettingsTab from '../components/SettingsTab'
import InstallPrompt from '../components/InstallPrompt'
import './DashboardPage.css'

type TabType = 'portfolio' | 'signals' | 'trades' | 'agents' | 'performance' | 'notifications' | 'wallet' | 'settings'

interface DashboardPageProps {
  token: string
  socket: any
  onLogout: () => void
}

export default function DashboardPage({ token, socket, onLogout }: DashboardPageProps) {
  const [activeTab, setActiveTab] = useState<TabType>('portfolio')
  const [portfolios, setPortfolios] = useState<any[]>([])
  const [signals, setSignals] = useState<any[]>([])
  const [trades, setTrades] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const API_URL = 'https://strategy-agents-backend-production.up.railway.app/api'
  const headers = { Authorization: `Bearer ${token}` }

  // Fetch data on mount
  useEffect(() => {
    loadData()
  }, [token])

  // Subscribe to WebSocket events
  useEffect(() => {
    if (!socket) return

    socket.on('signal:generated', (data: any) => {
      console.log('New signal:', data)
      setSignals((prev) => [data, ...prev])
    })

    socket.on('trade:created', (data: any) => {
      console.log('Trade created:', data)
      setTrades((prev) => [data, ...prev])
    })

    socket.on('trade:closed', (data: any) => {
      console.log('Trade closed:', data)
      setTrades((prev) =>
        prev.map((t) => (t.id === data.id ? data : t))
      )
    })

    socket.on('portfolio:updated', (data: any) => {
      console.log('Portfolio updated:', data)
      setPortfolios((prev) =>
        prev.map((p) => (p.id === data.id ? data : p))
      )
    })

    return () => {
      socket.off('signal:generated')
      socket.off('trade:created')
      socket.off('trade:closed')
      socket.off('portfolio:updated')
    }
  }, [socket])

  const loadData = async () => {
    setLoading(true)
    setError(null)

    try {
      const [portfoliosRes, signalsRes, tradesRes] = await Promise.all([
        axios.get(`${API_URL}/portfolios`, { headers }),
        axios.get(`${API_URL}/portfolios/signals`, { headers }),
        axios.get(`${API_URL}/portfolios/trades`, { headers }),
      ])

      setPortfolios(portfoliosRes.data.data || [])
      setSignals(signalsRes.data.data || [])
      setTrades(tradesRes.data.data || [])
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to load data')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="loading">Loading dashboard...</div>
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>📊 Strategy Agents Dashboard</h1>
          <p>{portfolios.length} Portfolio{portfolios.length !== 1 ? 's' : ''}</p>
        </div>
        <div className="header-actions">
          <button onClick={loadData} className="refresh-btn">
            🔄 Refresh
          </button>
          <button onClick={onLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </header>

      <InstallPrompt />

      <div className="dashboard-container">
        {error && <div className="error">{error}</div>}

        <nav className="dashboard-nav">
          <button
            className={activeTab === 'portfolio' ? 'active' : ''}
            onClick={() => setActiveTab('portfolio')}
          >
            🎯 Portfolios ({portfolios.length})
          </button>
          <button
            className={activeTab === 'signals' ? 'active' : ''}
            onClick={() => setActiveTab('signals')}
          >
            📡 Signals ({signals.length})
          </button>
          <button
            className={activeTab === 'trades' ? 'active' : ''}
            onClick={() => setActiveTab('trades')}
          >
            💰 Trades ({trades.length})
          </button>
          <button
            className={activeTab === 'agents' ? 'active' : ''}
            onClick={() => setActiveTab('agents')}
          >
            🤖 Agents
          </button>
          <button
            className={activeTab === 'performance' ? 'active' : ''}
            onClick={() => setActiveTab('performance')}
          >
            📊 Performance
          </button>
          <button
            className={activeTab === 'notifications' ? 'active' : ''}
            onClick={() => setActiveTab('notifications')}
          >
            🔔 Notifications
          </button>
          <button
            className={activeTab === 'wallet' ? 'active' : ''}
            onClick={() => setActiveTab('wallet')}
          >
            👛 Wallet
          </button>
          <button
            className={activeTab === 'settings' ? 'active' : ''}
            onClick={() => setActiveTab('settings')}
          >
            ⚙️ Settings
          </button>
        </nav>

        <div className="dashboard-content">
          {activeTab === 'portfolio' && (
            <PortfolioTab portfolios={portfolios} token={token} onRefresh={loadData} />
          )}
          {activeTab === 'signals' && (
            <SignalTab signals={signals} token={token} onRefresh={loadData} />
          )}
          {activeTab === 'trades' && (
            <TradeTab trades={trades} token={token} onRefresh={loadData} />
          )}
          {activeTab === 'agents' && (
            <AgentTab token={token} />
          )}
          {activeTab === 'performance' && (
            <PerformanceTab />
          )}
          {activeTab === 'notifications' && (
            <NotificationTab token={token} />
          )}
          {activeTab === 'wallet' && (
            <WalletTab token={token} />
          )}
          {activeTab === 'settings' && (
            <SettingsTab token={token} />
          )}
        </div>
      </div>
    </div>
  )
}
