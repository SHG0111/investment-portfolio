"use client";

import { AreaChart, Area, Tooltip, ResponsiveContainer } from "recharts";
import { motion } from "framer-motion";

const mockData = [
  { date: "Jan 1", value: 10000, portfolioValue: 10000 },
  { date: "Jan 8", value: 10500, portfolioValue: 10500 },
  { date: "Jan 15", value: 10200, portfolioValue: 10200 },
  { date: "Jan 22", value: 11000, portfolioValue: 11000 },
  { date: "Jan 29", value: 11500, portfolioValue: 11500 },
  { date: "Feb 5", value: 11200, portfolioValue: 11200 },
  { date: "Feb 12", value: 12000, portfolioValue: 12000 },
  { date: "Feb 19", value: 12500, portfolioValue: 12500 },
  { date: "Feb 26", value: 12800, portfolioValue: 12800 },
  { date: "Mar 5", value: 13200, portfolioValue: 13200 },
];

export default function PerformanceChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="rounded-2xl bg-white p-8 shadow-lg border border-gray-100"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Portfolio Performance
        </h2>
        <p className="text-sm text-gray-600 mt-1">3-month trend</p>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={mockData}>
          <defs>
            <linearGradient id="colorPerformance" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
          </defs>

          <Tooltip
            contentStyle={{
              backgroundColor: "white",
              border: "2px solid #3b82f6",
              borderRadius: "100px",
              color: "#fff ",
              display: "flex",
              alignItems: "center",
              fontSize: "small",
              fontWeight: "bold",
              padding: "10px",
              boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            }}
            // TODO: check value
            formatter={(value) => `$${value?.toLocaleString()}`}
          />
          <Area
            type="monotone"
            dataKey="portfolioValue"
            stroke="#3b82f6"
            strokeWidth={3}
            fill="url(#colorPerformance)"
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>

      <div className="mt-8 grid grid-cols-3 gap-4">
        <div className="rounded-lg bg-gray-50 p-4">
          <p className="text-sm text-gray-600">Start Value</p>
          <p className="text-xl font-bold mt-1">$10,000</p>
        </div>
        <div className="rounded-lg bg-gray-50 p-4">
          <p className="text-sm text-gray-600">Current Value</p>
          <p className="text-xl font-bold mt-1">$13,200</p>
        </div>
        <div className="rounded-lg bg-green-50 p-4">
          <p className="text-sm text-gray-600">Gain</p>
          <p className="text-xl font-bold text-green-600 mt-1">+32%</p>
        </div>
      </div>
    </motion.div>
  );
}
