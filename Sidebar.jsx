import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  Users,
  Settings,
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";

const Sidebar = ({ menuOpen, setMenuOpen }) => {
  const location = useLocation();

  const navItems = [
    {
      name: "Dashboard",
      path: "/",
      icon: LayoutDashboard,
    },
    {
      name: "Projects",
      path: "/projects",
      icon: FolderKanban,
    },
    {
      name: "Tasks",
      path: "/tasks",
      icon: CheckSquare,
    },
    {
      name: "Team",
      path: "/team",
      icon: Users,
    },
    {
      name: "Settings",
      path: "/settings",
      icon: Settings,
    },
  ];

  return (
    <aside
      className={`fixed md:static z-50 w-64 min-h-screen bg-slate-900 text-white p-5 transition-transform duration-300 ${
        menuOpen
          ? "translate-x-0"
          : "-translate-x-full md:translate-x-0"
      }`}
    >
      {/* Logo */}
      <div className="mb-10">
        <h1 className="text-2xl font-bold tracking-tight">
          TaskFlow
        </h1>

        <p className="text-xs text-slate-400 mt-1">
          Project Management
        </p>
      </div>

      {/* Navigation */}
      <nav className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                active
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/30"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Card */}
      <div className="absolute bottom-5 left-5 right-5 bg-slate-800 rounded-xl p-4">
        <p className="text-sm font-medium">
          Stay organized ✨
        </p>

        <p className="text-xs text-slate-400 mt-1">
          Manage your work efficiently.
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;