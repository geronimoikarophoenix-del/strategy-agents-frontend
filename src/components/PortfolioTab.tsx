import { useState } from 'react'
import axios from 'axios'
import './PortfolioTab.css'

interface PortfolioTabProps {
  portfolios: any[]
  token: string
  onRefresh: () => void
}

export default function PortfolioTab({ portfolios, token, onRefresh }: PortfolioTabProps) {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [portfolioName, setPortfolioName] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const API_URL = 'https://strategy-agents-backend-production.up.railway.app/api'
  const headers = { Authorization: `Bearer ${token}` }

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      await axios.post(
        `${API_URL}/portfolios`,
        { name: portfolioName, description },
        { headers }
      )
      setPortfolioName('')
      setDescription('')
      setShowCreateForm(false)
      onRefresh()
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create portfolio')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (portfolioId: string) => {
    if (!confirm('Are you sure you want to delete this portfolio?')) return

    try {
      await axios.delete(`${API_URL}/portfolios/${portfolioId}`, { headers })
      onRefresh()
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to delete portfolio')
    }
  }

  return (
    <div className="portfolio-tab">
      {error && <div className="error">{error}</div>}

      <div className="portfolio-header">
        <h2>📂 Portfolios</h2>
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="create-btn"
        >
          {showCreateForm ? '✕ Cancel' : '+ New Portfolio'}
        </button>
      </div>

      {showCreateForm && (
        <form onSubmit={handleCreate} className="create-form">
          <div className="form-group">
            <label>Portfolio Name</label>
            <input
              type="text"
              value={portfolioName}
              onChange={(e) => setPortfolioName(e.target.value)}
              placeholder="My Trading Strategy"
              required
            />
          </div>
          <div className="form-group">
            <label>Description (optional)</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your trading strategy..."
              rows={3}
            />
          </div>
          <button type="submit" disabled={loading}>
            {loading ? 'Creating...' : 'Create Portfolio'}
          </button>
        </form>
      )}

      {portfolios.length === 0 ? (
        <div className="empty-state">
          <p>📭 No portfolios yet. Create one to get started!</p>
        </div>
      ) : (
        <div className="portfolio-grid">
          {portfolios.map((portfolio) => (
            <div key={portfolio.id} className="portfolio-card">
              <div className="card-header">
                <h3>{portfolio.name}</h3>
                <button
                  onClick={() => handleDelete(portfolio.id)}
                  className="delete-btn"
                  title="Delete portfolio"
                >
                  🗑️
                </button>
              </div>
              {portfolio.description && (
                <p className="description">{portfolio.description}</p>
              )}
              <div className="stats">
                <div className="stat">
                  <span className="label">Signals Sent</span>
                  <span className="value">{portfolio.signals_sent_daily || 0}</span>
                </div>
                <div className="stat">
                  <span className="label">Win Rate</span>
                  <span className={`value ${portfolio.win_rate >= 50 ? 'positive' : 'negative'}`}>
                    {(portfolio.win_rate || 0).toFixed(1)}%
                  </span>
                </div>
                <div className="stat">
                  <span className="label">P&L (Today)</span>
                  <span className={`value ${portfolio.daily_pnl >= 0 ? 'positive' : 'negative'}`}>
                    ${(portfolio.daily_pnl || 0).toFixed(2)}
                  </span>
                </div>
              </div>
              <div className="agents">
                <strong>Active Agents:</strong> {portfolio.enabled_agents_count || 0}/8
              </div>
              <div className="actions">
                <button className="view-btn">View Details →</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
