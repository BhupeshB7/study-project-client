"use client";

import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile.hook";
import { Tooltip } from "antd";
import { ChevronDown, X } from "lucide-react";
import { useLocation, Link, useParams } from "react-router-dom";
import { SidebarMenus } from "../../menus/sidebar-menu";

const SidebarLayout = ({ isOpen, onClose, collapsed }) => {
  const isMobile = useIsMobile();
  const isCollapsed = isMobile ? false : collapsed;
  const [openMenus, setOpenMenus] = useState({});
  const location = useLocation();
  const params = useParams();
  const pathname = location.pathname;

  const isActive = (href) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(href + "/");
  };

  const isParentActive = (children) => {
    return children?.some((child) => isActive(child.href));
  };

  useEffect(() => {
    Object.entries(SidebarMenus).forEach(([section, menus]) => {
      menus.forEach((menu) => {
        if (menu.children && isParentActive(menu.children)) {
          setOpenMenus((prev) => ({ ...prev, [menu.label]: true }));
        }
      });
    });
  }, [pathname]);

  const toggleMenu = (label) => {
    setOpenMenus((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  return (
    <>
      {isMobile && (
        <div
          className={cn(
            "fixed inset-0 bg-black/50 backdrop-blur-sm z-30 transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]",
            isOpen ? "opacity-100 visible" : "opacity-0 invisible",
          )}
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          "fixed md:static top-0 left-0 h-screen flex flex-col transform transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] z-40 ",
          "bg-white border-gray-200/80",
          "dark:bg-[#0a0a0a] dark:border-zinc-800/80",
          isMobile
            ? isOpen
              ? "translate-x-0 w-72 shadow-2xl"
              : "-translate-x-full w-72"
            : isCollapsed
              ? "w-20 shadow-sm"
              : "w-64 shadow-md dark:shadow-zinc-950/50",
        )}
      >
        <nav
          className={cn(
            "flex-1 overflow-y-auto bg-white dark:bg-[#0a0a0a]",
            isCollapsed ? "px-2 py-4" : "px-3 py-6",
          )}
        >
          {Object.entries(SidebarMenus).map(
            ([section, menus], sectionIndex) => (
              <div
                key={section}
                className={cn(
                  "mb-6",
                  sectionIndex > 0 &&
                    !isCollapsed &&
                    "pt-4 border-t border-gray-200/60 dark:border-zinc-800/60",
                )}
              >
                {!isCollapsed && (
                  <h4 className="text-[11px] font-bold text-gray-400 mb-3 uppercase tracking-[0.15em] px-3 dark:text-zinc-600 transition-colors duration-500">
                    {section}
                  </h4>
                )}

                <ul className="space-y-1">
                  {menus.map((menu) => {
                    const hasActiveChild = isParentActive(menu.children);
                    const isMenuActive = isActive(menu.href);

                    return (
                      <li key={menu.label}>
                        <Tooltip
                          title={isCollapsed ? menu.label : ""}
                          placement="right"
                        >
                          <div>
                            {menu.children ? (
                              <button
                                onClick={() => toggleMenu(menu.label)}
                                className={cn(
                                  "w-full flex items-center gap-3 py-3 rounded-xl transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group relative",
                                  isCollapsed ? "justify-center px-0" : "px-4",
                                )}
                              >
                                <div
                                  className={cn(
                                    "absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                                    "bg-gradient-to-r from-gray-100 to-gray-50",
                                    "dark:from-zinc-800/60 dark:to-zinc-900/40",
                                  )}
                                />

                                {menu.icon && (
                                  <menu.icon
                                    className={cn(
                                      "h-5 w-5 transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] relative z-10",
                                      "text-gray-500 group-hover:text-gray-700 group-hover:scale-110",
                                      "dark:text-zinc-500 dark:group-hover:text-zinc-300",
                                    )}
                                  />
                                )}

                                {!isCollapsed && (
                                  <>
                                    <span
                                      className={cn(
                                        "flex-1 text-left text-[14px] font-medium transition-all duration-500 relative z-10",
                                        "text-gray-600 group-hover:text-gray-900",
                                        "dark:text-zinc-400 dark:group-hover:text-zinc-200",
                                      )}
                                    >
                                      {menu.label}
                                    </span>
                                    <div
                                      className={cn(
                                        "transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] relative z-10",
                                        openMenus[menu.label]
                                          ? "rotate-180"
                                          : "rotate-0",
                                      )}
                                    >
                                      <ChevronDown
                                        className={cn(
                                          "h-4 w-4 transition-colors duration-500",
                                          "text-gray-400 group-hover:text-gray-600",
                                          "dark:text-zinc-600 dark:group-hover:text-zinc-400",
                                        )}
                                      />
                                    </div>
                                  </>
                                )}
                              </button>
                            ) : (
                              <Link
                                to={menu.href}
                                onClick={onClose}
                                className={cn(
                                  "w-full flex items-center gap-3 py-3 rounded-xl transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group relative overflow-hidden",
                                  isCollapsed ? "justify-center px-0" : "px-4",
                                )}
                              >
                                {isMenuActive && (
                                  <div
                                    className={cn(
                                      "absolute inset-0 rounded-xl",
                                      "bg-gradient-to-r from-emerald-500/10 via-emerald-400/5 to-transparent",
                                      "dark:from-emerald-500/20 dark:via-emerald-600/10 dark:to-transparent",
                                      "shadow-sm dark:shadow-emerald-500/5",
                                    )}
                                  />
                                )}

                                {!isMenuActive && (
                                  <div
                                    className={cn(
                                      "absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                                      "bg-gradient-to-r from-gray-100 to-gray-50",
                                      "dark:from-zinc-800/60 dark:to-zinc-900/40",
                                    )}
                                  />
                                )}

                                {isMenuActive && (
                                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-10 bg-gradient-to-b from-emerald-500 via-emerald-600 to-emerald-700 rounded-r-full dark:from-emerald-400 dark:via-emerald-500 dark:to-emerald-600" />
                                )}

                                {menu.icon && (
                                  <menu.icon
                                    className={cn(
                                      "h-5 w-5 transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] relative z-10",
                                      isMenuActive
                                        ? "text-emerald-600 scale-110 dark:text-emerald-400"
                                        : "text-gray-500 group-hover:text-gray-700 group-hover:scale-110 dark:text-zinc-500 dark:group-hover:text-zinc-300",
                                    )}
                                  />
                                )}

                                {!isCollapsed && (
                                  <span
                                    className={cn(
                                      "flex-1 text-left text-[14px] transition-all duration-500 relative z-10",
                                      isMenuActive
                                        ? "font-bold text-emerald-700 dark:text-emerald-400"
                                        : "font-medium text-gray-600 group-hover:text-gray-900 dark:text-zinc-400 dark:group-hover:text-zinc-200",
                                    )}
                                  >
                                    {menu.label}
                                  </span>
                                )}
                              </Link>
                            )}

                            {menu.children &&
                              openMenus[menu.label] &&
                              !isCollapsed && (
                                <ul className="ml-6 mt-2 space-y-1 pl-4 border-l-2 border-gray-200 animate-slideDown dark:border-zinc-800/60">
                                  {menu.children.map((child) => {
                                    const isChildActive = isActive(child.href);

                                    return (
                                      <li key={child.label}>
                                        <Link
                                          to={child.href}
                                          onClick={onClose}
                                          className={cn(
                                            "flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group relative overflow-hidden",
                                          )}
                                        >
                                          {isChildActive && (
                                            <div
                                              className={cn(
                                                "absolute inset-0 rounded-xl",
                                                "bg-gradient-to-r from-emerald-500/10 via-emerald-400/5 to-transparent",
                                                "dark:from-emerald-500/20 dark:via-emerald-600/10 dark:to-transparent",
                                                "shadow-sm dark:shadow-emerald-500/5",
                                              )}
                                            />
                                          )}

                                          {!isChildActive && (
                                            <div
                                              className={cn(
                                                "absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                                                "bg-gradient-to-r from-gray-100/60 to-transparent",
                                                "dark:from-zinc-800/40 dark:to-transparent",
                                              )}
                                            />
                                          )}

                                          {isChildActive && (
                                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-emerald-500 via-emerald-600 to-emerald-700 rounded-r-full dark:from-emerald-400 dark:via-emerald-500 dark:to-emerald-600" />
                                          )}

                                          {child.icon && (
                                            <child.icon
                                              className={cn(
                                                "h-4 w-4 transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] relative z-10",
                                                isChildActive
                                                  ? "text-emerald-600 scale-110 dark:text-emerald-400"
                                                  : "text-gray-500 group-hover:text-gray-700 group-hover:scale-110 dark:text-zinc-500 dark:group-hover:text-zinc-300",
                                              )}
                                            />
                                          )}

                                          <span
                                            className={cn(
                                              "text-[13px] transition-all duration-500 relative z-10",
                                              isChildActive
                                                ? "font-bold text-emerald-700 dark:text-emerald-400"
                                                : "font-medium text-gray-600 group-hover:text-gray-900 dark:text-zinc-400 dark:group-hover:text-zinc-200",
                                            )}
                                          >
                                            {child.label}
                                          </span>
                                        </Link>
                                      </li>
                                    );
                                  })}
                                </ul>
                              )}
                          </div>
                        </Tooltip>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ),
          )}
        </nav>
      </aside>

      <style jsx global>{`
        @keyframes slideDown {
          0% {
            opacity: 0;
            transform: translateY(-8px);
            max-height: 0;
          }
          100% {
            opacity: 1;
            transform: translateY(0);
            max-height: 500px;
          }
        }

        .animate-slideDown {
          animation: slideDown 0.5s cubic-bezier(0.19, 1, 0.22, 1);
        }

        .scrollbar-hide::-webkit-scrollbar {
          width: 4px;
        }

        .scrollbar-hide::-webkit-scrollbar-track {
          background: transparent;
        }

        .scrollbar-hide::-webkit-scrollbar-thumb {
          background: #e5e7eb;
          border-radius: 2px;
        }

        .dark .scrollbar-hide::-webkit-scrollbar-thumb {
          background: #27272a;
        }

        .scrollbar-hide::-webkit-scrollbar-thumb:hover {
          background: #d1d5db;
        }

        .dark .scrollbar-hide::-webkit-scrollbar-thumb:hover {
          background: #3f3f46;
        }

        .scrollbar-hide {
          scrollbar-width: thin;
          scrollbar-color: #e5e7eb transparent;
        }

        .dark .scrollbar-hide {
          scrollbar-color: #27272a transparent;
        }
      `}</style>
    </>
  );
};

export default SidebarLayout;
