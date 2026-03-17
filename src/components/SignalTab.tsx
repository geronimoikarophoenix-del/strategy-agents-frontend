import { useState, useEffect } from 'react'
import axios from 'axios'
import { analyzeSignal } from '../services/ai'
import './SignalTab.css'

interface SignalTabProps {
  signals: any[]
  token: string
  onRefresh: () => void
}

interface SignalWithAnalysis {
  signal: any
  analysis: string
  analyzing: boolean
}

export default function SignalTab({ signals, token, onRefresh }: SignalTabProps) {
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [signalsWithAnalysis, setSignalsWithAnalysis] = useState<Map<string, SignalWithAnalysis>>(new Map())

  const API_URL = 'https://strategy-agents-backend-production.up.railway.app/api'
  const headers = { Authorization: `Bearer ${token}` }

  // Load AI analysis for signals
  useEffect(() => {
    signals.forEach(signal => {
      if (!signalsWithAnalysis.has(signal.id)) {
        const newMap = new Map(signalsWithAnalysis)
        newMap.set(signal.id, { signal, analysis: '', analyzing: true })
        setSignalsWithAnalysis(newMap)
        
        // Call AI analysis
        analyzeSignal(signal.signal_type, signal.token_symbol, signal.confidence * 100, signal.description)
          .then(result => {
            const updated = new Map(signalsWithAnalysis)
            updated.set(signal.id, { signal, analysis: result.analysis, analyzing: false })
            setSignalsWithAnalysis(updated)
          })
      }
    })
  }, [signals])

  const filteredSignals = signals.filter((signal) => {
    if (filter === 'all') return true
    return signal.status === filter
  })

  const handleApprove = async (signalId: string) => {
    setLoading(true)
    try {
      await axios.put(
        `${API_URL}/portfolios/signals/${signalId}/approve`,
        {},
        { headers }
      )
      onRefresh()
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to approve signal')
    } finally {
      setLoading(false)
    }
  }

  const handleReject = async (signalId: string) => {
    setLoading(true)
    try {
      await axios.put(
        `${API_URL}/portfolios/signals/${signalId}/reject`,
        {},
        { headers }
      )
      onRefresh()
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to reject signal')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="signal-container">
      <div className="signal-header">
        <h2>📡 Trading Signals</h2>
        <div className="filter-buttons">
          {(['all', 'pending', 'approved', 'rejected'] as const).map(f => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)} ({signals.filter(s => f === 'all' || s.status === f).length})
            </button>
          ))}
        </div>
      </div>

      {error && <div className="error">{error}</div>}

      {filteredSignals.length === 0 ? (
        <div className="empty">No signals found</div>
      ) : (
        <div className="signals-grid">
          {filteredSignals.map(signal => {
            const analysis = signalsWithAnalysis.get(signal.id)
            return (
              <div key={signal.id} className="signal-card">
                <div className="signal-header-card">
                  <div>
                    <h3>{signal.token_symbol}</h3>
                    <p className="signal-type">{signal.signal_type}</p>
                  </div>
                  <span className={`badge ${signal.signal_type}`}>
                    {signal.signal_type === 'buy' ? '📈 BUY' : '📉 SELL'}
                  </span>
                </div>

                <div className="signal-stats">
                  <div className="stat">
                    <span>Confidence</span>
                    <div className="confidence-bar">
                      <div className="confidence-fill" style={{ width: `${signal.confidence * 100}%` }}></div>
                    </div>
                    <span className="value">{(signal.confidence * 100).toFixed(0)}%</span>
                  </div>
                  <div className="stat">
                    <span>Target Price</span>
                    <span className="value">${signal.target_price}</span>
                  </div>
                  <div className="stat">
                    <span>Stop Loss</span>
                    <span className="value loss">${signal.stop_loss}</span>
                  </div>
                </div>

                <div className="signal-description">{signal.description}</div>

                <div className="ai-analysis">
                  <span className="ai-label">🤖 AI Analysis</span>
                  {analysis?.analyzing ? (
                    <p className="analyzing">⏳ Analyzing signal...</p>
                  ) : (
                    <p>{analysis?.analysis || 'Analysis unavailable'}</p>
                  )}
                </div>

                <div className="signal-status">
                  <span className={`status-badge ${signal.status}`}>{signal.status.toUpperCase()}</span>
                </div>

                {signal.status === 'pending' && (
                  <div className="signal-actions">
                    <button
                      className="btn-approve"
                      onClick={() => handleApprove(signal.id)}
                      disabled={loading}
                    >
                      ✅ Approve
                    </button>
                    <button
                      className="btn-reject"
                      onClick={() => handleReject(signal.id)}
                      disabled={loading}
                    >
                      ❌ Reject
                    </button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
