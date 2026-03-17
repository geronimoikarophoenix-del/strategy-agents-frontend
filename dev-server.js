#!/usr/bin/env node

/**
 * Strategy Agents - Dev Server with Mock API
 * Serves frontend + mock API on single port
 * Only allows Ikaro's test account
 */

const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3001;

// Test credentials (only these work)
const TEST_CREDENTIALS = {
  email: 'ikaro@test.com',
  username: 'ikaro',
  password: 'TestPass123'
};

// Mock JWT token
const MOCK_TOKEN = 'mock-jwt-token-12345';

// Mock data storage (in-memory)
const mockData = {
  portfolios: [
    {
      id: '1',
      name: 'Main Portfolio',
      description: 'Primary trading portfolio',
      signals_sent_daily: 12,
      win_rate: 64.4,
      daily_pnl: 245.50,
      enabled_agents_count: 5
    }
  ],
  signals: [
    {
      id: '1',
      agent_type: 'momentum-scalp',
      signal_type: 'buy',
      confidence: 0.85,
      token_symbol: 'SOL',
      target_price: 158.50,
      stop_loss: 142.00,
      status: 'pending',
      description: 'Strong momentum detected on SOL'
    }
  ],
  trades: [
    {
      id: '1',
      token_symbol: 'SOL',
      signal_type: 'buy',
      entry_price: 150.25,
      exit_price: 158.50,
      quantity: 1,
      pnl: 8.25,
      pnl_percent: 5.49,
      status: 'closed',
      created_at: new Date().toISOString()
    }
  ]
};

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'dist')));

// Mock API Routes
app.post('/api/auth/register', (req, res) => {
  const { email, password, username } = req.body;
  
  // Only allow test credentials
  if (email !== TEST_CREDENTIALS.email || password !== TEST_CREDENTIALS.password) {
    return res.status(400).json({
      success: false,
      message: 'Invalid credentials. Use:\n  Email: ikaro@test.com\n  Password: TestPass123'
    });
  }

  res.json({
    success: true,
    data: {
      token: MOCK_TOKEN,
      user: {
        id: 'user-123',
        email,
        username: username || TEST_CREDENTIALS.username
      }
    }
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  // Only allow test credentials
  if (email !== TEST_CREDENTIALS.email || password !== TEST_CREDENTIALS.password) {
    return res.status(401).json({
      success: false,
      message: 'Invalid credentials. Use:\n  Email: ikaro@test.com\n  Password: TestPass123'
    });
  }

  res.json({
    success: true,
    data: {
      token: MOCK_TOKEN,
      user: {
        id: 'user-123',
        email,
        username: TEST_CREDENTIALS.username
      }
    }
  });
});

app.get('/api/auth/me', (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (token !== MOCK_TOKEN) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }

  res.json({
    success: true,
    data: {
      id: 'user-123',
      email: TEST_CREDENTIALS.email,
      username: TEST_CREDENTIALS.username
    }
  });
});

app.post('/api/auth/logout', (req, res) => {
  res.json({ success: true });
});

app.get('/api/portfolios', (req, res) => {
  res.json({ success: true, data: mockData.portfolios });
});

app.post('/api/portfolios', (req, res) => {
  const { name, description } = req.body;
  const portfolio = {
    id: Date.now().toString(),
    name,
    description,
    signals_sent_daily: 0,
    win_rate: 0,
    daily_pnl: 0,
    enabled_agents_count: 0
  };
  mockData.portfolios.push(portfolio);
  res.json({ success: true, data: portfolio });
});

app.delete('/api/portfolios/:id', (req, res) => {
  mockData.portfolios = mockData.portfolios.filter(p => p.id !== req.params.id);
  res.json({ success: true });
});

app.get('/api/portfolios/signals', (req, res) => {
  res.json({ success: true, data: mockData.signals });
});

app.get('/api/portfolios/trades', (req, res) => {
  res.json({ success: true, data: mockData.trades });
});

app.put('/api/portfolios/:id/signals/:signalId/approve', (req, res) => {
  const signal = mockData.signals.find(s => s.id === req.params.signalId);
  if (signal) signal.status = 'approved';
  res.json({ success: true });
});

app.put('/api/portfolios/:id/signals/:signalId/reject', (req, res) => {
  const signal = mockData.signals.find(s => s.id === req.params.signalId);
  if (signal) signal.status = 'rejected';
  res.json({ success: true });
});

// Serve React app for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'), (err) => {
    if (err) {
      res.status(500).send('Error loading app. Make sure to run: npm run build');
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log('\n');
  console.log('═══════════════════════════════════════════════════');
  console.log('  🚀 Strategy Agents - Dev Server Started');
  console.log('═══════════════════════════════════════════════════');
  console.log('\n');
  console.log('📱 Frontend:     http://localhost:' + PORT);
  console.log('🔌 Mock API:     http://localhost:' + PORT + '/api');
  console.log('\n');
  console.log('📝 Test Credentials:');
  console.log('   Email:    ikaro@test.com');
  console.log('   Password: TestPass123');
  console.log('\n');
  console.log('✅ Open your browser:  http://localhost:' + PORT);
  console.log('\n');
  console.log('═══════════════════════════════════════════════════');
  console.log('\n');
});
