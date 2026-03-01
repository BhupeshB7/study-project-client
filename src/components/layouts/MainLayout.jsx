import { Suspense, useState } from "react";
import { Toaster } from "sonner";
import "animate.css";

import { useIsMobile } from "@/hooks/use-mobile.hook";
import NavbarLayout from "./NavbarLayout";
import SidebarLayout from "./SidebarLayout";
import { Outlet } from "react-router-dom";
import RoutesLoader from "../../common/RoutesLoader";

const SIDEBAR_COLLAPSE_KEY = "sidebar-collapsed";

const MainLayout = ({ children }) => {
  const isMobile = useIsMobile();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    if (isMobile) return false;
    if (typeof window === "undefined") return false;
    return localStorage.getItem(SIDEBAR_COLLAPSE_KEY) === "true";
  });

  const handleCollapseToggle = () => {
    setSidebarCollapsed((prev) => {
      const next = !prev;
      localStorage.setItem(SIDEBAR_COLLAPSE_KEY, String(next));
      return next;
    });
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-white dark:bg-zinc-900">
      <SidebarLayout
        isOpen={!isMobile || sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        collapsed={sidebarCollapsed}
      />

      <div className="flex flex-col flex-1 min-w-0">
        <NavbarLayout
          onToggleSidebar={() => setSidebarOpen((p) => !p)}
          onCollapseToggle={handleCollapseToggle}
        />

        <main className="flex-1 overflow-auto bg-gray-100 dark:bg-zinc-900 p-2">
          <div className="min-w-0 max-w-full h-full">
            <Suspense fallback={<RoutesLoader />}>
              <Outlet />
            </Suspense>
          </div>
        </main>
      </div>

      <Toaster
        richColors
        position="top-center"
        closeButton
        expand
        theme="system"
      />
    </div>
  );
};

export default MainLayout;
