import Nav from "../components/dashboard/Nav";
import Sidebar from "../components/dashboard/Sidebar";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="drawer lg:drawer-open">
      <input id="my-drawer-4" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content">
        <Nav />
        {/* Page content here */}
        <div className="p-4">{children}</div>
      </div>
      <Sidebar />
    </div>
  );
};

export default DashboardLayout;
