import { useState } from 'react'
import './AgentTab.css'

interface Agent {
  id: string
  name: string
  type: string
  enabled: boolean
  mode: 'auto' | 'scout'
  signal_count: number
  win_rate: number
  avg_pnl_percent: number
  description: string
}

const AGENTS: Agent[] = [
  {
    id: 'momentum-scalp',
    name: 'Momentum Scalp',
    type: 'token',
    enabled: true,
    mode: 'auto',
    signal_count: 45,
    win_rate: 62.5,
    avg_pnl_percent: 3.2,
    description: 'High-risk, short-term trades on volume spikes'
  },
  {
    id: 'mean-reversion',
    name: 'Mean Reversion',
    type: 'token',
    enabled: true,
    mode: 'auto',
    signal_count: 28,
    win_rate: 58.0,
    avg_pnl_percent: 2.1,
    description: 'Medium-risk, defensive dip-buying strategy'
  },
  {
    id: 'volume-surge',
    name: 'Volume Surge',
    type: 'token',
    enabled: true,
    mode: 'auto',
    signal_count: 15,
    win_rate: 66.7,
    avg_pnl_percent: 4.5,
    description: 'Medium-high risk, opportunistic quick exits'
  },
  {
    id: 'ai-narrative',
    name: 'AI Narrative',
    type: 'token',
    enabled: true,
    mode: 'auto',
    signal_count: 12,
    win_rate: 55.0,
    avg_pnl_percent: 5.2,
    description: 'Medium risk, theme-driven growth tokens'
  },
  {
    id: 'new-launch',
    name: 'New Launch',
    type: 'token',
    enabled: false,
    mode: 'scout',
    signal_count: 8,
    win_rate: 50.0,
    avg_pnl_percent: 6.5,
    description: 'High risk, new token launch bounces'
  },
  {
    id: 'sports-scout',
    name: 'Sports Scout',
    type: 'prediction',
    enabled: true,
    mode: 'scout',
    signal_count: 5,
    win_rate: 72.0,
    avg_pnl_percent: 8.3,
    description: 'Prediction market signals for sports events'
  },
  {
    id: 'social-scout',
    name: 'Social Scout',
    type: 'prediction',
    enabled: false,
    mode: 'scout',
    signal_count: 3,
    win_rate: 60.0,
    avg_pnl_percent: 7.1,
    description: 'Celebrity/trending events signals'
  },
  {
    id: 'crypto-macro',
    name: 'Crypto Macro',
    type: 'prediction',
    enabled: true,
    mode: 'scout',
    signal_count: 2,
    win_rate: 75.0,
    avg_pnl_percent: 9.5,
    description: 'Bitcoin/altcoin macro prediction alerts'
  },
]

interface AgentTabProps {
  token: string
}

export default function AgentTab({ token }: AgentTabProps) {
  const [agents, setAgents] = useState<Agent[]>(AGENTS)
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null)

  const toggleAgent = (id: string) => {
    setAgents(agents.map(a => a.id === id ? { ...a, enabled: !a.enabled } : a))
  }

  const toggleMode = (id: string) => {
    setAgents(agents.map(a => a.id === id ? { ...a, mode: a.mode === 'auto' ? 'scout' : 'auto' } : a))
  }

  const tokenAgents = agents.filter(a => a.type === 'token')
  const predictionAgents = agents.filter(a => a.type === 'prediction')
  const enabledCount = agents.filter(a => a.enabled).length

  return (
    <div className="agent-tab">
      <div className="agent-header">
        <h2>🤖 Trading Agents ({enabledCount}/8 active)</h2>
      </div>

      <div className="agent-stats">
        <div className="stat-box">
          <span className="label">Total Agents</span>
          <span className="value">{agents.length}</span>
        </div>
        <div className="stat-box">
          <span className="label">Active Agents</span>
          <span className="value">{enabledCount}</span>
        </div>
        <div className="stat-box">
          <span className="label">Total Signals</span>
          <span className="value">{agents.reduce((sum, a) => sum + a.signal_count, 0)}</span>
        </div>
        <div className="stat-box">
          <span className="label">Avg Win Rate</span>
          <span className="value">{(agents.reduce((sum, a) => sum + a.win_rate, 0) / agents.length).toFixed(1)}%</span>
        </div>
      </div>

      <div className="agents-container">
        <div className="agent-section">
          <h3>📈 Token Trading Agents (Auto-Execute)</h3>
          <div className="agent-grid">
            {tokenAgents.map(agent => (
              <div
                key={agent.id}
                className={`agent-card ${agent.enabled ? 'active' : 'inactive'}`}
                onClick={() => setSelectedAgent(agent)}
              >
                <div className="agent-header-row">
                  <h4>{agent.name}</h4>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={agent.enabled}
                      onChange={() => toggleAgent(agent.id)}
                      onClick={(e) => e.stopPropagation()}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <p className="description">{agent.description}</p>

                <div className="agent-metrics">
                  <div className="metric">
                    <span className="label">Signals</span>
                    <span className="value">{agent.signal_count}</span>
                  </div>
                  <div className="metric">
                    <span className="label">Win Rate</span>
                    <span className={`value ${agent.win_rate >= 60 ? 'positive' : 'neutral'}`}>
                      {agent.win_rate.toFixed(1)}%
                    </span>
                  </div>
                  <div className="metric">
                    <span className="label">Avg P&L</span>
                    <span className="value positive">+{agent.avg_pnl_percent.toFixed(1)}%</span>
                  </div>
                </div>

                {agent.enabled && (
                  <div className="mode-selector">
                    <label>Mode:</label>
                    <button
                      className={`mode-btn ${agent.mode === 'auto' ? 'active' : ''}`}
                      onClick={(e) => { e.stopPropagation(); toggleMode(agent.id) }}
                    >
                      {agent.mode === 'auto' ? '⚙️ AUTO' : '👁️ SCOUT'}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="agent-section">
          <h3>🔮 Prediction Scouts (Approval Required)</h3>
          <div className="agent-grid">
            {predictionAgents.map(agent => (
              <div
                key={agent.id}
                className={`agent-card ${agent.enabled ? 'active' : 'inactive'}`}
                onClick={() => setSelectedAgent(agent)}
              >
                <div className="agent-header-row">
                  <h4>{agent.name}</h4>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={agent.enabled}
                      onChange={() => toggleAgent(agent.id)}
                      onClick={(e) => e.stopPropagation()}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <p className="description">{agent.description}</p>

                <div className="agent-metrics">
                  <div className="metric">
                    <span className="label">Signals</span>
                    <span className="value">{agent.signal_count}</span>
                  </div>
                  <div className="metric">
                    <span className="label">Win Rate</span>
                    <span className={`value ${agent.win_rate >= 60 ? 'positive' : 'neutral'}`}>
                      {agent.win_rate.toFixed(1)}%
                    </span>
                  </div>
                  <div className="metric">
                    <span className="label">Avg P&L</span>
                    <span className="value positive">+{agent.avg_pnl_percent.toFixed(1)}%</span>
                  </div>
                </div>

                {agent.enabled && (
                  <div className="mode-selector">
                    <span className="badge">SCOUT MODE (approval required)</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedAgent && (
        <div className="agent-detail-modal" onClick={() => setSelectedAgent(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedAgent(null)}>×</button>
            <h2>{selectedAgent.name}</h2>
            <p>{selectedAgent.description}</p>
            
            <div className="detail-stats">
              <div className="detail-stat">
                <span className="label">Agent Type</span>
                <span className="value">{selectedAgent.type === 'token' ? 'Token Trading' : 'Prediction'}</span>
              </div>
              <div className="detail-stat">
                <span className="label">Mode</span>
                <span className="value">{selectedAgent.mode === 'auto' ? 'Automatic Execution' : 'Scout (Approval Required)'}</span>
              </div>
              <div className="detail-stat">
                <span className="label">Status</span>
                <span className={`value ${selectedAgent.enabled ? 'positive' : 'disabled'}`}>
                  {selectedAgent.enabled ? 'ACTIVE' : 'INACTIVE'}
                </span>
              </div>
              <div className="detail-stat">
                <span className="label">Total Signals Sent</span>
                <span className="value">{selectedAgent.signal_count}</span>
              </div>
              <div className="detail-stat">
                <span className="label">Win Rate</span>
                <span className={`value ${selectedAgent.win_rate >= 60 ? 'positive' : 'neutral'}`}>
                  {selectedAgent.win_rate.toFixed(1)}%
                </span>
              </div>
              <div className="detail-stat">
                <span className="label">Average P&L %</span>
                <span className="value positive">+{selectedAgent.avg_pnl_percent.toFixed(1)}%</span>
              </div>
            </div>

            <div className="detail-actions">
              <button className="primary-btn" onClick={() => setSelectedAgent(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
