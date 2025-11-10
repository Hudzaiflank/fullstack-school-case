import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";
import {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from "./api";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";

/**
 * Halaman utama:
 * - fetch data di mount
 * - handle tambah, edit, hapus
 * - simple UX: klik Edit -> form terisi, Simpan -> refresh tabel
 */
export default function App() {
  const [students, setStudents] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true);
    const data = await getStudents();
    setStudents(data);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  const Toast = Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 2000,
    timerProgressBar: true,
  });

  async function handleCreate(payload) {
    try {
      if (editing) {
        await updateStudent(editing.id, payload);
        setEditing(null);
        Toast.fire({ icon: "success", title: "Perubahan disimpan" });
      } else {
        await createStudent(payload);
        Toast.fire({ icon: "success", title: "Siswa berhasil ditambahkan" });
      }
      await load();
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "Gagal",
        text: err?.message || "Terjadi kesalahan",
      });
    }
  }

  async function handleDelete(id) {
    const result = await Swal.fire({
      title: "Hapus siswa?",
      text: "Data yang dihapus tidak bisa dikembalikan.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ya, hapus",
      cancelButtonText: "Batal",
    });

    if (result.isConfirmed) {
      try {
        await deleteStudent(id);
        Toast.fire({ icon: "success", title: "Data berhasil dihapus" });
        await load();
      } catch (err) {
        console.error(err);
        Swal.fire({
          icon: "error",
          title: "Gagal menghapus",
          text: err?.message || "Terjadi kesalahan",
        });
      }
    }
  }

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold">Manajemen Siswa — Sekolah</h1>
        <p className="text-sm text-gray-600">
          Studi kasus CRUD: tambah, lihat, edit, hapus data siswa.
        </p>
      </header>

      <StudentForm
        editingStudent={editing}
        onCancelEdit={() => setEditing(null)}
        onSubmit={handleCreate}
      />

      <div className="flex items-center justify-between">
        <h2 className="font-semibold">Daftar Siswa</h2>
        <button
          onClick={load}
          className="px-3 py-1 rounded bg-gray-800 text-white"
        >
          Refresh
        </button>
      </div>

      {loading ? (
        <div className="text-sm">Memuat...</div>
      ) : (
        <StudentTable
          data={students}
          onEdit={setEditing}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}
