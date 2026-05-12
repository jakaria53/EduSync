import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { User, Mail, GraduationCap, BadgeCheck } from "lucide-react";

export default function Profile() {
  return (
    <div className="flex bg-gray-100 min-h-screen">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="w-full">

        {/* Navbar */}
        <Navbar />

        {/* Page Content */}
        <div className="p-6">

          {/* Heading */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800">
              My Profile
            </h1>

            <p className="text-gray-500 mt-1">
              View and manage your student information
            </p>
          </div>

          {/* Profile Card */}
          <div className="bg-white rounded-2xl shadow-md p-8 max-w-2xl">

            {/* Avatar Section */}
            <div className="flex items-center gap-5 mb-8">

              <div className="bg-indigo-100 p-5 rounded-full">
                <User size={40} className="text-indigo-600" />
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  Student Name
                </h2>

                <p className="text-gray-500">
                  Computer Science & Engineering
                </p>

                <div className="flex items-center gap-2 mt-1 text-green-600 text-sm">
                  <BadgeCheck size={16} />
                  Verified Student
                </div>
              </div>

            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Email */}
              <div className="bg-gray-100 p-4 rounded-xl flex items-center gap-3">

                <Mail className="text-indigo-600" />

                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-semibold text-gray-800">
                    student@email.com
                  </p>
                </div>

              </div>

              {/* Department */}
              <div className="bg-gray-100 p-4 rounded-xl flex items-center gap-3">

                <GraduationCap className="text-indigo-600" />

                <div>
                  <p className="text-sm text-gray-500">Department</p>
                  <p className="font-semibold text-gray-800">
                    CSE
                  </p>
                </div>

              </div>

              {/* Student ID */}
              <div className="bg-gray-100 p-4 rounded-xl flex items-center gap-3">

                <User className="text-indigo-600" />

                <div>
                  <p className="text-sm text-gray-500">Student ID</p>
                  <p className="font-semibold text-gray-800">
                    2026-001
                  </p>
                </div>

              </div>

              {/* Status */}
              <div className="bg-gray-100 p-4 rounded-xl flex items-center gap-3">

                <BadgeCheck className="text-green-600" />

                <div>
                  <p className="text-sm text-gray-500">Status</p>
                  <p className="font-semibold text-green-600">
                    Active
                  </p>
                </div>

              </div>

            </div>

            {/* Button */}
            <div className="mt-8 flex gap-4">

              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-xl transition">
                Edit Profile
              </button>

              <button className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-5 py-2 rounded-xl transition">
                Change Password
              </button>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}