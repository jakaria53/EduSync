"use client";

import { Bell, Search, UserCircle2 } from "lucide-react";

export default function Navbar() {
  return (
    <div className="w-full bg-white shadow-md px-6 py-4 flex items-center justify-between">

      {/* Left Side */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Student Dashboard
        </h1>

        <p className="text-sm text-gray-500">
          Welcome back 👋
        </p>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4">

        {/* Search Box */}
        <div className="hidden md:flex items-center bg-gray-100 px-3 py-2 rounded-xl">

          <Search size={18} className="text-gray-500" />

          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none px-2 text-sm"
          />
        </div>

        {/* Notification */}
        <button className="relative bg-gray-100 p-3 rounded-full hover:bg-gray-200 transition">

          <Bell size={20} className="text-gray-700" />

          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* Profile */}
        <div className="flex items-center gap-2 cursor-pointer">

          <UserCircle2 size={38} className="text-indigo-600" />

          <div className="hidden sm:block">
            <h3 className="text-sm font-semibold text-gray-700">
              Jakaria
            </h3>

            <p className="text-xs text-gray-500">
              Student
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}