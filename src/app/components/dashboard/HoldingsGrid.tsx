// src/components/dashboard/HoldingsGrid.tsx (UPDATED)

"use client";

import { motion } from "framer-motion";
import { usePortfolioStore } from "@/store/portfolioStore";
import { useFilterSort } from "@/hooks/useFilterSort";
import {
  calculateHoldingValue,
  calculateHoldingGainPercent,
  formatCurrency,
  formatPercent,
} from "@/lib/calculations";
import { Trash2, TrendingUp, TrendingDown } from "lucide-react";
import FilterPanel from "@/app/components/filters/FilterPanel";
import SortControls from "@/app/components/filters/SortControls";

export default function HoldingsGrid() {
  const stocks = usePortfolioStore((state) => state.stocks);
  const removeStock = usePortfolioStore((state) => state.removeStock);

  const {
    filteredAndSortedStocks,
    filters,
    setFilters,
    sortField,
    sortOrder,
    toggleSort,
    getFilterStats,
  } = useFilterSort(stocks);

  const stats = getFilterStats();

  if (stocks.length === 0) {
    return (
      <div className="col-span-full rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 p-12 text-center">
        <p className="text-gray-600 font-medium">
          No stocks in your portfolio yet
        </p>
        <p className="text-gray-500 text-sm mt-1">
          Add your first holding to get started
        </p>
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4 },
    },
  };

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="flex items-center gap-4 bg-white p-4 rounded-lg border border-gray-200 flex-wrap">
        <FilterPanel
          filters={filters}
          onFiltersChange={setFilters}
          stats={stats}
        />
        <SortControls
          sortField={sortField}
          sortOrder={sortOrder}
          onSort={toggleSort}
        />

        {/* Results count */}
        <div className="ml-auto flex items-center gap-2 text-sm text-gray-600">
          <span className="font-medium">{stats.totalFiltered}</span>
          <span>of {stats.totalStocks} stocks</span>
        </div>
      </div>

      {/* Holdings Grid */}
      {filteredAndSortedStocks.length > 0 ? (
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {filteredAndSortedStocks.map((stock: (typeof stocks)[number]) => {
            const value = calculateHoldingValue(stock);
            const gainPercent = calculateHoldingGainPercent(stock);
            const isPositive = gainPercent >= 0;
            const invested = stock.quantity * stock.purchasePrice;
            const gain = value - invested;

            return (
              <motion.div
                key={stock.id}
                variants={cardVariants}
                className="group relative rounded-2xl bg-white p-6 shadow-lg hover:shadow-2xl transition-all border border-gray-100"
              >
                {/* Delete button */}
                <button
                  onClick={() => removeStock(stock.id)}
                  className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-lg hover:bg-red-50 text-red-500 hover:text-red-700"
                >
                  <Trash2 size={18} />
                </button>

                {/* Header */}
                <div className="mb-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">
                        {stock.symbol}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">{stock.name}</p>
                    </div>
                    {isPositive ? (
                      <div className="text-green-600 bg-green-50 p-2 rounded-lg">
                        <TrendingUp size={20} />
                      </div>
                    ) : (
                      <div className="text-red-600 bg-red-50 p-2 rounded-lg">
                        <TrendingDown size={20} />
                      </div>
                    )}
                  </div>
                </div>

                {/* Price Section */}
                <div className="mb-6 pb-6 border-b border-gray-100">
                  <div className="flex items-baseline justify-between">
                    <span className="text-3xl font-bold text-gray-900">
                      ${stock.currentPrice.toFixed(2)}
                    </span>
                    <span
                      className={`text-lg font-semibold ${
                        isPositive ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {isPositive ? "+" : ""}
                      {stock.changePercent.toFixed(2)}%
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">
                    {stock.quantity} shares @ ${stock.purchasePrice.toFixed(2)}
                  </p>
                </div>

                {/* Metrics */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Current Value</span>
                    <span className="font-semibold text-gray-900">
                      {formatCurrency(value)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">
                      Total Invested
                    </span>
                    <span className="font-semibold text-gray-900">
                      {formatCurrency(invested)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pt-3 border-t border-gray-100">
                    <span className="text-sm font-medium text-gray-600">
                      Gain/Loss
                    </span>
                    <span
                      className={`font-bold text-lg ${
                        isPositive ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {isPositive ? "+" : ""}
                      {formatCurrency(gain)} ({formatPercent(gainPercent)})
                    </span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mt-6 rounded-full bg-gray-200 h-1 overflow-hidden">
                  <motion.div
                    className={`h-full ${isPositive ? "bg-green-500" : "bg-red-500"}`}
                    initial={{ width: 0 }}
                    animate={{
                      width: `${Math.min((Math.abs(gainPercent) / 20) * 100, 100)}%`,
                    }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      ) : (
        <div className="col-span-full rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 p-12 text-center">
          <p className="text-gray-600 font-medium">
            No stocks match your filters
          </p>
          <p className="text-gray-500 text-sm mt-1">
            Try adjusting your filter criteria
          </p>
        </div>
      )}
    </div>
  );
}
