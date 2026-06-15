export default function SystemSettings() {
  return (
    <>
    <h1 className="text-2xl font-bold mb-6">System Settings</h1>
    <div className="grid justify-center mt-10">
    <div className="w-150 bg-white p-6 rounded-lg shadow-sm">
      <h2 className="text-lg font-semibold mb-4">System Settings</h2>

      <div className="grid grid-cols-2 gap-4">
        <input className="border p-2 rounded" placeholder="Website Name" />
        <input className="border p-2 rounded" placeholder="Contact Email" />
      </div>

      <button className="mt-4 bg-gray-800 text-white px-4 py-2 rounded">
        Save System
      </button>
    </div>
    </div>
    </>
  );
}