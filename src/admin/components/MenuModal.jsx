import { useState } from "react";

export default function MenuModal({
  isOpen,
  onClose,
  onSave,
  categories = [],
}) {
  const [form, setForm] = useState({
    kategori_id: "",
    nama_menu: "",
    slug: "",
    deskripsi: "",
    harga: "",
    stok: "",
    gambar: null,
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleImage = (e) => {
    setForm({
      ...form,
      gambar: e.target.files[0],
    });
  };

  const handleSubmit = () => {
    onSave(form);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white w-full max-w-2xl rounded-3xl p-8">

        <h2 className="text-3xl font-bold mb-8">
          Tambah Menu
        </h2>

        <div className="grid gap-5">

          <input
            type="text"
            name="nama_menu"
            placeholder="Nama Menu"
            onChange={handleChange}
            className="border rounded-xl p-3"
          />

          <input
            type="text"
            name="slug"
            placeholder="Slug"
            onChange={handleChange}
            className="border rounded-xl p-3"
          />

          <select
            name="kategori_id"
            onChange={handleChange}
            className="border rounded-xl p-3"
          >
            <option value="">Pilih Kategori</option>

            {categories.map((item) => (
              <option
                key={item.id}
                value={item.id}
              >
                {item.nama_kategori}
              </option>
            ))}

          </select>

          <textarea
            rows="4"
            name="deskripsi"
            placeholder="Deskripsi"
            onChange={handleChange}
            className="border rounded-xl p-3"
          />

          <input
            type="number"
            name="harga"
            placeholder="Harga"
            onChange={handleChange}
            className="border rounded-xl p-3"
          />

          <input
            type="number"
            name="stok"
            placeholder="Stok"
            onChange={handleChange}
            className="border rounded-xl p-3"
          />

          <input
            type="file"
            onChange={handleImage}
            className="border rounded-xl p-3"
          />

        </div>

        <div className="flex justify-end gap-4 mt-8">

          <button
            onClick={onClose}
            className="px-6 py-3 rounded-xl bg-gray-200"
          >
            Batal
          </button>

          <button
            onClick={handleSubmit}
            className="px-6 py-3 rounded-xl bg-[#8B4513] text-white"
          >
            Simpan
          </button>

        </div>

      </div>

    </div>
  );
}