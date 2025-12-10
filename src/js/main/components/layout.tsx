import { Outlet } from "react-router-dom";
import { Sidebar } from "./sidebar";

export const Layout = () => {
  console.log("Page rendered");
  return (
    <div className="bg-gray-600 h-screen text-white flex flex-row">
      <Sidebar />
      <main className="flex-1 overflow-auto p-4">
        <Outlet />
      </main>
    </div>
  );
};
