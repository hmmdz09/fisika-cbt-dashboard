# FisikaCBT: Sistem CBT & Dashboard Analitik Fisika Fase F

Aplikasi web Computer-Based Test (CBT) dan dashboard pengelolaan asesmen untuk Guru serta Siswa pada mata pelajaran **Fisika SMA Fase F (Topik: Rangkaian Listrik)**.

## Fitur Utama
1. **Tiga Paket Asesmen Siap Pakai (Sesuai Instrumen PDF)**:
   - **Asesmen Diagnostik Kognitif** (19 butir PG A sampai E, 30 menit, Token awal: `DIAGKOG`): Menghitung nilai akhir `(Benar / 19) x 100`, memetakan kategori kesiapan (*Siap*, *Sebagian siap*, *Belum siap*), dan mendeteksi **indikasi miskonsepsi spesifik** berdasarkan opsi pengecoh yang dipilih siswa.
   - **Asesmen Diagnostik Non-Kognitif** (5 pertanyaan penilaian diri, 10 menit, Token awal: `DIAGNON`): Menghitung skor profil rentang 4 sampai 16 (*Tinggi*, *Sedang*, *Rendah*) pada 4 aspek (Minat, Motivasi, Pengalaman, Kepercayaan Diri) serta merekap frekuensi kebutuhan dukungan belajar pada pertanyaan ke-5.
   - **Asesmen Sumatif Rangkaian Listrik** (30 butir PG A sampai E lengkap dengan tabel pengukuran dan 13 gambar skema rangkaian/alat ukur asli, 60 menit, Token awal: `SUMATIF`): Menghitung nilai akhir `(Benar / 30) x 100` dan memetakan capaian otomatis ke 4 jenjang **KKTP (Belum Berkembang, Layak, Cakap, Mahir)** untuk masing-masing **TP 1 sampai TP 8**.
2. **Dashboard Pengelola Guru**:
   - Kontrol pembukaan/penutupan paket ujian, ubah/acak kode token, atur durasi menit, dan atur visibilitas pembahasan.
   - Rekap nilai real-time dengan filter paket/kelas, modal rincian lembar jawaban siswa, reset pengerjaan ulang, dan unduh CSV.
   - Analitik pedagogis: deteksi otomatis prasyarat TP di bawah 60% untuk mini-lesson klasikal, tabel miskonsepsi terbanyak, sebaran level KKTP per TP, dan rekap profil non-kognitif.
   - Bank soal interaktif: tambah/edit/hapus soal, unggah gambar skema rangkaian baru, perbarui kunci jawaban, dan fitur **Hitung Ulang Nilai Siswa**.
   - Pengaturan nama website, daftar kelas aktif, batas kategori nilai, mode Terang/Gelap, serta akun dan kata sandi guru.

## Cara Menjalankan
Pastikan **Node.js v22.5+ / v24+** terpasang (menggunakan modul bawaan `node:sqlite`).

```powershell
# 1. Masuk ke folder proyek
cd C:\Users\hamdi\.gemini\antigravity\scratch\fisika-cbt-dashboard

# 2. Mode pengembangan (API port 3001 + Vite HMR port 5173)
npm run dev

# 3. Mode produksi satu port (build frontend lalu jalankan di http://localhost:3001)
npm run build
npm start
```

Untuk akses lintas perangkat (HP/laptop siswa di jaringan Wi-Fi atau hotspot yang sama), buka alamat IP lokal komputer guru pada port `3001` (misal `http://192.168.1.10:3001`).

## Akses Awal Guru
- **Username**: `guru`
- **Kata Sandi**: `fisika123`
(Segera ubah melalui menu **Pengaturan Web -> Profil & Keamanan Akun Guru** saat digunakan di kelas.)
