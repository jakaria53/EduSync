import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import {
  FileText,
  Calendar,
  Upload,
  CheckCircle,
} from "lucide-react";

export default function Assignments() {
  const assignments = [
    {
      id: 1,
      title: "React CRUD Project",
      course: "Web Technology",
      deadline: "15 May 2026",
      status: "Pending",
    },
    {
      id: 2,
      title: "Database Design",
      course: "DBMS",
      deadline: "18 May 2026",
      status: "Submitted",
    },
    {
      id: 3,
      title: "AI Research Paper",
      course: "Artificial Intelligence",
      deadline: "20 May 2026",
      status: "Pending",
    },
  ];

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
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 text-white shadow-lg mb-8">
            <h1 className="text-4xl font-bold">
              Assignments
            </h1>

            <p className="mt-2 text-indigo-100">
              Track deadlines, manage submissions, and stay productive.
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

            {assignments.map((a) => (

              <div
                key={a.id}
                className="bg-white/80 backdrop-blur-lg border border-gray-200 rounded-3xl p-6 shadow-md hover:shadow-2xl hover:-translate-y-1 transition duration-300"
              >

                {/* Top */}
                <div className="flex items-center justify-between mb-5">

                  <div className="bg-indigo-100 p-4 rounded-2xl">
                    <FileText className="text-indigo-600" size={24} />
                  </div>

                  <span
                    className={`text-xs font-semibold px-4 py-2 rounded-full ${
                      a.status === "Submitted"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {a.status}
                  </span>

                </div>

                {/* Title */}
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  {a.title}
                </h2>

                {/* Course */}
                <p className="text-gray-500 mb-5">
                  {a.course}
                </p>

                {/* Deadline */}
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
                  <Calendar
                    size={18}
                    className="text-indigo-600"
                  />

                  <span>
                    Deadline: {a.deadline}
                  </span>
                </div>

                {/* Button */}
                <button
                  disabled={a.status === "Submitted"}
                  className={`w-full flex items-center justify-center gap-2 py-3 rounded-2xl font-medium transition duration-300 ${
                    a.status === "Submitted"
                      ? "bg-green-100 text-green-700 cursor-not-allowed"
                      : "bg-indigo-600 hover:bg-indigo-700 text-white hover:shadow-lg"
                  }`}
                >

                  {a.status === "Submitted" ? (
                    <>
                      <CheckCircle size={18} />
                      Submitted
                    </>
                  ) : (
                    <>
                      <Upload size={18} />
                      Submit Assignment
                    </>
                  )}

                </button>

              </div>

            ))}

          </div>
        </div>
      </div>
    </div>
  );
}