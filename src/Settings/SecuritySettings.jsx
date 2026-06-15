export default function SecuritySettings() {
  return (
    <>
    <h1 className="text-2xl font-bold mb-6">Security Settings</h1>
    <div className="grid justify-center mt-10">
    <div className="w-150 bg-white p-6 rounded-lg shadow-sm">
      <h2 className="text-lg font-semibold mb-4">Security</h2>

      <div className="grid gap-3">
        <input className="border p-2 rounded" type="password" placeholder="Current Password" />
        <input className="border p-2 rounded" type="password" placeholder="New Password" />
        <input className="border p-2 rounded" type="password" placeholder="Confirm Password" />
      </div>

      <button className="mt-4 bg-green-600 text-white px-4 py-2 rounded">
        Update Password
      </button>
    </div>
    </div>
    </>
  );
}