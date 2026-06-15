// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer
// } from "recharts";

// export default function CourseBarChart({ courses }) {
//   return (
//     <div className="bg-white p-6 rounded-3xl shadow">

//       <h2 className="font-bold mb-4">
//         Course Popularity
//       </h2>

//       <ResponsiveContainer width="100%" height={350}>
//         <BarChart data={courses}>
//           <XAxis dataKey="name" />
//           <YAxis />
//           <Tooltip />
//           <Bar dataKey="count" />
//         </BarChart>
//       </ResponsiveContainer>

//     </div>
//   );
// }

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function CourseBarChart({
  courses = [],
}) {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm">
      <h2 className="text-xl font-bold mb-5">
        Program Popularity
      </h2>

      <ResponsiveContainer
        width="100%"
        height={350}
      >
        <BarChart data={courses}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="count"
            radius={[10, 10, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}