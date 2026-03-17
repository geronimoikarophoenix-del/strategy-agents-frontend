import './PerformanceTab.css'

export default function PerformanceTab() {
  const stats = {
    totalTrades: 118,
    winRate: 64.4,
    totalPnL: 2847.50,
    avgWinTrade: 45.23,
    avgLossTrade: -18.50,
    profitFactor: 2.43,
    sharpRatio: 1.87,
    maxDrawdown: 12.5,
    bestTrade: 127.50,
    worstTrade: -65.30,
  }

  const dailyData = [
    { date: 'Mon', pnl: 125.50, trades: 8 },
    { date: 'Tue', pnl: 95.20, trades: 6 },
    { date: 'Wed', pnl: -45.30, trades: 5 },
    { date: 'Thu', pnl: 210.75, trades: 11 },
    { date: 'Fri', pnl: 185.40, trades: 9 },
    { date: 'Sat', pnl: 320.50, trades: 7 },
    { date: 'Sun', pnl: 88.30, trades: 4 },
  ]

  const agentPerformance = [
    { name: 'Momentum Scalp', trades: 45, winRate: 62.5, pnl: 1245.30 },
    { name: 'Volume Surge', trades: 15, winRate: 66.7, pnl: 687.50 },
    { name: 'Mean Reversion', trades: 28, winRate: 58.0, pnl: 456.75 },
    { name: 'Crypto Macro', trades: 2, winRate: 75.0, pnl: 189.50 },
    { name: 'AI Narrative', trades: 12, winRate: 55.0, pnl: 145.20 },
    { name: 'New Launch', trades: 8, winRate: 50.0, pnl: 123.25 },
  ]

  return (
    <div className="performance-tab">
      <h2>📊 Performance Analytics</h2>

      <div className="metrics-grid">
        <div className="metric-card">
          <span className="label">Total Trades</span>
          <span className="value">{stats.totalTrades}</span>
        </div>
        <div className="metric-card">
          <span className="label">Win Rate</span>
          <span className={`value ${stats.winRate >= 55 ? 'positive' : 'negative'}`}>
            {stats.winRate.toFixed(1)}%
          </span>
        </div>
        <div className="metric-card highlight">
          <span className="label">Total P&L</span>
          <span className={`value ${stats.totalPnL >= 0 ? 'positive' : 'negative'}`}>
            ${stats.totalPnL.toFixed(2)}
          </span>
        </div>
        <div className="metric-card">
          <span className="label">Profit Factor</span>
          <span className={`value ${stats.profitFactor >= 1.5 ? 'positive' : 'negative'}`}>
            {stats.profitFactor.toFixed(2)}x
          </span>
        </div>
        <div className="metric-card">
          <span className="label">Sharpe Ratio</span>
          <span className={`value ${stats.sharpRatio >= 1.0 ? 'positive' : 'negative'}`}>
            {stats.sharpRatio.toFixed(2)}
          </span>
        </div>
        <div className="metric-card">
          <span className="label">Max Drawdown</span>
          <span className="value negative">-{stats.maxDrawdown.toFixed(1)}%</span>
        </div>
      </div>

      <div className="charts-section">
        <div className="chart-card">
          <h3>Daily P&L Trend</h3>
          <div className="simple-chart">
            {dailyData.map((day, idx) => {
              const max = Math.max(...dailyData.map(d => d.pnl))
              const min = Math.min(...dailyData.map(d => d.pnl))
              const range = max - min
              const height = ((day.pnl - min) / range) * 100
              return (
                <div key={idx} className="chart-bar-container" title={`${day.date}: ${day.pnl > 0 ? '+' : ''}$${day.pnl}`}>
                  <div
                    className={`chart-bar ${day.pnl >= 0 ? 'positive' : 'negative'}`}
                    style={{ height: `${Math.max(10, height)}%` }}
                  ></div>
                  <span className="chart-label">{day.date}</span>
                </div>
              )
            })}
          </div>
        </div>

        <div className="chart-card">
          <h3>Trade Distribution</h3>
          <div className="stats-list">
            <div className="stat-row">
              <span>Average Win Trade</span>
              <span className="positive">+${stats.avgWinTrade.toFixed(2)}</span>
            </div>
            <div className="stat-row">
              <span>Average Loss Trade</span>
              <span className="negative">${stats.avgLossTrade.toFixed(2)}</span>
            </div>
            <div className="stat-row">
              <span>Best Trade</span>
              <span className="positive">+${stats.bestTrade.toFixed(2)}</span>
            </div>
            <div className="stat-row">
              <span>Worst Trade</span>
              <span className="negative">${stats.worstTrade.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="agent-performance">
        <h3>Agent Performance Breakdown</h3>
        <table>
          <thead>
            <tr>
              <th>Agent</th>
              <th>Trades</th>
              <th>Win Rate</th>
              <th>P&L</th>
            </tr>
          </thead>
          <tbody>
            {agentPerformance.map((agent, idx) => (
              <tr key={idx}>
                <td className="agent-name">{agent.name}</td>
                <td>{agent.trades}</td>
                <td className={agent.winRate >= 55 ? 'positive' : 'negative'}>
                  {agent.winRate.toFixed(1)}%
                </td>
                <td className={agent.pnl >= 0 ? 'positive' : 'negative'}>
                  ${agent.pnl.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
