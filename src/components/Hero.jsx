import heroImage from "../assets/image/HeroMenu.png";
import { FaStar } from "react-icons/fa";

export default function Hero() {
  return (
    <section id = "home" className="bg-[#FFF8F0] pt-40 lg:pt-44 pb-32 min-h-screen flex items-center">
      <div className="max-w-[1400px] mx-auto w-full px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}

          <div>

            <span className="inline-flex items-center gap-2 bg-[#FFE8CC] text-[#8B4513] px-5 py-2 rounded-full font-semibold text-sm">
              🔥 Fresh Every Day
            </span>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight">
              Roti Panggang
              <br />
              Premium
            </h1>

            <p className="mt-6 text-lg text-gray-600 leading-8 max-w-lg">
              Nikmati roti panggang premium dengan topping melimpah,
              dibuat fresh setiap hari menggunakan bahan pilihan
              berkualitas tinggi.
            </p>

            {/* Rating */}

            <div className="flex items-center gap-3 mt-8">

              <div className="flex text-yellow-500">

                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />

              </div>

              <span className="font-semibold text-[#2D1810]">
                4.9 (500+ Review)
              </span>

            </div>

            {/* Button */}

            <div className="flex flex-col sm:flex-row gap-4 mt-10">

              <button className="bg-[#8B4513] hover:bg-[#6F360F] text-white px-8 py-4 rounded-full font-semibold transition duration-300 shadow-lg">
                Pesan Sekarang
              </button>

              <button className="border-2 border-[#8B4513] text-[#8B4513] px-8 py-4 rounded-full font-semibold hover:bg-[#8B4513] hover:text-white transition">
                Lihat Menu
              </button>

            </div>

            {/* Statistik */}

            <div className="grid grid-cols-3 gap-4 lg:gap-8 mt-12">

              <div>

                <h2 className="text-3xl font-bold text-[#2D1810]">
                  500+
                </h2>

                <p className="text-gray-500 mt-2">
                  Customer
                </p>

              </div>

              <div>

                <h2 className="text-3xl font-bold text-[#2D1810]">
                  15+
                </h2>

                <p className="text-gray-500 mt-2">
                  Menu
                </p>

              </div>

              <div>

                <h2 className="text-3xl font-bold text-[#2D1810]">
                  4.9★
                </h2>

                <p className="text-gray-500 mt-2">
                  Rating
                </p>

              </div>

            </div>

          </div>

          {/* RIGHT */}

          <div className="relative flex justify-center mt-16 lg:mt-0">

            <div className="absolute w-[260px] h-[260px] sm:w-[360px] sm:h-[360px] lg:w-[520px] lg:h-[520px] bg-[#F7E3C6] rounded-full blur-3xl opacity-70"></div>

            <img
                src={heroImage}
                alt="Hero"
                className="w-full max-w-[350px] sm:max-w-[480px] lg:max-w-[650px] rounded-3xl shadow-2xl"
            />

          </div>

        </div>

      </div>
    </section>
  );
}