export default function ProfileSettings() {
  return (
    <>
    <h1 className="text-2xl font-bold mb-6">Profile Settings</h1>
    <div className="grid justify-center mt-10">
    <div className="w-150 grid justify-center bg-white p-10 rounded-lg shadow-sm">
      <h2 className="text-lg font-semibold mb-4">Profile Settings</h2>

      <div className="grid grid-cols-2 gap-4">
        <input className="border p-2 rounded" placeholder="Full Name" />
        <input className="border p-2 rounded" placeholder="Username" />
        <input className="border p-2 rounded col-span-2" placeholder="Email" />
      </div>

      <button className="mt-4 bg-purple-600 text-white px-4 py-2 rounded">
        Save Profile
      </button>
    </div>
    </div>
    </>
  );
}