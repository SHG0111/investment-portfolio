// src/components/filters/SortControls.tsx

"use client";

import { motion } from "framer-motion";
import { ChevronDown, ArrowUpDown } from "lucide-react";
import { SortField, SortOrder } from "@/hooks/useFilterSort";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";

interface SortControlsProps {
  sortField: SortField;
  sortOrder: SortOrder;
  onSort: (field: SortField) => void;
}

const sortOptions: { field: SortField; label: string; icon: string }[] = [
  { field: "value", label: "Position Value", icon: "💰" },
  { field: "gainPercent", label: "Return %", icon: "📈" },
  { field: "gain", label: "Gain/Loss $", icon: "💵" },
  { field: "quantity", label: "Quantity", icon: "📊" },
  { field: "currentPrice", label: "Current Price", icon: "💹" },
  { field: "purchasePrice", label: "Purchase Price", icon: "📌" },
  { field: "symbol", label: "Symbol (A-Z)", icon: "🔤" },
];

export default function SortControls({
  sortField,
  sortOrder,
  onSort,
}: SortControlsProps) {
  const [isOpen, setIsOpen] = useState(false);

  const currentSortLabel =
    sortOptions.find((opt) => opt.field === sortField)?.label || "Sort By";

  return (
    <div className="relative">
      {/* Sort Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
      >
        <ArrowUpDown size={18} className="text-gray-600" />
        <span className="text-sm font-medium">{currentSortLabel}</span>
        <span className="text-xs text-gray-500 ml-1">
          {sortOrder === "asc" ? "↑" : "↓"}
        </span>
        <ChevronDown
          size={16}
          className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </motion.button>

      {/* Sort Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            onClick={(e) => e.stopPropagation()}
            className="absolute top-full right-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg z-40 p-3"
          >
            {/* Sort Direction Toggle */}
            <div className="mb-4 pb-3 border-b">
              <button
                onClick={() => onSort(sortField)}
                className="flex items-center gap-2 w-full px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors text-sm"
              >
                <span className="text-lg">
                  {sortOrder === "asc" ? "↑" : "↓"}
                </span>
                <span className="text-gray-700 font-medium">
                  {sortOrder === "asc" ? "Ascending" : "Descending"}
                </span>
              </button>
            </div>

            {/* Sort Options */}
            <div className="space-y-1 max-h-80 overflow-y-auto">
              {sortOptions.map((option) => (
                <motion.button
                  key={option.field}
                  onClick={() => {
                    onSort(option.field);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-left ${
                    sortField === option.field
                      ? "bg-blue-100 text-blue-900"
                      : "hover:bg-gray-100 text-gray-700"
                  }`}
                >
                  <span className="text-lg">{option.icon}</span>
                  <div className="flex-1">
                    <span className="text-sm font-medium">{option.label}</span>
                  </div>
                  {sortField === option.field && (
                    <span className="text-blue-600">✓</span>
                  )}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
