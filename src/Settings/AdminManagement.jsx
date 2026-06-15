export default function AdminSettings() {
  return (
    <>
    <h1 className="text-2xl font-bold mb-6">Admin Management</h1>
    <div className="grid justify-center mt-10">
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <h2 className="text-lg font-semibold mb-4">Admin Panel</h2>

      <div className="grid grid-cols-3 gap-4">
        <input className="border p-2 rounded" placeholder="Username" />
        <input className="border p-2 rounded" type="password" placeholder="Password" />
        <select className="border p-2 rounded">
          <option>Admin</option>
          <option>Super Admin</option>
        </select>
      </div>

      <button className="mt-4 bg-red-600 text-white px-4 py-2 rounded">
        Create Admin
      </button>
    </div>
    </div>
    </>
  );
}