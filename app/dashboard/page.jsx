import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import {
  BookOpen,
  FileText,
  Bell,
  GraduationCap,
  Clock3,
} from "lucide-react";

export default function Dashboard() {

  const assignments = [
    {
      id: 1,
      title: "React Assignment",
      deadline: "12 May 2026",
    },
    {
      id: 2,
      title: "Database Project",
      deadline: "15 May 2026",
    },
  ];

  const notices = [
    "Mid Exam will start next week",
    "Assignment submission deadline updated",
    "New course materials uploaded",
  ];

  return (
    <div className="flex bg-gray-100 min-h-screen">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="w-full">

        {/* Navbar */}
        <Navbar />

        {/* Dashboard Content */}
        <div className="p-6">

          {/* Welcome */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800">
              Welcome Back 👋
            </h1>

            <p className="text-gray-500 mt-1">
              Here’s what’s happening today
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

            {/* Card 1 */}
            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-gray-500 text-sm">
                    Total Courses
                  </p>

                  <h2 className="text-3xl font-bold text-gray-800 mt-2">
                    6
                  </h2>
                </div>

                <div className="bg-indigo-100 p-4 rounded-xl">
                  <BookOpen className="text-indigo-600" />
                </div>

              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-gray-500 text-sm">
                    Assignments
                  </p>

                  <h2 className="text-3xl font-bold text-gray-800 mt-2">
                    4
                  </h2>
                </div>

                <div className="bg-pink-100 p-4 rounded-xl">
                  <FileText className="text-pink-600" />
                </div>

              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-gray-500 text-sm">
                    Attendance
                  </p>

                  <h2 className="text-3xl font-bold text-gray-800 mt-2">
                    92%
                  </h2>
                </div>

                <div className="bg-green-100 p-4 rounded-xl">
                  <GraduationCap className="text-green-600" />
                </div>

              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-gray-500 text-sm">
                    Notices
                  </p>

                  <h2 className="text-3xl font-bold text-gray-800 mt-2">
                    3
                  </h2>
                </div>

                <div className="bg-yellow-100 p-4 rounded-xl">
                  <Bell className="text-yellow-600" />
                </div>

              </div>
            </div>

          </div>

          {/* Bottom Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

            {/* Recent Assignments */}
            <div className="xl:col-span-2 bg-white rounded-2xl shadow-md p-6">

              <div className="flex items-center justify-between mb-6">

                <h2 className="text-xl font-bold text-gray-800">
                  Recent Assignments
                </h2>

                <button className="text-indigo-600 text-sm hover:underline">
                  View All
                </button>

              </div>

              <div className="space-y-4">

                {assignments.map((assignment) => (

                  <div
                    key={assignment.id}
                    className="flex items-center justify-between border border-gray-200 rounded-xl p-4 hover:bg-gray-50 transition"
                  >

                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {assignment.title}
                      </h3>

                      <p className="text-sm text-gray-500">
                        Deadline: {assignment.deadline}
                      </p>
                    </div>

                    <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition">
                      Submit
                    </button>

                  </div>

                ))}

              </div>

            </div>

            {/* Schedule + Notices */}
            <div className="space-y-6">

              {/* Today's Schedule */}
              <div className="bg-white rounded-2xl shadow-md p-6">

                <h2 className="text-xl font-bold text-gray-800 mb-5">
                  Today’s Schedule
                </h2>

                <div className="space-y-4">

                  <div className="flex items-center gap-3">
                    <div className="bg-indigo-100 p-3 rounded-xl">
                      <Clock3 className="text-indigo-600" size={18} />
                    </div>

                    <div>
                      <h3 className="font-semibold text-gray-700">
                        Web Technology
                      </h3>

                      <p className="text-sm text-gray-500">
                        10:00 AM
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="bg-pink-100 p-3 rounded-xl">
                      <Clock3 className="text-pink-600" size={18} />
                    </div>

                    <div>
                      <h3 className="font-semibold text-gray-700">
                        Database Lab
                      </h3>

                      <p className="text-sm text-gray-500">
                        1:00 PM
                      </p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Notices */}
              <div className="bg-white rounded-2xl shadow-md p-6">

                <h2 className="text-xl font-bold text-gray-800 mb-5">
                  Latest Notices
                </h2>

                <div className="space-y-3">

                  {notices.map((notice, index) => (

                    <div
                      key={index}
                      className="bg-gray-100 rounded-xl p-3 text-sm text-gray-700"
                    >
                      {notice}
                    </div>

                  ))}

                </div>

              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}