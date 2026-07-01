import { FaBreadSlice, FaCoffee, FaCheese, FaGift } from "react-icons/fa";

const categories = [
  {
    icon: <FaBreadSlice size={34} />,
    title: "Toast",
    desc: "Roti Panggang",
  },
  {
    icon: <FaCheese size={34} />,
    title: "Topping",
    desc: "Premium",
  },
];

export default function Category() {
  return (
    <section id = "menu" className="py-20 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <p className="text-[#8B4513] font-semibold uppercase tracking-widest">
            Category
          </p>

          <h2 className="text-4xl font-bold text-[#2D1810] mt-3">
            Pilih Favoritmu
          </h2>

        </div>

        <div className="grid grid-cols-2 gap-8 mt-14 mx-auto">

          {categories.map((item, index) => (

            <div
              key={index}
              className="bg-[#FFF8F0] rounded-[30px] p-8 text-center shadow-lg hover:-translate-y-3 hover:shadow-2xl duration-500 cursor-pointer"
            >

              <div className="w-20 h-20 mx-auto rounded-full bg-[#8B4513] text-white flex items-center justify-center">

                {item.icon}

              </div>

              <h3 className="mt-6 text-2xl font-bold text-[#2D1810]">
                {item.title}
              </h3>

              <p className="text-gray-500 mt-2">
                {item.desc}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}