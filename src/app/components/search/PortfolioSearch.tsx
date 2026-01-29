"use client";

import { useState, useMemo } from "react";
import { usePortfolioStore } from "@/store/portfolioStore";
import { Search, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface PortfolioSearchProps {
  onSelectStock?: (symbol: string) => void;
}

export default function PortfolioSearch({
  onSelectStock,
}: PortfolioSearchProps) {
  const stocks = usePortfolioStore((state) => state.stocks);
  const [searchQuery, setSearchQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  // Filter stocks based on search query
  const filteredStocks = useMemo(() => {
    if (!searchQuery.trim()) return [];

    const query = searchQuery.toLowerCase();
    return stocks.filter(
      (stock) =>
        stock.symbol.toLowerCase().includes(query) ||
        stock.name.toLowerCase().includes(query),
    );
  }, [searchQuery, stocks]);

  const handleSelect = (symbol: string) => {
    if (onSelectStock) {
      onSelectStock(symbol);
    }
    setSearchQuery("");
    setIsOpen(false);
  };

  return (
    <div className="relative w-full max-w-md">
      {/* Search Input */}
      <div className="relative">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          size={20}
        />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Search your holdings..."
          className="w-full pl-10 pr-10 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
        />
        {searchQuery && (
          <button
            onClick={() => {
              setSearchQuery("");
              setIsOpen(false);
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Dropdown Results */}
      <AnimatePresence>
        {isOpen && searchQuery && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-40 max-h-[300px] overflow-y-auto"
            onMouseLeave={() => setIsOpen(false)}
          >
            {filteredStocks.length > 0 ? (
              <div className="py-2">
                {filteredStocks.map((stock, index) => (
                  <motion.button
                    key={stock.id}
                    onClick={() => handleSelect(stock.symbol)}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="w-full px-4 py-3 hover:bg-gray-50 transition-colors text-left border-b border-gray-100 last:border-b-0 group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <span className="font-semibold text-gray-900">
                          {stock.symbol}
                        </span>
                        <p className="text-sm text-gray-600">{stock.name}</p>
                      </div>
                      <div className="text-right ml-4">
                        <p className="font-semibold text-gray-900">
                          ${stock.currentPrice.toFixed(2)}
                        </p>
                        <p
                          className={`text-xs ${stock.changePercent >= 0 ? "text-green-600" : "text-red-600"}`}
                        >
                          {stock.changePercent >= 0 ? "+" : ""}
                          {stock.changePercent.toFixed(2)}%
                        </p>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            ) : (
              <div className="px-4 py-6 text-center text-gray-500">
                <p className="text-sm">
                  No holdings match &quot;{searchQuery}&quot;
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
