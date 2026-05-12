import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { Award, BookOpen } from "lucide-react";

export default function Results() {

  const results = [
    {
      id: 1,
      course: "Web Technology",
      marks: 85,
      grade: "A",
      gpa: 3.75,
    },
    {
      id: 2,
      course: "Database Systems",
      marks: 78,
      grade: "B+",
      gpa: 3.50,
    },
    {
      id: 3,
      course: "Software Engineering",
      marks: 92,
      grade: "A+",
      gpa: 4.00,
    },
    {
      id: 4,
      course: "Artificial Intelligence",
      marks: 74,
      grade: "B",
      gpa: 3.25,
    },
  ];

  const totalGPA =
    results.reduce((acc, item) => acc + item.gpa, 0) / results.length;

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
              Results & Grades
            </h1>

            <p className="text-gray-500 mt-1">
              Your academic performance overview
            </p>
          </div>

          {/* GPA Card */}
          <div className="bg-white rounded-2xl shadow-md p-6 mb-8 flex items-center justify-between">

            <div>
              <h2 className="text-gray-500">Overall GPA</h2>
              <h1 className="text-4xl font-bold text-indigo-600 mt-2">
                {totalGPA.toFixed(2)}
              </h1>
            </div>

            <div className="bg-indigo-100 p-5 rounded-full">
              <Award className="text-indigo-600" size={40} />
            </div>

          </div>

          {/* Results Table */}
          <div className="bg-white rounded-2xl shadow-md p-6">

            <h2 className="text-xl font-bold text-gray-800 mb-6">
              Subject Wise Results
            </h2>

            <div className="overflow-x-auto">

              <table className="w-full text-left">

                <thead>
                  <tr className="border-b text-gray-500">
                    <th className="py-3">Course</th>
                    <th>Marks</th>
                    <th>Grade</th>
                    <th>GPA</th>
                  </tr>
                </thead>

                <tbody>

                  {results.map((r) => (

                    <tr
                      key={r.id}
                      className="border-b hover:bg-gray-50 transition"
                    >

                      <td className="py-4 flex items-center gap-2 text-gray-700 font-medium">
                        <BookOpen size={16} className="text-indigo-600" />
                        {r.course}
                      </td>

                      <td className="text-gray-600">{r.marks}</td>

                      <td>
                        <span className="bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-sm">
                          {r.grade}
                        </span>
                      </td>

                      <td className="font-semibold text-gray-800">
                        {r.gpa}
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