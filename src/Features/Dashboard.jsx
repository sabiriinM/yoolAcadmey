// import Sidebar from "./Sidebar"
// export default function Dashboard() {
//   return (
//     <div className="flex">

//       <Sidebar />

//       <main className="ml-63 flex-1 p-6">
//         <h1 className="text-3xl font-bold">
//           Dashboard
//         </h1>

//         <p className="mt-2 text-gray-500">
//           Welcome Admin
//         </p>
//       </main>

//     </div>
//   );
// }


import Sidebar from "./Sidebar";
// Fiiro gaar ah: Haddii aad rabto inaad isticmaasho icons, waxaad soo dejisan kartaa lucide-react (`npm install lucide-react`)
// Haddii kale, waad iska deyn kartaa ama waxaad ku beddelan kartaa sawirro/emoji.

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-800 font-sans">
      
      {/* 1. Sidebar-kaaga */}
      <Sidebar />

      {/* 2. Qaybta Weyn ee Dashboard-ka */}
      {/* Waxaan u beddelay ml-64 (waa Tailwind standard) beddelkii ml-63 */}
      <main className="ml-64 flex-1 p-8 space-y-8">
        
        {/* Header-ka Sare */}
        <div className="flex items-center justify-between border-b border-gray-200 pb-5">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
              Dashboard
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Ku soo dhowaw Admin, kani waa dulmarka ganacsigaaga maanta.
            </p>
          </div>
          
          {/* Badhanka Raadinta ama Profile-ka */}
          <div className="flex items-center space-x-4">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium shadow-sm hover:bg-blue-700 transition">
              + Warbixin Cusub
            </button>
          </div>
        </div>

        {/* 3. Kaararka Warbixinta (Stats Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Kaarka 1aad */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-400 uppercase tracking-wider">Dakhliga Total-ka</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">$24,500</h3>
              <span className="text-xs text-green-500 font-semibold mt-2 inline-block">↑ +12% bishaan</span>
            </div>
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl text-xl">💰</div>
          </div>

          {/* Kaarka 2aad */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-400 uppercase tracking-wider">Macaamiisha Cusub</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">1,240</h3>
              <span className="text-xs text-green-500 font-semibold mt-2 inline-block">↑ +4.3% todobaadkan</span>
            </div>
            <div className="p-3 bg-green-50 text-green-600 rounded-xl text-xl">👥</div>
          </div>

          {/* Kaarka 3aad */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-400 uppercase tracking-wider">Dalabaadka (Orders)</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">452</h3>
              <span className="text-xs text-red-500 font-semibold mt-2 inline-block">↓ -2% shalay</span>
            </div>
            <div className="p-3 bg-amber-50 text-amber-600 rounded-xl text-xl">📦</div>
          </div>

          {/* Kaarka 4aad */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-400 uppercase tracking-wider">Booqdayaasha (Views)</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">14,230</h3>
              <span className="text-xs text-green-500 font-semibold mt-2 inline-block">↑ +18% bishaan</span>
            </div>
            <div className="p-3 bg-purple-50 text-purple-600 rounded-xl text-xl">📈</div>
          </div>

        </div>

        {/* 4. Qaybta Dhexda: Garaaf iyo Waxqabadkii u dambeeyay */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Shaxanka / Garaafka (Halkan waxaad dhex gelin kartaa Recharts ama Chart.js) */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 lg:col-span-2 min-h-[300px] flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">Dulmarka Iibka</h3>
              <span className="text-sm text-blue-600 cursor-pointer font-medium hover:underline">Eeg faahfaahinta</span>
            </div>
            {/* Booska Garaafka (Placeholder) */}
            <div className="flex-1 bg-gray-50 rounded-xl border border-dashed border-gray-200 flex items-center justify-center text-gray-400">
              [ Meesha Garaafka/Chart-ka - Ku dar Recharts ]
            </div>
          </div>

          {/* Waxqabadkii u dambeeyay (Recent Activity) */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Dhaqdhaqaaqa dhowaan</h3>
            <div className="space-y-4">
              
              <div className="flex items-start space-x-3 text-sm">
                <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5 flex-shrink-0"></div>
                <div>
                  <p className="font-semibold text-gray-800">Axmed Cali wuxuu iibsaday Pro Plan</p>
                  <p className="text-xs text-gray-400">2 daqiiqo kahor</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-sm">
                <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 flex-shrink-0"></div>
                <div>
                  <p className="font-semibold text-gray-800">Caaisho Cumar waxay samaysay account cusub</p>
                  <p className="text-xs text-gray-400">45 daqiiqo kahor</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-sm">
                <div className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 flex-shrink-0"></div>
                <div>
                  <p className="font-semibold text-gray-800">Codsiga lacag bixinta #4301 waa la diiday</p>
                  <p className="text-xs text-gray-400">2 saac kahor</p>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* 5. Shaxda Macaamiisha (Recent Users Table) */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h3 className="text-lg font-bold text-gray-900">Dalabaadkii u dambeeyay</h3>
            <button className="text-sm font-semibold text-blue-600 hover:text-blue-700">Eeg dhamaan</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-500">
              <thead className="text-xs text-gray-400 uppercase bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4 font-medium">Macmiilka</th>
                  <th className="px-6 py-4 font-medium">Alaabta</th>
                  <th className="px-6 py-4 font-medium">Taariikhda</th>
                  <th className="px-6 py-4 font-medium">Xaaladda</th>
                  <th className="px-6 py-4 font-medium text-right">Lacagta</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
                <tr className="hover:bg-gray-50/50 transition">
                  <td className="px-6 py-4 font-semibold text-gray-900">Maxamed Cabdi</td>
                  <td className="px-6 py-4 text-gray-500">MacBook Pro M3</td>
                  <td className="px-6 py-4 text-gray-400">Juun 14, 2026</td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 bg-green-50 text-green-700 rounded-full text-xs font-semibold">Guulaystay</span>
                  </td>
                  <td className="px-6 py-4 text-right font-bold text-gray-950">$1,999</td>
                </tr>
                <tr className="hover:bg-gray-50/50 transition">
                  <td className="px-6 py-4 font-semibold text-gray-900">Fadumo Cali</td>
                  <td className="px-6 py-4 text-gray-500">iPhone 15 Pro</td>
                  <td className="px-6 py-4 text-gray-400">Juun 13, 2026</td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-semibold">Wuu Sugayaa</span>
                  </td>
                  <td className="px-6 py-4 text-right font-bold text-gray-950">$999</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </main>
    </div>
  );
}