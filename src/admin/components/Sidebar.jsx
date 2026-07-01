import {
  FaHome,
  FaUtensils,
  FaTags,
  FaImage,
  FaClipboardList,
  FaGift,
  FaCog,
} from "react-icons/fa";

import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {

  const location = useLocation();

  const menus = [
    {
      icon: <FaHome />,
      title: "Dashboard",
      path: "/admin",
    },
    {
      icon: <FaUtensils />,
      title: "Menu",
      path: "/admin/menu",
    },
    {
      icon: <FaTags />,
      title: "Kategori",
      path: "/admin/kategori",
    },
    {
      icon: <FaImage />,
      title: "Banner",
      path: "/admin/banner",
    },
    {
      icon: <FaGift />,
      title: "Promo",
      path: "/admin/promo",
    },
    {
      icon: <FaClipboardList />,
      title: "Pesanan",
      path: "/admin/pesanan",
    },
    {
      icon: <FaCog />,
      title: "Pengaturan",
      path: "/admin/settings",
    },
  ];

  return (
    <aside className="fixed top-0 left-0 w-72 h-screen bg-[#8B4513] text-white shadow-2xl">

      {/* Logo */}

      <div className="h-24 flex flex-col justify-center items-center border-b border-white/20">

        <div className="text-5xl">

          🍞

        </div>

        <h1 className="font-bold text-2xl mt-2">

          Ropang Story

        </h1>

      </div>

      {/* Menu */}

      <nav className="mt-6 px-4">

        {menus.map((menu) => (

          <Link
            key={menu.path}
            to={menu.path}
            className={`flex items-center gap-4 px-5 py-4 rounded-xl mb-2 transition

            ${
              location.pathname === menu.path
                ? "bg-white text-[#8B4513] shadow-lg"
                : "hover:bg-[#6F360F]"
            }
            `}
          >
            <span className="text-lg">

              {menu.icon}

            </span>

            <span className="font-medium">

              {menu.title}

            </span>

          </Link>

        ))}

      </nav>

    </aside>
  );
}