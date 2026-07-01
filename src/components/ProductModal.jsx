import { useEffect, useState } from "react";
import { FaTimes, FaStar, FaMinus, FaPlus } from "react-icons/fa";
import { useCart } from "../context/CartContext";

export default function ProductModal({
  isOpen,
  onClose,
  product,
}) {
  const [qty, setQty] = useState(1);
  const [catatan, setCatatan] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    if (isOpen) {
      setQty(1);
      setCatatan("");
    }
  }, [isOpen]);

  if (!isOpen || !product) return null;

  const total = product.harga * qty;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 px-4">

      <div className="bg-white rounded-3xl w-full max-w-4xl overflow-hidden animate-fade">

        <div className="grid lg:grid-cols-2">

          {/* FOTO */}

          <div className="relative">

            <img
              src={`http://localhost:5000/uploads/${product.gambar}`}
              alt={product.nama_menu}
              className="w-full h-full object-cover"
            />

            <button
              onClick={onClose}
              className="absolute top-5 right-5 bg-white rounded-full w-10 h-10 flex justify-center items-center shadow"
            >
              <FaTimes />
            </button>

          </div>

          {/* CONTENT */}

          <div className="p-8">

            <div className="flex gap-1 text-yellow-400 mb-3">

              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />

            </div>

            <h2 className="text-4xl font-bold text-[#2D1810]">

              {product.nama_menu}

            </h2>

            <p className="text-gray-500 mt-2">

              {product.nama_kategori}

            </p>

            <h3 className="text-3xl font-bold text-[#8B4513] mt-5">

              Rp {Number(product.harga).toLocaleString("id-ID")}

            </h3>

            <p className="text-gray-600 mt-5 leading-8">

              {product.deskripsi}

            </p>

            {/* JUMLAH */}

            <div className="mt-8">

              <label className="font-semibold">

                Jumlah

              </label>

              <div className="flex items-center gap-5 mt-3">

                <button
                  onClick={() =>
                    qty > 1 && setQty(qty - 1)
                  }
                  className="w-10 h-10 rounded-full bg-gray-200"
                >
                  <FaMinus />
                </button>

                <span className="text-2xl font-bold">

                  {qty}

                </span>

                <button
                  onClick={() =>
                    setQty(qty + 1)
                  }
                  className="w-10 h-10 rounded-full bg-[#8B4513] text-white"
                >
                  <FaPlus />
                </button>

              </div>

            </div>

            {/* CATATAN */}

            <div className="mt-8">

              <label className="font-semibold">

                Catatan

              </label>

              <textarea
                rows="4"
                value={catatan}
                onChange={(e) =>
                  setCatatan(e.target.value)
                }
                placeholder="Contoh : Jangan terlalu manis..."
                className="w-full border rounded-2xl p-4 mt-3 resize-none"
              />

            </div>

            {/* TOTAL */}

            <div className="mt-8 flex justify-between">

              <h3 className="text-xl font-semibold">

                Total

              </h3>

              <h2 className="text-3xl font-bold text-[#8B4513]">

                Rp {Number(total).toLocaleString("id-ID")}

              </h2>

            </div>

            {/* BUTTON */}

            <button
              onClick={() => {

                    addToCart({

                        ...product,

                        qty,

                        catatan,

                    });

                    onClose();

                }
              }
              className="mt-8 w-full bg-[#8B4513] hover:bg-[#6F360F] text-white py-4 rounded-full text-lg font-semibold duration-300"
            >
              Tambahkan ke Keranjang
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}