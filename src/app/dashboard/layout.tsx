import Nav from "@/app/components/dashboard/Nav";
import Sidebar from "@/app/components/dashboard/Sidebar";
import Header from "@/app/components/dashboard/Header";
import Breadcrumbs from "../components/dashboard/Breadcrumbs";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="drawer lg:drawer-open">
      <input id="my-drawer-4" type="checkbox" className="drawer-toggle" />
      {/* Page content here */}
      <div className="drawer-content">
        <Nav />
        <main className="max-w-8xl mx-auto px-6 py-12">
          <Breadcrumbs />
          <Header />
          {children}
        </main>
      </div>
      <Sidebar />
    </div>
  );
};
export default Layout;
