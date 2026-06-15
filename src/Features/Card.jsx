// import React from "react";

// export default function Card({ title, value }) {
//   return (
//     <div className="bg-white p-5 rounded-xl shadow">
//       <h3 className="text-gray-500">{title}</h3>
//       <p className="text-2xl font-bold">{value}</p>
//     </div>
//   );
// }


export default function Card({ title, value }) {
  return (
    <div className="bg-white rounded-3xl shadow-md p-6">

      <h3 className="text-gray-500 text-sm">
        {title}
      </h3>

      <h2 className="text-3xl font-bold mt-2">
        {value}
      </h2>

    </div>
  );
}