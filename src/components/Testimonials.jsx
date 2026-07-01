import { FaStar } from "react-icons/fa";

import customer1 from "../assets/image/customer1.png";
import customer2 from "../assets/image/customer2.png";
import customer3 from "../assets/image/customer3.png";

const testimonials = [
  {
    image: customer1,
    name: "Nadia Putri",
    job: "Mahasiswa",
    review:
      "Rotinya benar-benar lembut dan toppingnya melimpah. Favoritku Matcha Almond!",
  },
  {
    image: customer2,
    name: "Rizky Maulana",
    job: "Karyawan",
    review:
      "Pelayanannya cepat, masih hangat saat datang. Bakal order lagi.",
  },
  {
    image: customer3,
    name: "Raditya",
    job: "Content Creator",
    review:
      "Packaging bagus, rasanya premium, cocok buat nongkrong ataupun hadiah.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimoni"
      className="bg-white pt-36 pb-28"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <p className="uppercase tracking-[5px] text-[#8B4513] font-semibold">
            Testimoni
          </p>

          <h2 className="mt-3 text-4xl lg:text-5xl font-bold text-[#2D1810]">
            Apa Kata
            <br />
            Pelanggan Kami
          </h2>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {testimonials.map((item, index) => (

            <div
              key={index}
              className="bg-[#FFF8F0] rounded-[30px] p-8 shadow-lg hover:-translate-y-3 hover:shadow-2xl duration-500"
            >

              <div className="flex text-yellow-500 gap-1">

                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />

              </div>

              <p className="mt-6 text-gray-600 leading-8">
                "{item.review}"
              </p>

              <div className="flex items-center gap-4 mt-8">

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-full object-cover border-4 border-[#8B4513]"
                />

                <div>

                  <h3 className="font-bold text-lg text-[#2D1810]">
                    {item.name}
                  </h3>

                  <p className="text-gray-500">
                    {item.job}
                  </p>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}