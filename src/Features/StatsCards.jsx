// // import Card from "./Card";

// // export default function StatsCards({ data = {} }) {
// //   return (
// //     <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

// //       <Card title="Users" value={data?.totalUsers ?? 0} />
// //       <Card title="Messages" value={data?.totalMessages ?? 0} />
// //       <Card title="Deleted" value={data?.totalDeleted ?? 0} />
// //       <Card title="Programs" value={data?.courses?.length ?? 0} />

// //     </div>
// //   );
// // }




// import {
//   FaUsers,
//   FaComments,
//   FaTrash,
//   FaGraduationCap
// } from "react-icons/fa";

// export default function StatsCards({ data = {} }) {
//   const cards = [
//     {
//       title: "Total Users",
//       value: data?.totalUsers ?? 0,
//       icon: <FaUsers />,
//       color: "bg-blue-500",
//     },
//     {
//       title: "Messages",
//       value: data?.totalMessages ?? 0,
//       icon: <FaComments />,
//       color: "bg-green-500",
//     },
//     {
//       title: "Deleted",
//       value: data?.totalDeleted ?? 0,
//       icon: <FaTrash />,
//       color: "bg-red-500",
//     },
//     {
//       title: "Programs",
//       value: data?.courses?.length ?? 0,
//       icon: <FaGraduationCap />,
//       color: "bg-purple-500",
//     },
//   ];

//   return (
//     <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
//       {cards.map((card, index) => (
//         <div
//           key={index}
//           className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-lg transition"
//         >
//           <div className="flex justify-between items-center">
//             <div>
//               <p className="text-slate-500 text-sm">
//                 {card.title}
//               </p>

//               <h2 className="text-3xl font-bold mt-2">
//                 {card.value}
//               </h2>
//             </div>

//             <div
//               className={`${card.color} p-3 rounded-2xl text-white`}
//             >
//               {card.icon}
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

import { FaUsers, FaComments, FaTrash, FaGraduationCap } from "react-icons/fa";

export default function StatsCards({ data = {} }) {
  const cards = [
    {
      title: "Total Users",
      value: data?.totalUsers ?? 0,
      icon: <FaUsers />,
      color: "bg-blue-500",
    },
    {
      title: "Messages",
      value: data?.totalMessages ?? 0,
      icon: <FaComments />,
      color: "bg-green-500",
    },
    {
      title: "Deleted",
      value: data?.totalDeleted ?? 0,
      icon: <FaTrash />,
      color: "bg-red-500",
    },
    {
      title: "Programs",
      value: data?.courses?.length ?? 0,
      icon: <FaGraduationCap />,
      color: "bg-purple-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <div
          key={index}
          className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-lg transition"
        >
          <div className="flex justify-between items-center">
            <div>
              <p className="text-slate-500 text-sm">{card.title}</p>
              <h2 className="text-3xl font-bold mt-2">{card.value}</h2>
            </div>
            <div className={`${card.color} p-3 rounded-2xl text-white`}>
              {card.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}