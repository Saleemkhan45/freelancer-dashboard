import { NavLink } from "react-router-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  CheckSquare,
  DollarSign,
  Settings,
  LogOut,
  Menu,
  User,
  X,
} from "lucide-react";

const links = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Clients", path: "/clients", icon: Users },
  { name: "Tasks", path: "/tasks", icon: CheckSquare },
  { name: "Income", path: "/income", icon: DollarSign },
  { name: "Settings", path: "/settings", icon: Settings },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openProfile, setOpenProfile] = useState(false);
  const [avatar, setAvatar] = useState(null);

  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];
    if (file) setAvatar(URL.createObjectURL(file));
  };

  /* ---------------- Sidebar Content ---------------- */
  const SidebarContent = ({ isMobile = false }) => (
    <motion.aside
  animate={{ width: collapsed ? 80 : 260 }}
  className="max-w-full bg-black/80 backdrop-blur-xl border-r border-white/10 h-full flex flex-col p-5 text-white"
>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        {!collapsed && <h2 className="text-xl font-bold">Freelancer</h2>}

        {!isMobile && (
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-2 rounded-lg hover:bg-white/10"
          >
            <Menu size={20} />
          </button>
        )}
      </div>

      {/* Profile */}
      <div className="relative mb-8">
        <div
          onClick={() => setOpenProfile(!openProfile)}
          className="flex items-center gap-3 cursor-pointer"
        >
          <label>
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={handleAvatarUpload}
            />
            {avatar ? (
              <img
                src={avatar}
                className="w-11 h-11 rounded-full object-cover border border-white/20"
              />
            ) : (
              <div className="w-11 h-11 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center font-bold">
                S
              </div>
            )}
          </label>

          {!collapsed && (
            <div>
              <h3 className="font-semibold">Saleem Khan</h3>
              <p className="text-sm text-gray-400">Freelancer</p>
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <AnimatePresence>
          {openProfile && !collapsed && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute left-0 mt-3 w-full bg-black border border-white/10 rounded-xl overflow-hidden z-10"
            >
              <button className="flex gap-3 px-4 py-3 hover:bg-white/10 w-full">
                <User size={18} /> Edit Profile
              </button>
              <button className="flex gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 w-full">
                <LogOut size={18} /> Logout
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        {links.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={name}
            to={path}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-4 px-4 py-3 rounded-xl transition
              ${
                isActive
                  ? "bg-blue-600 shadow-lg"
                  : "hover:bg-white/10"
              }`
            }
          >
            <Icon size={22} />
            {!collapsed && <span>{name}</span>}
          </NavLink>
        ))}
      </nav>
    </motion.aside>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-black text-white"
      >
        <Menu size={22} />
      </button>

      {/* Desktop Sidebar */}
      <div className="hidden md:block min-h-screen">
        <SidebarContent />
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/50 z-40"
            />

            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              className="fixed top-0 left-0 z-50 h-full w-[260px]"
            >
              <button
                onClick={() => setMobileOpen(false)}
                className="absolute top-4 right-4 text-white"
              >
                <X />
              </button>

              <SidebarContent isMobile />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
