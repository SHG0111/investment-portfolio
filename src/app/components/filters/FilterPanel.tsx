"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, X, RotateCcw } from "lucide-react";
import { FilterOptions } from "@/hooks/useFilterSort";

interface FilterPanelProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
  stats: {
    totalFiltered: number;
    totalStocks: number;
    gainersCount: number;
    losersCount: number;
  };
}

export default function FilterPanel({
  filters,
  onFiltersChange,
  stats,
}: FilterPanelProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleGainTypeChange = (gainType: "all" | "positive" | "negative") => {
    onFiltersChange({ ...filters, gainType });
  };

  const handleMinValueChange = (value: string) => {
    onFiltersChange({
      ...filters,
      minValue: value ? parseFloat(value) : undefined,
    });
  };

  const handleMaxValueChange = (value: string) => {
    onFiltersChange({
      ...filters,
      maxValue: value ? parseFloat(value) : undefined,
    });
  };

  const handleMinGainPercentChange = (value: string) => {
    onFiltersChange({
      ...filters,
      minGainPercent: value ? parseFloat(value) : undefined,
    });
  };

  const handleMaxGainPercentChange = (value: string) => {
    onFiltersChange({
      ...filters,
      maxGainPercent: value ? parseFloat(value) : undefined,
    });
  };

  const handleResetFilters = () => {
    onFiltersChange({ gainType: "all" });
  };

  const hasActiveFilters =
    filters.minValue !== undefined ||
    filters.maxValue !== undefined ||
    filters.minGainPercent !== undefined ||
    filters.maxGainPercent !== undefined ||
    filters.gainType !== "all";

  return (
    <div className="relative">
      {/* Filter Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors relative"
      >
        <svg
          className="w-5 h-5 text-gray-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
          />
        </svg>
        <span className="text-sm font-medium">Filters</span>
        {hasActiveFilters && (
          <span className="absolute top-1 right-1 w-3 h-3 bg-blue-600 rounded-full" />
        )}
        <ChevronDown
          size={16}
          className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </motion.button>

      {/* Filter Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            onClick={(e) => e.stopPropagation()}
            className="absolute top-full left-0 mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-40 p-6"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b">
              <h3 className="font-semibold text-gray-900">Filters</h3>
              <div className="flex items-center gap-2">
                {hasActiveFilters && (
                  <button
                    onClick={handleResetFilters}
                    className="flex items-center gap-1 px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-md transition-colors text-gray-700"
                  >
                    <RotateCcw size={14} />
                    Reset
                  </button>
                )}
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Filter Stats */}
            <div className="mb-6 bg-blue-50 rounded-lg p-3 border border-blue-100">
              <p className="text-sm text-blue-900 font-medium">
                Showing {stats.totalFiltered} of {stats.totalStocks} stocks
              </p>
              <div className="flex gap-4 mt-2 text-xs text-blue-800">
                <span>📈 {stats.gainersCount} gainers</span>
                <span>📉 {stats.losersCount} losers</span>
              </div>
            </div>

            {/* Gain Type Filter */}
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-gray-900 mb-3">
                Performance
              </h4>
              <div className="space-y-2">
                {[
                  { value: "all", label: "📊 All Stocks" },
                  { value: "positive", label: "📈 Gainers Only" },
                  { value: "negative", label: "📉 Losers Only" },
                ].map((option) => (
                  <label
                    key={option.value}
                    className="flex items-center gap-3 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="gainType"
                      value={option.value}
                      checked={filters.gainType === option.value}
                      onChange={() =>
                        handleGainTypeChange(
                          option.value as "all" | "positive" | "negative",
                        )
                      }
                      className="w-4 h-4 accent-blue-600"
                    />
                    <span className="text-sm text-gray-700">
                      {option.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Position Value Filter */}
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-gray-900 mb-3">
                Position Value ($)
              </h4>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-gray-600 block mb-1">
                    Minimum
                  </label>
                  <input
                    type="number"
                    placeholder="0"
                    value={filters.minValue?.toString() || ""}
                    onChange={(e) => handleMinValueChange(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-600 block mb-1">
                    Maximum
                  </label>
                  <input
                    type="number"
                    placeholder="No limit"
                    value={filters.maxValue?.toString() || ""}
                    onChange={(e) => handleMaxValueChange(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Return Percentage Filter */}
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-gray-900 mb-3">
                Return (%)
              </h4>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-gray-600 block mb-1">
                    Minimum
                  </label>
                  <input
                    type="number"
                    placeholder="-100"
                    step="0.1"
                    value={filters.minGainPercent?.toString() || ""}
                    onChange={(e) => handleMinGainPercentChange(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-600 block mb-1">
                    Maximum
                  </label>
                  <input
                    type="number"
                    placeholder="No limit"
                    step="0.1"
                    value={filters.maxGainPercent?.toString() || ""}
                    onChange={(e) => handleMaxGainPercentChange(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Quick Filters */}
            <div className="border-t pt-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-3">
                Quick Filters
              </h4>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() =>
                    onFiltersChange({
                      ...filters,
                      minValue: 1000,
                      maxValue: 5000,
                    })
                  }
                  className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                >
                  $1K - $5K
                </button>
                <button
                  onClick={() =>
                    onFiltersChange({
                      ...filters,
                      minValue: 5000,
                    })
                  }
                  className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                >
                  High Value
                </button>
                <button
                  onClick={() =>
                    onFiltersChange({
                      ...filters,
                      minGainPercent: 10,
                    })
                  }
                  className="px-3 py-1 text-xs bg-green-100 hover:bg-green-200 text-green-800 rounded-full transition-colors"
                >
                  +10% Gain
                </button>
                <button
                  onClick={() =>
                    onFiltersChange({
                      ...filters,
                      maxGainPercent: -5,
                    })
                  }
                  className="px-3 py-1 text-xs bg-red-100 hover:bg-red-200 text-red-800 rounded-full transition-colors"
                >
                  -5% Loss
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
