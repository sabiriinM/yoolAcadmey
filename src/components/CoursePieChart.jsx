// import {
//   PieChart,
//   Pie,
//   Cell,
//   ResponsiveContainer,
//   Tooltip
// } from "recharts";

// export default function CoursePieChart({ courses }) {
//   return (
//     <div className="bg-white p-6 rounded-3xl shadow">

//       <h2 className="font-bold mb-4">
//         Course Distribution
//       </h2>

//       <ResponsiveContainer width="100%" height={350}>
//         <PieChart>
//           <Pie
//             data={courses}
//             dataKey="percentage"
//             nameKey="name"
//             label
//           >
//             {courses?.map((item, i) => (
//               <Cell
//                 key={i}
//                 fill={[
//                   "#2563eb",
//                   "#16a34a",
//                   "#f59e0b",
//                   "#dc2626",
//                 ][i % 4]}
//               />
//             ))}
//           </Pie>

//           <Tooltip />
//         </PieChart>
//       </ResponsiveContainer>

//     </div>
//   );
// }








import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";

const COLORS = [
  "#2563eb",
  "#16a34a",
  "#f59e0b",
  "#dc2626",
  "#9333ea",
  "#0891b2",
];

export default function CoursePieChart({
  courses = [],
}) {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm">
      <h2 className="text-xl font-bold mb-5">
        Program Distribution
      </h2>

      <ResponsiveContainer
        width="100%"
        height={350}
      >
        <PieChart>
          <Pie
            data={courses}
            dataKey="count"
            nameKey="name"
            outerRadius={120}
            label
          >
            {courses.map((entry, index) => (
              <Cell
                key={index}
                fill={
                  COLORS[index % COLORS.length]
                }
              />
            ))}
          </Pie>

          <Tooltip />

          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}