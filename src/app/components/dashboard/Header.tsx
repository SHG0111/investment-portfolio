"use client";
import { motion } from "framer-motion";

const Header = () => {
  const pageVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };
  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      className="mb-12"
    >
      <motion.div variants={itemVariants}>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              Investment Portfolio
            </h1>
            <p className="text-gray-600 mt-2 text-lg">
              Track your investments and monitor performance
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Header;
