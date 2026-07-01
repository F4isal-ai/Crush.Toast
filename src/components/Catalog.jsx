import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { FaSearch } from "react-icons/fa";
import ProductCard from "./ProductCard";
import ProductModal from "./ProductModal";

export default function Catalog() {
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [search, setSearch] = useState("");

  const [kategori, setKategori] = useState("Semua");

  const getMenu = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/menu"
      );

      setMenus(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getMenu();
  }, []);

  const categories = useMemo(() => {
    const list = [
      "Semua",
      ...new Set(
        menus.map((item) => item.nama_kategori)
      ),
    ];

    return list;
  }, [menus]);

  const filteredMenu = menus.filter((item) => {
    const cocokNama = item.nama_menu
      .toLowerCase()
      .includes(search.toLowerCase());

    const cocokKategori =
      kategori === "Semua" ||
      item.nama_kategori === kategori;

    return cocokNama && cocokKategori;
  });

  return (
    <section
      id="menu"
      className="py-24 bg-[#FFF8F0]"
    >
      <div className="max-w-7xl mx-auto px-5">

        <div className="text-center">

          <span className="uppercase tracking-[5px] text-[#8B4513] font-semibold">

            Katalog Produk

          </span>

          <h2 className="text-5xl font-bold text-[#2D1810] mt-3">

            Temukan Menu Favoritmu

          </h2>

          <p className="text-gray-500 mt-4">

            Semua menu dibuat fresh setiap hari menggunakan bahan premium.

          </p>

        </div>

        {/* SEARCH */}

        <div className="mt-12 flex flex-col lg:flex-row gap-5 justify-between items-center">

          <div className="relative w-full lg:w-96">

            <FaSearch className="absolute left-5 top-4 text-gray-400" />

            <input
              type="text"
              placeholder="Cari menu..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="w-full rounded-full border pl-12 pr-5 py-4 outline-none focus:border-[#8B4513]"
            />

          </div>

          {/* FILTER */}

          <div className="flex flex-wrap gap-3 justify-center">

            {categories.map((item) => (

              <button
                key={item}
                onClick={() =>
                  setKategori(item)
                }
                className={`px-6 py-3 rounded-full transition

                ${
                  kategori === item
                    ? "bg-[#8B4513] text-white"
                    : "bg-white hover:bg-[#8B4513] hover:text-white"
                }
                `}
              >
                {item}
              </button>

            ))}

          </div>

        </div>

        {/* GRID */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 mt-14">

          {loading ? (

            [...Array(8)].map((_, i) => (

              <div
                key={i}
                className="bg-white rounded-3xl h-[430px] animate-pulse"
              />

            ))

          ) : filteredMenu.length === 0 ? (

            <div className="col-span-4 text-center py-20">

              <h3 className="text-2xl font-semibold">

                Menu tidak ditemukan

              </h3>

            </div>

          ) : (

            filteredMenu.map((item) => (

              <ProductCard
                    item={item}
                    onClick={() => setSelectedProduct(item)}
              />

            ))

          )}

        </div>

      </div>

      <ProductModal
        isOpen={selectedProduct !== null}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddCart={(item) => {
            console.log(item);
            setSelectedProduct(null);
        }}
     />

    </section>
  );
}