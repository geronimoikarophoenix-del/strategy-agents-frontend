# Strategy Agents Frontend

React 18 + TypeScript frontend for the Strategy Agents crypto trading signals platform.

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server (opens on http://localhost:3001)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── main.tsx              # Entry point
├── App.tsx               # Main app component
├── App.css               # Global styles
├── index.css             # Base styles
├── pages/
│   ├── AuthPage.tsx      # Login/Register
│   ├── AuthPage.css
│   ├── DashboardPage.tsx # Main dashboard
│   └── DashboardPage.css
└── components/
    ├── PortfolioTab.tsx  # Portfolio management
    ├── PortfolioTab.css
    ├── SignalTab.tsx     # Signal approval
    ├── SignalTab.css
    ├── TradeTab.tsx      # Trade tracking
    └── TradeTab.css
```

## Features

### 📱 Auth Page
- User registration with validation
- User login
- Password strength requirements
- Tab-based switching between login/register

### 📊 Dashboard
- Real-time WebSocket connection to backend
- Tab-based navigation (Portfolios, Signals, Trades)
- Auto-refresh of data when WebSocket events arrive

### 🎯 Portfolio Tab
- Create new portfolios
- View portfolio stats (signals sent, win rate, P&L)
- Delete portfolios
- Grid layout responsive design

### 📡 Signal Tab
- View all signals with filtering (pending, approved, rejected)
- Signal details (token, target, stop loss, confidence)
- Approve/reject pending signals (SCOUT mode)
- Color-coded agent types
- Confidence level indicators

### 💰 Trade Tab
- View all trades in a responsive table
- Trade stats (total, open, closed, win rate, P&L)
- P&L calculation per trade
- Status badges (open, closed, abandoned)
- Date tracking

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Socket.io** - Real-time WebSocket
- **Axios** - HTTP client
- **Vite** - Build tool
- **CSS3** - Styling (no framework, pure CSS)

## Configuration

### API Endpoint
Default: `http://localhost:3000/api`

Change in `App.tsx` and component files:
```tsx
const API_URL = 'http://localhost:3000/api'
```

### WebSocket Connection
Default: `http://localhost:3000`

Change in `App.tsx`:
```tsx
const newSocket = io('http://localhost:3000', {
  auth: { token },
  // ...
})
```

### Dev Server Port
Default: `3001`

Change in `vite.config.ts`:
```ts
server: {
  port: 3001,
}
```

## WebSocket Events

Listens for real-time updates:
- `signal:generated` - New signal from agents
- `trade:created` - Trade opened
- `trade:closed` - Trade closed with P&L
- `trade:abandoned` - Trade given up
- `portfolio:updated` - Portfolio metrics changed

Auto-updates UI when events arrive.

## Authentication

JWT token stored in localStorage:
```javascript
localStorage.getItem('authToken')
localStorage.setItem('authToken', token)
localStorage.removeItem('authToken')
```

Sent in all API requests:
```javascript
headers: { Authorization: `Bearer ${token}` }
```

## Styling

Pure CSS with CSS variables:
```css
--primary: #8b5cf6        (Purple)
--secondary: #ec4899      (Pink)
--success: #10b981        (Green)
--danger: #ef4444         (Red)
--dark: #1f2937           (Dark)
--light: #f3f4f6          (Light)
```

Dark theme optimized for crypto traders.

## Responsive Design

- **Desktop**: Full layout with all features
- **Tablet**: Stacked sections, responsive grid
- **Mobile**: Single column, optimized tables

## Future Enhancements

- [ ] Phantom wallet integration (user-custodied wallets)
- [ ] Transaction signing UI
- [ ] Advanced charts (TradingView)
- [ ] Performance analytics dashboard
- [ ] Agent configuration UI
- [ ] Backtesting results viewer
- [ ] Mobile app (React Native)

## Development Tips

1. **Hot reload**: Vite provides instant HMR
2. **DevTools**: React DevTools compatible
3. **TypeScript**: Full type checking, no `any` types
4. **CSS**: Mobile-first responsive design
5. **Performance**: Optimized re-renders with hooks

## Deployment

### Vercel (Recommended)
```bash
npm run build
vercel
```

### Self-hosted
```bash
npm run build
# Serve dist/ folder as static files
```

## Environment Variables

Create `.env` file:
```
VITE_API_URL=http://localhost:3000/api
VITE_WS_URL=http://localhost:3000
```

Use in code:
```tsx
const API_URL = import.meta.env.VITE_API_URL
```

## Support

Backend API docs: `/data/.openclaw/workspace/products/backend/README.md`
WebSocket events: `/data/.openclaw/workspace/products/backend/WEBSOCKET_GUIDE.md`

---

**Status**: ✅ Ready for integration with backend
**Backend Endpoints**: 41 (all documented)
**WebSocket Events**: 7 (all implemented)
