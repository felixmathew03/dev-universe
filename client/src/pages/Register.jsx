import React from "react";
import posthog from '../posthog';
import {
  Link,
  useNavigate,
} from "react-router-dom";
import { logError } from "../utils/logError";

import api from "../services/api";

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] =
    React.useState({
      name: "",
      email: "",
      password: "",
    });

  const [loading, setLoading] =
    React.useState(false);

  const [error, setError] =
    React.useState("");

  const [success, setSuccess] =
    React.useState("");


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

    setSuccess("");

    try {

      const res = await api.post(
        "/auth/register",
        formData
      );
      setSuccess(
        "Account created successfully!"
      );
      posthog.capture(
        "user_registered",
        {
          email: formData.email,
        }
      );
      setTimeout(() => {
        navigate("/login");
      }, 1200);

    } catch (err) {

      console.error(err);
      logError(err, {
        section: "register",
        email: formData.email,
      });
      setError(
        
        err.response?.data?.msg ||
        "Registration failed"
      );

    } finally {

      setLoading(false);
    }
  };


  return (
    <div className="min-h-screen bg-[#0b0f19] flex items-center justify-center px-6">

      {/* CARD */}
      <div className="w-full max-w-md bg-[#111827] border border-gray-800 rounded-3xl p-8 shadow-2xl">

        {/* HEADER */}
        <div className="text-center mb-8">

          <h1 className="text-4xl font-bold text-white">
            Create Account
          </h1>

          <p className="text-gray-400 mt-3">
            Start building your developer universe 
          </p>

        </div>


        {/* ERROR */}
        {error && (
          <div className="bg-red-500/10 border border-red-500 text-red-400 px-4 py-3 rounded-xl mb-5">
            {error}
          </div>
        )}


        {/* SUCCESS */}
        {success && (
          <div className="bg-green-500/10 border border-green-500 text-green-400 px-4 py-3 rounded-xl mb-5">
            {success}
          </div>
        )}


        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* USERNAME */}
          <div>

            <label className="text-sm text-gray-400 block mb-2">
              Username
            </label>

            <input
              type="text"
              name="name"
              placeholder="Enter name"
              value={formData.name}
              onChange={handleChange}
              className="w-full bg-[#1f2937] border border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-white px-4 py-3 rounded-2xl outline-none transition-all"
              required
            />

          </div>


          {/* EMAIL */}
          <div>

            <label className="text-sm text-gray-400 block mb-2">
              Email
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter email"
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
              placeholder="Enter password"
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
              ? "Creating Account..."
              : "Register"}

          </button>

        </form>


        {/* FOOTER */}
        <p className="text-gray-400 text-center mt-8">

          Already have an account?{" "}

          <Link
            to="/login"
            className="text-indigo-400 hover:text-indigo-300"
          >
            Login
          </Link>

        </p>

      </div>
    </div>
  );
}

export default Register;