import { useState } from 'react'
import './SettingsTab.css'

interface SettingsTabProps {
  token: string
}

export default function SettingsTab({ token }: SettingsTabProps) {
  const [settings, setSettings] = useState({
    email: 'ikaro@example.com',
    notifications: {
      telegram: true,
      email: true,
      dashboard: true,
      quietHours: false,
      minConfidence: 0.65,
    },
    trading: {
      perTradeLimit: 50,
      dailyLimit: 100,
      stopLoss: 20,
      autoExecute: true,
    },
    theme: 'dark',
  })

  const [saved, setSaved] = useState(false)

  const handleNotificationChange = (key: string, value: any) => {
    setSettings({
      ...settings,
      notifications: {
        ...settings.notifications,
        [key]: value,
      },
    })
  }

  const handleTradingChange = (key: string, value: any) => {
    setSettings({
      ...settings,
      trading: {
        ...settings.trading,
        [key]: value,
      },
    })
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="settings-tab">
      <div className="settings-header">
        <h2>⚙️ Settings</h2>
        {saved && <div className="success-message">✓ Settings saved!</div>}
      </div>

      <div className="settings-container">
        {/* Account Settings */}
        <div className="settings-section">
          <h3>👤 Account</h3>
          <div className="settings-group">
            <label>Email Address</label>
            <div className="email-display">
              <span>{settings.email}</span>
              <button className="change-btn">Change</button>
            </div>
          </div>
          <div className="settings-group">
            <label>Password</label>
            <button className="change-btn">Change Password</button>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="settings-section">
          <h3>🔔 Notifications</h3>

          <div className="settings-group">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={settings.notifications.telegram}
                onChange={(e) => handleNotificationChange('telegram', e.target.checked)}
              />
              <span className="toggle-text">
                📱 Telegram Alerts
                <small>Real-time trading signals to your Telegram</small>
              </span>
            </label>
          </div>

          <div className="settings-group">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={settings.notifications.email}
                onChange={(e) => handleNotificationChange('email', e.target.checked)}
              />
              <span className="toggle-text">
                📧 Email Notifications
                <small>Summary emails about your trades</small>
              </span>
            </label>
          </div>

          <div className="settings-group">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={settings.notifications.dashboard}
                onChange={(e) => handleNotificationChange('dashboard', e.target.checked)}
              />
              <span className="toggle-text">
                📬 Dashboard Notifications
                <small>Show alerts in the notification tab</small>
              </span>
            </label>
          </div>

          <div className="settings-group">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={settings.notifications.quietHours}
                onChange={(e) => handleNotificationChange('quietHours', e.target.checked)}
              />
              <span className="toggle-text">
                🔇 Quiet Hours
                <small>Disable notifications 10 PM - 8 AM</small>
              </span>
            </label>
          </div>

          <div className="settings-group">
            <label>Minimum Signal Confidence</label>
            <div className="slider-container">
              <input
                type="range"
                min="0"
                max="100"
                value={settings.notifications.minConfidence * 100}
                onChange={(e) => handleNotificationChange('minConfidence', parseInt(e.target.value) / 100)}
                className="slider"
              />
              <span className="slider-value">{(settings.notifications.minConfidence * 100).toFixed(0)}%</span>
            </div>
            <small>Only receive signals with confidence above {(settings.notifications.minConfidence * 100).toFixed(0)}%</small>
          </div>
        </div>

        {/* Trading Settings */}
        <div className="settings-section">
          <h3>💰 Trading Limits</h3>

          <div className="settings-group">
            <label>Per-Trade Limit (USD)</label>
            <input
              type="number"
              value={settings.trading.perTradeLimit}
              onChange={(e) => handleTradingChange('perTradeLimit', parseInt(e.target.value))}
              min="10"
              max="500"
            />
            <small>Maximum amount per trade execution</small>
          </div>

          <div className="settings-group">
            <label>Daily Trading Limit (USD)</label>
            <input
              type="number"
              value={settings.trading.dailyLimit}
              onChange={(e) => handleTradingChange('dailyLimit', parseInt(e.target.value))}
              min="50"
              max="5000"
            />
            <small>Maximum total trading per day</small>
          </div>

          <div className="settings-group">
            <label>Stop Loss (%)</label>
            <input
              type="number"
              value={settings.trading.stopLoss}
              onChange={(e) => handleTradingChange('stopLoss', parseInt(e.target.value))}
              min="5"
              max="50"
            />
            <small>Auto-exit losing trades at this percentage</small>
          </div>

          <div className="settings-group">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={settings.trading.autoExecute}
                onChange={(e) => handleTradingChange('autoExecute', e.target.checked)}
              />
              <span className="toggle-text">
                ⚙️ Auto-Execute Trades
                <small>Automatically execute signals (uncheck for SCOUT mode)</small>
              </span>
            </label>
          </div>
        </div>

        {/* Appearance */}
        <div className="settings-section">
          <h3>🎨 Appearance</h3>
          <div className="settings-group">
            <label>Theme</label>
            <select value={settings.theme} disabled className="disabled-select">
              <option>Dark (currently enabled)</option>
            </select>
            <small>Light theme coming soon</small>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="settings-section danger-zone">
          <h3>⚠️ Danger Zone</h3>
          <button className="danger-btn">🗑️ Clear All Data</button>
          <button className="danger-btn delete-btn">❌ Delete Account</button>
        </div>
      </div>

      <div className="settings-footer">
        <button className="save-btn" onClick={handleSave}>
          💾 Save Settings
        </button>
      </div>
    </div>
  )
}
