import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { FileText, Calendar, Upload } from "lucide-react";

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

      {/* Main Content */}
      <div className="w-full">

        {/* Navbar */}
        <Navbar />

        <div className="p-6">

          {/* Heading */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800">
              Assignments
            </h1>

            <p className="text-gray-500 mt-1">
              Manage your assignments and submissions
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

            {assignments.map((a) => (

              <div
                key={a.id}
                className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"
              >

                {/* Top */}
                <div className="flex items-center justify-between mb-4">

                  <div className="bg-indigo-100 p-3 rounded-xl">
                    <FileText className="text-indigo-600" />
                  </div>

                  <span
                    className={`text-sm px-3 py-1 rounded-full ${
                      a.status === "Submitted"
                        ? "bg-green-100 text-green-600"
                        : "bg-yellow-100 text-yellow-600"
                    }`}
                  >
                    {a.status}
                  </span>

                </div>

                {/* Title */}
                <h2 className="text-xl font-bold text-gray-800 mb-2">
                  {a.title}
                </h2>

                {/* Course */}
                <p className="text-gray-500 mb-4">
                  Course: {a.course}
                </p>

                {/* Deadline */}
                <div className="flex items-center gap-2 text-gray-600 mb-5">
                  <Calendar size={16} className="text-indigo-600" />
                  Deadline: {a.deadline}
                </div>

                {/* Button */}
                <button
                  disabled={a.status === "Submitted"}
                  className={`w-full flex items-center justify-center gap-2 py-2 rounded-xl transition ${
                    a.status === "Submitted"
                      ? "bg-gray-300 cursor-not-allowed text-gray-600"
                      : "bg-indigo-600 hover:bg-indigo-700 text-white"
                  }`}
                >
                  <Upload size={16} />
                  {a.status === "Submitted" ? "Submitted" : "Submit Now"}
                </button>

              </div>

            ))}

          </div>

        </div>
      </div>
    </div>
  );
}