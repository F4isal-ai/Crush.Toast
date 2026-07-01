import { useEffect, useState } from "react";
import axios from "axios";
import { FaPlus, FaEdit, FaTrash, FaSearch } from "react-icons/fa";
import MenuModal from "../components/MenuModal";

export default function Menu() {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [openModal, setOpenModal] = useState(false);

  // ==========================
  // GET DATA MENU
  // ==========================
  const getMenu = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/menu");
      setMenu(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getMenu();
  }, []);

  // ==========================
  // FILTER SEARCH
  // ==========================

  const filteredMenu = menu.filter((item) =>
    item.nama_menu.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {/* HEADER */}
      <div className="flex flex-col lg:flex-row justify-between gap-4 items-center mb-8">

        <div>
          <h1 className="text-4xl font-bold text-[#2D1810]">
            Kelola Menu
          </h1>

          <p className="text-gray-500 mt-2">
            Tambah, edit, dan hapus menu Ropang Story
          </p>
        </div>

        <button
        onClick={() => setOpenModal(true)}
        className="flex items-center gap-2 bg-[#8B4513] hover:bg-[#6F360F] text-white px-6 py-3 rounded-xl shadow-lg"
        >
        <FaPlus />
        Tambah Menu
        </button>

      </div>

      {/* SEARCH */}

      <div className="flex justify-between items-center mb-6">

        <div className="relative w-[350px]">

            <FaSearch className="absolute left-4 top-4 text-gray-400" />

            <input
            type="text"
            placeholder="Cari menu..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-xl pl-12 pr-4 py-3 outline-none focus:border-[#8B4513]"
            />

        </div>

        </div>

      {/* TABLE */}

      <div className="bg-white rounded-2xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-[#8B4513] text-white">

            <tr>

              <th className="p-4">No</th>

              <th>Foto</th>

              <th>Nama Menu</th>

              <th>Kategori</th>

              <th>Harga</th>

              <th>Stok</th>

              <th>Status</th>

              <th>Aksi</th>

            </tr>

          </thead>

          <tbody>

            {loading ? (

              <tr>

                <td
                  colSpan="8"
                  className="text-center py-10"
                >
                  Memuat data...
                </td>

              </tr>

            ) : filteredMenu.length === 0 ? (

              <tr>

                <td
                  colSpan="8"
                  className="text-center py-10 text-gray-500"
                >
                  Tidak ada data menu
                </td>

              </tr>

            ) : (

              filteredMenu.map((item, index) => (

                <tr
                  key={item.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="text-center p-4">
                    {index + 1}
                  </td>

                  <td className="text-center">

                    <img
                      src={`http://localhost:5000/uploads/${item.gambar}`}
                      alt={item.nama_menu}
                      className="w-16 h-16 object-cover rounded-xl mx-auto"
                      onError={(e) => {
                        e.target.src =
                          "https://placehold.co/80x80?text=No+Image";
                      }}
                    />

                  </td>

                  <td className="font-semibold">
                    {item.nama_menu}
                  </td>

                  <td>
                    {item.nama_kategori}
                  </td>

                  <td>
                    Rp {Number(item.harga).toLocaleString("id-ID")}
                  </td>

                  <td className="text-center">
                    {item.stok}
                  </td>

                  <td className="text-center">

                    {item.stok > 0 ? (

                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                        Tersedia
                      </span>

                    ) : (

                      <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm">
                        Habis
                      </span>

                    )}

                  </td>

                  <td>

                    <div className="flex justify-center gap-3">

                      <button
                        className="bg-yellow-500 hover:bg-yellow-600 text-white p-3 rounded-lg transition"
                      >
                        <FaEdit />
                      </button>

                      <button
                        className="bg-red-500 hover:bg-red-600 text-white p-3 rounded-lg transition"
                      >
                        <FaTrash />
                      </button>

                    </div>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    <MenuModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        onSave={(data) => {
            console.log(data);
            setOpenModal(false);
        }}
    />

    </div>
  );
}