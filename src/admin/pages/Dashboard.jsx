export default function Dashboard() {
  return (
    <>
      <h1 className="text-4xl font-bold text-[#2D1810]">
        Dashboard
      </h1>

      <p className="text-gray-500 mt-2">
        Selamat datang di Dashboard Admin Ropang Story
      </p>

      <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 mt-10">

        <div className="bg-white rounded-3xl p-8 shadow">

          <h2 className="text-5xl font-bold text-[#8B4513]">
            0
          </h2>

          <p className="mt-3">
            Total Menu
          </p>

        </div>

        <div className="bg-white rounded-3xl p-8 shadow">

          <h2 className="text-5xl font-bold text-[#8B4513]">
            0
          </h2>

          <p className="mt-3">
            Pesanan
          </p>

        </div>

        <div className="bg-white rounded-3xl p-8 shadow">

          <h2 className="text-5xl font-bold text-[#8B4513]">
            Rp0
          </h2>

          <p className="mt-3">
            Pendapatan
          </p>

        </div>

        <div className="bg-white rounded-3xl p-8 shadow">

          <h2 className="text-5xl font-bold text-[#8B4513]">
            0
          </h2>

          <p className="mt-3">
            Promo Aktif
          </p>

        </div>

      </div>
    </>
  );
}