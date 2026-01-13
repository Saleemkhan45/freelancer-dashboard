import { useLocation } from "react-router-dom";
import { Bell, Search } from "lucide-react";
import { Breadcrumb } from "./Breadcrumb";

const titles = {
  "/": "Dashboard",
  "/clients": "Clients",
  "/tasks": "Tasks",
  "/income": "Income",
  "/settings": "Settings",
};

export default function Navbar() {
  const location = useLocation();
  const title = titles[location.pathname] || "Dashboard";

  return (
    <header className="sticky top-0 z-30 h-14 sm:h-16 bg-white/70 backdrop-blur-xl border-b border-gray-200">
      <div className="h-full flex items-center justify-between px-4 sm:px-6">

        {/* LEFT */}
        <div className="flex items-center gap-4">
          {/* spacer for mobile sidebar button */}
          <div className="w-10 md:hidden" />

          {/* TITLE + BREADCRUMB */}
          <div className="flex flex-col leading-tight">
            <h1 className="text-lg sm:text-xl font-semibold tracking-tight text-gray-900">
              {title}
            </h1>

            {/* ✅ Animated Breadcrumb (desktop only) */}
            <div className="hidden sm:block">
              <Breadcrumb />
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-3">
          
          {/* Search */}
          <button className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm bg-gray-100 hover:bg-gray-200 transition">
            <Search size={16} />
            Search
          </button>

          {/* Notifications */}
          <button className="relative p-2 rounded-lg hover:bg-gray-100 transition">
            <Bell size={18} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          {/* Profile */}
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold text-sm">
            S
          </div>
        </div>

      </div>
    </header>
  );
}
