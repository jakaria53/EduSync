"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  LayoutDashboard,
  BookOpen,
  FileText,
  User,
  Bell,
  CalendarDays,
  LogOut,
  GraduationCap,
} from "lucide-react";

export default function Sidebar() {

  const router = useRouter();

  return (
    <div className="w-[260px] min-h-screen bg-[#111827] text-white flex flex-col justify-between p-5">

      {/* Top Section */}
      <div>

        {/* Logo */}
        <div className="flex items-center gap-3 mb-10">

          <div className="bg-indigo-600 p-2 rounded-xl">
            <GraduationCap size={28} />
          </div>

          <div>
            <h1 className="text-xl font-bold">
              EduManage
            </h1>

            <p className="text-gray-400 text-sm">
              Student Panel
            </p>
          </div>

        </div>

        {/* Menu */}
        <nav className="flex flex-col gap-3">

          <Link
            href="/dashboard"
            className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-indigo-600 transition duration-300"
          >
            <LayoutDashboard size={20} />
            Dashboard
          </Link>

          <Link
            href="/courses"
            className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-indigo-600 transition duration-300"
          >
            <BookOpen size={20} />
            Courses
          </Link>

          <Link
            href="/assignments"
            className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-indigo-600 transition duration-300"
          >
            <FileText size={20} />
            Assignments
          </Link>

          <Link
            href="/routine"
            className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-indigo-600 transition duration-300"
          >
            <CalendarDays size={20} />
            Routine
          </Link>

          <Link
            href="/notices"
            className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-indigo-600 transition duration-300"
          >
            <Bell size={20} />
            Notices
          </Link>

          <Link
            href="/profile"
            className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-indigo-600 transition duration-300"
          >
            <User size={20} />
            Profile
          </Link>

        </nav>
      </div>

      {/* Logout */}
      <button
        onClick={() => router.push("/login")}
        className="flex items-center gap-3 px-4 py-3 rounded-xl bg-red-500 hover:bg-red-600 transition duration-300"
      >

        <LogOut size={20} />
        Logout

      </button>

    </div>
  );
}