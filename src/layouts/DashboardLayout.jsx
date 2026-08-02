import React, { Suspense, useCallback, useMemo, useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";
import Footer from "../components/Footer";

const DashboardLayout = React.memo(() => {
  const [collapsed, setCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const toggleSidebar = useCallback(() => {
    setCollapsed((value) => !value);
  }, []);

  const toggleTheme = useCallback(() => {
    setDarkMode((value) => !value);
  }, []);

  const shellClass = useMemo(() => `app-shell ${darkMode ? "dark" : "light"}`, [darkMode]);

  return (
    <div className={shellClass}>
      <Sidebar collapsed={collapsed} onToggle={toggleSidebar} />
      <div className={`main-panel ${collapsed ? "collapsed" : ""}`}>
        <TopBar darkMode={darkMode} onToggleTheme={toggleTheme} />
        <main className="content-area">
          <Suspense fallback={<div className="loading">Loading workspace...</div>}>
            <Outlet />
          </Suspense>
        </main>
        <Footer />
      </div>
    </div>
  );
});

export default DashboardLayout;
