import {
  FaTimes,
  FaTrash,
  FaMinus,
  FaPlus,
  FaShoppingBag,
  FaArrowRight,
} from "react-icons/fa";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { useCart } from "../context/CartContext";
import CheckoutModal from "./CheckoutModal";

export default function CartDrawer({ isOpen, onClose }) {

  const {
    cart,
    subtotal,
    totalItem,
    increase,
    decrease,
    removeItem,
    clearCart,
  } = useCart();

  const [openCheckout, setOpenCheckout] = useState(false);

  return (

    <>

      {/* =============================== */}
      {/* BACKDROP */}
      {/* =============================== */}

      <AnimatePresence>

        {isOpen && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[90]"
          />

        )}

      </AnimatePresence>

      {/* =============================== */}
      {/* DRAWER */}
      {/* =============================== */}

      <AnimatePresence>

        {isOpen && (

          <motion.div
            initial={{ x: 500 }}
            animate={{ x: 0 }}
            exit={{ x: 500 }}
            transition={{
              duration: 0.35,
              ease: "easeInOut",
            }}
            className="fixed right-0 top-0 h-screen w-full sm:w-[430px] bg-white shadow-2xl z-[100] flex flex-col"
          >

            {/* =============================== */}
            {/* HEADER */}
            {/* =============================== */}

            <div className="bg-[#8B4513] text-white px-6 py-5">

              <div className="flex justify-between items-center">

                <div>

                  <h2 className="text-2xl font-bold">

                    Keranjang Belanja

                  </h2>

                  <p className="text-sm text-white/80 mt-1">

                    {totalItem} Item Dipilih

                  </p>

                </div>

                <button
                  onClick={onClose}
                  className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex justify-center items-center duration-300"
                >

                  <FaTimes />

                </button>

              </div>

            </div>

            {/* =============================== */}
            {/* CONTENT */}
            {/* =============================== */}

            <div className="flex-1 overflow-y-auto bg-[#FAFAFA]">

              {cart.length === 0 ? (

                <div className="h-full flex flex-col justify-center items-center text-center px-8">

                  <div className="w-28 h-28 rounded-full bg-[#FFF8F0] flex justify-center items-center">

                    <FaShoppingBag
                      size={45}
                      className="text-[#8B4513]"
                    />

                  </div>

                  <h3 className="text-2xl font-bold mt-8">

                    Keranjang Masih Kosong

                  </h3>

                  <p className="text-gray-500 mt-3 leading-7">

                    Tambahkan menu favoritmu terlebih dahulu
                    sebelum melakukan checkout.

                  </p>

                  <button
                    onClick={onClose}
                    className="mt-8 bg-[#8B4513] hover:bg-[#6F360F] text-white px-8 py-3 rounded-full font-semibold duration-300"
                  >

                    Mulai Belanja

                  </button>

                </div>

              ) : (

                <div className="p-5 space-y-5">

                                      {cart.map((item) => (

                    <div
                      key={item.id}
                      className="bg-white rounded-3xl shadow-sm hover:shadow-lg duration-300 overflow-hidden"
                    >

                      <div className="flex gap-4 p-4">

                        {/* FOTO */}

                        <img
                          src={`http://localhost:5000/uploads/${item.gambar}`}
                          alt={item.nama_menu}
                          className="w-24 h-24 rounded-2xl object-cover border"
                          onError={(e) => {
                            e.target.src =
                              "https://placehold.co/120x120/F5E6D3/8B4513?text=Ropang";
                          }}
                        />

                        {/* CONTENT */}

                        <div className="flex-1">

                          <div className="flex justify-between">

                            <div>

                              <h3 className="text-lg font-bold text-[#2D1810]">

                                {item.nama_menu}

                              </h3>

                              <p className="text-sm text-gray-500">

                                {item.nama_kategori}

                              </p>

                            </div>

                            <button
                              onClick={() => removeItem(item.id)}
                              className="text-red-500 hover:bg-red-50 w-10 h-10 rounded-full flex justify-center items-center duration-300"
                            >

                              <FaTrash />

                            </button>

                          </div>

                          {/* HARGA */}

                          <div className="mt-2">

                            <span className="font-bold text-[#8B4513] text-lg">

                              Rp {Number(item.harga).toLocaleString("id-ID")}

                            </span>

                          </div>

                          {/* CATATAN */}

                          {item.catatan && (

                            <div className="mt-3 bg-[#FFF8F0] rounded-xl px-3 py-2">

                              <p className="text-xs text-gray-500">

                                Catatan

                              </p>

                              <p className="text-sm italic text-[#8B4513]">

                                "{item.catatan}"

                              </p>

                            </div>

                          )}

                          {/* QTY */}

                          <div className="flex justify-between items-center mt-5">

                            <div className="flex items-center gap-3">

                              <button
                                onClick={() => decrease(item.id)}
                                className="w-9 h-9 rounded-full bg-gray-200 hover:bg-gray-300 duration-300 flex justify-center items-center"
                              >

                                <FaMinus size={12} />

                              </button>

                              <span className="text-lg font-bold w-6 text-center">

                                {item.qty}

                              </span>

                              <button
                                onClick={() => increase(item.id)}
                                className="w-9 h-9 rounded-full bg-[#8B4513] hover:bg-[#6F360F] text-white duration-300 flex justify-center items-center"
                              >

                                <FaPlus size={12} />

                              </button>

                            </div>

                            <div className="text-right">

                              <p className="text-xs text-gray-500">

                                Subtotal

                              </p>

                              <h4 className="font-bold text-[#8B4513] text-lg">

                                Rp{" "}

                                {Number(
                                  item.qty * item.harga
                                ).toLocaleString("id-ID")}

                              </h4>

                            </div>

                          </div>

                        </div>

                      </div>

                    </div>

                  ))}

                </div>

              )}

            </div>

                        {/* =============================== */}
            {/* FOOTER */}
            {/* =============================== */}

            {cart.length > 0 && (

              <div className="border-t bg-white p-5 shadow-[0_-5px_20px_rgba(0,0,0,0.08)]">

                {/* TOTAL */}

                <div className="flex justify-between items-center mb-5">

                  <div>

                    <p className="text-sm text-gray-500">

                      Total Belanja

                    </p>

                    <h2 className="text-3xl font-bold text-[#8B4513]">

                      Rp {Number(subtotal).toLocaleString("id-ID")}

                    </h2>

                  </div>

                  <div className="bg-[#FFF8F0] px-4 py-2 rounded-xl">

                    <span className="text-sm font-semibold text-[#8B4513]">

                      {totalItem} Item

                    </span>

                  </div>

                </div>

                {/* BUTTON */}

                <div className="space-y-3">

                  <button
                    onClick={() => {
                      onClose();

                      setTimeout(() => {
                        setOpenCheckout(true);
                      }, 250);
                    }}
                    className="w-full bg-[#8B4513] hover:bg-[#6F360F] text-white py-4 rounded-2xl font-bold flex justify-center items-center gap-3 duration-300"
                  >

                    Checkout Sekarang

                    <FaArrowRight />

                  </button>

                  <button
                    onClick={clearCart}
                    className="w-full border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white py-3 rounded-2xl font-semibold duration-300"
                  >

                    Kosongkan Keranjang

                  </button>

                </div>

              </div>

            )}

          </motion.div>

        )}

      </AnimatePresence>

      {/* =============================== */}
      {/* CHECKOUT MODAL */}
      {/* =============================== */}

      <CheckoutModal

        isOpen={openCheckout}

        onClose={() => setOpenCheckout(false)}

        onQRIS={(data) => {

          console.log("QRIS :", data);

        }}

        onCOD={(data) => {

          console.log("COD :", data);

        }}

      />

    </>

  );

}