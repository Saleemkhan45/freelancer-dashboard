import { useState } from "react";
import profileStore from "../Store/profileStore";
import authStore from "../Store/authStore";
import { Camera, Save, Shield, LogOut } from "lucide-react";

export default function Settings() {
  const { profile, updateProfile } = profileStore();
  const { logout } = authStore();

  const [form, setForm] = useState(profile);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setForm({
        ...form,
        avatar: URL.createObjectURL(file),
      });
    }
  };

  const saveProfile = () => {
    updateProfile(form);
    alert("Profile updated successfully");
  };

  const updatePassword = () => {
    if (password.length < 6) return alert("Password too short");
    if (password !== confirm) return alert("Passwords do not match");
    alert("Password updated (demo)");
    setPassword("");
    setConfirm("");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10">

      {/* PAGE HEADER */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-500 mt-1">
          Manage your account and security
        </p>
      </div>

      {/* PROFILE CARD */}
      <div className="bg-white rounded-2xl border shadow-sm p-6 space-y-6">
        <h2 className="text-lg font-semibold">Profile Information</h2>

        <div className="flex items-center gap-6">
          {/* Avatar */}
          <label className="relative cursor-pointer group">
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={handleAvatarUpload}
            />

            {form.avatar ? (
              <img
                src={form.avatar}
                className="w-24 h-24 rounded-full object-cover border"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white text-3xl font-bold">
                {form.name?.charAt(0)}
              </div>
            )}

            <div className="absolute inset-0 rounded-full bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
              <Camera className="text-white" />
            </div>
          </label>

          {/* Inputs */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-500">Full Name</label>
              <input
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                className="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="text-sm text-gray-500">Role</label>
              <input
                value={form.role}
                onChange={(e) =>
                  setForm({ ...form, role: e.target.value })
                }
                className="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-sm text-gray-500">Email</label>
              <input
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                className="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>
        </div>

        <button
          onClick={saveProfile}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition"
        >
          <Save size={18} /> Save Changes
        </button>
      </div>

      {/* SECURITY CARD */}
      <div className="bg-white rounded-2xl border shadow-sm p-6 space-y-4">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <Shield size={20} /> Account Security
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="password"
            placeholder="New Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-gray-900 outline-none"
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-gray-900 outline-none"
          />
        </div>

        <button
          onClick={updatePassword}
          className="px-5 py-2.5 bg-gray-900 hover:bg-black text-white rounded-xl transition"
        >
          Update Password
        </button>
      </div>

      {/* LOGOUT */}
      <button
        onClick={logout}
        className="w-full flex items-center justify-center gap-2 py-3 bg-red-600 hover:bg-red-700 text-white rounded-2xl transition"
      >
        <LogOut /> Logout
      </button>

    </div>
  );
}
