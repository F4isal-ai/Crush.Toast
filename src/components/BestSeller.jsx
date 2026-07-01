import hero1 from "../assets/image/Hero1.png";
import hero2 from "../assets/image/Hero2.png";
import hero3 from "../assets/image/Hero3.png";
import { FaStar } from "react-icons/fa";

const products = [
  {
    image: hero1,
    title: "Matcha",
    price: "Rp 7.000",
  },
  {
    image: hero2,
    title: "Matcha Almond",
    price: "Rp 8.000",
  },
  {
    image: hero3,
    title: "Coklat Almond",
    price: "Rp 8.000",
  },
];

export default function BestSeller() {
  return (
    <section className="bg-[#FFF8F0] pt-24 pb-40">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <p className="text-[#8B4513] font-semibold uppercase tracking-widest">
            BEST SELLER
          </p>

          <h2 className="text-4xl font-bold text-[#2D1810] mt-3">
            Menu Favorit Pelanggan
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-10 mt-16">

          {products.map((item, index) => (

            <div
              key={index}
              className="bg-white rounded-[30px] overflow-hidden shadow-lg hover:-translate-y-3 hover:shadow-2xl duration-500"
            >

              <img
                src={item.image}
                alt={item.title}
                className="w-full h-64 object-cover"
              />

              <div className="p-7">

                <div className="flex gap-1 text-yellow-500">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                </div>

                <h3 className="text-2xl font-bold mt-4 text-[#2D1810]">
                  {item.title}
                </h3>

                <p className="text-[#8B4513] text-xl font-bold mt-2">
                  {item.price}
                </p>

                <button className="w-full mt-6 py-3 rounded-full bg-[#8B4513] hover:bg-[#6F360F] text-white font-semibold transition">
                  Pesan Sekarang
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}