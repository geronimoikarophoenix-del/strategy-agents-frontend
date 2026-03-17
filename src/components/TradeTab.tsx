import './TradeTab.css'

interface TradeTabProps {
  trades: any[]
  token: string
  onRefresh: () => void
}

export default function TradeTab({ trades, token, onRefresh }: TradeTabProps) {
  const getTradePnL = (trade: any) => {
    if (!trade.exit_price || !trade.entry_price) return null
    return (trade.exit_price - trade.entry_price) * trade.quantity
  }

  const getTradePnLPercent = (trade: any) => {
    if (!trade.exit_price || !trade.entry_price) return null
    return ((trade.exit_price - trade.entry_price) / trade.entry_price) * 100
  }

  const getStatusColor = (status: string): string => {
    const colors: Record<string, string> = {
      open: '#f59e0b',
      closed: '#10b981',
      abandoned: '#ef4444',
    }
    return colors[status] || '#9ca3af'
  }

  const stats = {
    total: trades.length,
    open: trades.filter((t) => t.status === 'open').length,
    closed: trades.filter((t) => t.status === 'closed').length,
    winRate: trades.length > 0
      ? ((trades.filter((t) => t.pnl > 0).length / trades.length) * 100).toFixed(1)
      : 0,
    totalPnL: trades.reduce((sum, t) => sum + (t.pnl || 0), 0),
  }

  return (
    <div className="trade-tab">
      <div className="trade-header">
        <h2>💰 Trades</h2>
      </div>

      <div className="trade-stats">
        <div className="stat-card">
          <span className="stat-label">Total Trades</span>
          <span className="stat-value">{stats.total}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Open Trades</span>
          <span className="stat-value">{stats.open}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Closed Trades</span>
          <span className="stat-value">{stats.closed}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Win Rate</span>
          <span className="stat-value">{stats.winRate}%</span>
        </div>
        <div className="stat-card highlight">
          <span className="stat-label">Total P&L</span>
          <span className={`stat-value ${stats.totalPnL >= 0 ? 'positive' : 'negative'}`}>
            ${stats.totalPnL.toFixed(2)}
          </span>
        </div>
      </div>

      {trades.length === 0 ? (
        <div className="empty-state">
          <p>📭 No trades yet. Execute a signal to start trading!</p>
        </div>
      ) : (
        <div className="trades-table">
          <table>
            <thead>
              <tr>
                <th>Token</th>
                <th>Signal</th>
                <th>Entry Price</th>
                <th>Exit Price</th>
                <th>Qty</th>
                <th>P&L</th>
                <th>P&L %</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {trades.map((trade) => {
                const pnl = getTradePnL(trade)
                const pnlPercent = getTradePnLPercent(trade)
                return (
                  <tr key={trade.id} className={`trade-row ${trade.status}`}>
                    <td className="token">{trade.token_symbol || 'N/A'}</td>
                    <td className="signal">
                      <span className={trade.signal_type}>
                        {trade.signal_type === 'buy' ? '📈' : '📉'}
                      </span>
                    </td>
                    <td className="price">${(trade.entry_price || 0).toFixed(4)}</td>
                    <td className="price">
                      {trade.exit_price ? `$${trade.exit_price.toFixed(4)}` : '—'}
                    </td>
                    <td className="qty">{(trade.quantity || 0).toFixed(2)}</td>
                    <td className={`pnl ${pnl !== null && pnl >= 0 ? 'positive' : 'negative'}`}>
                      ${pnl !== null ? pnl.toFixed(2) : '—'}
                    </td>
                    <td className={`pnl-percent ${pnlPercent !== null && pnlPercent >= 0 ? 'positive' : 'negative'}`}>
                      {pnlPercent !== null ? `${pnlPercent.toFixed(2)}%` : '—'}
                    </td>
                    <td className="status">
                      <span
                        className="status-badge"
                        style={{ borderColor: getStatusColor(trade.status) }}
                      >
                        {trade.status}
                      </span>
                    </td>
                    <td className="date">
                      {new Date(trade.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
