import { FaUserCircle } from "react-icons/fa";

export default function Topbar() {
  return (
    <header className="fixed top-0 left-72 right-0 h-20 bg-white shadow-sm border-b border-gray-200 flex items-center justify-between px-8 z-40">

      <div>
        <h1 className="text-2xl font-bold text-[#2D1810]">
          Dashboard Admin
        </h1>

        <p className="text-gray-500 text-sm">
          Selamat datang di Dashboard Ropang Story
        </p>
      </div>

      <div className="flex items-center gap-4">

        <FaUserCircle
          size={42}
          className="text-[#8B4513]"
        />

        <div>
          <h3 className="font-semibold text-[#2D1810]">
            Administrator
          </h3>

          <p className="text-sm text-gray-500">
            Super Admin
          </p>
        </div>

      </div>

    </header>
  );
}