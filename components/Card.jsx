export default function Card({
  title,
  value,
  subtitle,
  icon,
  color = "indigo",
}) {
  const colorMap = {
    indigo: "bg-indigo-100 text-indigo-600",
    green: "bg-green-100 text-green-600",
    pink: "bg-pink-100 text-pink-600",
    yellow: "bg-yellow-100 text-yellow-600",
    blue: "bg-blue-100 text-blue-600",
  };

  return (
    <div className="bg-white rounded-3xl shadow-md p-6 hover:shadow-xl hover:-translate-y-1 transition duration-300">

      {/* Top Section */}
      <div className="flex items-center justify-between">

        <div>
          <p className="text-gray-500 text-sm">
            {title}
          </p>

          <h2 className="text-3xl font-bold text-gray-800 mt-2">
            {value}
          </h2>
        </div>

        {/* Icon */}
        <div className={`p-4 rounded-2xl ${colorMap[color]}`}>
          {icon}
        </div>

      </div>

      {/* Subtitle */}
      {subtitle && (
        <p className="text-gray-500 text-sm mt-4">
          {subtitle}
        </p>
      )}

    </div>
  );
}