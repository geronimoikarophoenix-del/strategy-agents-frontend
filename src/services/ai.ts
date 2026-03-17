import axios from 'axios'

const API_URL = typeof window !== 'undefined' && window.location.hostname === 'localhost'
  ? 'http://localhost:3000/api'
  : 'https://strategy-agents-backend-production.up.railway.app/api'

export interface SignalAnalysis {
  analysis: string
}

export interface TokenResearch {
  research: string
}

export interface TradeInsight {
  insight: string
}

export interface Recommendation {
  recommendation: string
}

export async function analyzeSignal(
  signalType: string,
  token: string,
  confidence: number,
  description: string
): Promise<SignalAnalysis> {
  try {
    const response = await axios.post(`${API_URL}/ai/analyze/signal`, {
      signal_type: signalType,
      token,
      confidence,
      description
    })
    return response.data.data
  } catch (error) {
    console.error('Error analyzing signal:', error)
    return { analysis: 'Analysis unavailable' }
  }
}

export async function researchToken(
  token: string,
  mcap: number,
  holders: number,
  volume: number
): Promise<TokenResearch> {
  try {
    const response = await axios.post(`${API_URL}/ai/research/token`, {
      token,
      mcap,
      holders,
      volume
    })
    return response.data.data
  } catch (error) {
    console.error('Error researching token:', error)
    return { research: 'Research unavailable' }
  }
}

export async function getTradeInsights(
  token: string,
  entryPrice: number,
  currentPrice: number,
  pnlPercent: number,
  status: string
): Promise<TradeInsight> {
  try {
    const response = await axios.post(`${API_URL}/ai/insights/trade`, {
      token,
      entry_price: entryPrice,
      current_price: currentPrice,
      pnl_percent: pnlPercent,
      status
    })
    return response.data.data
  } catch (error) {
    console.error('Error getting trade insights:', error)
    return { insight: 'Insights unavailable' }
  }
}

export async function getNextRecommendation(): Promise<Recommendation> {
  try {
    const response = await axios.get(`${API_URL}/ai/recommend/next`)
    return response.data.data
  } catch (error) {
    console.error('Error getting recommendation:', error)
    return { recommendation: 'Recommendation unavailable' }
  }
}
