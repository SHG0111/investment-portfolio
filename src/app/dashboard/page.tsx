"use client";

import { motion } from "framer-motion";

import PerformanceChart from "@/app/components/dashboard/PerformanceChart";

// import AllocationChart from "@/app/components/dashboard/AllocationChart";

import HoldingsTable from "@/app/components/dashboard/HoldingsTable";
import PortfolioOverview from "../components/portfolio/PortfolioOverview";
// import HoldingsGrid from "@/app/components/dashboard/HoldingsGrid";

// dashboard home
const Home = () => {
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
    <>
      <motion.div
        variants={pageVariants}
        initial="hidden"
        animate="visible"
        className="space-y-12"
      >
        {/* <motion.div variants={itemVariants}>
          <HoldingsGrid />
        </motion.div> */}
        <motion.div variants={itemVariants}>
          <PortfolioOverview />
        </motion.div>

        <div className="grid md:grid-cols-3 grid-col-2  gap-5">
          <motion.div variants={itemVariants}>
            <PerformanceChart />
          </motion.div>
          {/* <motion.div variants={itemVariants}>
            <AllocationChart />
          </motion.div> */}
          <motion.div variants={itemVariants} className=" col-span-2 h-full">
            <div className="h-full">
              <HoldingsTable />
            </div>
          </motion.div>
        </div>
      </motion.div>
      {/* } */}
    </>
  );
};

export default Home;
