#!/usr/bin/env node

/**
 * Strategy Agents - Simple Dev Server
 * Runs React app with mock API endpoints
 */

const express = require('express');
const { spawn } = require('child_process');
const path = require('path');

const app = express();
const PORT = 3001;

// Test credentials
const TEST_CREDENTIALS = {
  email: 'ikaro@test.com',
  username: 'ikaro',
  password: 'TestPass123'
};

const MOCK_TOKEN = 'mock-jwt-token-12345';

// Mock data
const mockData = {
  portfolios: [{ id: '1', name: 'Main Portfolio', description: 'Test', signals_sent_daily: 12, win_rate: 64.4, daily_pnl: 245.50, enabled_agents_count: 5 }],
  signals: [{ id: '1', agent_type: 'momentum-scalp', signal_type: 'buy', confidence: 0.85, token_symbol: 'SOL', target_price: 158.50, stop_loss: 142.00, status: 'pending', description: 'Strong momentum on SOL' }],
  trades: [{ id: '1', token_symbol: 'SOL', signal_type: 'buy', entry_price: 150.25, exit_price: 158.50, quantity: 1, pnl: 8.25, pnl_percent: 5.49, status: 'closed', created_at: new Date().toISOString() }]
};

// Middleware
app.use(express.json());

// API Routes
app.post('/api/auth/register', (req, res) => {
  const { email, password } = req.body;
  if (email !== TEST_CREDENTIALS.email || password !== TEST_CREDENTIALS.password) {
    return res.status(400).json({ success: false, message: 'Use ikaro@test.com / TestPass123' });
  }
  res.json({ success: true, data: { token: MOCK_TOKEN, user: { id: 'user-123', email, username: TEST_CREDENTIALS.username } } });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (email !== TEST_CREDENTIALS.email || password !== TEST_CREDENTIALS.password) {
    return res.status(401).json({ success: false, message: 'Use ikaro@test.com / TestPass123' });
  }
  res.json({ success: true, data: { token: MOCK_TOKEN, user: { id: 'user-123', email, username: TEST_CREDENTIALS.username } } });
});

app.get('/api/auth/me', (req, res) => res.json({ success: true, data: { id: 'user-123', email: TEST_CREDENTIALS.email, username: TEST_CREDENTIALS.username } }));
app.post('/api/auth/logout', (req, res) => res.json({ success: true }));
app.get('/api/portfolios', (req, res) => res.json({ success: true, data: mockData.portfolios }));
app.post('/api/portfolios', (req, res) => {
  const p = { id: Date.now().toString(), ...req.body, signals_sent_daily: 0, win_rate: 0, daily_pnl: 0, enabled_agents_count: 0 };
  mockData.portfolios.push(p);
  res.json({ success: true, data: p });
});
app.delete('/api/portfolios/:id', (req, res) => {
  mockData.portfolios = mockData.portfolios.filter(p => p.id !== req.params.id);
  res.json({ success: true });
});
app.get('/api/portfolios/signals', (req, res) => res.json({ success: true, data: mockData.signals }));
app.get('/api/portfolios/trades', (req, res) => res.json({ success: true, data: mockData.trades }));
app.put('/api/portfolios/:id/signals/:signalId/approve', (req, res) => {
  const s = mockData.signals.find(x => x.id === req.params.signalId);
  if (s) s.status = 'approved';
  res.json({ success: true });
});
app.put('/api/portfolios/:id/signals/:signalId/reject', (req, res) => {
  const s = mockData.signals.find(x => x.id === req.params.signalId);
  if (s) s.status = 'rejected';
  res.json({ success: true });
});

// Start Vite dev server
console.log('\n═══════════════════════════════════════════════════');
console.log('  🚀 Strategy Agents - Testing Platform');
console.log('═══════════════════════════════════════════════════\n');

const vite = spawn('npm', ['run', 'dev'], {
  cwd: __dirname,
  stdio: 'inherit'
});

// Start API server
app.listen(3000, () => {
  console.log('\n✅ Mock API running on port 3000\n');
});

vite.on('close', () => process.exit(0));
