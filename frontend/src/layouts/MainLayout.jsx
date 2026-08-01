import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";
import { useAuth } from "../context/AuthContext";

function MainLayout({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(() => {
    if (typeof window === "undefined") return true;
    return window.matchMedia("(min-width: 992px)").matches;
  });

  const toggleSidebar = () => {
    setSidebarOpen((current) => !current);
  };

  const closeSidebar = () => {
    if (window.matchMedia("(max-width: 991px)").matches) {
      setSidebarOpen(false);
    }
  };

  useEffect(() => {
    if (!isAuthenticated) {
      setSidebarOpen(false);
      return;
    }

    const mediaQuery = window.matchMedia("(min-width: 992px)");

    const syncSidebar = (event) => {
      setSidebarOpen(event.matches);
    };

    setSidebarOpen(mediaQuery.matches);
    mediaQuery.addEventListener("change", syncSidebar);

    return () => {
      mediaQuery.removeEventListener("change", syncSidebar);
    };
  }, [isAuthenticated]);

  useEffect(() => {
    if (window.matchMedia("(max-width: 991px)").matches) {
      setSidebarOpen(false);
    }
  }, [location.pathname]);

  return (
    <div className={`app-layout ${isAuthenticated ? "authenticated" : ""} ${sidebarOpen ? "sidebar-open" : ""}`}>
      <Navbar
        onToggleSidebar={isAuthenticated ? toggleSidebar : null}
        sidebarOpen={sidebarOpen}
      />

      <div className="layout-body">
        {isAuthenticated && (
          <>
            <Sidebar isOpen={sidebarOpen} onNavigate={closeSidebar} />
            <button
              className={`sidebar-backdrop ${sidebarOpen ? "show" : ""}`}
              type="button"
              aria-label="Close sidebar"
              onClick={closeSidebar}
            />
          </>
        )}

        <main className="main-content">
          <div className="container-fluid">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

export default MainLayout;


