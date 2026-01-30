import NavLink from "@/app/helper/NavlinkHelper";
import {
  ChartColumnStacked,
  ChartNoAxesCombined,
  LayoutDashboard,
} from "lucide-react";
import Image from "next/image";

const Sidebar = () => {
  return (
    <>
      <div className="drawer-side is-drawer-close:overflow-visible">
        <label
          htmlFor="my-drawer-4"
          aria-label="close sidebar"
          className="drawer-overlay"
        ></label>
        <div className="flex min-h-full flex-col items-start bg-blue-950 is-drawer-close:w-17 is-drawer-open:w-48">
          <div className="logo  px-2 flex justify-center items-center h-16 bg-white w-full">
            <NavLink href={`/`} activeClass="active">
              <div className="flex w-auto ">
                <Image src="/logoIcon.svg" alt="logo" width="30" height="30" />
                <Image
                  src="/logoText.svg"
                  alt="brand name"
                  width="0"
                  height="0"
                  className="is-drawer-close:hidden w-32"
                />
              </div>
            </NavLink>
          </div>
          {/* Sidebar content here */}
          <ul className="menu w-full grow mt-3 text-white">
            {/* List item */}
            <li className="mb-2 h-14 ">
              <NavLink href={`/dashboard`} activeClass="active">
                <button
                  className="flex items-center py-2 is-drawer-close:tooltip is-drawer-close:tooltip-right"
                  data-tip="Dashboard"
                >
                  {/* Dashboard icon */}
                  <span>
                    <LayoutDashboard size={24} />
                  </span>
                  <span className="is-drawer-close:hidden ml-2">Dashboard</span>
                </button>
              </NavLink>
            </li>

            {/* List item */}
            <li className="mb-2 h-14">
              <NavLink href={`/charts`} activeClass="active">
                <button
                  className="flex items-center py-2  is-drawer-close:tooltip is-drawer-close:tooltip-right"
                  data-tip="charts"
                >
                  {/* charts icon */}
                  <span>
                    <ChartNoAxesCombined size={24} />
                  </span>
                  <span className="is-drawer-close:hidden ml-2">Charts</span>
                </button>
              </NavLink>
            </li>
            {/* List item */}
            <li className="mb-2 h-14">
              <NavLink href={`/statics`} activeClass="active">
                <button
                  className=" flex items-center py-2 is-drawer-close:tooltip is-drawer-close:tooltip-right"
                  data-tip="statics"
                >
                  {/* statics icon */}
                  <span>
                    <ChartColumnStacked size={24} />
                  </span>
                  <span className="is-drawer-close:hidden ml-2">statics</span>
                </button>
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};
export default Sidebar;
