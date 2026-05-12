import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import {
  User,
  Mail,
  GraduationCap,
  BadgeCheck,
} from "lucide-react";

export default function Profile() {
  return (
    <div className="flex bg-gray-100 min-h-screen">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <div className="p-6">

          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-8 rounded-3xl shadow-lg mb-8">
            <h1 className="text-4xl font-bold">
              My Profile
            </h1>

            <p className="text-indigo-100 mt-2">
              View and manage your student information
            </p>
          </div>

          {/* Profile Card */}
          <div className="bg-white rounded-3xl shadow-lg p-8 max-w-3xl mx-auto">

            {/* Avatar Section */}
            <div className="flex items-center gap-5 mb-8">

              <div className="bg-indigo-100 p-6 rounded-full shadow-md ring-4 ring-indigo-200">
                <User size={42} className="text-indigo-600" />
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              {[
                {
                  icon: <Mail className="text-indigo-600" />,
                  label: "Email",
                  value: "student@email.com",
                },
                {
                  icon: <GraduationCap className="text-indigo-600" />,
                  label: "Department",
                  value: "CSE",
                },
                {
                  icon: <User className="text-indigo-600" />,
                  label: "Student ID",
                  value: "2026-001",
                },
                {
                  icon: <BadgeCheck className="text-green-600" />,
                  label: "Status",
                  value: "Active",
                  valueColor: "text-green-600",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-gray-50 hover:bg-gray-100 transition p-4 rounded-2xl flex items-center gap-3"
                >
                  {item.icon}

                  <div>
                    <p className="text-sm text-gray-500">
                      {item.label}
                    </p>

                    <p className={`font-semibold ${item.valueColor || "text-gray-800"}`}>
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}

            </div>

            {/* Buttons */}
            <div className="mt-8 flex gap-4">

              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-2xl transition shadow-md hover:shadow-lg">
                Edit Profile
              </button>

              <button className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-2 rounded-2xl transition">
                Change Password
              </button>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}