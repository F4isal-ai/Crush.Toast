import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <Sidebar />

      {/* Content */}
      <div className="flex-1 lg:ml-72">

        <Topbar />

        <main className="p-6 lg:p-8 mt-20">

          <Outlet />

        </main>

      </div>

    </div>
  );
}