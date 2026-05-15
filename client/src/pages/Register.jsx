import { useState } from "react";
import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  User,
  Mail,
  Lock,
  Sparkles,
} from "lucide-react";

import API from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post(
        "/auth/register",
        formData
      );

      alert("Registration Successful");

      navigate("/");
    } catch (error) {
      alert("Registration Failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-3xl top-[-100px] left-[-100px]" />

      <div className="absolute w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl bottom-[-100px] right-[-100px]" />

      {/* Register Card */}
      <div className="relative z-10 w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-8">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-cyan-500/20 p-4 rounded-2xl mb-4">
            <Sparkles
              size={40}
              className="text-cyan-400"
            />
          </div>

          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Create Account
          </h1>

          <p className="text-gray-400 mt-2">
            Start managing your tasks smarter
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          {/* Name */}
          <div className="relative">
            <User className="absolute left-4 top-4 text-cyan-400" />

            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              onChange={handleChange}
              className="w-full bg-black/30 border border-cyan-500/20 focus:border-cyan-400 outline-none text-white rounded-2xl py-4 pl-12 pr-4"
            />
          </div>

          {/* Email */}
          <div className="relative">
            <Mail className="absolute left-4 top-4 text-cyan-400" />

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              onChange={handleChange}
              className="w-full bg-black/30 border border-cyan-500/20 focus:border-cyan-400 outline-none text-white rounded-2xl py-4 pl-12 pr-4"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <Lock className="absolute left-4 top-4 text-cyan-400" />

            <input
              type="password"
              name="password"
              placeholder="Create password"
              onChange={handleChange}
              className="w-full bg-black/30 border border-cyan-500/20 focus:border-cyan-400 outline-none text-white rounded-2xl py-4 pl-12 pr-4"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-105 transition-all duration-300 text-white font-semibold py-4 rounded-2xl shadow-lg shadow-cyan-500/30"
          >
            Register
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-400 mt-6">
          Already have an account?
          <Link
            to="/"
            className="text-cyan-400 ml-2 hover:text-cyan-300"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;