import { useState, useMemo } from "react";
import { Stock } from "@/types";

export type SortField =
  | "symbol"
  | "value"
  | "gain"
  | "gainPercent"
  | "quantity"
  | "purchasePrice"
  | "currentPrice";
export type SortOrder = "asc" | "desc";

export interface FilterOptions {
  minValue?: number;
  maxValue?: number;
  minGainPercent?: number;
  maxGainPercent?: number;
  gainType?: "all" | "positive" | "negative";
  searchQuery?: string;
}

export function useFilterSort(stocks: Stock[]) {
  const [filters, setFilters] = useState<FilterOptions>({
    gainType: "all",
  });
  const [sortField, setSortField] = useState<SortField>("value");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");

  const filteredAndSortedStocks = useMemo(() => {
    // Apply filters
    const filtered = stocks.filter((stock) => {
      // Search filter
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        if (
          !stock.symbol.toLowerCase().includes(query) &&
          !stock.name.toLowerCase().includes(query)
        ) {
          return false;
        }
      }

      // Value filters
      const value = stock.quantity * stock.currentPrice;
      if (filters.minValue !== undefined && value < filters.minValue) {
        return false;
      }
      if (filters.maxValue !== undefined && value > filters.maxValue) {
        return false;
      }

      // Gain percent filters
      const gainPercent =
        ((stock.currentPrice - stock.purchasePrice) / stock.purchasePrice) *
        100;
      if (
        filters.minGainPercent !== undefined &&
        gainPercent < filters.minGainPercent
      ) {
        return false;
      }
      if (
        filters.maxGainPercent !== undefined &&
        gainPercent > filters.maxGainPercent
      ) {
        return false;
      }

      // Gain type filter
      if (filters.gainType === "positive" && gainPercent < 0) {
        return false;
      }
      if (filters.gainType === "negative" && gainPercent >= 0) {
        return false;
      }

      return true;
    });

    // Apply sorting
    filtered.sort((a, b) => {
      let aValue: number | string = 0;
      let bValue: number | string = 0;

      switch (sortField) {
        case "symbol":
          aValue = a.symbol;
          bValue = b.symbol;
          break;
        case "value":
          aValue = a.quantity * a.currentPrice;
          bValue = b.quantity * b.currentPrice;
          break;
        case "gain":
          aValue = (a.currentPrice - a.purchasePrice) * a.quantity;
          bValue = (b.currentPrice - b.purchasePrice) * b.quantity;
          break;
        case "gainPercent":
          aValue = ((a.currentPrice - a.purchasePrice) / a.purchasePrice) * 100;
          bValue = ((b.currentPrice - b.purchasePrice) / b.purchasePrice) * 100;
          break;
        case "quantity":
          aValue = a.quantity;
          bValue = b.quantity;
          break;
        case "purchasePrice":
          aValue = a.purchasePrice;
          bValue = b.purchasePrice;
          break;
        case "currentPrice":
          aValue = a.currentPrice;
          bValue = b.currentPrice;
          break;
      }

      if (typeof aValue === "string" && typeof bValue === "string") {
        return sortOrder === "asc"
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      return sortOrder === "asc"
        ? (aValue as number) - (bValue as number)
        : (bValue as number) - (aValue as number);
    });

    return filtered;
  }, [stocks, filters, sortField, sortOrder]);

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("desc");
    }
  };

  const resetFilters = () => {
    setFilters({ gainType: "all" });
    setSortField("value");
    setSortOrder("desc");
  };

  const getFilterStats = () => {
    const gainersCount = stocks.filter(
      (s) => ((s.currentPrice - s.purchasePrice) / s.purchasePrice) * 100 > 0,
    ).length;
    const losersCount = stocks.filter(
      (s) => ((s.currentPrice - s.purchasePrice) / s.purchasePrice) * 100 < 0,
    ).length;

    return {
      totalFiltered: filteredAndSortedStocks.length,
      totalStocks: stocks.length,
      gainersCount,
      losersCount,
    };
  };

  return {
    filteredAndSortedStocks,
    filters,
    setFilters,
    sortField,
    setSortField,
    sortOrder,
    setSortOrder,
    toggleSort,
    resetFilters,
    getFilterStats,
  };
}
