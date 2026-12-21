import { useState } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  LuChevronsLeft,
  LuLayoutDashboard,
  LuLogOut,
  LuSettings,
  LuTicket,
  LuUsersRound,
} from "react-icons/lu";
import MainContent from "./MainContent";
import LogoutConfirmModal from "../components/ui/logoutConfirmModal";
import logo from "../assets/logo.png";
import { useAuth } from "../Hooks/useAuth";
import { canManageTeam } from "../utils/AuthUtil";
import { getLocalStorage, setLocalStorage } from "../Hooks/useLocalStorage";

const COLLAPSED_KEY = "stsystem_sidebar_collapsed";

const isActivePath = (pathname, path) =>
  path === "/" ? pathname === "/" : pathname.startsWith(path);

function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
    >
      Skip to content
    </a>
  );
}

function NavItem({ item, active, collapsed }) {
  const Icon = item.icon;
  return (
    <Link
      to={item.path}
      aria-current={active ? "page" : undefined}
      aria-label={collapsed ? item.label : undefined}
      title={collapsed ? item.label : undefined}
      className={`nav-item group relative flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium ${
        collapsed ? "justify-center px-0" : ""
      } ${
        active
          ? "bg-gray-950 text-white dark:bg-white dark:text-gray-950"
          : "text-gray-600 hover:bg-gray-100 hover:text-gray-950 dark:text-gray-400 dark:hover:bg-gray-800/70 dark:hover:text-white"
      }`}
    >
      <Icon
        size={17}
        aria-hidden="true"
        className="shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
      />
      {!collapsed && <span className="truncate">{item.label}</span>}
    </Link>
  );
}

export default function SideBar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(() => getLocalStorage(COLLAPSED_KEY) === true);
  const [openLogoutConfirm, setOpenLogoutConfirm] = useState(false);

  if (location.pathname === "/login") {
    return (
      <>
        <SkipLink />
        <MainContent />
      </>
    );
  }

  const menuItems = [
    { icon: LuLayoutDashboard, label: "Dashboard", path: "/" },
    { icon: LuTicket, label: "Tickets", path: "/tickets" },
    ...(canManageTeam(user)
      ? [{ icon: LuUsersRound, label: "Team", path: "/team" }]
      : []),
  ];
  const settingsItem = { icon: LuSettings, label: "Settings", path: "/settings" };

  const toggleCollapsed = () => {
    setCollapsed((value) => {
      setLocalStorage(COLLAPSED_KEY, !value);
      return !value;
    });
  };

  const handleLogout = () => {
    setOpenLogoutConfirm(false);
    toast.success("Signed out");
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="flex h-dvh">
      <SkipLink />

      {/* Desktop and tablet sidebar */}
      <aside
        aria-label="Primary"
        className={`${
          collapsed ? "w-16" : "w-56"
        } hidden h-full shrink-0 flex-col border-r border-gray-200 bg-white transition-[width] duration-300 ease-out md:flex dark:border-gray-800 dark:bg-gray-950`}
      >
        <div
          className={`flex h-16 items-center gap-2.5 border-b border-gray-100 px-3 dark:border-gray-800 ${
            collapsed ? "justify-center" : ""
          }`}
        >
          <Link
            to="/"
            aria-label="STSystem home"
            className="flex min-w-0 items-center gap-2.5 rounded-lg"
          >
            <img src={logo} alt="" width="32" height="32" className="h-8 w-8 shrink-0" />
            {!collapsed && (
              <span className="truncate text-[15px] font-semibold tracking-tight text-gray-950 dark:text-white">
                STSystem
              </span>
            )}
          </Link>
        </div>

        <nav aria-label="Main" className="flex flex-1 flex-col gap-1 p-3">
          {menuItems.map((item) => (
            <NavItem
              key={item.path}
              item={item}
              collapsed={collapsed}
              active={isActivePath(location.pathname, item.path)}
            />
          ))}
        </nav>

        <div className="flex flex-col gap-1 border-t border-gray-100 p-3 dark:border-gray-800">
          <NavItem
            item={settingsItem}
            collapsed={collapsed}
            active={isActivePath(location.pathname, settingsItem.path)}
          />
          <button
            type="button"
            onClick={() => setOpenLogoutConfirm(true)}
            aria-label={collapsed ? "Sign out" : undefined}
            title={collapsed ? "Sign out" : undefined}
            className={`nav-item group flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium text-gray-600 hover:bg-red-50 hover:text-red-700 dark:text-gray-400 dark:hover:bg-red-500/10 dark:hover:text-red-300 ${
              collapsed ? "justify-center px-0" : ""
            }`}
          >
            <LuLogOut
              size={17}
              aria-hidden="true"
              className="shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
            />
            {!collapsed && <span>Sign out</span>}
          </button>
          <button
            type="button"
            onClick={toggleCollapsed}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!collapsed}
            className={`nav-item mt-1 flex h-9 items-center gap-3 rounded-lg px-3 text-xs font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800/70 dark:hover:text-white ${
              collapsed ? "justify-center px-0" : ""
            }`}
          >
            <LuChevronsLeft
              size={16}
              aria-hidden="true"
              className={`shrink-0 transition-transform duration-300 ease-out ${collapsed ? "rotate-180" : ""}`}
            />
            {!collapsed && <span>Collapse</span>}
          </button>
        </div>
      </aside>

      <main
        id="main"
        tabIndex={-1}
        className="app-scroll h-full min-w-0 flex-1 overflow-auto bg-[#f6f7f9] pb-[calc(4rem+env(safe-area-inset-bottom))] outline-none md:pb-0 dark:bg-[#0f141b]"
      >
        <MainContent />
      </main>

      {/* Phone tab bar */}
      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden dark:border-gray-800 dark:bg-gray-950/95"
      >
        <ul className="flex">
          {[...menuItems, settingsItem].map((item) => {
            const active = isActivePath(location.pathname, item.path);
            const Icon = item.icon;
            return (
              <li key={item.path} className="flex-1">
                <Link
                  to={item.path}
                  aria-current={active ? "page" : undefined}
                  className={`flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors active:scale-95 ${
                    active
                      ? "text-blue-700 dark:text-blue-300"
                      : "text-gray-600 dark:text-gray-400"
                  }`}
                >
                  <span
                    className={`flex h-7 w-12 items-center justify-center rounded-full transition-colors ${
                      active ? "bg-blue-50 dark:bg-blue-500/15" : ""
                    }`}
                  >
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {openLogoutConfirm && (
        <LogoutConfirmModal
          isOpen={openLogoutConfirm}
          onCancel={() => setOpenLogoutConfirm(false)}
          submit={handleLogout}
        />
      )}
    </div>
  );
}
