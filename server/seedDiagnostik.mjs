export const DIAGNOSTIK_KOGNITIF_QUESTIONS = [
  {
    orderIndex: 1,
    tpCode: 'TP 1',
    iktpCode: 'Prasyarat TP 1 (Struktur Atom)',
    cognitiveLevel: 'C2',
    questionType: 'mcq',
    prompt:
      'Sebuah atom netral memiliki 11 proton di dalam inti atomnya. Jumlah elektron yang mengelilingi inti atom tersebut adalah ....',
    options: [
      { key: 'A', text: '0' },
      { key: 'B', text: '6' },
      { key: 'C', text: '11' },
      { key: 'D', text: '12' },
      { key: 'E', text: '22' },
    ],
    correctKey: 'C',
    explanation:
      'Pada atom netral, muatan totalnya nol sehingga jumlah muatan positif (proton) sama dengan jumlah muatan negatif (elektron). Jadi, jumlah elektronnya adalah 11.',
    misconceptions: {
      A: 'Mengira kata "netral" berarti tidak memiliki elektron atau muatan sama sekali.',
      B: 'Mengira jumlah elektron separuh dari proton atau keliru menghitung selisih.',
      D: 'Tertukar antara jumlah elektron dengan nomor massa atau jumlah neutron.',
      E: 'Menjumlahkan muatan atau mengalikan dua jumlah proton.',
    },
  },
  {
    orderIndex: 2,
    tpCode: 'TP 1',
    iktpCode: 'Prasyarat TP 1 (Konduktor dan Isolator)',
    cognitiveLevel: 'C2',
    questionType: 'mcq',
    prompt:
      'Kelompok bahan berikut yang seluruhnya tergolong konduktor listrik adalah ....',
    options: [
      { key: 'A', text: 'tembaga, aluminium, dan besi' },
      { key: 'B', text: 'tembaga, karet, dan perak' },
      { key: 'C', text: 'kaca, kayu kering, dan plastik' },
      { key: 'D', text: 'aluminium, plastik, dan besi' },
      { key: 'E', text: 'karet, kaca, dan tembaga' },
    ],
    correctKey: 'A',
    explanation:
      'Konduktor adalah bahan yang mudah menghantarkan arus listrik (umumnya logam). Tembaga, aluminium, dan besi seluruhnya merupakan konduktor listrik yang baik.',
    misconceptions: {
      B: 'Belum memahami bahwa karet merupakan isolator.',
      C: 'Memilih kelompok bahan yang seluruhnya merupakan isolator listrik.',
      D: 'Mengabaikan bahwa plastik tergolong bahan isolator.',
      E: 'Mengira kaca dan karet dapat menghantarkan arus listrik.',
    },
  },
  {
    orderIndex: 3,
    tpCode: 'TP 1',
    iktpCode: 'Prasyarat TP 1 (Gaya dan Satuannya)',
    cognitiveLevel: 'C1',
    questionType: 'mcq',
    prompt: 'Satuan Standar Internasional (SI) untuk besaran gaya adalah ....',
    options: [
      { key: 'A', text: 'Joule' },
      { key: 'B', text: 'Newton' },
      { key: 'C', text: 'Watt' },
      { key: 'D', text: 'Pascal' },
      { key: 'E', text: 'Volt' },
    ],
    correctKey: 'B',
    explanation:
      'Satuan Standar Internasional (SI) untuk besaran gaya adalah newton (N) atau kg.m/s^2.',
    misconceptions: {
      A: 'Tertukar dengan satuan usaha atau energi (joule).',
      C: 'Tertukar dengan satuan daya listrik (watt).',
      D: 'Tertukar dengan satuan tekanan (pascal).',
      E: 'Tertukar dengan satuan beda potensial atau tegangan listrik (volt).',
    },
  },
  {
    orderIndex: 4,
    tpCode: 'TP 2',
    iktpCode: 'Prasyarat TP 2 (Rangkaian Sederhana)',
    cognitiveLevel: 'C2',
    questionType: 'mcq',
    prompt:
      'Sebuah rangkaian listrik sederhana terdiri atas satu buah baterai, saklar, lampu, dan kabel penghubung. Keadaan yang harus dipenuhi agar lampu dapat menyala adalah ....',
    options: [
      {
        key: 'A',
        text: 'rangkaian dalam kondisi terbuka agar arus listrik dapat mengalir bebas',
      },
      {
        key: 'B',
        text: 'rangkaian dalam kondisi tertutup sehingga arus listrik dapat mengalir dalam lintasan utuh',
      },
      {
        key: 'C',
        text: 'saklar dalam keadaan terbuka agar arus listrik keluar dari kutub baterai',
      },
      {
        key: 'D',
        text: 'rangkaian terbuka sebagian agar arus listrik tidak cepat kembali ke sumber',
      },
      {
        key: 'E',
        text: 'salah satu ujung kabel dilepas agar muatan listrik berpindah ke udara',
      },
    ],
    correctKey: 'B',
    explanation:
      'Arus listrik hanya dapat mengalir dan menyalakan lampu jika terdapat beda potensial dan rangkaian berada dalam kondisi tertutup (lintasan bersambung utuh tanpa putus).',
    misconceptions: {
      A: 'Miskonsepsi bahwa "rangkaian terbuka" diartikan membuka jalan atau pintu agar arus mengalir.',
      C: 'Mengartikan saklar terbuka sebagai kondisi aktif yang mengalirkan listrik.',
      D: 'Mengira aliran listrik tidak memerlukan lintasan kembali ke kutub negatif.',
      E: 'Mengabaikan prinsip dasar perlunya lintasan tertutup bagi aliran muatan.',
    },
  },
  {
    orderIndex: 5,
    tpCode: 'TP 2',
    iktpCode: 'Prasyarat TP 2 (Konversi Satuan dan Awalan)',
    cognitiveLevel: 'C3',
    questionType: 'mcq',
    prompt:
      'Kuat arus listrik pada suatu komponen terukur sebesar 250 mA. Nilai kuat arus tersebut jika dinyatakan dalam satuan ampere (A) adalah ....',
    options: [
      { key: 'A', text: '2.500 A' },
      { key: 'B', text: '25 A' },
      { key: 'C', text: '2,5 A' },
      { key: 'D', text: '0,25 A' },
      { key: 'E', text: '0,025 A' },
    ],
    correctKey: 'D',
    explanation:
      'Awalan mili (m) bernilai 10^-3, sehingga 250 mA = 250 / 1.000 = 0,25 A.',
    misconceptions: {
      A: 'Salah arah konversi atau mengalikan dengan faktor 10.',
      B: 'Salah pergeseran tanda koma (hanya membagi 10).',
      C: 'Mengira awalan mili bernilai seperseratus (10^-2 atau dibagi 100).',
      E: 'Membagi dengan 10.000 (kelebihan satu pergeseran tanda koma desimal).',
    },
  },
  {
    orderIndex: 6,
    tpCode: 'TP 2',
    iktpCode: 'Prasyarat TP 2 (Perbandingan Senilai dan Berbalik Nilai)',
    cognitiveLevel: 'C3',
    questionType: 'mcq',
    prompt:
      'Perhatikan tabel data hubungan antara besaran P dan besaran Q berikut! Berdasarkan data tabel tersebut, hubungan antara besaran P dan besaran Q adalah ....',
    tableData: {
      caption: 'Data hubungan besaran P dan Q',
      headers: ['P', 'Q'],
      rows: [
        ['2', '6'],
        ['4', '12'],
        ['6', '18'],
        ['8', '24'],
      ],
    },
    options: [
      {
        key: 'A',
        text: 'berbanding terbalik, karena nilai besaran Q selalu lebih besar dari besaran P',
      },
      {
        key: 'B',
        text: 'berbanding lurus (senilai), karena perbandingan nilai Q terhadap P selalu konstan',
      },
      {
        key: 'C',
        text: 'berbanding terbalik, karena hasil kali antara besaran P dan Q bernilai tetap',
      },
      {
        key: 'D',
        text: 'tidak memiliki keteraturan, karena selisih nilai keduanya selalu berubah',
      },
      {
        key: 'E',
        text: 'berbanding lurus eksponensial, karena nilai Q bertambah secara berlipat ganda',
      },
    ],
    correctKey: 'B',
    explanation:
      'Rasio perbandingan Q/P = 6/2 = 12/4 = 18/6 = 24/8 = 3. Karena perbandingannya selalu bernilai tetap, maka besaran P dan Q berbanding lurus (senilai).',
    misconceptions: {
      A: 'Mengira perbandingan berbalik nilai ditandai oleh satu besaran yang lebih besar dari besaran lainnya.',
      C: 'Menyamakan karakteristik perbandingan berbalik nilai (hasil kali konstan) pada data yang senilai.',
      D: 'Hanya melihat selisih mutlak antarbaris tanpa memeriksa rasio perbandingannya.',
      E: 'Mengira pertambahan linear sebagai pertumbuhan eksponensial.',
    },
  },
  {
    orderIndex: 7,
    tpCode: 'TP 3',
    iktpCode: 'Prasyarat TP 3 (Membaca Skala Alat Ukur)',
    cognitiveLevel: 'C2',
    questionType: 'mcq',
    prompt:
      'Antara angka 0 dan 10 pada sebuah alat ukur terdapat 5 skala (bagian) yang sama besar. Berapakah nilai skala terkecil alat ukur tersebut?',
    options: [
      { key: 'A', text: '1' },
      { key: 'B', text: '2' },
      { key: 'C', text: '5' },
      { key: 'D', text: '10' },
      { key: 'E', text: '0,5' },
    ],
    correctKey: 'B',
    explanation:
      'Nilai skala terkecil = rentang dibagi jumlah skala = 10 / 5 = 2.',
    misconceptions: {
      A: 'Menghitung per angka, bukan per bagian skala.',
      C: 'Memakai jumlah skala sebagai nilai skala terkecil.',
      D: 'Memakai rentang ukur sebagai nilai skala terkecil.',
      E: 'Membagi jumlah skala dengan rentang ukur (5 / 10).',
    },
  },
  {
    orderIndex: 8,
    tpCode: 'TP 3',
    iktpCode: 'Prasyarat TP 3 (Keselamatan Kerja Dasar)',
    cognitiveLevel: 'C2',
    questionType: 'mcq',
    prompt:
      'Tindakan yang benar sebelum merangkai alat praktikum listrik adalah ....',
    options: [
      {
        key: 'A',
        text: 'mengatur tegangan sumber pada nilai maksimum agar alat langsung bekerja',
      },
      {
        key: 'B',
        text: 'memastikan sumber tegangan atau saklar dalam keadaan mati dan memeriksa kondisi alat',
      },
      {
        key: 'C',
        text: 'langsung menghubungkan rangkaian ke sumber listrik',
      },
      {
        key: 'D',
        text: 'mencoba alat satu per satu dalam keadaan sumber menyala',
      },
      {
        key: 'E',
        text: 'merangkai tanpa membaca petunjuk agar cepat selesai',
      },
    ],
    correctKey: 'B',
    explanation:
      'Sumber tegangan harus dalam keadaan mati dan kondisi alat diperiksa terlebih dahulu sebelum merangkai.',
    misconceptions: {
      A: 'Belum memahami bahwa tegangan sumber harus disesuaikan secara bertahap dengan batas alat.',
      C: 'Belum menerapkan prosedur keselamatan kerja kelistrikan.',
      D: 'Meremehkan bahaya sengatan dan hubungan singkat listrik.',
      E: 'Mengabaikan fungsi petunjuk praktikum untuk keselamatan dan ketepatan rangkaian.',
    },
  },
  {
    orderIndex: 9,
    tpCode: 'TP 4',
    iktpCode: 'Prasyarat TP 4 (Besaran Listrik, Simbol, dan Satuan)',
    cognitiveLevel: 'C2',
    questionType: 'mcq',
    prompt:
      'Sebuah rangkaian listrik sederhana menggunakan baterai dan sebuah lampu. Ketika diukur, arus yang mengalir pada rangkaian sebesar 2 A, tegangan baterai sebesar 12 V, dan hambatan lampu sebesar 6 Ω. Berdasarkan informasi tersebut, pasangan besaran listrik, simbol, dan satuan yang tepat adalah ....',
    options: [
      {
        key: 'A',
        text: 'kuat arus (I) = 2 A, tegangan (V) = 12 V, dan hambatan (R) = 6 Ω',
      },
      {
        key: 'B',
        text: 'kuat arus (I) = 2 V, tegangan (V) = 12 A, dan hambatan (R) = 6 Ω',
      },
      {
        key: 'C',
        text: 'kuat arus (I) = 12 A, tegangan (V) = 2 V, dan hambatan (R) = 6 Ω',
      },
      {
        key: 'D',
        text: 'kuat arus (I) = 2 A, tegangan (V) = 12 V, dan hambatan (R) = 6 W',
      },
      {
        key: 'E',
        text: 'kuat arus (I) = 2 Ω, tegangan (V) = 12 V, dan hambatan (R) = 6 A',
      },
    ],
    correctKey: 'A',
    explanation:
      'Kuat arus (I) memiliki satuan Ampere (A), tegangan (V) memiliki satuan Volt (V), dan hambatan (R) memiliki satuan Ohm (Ω).',
    misconceptions: {
      B: 'Menganggap satuan Ampere dan Volt dapat dipertukarkan antara kuat arus dan tegangan.',
      C: 'Mengira nilai kuat arus dan tegangan dapat dipertukarkan meskipun informasi pengukuran sudah diberikan.',
      D: 'Menganggap Watt sebagai satuan hambatan listrik, padahal Watt adalah satuan daya listrik.',
      E: 'Menganggap Ohm sebagai satuan kuat arus dan Ampere sebagai satuan hambatan.',
    },
  },
  {
    orderIndex: 10,
    tpCode: 'TP 4',
    iktpCode: 'Prasyarat TP 4 (Pengukuran dan Alat Ukur)',
    cognitiveLevel: 'C3',
    questionType: 'mcq',
    prompt:
      'Perhatikan gambar rangkaian listrik berikut! Gambar tersebut menunjukkan suatu rangkaian listrik yang dilengkapi dengan voltmeter dan amperemeter. Berdasarkan gambar tersebut, pernyataan yang tepat mengenai besar tegangan pada kawat AB, kuat arus yang mengalir dalam rangkaian, serta cara pemasangan kedua alat ukur tersebut adalah ....',
    images: [
      {
        src: '/diagrams/diagnostik_no_10.png',
        width: 306,
        height: 180,
        alt: 'Skema rangkaian listrik kawat AB dengan voltmeter paralel (jarum pada skala 4 dari 5, batas ukur 10 V) dan amperemeter seri (jarum pada skala 2 dari 5, batas ukur 10 A).',
        caption: 'Rangkaian pengukuran kawat AB dengan voltmeter dan amperemeter',
      },
    ],
    options: [
      {
        key: 'A',
        text: 'tegangan sebesar 4 V dan arus sebesar 2 A. Voltmeter dipasang seri dan amperemeter dipasang paralel',
      },
      {
        key: 'B',
        text: 'tegangan sebesar 8 V dan arus sebesar 4 A. Voltmeter dipasang paralel terhadap kawat AB dan amperemeter dipasang seri dalam rangkaian',
      },
      {
        key: 'C',
        text: 'tegangan sebesar 8 V dan arus sebesar 2 A. Voltmeter dipasang seri terhadap kawat AB dan amperemeter dipasang paralel dalam rangkaian',
      },
      {
        key: 'D',
        text: 'tegangan sebesar 4 V dan arus sebesar 4 A. Voltmeter dipasang paralel terhadap kawat AB dan amperemeter dipasang seri dalam rangkaian',
      },
      {
        key: 'E',
        text: 'tegangan sebesar 10 V dan arus sebesar 5 A. Voltmeter dipasang seri terhadap kawat AB dan amperemeter dipasang paralel dalam rangkaian',
      },
    ],
    correctKey: 'B',
    explanation:
      'Pembacaan voltmeter: V = (4/5) x 10 V = 8 V. Pembacaan amperemeter: I = (2/5) x 10 A = 4 A. Voltmeter dipasang paralel terhadap kawat AB untuk mengukur beda potensial, sedangkan amperemeter dipasang seri untuk mengukur kuat arus rangkaian.',
    misconceptions: {
      A: 'Menggunakan angka skala langsung sebagai hasil pengukuran tanpa memperhitungkan batas ukur serta tertukar pemasangan seri dan paralel.',
      C: 'Salah membaca skala amperemeter dan tertukar dalam menentukan cara pemasangan alat ukur.',
      D: 'Salah membaca skala voltmeter karena tidak memperhitungkan perbandingan skala maksimum dan batas ukur.',
      E: 'Mengambil nilai batas ukur maksimum sebagai hasil pengukuran dan tertukar cara pemasangan alat ukur.',
    },
  },
  {
    orderIndex: 11,
    tpCode: 'TP 4',
    iktpCode: 'Prasyarat TP 4 (SPLDV)',
    cognitiveLevel: 'C3',
    questionType: 'mcq',
    prompt:
      'Diketahui x + y = 7 dan x - y = 1. Nilai x dan y berturut-turut adalah ....',
    options: [
      { key: 'A', text: 'x = 3 dan y = 4' },
      { key: 'B', text: 'x = 5 dan y = 2' },
      { key: 'C', text: 'x = 6 dan y = 1' },
      { key: 'D', text: 'x = 4 dan y = 3' },
      { key: 'E', text: 'x = 2 dan y = 5' },
    ],
    correctKey: 'D',
    explanation:
      'Melalui eliminasi: (x + y) + (x - y) = 7 + 1 menghasilkan 2x = 8 sehingga x = 4, lalu y = 7 - 4 = 3.',
    misconceptions: {
      A: 'Tertukar menempatkan nilai variabel x dan y.',
      B: 'Hanya memeriksa persamaan pertama tanpa menguji persamaan kedua.',
      C: 'Hanya memeriksa persamaan pertama (6 + 1 = 7) tetapi mengabaikan x - y = 1.',
      E: 'Menukar urutan nilai variabel dan menghasilkan selisih yang tidak sesuai.',
    },
  },
  {
    orderIndex: 12,
    tpCode: 'TP 5',
    iktpCode: 'Prasyarat TP 5 (Kebalikan / Invers Pecahan)',
    cognitiveLevel: 'C3',
    questionType: 'mcq',
    prompt: 'Jika 1/x = 2/5, berapakah nilai x?',
    options: [
      { key: 'A', text: '2/5' },
      { key: 'B', text: '5/2' },
      { key: 'C', text: '5' },
      { key: 'D', text: '2' },
      { key: 'E', text: '10' },
    ],
    correctKey: 'B',
    explanation:
      'Nilai x diperoleh dengan membalik kedua ruas pecahan (invers), sehingga kebalikan dari 2/5 adalah 5/2.',
    misconceptions: {
      A: 'Tidak membalik pecahan ketika mencari nilai x dari 1/x (kesalahan umum saat menghitung hambatan paralel).',
      C: 'Hanya mengambil angka penyebut pecahan.',
      D: 'Hanya mengambil angka pembilang pecahan.',
      E: 'Mengalikan pembilang dengan penyebut pecahan.',
    },
  },
  {
    orderIndex: 13,
    tpCode: 'TP 5',
    iktpCode: 'Prasyarat TP 5 (Simbol Komponen Listrik)',
    cognitiveLevel: 'C1',
    questionType: 'mcq',
    prompt:
      'Simbol lampu pada skema rangkaian listrik ditunjukkan oleh ....',
    options: [
      { key: 'A', text: 'dua garis sejajar, satu panjang dan satu pendek' },
      { key: 'B', text: 'garis berkelok-kelok (zig-zag)' },
      { key: 'C', text: 'garis terputus dengan sebuah tuas' },
      { key: 'D', text: 'lingkaran dengan tanda silang (⊗) di dalamnya' },
      { key: 'E', text: 'lingkaran dengan huruf A di dalamnya' },
    ],
    correctKey: 'D',
    explanation:
      'Pada skema rangkaian listrik standar, lampu pijar atau indikator dilambangkan dengan lingkaran bertanda silang di dalamnya.',
    misconceptions: {
      A: 'Tertukar dengan simbol sumber tegangan searah (baterai).',
      B: 'Tertukar dengan simbol resistor atau hambatan.',
      C: 'Tertukar dengan simbol saklar pemutus arus.',
      E: 'Tertukar dengan simbol alat ukur amperemeter.',
    },
  },
  {
    orderIndex: 14,
    tpCode: 'TP 6',
    iktpCode: 'Prasyarat TP 6 (Perubahan Bentuk Energi)',
    cognitiveLevel: 'C2',
    questionType: 'mcq',
    prompt:
      'Perubahan energi yang terjadi pada setrika listrik saat digunakan adalah ....',
    options: [
      { key: 'A', text: 'energi listrik menjadi energi kalor' },
      { key: 'B', text: 'energi listrik menjadi energi bunyi' },
      { key: 'C', text: 'energi kimia menjadi energi listrik' },
      { key: 'D', text: 'energi kalor menjadi energi gerak' },
      { key: 'E', text: 'energi listrik menjadi energi cahaya' },
    ],
    correctKey: 'A',
    explanation:
      'Elemen pemanas pada setrika listrik mengubah energi listrik menjadi energi kalor (panas).',
    misconceptions: {
      B: 'Belum memahami fungsi utama elemen pemanas pada alat listrik.',
      C: 'Mengacaukan dengan perubahan energi pada baterai atau aki.',
      D: 'Membalik atau mengacaukan arah perubahan bentuk energi.',
      E: 'Mengira setrika berfungsi menghasilkan cahaya utama seperti lampu.',
    },
  },
  {
    orderIndex: 15,
    tpCode: 'TP 6',
    iktpCode: 'Prasyarat TP 6 (Konversi Waktu ke Sekon)',
    cognitiveLevel: 'C3',
    questionType: 'mcq',
    prompt:
      'Sebuah lampu menyala selama 2 jam 15 menit. Lama waktu tersebut dalam sekon adalah ....',
    options: [
      { key: 'A', text: '135 s' },
      { key: 'B', text: '8.100 s' },
      { key: 'C', text: '2.150 s' },
      { key: 'D', text: '7.215 s' },
      { key: 'E', text: '9.000 s' },
    ],
    correctKey: 'B',
    explanation:
      '2 jam x 3.600 s + 15 menit x 60 s = 7.200 s + 900 s = 8.100 s.',
    misconceptions: {
      A: 'Menjumlahkan menit (120 + 15 = 135) tanpa mengonversi ke satuan sekon.',
      C: 'Salah mengalikan faktor konversi basis 60 dengan basis desimal 100.',
      D: 'Hanya mengonversi satuan jam ke sekon, sedangkan menit tidak dikonversi.',
      E: 'Mengonversi 15 menit dengan faktor pengali yang salah (15 x 120 = 1.800).',
    },
  },
  {
    orderIndex: 16,
    tpCode: 'TP 7',
    iktpCode: 'Prasyarat TP 7 (Membaca Label Spesifikasi)',
    cognitiveLevel: 'C2',
    questionType: 'mcq',
    prompt:
      'Pada label sebuah setrika tertulis: "220 V ~ 50 Hz, 350 W". Tegangan kerja setrika tersebut adalah ....',
    options: [
      { key: 'A', text: '130 V' },
      { key: 'B', text: '50 Hz' },
      { key: 'C', text: '350 W' },
      { key: 'D', text: '570 V' },
      { key: 'E', text: '220 V' },
    ],
    correctKey: 'E',
    explanation:
      'Tegangan kerja listrik ditandai dengan satuan volt (V), yaitu 220 V.',
    misconceptions: {
      A: 'Mengurangkan angka daya dan tegangan pada label (350 - 220).',
      B: 'Mengira frekuensi arus bolak-balik (Hz) sebagai tegangan kerja.',
      C: 'Mengira daya listrik (W) sebagai tegangan kerja.',
      D: 'Menjumlahkan angka daya dan tegangan pada label (350 + 220).',
    },
  },
  {
    orderIndex: 17,
    tpCode: 'TP 7',
    iktpCode: 'Prasyarat TP 7 (Keselamatan Kerja Dasar)',
    cognitiveLevel: 'C2',
    questionType: 'mcq',
    prompt:
      'Kabel sebuah alat listrik terkelupas sehingga bagian logamnya terlihat. Tindakan yang paling tepat adalah ....',
    options: [
      { key: 'A', text: 'tetap digunakan dengan hati-hati' },
      { key: 'B', text: 'membungkus bagian yang terkelupas dengan kertas' },
      { key: 'C', text: 'menyiram bagian itu dengan air agar tidak panas' },
      {
        key: 'D',
        text: 'menyentuh bagian itu untuk memastikan masih ada arus',
      },
      {
        key: 'E',
        text: 'mencabut alat dari stopkontak, lalu menutup bagian itu dengan isolasi listrik atau mengganti kabel',
      },
    ],
    correctKey: 'E',
    explanation:
      'Alat harus segera diputus dari sumber listrik (stopkontak), kemudian bagian konduktor yang terkelupas ditutup isolasi listrik standar atau kabelnya diganti.',
    misconceptions: {
      A: 'Meremehkan risiko sengatan listrik dan korsleting dari konduktor terbuka.',
      B: 'Menganggap kertas biasa dapat menggantikan fungsi isolator listrik standar.',
      C: 'Mengira air dapat meredam arus, padahal air keran menghantarkan listrik dan berbahaya.',
      D: 'Meremehkan bahaya sengatan listrik langsung pada tubuh manusia.',
    },
  },
  {
    orderIndex: 18,
    tpCode: 'TP 8',
    iktpCode: 'Prasyarat TP 8 (Rangkaian Terbuka dan Tertutup)',
    cognitiveLevel: 'C2',
    questionType: 'mcq',
    prompt:
      'Sebuah rangkaian seri terdiri atas baterai, saklar tertutup, dan lampu. Salah satu kabelnya putus. Keadaan rangkaian tersebut adalah ....',
    options: [
      { key: 'A', text: 'tertutup, lampu menyala' },
      { key: 'B', text: 'terbuka, lampu tidak menyala' },
      { key: 'C', text: 'tertutup, lampu tidak menyala' },
      { key: 'D', text: 'terbuka, lampu tetap menyala' },
      { key: 'E', text: 'tertutup, lampu menyala redup' },
    ],
    correctKey: 'B',
    explanation:
      'Kabel yang putus membuat lintasan arus terputus (rangkaian menjadi terbuka), sehingga arus tidak dapat mengalir dan lampu padam.',
    misconceptions: {
      A: 'Mengira rangkaian tetap tertutup hanya karena posisi saklarnya tertutup.',
      C: 'Mengira istilah rangkaian tertutup masih berlaku meski penghantarnya putus.',
      D: 'Mengira arus listrik tetap dapat melompati kabel putus pada rangkaian terbuka.',
      E: 'Menganggap kabel putus hanya mengurangi besar arus sehingga lampu menyala redup.',
    },
  },
  {
    orderIndex: 19,
    tpCode: 'TP 8',
    iktpCode: 'Prasyarat TP 8 (Konduktor dan Isolator pada Kabel)',
    cognitiveLevel: 'C2',
    questionType: 'mcq',
    prompt:
      'Kabel listrik dibungkus plastik karena plastik berfungsi sebagai ....',
    options: [
      { key: 'A', text: 'konduktor agar arus lebih besar' },
      { key: 'B', text: 'penambah kecepatan elektron' },
      { key: 'C', text: 'penyimpan muatan listrik' },
      {
        key: 'D',
        text: 'isolator yang mencegah arus mengenai tangan atau kabel lain',
      },
      {
        key: 'E',
        text: 'penghantar listrik yang memperlancar aliran arus',
      },
    ],
    correctKey: 'D',
    explanation:
      'Plastik/PVC merupakan bahan isolator yang menghambat aliran arus keluar dari inti tembaga sehingga mencegah sengatan listrik dan hubungan singkat antar-kabel.',
    misconceptions: {
      A: 'Menganggap plastik sebagai bahan konduktor.',
      B: 'Belum memahami perbedaan fungsi inti konduktor dan selubung isolator.',
      C: 'Mengacaukan fungsi selubung isolator dengan komponen penyimpan muatan.',
      E: 'Menganggap plastik berfungsi sebagai penghantar arus listrik.',
    },
  },
];

export const DIAGNOSTIK_NON_KOGNITIF_QUESTIONS = [
  {
    orderIndex: 1,
    tpCode: 'Non-Kognitif',
    iktpCode: 'Aspek 1: Minat Belajar',
    cognitiveLevel: 'Angket',
    questionType: 'likert',
    prompt:
      'Saya tertarik mempelajari rangkaian listrik dan penerapannya dalam kehidupan sehari-hari.',
    options: [
      { key: 'SS', text: 'Sangat Setuju (SS)', score: 4 },
      { key: 'S', text: 'Setuju (S)', score: 3 },
      { key: 'TS', text: 'Tidak Setuju (TS)', score: 2 },
      { key: 'STS', text: 'Sangat Tidak Setuju (STS)', score: 1 },
    ],
    correctKey: null,
    explanation:
      'Mengidentifikasi tingkat ketertarikan awal peserta didik terhadap materi rangkaian listrik.',
    misconceptions: {},
  },
  {
    orderIndex: 2,
    tpCode: 'Non-Kognitif',
    iktpCode: 'Aspek 2: Motivasi Belajar',
    cognitiveLevel: 'Angket',
    questionType: 'likert',
    prompt:
      'Saya memiliki keinginan yang kuat untuk memahami cara kerja rangkaian listrik.',
    options: [
      { key: 'SS', text: 'Sangat Setuju (SS)', score: 4 },
      { key: 'S', text: 'Setuju (S)', score: 3 },
      { key: 'TS', text: 'Tidak Setuju (TS)', score: 2 },
      { key: 'STS', text: 'Sangat Tidak Setuju (STS)', score: 1 },
    ],
    correctKey: null,
    explanation:
      'Mengidentifikasi dorongan internal peserta didik untuk memahami konsep rangkaian listrik dalam kehidupan sehari-hari.',
    misconceptions: {},
  },
  {
    orderIndex: 3,
    tpCode: 'Non-Kognitif',
    iktpCode: 'Aspek 3: Pengalaman Belajar',
    cognitiveLevel: 'Angket',
    questionType: 'likert',
    prompt:
      'Saya merasa terbiasa dan berpengalaman dalam merangkai komponen listrik.',
    options: [
      { key: 'SS', text: 'Sangat Setuju (SS)', score: 4 },
      { key: 'S', text: 'Setuju (S)', score: 3 },
      { key: 'TS', text: 'Tidak Setuju (TS)', score: 2 },
      { key: 'STS', text: 'Sangat Tidak Setuju (STS)', score: 1 },
    ],
    correctKey: null,
    explanation:
      'Mengetahui pengalaman awal peserta didik dalam melakukan praktikum merangkai komponen listrik.',
    misconceptions: {},
  },
  {
    orderIndex: 4,
    tpCode: 'Non-Kognitif',
    iktpCode: 'Aspek 4: Kepercayaan Diri',
    cognitiveLevel: 'Angket',
    questionType: 'likert',
    prompt:
      'Saya merasa percaya diri ketika diminta merangkai rangkaian listrik secara mandiri.',
    options: [
      { key: 'SS', text: 'Sangat Setuju (SS)', score: 4 },
      { key: 'S', text: 'Setuju (S)', score: 3 },
      { key: 'TS', text: 'Tidak Setuju (TS)', score: 2 },
      { key: 'STS', text: 'Sangat Tidak Setuju (STS)', score: 1 },
    ],
    correctKey: null,
    explanation:
      'Mengidentifikasi kepercayaan diri peserta didik ketika melaksanakan kegiatan praktikum mandiri.',
    misconceptions: {},
  },
  {
    orderIndex: 5,
    tpCode: 'Non-Kognitif',
    iktpCode: 'Aspek 5: Kebutuhan Belajar',
    cognitiveLevel: 'Angket Multi-Pilihan',
    questionType: 'multiselect',
    prompt:
      'Dukungan apa yang kamu butuhkan agar lebih mudah memahami rangkaian listrik? (Boleh memilih lebih dari satu)',
    options: [
      { key: 'langkah_guru', text: 'Penjelasan guru langkah demi langkah' },
      { key: 'media_visual', text: 'Contoh nyata, video, atau gambar' },
      { key: 'praktik_alat', text: 'Praktik langsung dengan alat' },
      { key: 'belajar_teman', text: 'Belajar bersama teman' },
      { key: 'latihan_bertahap', text: 'Latihan soal bertahap' },
      { key: 'lainnya', text: 'Lainnya (tuliskan kebutuhanmu)' },
    ],
    correctKey: null,
    explanation:
      'Tidak diberi skor angka; direkap berdasarkan frekuensi setiap pilihan dukungan untuk penyesuaian strategi pembelajaran guru.',
    misconceptions: {},
  },
];
