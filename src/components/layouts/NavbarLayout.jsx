import React, { useState } from "react";
import {
  Bell,
  Mail,
  Menu,
  Settings,
  TextAlignStart,
  Sun,
  Moon,
} from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "../../lib/utils";

const NavbarLayout = ({ onToggleSidebar, onCollapseToggle }) => {
  const [activeIcon, setActiveIcon] = useState(null);
  const { theme, setTheme } = useTheme();

  const navbarMenus = [
    {
      id: "notifications",
      icon: Bell,
      badge: 3,
      showOnMobile: true,
    },
    {
      id: "messages",
      icon: Mail,
      badge: 5,
      showOnMobile: false,
    },
    {
      id: "settings",
      icon: Settings,
      showOnMobile: false,
    },
  ];

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-white border-gray-200/80 dark:bg-[#0a0a0a] dark:border-zinc-800/80">
      <div className="container flex h-16 items-center px-4 gap-4">
        <button
          onClick={onCollapseToggle}
          className="p-2.5 rounded-lg hover:bg-gray-100 active:bg-gray-200 transition-all duration-200 mr-1 hidden md:inline-flex cursor-pointer group dark:hover:bg-zinc-900 dark:active:bg-zinc-600"
        >
          <TextAlignStart className="h-5 w-5 text-[#1e293b] group-hover:scale-110 transition-transform duration-200 dark:text-zinc-200" />
        </button>

        <div className="flex md:hidden gap-1">
          <div onClick={onToggleSidebar}>
            <span className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 text-[#1e293b] cursor-pointer dark:hover:bg-zinc-900 dark:text-zinc-200">
              <Menu className="h-5 w-5" />
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-lg transition-all hover:bg-gray-100 dark:hover:bg-zinc-700"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5 text-zinc-300" />
            ) : (
              <Moon className="h-5 w-5 text-[#475569]" />
            )}
          </button>

          {navbarMenus.map((item) => {
            const Icon = item.icon;
            const isActive = activeIcon === item.id;

            return (
              <div
                key={item.id}
                onClick={() => setActiveIcon(isActive ? null : item.id)}
                className={cn(
                  "relative p-2.5 rounded-lg cursor-pointer transition-all",
                  !item.showOnMobile && "hidden md:block",
                  isActive
                    ? "bg-emerald-600 text-white dark:bg-emerald-500 dark:text-zinc-100"
                    : "hover:bg-gray-100 dark:hover:bg-zinc-700",
                )}
              >
                <Icon
                  className={cn(
                    "h-5 w-5 transition-colors duration-200",
                    isActive
                      ? "text-white"
                      : "text-gray-600 dark:text-zinc-300",
                  )}
                />
                {item.badge && (
                  <span
                    className={cn(
                      "absolute -top-1 -right-1 h-5 w-5 text-xs flex items-center justify-center rounded-full",
                      isActive
                        ? "bg-emerald-700 text-white dark:bg-emerald-600"
                        : "bg-emerald-500 text-white dark:bg-emerald-600",
                    )}
                  >
                    {item.badge}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default NavbarLayout;
