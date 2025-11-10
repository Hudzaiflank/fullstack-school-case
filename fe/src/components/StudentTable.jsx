/**
 * Tabel daftar siswa:
 * - Klik tombol Edit: lempar data ke parent agar form masuk mode edit.
 * - Hapus: konfirmasi sederhana lalu panggil onDelete(id).
 */
export default function StudentTable({ data, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-xl shadow overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="text-left p-3">ID</th>
            <th className="text-left p-3">Nama</th>
            <th className="text-left p-3">Kelas</th>
            <th className="text-left p-3">Email</th>
            <th className="text-left p-3">Tanggal Lahir</th>
            <th className="text-left p-3">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td className="p-3" colSpan="6">
                Belum ada data.
              </td>
            </tr>
          ) : (
            data.map((s) => (
              <tr key={s.id} className="border-t">
                <td className="p-3">{s.id}</td>
                <td className="p-3">{s.nama}</td>
                <td className="p-3">{s.kelas}</td>
                <td className="p-3">{s.email}</td>
                <td className="p-3">{s.tanggal_lahir ?? "-"}</td>
                <td className="p-3">
                  <div className="flex gap-2">
                    <button
                      onClick={() => onEdit(s)}
                      className="px-3 py-1 rounded bg-amber-500 text-white"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(s.id)}
                      className="px-3 py-1 rounded bg-rose-600 text-white"
                    >
                      Hapus
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
