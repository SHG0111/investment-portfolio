"use client";

import { motion } from "framer-motion";
import { usePortfolioStore } from "@/store/portfolioStore";
import {
  calculatePortfolioMetrics,
  formatCurrency,
  formatPercent,
} from "@/lib/calculations";

export default function PortfolioSummary() {
  const stocks = usePortfolioStore((state) => state.stocks);
  const metrics = calculatePortfolioMetrics(stocks);

  const cards = [
    {
      label: "Portfolio Value",
      value: formatCurrency(metrics.totalValue),
      subtext: `${stocks.length} holdings`,
      color: "from-blue-500 to-cyan-500",
    },
    {
      label: "Total Invested",
      value: formatCurrency(metrics.totalInvested),
      subtext: "Cost basis",
      color: "from-purple-500 to-pink-500",
    },
    {
      label: "Total Gain/Loss",
      value: formatCurrency(metrics.totalGain),
      subtext: formatPercent(metrics.totalGainPercent),
      color:
        metrics.totalGain >= 0
          ? "from-green-500 to-emerald-500"
          : "from-red-500 to-orange-500",
      isPositive: metrics.totalGain >= 0,
    },
    {
      label: "Return %",
      value: formatPercent(metrics.totalGainPercent),
      subtext: "Overall performance",
      color:
        metrics.totalGainPercent >= 0
          ? "from-green-500 to-emerald-500"
          : "from-red-500 to-orange-500",
      isPositive: metrics.totalGainPercent >= 0,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {cards.map((card, index) => (
        <motion.div
          key={index}
          variants={cardVariants}
          className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${card.color} p-6 text-white shadow-xl backdrop-blur-sm border border-white border-opacity-10 hover:shadow-2xl transition-shadow`}
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -mr-16 -mt-16" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white opacity-5 rounded-full -ml-12 -mb-12" />

          <div className="relative z-10">
            <p className="text-sm font-medium text-white text-opacity-80">
              {card.label}
            </p>
            <p className="text-4xl font-bold mt-2 tracking-tight">
              {card.value}
            </p>
            <p
              className={`text-sm mt-2 ${card.isPositive !== undefined ? (card.isPositive ? "text-green-100" : "text-red-100") : "text-white text-opacity-70"}`}
            >
              {card.subtext}
            </p>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
