import { useEffect, useState } from "react";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { FiShoppingCart } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import CartDrawer from "./CartDrawer";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openCart, setOpenCart] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { totalItem } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menus = [
  { title: "Home", link: "#home" },
  { title: "Menu", link: "#menu" },
  { title: "Tentang", link: "#tentang" },
  { title: "Galeri", link: "#galeri" },
  { title: "Testimoni", link: "#testimoni" },
];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-lg"
          : "bg-[#FFF8F0]/90 backdrop-blur-md"
      }`}
    >
      <div className="max-w-[1500px] mx-auto px-5 lg:px-10">

        <div className="h-20 flex items-center justify-between">

          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-3 shrink-0"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#8B4513] flex items-center justify-center text-white text-2xl shadow-md">
              🍞
            </div>

            <div>

              <h1 className="text-xl lg:text-2xl font-bold text-[#2D1810] leading-none">
                Crust Toast
              </h1>

              <p className="text-xs text-gray-500 mt-1">
                Fresh Every Day
              </p>

            </div>

          </a>

          {/* Desktop Menu */}

          <nav className="hidden lg:flex items-center gap-9">

            {menus.map((menu) => (

                <a
                    key={menu.title}
                    href={menu.link}
                    className="relative text-[17px] font-medium text-[#2D1810] hover:text-[#8B4513] transition-all duration-300 group"
                >
                    {menu.title}

                    <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-[#8B4513] transition-all duration-300 group-hover:w-full"></span>

                </a>
            ))}

          </nav>

          {/* Right */}

          <div className="hidden lg:flex items-center gap-5">

            <button
                onClick={() => setOpenCart(true)}
                className="relative group"
                >

                <FiShoppingCart
                    size={24}
                    className="text-[#2D1810] group-hover:text-[#8B4513] duration-300"
                />

                {totalItem > 0 && (

                    <span className="absolute -top-2 -right-2 bg-red-500 text-white min-w-[20px] h-5 px-1 rounded-full flex items-center justify-center text-[11px] font-bold shadow">

                    {totalItem}

                    </span>

                )}

            </button>

            <a
            href="#menu"
            className="bg-[#8B4513] hover:bg-[#6F360F] text-white px-7 py-3 rounded-full font-semibold transition duration-300 shadow-md hover:shadow-lg"
            >

            Pesan Sekarang

            </a>

          </div>

          {/* Mobile */}

          <button
            onClick={() => setOpenCart(true)}
            className="relative lg:hidden mr-3"
            >

            <FiShoppingCart size={24} />

            {totalItem > 0 && (

                <span className="absolute -top-2 -right-2 bg-red-500 text-white min-w-[20px] h-5 px-1 rounded-full flex items-center justify-center text-[11px]">

                {totalItem}

                </span>

            )}

          </button>

        </div>

      </div>

      {/* Mobile Menu */}

      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <div className="bg-white border-t">

          {menus.map((menu) => (

            <a
              key={menu.title}
              href={menu.link}
              className="block px-6 py-4 border-b hover:bg-[#FFF8F0]"
            >
              {menu.title}
            </a>

          ))}

          <div className="p-5">

            <button className="w-full bg-[#8B4513] text-white py-3 rounded-full font-semibold">
              Pesan Sekarang
            </button>

          </div>

        </div>

      </div>

      <CartDrawer
        isOpen={openCart}
        onClose={() => setOpenCart(false)}
      />  

    </header>
  );
}