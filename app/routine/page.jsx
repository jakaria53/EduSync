import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { Clock3, BookOpen } from "lucide-react";

export default function Routine() {

  const routine = [
    { day: "Sunday", time: "10:00 AM", subject: "Web Technology", room: "Room 101" },
    { day: "Sunday", time: "1:00 PM", subject: "Database Systems", room: "Room 102" },
    { day: "Monday", time: "9:00 AM", subject: "Software Engineering", room: "Room 201" },
    { day: "Tuesday", time: "11:00 AM", subject: "AI Basics", room: "Room 103" },
    { day: "Wednesday", time: "2:00 PM", subject: "Operating Systems", room: "Room 202" },
  ];

  return (
    <div className="flex bg-gray-100 min-h-screen">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="w-full">

        {/* Navbar */}
        <Navbar />

        <div className="p-6">

          {/* Heading */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800">
              Class Routine
            </h1>

            <p className="text-gray-500 mt-1">
              Weekly class schedule overview
            </p>
          </div>

          {/* Table Card */}
          <div className="bg-white rounded-2xl shadow-md p-6">

            <div className="overflow-x-auto">

              <table className="w-full text-left">

                {/* Table Head */}
                <thead>
                  <tr className="text-gray-500 border-b">
                    <th className="py-3">Day</th>
                    <th>Time</th>
                    <th>Subject</th>
                    <th>Room</th>
                  </tr>
                </thead>

                {/* Table Body */}
                <tbody>

                  {routine.map((item, index) => (

                    <tr
                      key={index}
                      className="border-b hover:bg-gray-50 transition"
                    >

                      <td className="py-4 font-semibold text-gray-700">
                        {item.day}
                      </td>

                      <td className="text-gray-600 flex items-center gap-2">
                        <Clock3 size={16} className="text-indigo-600" />
                        {item.time}
                      </td>

                      <td className="text-gray-700 flex items-center gap-2">
                        <BookOpen size={16} className="text-indigo-600" />
                        {item.subject}
                      </td>

                      <td className="text-gray-600">
                        {item.room}
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}