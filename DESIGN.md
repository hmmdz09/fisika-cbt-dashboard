# DESIGN.md: FisikaCBT (Fase F - Rangkaian Listrik)

## Identity & Purpose
- **Product**: FisikaCBT (dapat diubah guru melalui menu Pengaturan)
- **Domain**: Sistem Computer-Based Test (CBT) dan Analitik Pedagogis Fisika SMA Fase F (Topik: Rangkaian Listrik)
- **Users**:
  1. **Guru Fisika**: Mengelola paket ujian dan token akses, memantau nilai secara langsung, mendeteksi indikasi miskonsepsi prasyarat, memetakan ketercapaian Tujuan Pembelajaran (TP 1 s.d. TP 8) ke level KKTP, merekap profil non-kognitif siswa, serta mengatur bank soal.
  2. **Siswa**: Mengerjakan Asesmen Diagnostik (Kognitif & Non-Kognitif) dan Asesmen Sumatif dalam ruang ujian bebas distraksi, lalu langsung menerima skor akhir, kategori kesiapan/KKTP, dan umpan balik pembahasan.

## Design Read & Liveliness Dials
- **Design Read**: Aplikasi web CBT dan dashboard analitik guru Fisika SMA Fase F untuk guru serta siswa, mengadopsi bahasa visual struktural ala referensi Dash UI (sidebar gelap kontras tinggi, pita header indigo solid sebagai penanda hierarki utama, kanvas kerja terang/gelap yang tenang) dan halaman awal biru kobalt + amber, dial `ENERGY 2 / RHYTHM 2 / MOTION 2`.
- **ENERGY: 2 (Balanced)**: Pita header indigo solid (`#4F39F6` pada mode terang, `#312E81` pada mode gelap) memberi aksen tegas di puncak ruang kerja sesuai referensi visual pengguna, tanpa gradien multi-warna atau efek cahaya neon.
- **RHYTHM: 2 (Consistent with deliberate breaks)**: Ruang kerja guru memadukan kartu ringkasan yang menumpuk di atas pita header dengan panel peringatan klasikal dan tabel data nilai, sedangkan ruang ujian siswa beralih ke tata letak dua kolom fokus (lembar soal utama dan peta navigasi nomor soal).
- **MOTION: 2 (Smooth entrance & transition choreography)**: Menggunakan GSAP (`power2.out` / `power3.out`, durasi 240-550ms) untuk animasi masuk halaman awal, perpindahan tab peran dan menu guru, pergantian butir soal CBT, serta munculnya kartu laporan nilai tanpa pengulangan tak terbatas, dan dinonaktifkan otomatis saat `prefers-reduced-motion: reduce` aktif.

## Identity Motif
- **Lencana Kode Kurikulum Monospasi (`TP 1` - `TP 8`, `IKTP x.y`, `C1` - `C5`)**: Penanda kode kompetensi bersudut tegas (`6px`) dengan font monospasi tabular yang mengikat setiap butir soal, analisis miskonsepsi, dan laporan KKTP ke dalam struktur kurikulum Fisika.

## Color System (WCAG AA Verified)
Palet dibatasi pada 2 warna inti struktural (Slate Sidebar + Indigo Header/Primary) serta warna status semantik fungsional untuk kategori asesmen, ditambah netral mode Terang dan Gelap:

### Light Mode
- **Sidebar Surface**: `#1E2433` | **Sidebar Active**: `#2B3448`
- **Sidebar Primary Text**: `#F8FAFC` (14.81:1) | **Sidebar Muted Text**: `#CBD5E1` (10.44:1)
- **Header Band & Primary Action**: `#4F39F6` dengan teks `#FFFFFF` (6.46:1); hover `#4338CA` (7.90:1)
- **Workspace Canvas**: `#F1F5F9` | **Card Surface**: `#FFFFFF` | **Subtle Surface**: `#F8FAFC`
- **Primary Text**: `#0F172A` (17.85:1) | **Secondary Text**: `#475569` (7.58:1 di kartu, 6.92:1 di kanvas)
- **Control Border (Non-Text >= 3:1)**: `#64748B` di atas `#FFFFFF` (4.76:1)
- **Structural Divider**: `#CBD5E1`

### Dark Mode
- **Sidebar Surface**: `#0F172A` | **Sidebar Active**: `#1E293B`
- **Header Band**: `#312E81` dengan teks `#F8FAFC` (11.15:1)
- **Primary Action Button**: `#4F39F6` dengan teks `#FFFFFF` (6.46:1)
- **Workspace Canvas**: `#0B1120` | **Card Surface**: `#162032` | **Subtle Surface**: `#1E293B`
- **Primary Text**: `#F8FAFC` (15.60:1) | **Secondary Text**: `#CBD5E1` (10.99:1 di kartu)
- **Control Border (Non-Text >= 3:1)**: `#7C8DA6` di atas `#162032` (4.83:1)
- **Structural Divider**: `#293548`

### Functional Assessment Status Pairs (Selalu disertai label teks + ikon bentuk)
- **Siap / Mahir / Tinggi**: Light `#065F46` di atas `#ECFDF5` (7.29:1) | Dark `#D1FAE5` di atas `#064E3B` (8.57:1)
- **Sebagian Siap / Cakap-Layak / Sedang**: Light `#92400E` di atas `#FFFBEB` (6.84:1) | Dark `#FEF3C7` di atas `#78350F` (8.15:1)
- **Belum Siap / Belum Berkembang / Rendah / Miskonsepsi**: Light `#991B1B` di atas `#FEF2F2` (7.60:1) | Dark `#FEE2E2` di atas `#7F1D1D` (8.20:1)
- **Kode TP / Info**: Light `#3730A3` di atas `#EEF2FF` (8.88:1) | Dark `#E0E7FF` di atas `#312E81` (9.27:1)

## Typography & Radius Scale
- **Primary & Tabular Sans-Serif**: `'DM Sans', 'Segoe UI', system-ui, -apple-system, sans-serif` dengan `font-variant-numeric: tabular-nums` pada angka skor, waktu, token, dan kode TP/IKTP (tanpa font monospace agar bersih dari tampilan terminal generik).
- **Border Radius System**:
  - `6px`: Input, tombol aksi, lencana kode TP/status, kotak nomor soal
  - `10px`: Kartu kontainer data, tabel, lembar soal
  - `14px`: Dialog modal dan kartu login utama

## Explicit Design Decisions (One-Line Reasons)
- **Mengapa tema halaman awal biru kobalt dan amber ini**: Mengadopsi referensi visual split-panel biru kobalt dengan bidang lengkung dan tombol CTA amber yang diminta pengguna untuk halaman awal tanpa mengubah tata letak 2 kolom, dengan teks gelap `#0F172A` di atas tombol amber `#F59E0B` (8.31:1) serta putih di atas biru `#0064CC`-`#003482` (>= 5.5:1) agar memenuhi WCAG AA.
- **Mengapa warna dashboard guru ini**: Mengadopsi kombinasi sidebar slate gelap (`#1E2433`) dan pita header indigo solid (`#4F39F6`) dari referensi Dash UI pilihan pengguna dengan rasio kontras teks putih >= 6.46:1 di kedua tema.
- **Mengapa tata letak ini**: Memisahkan dashboard kontrol guru berbasis sidebar dari lembar pengerjaan CBT siswa dua kolom agar guru cepat memindai ketuntasan kelas dan siswa tetap fokus membaca soal Fisika.
- **Mengapa tipografi ini**: DM Sans memberikan keterbacaan sans-serif yang bersih dan manusiawi untuk naskah soal cerita Fisika berbahasa Indonesia, disertai angka tabular sans-serif untuk timer, token, kode TP, dan data pengukuran.
- **Mengapa skala spasi ini**: Menggunakan skala ruang responsif (`16px` di ponsel, `24px-32px` di desktop) dengan target sentuh minimal `44x44px` agar pilihan jawaban A-E tidak salah ketuk di layar ponsel siswa.
- **Mengapa kartu dan bayangan ini**: Bayangan tipis hanya diberikan pada baris kartu ringkasan yang menumpuk di atas pita header indigo serta jendela modal sebagai penanda elevasi nyata, sementara kartu reguler cukup dibatasi garis tepi tegas.
- **Mengapa aset visual ini**: Hanya memakai diagram rangkaian serta alat ukur asli dari dokumen soal Fisika pengguna dan avatar inisial nama pengguna nyata tanpa ilustrasi stok maupun angka statistik rekaan.
