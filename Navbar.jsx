import { Bell, Search, Menu, X } from "lucide-react";
import { useState } from "react";
import { useTaskStore } from "../store/taskStore";
import { Link } from "react-router-dom";

const Navbar = ({ menuOpen, setMenuOpen }) => {
  const { tasks } = useTaskStore();

  const [search, setSearch] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-4 md:px-6">

      {/* Left */}
      <div className="flex items-center gap-3">

        {/* Mobile Menu */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Search */}
        <div className="relative hidden sm:block">
          <div className="flex items-center gap-3 bg-slate-100 px-4 py-2 rounded-lg w-64 md:w-80">
            <Search
              size={18}
              className="text-slate-500"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks..."
              className="bg-transparent outline-none w-full text-sm"
            />
          </div>

          {/* Search Results */}
          {search && (
            <div className="absolute top-12 left-0 w-full bg-white border border-slate-200 rounded-xl shadow-lg z-50 overflow-hidden">

              {filteredTasks.length === 0 ? (
                <p className="p-4 text-sm text-slate-500">
                  No tasks found.
                </p>
              ) : (
                filteredTasks.slice(0, 5).map((task) => (
                  <Link
                    key={task.id}
                    to="/tasks"
                    onClick={() => setSearch("")}
                    className="block px-4 py-3 hover:bg-slate-50 border-b last:border-b-0"
                  >
                    <p className="text-sm font-medium text-slate-700">
                      {task.title}
                    </p>

                    <p className="text-xs text-slate-400 mt-1">
                      {task.status}
                    </p>
                  </Link>
                ))
              )}

            </div>
          )}
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-5">

        {/* Notification */}
        <div className="relative">
          <button
            onClick={() =>
              setShowNotifications(!showNotifications)
            }
            className="relative p-2 rounded-lg hover:bg-slate-100"
          >
            <Bell
              size={21}
              className="text-slate-600"
            />

            {tasks.length > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            )}
          </button>

          {/* Notification Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 top-12 w-72 bg-white border border-slate-200 rounded-xl shadow-lg z-50 p-4">

              <h3 className="font-semibold text-slate-800">
                Notifications
              </h3>

              <div className="mt-3">
                {tasks.length === 0 ? (
                  <p className="text-sm text-slate-500">
                    No new notifications.
                  </p>
                ) : (
                  <div className="text-sm text-slate-600">
                    You have{" "}
                    <span className="font-semibold text-indigo-600">
                      {tasks.length}
                    </span>{" "}
                    task{tasks.length > 1 ? "s" : ""} in TaskFlow.
                  </div>
                )}
              </div>

            </div>
          )}
        </div>

        {/* Profile */}
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-indigo-500 flex items-center justify-center text-white font-semibold">
            N
          </div>

          <span className="hidden sm:block font-medium text-slate-700">
            Nancy
          </span>
        </div>

      </div>
    </header>
  );
};

export default Navbar;