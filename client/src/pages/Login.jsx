import React from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import posthog from '../posthog';
import * as Sentry from "@sentry/react";
import { logError } from "../utils/logError";

function Login() {

  const navigate = useNavigate();
  console.log(import.meta.env.VITE_BACKEND_API_URL)
  const [formData, setFormData] = React.useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = React.useState(false);

  const [error, setError] = React.useState("");


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);

    setError("");

    try {

      const res = await api.post(
        "/auth/login",
        formData
      );

      localStorage.setItem(
        "token",
        res.data.token
      );
      posthog.identify(
        res.data.user._id,
        {
          email: res.data.user.email,
          username: res.data.user.username,
        }
      );
      Sentry.setUser({
        id: res.data.user._id,
        email: res.data.user.email,
        username: res.data.user.username,
      });
      posthog.capture("user_logged_in");
      navigate("/dashboard");

    } catch (err) {

      console.error(err);
      logError(err, {
        section: "login",
        email: formData.email,
      });
      setError(
        err.response?.data?.msg ||
        "Login failed"
      );

    } finally {

      setLoading(false);
    }
  };


  return (
    <div className="min-h-screen bg-[#0b0f19] flex items-center justify-center px-6">

      {/* LOGIN CARD */}
      <div className="w-full max-w-md bg-[#111827] border border-gray-800 rounded-3xl p-8 shadow-2xl">

        {/* HEADER */}
        <div className="text-center mb-8">

          <h1 className="text-4xl font-bold text-white">
            Welcome Back
          </h1>

          <p className="text-gray-400 mt-3">
            Login to continue your journey 
          </p>

        </div>


        {/* ERROR */}
        {error && (
          <div className="bg-red-500/10 border border-red-500 text-red-400 px-4 py-3 rounded-xl mb-6">
            {error}
          </div>
        )}


        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* EMAIL */}
          <div>

            <label className="text-sm text-gray-400 block mb-2">
              Email
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-[#1f2937] border border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-white px-4 py-3 rounded-2xl outline-none transition-all"
              required
            />

          </div>


          {/* PASSWORD */}
          <div>

            <label className="text-sm text-gray-400 block mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              className="w-full bg-[#1f2937] border border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-white px-4 py-3 rounded-2xl outline-none transition-all"
              required
            />

          </div>


          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold py-3 rounded-2xl transition-all duration-300"
          >

            {loading
              ? "Logging in..."
              : "Login"}

          </button>

        </form>


        {/* FOOTER */}
        <p className="text-gray-400 text-center mt-8">

          Don't have an account?{" "}

          <Link
            to="/register"
            className="text-indigo-400 hover:text-indigo-300"
          >
            Register
          </Link>

        </p>

      </div>
    </div>
  );
}

export default Login;