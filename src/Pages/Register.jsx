import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import authStore from "../Store/authStore";
import toastStore from "../Store/toastStore";



export default function Register() {
  const navigate = useNavigate();
  const { login, isAuth } = authStore();
  const { showToast } = toastStore();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  // 🔒 Block register page if already logged in
  useEffect(() => {
    if (isAuth) {
      navigate("/", { replace: true });
    }
  }, [isAuth, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || form.password.length < 6) {
  showToast("Fill all fields (password min 6 chars)", "warning");
  return;
}

    // ✅ Save full user profile
    login({
  name: form.name,
  email: form.email,
  role: "user",
});

   showToast("Account created successfully 🎉");
    navigate("/", { replace: true });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black to-gray-900 px-4">
      <div className="bg-white/10 backdrop-blur-xl p-6 sm:p-8 rounded-2xl shadow-xl w-full max-w-[90%] sm:max-w-md text-white">

        <h1 className="text-3xl font-bold mb-2">
          Create Account 🚀
        </h1>
        <p className="text-gray-400 mb-6">
          Start managing your freelance work
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            placeholder="Full Name"
            className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:outline-none"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:outline-none"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Password (min 6 chars)"
            className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:outline-none"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <button className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 transition font-semibold">
            Register
          </button>
        </form>

        <p className="text-sm text-gray-400 mt-6 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-400 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
