import { create } from "zustand";
import { Stock } from "@/types";

interface PortfolioStore {
  stocks: Stock[];
  addStock: (stock: Stock) => void;
  removeStock: (id: string) => void;
  updateStock: (id: string, updates: Partial<Stock>) => void;
  updateStockPrice: (
    symbol: string,
    currentPrice: number,
    change: number,
    changePercent: number,
  ) => void;
  setStocks: (stocks: Stock[]) => void;
}

export const usePortfolioStore = create<PortfolioStore>((set) => ({
  stocks: [],

  addStock: (stock) =>
    set((state) => ({
      stocks: [...state.stocks, stock],
    })),

  removeStock: (id) =>
    set((state) => ({
      stocks: state.stocks.filter((s) => s.id !== id),
    })),

  updateStock: (id, updates) =>
    set((state) => ({
      stocks: state.stocks.map((s) => (s.id === id ? { ...s, ...updates } : s)),
    })),

  updateStockPrice: (symbol, currentPrice, change, changePercent) =>
    set((state) => ({
      stocks: state.stocks.map((s) =>
        s.symbol === symbol ? { ...s, currentPrice, change, changePercent } : s,
      ),
    })),

  setStocks: (stocks) => set({ stocks }),
}));
