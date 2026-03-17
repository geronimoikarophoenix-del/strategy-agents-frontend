import { useState } from 'react'
import './NotificationTab.css'

interface Notification {
  id: string
  type: 'signal' | 'trade' | 'alert'
  title: string
  message: string
  timestamp: Date
  read: boolean
  action?: string
}

const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    type: 'signal',
    title: 'New Signal: Momentum Scalp',
    message: 'Strong buy signal detected for SOL',
    timestamp: new Date(Date.now() - 5 * 60000),
    read: false,
    action: 'View Signal'
  },
  {
    id: '2',
    type: 'trade',
    title: 'Trade Closed: +$127.50',
    message: 'Profitable trade executed. Win rate: 64.4%',
    timestamp: new Date(Date.now() - 15 * 60000),
    read: false,
    action: 'View Trade'
  },
  {
    id: '3',
    type: 'alert',
    title: 'Portfolio Alert',
    message: 'Daily P&L limit approaching ($85/$100)',
    timestamp: new Date(Date.now() - 30 * 60000),
    read: true,
    action: 'View Details'
  },
  {
    id: '4',
    type: 'signal',
    title: 'Signal Rejected: New Launch',
    message: 'New Launch agent sent signal but was manually rejected',
    timestamp: new Date(Date.now() - 1 * 3600000),
    read: true,
    action: 'View Signal'
  },
  {
    id: '5',
    type: 'trade',
    title: 'Trade Closed: -$45.30',
    message: 'Loss trade executed. Stop loss hit at 20%.',
    timestamp: new Date(Date.now() - 3 * 3600000),
    read: true,
    action: 'View Trade'
  },
]

interface NotificationTabProps {
  token: string
}

export default function NotificationTab({ token }: NotificationTabProps) {
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS)
  const [filter, setFilter] = useState<'all' | 'unread'>('all')

  const filteredNotifications = filter === 'unread'
    ? notifications.filter(n => !n.read)
    : notifications

  const unreadCount = notifications.filter(n => !n.read).length

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n =>
      n.id === id ? { ...n, read: true } : n
    ))
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })))
  }

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id))
  }

  const getIcon = (type: string) => {
    switch (type) {
      case 'signal': return '📡'
      case 'trade': return '💰'
      case 'alert': return '⚠️'
      default: return '📢'
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'signal': return '#8b5cf6'
      case 'trade': return '#10b981'
      case 'alert': return '#f59e0b'
      default: return '#9ca3af'
    }
  }

  const formatTime = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(minutes / 60)
    const days = Math.floor(hours / 24)

    if (minutes < 1) return 'Just now'
    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    return `${days}d ago`
  }

  return (
    <div className="notification-tab">
      <div className="notification-header">
        <h2>🔔 Notifications {unreadCount > 0 && <span className="badge">{unreadCount}</span>}</h2>
        <div className="header-actions">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All ({notifications.length})
          </button>
          <button
            className={`filter-btn ${filter === 'unread' ? 'active' : ''}`}
            onClick={() => setFilter('unread')}
          >
            Unread ({unreadCount})
          </button>
          {unreadCount > 0 && (
            <button className="mark-read-btn" onClick={markAllAsRead}>
              ✓ Mark all read
            </button>
          )}
        </div>
      </div>

      {filteredNotifications.length === 0 ? (
        <div className="empty-state">
          <p>✨ No notifications {filter === 'unread' ? 'yet' : 'found'}</p>
        </div>
      ) : (
        <div className="notifications-list">
          {filteredNotifications.map(notif => (
            <div
              key={notif.id}
              className={`notification-item ${notif.read ? 'read' : 'unread'}`}
            >
              <div className="notification-icon" style={{ color: getTypeColor(notif.type) }}>
                {getIcon(notif.type)}
              </div>

              <div className="notification-content">
                <div className="notification-header-row">
                  <h4>{notif.title}</h4>
                  <span className="timestamp">{formatTime(notif.timestamp)}</span>
                </div>
                <p className="message">{notif.message}</p>
                {notif.action && (
                  <button className="action-btn">
                    {notif.action} →
                  </button>
                )}
              </div>

              <div className="notification-actions">
                {!notif.read && (
                  <button
                    className="mark-btn"
                    title="Mark as read"
                    onClick={() => markAsRead(notif.id)}
                  >
                    •
                  </button>
                )}
                <button
                  className="delete-btn"
                  title="Delete"
                  onClick={() => deleteNotification(notif.id)}
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
