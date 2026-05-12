"use client";

import Link from "next/link";
import { Bell, Search, UserCircle2 } from "lucide-react";

export default function Navbar() {
  return (
    <div className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-4 flex items-center justify-between">

      {/* Left */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Student Dashboard
        </h1>

        <p className="text-sm text-gray-500">
          Welcome back 
        </p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-5">

        {/* Search */}
        <div className="hidden md:flex items-center bg-gray-100 px-3 py-2 rounded-xl focus-within:ring-2 focus-within:ring-indigo-400 transition">

          <Search size={18} className="text-gray-500" />

          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none px-2 text-sm w-40"
          />
        </div>

        {/* Notification */}
        <button className="relative bg-gray-100 p-3 rounded-full hover:bg-gray-200 transition hover:scale-105">

          <Bell size={20} className="text-gray-700" />

          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>

        </button>

        {/* Profile */}
        <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 px-2 py-1 rounded-xl transition">

          <UserCircle2 size={38} className="text-indigo-600" />

         <Link href="/profile" className="hidden sm:block">

  <h3 className="text-sm font-semibold text-gray-700 hover:text-indigo-600 transition">
    Jakaria
  </h3>

  <p className="text-xs text-gray-500">
    Student
  </p>

</Link>

        </div>

      </div>
    </div>
  );
}