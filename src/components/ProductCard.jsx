import { FaStar } from "react-icons/fa";

export default function ProductCard({
    item,
    onClick
}) {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-3 duration-500">

      {/* FOTO */}
      <div className="relative overflow-hidden">

        <img
          src={`http://localhost:5000/uploads/${item.gambar}`}
          alt={item.nama_menu}
          className="w-full h-72 object-cover group-hover:scale-110 duration-500"
          onError={(e) => {
            e.target.src = "https://placehold.co/600x600?text=Ropang";
          }}
        />

        {/* Badge */}

        <div className="absolute top-4 left-4">

          {item.stok > 0 ? (

            <span className="bg-green-500 text-white px-4 py-1 rounded-full text-sm shadow">

              Ready

            </span>

          ) : (

            <span className="bg-red-500 text-white px-4 py-1 rounded-full text-sm shadow">

              Habis

            </span>

          )}

        </div>

      </div>

      {/* CONTENT */}

      <div className="p-5">

        {/* Rating */}

        <div className="flex gap-1 text-yellow-400">

          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />

        </div>

        {/* Nama */}

        <h3 className="text-2xl font-bold text-[#2D1810] mt-3">

          {item.nama_menu}

        </h3>

        {/* Kategori */}

        <p className="text-gray-500 mt-1">

          {item.nama_kategori}

        </p>

        {/* Harga */}

        <h4 className="text-[#8B4513] text-2xl font-bold mt-4">

          Rp {Number(item.harga).toLocaleString("id-ID")}

        </h4>

        {/* Tombol */}

        <button
            onClick={onClick}
            className={`mt-6 w-full py-4 rounded-full text-white font-semibold duration-300

            ${
                item.stok > 0
                ? "bg-[#8B4513] hover:bg-[#6F360F]"
                : "bg-gray-400 cursor-not-allowed"
            }
            `}
            disabled={item.stok === 0}
        >
            {item.stok > 0
                ? "Pesan Sekarang"
                : "Stok Habis"}
        </button>

      </div>

    </div>
  );
}