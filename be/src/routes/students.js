import { Router } from "express";
import { pool } from "../config/db.js";

const router = Router();

// GET /api/students -> list semua siswa
router.get("/", async (_req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM students ORDER BY id DESC");
    res.json(rows);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Gagal mengambil data", error: err.message });
  }
});

// GET /api/students/:id -> detail siswa
router.get("/:id", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM students WHERE id = ?", [
      req.params.id,
    ]);
    if (rows.length === 0)
      return res.status(404).json({ message: "Siswa tidak ditemukan" });
    res.json(rows[0]);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Gagal mengambil data", error: err.message });
  }
});

// POST /api/students -> tambah siswa
router.post("/", async (req, res) => {
  const { nama, kelas, email, tanggal_lahir } = req.body;
  if (!nama || !kelas || !email) {
    return res.status(400).json({ message: "nama, kelas, email wajib diisi" });
  }
  try {
    const [result] = await pool.query(
      "INSERT INTO students (nama, kelas, email, tanggal_lahir) VALUES (?, ?, ?, ?)",
      [nama, kelas, email, tanggal_lahir || null]
    );
    const [rows] = await pool.query("SELECT * FROM students WHERE id = ?", [
      result.insertId,
    ]);
    res.status(201).json(rows[0]);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Gagal menambah data", error: err.message });
  }
});

// PUT /api/students/:id -> update siswa
router.put("/:id", async (req, res) => {
  const { nama, kelas, email, tanggal_lahir } = req.body;
  try {
    const [exists] = await pool.query("SELECT * FROM students WHERE id = ?", [
      req.params.id,
    ]);
    if (exists.length === 0)
      return res.status(404).json({ message: "Siswa tidak ditemukan" });

    await pool.query(
      "UPDATE students SET nama = ?, kelas = ?, email = ?, tanggal_lahir = ? WHERE id = ?",
      [
        nama ?? exists[0].nama,
        kelas ?? exists[0].kelas,
        email ?? exists[0].email,
        tanggal_lahir ?? exists[0].tanggal_lahir,
        req.params.id,
      ]
    );
    const [rows] = await pool.query("SELECT * FROM students WHERE id = ?", [
      req.params.id,
    ]);
    res.json(rows[0]);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Gagal memperbarui data", error: err.message });
  }
});

// DELETE /api/students/:id -> hapus siswa
router.delete("/:id", async (req, res) => {
  try {
    const [result] = await pool.query("DELETE FROM students WHERE id = ?", [
      req.params.id,
    ]);
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Siswa tidak ditemukan" });
    res.json({ message: "Berhasil menghapus siswa" });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Gagal menghapus data", error: err.message });
  }
});

export default router;
