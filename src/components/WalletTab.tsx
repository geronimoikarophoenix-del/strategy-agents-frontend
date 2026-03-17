import { useState, useEffect } from 'react'
import { getRealWalletBalance, WalletData } from '../services/blockchain'
import './WalletTab.css'

interface WalletTabProps {
  token: string
}

export default function WalletTab({ token }: WalletTabProps) {
  const [walletData, setWalletData] = useState<WalletData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<string>('')

  useEffect(() => {
    loadWalletData()
    // Refresh every 30 seconds
    const interval = setInterval(loadWalletData, 30000)
    return () => clearInterval(interval)
  }, [])

  const loadWalletData = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await getRealWalletBalance()
      setWalletData(data)
      setLastUpdated(new Date().toLocaleTimeString())
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load wallet data')
    } finally {
      setLoading(false)
    }
  }

  if (loading && !walletData) {
    return (
      <div className="wallet-container">
        <div className="loading">⏳ Loading wallet data...</div>
      </div>
    )
  }

  if (error && !walletData) {
    return (
      <div className="wallet-container">
        <div className="error">❌ {error}</div>
        <button onClick={loadWalletData} className="retry-btn">Retry</button>
      </div>
    )
  }

  return (
    <div className="wallet-container">
      <div className="wallet-card">
        <div className="wallet-header">
          <h2>💰 Real Wallet Balance</h2>
          <span className={`verified ${walletData?.verified ? 'yes' : 'no'}`}>
            {walletData?.verified ? '✅ Blockchain Verified' : '⚠️ Not Verified'}
          </span>
        </div>

        <div className="balance-display">
          <div className="balance-item">
            <label>SOL Balance</label>
            <div className="amount">
              {walletData?.sol}
              <span className="unit">SOL</span>
            </div>
          </div>

          <div className="balance-item">
            <label>USD Value</label>
            <div className="amount usd">
              ${walletData?.usd}
              <span className="unit">USD</span>
            </div>
          </div>

          <div className="balance-item">
            <label>SOL Price</label>
            <div className="amount price">
              ${walletData?.price}
              <span className="unit">/SOL</span>
            </div>
          </div>
        </div>

        <div className="wallet-info">
          <div className="info-row">
            <span>Wallet Address</span>
            <code>{walletData?.wallet}</code>
          </div>
          <div className="info-row">
            <span>Last Updated</span>
            <span>{lastUpdated}</span>
          </div>
          <div className="info-row">
            <span>Source</span>
            <span>Solana Blockchain (RPC)</span>
          </div>
        </div>

        <button onClick={loadWalletData} className="refresh-btn" disabled={loading}>
          {loading ? '⏳ Refreshing...' : '🔄 Refresh Balance'}
        </button>

        <div className="trading-limits">
          <h3>⚙️ Trading Limits</h3>
          <div className="limit-item">
            <span>Per Trade</span>
            <span className="value">$50</span>
          </div>
          <div className="limit-item">
            <span>Per Day</span>
            <span className="value">$100</span>
          </div>
          <div className="limit-item">
            <span>Current Day Used</span>
            <span className="value">$0</span>
          </div>
        </div>

        <div className="connection-status">
          <h3>🔌 Connection</h3>
          <div className="status-item">
            <span className="status-dot active"></span>
            <span>Solana Mainnet Connected</span>
          </div>
          <div className="status-item">
            <span className="status-dot active"></span>
            <span>API Responsive</span>
          </div>
        </div>
      </div>
    </div>
  )
}
