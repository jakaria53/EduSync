import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { Bell, Pin, Calendar } from "lucide-react";

export default function Notices() {
  const notices = [
    {
      id: 1,
      title: "Mid Term Exam Schedule",
      message: "Mid term exams will start from next week. Check routine for details.",
      date: "12 May 2026",
      type: "Important",
    },
    {
      id: 2,
      title: "Assignment Update",
      message: "Database assignment deadline extended by 2 days.",
      date: "10 May 2026",
      type: "Update",
    },
    {
      id: 3,
      title: "New Course Material",
      message: "AI lecture slides have been uploaded in course portal.",
      date: "9 May 2026",
      type: "Info",
    },
  ];

  const getBadgeStyle = (type) => {
    switch (type) {
      case "Important":
        return "bg-red-100 text-red-600";
      case "Update":
        return "bg-yellow-100 text-yellow-700";
      default:
        return "bg-blue-100 text-blue-600";
    }
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">

      {/* Sidebar */}
      <Sidebar />

      {/* Main */}
      <div className="flex-1">

        {/* Navbar */}
        <Navbar />

        <div className="p-6">

          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-8 rounded-3xl shadow-lg mb-8">

            <h1 className="text-4xl font-bold flex items-center gap-3">
              <Bell /> Notices
            </h1>

            <p className="text-indigo-100 mt-2">
              Stay updated with latest announcements
            </p>

          </div>

          {/* Notices Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

            {notices.map((notice) => (

              <div
                key={notice.id}
                className="bg-white rounded-3xl shadow-md p-6 hover:shadow-xl hover:-translate-y-1 transition duration-300"
              >

                {/* Top */}
                <div className="flex items-center justify-between mb-4">

                  <div className="bg-indigo-100 p-3 rounded-2xl">
                    <Pin className="text-indigo-600" />
                  </div>

                  <span
                    className={`text-xs px-3 py-1 rounded-full font-semibold ${getBadgeStyle(
                      notice.type
                    )}`}
                  >
                    {notice.type}
                  </span>

                </div>

                {/* Title */}
                <h2 className="text-xl font-bold text-gray-800 mb-2">
                  {notice.title}
                </h2>

                {/* Message */}
                <p className="text-gray-500 text-sm mb-4">
                  {notice.message}
                </p>

                {/* Date */}
                <div className="flex items-center gap-2 text-gray-600 text-sm">

                  <Calendar size={16} />

                  <span>
                    {notice.date}
                  </span>

                </div>

              </div>

            ))}

          </div>

        </div>
      </div>
    </div>
  );
}