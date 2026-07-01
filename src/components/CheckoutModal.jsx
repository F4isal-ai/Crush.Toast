import {
  FaTimes,
  FaStore,
  FaMotorcycle,
  FaUser,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaStickyNote,
} from "react-icons/fa";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { useCart } from "../context/CartContext";
import PaymentModal from "./PaymentModal";

export default function CheckoutModal({
  isOpen,
  onClose,
  onQRIS,
  onCOD,
}) {

  const {

    cart,

    customer,

    updateCustomer,

    subtotal,

    ongkir,

    grandTotal,

  } = useCart();
  const [openPayment, setOpenPayment] = useState(false);

  useEffect(() => {

    if (!isOpen) return;

    document.body.style.overflow = "hidden";

    return () => {

      document.body.style.overflow = "auto";

    };

  }, [isOpen]);

  return (

    <AnimatePresence>

      {isOpen && (

        <>

          {/* BACKDROP */}

          <motion.div

            initial={{ opacity: 0 }}

            animate={{ opacity: 1 }}

            exit={{ opacity: 0 }}

            onClick={onClose}

            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[120]"

          />

          {/* MODAL */}

          <motion.div

            initial={{
              opacity: 0,
              scale: 0.9,
            }}

            animate={{
              opacity: 1,
              scale: 1,
            }}

            exit={{
              opacity: 0,
              scale: 0.9,
            }}

            transition={{
              duration: 0.25,
            }}

            className="fixed inset-0 flex justify-center items-center p-4 z-[130]"

          >

            <div className="bg-white rounded-3xl w-full max-w-[1200px] max-h-[92vh] overflow-hidden shadow-2xl">

              {/* HEADER */}

              <div className="bg-[#8B4513] text-white px-8 py-6 flex justify-between items-center">

                <div>

                  <h2 className="text-3xl font-bold">

                    Checkout Pesanan

                  </h2>

                  <p className="text-white/80 mt-1">

                    Lengkapi data pelanggan sebelum pembayaran

                  </p>

                </div>

                <button

                  onClick={onClose}

                  className="w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 flex justify-center items-center duration-300"

                >

                  <FaTimes size={20} />

                </button>

              </div>

              {/* BODY */}

              <div className="grid lg:grid-cols-2 h-[78vh]">

                {/* ================================= */}

                {/* FORM */}

                {/* ================================= */}

                <div className="overflow-y-auto p-8">

                  <h3 className="text-2xl font-bold text-[#2D1810] mb-6">

                    Informasi Customer

                  </h3>

                  <div className="space-y-6">

                                        {/* ========================= */}
                    {/* NAMA */}
                    {/* ========================= */}

                    <div>

                      <label className="font-semibold flex items-center gap-2 mb-2">

                        <FaUser className="text-[#8B4513]" />

                        Nama Lengkap

                      </label>

                      <input
                        type="text"
                        value={customer.nama}
                        onChange={(e) =>
                          updateCustomer({
                            nama: e.target.value,
                          })
                        }
                        placeholder="Masukkan nama lengkap"
                        className="w-full border rounded-2xl px-5 py-4 outline-none focus:border-[#8B4513] focus:ring-2 focus:ring-[#8B4513]/20 duration-300"
                      />

                    </div>

                    {/* ========================= */}
                    {/* WHATSAPP */}
                    {/* ========================= */}

                    <div>

                      <label className="font-semibold flex items-center gap-2 mb-2">

                        <FaPhoneAlt className="text-[#8B4513]" />

                        Nomor WhatsApp

                      </label>

                      <input
                        type="text"
                        value={customer.nomor}
                        onChange={(e) =>
                          updateCustomer({
                            nomor: e.target.value,
                          })
                        }
                        placeholder="08xxxxxxxxxx"
                        className="w-full border rounded-2xl px-5 py-4 outline-none focus:border-[#8B4513] focus:ring-2 focus:ring-[#8B4513]/20 duration-300"
                      />

                    </div>

                    {/* ========================= */}
                    {/* METODE */}
                    {/* ========================= */}

                    <div>

                      <label className="font-semibold mb-3 block">

                        Metode Pesanan

                      </label>

                      <div className="grid grid-cols-2 gap-4">

                        <button
                          type="button"
                          onClick={() =>
                            updateCustomer({
                              metode: "pickup",
                            })
                          }
                          className={`rounded-2xl border p-5 duration-300 flex flex-col items-center gap-3

                          ${
                            customer.metode === "pickup"
                              ? "bg-[#8B4513] text-white border-[#8B4513]"
                              : "bg-white hover:border-[#8B4513]"
                          }
                          `}
                        >

                          <FaStore size={28} />

                          <span className="font-semibold">

                            Ambil Sendiri

                          </span>

                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            updateCustomer({
                              metode: "delivery",
                            })
                          }
                          className={`rounded-2xl border p-5 duration-300 flex flex-col items-center gap-3

                          ${
                            customer.metode === "delivery"
                              ? "bg-[#8B4513] text-white border-[#8B4513]"
                              : "bg-white hover:border-[#8B4513]"
                          }
                          `}
                        >

                          <FaMotorcycle size={28} />

                          <span className="font-semibold">

                            Delivery

                          </span>

                        </button>

                      </div>

                    </div>

                    {/* ========================= */}
                    {/* ALAMAT */}
                    {/* ========================= */}

                    {customer.metode === "delivery" && (

                      <div>

                        <label className="font-semibold flex items-center gap-2 mb-2">

                          <FaMapMarkerAlt className="text-[#8B4513]" />

                          Alamat Lengkap

                        </label>

                        <textarea
                          rows="4"
                          value={customer.alamat}
                          onChange={(e) =>
                            updateCustomer({
                              alamat: e.target.value,
                            })
                          }
                          placeholder="Masukkan alamat lengkap"
                          className="w-full border rounded-2xl px-5 py-4 outline-none resize-none focus:border-[#8B4513] focus:ring-2 focus:ring-[#8B4513]/20 duration-300"
                        />

                      </div>

                    )}

                    {/* ========================= */}
                    {/* CATATAN */}
                    {/* ========================= */}

                    <div>

                      <label className="font-semibold flex items-center gap-2 mb-2">

                        <FaStickyNote className="text-[#8B4513]" />

                        Catatan Tambahan

                      </label>

                      <textarea
                        rows="4"
                        value={customer.catatan}
                        onChange={(e) =>
                          updateCustomer({
                            catatan: e.target.value,
                          })
                        }
                        placeholder="Contoh: Jangan terlalu manis, saus dipisah..."
                        className="w-full border rounded-2xl px-5 py-4 outline-none resize-none focus:border-[#8B4513] focus:ring-2 focus:ring-[#8B4513]/20 duration-300"
                      />

                    </div>

                  </div>

                </div>

                                {/* ================================= */}
                {/* RINGKASAN PESANAN */}
                {/* ================================= */}

                <div className="bg-[#FFF8F0] flex flex-col">

                  <div className="p-8 border-b">

                    <h3 className="text-2xl font-bold text-[#2D1810]">

                      Ringkasan Pesanan

                    </h3>

                    <p className="text-gray-500 mt-1">

                      Periksa kembali pesananmu sebelum pembayaran.

                    </p>

                  </div>

                  {/* LIST MENU */}

                  <div className="flex-1 overflow-y-auto p-8 space-y-5">

                    {cart.length === 0 ? (

                      <div className="text-center py-20 text-gray-500">

                        Keranjang masih kosong

                      </div>

                    ) : (

                      cart.map((item) => (

                        <div
                          key={item.id}
                          className="flex gap-4 border-b pb-5"
                        >

                          <img
                            src={`http://localhost:5000/uploads/${item.gambar}`}
                            alt={item.nama_menu}
                            className="w-20 h-20 rounded-2xl object-cover"
                            onError={(e) => {
                              e.target.src =
                                "https://placehold.co/100x100/F5E6D3/8B4513?text=Ropang";
                            }}
                          />

                          <div className="flex-1">

                            <h4 className="font-bold text-lg">

                              {item.nama_menu}

                            </h4>

                            <p className="text-gray-500">

                              Qty : {item.qty}

                            </p>

                            {item.catatan && (

                              <p className="text-sm italic text-[#8B4513] mt-1">

                                "{item.catatan}"

                              </p>

                            )}

                          </div>

                          <div className="text-right">

                            <h4 className="font-bold text-[#8B4513]">

                              Rp{" "}

                              {Number(
                                item.qty * item.harga
                              ).toLocaleString("id-ID")}

                            </h4>

                          </div>

                        </div>

                      ))

                    )}

                  </div>

                  {/* TOTAL */}

                  <div className="border-t bg-white p-8">

                    <div className="space-y-4">

                      <div className="flex justify-between">

                        <span>Subtotal</span>

                        <span>

                          Rp {Number(subtotal).toLocaleString("id-ID")}

                        </span>

                      </div>

                      <div className="flex justify-between">

                        <span>Ongkir</span>

                        <span>

                          Rp {Number(ongkir).toLocaleString("id-ID")}

                        </span>

                      </div>

                      <hr />

                      <div className="flex justify-between text-2xl font-bold">

                        <span>Total Bayar</span>

                        <span className="text-[#8B4513]">

                          Rp {Number(grandTotal).toLocaleString("id-ID")}

                        </span>

                      </div>

                    </div>

                    {/* BUTTON */}

                    <div className="grid gap-4 mt-8">

                      <button
                        onClick={() => {

                          if (!customer.nama.trim()) {

                            alert("Nama wajib diisi");

                            return;

                          }

                          if (!customer.nomor.trim()) {

                            alert("Nomor WhatsApp wajib diisi");

                            return;

                          }

                          if (
                            customer.metode === "delivery" &&
                            !customer.alamat.trim()
                          ) {

                            alert("Alamat wajib diisi");

                            return;

                          }

                          setOpenPayment(true);

                          
                        }}
                        className="bg-[#8B4513] hover:bg-[#6F360F] text-white py-4 rounded-2xl text-lg font-bold duration-300"
                      >

                        📱 Bayar dengan QRIS

                      </button>

                      <button
                        onClick={() => {

                          if (!customer.nama.trim()) {

                            alert("Nama wajib diisi");

                            return;

                          }

                          if (!customer.nomor.trim()) {

                            alert("Nomor WhatsApp wajib diisi");

                            return;

                          }

                          if (
                            customer.metode === "delivery" &&
                            !customer.alamat.trim()
                          ) {

                            alert("Alamat wajib diisi");

                            return;

                          }

                          onCOD({

                            customer,

                            cart,

                            subtotal,

                            ongkir,

                            grandTotal,

                          });

                        }}
                        className="border-2 border-[#8B4513] text-[#8B4513] py-4 rounded-2xl text-lg font-bold hover:bg-[#8B4513] hover:text-white duration-300"
                      >

                        💵 Bayar di Tempat (COD)

                      </button>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </motion.div>

        </>

      )}

      <PaymentModal

    isOpen={openPayment}

    onClose={() => setOpenPayment(false)}

    onFinish={() => {

        setOpenPayment(false);

        onClose();

    }}

/>

    </AnimatePresence>

  );

}