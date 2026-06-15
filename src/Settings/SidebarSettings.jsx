const items = [
  { id: "profile", label: "Profile", icon: "👤" },
  { id: "security", label: "Security", icon: "🔒" },
  { id: "system", label: "System", icon: "⚙️" },
  { id: "admin", label: "Admin", icon: "🛡️" },
];

export default function SidebarSettings({ active, setActive }) {
  return (
    <aside className="w-55 fixed h-full bg-white border-r p-4">
      <h1 className="font-semibold mb-12">⚙️ Settings</h1>
    

      {items.map((item) => (
        <div
          key={item.id}
          onClick={() => setActive(item.id)}
          className={`flex items-center gap-2 p-6 rounded cursor-pointer mb-1 ${
            active === item.id
              ? "bg-gray-100 text-black font-medium"
              : "text-gray-500"
          }`}
        >
          <span>{item.icon}</span>
          {item.label}
        </div>
      ))}
    </aside>
  );
}