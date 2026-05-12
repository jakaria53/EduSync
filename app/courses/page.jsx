import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { BookOpen, Clock3 } from "lucide-react";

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

      {/* Main Content */}
      <div className="w-full">

        {/* Navbar */}
        <Navbar />

        {/* Page Content */}
        <div className="p-6">

          {/* Heading */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800">
              My Courses
            </h1>

            <p className="text-gray-500 mt-1">
              View all enrolled courses and progress
            </p>
          </div>

          {/* Course Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

            {courses.map((course) => (

              <div
                key={course.id}
                className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition duration-300"
              >

                {/* Top */}
                <div className="flex items-center justify-between mb-5">

                  <div className="bg-indigo-100 p-3 rounded-xl">
                    <BookOpen className="text-indigo-600" />
                  </div>

                  <span className="text-sm bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full">
                    {course.credit} Credits
                  </span>

                </div>

                {/* Course Name */}
                <h2 className="text-xl font-bold text-gray-800 mb-2">
                  {course.name}
                </h2>

                {/* Teacher */}
                <p className="text-gray-500 mb-4">
                  Instructor: {course.teacher}
                </p>

                {/* Progress */}
                <div className="mb-3 flex items-center justify-between text-sm">

                  <span className="text-gray-600">
                    Course Progress
                  </span>

                  <span className="font-semibold text-indigo-600">
                    {course.progress}%
                  </span>

                </div>

                {/* Progress Bar */}
                <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden mb-5">

                  <div
                    className="bg-indigo-600 h-3 rounded-full"
                    style={{ width: `${course.progress}%` }}
                  ></div>

                </div>

                {/* Bottom */}
                <div className="flex items-center justify-between">

                  <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <Clock3 size={16} />
                    Ongoing
                  </div>

                  <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl transition">
                    View Details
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