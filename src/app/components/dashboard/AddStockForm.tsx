"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { usePortfolioStore } from "@/store/portfolioStore";
import { Stock } from "@/types";
import { Plus, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FormData {
  symbol: string;
  name: string;
  quantity: number;
  purchasePrice: number;
  currentPrice: number;
  purchaseDate: string;
}

export default function AddStockForm() {
  const { register, handleSubmit, reset } = useForm<FormData>();
  const addStock = usePortfolioStore((state) => state.addStock);
  const [isOpen, setIsOpen] = useState(false);

  const onSubmit = (data: FormData) => {
    const newStock: Stock = {
      id: crypto.randomUUID(),
      symbol: data.symbol.toUpperCase(),
      name: data.name,
      quantity: parseFloat(data.quantity as unknown as string),
      purchasePrice: parseFloat(data.purchasePrice as unknown as string),
      currentPrice: parseFloat(data.currentPrice as unknown as string),
      purchaseDate: data.purchaseDate,
      change:
        parseFloat(data.currentPrice as unknown as string) -
        parseFloat(data.purchasePrice as unknown as string),
      changePercent:
        ((parseFloat(data.currentPrice as unknown as string) -
          parseFloat(data.purchasePrice as unknown as string)) /
          parseFloat(data.purchasePrice as unknown as string)) *
        100,
    };

    addStock(newStock);
    reset();
    setIsOpen(false);
  };

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 btn  rounded-lg font-medium shadow-lg"
      >
        <Plus size={20} />
        Add Stock
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Add Stock</h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400"
                >
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Symbol
                  </label>
                  <input
                    type="text"
                    placeholder="AAPL"
                    {...register("symbol", { required: true })}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    placeholder="Apple Inc."
                    {...register("name", { required: true })}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Quantity
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      {...register("quantity", { required: true })}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Purchase Price
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      {...register("purchasePrice", { required: true })}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Current Price
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      {...register("currentPrice", { required: true })}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Purchase Date
                    </label>
                    <input
                      type="date"
                      {...register("purchaseDate", { required: true })}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700"
                  >
                    Add to Portfolio
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg font-medium"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
