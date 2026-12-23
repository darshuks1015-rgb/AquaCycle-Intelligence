import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  BarChart3,
  Bot,
  FileText,
  //Settings,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Analytics",
    path: "/dashboard/analytics",
    icon: BarChart3,
  },
  {
    name: "AI Assistant",
    path: "/dashboard/ai",
    icon: Bot,
  },
  {
    name: "Reports",
    path: "/dashboard/reports",
    icon: FileText,
  },
  // {
  //   name: "Settings",
  //   path: "/dashboard/settings",
  //   icon: Settings,
  // },
];

export default function Sidebar() {
  return (
    <aside className="w-72 bg-white border-r border-slate-200 flex flex-col">

      {/* Logo */}
      <div className="p-6 border-b">
        <h1 className="text-2xl font-bold text-blue-600">
          AquaSense AI
        </h1>

        <p className="text-sm text-slate-500 mt-1">
          Water Monitoring
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/dashboard"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 transition-all ${isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-600 hover:bg-slate-100"
                }`
              }
            >
              <Icon size={20} />

              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* System Status */}
      <div className="border-t p-5">
        <div className="rounded-xl bg-green-50 p-4">
          <h2 className="font-semibold">
            System Status
          </h2>

          <p className="mt-2 text-green-600">
            🟢 All Systems Online
          </p>
        </div>
      </div>

    </aside>
  );
}