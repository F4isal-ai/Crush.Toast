import aboutImage from "../assets/image/About.png";
import { FaCheckCircle } from "react-icons/fa";

export default function About() {
  return (
    <section
      id="tentang"
      className="bg-white py-32"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">

        {/* Section Title */}
        <div className="text-center mb-20">

          <p className="uppercase tracking-[5px] text-[#8B4513] font-semibold">
            About Us
          </p>

          <h2 className="text-4xl lg:text-5xl font-bold text-[#2D1810] mt-3">
            Mengenal Lebih Dekat
            <br />
            Crust Toast
          </h2>

        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT */}

          <div className="relative">

            <img
              src={aboutImage}
              alt="About Ropang Story"
              className="w-full h-[520px] object-cover rounded-[28px] shadow-2xl"
            />

            <div className="absolute -bottom-6 left-8 bg-white rounded-2xl shadow-xl px-8 py-5">

              <h3 className="text-5xl font-extrabold text-[#8B4513]">
                500+
              </h3>

              <p className="text-gray-600 font-medium">
                Pelanggan Puas
              </p>

            </div>

          </div>

          {/* RIGHT */}

          <div>

            <h3 className="text-4xl lg:text-5xl font-bold text-[#2D1810] leading-tight">
              Dibuat Fresh
              <br />
              Setiap Hari
            </h3>

            <p className="mt-8 text-lg leading-9 text-gray-600">
              Crust Toast menghadirkan roti panggang premium dengan topping
              melimpah yang dibuat langsung setelah dipesan. Kami menggunakan
              bahan pilihan berkualitas sehingga menghasilkan cita rasa yang
              lezat, hangat, dan selalu fresh setiap hari.
            </p>

            <div className="grid sm:grid-cols-2 gap-y-6 gap-x-10 mt-10">

              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-[#8B4513] text-2xl" />
                <span className="text-lg">
                  Fresh dibuat setelah dipesan
                </span>
              </div>

              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-[#8B4513] text-2xl" />
                <span className="text-lg">
                  Bahan premium berkualitas
                </span>
              </div>

              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-[#8B4513] text-2xl" />
                <span className="text-lg">
                  Harga ramah mahasiswa
                </span>
              </div>

              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-[#8B4513] text-2xl" />
                <span className="text-lg">
                  Pelayanan cepat
                </span>
              </div>

            </div>

            <button className="mt-12 bg-[#8B4513] hover:bg-[#6F360F] text-white px-10 py-4 rounded-full font-semibold shadow-lg transition duration-300">
              Lihat Menu
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}