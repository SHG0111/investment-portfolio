// src/components/portfolio/HoldingsTable.tsx (FIXED)

"use client";

import { motion } from "framer-motion";
import { usePortfolioStore } from "@/store/portfolioStore";
import { useFilterSort, SortField } from "@/hooks/useFilterSort";
import {
  calculateHoldingValue,
  calculateHoldingGainPercent,
  formatCurrency,
  formatPercent,
} from "@/lib/calculations";
import { Trash2, ChevronUp, ChevronDown } from "lucide-react";
import FilterPanel from "@/app/components/filters/FilterPanel";
import SortControls from "@/app/components/filters/SortControls";
import { useState } from "react";
import Image from "next/image";

interface TableColumn {
  key: SortField | "name";
  label: string;
  width: string;
  sortable: boolean;
}

export default function HoldingsTable() {
  const stocks = usePortfolioStore((state) => state.stocks);
  const removeStock = usePortfolioStore((state) => state.removeStock);
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());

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

  const columns: TableColumn[] = [
    { key: "symbol", label: "Symbol", width: "10%", sortable: true },
    { key: "name", label: "Company", width: "20%", sortable: false },
    { key: "quantity", label: "Quantity", width: "12%", sortable: true },
    {
      key: "purchasePrice",
      label: "Purchase Price",
      width: "12%",
      sortable: true,
    },
    {
      key: "currentPrice",
      label: "Current Price",
      width: "12%",
      sortable: true,
    },
    { key: "value", label: "Value", width: "12%", sortable: true },
    { key: "gain", label: "Gain/Loss", width: "12%", sortable: true },
    { key: "gainPercent", label: "Return %", width: "10%", sortable: true },
  ];

  const toggleRowExpand = (id: string) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedRows(newExpanded);
  };

  const getSortIndicator = (columnKey: SortField | "name") => {
    if (columnKey === "name") return null;
    if (sortField !== columnKey) return null;
    return sortOrder === "asc" ? (
      <ChevronUp size={16} />
    ) : (
      <ChevronDown size={16} />
    );
  };

  if (stocks.length === 0) {
    return (
      <div className="rounded-2xl h-full flex items-center justify-center border-2 border-dashed border-gray-300 bg-gray-50 p-12 text-center">
        <div>
          <Image
            alt="No stocks"
            className="mx-auto"
            src="/no-stocks.svg"
            width={200}
            height={200}
          />
          <p className="text-gray-600 font-medium">
            No stocks in your portfolio yet
          </p>
          <p className="text-gray-500 text-sm mt-1">
            Add your first holding to get started
          </p>
        </div>
      </div>
    );
  }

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

      {/* Table */}
      {filteredAndSortedStocks.length > 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="rounded-2xl border border-gray-200 bg-white shadow-lg overflow-hidden"
        >
          {/* Table Wrapper with horizontal scroll */}
          <div className="overflow-x-auto">
            <table className="w-full">
              {/* Table Header */}
              <thead>
                <tr className="bg-linear-to-r from-gray-50 to-gray-100 border-b border-gray-200">
                  <th className="w-12 px-6 py-4 text-left">
                    <span className="text-gray-600 font-semibold text-sm">
                      #
                    </span>
                  </th>
                  {columns.map((column) => (
                    <th
                      key={column.key}
                      style={{ width: column.width }}
                      className="px-6 py-4 text-left"
                    >
                      <button
                        onClick={() =>
                          column.sortable &&
                          column.key !== "name" &&
                          toggleSort(column.key as SortField)
                        }
                        disabled={!column.sortable}
                        className={`flex items-center gap-2 font-semibold text-sm transition-colors ${
                          column.sortable
                            ? "text-gray-700 hover:text-blue-600 cursor-pointer"
                            : "text-gray-500 cursor-not-allowed"
                        } ${sortField === column.key ? "text-blue-600" : ""}`}
                        title={column.sortable ? `Sort by ${column.label}` : ""}
                      >
                        {column.label}
                        {column.sortable && (
                          <span
                            className={`transition-opacity ${sortField === column.key ? "opacity-100" : "opacity-0"}`}
                          >
                            {getSortIndicator(column.key)}
                          </span>
                        )}
                      </button>
                    </th>
                  ))}
                  <th className="w-12 px-6 py-4 text-center">
                    <span className="text-gray-600 font-semibold text-sm">
                      Action
                    </span>
                  </th>
                </tr>
              </thead>

              {/* Table Body */}
              <tbody>
                {filteredAndSortedStocks.map((stock, index) => {
                  const value = calculateHoldingValue(stock);
                  const gainPercent = calculateHoldingGainPercent(stock);
                  const isPositive = gainPercent >= 0;
                  const invested = stock.quantity * stock.purchasePrice;
                  const gain = value - invested;
                  const isExpanded = expandedRows.has(stock.id);

                  return (
                    <motion.tr
                      key={stock.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className={`border-b border-gray-100 hover:bg-blue-50 transition-colors ${
                        index % 2 === 0 ? "bg-white" : "bg-gray-50"
                      }`}
                    >
                      {/* Row Number */}
                      <td className="px-6 py-4 text-gray-600 font-medium text-sm">
                        {index + 1}
                      </td>

                      {/* Symbol */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => toggleRowExpand(stock.id)}
                            className="text-gray-400 hover:text-gray-600 transition-colors"
                          >
                            {isExpanded ? (
                              <ChevronUp size={18} />
                            ) : (
                              <ChevronDown size={18} />
                            )}
                          </button>
                          <span className="font-bold text-gray-900">
                            {stock.symbol}
                          </span>
                        </div>
                      </td>

                      {/* Company Name */}
                      <td className="px-6 py-4 text-gray-600">{stock.name}</td>

                      {/* Quantity */}
                      <td className="px-6 py-4 text-gray-900 font-medium">
                        {stock.quantity}
                      </td>

                      {/* Purchase Price */}
                      <td className="px-6 py-4 text-gray-900">
                        ${stock.purchasePrice.toFixed(2)}
                      </td>

                      {/* Current Price */}
                      <td className="px-6 py-4 text-gray-900 font-medium">
                        ${stock.currentPrice.toFixed(2)}
                      </td>

                      {/* Value */}
                      <td className="px-6 py-4 text-gray-900 font-semibold">
                        {formatCurrency(value)}
                      </td>

                      {/* Gain/Loss */}
                      <td
                        className={`px-6 py-4 font-semibold ${isPositive ? "text-green-600" : "text-red-600"}`}
                      >
                        {isPositive ? "+" : ""}
                        {formatCurrency(gain)}
                      </td>

                      {/* Return % */}
                      <td
                        className={`px-6 py-4 font-bold text-sm ${isPositive ? "text-green-600" : "text-red-600"}`}
                      >
                        <span
                          className={`px-2 py-1 rounded-full ${isPositive ? "bg-green-50" : "bg-red-50"}`}
                        >
                          {formatPercent(gainPercent)}
                        </span>
                      </td>

                      {/* Delete Button */}
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => removeStock(stock.id)}
                          className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-colors"
                          title="Delete stock"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Expanded Row Details */}
          {expandedRows.size > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-gray-200 bg-gray-50 px-6 py-6"
            >
              {filteredAndSortedStocks.map((stock) => {
                if (!expandedRows.has(stock.id)) return null;

                const value = calculateHoldingValue(stock);
                const gainPercent = calculateHoldingGainPercent(stock);
                const isPositive = gainPercent >= 0;
                const invested = stock.quantity * stock.purchasePrice;
                const gain = value - invested;

                return (
                  <motion.div
                    key={`expanded-${stock.id}`}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 last:mb-0 bg-white rounded-lg p-6 border border-gray-200"
                  >
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                      {/* Details Grid */}
                      <div>
                        <p className="text-gray-600 text-sm font-medium">
                          Symbol
                        </p>
                        <p className="text-gray-900 font-bold text-lg mt-1">
                          {stock.symbol}
                        </p>
                      </div>

                      <div>
                        <p className="text-gray-600 text-sm font-medium">
                          Company
                        </p>
                        <p className="text-gray-900 font-semibold mt-1">
                          {stock.name}
                        </p>
                      </div>

                      <div>
                        <p className="text-gray-600 text-sm font-medium">
                          Purchase Date
                        </p>
                        <p className="text-gray-900 font-medium mt-1">
                          {new Date(stock.purchaseDate).toLocaleDateString()}
                        </p>
                      </div>

                      <div>
                        <p className="text-gray-600 text-sm font-medium">
                          Current Price
                        </p>
                        <p className="text-gray-900 font-bold text-lg mt-1">
                          ${stock.currentPrice.toFixed(2)}
                        </p>
                      </div>

                      <div>
                        <p className="text-gray-600 text-sm font-medium">
                          Total Value
                        </p>
                        <p className="text-gray-900 font-bold text-lg mt-1">
                          {formatCurrency(value)}
                        </p>
                      </div>

                      <div>
                        <p className="text-gray-600 text-sm font-medium">
                          Amount Invested
                        </p>
                        <p className="text-gray-900 font-medium mt-1">
                          {formatCurrency(invested)}
                        </p>
                      </div>

                      <div>
                        <p className="text-gray-600 text-sm font-medium">
                          Gain/Loss Amount
                        </p>
                        <p
                          className={`font-bold text-lg mt-1 ${isPositive ? "text-green-600" : "text-red-600"}`}
                        >
                          {isPositive ? "+" : ""}
                          {formatCurrency(gain)}
                        </p>
                      </div>

                      <div>
                        <p className="text-gray-600 text-sm font-medium">
                          Return %
                        </p>
                        <p
                          className={`font-bold text-lg mt-1 ${isPositive ? "text-green-600" : "text-red-600"}`}
                        >
                          {formatPercent(gainPercent)}
                        </p>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-6 pt-6 border-t border-gray-200">
                      <p className="text-sm text-gray-600 font-medium mb-3">
                        Performance
                      </p>
                      <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
                        <motion.div
                          className={`h-full ${isPositive ? "bg-green-500" : "bg-red-500"}`}
                          initial={{ width: 0 }}
                          animate={{
                            width: `${Math.min((Math.abs(gainPercent) / 20) * 100, 100)}%`,
                          }}
                          transition={{ duration: 0.6, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}

          {/* Table Footer with Summary */}
          <tfoot className="bg-gray-50 border-t-2 border-gray-200">
            <tr>
              <td colSpan={2} className="px-6 py-4">
                <span className="font-semibold text-gray-900">Total</span>
              </td>
              <td className="px-6 py-4">
                <span className="font-semibold text-gray-900">
                  {filteredAndSortedStocks.reduce(
                    (sum, s) => sum + s.quantity,
                    0,
                  )}
                </span>
              </td>
              <td colSpan={2} className="px-6 py-4"></td>
              <td className="px-6 py-4">
                <span className="font-bold text-gray-900">
                  {formatCurrency(
                    filteredAndSortedStocks.reduce(
                      (sum, s) => sum + calculateHoldingValue(s),
                      0,
                    ),
                  )}
                </span>
              </td>
              <td className="px-6 py-4">
                <span
                  className={`font-bold ${
                    filteredAndSortedStocks.reduce(
                      (sum, s) =>
                        sum +
                        (calculateHoldingValue(s) -
                          s.quantity * s.purchasePrice),
                      0,
                    ) >= 0
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {filteredAndSortedStocks.reduce(
                    (sum, s) =>
                      sum +
                      (calculateHoldingValue(s) - s.quantity * s.purchasePrice),
                    0,
                  ) >= 0
                    ? "+"
                    : ""}
                  {formatCurrency(
                    filteredAndSortedStocks.reduce(
                      (sum, s) =>
                        sum +
                        (calculateHoldingValue(s) -
                          s.quantity * s.purchasePrice),
                      0,
                    ),
                  )}
                </span>
              </td>
              <td colSpan={2} className="px-6 py-4"></td>
            </tr>
          </tfoot>
        </motion.div>
      ) : (
        <div className="rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 p-12 text-center">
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
