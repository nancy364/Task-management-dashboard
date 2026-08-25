import { useState } from "react";
import { User, Bell, Palette, Save } from "lucide-react";

const Settings = () => {
  const [name, setName] = useState("Nancy Jha");
  const [email, setEmail] = useState("nancy@example.com");
  const [notifications, setNotifications] = useState(true);

  const handleSave = (e) => {
    e.preventDefault();
    alert("Settings saved successfully!");
  };

  return (
    <div>
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-slate-800">
          Settings
        </h2>

        <p className="text-slate-500 mt-2">
          Manage your account and application preferences.
        </p>
      </div>

      <div className="mt-8 max-w-3xl space-y-6">
        {/* Profile */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-indigo-50 rounded-lg">
              <User className="text-indigo-600" size={20} />
            </div>

            <div>
              <h3 className="font-semibold text-lg text-slate-800">
                Profile
              </h3>

              <p className="text-sm text-slate-500">
                Update your personal information.
              </p>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-5">
            <div>
              <label className="text-sm font-medium text-slate-700">
                Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full mt-1 border border-slate-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700">
                Email
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full mt-1 border border-slate-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <button
              type="submit"
              className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-lg hover:bg-indigo-700"
            >
              <Save size={18} />
              Save Changes
            </button>
          </form>
        </div>

        {/* Notifications */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-50 rounded-lg">
              <Bell className="text-indigo-600" size={20} />
            </div>

            <div>
              <h3 className="font-semibold text-lg text-slate-800">
                Notifications
              </h3>

              <p className="text-sm text-slate-500">
                Receive notifications about your tasks.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between mt-6">
            <span className="text-slate-700">
              Enable notifications
            </span>

            <button
              onClick={() => setNotifications(!notifications)}
              className={`w-12 h-6 rounded-full relative transition ${
                notifications
                  ? "bg-indigo-600"
                  : "bg-slate-300"
              }`}
            >
              <span
                className={`absolute top-1 w-4 h-4 bg-white rounded-full transition ${
                  notifications
                    ? "left-7"
                    : "left-1"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Appearance */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-50 rounded-lg">
              <Palette
                className="text-indigo-600"
                size={20}
              />
            </div>

            <div>
              <h3 className="font-semibold text-lg text-slate-800">
                Appearance
              </h3>

              <p className="text-sm text-slate-500">
                Customize the look of your dashboard.
              </p>
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <button className="px-4 py-2 rounded-lg bg-indigo-600 text-white">
              Light
            </button>

            <button className="px-4 py-2 rounded-lg bg-slate-100 text-slate-700">
              Dark
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;