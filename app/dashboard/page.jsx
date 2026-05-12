import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar"; 
import { BookOpen, FileText, Bell, GraduationCap, Clock3 } from "lucide-react";

export default function Dashboard() {

  const stats = [
    {
      id: 1,
      title: "Total Courses",
      value: "6",
      icon: <BookOpen className="text-indigo-600" />,
      color: "bg-indigo-100",
    },
    {
      id: 2,
      title: "Assignments",
      value: "4",
      icon: <FileText className="text-pink-600" />,
      color: "bg-pink-100",
    },
    {
      id: 3,
      title: "Attendance",
      value: "92%",
      icon: <GraduationCap className="text-green-600" />,
      color: "bg-green-100",
    },
    {
      id: 4,
      title: "Notices",
      value: "3",
      icon: <Bell className="text-yellow-600" />,
      color: "bg-yellow-100",
    },
  ];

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

      {/* Main */}
      <div className="flex-1">

        <Navbar />

        <div className="p-6">

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 text-center">
              Welcome Back 
            </h1>

            <p className="text-gray-500 mt-1 text-center">
              Here’s what’s happening today
            </p>
            
          </div>
          <br />

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

            {stats.map((item) => (
              <div
                key={item.id}
                className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition"
              >
                <div className="flex items-center justify-between">

                  <div>
                    <p className="text-gray-500 text-sm">
                      {item.title}
                    </p>

                    <h2 className="text-3xl font-bold text-gray-800 mt-2">
                      {item.value}
                    </h2>
                  </div>

                  <div className={`${item.color} p-4 rounded-xl`}>
                    {item.icon}
                  </div>

                </div>
              </div>
            ))}

          </div>

          {/* Bottom Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

            {/* Assignments */}
            <div className="xl:col-span-2 bg-white rounded-2xl shadow-md p-6">

              <h2 className="text-xl font-bold text-gray-800 mb-6">
                Recent Assignments
              </h2>

              <div className="space-y-4">

                {assignments.map((a) => (
                  <div
                    key={a.id}
                    className="flex items-center justify-between border rounded-xl p-4 hover:bg-gray-50 transition"
                  >
                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {a.title}
                      </h3>

                      <p className="text-sm text-gray-500">
                        Deadline: {a.deadline}
                      </p>
                    </div>

                    <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition">
                      Submit
                    </button>
                  </div>
                ))}

              </div>
            </div>

            {/* Right Side */}
            <div className="space-y-6">

              {/* Schedule */}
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

                  {notices.map((n, i) => (
                    <div
                      key={i}
                      className="bg-gray-100 p-3 rounded-xl text-sm text-gray-700 hover:bg-gray-200 transition"
                    >
                      {n}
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