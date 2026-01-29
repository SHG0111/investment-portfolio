"use client";

import {
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { motion } from "framer-motion";
import { usePortfolioStore } from "@/store/portfolioStore";
import { calculateAllocation } from "@/lib/calculations";

export default function AllocationChart() {
  const stocks = usePortfolioStore((state) => state.stocks);
  const allocation = calculateAllocation(stocks);

  if (allocation.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="rounded-2xl bg-white p-8 shadow-lg border border-gray-100"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Asset Allocation</h2>
        <p className="text-sm text-gray-600 mt-1">Portfolio composition</p>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={allocation}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) =>
              // TODO: check the percent
              `${name} ${percent ? (percent * 100).toFixed(1) : ""}%`
            }
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {allocation.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value) => {
              const total = allocation.reduce(
                (sum, item) => sum + item.value,
                0,
              );
              const numValue = value as number;
              const percent = ((numValue / total) * 100).toFixed(1);
              return `$${numValue.toLocaleString()} (${percent}%)`;
            }}
            contentStyle={{
              backgroundColor: "#1f2937",
              border: "1px solid #374151",
              borderRadius: "8px",
              color: "#fff",
            }}
          />
          <Legend wrapperStyle={{ paddingTop: "20px" }} />
        </PieChart>
      </ResponsiveContainer>

      <div className="mt-8 grid grid-cols-2 gap-4">
        {allocation.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-3 rounded-lg bg-gray-50 p-4"
          >
            <div
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <div>
              <p className="text-sm font-medium">{item.name}</p>
              <p className="text-xs text-gray-600">
                {item.percentage.toFixed(1)}%
              </p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
