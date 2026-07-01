export default function CTA() {
  return (
    <section className="bg-[#FFF8F0] py-32">
      <div className=" mx-auto px-6">

        <div className="bg-gradient-to-r from-[#8B4513] to-[#A65A1F] rounded-[40px] px-8 lg:px-20 py-20 text-center shadow-2xl">

          <p className="uppercase tracking-[5px] text-orange-200 font-semibold">
            Order Sekarang
          </p>

          <h2 className="mt-4 text-4xl lg:text-6xl font-extrabold text-white leading-tight">
            Siap Menikmati
            <br />
            Ropang Favoritmu?
          </h2>

          <p className=" mx-auto text-orange-100 text-lg leading-8">
            Pesan sekarang dan nikmati roti panggang premium dengan topping
            melimpah yang dibuat fresh setiap hari.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-5 mt-12">

            <button className="bg-white text-[#8B4513] px-10 py-4 rounded-full font-bold hover:scale-105 duration-300">
              Pesan via WhatsApp
            </button>

            <button className="border-2 border-white text-white px-10 py-4 rounded-full font-bold hover:bg-white hover:text-[#8B4513] duration-300">
              Lihat Menu
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}