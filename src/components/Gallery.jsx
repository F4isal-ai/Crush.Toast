import hero1 from "../assets/image/Hero1.png";
import hero2 from "../assets/image/Hero2.png";
import hero3 from "../assets/image/Hero3.png";
import about from "../assets/image/About.png";
import heroMenu from "../assets/image/HeroMenu.png";
import hero4 from "../assets/image/Hero4.png";
import hero5 from "../assets/image/Hero5.png";
import hero6 from "../assets/image/Hero6.png";
import hero7 from "../assets/image/Hero7.png";

const gallery = [
  hero1,
  about,
  hero2,
  hero3,
  hero1,
  hero4,
  hero5,
  hero6,
  hero7,
];

export default function Gallery() {
  return (
    <section
        id="galeri"
        className="bg-[#FFF8F0] pt-28 pb-40"
    >  
        <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <p className="uppercase tracking-[5px] text-[#8B4513] font-semibold">
            Gallery
          </p>

          <h2 className="mt-3 text-4xl lg:text-5xl font-bold text-[#2D1810]">
            Momen Lezat
            <br />
            Ropang Story
          </h2>

        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-7 mt-16">

          {gallery.map((item, index) => (

            <div
                key={index}
                className="overflow-hidden rounded-[30px] shadow-lg hover:shadow-2xl duration-500 group"
                >
                <img
                    src={item}
                    alt=""
                    className="w-full h-72 lg:h-80 object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition duration-500"></div>
            </div>

          ))}

        </div>

      </div>
    </section>
  );
}