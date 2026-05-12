export default function Table({
  columns = [],
  data = [],
}) {
  return (
    <div className="overflow-x-auto bg-white rounded-3xl shadow-md">

      <table className="w-full text-left border-collapse">

        {/* Header */}
        <thead>
          <tr className="border-b bg-gray-50">

            {columns.map((col, index) => (
              <th
                key={index}
                className="py-4 px-6 text-sm font-semibold text-gray-600"
              >
                {col.label}
              </th>
            ))}

          </tr>
        </thead>

        {/* Body */}
        <tbody>

          {data.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className="border-b hover:bg-gray-50 transition"
            >

              {columns.map((col, colIndex) => (
                <td
                  key={colIndex}
                  className="py-4 px-6 text-gray-700 text-sm"
                >
                  {col.render
                    ? col.render(row)
                    : row[col.key]}
                </td>
              ))}

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}