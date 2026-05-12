import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";


import {
  BookOpen,
  Clock3,
  ArrowRight,
} from "lucide-react";

export default function Courses() {

  const courses = [
    {
      id: 1,
      name: "Web Development",
      teacher: "Dr. Hasan",
      credit: 3,
      progress: 80,
    },
    {
      id: 2,
      name: "Database Systems",
      teacher: "Prof. Rahman",
      credit: 3,
      progress: 60,
    },
    {
      id: 3,
      name: "Software Engineering",
      teacher: "Ms. Nabila",
      credit: 3,
      progress: 45,
    },
    {
      id: 4,
      name: "Artificial Intelligence",
      teacher: "Dr. Karim",
      credit: 4,
      progress: 70,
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

        {/* Content */}
        <div className="p-6">

          {/* Hero Section */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 text-white shadow-lg mb-8">

            <h1 className="text-4xl font-bold">
              My Courses
            </h1>

            <p className="mt-2 text-indigo-100">
              Track your enrolled courses, progress, and learning journey.
            </p>

          </div>

          {/* Course Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

            {courses.map((course) => (

              <div
                key={course.id}
                className="bg-white/80 backdrop-blur-lg border border-gray-200 rounded-3xl p-6 shadow-md hover:shadow-2xl hover:-translate-y-1 transition duration-300"
              >

                {/* Top */}
                <div className="flex items-center justify-between mb-5">

                  <div className="bg-indigo-100 p-4 rounded-2xl">
                    <BookOpen
                      className="text-indigo-600"
                      size={24}
                    />
                  </div>

                  <span className="text-xs font-semibold bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full">
                    {course.credit} Credits
                  </span>

                </div>

                {/* Course Name */}
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  {course.name}
                </h2>

                {/* Teacher */}
                <p className="text-gray-500 mb-5">
                  Instructor: {course.teacher}
                </p>

                {/* Progress Info */}
                <div className="flex items-center justify-between text-sm mb-2">

                  <span className="text-gray-600">
                    Course Progress
                  </span>

                  <span className="font-semibold text-indigo-600">
                    {course.progress}%
                  </span>

                </div>

                {/* Progress Bar */}
                <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden mb-6">

                  <div
                    className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full"
                    style={{
                      width: `${course.progress}%`,
                    }}
                  ></div>

                </div>

                {/* Bottom */}
                <div className="flex items-center justify-between">

                  <div className="flex items-center gap-2 text-gray-500 text-sm">

                    <Clock3 size={16} />

                    <span>
                      Ongoing
                    </span>

                  </div>

                  <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-2xl transition duration-300 hover:shadow-lg">

                    View Details

                    <ArrowRight size={16} />

                  </button>

                </div>

              </div>

            ))}

          </div>

        </div>
      </div>
    </div>
  );
}