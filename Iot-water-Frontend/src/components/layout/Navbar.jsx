import { Bell, Search, Sun } from "lucide-react";

export default function Navbar() {
  return (
    <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between">
      <div>
        <h2 className="text-2xl font-bold">
          Dashboard
        </h2>

        <p className="text-slate-500">
          AI Powered Water Quality Monitoring
        </p>
      </div>

      <div className="flex items-center gap-5">
        <Search className="cursor-pointer" />

        <Bell className="cursor-pointer" />

        <Sun className="cursor-pointer" />

        <img
          src="https://i.pravatar.cc/40"
          className="rounded-full"
          alt="Profile"
        />
      </div>
    </header>
  );
}