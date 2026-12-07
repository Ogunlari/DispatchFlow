import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar.jsx";
import Navbar from "./Navbar.jsx";
import MobileNavigation from "./MobileNavigation.jsx";

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-shell">
      <Sidebar open={sidebarOpen} onNavigate={() => setSidebarOpen(false)} />
      <div
        className={`sidebar-overlay ${sidebarOpen ? "show" : ""}`.trim()}
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />
      <div className="main-area">
        <Navbar onToggleSidebar={() => setSidebarOpen((value) => !value)} />
        <main className="content">
          <Outlet />
        </main>
      </div>
      <MobileNavigation />
    </div>
  );
}
