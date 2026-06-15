import { useState } from "react";
import { FaUserShield, FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  setError("");

  if (!form.username.trim()) {
    return setError("Username is required");
  }

  if (!form.password.trim()) {
    return setError("Password is required");
  }

  try {
    setLoading(true);

    const response = await fetch(
      "http://localhost:5000/api/auth/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: form.username,
          password: form.password,
        }),
      }
    );

    const data = await response.json();

    if (!data.success) {
      setError(data.message);
      return;
    }

    localStorage.setItem(
      "adminToken",
      data.token
    );

    navigate("/admin/dashboard");

  } catch (error) {
    setError("Server Error");
  } finally {
    setLoading(false);
  }
};

  return (
    <>
      <Navbar />
      <div className="min-h-screen py-23 flex items-center justify-center bg-linear-to-br from-primary via-base to-primary px-4 relative overflow-hidden">

      {/* Glow */}
      <div className="absolute w-96 h-96  bg-indigo-600/20 blur-[120px] rounded-full top-0 left-0" />
      <div className="absolute w-96 h-96 bg-purple-600/20 blur-[120px] rounded-full bottom-0 right-0" />

      <div className="relative w-full max-w-md">

        <div className="backdrop-blur-xl  font-display bg-white/10 border border-white/10 rounded-3xl shadow-2xl p-4">

          {/* Logo */}
          <div className="flex justify-center mb-6">

            <div className="w-20 h-20 rounded-2xl bg-primary flex items-center justify-center">

              <FaUserShield
                size={35}
                className="text-white"
              />

            </div>

          </div>

          <h1 className="text-3xl font-bold text-center text-white">
            Admin Portal
          </h1>

          <p className="text-center text-gray-300 mt-2 mb-8">
            Secure Dashboard Access
          </p>

          {error && (
            <div className="mb-4 bg-red-500/20 border border-red-500/30 text-red-300 text-sm p-3 rounded-xl">
              {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            {/* Username */}
            <div>

              <label className="block text-gray-300 mb-2 text-sm">
                Username
              </label>

              <input
                type="text"
                name="username"
                value={form.username}
                onChange={handleChange}
                placeholder="Enter username"
                className="w-full bg-white border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-400 outline-none focus:border-indigo-500"
              />

            </div>

            {/* Password */}
            <div>

              <label className="block text-gray-300 mb-2 text-sm">
                Password
              </label>

              <div className="relative">

                <input
                  type={showPass ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter password"
                  className="w-full bg-white border border-white/10 rounded-xl px-4 py-3 text-black placeholder:text-gray-400 outline-none focus:border-indigo-500"
                />

                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  {showPass ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </button>

              </div>

            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-primary hover:bg-base text-white font-semibold transition"
            >
              {loading
                ? "Signing In..."
                : "Login to Dashboard"}
            </button>

          </form>

          <p className="text-center text-xs text-white/40 mt-8">
            Authorized Administrators Only
          </p>

        </div>

      </div>

    </div>
    <Footer/>
    </>
  );
}