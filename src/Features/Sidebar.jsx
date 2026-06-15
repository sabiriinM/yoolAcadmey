import { useState } from "react";
import {
  FaHome,
  FaEnvelope,
  FaChartLine,
  FaCog,
  FaSignOutAlt,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";

const navItems = [
  {
    name: "Dashboard",
    path: "/admin/dashboard",
    icon: <FaHome />,
  },
  {
    name: "Messages",
    path: "/admin/messages",
    icon: <FaEnvelope />,
    badge: 4,
  },
  {
    name: "Analytics",
    path: "/admin/analytics",
    icon: <FaChartLine />,
  },
  {
    name: "Settings",
    path: "/admin/settings",
    icon: <FaCog />,
  },
];

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 h-16 bg-white dark:bg-slate-900 border-b dark:border-slate-800 flex items-center justify-between px-4">
        <h1 className="font-bold text-lg text-indigo-600">
          Admin Panel
        </h1>

        <button
          onClick={() => setOpen(true)}
          className="text-2xl"
        >
          <FaBars />
        </button>
      </div>

      {/* Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
        fixed top-0 left-0 z-50
        h-screen w-72
        bg-white dark:bg-slate-900
        border-r dark:border-slate-800
        shadow-xl

        transform transition-transform duration-300

        ${
          open
            ? "translate-x-0"
            : "-translate-x-full"
        }

        lg:translate-x-0
        lg:z-30
        `}
      >
        {/* Mobile Close */}
        <div className="lg:hidden flex justify-end p-4">
          <button
            onClick={() => setOpen(false)}
            className="text-2xl"
          >
            <FaTimes />
          </button>
        </div>

        {/* Logo */}
        <div className="px-6 pb-6 border-b dark:border-slate-800">
          <h1 className="text-2xl font-bold text-indigo-600">
            Admin Panel
          </h1>

          <p className="text-sm text-gray-500">
            Management Dashboard
          </p>
        </div>

        {/* User */}
        <div className="m-4 p-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white text-indigo-600 flex items-center justify-center font-bold">
              A
            </div>

            <div>
              <h3 className="font-semibold">
                Admin
              </h3>

              <p className="text-xs text-indigo-100">
                Super Admin
              </p>
            </div>
          </div>
        </div>

        {/* Menu */}
        <nav className="px-4">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-3 rounded-xl mb-2 transition-all ${
                  isActive
                    ? "bg-linear-to-r from-indigo-500 to-purple-600 text-white"
                    : "hover:bg-gray-100 dark:hover:bg-slate-800"
                }`
              }
            >
              {item.icon}

              <span>{item.name}</span>

              {item.badge && (
                <span className="ml-auto bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="absolute bottom-4 left-0 w-full px-4">
          <NavLink to="/">
            <button className="w-full flex items-center justify-center gap-3 py-3 rounded-xl bg-red-50 text-red-600 hover:bg-red-100">
              <FaSignOutAlt />
              Sign Out
            </button>
          </NavLink>
        </div>
      </aside>
    </>
  );
}