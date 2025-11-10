import { useEffect, useState } from "react";

/**
 * Form sederhana untuk Tambah/Update Siswa.
 * - Jika `editingStudent` terisi, form beralih ke mode edit.
 * - onSuccess dipanggil setelah submit berhasil untuk refresh tabel & reset form.
 */
export default function StudentForm({
  editingStudent,
  onCancelEdit,
  onSubmit,
}) {
  const [form, setForm] = useState({
    nama: "",
    kelas: "",
    email: "",
    tanggal_lahir: "",
  });

  useEffect(() => {
    if (editingStudent) {
      setForm({
        nama: editingStudent.nama || "",
        kelas: editingStudent.kelas || "",
        email: editingStudent.email || "",
        tanggal_lahir: editingStudent.tanggal_lahir || "",
      });
    } else {
      setForm({ nama: "", kelas: "", email: "", tanggal_lahir: "" });
    }
  }, [editingStudent]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await onSubmit(form);
    setForm({ nama: "", kelas: "", email: "", tanggal_lahir: "" });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 bg-white p-4 rounded-xl shadow"
    >
      <h2 className="text-lg font-semibold">
        {editingStudent ? "Edit Siswa" : "Tambah Siswa"}
      </h2>
      <div className="grid grid-cols-2 gap-3">
        <input
          name="nama"
          value={form.nama}
          onChange={handleChange}
          placeholder="Nama"
          className="border rounded px-3 py-2"
          required
        />
        <input
          name="kelas"
          value={form.kelas}
          onChange={handleChange}
          placeholder="Kelas (mis. X IPA 1)"
          className="border rounded px-3 py-2"
          required
        />
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          className="border rounded px-3 py-2"
          type="email"
          required
        />
        <input
          name="tanggal_lahir"
          value={form.tanggal_lahir || ""}
          onChange={handleChange}
          type="date"
          className="border rounded px-3 py-2"
          aria-label="Tanggal Lahir"
          onKeyDown={(e) => e.preventDefault()} // prevent manual typing
          onPaste={(e) => e.preventDefault()} // prevent paste into the field
        />
      </div>

      <div className="flex gap-2">
        <button
          type="submit"
          className="px-4 py-2 rounded bg-blue-600 text-white"
        >
          {editingStudent ? "Simpan Perubahan" : "Tambah"}
        </button>
        {editingStudent && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="px-4 py-2 rounded bg-gray-200"
          >
            Batal
          </button>
        )}
      </div>
    </form>
  );
}
