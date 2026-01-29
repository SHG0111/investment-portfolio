export interface Stock {
  id: string;
  symbol: string;
  name: string;
  quantity: number;
  purchasePrice: number;
  currentPrice: number;
  purchaseDate: string;
  change: number;
  changePercent: number;
}

export interface PortfolioMetrics {
  totalValue: number;
  totalInvested: number;
  totalGain: number;
  totalGainPercent: number;
  bestPerformer: Stock | null;
  worstPerformer: Stock | null;
}

export interface StockQuote {
  symbol: string;
  price: number;
  timestamp: string;
  high: number;
  low: number;
  volume: number;
}

export interface TimeSeriesData {
  date: string;
  value: number;
  portfolioValue: number;
}

export interface AllocationData {
  name: string;
  value: number;
  percentage: number;
  color: string;
}
