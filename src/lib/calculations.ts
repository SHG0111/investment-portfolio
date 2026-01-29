import { Stock, PortfolioMetrics, AllocationData } from "@/types";

export function calculateHoldingValue(stock: Stock): number {
  return stock.quantity * stock.currentPrice;
}

export function calculateHoldingGain(stock: Stock): number {
  return (stock.currentPrice - stock.purchasePrice) * stock.quantity;
}

export function calculateHoldingGainPercent(stock: Stock): number {
  const invested = stock.quantity * stock.purchasePrice;
  return invested === 0
    ? 0
    : ((stock.currentPrice - stock.purchasePrice) / stock.purchasePrice) * 100;
}

export function calculatePortfolioMetrics(stocks: Stock[]): PortfolioMetrics {
  const totalValue = stocks.reduce(
    (sum, s) => sum + calculateHoldingValue(s),
    0,
  );
  const totalInvested = stocks.reduce(
    (sum, s) => sum + s.quantity * s.purchasePrice,
    0,
  );
  const totalGain = totalValue - totalInvested;
  const totalGainPercent =
    totalInvested === 0 ? 0 : (totalGain / totalInvested) * 100;

  let bestPerformer: Stock | null = null;
  let worstPerformer: Stock | null = null;
  let bestGain = -Infinity;
  let worstGain = Infinity;

  stocks.forEach((stock) => {
    const gain = calculateHoldingGainPercent(stock);
    if (gain > bestGain) {
      bestGain = gain;
      bestPerformer = stock;
    }
    if (gain < worstGain) {
      worstGain = gain;
      worstPerformer = stock;
    }
  });

  return {
    totalValue,
    totalInvested,
    totalGain,
    totalGainPercent,
    bestPerformer,
    worstPerformer,
  };
}

export function calculateAllocation(stocks: Stock[]): AllocationData[] {
  const totalValue = stocks.reduce(
    (sum, s) => sum + calculateHoldingValue(s),
    0,
  );
  const colors = [
    "#3b82f6",
    "#ef4444",
    "#10b981",
    "#f59e0b",
    "#8b5cf6",
    "#ec4899",
    "#06b6d4",
  ];

  return stocks.map((stock, index) => {
    const value = calculateHoldingValue(stock);
    const percentage = totalValue === 0 ? 0 : (value / totalValue) * 100;
    return {
      name: stock.symbol,
      value,
      percentage,
      color: colors[index % colors.length],
    };
  });
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatPercent(value: number): string {
  return `${value > 0 ? "+" : ""}${value.toFixed(2)}%`;
}
