import { useState } from "react";
import SidebarSettings from "../Settings/SidebarSettings";
import SecuritySettings from "../Settings/SecuritySettings";
import SystemSettings from "../Settings/SystemSettings";
// import AdminSettings from "../Settings/AdminSettings"; 
import ProfileSettings from "../Settings/ProfileSettings";

export default function Settings() {
  const [active, setActive] = useState("profile");

  const renderPage = () => {
    switch (active) {
      case "profile":
        return <ProfileSettings />;
      case "security":
        return <SecuritySettings />;
      case "system":
        return <SystemSettings  />;
      case "admin":
        return <AdminSettings />;
      default:
        return <ProfileSettings />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <SidebarSettings active={active} setActive={setActive} />

      <main className="flex-1 ml-55 p-6">
        {renderPage()}
      </main>
    </div>
  );
}