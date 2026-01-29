"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useStockSearch, SearchResult } from "@/hooks/useStockSearch";
import { useEffect, useRef } from "react";
import { Search, X, Loader, TrendingUp } from "lucide-react";

interface StockSearchDropdownProps {
  onSelect: (stock: SearchResult) => void;
}

export default function StockSearchDropdown({
  onSelect,
}: StockSearchDropdownProps) {
  const {
    searchQuery,
    setSearchQuery,
    results,
    isLoading,
    error,
    hasSearched,
    performSearch,
    clearSearch,
  } = useStockSearch();

  const searchTimeout = useRef<NodeJS.Timeout | null>(null);

  // Debounce search - wait 300ms after user stops typing
  useEffect(() => {
    if (searchTimeout.current) {
      clearTimeout(searchTimeout.current);
    }

    searchTimeout.current = setTimeout(() => {
      if (searchQuery.length > 0) {
        performSearch(searchQuery);
      }
    }, 300);

    return () => {
      if (searchTimeout.current) {
        clearTimeout(searchTimeout.current);
      }
    };
  }, [searchQuery, performSearch]);

  const handleSelect = (stock: SearchResult) => {
    onSelect(stock);
    clearSearch();
    setSearchQuery("");
  };

  return (
    <div className="relative w-full">
      {/* Search Input */}
      <div className="relative">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          size={20}
        />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search stocks by symbol or name (e.g., AAPL, Apple)"
          className="w-full pl-12 pr-10 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
        />
        {searchQuery && (
          <button
            onClick={() => {
              setSearchQuery("");
              clearSearch();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X size={20} />
          </button>
        )}
      </div>

      {/* Dropdown Results */}
      <AnimatePresence>
        {searchQuery && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-gray-200 rounded-xl shadow-lg z-50 max-h-[400px] overflow-y-auto"
          >
            {/* Loading State */}
            {isLoading && (
              <div className="flex items-center justify-center py-8 text-gray-500">
                <Loader className="animate-spin mr-2" size={20} />
                <span>Searching...</span>
              </div>
            )}

            {/* Error State */}
            {error && (
              <div className="px-4 py-4 text-red-600 text-sm bg-red-50 border-b border-gray-200">
                {error}
              </div>
            )}

            {/* Results */}
            {!isLoading && results.length > 0 && (
              <div>
                {results.map((stock, index) => (
                  <motion.button
                    key={`${stock.symbol}-${index}`}
                    onClick={() => handleSelect(stock)}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="w-full px-4 py-4 hover:bg-blue-50 transition-colors border-b border-gray-100 last:border-b-0 text-left group"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-gray-900 text-lg">
                            {stock.symbol}
                          </span>
                          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                            {stock.type === "0" ? "Stock" : stock.type}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1 truncate">
                          {stock.name}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {stock.region} • {stock.currency}
                        </p>
                      </div>
                      <TrendingUp
                        className="text-gray-300 group-hover:text-blue-500 transition-colors mt-1"
                        size={20}
                      />
                    </div>
                  </motion.button>
                ))}
              </div>
            )}

            {/* No Results */}
            {!isLoading && hasSearched && results.length === 0 && !error && (
              <div className="px-4 py-8 text-center text-gray-500">
                <p className="text-sm">
                  No stocks found for &quot;{searchQuery}&quot;
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Try searching by symbol (e.g., AAPL) or company name
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
