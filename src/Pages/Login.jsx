import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import authStore from "../Store/authStore";
import toastStore from "../Store/toastStore";



export default function Login() {
  const navigate = useNavigate();
  const { login, isAuth } = authStore();
  const { showToast } = toastStore();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // 🔒 Redirect if already logged in
  useEffect(() => {
    if (isAuth) {
      navigate("/", { replace: true });
    }
  }, [isAuth, navigate]);

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      showToast("Please fill all fields", "warning");
      return;
    }

    login({
      email,
      role: "admin",
    });

  showToast("Login successful 🎉");
  navigate("/", { replace: true });
};

return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-black px-4">
      <div className="bg-white/10 backdrop-blur-xl p-6 sm:p-8 rounded-2xl shadow-xl w-full max-w-[90%] sm:max-w-md text-white">
        
        <h1 className="text-3xl font-bold mb-2">
          Welcome Back 👋
        </h1>
        <p className="text-gray-400 mb-6">
          Login to your dashboard
        </p>

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:outline-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 transition font-semibold">
            Login
          </button>
        </form>

        <p className="text-sm text-gray-400 mt-6 text-center">
          Don’t have an account?{" "}
          <Link to="/register" className="text-blue-400 hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
