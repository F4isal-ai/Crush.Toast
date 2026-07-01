import {
  FaInstagram,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaClock,
  FaEnvelope,
} from "react-icons/fa";
import qrisFooter from "../assets/image/qris-footer.png";

export default function Footer() {
  return (
    <footer id="footer" className="bg-[#2D1810] text-white">

      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">

          {/* Logo */}

          <div>

            <div className="flex items-center gap-3">

              <div className="w-14 h-14 rounded-2xl bg-[#8B4513] flex items-center justify-center text-2xl">
                🍞
              </div>

              <div>

                <h2 className="text-2xl font-bold">
                  Crust Toast
                </h2>

                <p className="text-gray-300 text-sm">
                  Fresh Every Day
                </p>

              </div>

            </div>

            <p className="mt-6 text-gray-300 leading-8">
              Roti panggang premium dengan topping melimpah yang dibuat fresh
              setiap hari menggunakan bahan pilihan berkualitas.
            </p>

          </div>

          {/* Menu */}

          <div>

            <h3 className="text-xl font-bold mb-6">
              Menu
            </h3>

            <ul className="space-y-4 text-gray-300">

              <li>
                <a href="#">Home</a>
              </li>

              <li>
                <a href="#">Best Seller</a>
              </li>

              <li>
                <a href="#">Gallery</a>
              </li>

              <li>
                <a href="#">Testimoni</a>
              </li>

            </ul>

          </div>

          {/* Kontak */}

          <div>
              <h3 className="text-2xl font-bold mb-5">
                  Kontak
              </h3>

              <div className="space-y-3">

                  <p className="flex items-center gap-3">
                      <FaWhatsapp className="text-green-500" />
                      081564723754
                  </p>

                  <p className="flex items-center gap-3">
                      <FaEnvelope className="text-red-500" />
                      @crust.toast25@gmail.com
                  </p>

                  <p className="flex items-center gap-3">
                      <FaInstagram className="text-pink-500" />
                      @crusttoast
                  </p>

                  
                  <p className="flex items-center gap-3">
                      <FaMapMarkerAlt className="text-red-600" />
                      Kota Malang
                  </p>

              </div>
          </div>

          {/* Jam Operasional */}

          <div>

            <h3 className="text-xl font-bold mb-6">
              Jam Buka
            </h3>

            <div className="flex gap-3 text-gray-300">

              <FaClock className="mt-1" />

              <div>

                <p>Senin - Minggu</p>

                <p>08.00 - 21.00 WIB</p>

              </div>

            </div>

          </div>

          <div>

              <h3 className="text-xl font-bold text-white mb-5">

                  Scan QRIS

              </h3>

              <img
                  src={qrisFooter}
                  alt="QRIS"
                  className="w-36 rounded-xl bg-white p-2 shadow-lg"
              />

              <p className="text-gray-300 text-sm mt-3">

                  Kritik & Saran

              </p>

          </div>

        </div>

      </div>

      <div className="border-t border-[#4B2C20]">

        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-400 text-sm">
            © 2026 Ropang Story. All Rights Reserved.
          </p>

        </div>

      </div>

    </footer>
  );
}