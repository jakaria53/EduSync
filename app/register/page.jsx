"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  GraduationCap,
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
} from "lucide-react";

export default function Register() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = () => {
    if (
      !form.name ||
      !form.email ||
      !form.password ||
      !form.confirmPassword
    ) {
      alert("Please fill all fields");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    // later connect backend here
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-300 via-purple-400 to-pink-200 px-4">

      {/* Card */}
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-8">

        {/* Header */}
        <div className="text-center mb-8">

          <div className="bg-indigo-100 p-4 rounded-full w-fit mx-auto shadow-md">
            <GraduationCap className="text-cyan-400" size={40} />
          </div>

          <h1 className="text-3xl font-bold text-gray-800 mt-4">
            Create Account
          </h1>

          <p className="text-gray-500 text-sm mt-2">
            Register to access student portal
          </p>

        </div>

        {/* Name */}
        <div className="mb-4 relative">

          <User className="absolute left-3 top-3.5 text-gray-400" size={18} />

          <input
            name="name"
            type="text"
            placeholder="Full Name"
            className="w-full border border-gray-300 rounded-xl pl-10 p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            onChange={handleChange}
          />

        </div>

        {/* Email */}
        <div className="mb-4 relative">

          <Mail className="absolute left-3 top-3.5 text-gray-400" size={18} />

          <input
            name="email"
            type="email"
            placeholder="Email Address"
            className="w-full border border-gray-300 rounded-xl pl-10 p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            onChange={handleChange}
          />

        </div>

        {/* Password */}
        <div className="mb-4 relative">

          <Lock className="absolute left-3 top-3.5 text-gray-400" size={18} />

          <input
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="w-full border border-gray-300 rounded-xl pl-10 p-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
            onChange={handleChange}
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-3 text-gray-500"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>

        </div>

        {/* Confirm Password */}
        <div className="mb-5 relative">

          <Lock className="absolute left-3 top-3.5 text-gray-400" size={18} />

          <input
            name="confirmPassword"
            type={showConfirm ? "text" : "password"}
            placeholder="Confirm Password"
            className="w-full border border-gray-300 rounded-xl pl-10 p-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
            onChange={handleChange}
          />

          <button
            type="button"
            onClick={() => setShowConfirm(!showConfirm)}
            className="absolute right-3 top-3 text-gray-500"
          >
            {showConfirm ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>

        </div>

        {/* Button */}
        <button
          onClick={handleRegister}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold shadow-md transition"
        >
          Create Account
        </button>

        {/* Login Link */}
        <p className="text-center text-gray-500 text-sm mt-6">
          Already have an account?
          <span
            onClick={() => router.push("/login")}
            className="text-indigo-600 font-medium ml-1 cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
}