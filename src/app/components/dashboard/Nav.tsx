import PortfolioSearch from "@/app/components/search/PortfolioSearch";
import AddStockForm from "./AddStockForm";
import { Menu } from "lucide-react";

const Nav = () => {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar sticky top-0 z-10 w-full bg-white shadow-base-500">
        <div className="inline-grid grid-cols-2 gap-4 w-full">
          <label
            htmlFor="my-drawer-4"
            aria-label="open sidebar"
            className="btn btn-square btn-ghost"
          >
            {/* Sidebar toggle icon */}
            <Menu size={24} />
          </label>
          <div className="flex justify-between">
            <PortfolioSearch />

            <AddStockForm />
          </div>
        </div>
      </nav>
    </>
  );
};

export default Nav;
