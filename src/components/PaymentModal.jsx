import {
  FaTimes,
  FaQrcode,
  FaWallet,
  FaInfoCircle,
} from "react-icons/fa";

import { motion, AnimatePresence } from "framer-motion";

import { useCart } from "../context/CartContext";
import qris from "../assets/image/qris.png";

export default function PaymentModal({

    isOpen,

    onClose,

    onFinish,

}) {

    const {

        cart,

        customer,

        subtotal,

        ongkir,

        grandTotal,

    } = useCart();

    if (!isOpen) return null;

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

                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[150]"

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

                        className="fixed inset-0 flex justify-center items-center p-4 z-[160]"

                    >

                        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden w-full max-w-lg">

                            {/* HEADER */}

                            <div className="bg-[#8B4513] text-white px-8 py-6 flex justify-between items-center">

                                <div>

                                    <h2 className="text-3xl font-bold">

                                        Pembayaran

                                    </h2>

                                    <p className="text-white/80 mt-1">

                                        Scan QRIS untuk menyelesaikan pembayaran

                                    </p>

                                </div>

                                <button

                                    onClick={onClose}

                                    className="w-11 h-11 rounded-full bg-white/20 hover:bg-white/30 duration-300 flex justify-center items-center"

                                >

                                    <FaTimes />

                                </button>

                            </div>

                            {/* CONTENT */}

                            <div className="p-8">

                                {/* QRIS */}

                                <div className="text-center">

                                    <div className="w-20 h-20 rounded-full bg-[#FFF8F0] flex justify-center items-center mx-auto">

                                        <FaQrcode

                                            size={38}

                                            className="text-[#8B4513]"

                                        />

                                    </div>

                                    <h3 className="text-2xl font-bold mt-5">

                                        QRIS Ropang Story

                                    </h3>

                                    <p className="text-gray-500 mt-2">

                                        Scan menggunakan aplikasi pembayaran favoritmu.

                                    </p>

                                </div>

                                {/* QR IMAGE */}

                                <div className="mt-8 flex justify-center">

                                    <img
                                    src={qris}
                                    alt="QRIS"
                                    className="w-72 rounded-2xl"
                                    />

                                </div>

                                {/* TOTAL */}

                                <div className="mt-8 bg-[#FFF8F0] rounded-2xl p-6">

                                    <div className="flex justify-between">

                                        <span>

                                            Subtotal

                                        </span>

                                        <span>

                                            Rp {Number(subtotal).toLocaleString("id-ID")}

                                        </span>

                                    </div>

                                    <div className="flex justify-between mt-3">

                                        <span>

                                            Ongkir

                                        </span>

                                        <span>

                                            Rp {Number(ongkir).toLocaleString("id-ID")}

                                        </span>

                                    </div>

                                    <hr className="my-4"/>

                                    <div className="flex justify-between items-center">

                                        <span className="text-lg font-semibold">

                                            Total Bayar

                                        </span>

                                        <span className="text-3xl font-bold text-[#8B4513]">

                                            Rp {Number(grandTotal).toLocaleString("id-ID")}

                                        </span>

                                    </div>

                                </div>

                                                                {/* COPY NOMINAL */}

                                <button
                                    onClick={() => {

                                        navigator.clipboard.writeText(
                                            grandTotal.toString()
                                        );

                                        alert("Nominal berhasil disalin.");

                                    }}
                                    className="mt-6 w-full border-2 border-[#8B4513] text-[#8B4513] py-4 rounded-2xl font-bold hover:bg-[#8B4513] hover:text-white duration-300"
                                >

                                    📋 Salin Nominal Pembayaran

                                </button>

                                {/* METODE PEMBAYARAN */}

                                <div className="mt-8">

                                    <div className="flex items-center gap-3">

                                        <FaWallet
                                            className="text-[#8B4513]"
                                        />

                                        <h4 className="font-bold text-lg">

                                            Bisa dibayar menggunakan

                                        </h4>

                                    </div>

                                    <div className="grid grid-cols-3 gap-3 mt-5">

                                        <div className="bg-[#FFF8F0] rounded-xl p-4 text-center font-semibold">

                                            DANA

                                        </div>

                                        <div className="bg-[#FFF8F0] rounded-xl p-4 text-center font-semibold">

                                            OVO

                                        </div>

                                        <div className="bg-[#FFF8F0] rounded-xl p-4 text-center font-semibold">

                                            GoPay

                                        </div>

                                        <div className="bg-[#FFF8F0] rounded-xl p-4 text-center font-semibold">

                                            ShopeePay

                                        </div>

                                        <div className="bg-[#FFF8F0] rounded-xl p-4 text-center font-semibold">

                                            BCA

                                        </div>

                                        <div className="bg-[#FFF8F0] rounded-xl p-4 text-center font-semibold">

                                            BRI

                                        </div>

                                    </div>

                                </div>

                                {/* PETUNJUK */}

                                <div className="mt-8 bg-yellow-50 border border-yellow-300 rounded-2xl p-5">

                                    <div className="flex gap-3">

                                        <FaInfoCircle
                                            size={22}
                                            className="text-yellow-600 mt-1"
                                        />

                                        <div>

                                            <h4 className="font-bold text-yellow-700">

                                                Cara Pembayaran

                                            </h4>

                                            <ol className="list-decimal ml-5 mt-3 space-y-2 text-gray-700">

                                                <li>

                                                    Scan QR Code di atas.

                                                </li>

                                                <li>

                                                    Pastikan nominal transfer sesuai.

                                                </li>

                                                <li>

                                                    Klik tombol
                                                    <b>
                                                        {" "}
                                                        Saya Sudah Bayar
                                                    </b>

                                                </li>

                                                <li>

                                                    WhatsApp akan terbuka otomatis.

                                                </li>

                                                <li>

                                                    Lampirkan screenshot bukti pembayaran.

                                                </li>

                                            </ol>

                                        </div>

                                    </div>

                                </div>

                                                                {/* BUTTON */}

                                <button
                                    onClick={() => {

                                        const daftarPesanan = cart
                                            .map(
                                                (item) =>
                                                    `• ${item.nama_menu} x${item.qty} = Rp ${Number(item.qty * item.harga).toLocaleString("id-ID")}`
                                            )
                                            .join("\n");

                                        const pesan = `🍞 *Halo Admin Ropang Story* 👋

Saya sudah melakukan pembayaran.

━━━━━━━━━━━━━━━━━━

👤 *Nama*
${customer.nama}

📱 *WhatsApp*
${customer.nomor}

🛵 *Metode*
${customer.metode}

📍 *Alamat*
${customer.metode === "delivery"
        ? customer.alamat
        : "Ambil Sendiri"}

📝 *Catatan*
${customer.catatan || "-"}

━━━━━━━━━━━━━━━━━━

📦 *Pesanan*

${daftarPesanan}

━━━━━━━━━━━━━━━━━━

💰 *Subtotal*
Rp ${Number(subtotal).toLocaleString("id-ID")}

🚚 *Ongkir*
Rp ${Number(ongkir).toLocaleString("id-ID")}

💵 *TOTAL*
Rp ${Number(grandTotal).toLocaleString("id-ID")}

━━━━━━━━━━━━━━━━━━

✅ Saya akan melampirkan screenshot bukti pembayaran setelah pesan ini terkirim.

Terima kasih 🙏`;

                                        const nomorAdmin =
                                            "6281564723754";

                                        window.open(

                                            `https://wa.me/${nomorAdmin}?text=${encodeURIComponent(
                                                pesan
                                            )}`,

                                            "_blank"

                                        );

                                        if (onFinish) {

                                            onFinish();

                                        }

                                    }}
                                    className="w-full mt-8 bg-[#8B4513] hover:bg-[#6F360F] text-white py-5 rounded-2xl text-lg font-bold duration-300"
                                >

                                    ✅ Saya Sudah Bayar

                                </button>

                                <p className="text-center text-gray-500 text-sm mt-4 leading-6">

                                    Setelah WhatsApp terbuka,
                                    silakan lampirkan screenshot
                                    bukti pembayaran sebelum mengirim pesan.

                                </p>

                            </div>

                        </div>

                    </motion.div>

                </>

            )}

        </AnimatePresence>

    );

}