export const CURRICULUM_INFO = {
  subject: 'Fisika',
  phase: 'Fase F',
  learningOutcome: 'Mengevaluasi Rangkaian Listrik',
  topic: 'Rangkaian Listrik',
  totalJP: 20,
};

export const TP_LIST = [
  {
    code: 'TP 1',
    number: 1,
    competency: 'C4 (Menganalisis)',
    scope: 'Interaksi Muatan Listrik dan Elektroskop',
    jp: 2,
    description:
      'Peserta didik mampu menganalisis interaksi muatan listrik, proses pemberian muatan, dan perubahan kondisi elektroskop berdasarkan hasil percobaan sederhana.',
    iktp: [
      'IKTP 1.1: Mengidentifikasi jenis muatan listrik dan interaksi antara benda bermuatan berdasarkan gejala tarik-menarik atau tolak-menolak.',
      'IKTP 1.2: Menganalisis proses pemberian muatan melalui gesekan, konduksi, dan induksi.',
      'IKTP 1.3: Menganalisis perubahan kondisi elektroskop berdasarkan interaksi benda bermuatan dengan kepala elektroskop.',
      'IKTP 1.4: Menarik kesimpulan tentang jenis dan interaksi muatan listrik berdasarkan hasil percobaan sederhana.',
    ],
    kktp: {
      1: 'Belum mampu membedakan jenis muatan listrik dan interaksinya.',
      2: 'Mampu mengidentifikasi tarik-menarik dan tolak-menolak, tetapi masih kesulitan menjelaskan proses pemberian muatan atau perubahan elektroskop.',
      3: 'Mampu menganalisis interaksi muatan, proses pemberian muatan, dan perubahan elektroskop berdasarkan hasil percobaan.',
      4: 'Mampu menafsirkan hasil percobaan secara sistematis, menghubungkan gejala elektroskop dengan prinsip muatan listrik, serta menyusun kesimpulan berdasarkan bukti.',
    },
  },
  {
    code: 'TP 2',
    number: 2,
    competency: 'C4 (Menganalisis)',
    scope: 'Besaran-Besaran Listrik',
    jp: 3,
    description:
      'Peserta didik mampu menganalisis besaran-besaran listrik dan hubungan antara arus, beda potensial, GGL, serta hambatan berdasarkan data atau kondisi rangkaian.',
    iktp: [
      'IKTP 2.1: Mengidentifikasi besaran listrik berupa arus, beda potensial, GGL, dan hambatan beserta simbol dan satuannya.',
      'IKTP 2.2: Menganalisis hubungan antara beda potensial, arus listrik, dan hambatan pada suatu penghantar berdasarkan data atau grafik.',
      'IKTP 2.3: Membedakan beda potensial dan GGL berdasarkan fungsi serta karakteristiknya dalam rangkaian listrik.',
      'IKTP 2.4: Menganalisis perubahan salah satu besaran listrik terhadap besaran lainnya ketika kondisi rangkaian berubah.',
    ],
    kktp: {
      1: 'Belum mampu mengidentifikasi besaran listrik, simbol, dan satuannya dengan benar.',
      2: 'Mampu mengidentifikasi besaran listrik, tetapi masih kesulitan menjelaskan hubungan antar besaran atau membedakan beda potensial dan gaya gerak listrik.',
      3: 'Mampu menganalisis hubungan antara kuat arus, beda potensial, dan hambatan serta membedakan beda potensial dan gaya gerak listrik.',
      4: 'Mampu menganalisis hubungan antar besaran listrik secara menyeluruh berdasarkan data atau grafik serta menjelaskan pengaruh perubahan besaran listrik terhadap kondisi rangkaian.',
    },
  },
  {
    code: 'TP 3',
    number: 3,
    competency: 'C3 (Menerapkan)',
    scope: 'Alat Ukur Listrik',
    jp: 2,
    description:
      'Peserta didik mampu menerapkan penggunaan alat ukur listrik dalam percobaan sederhana untuk mengetahui hubungan antar besaran listrik melalui pengukuran dan analisis data.',
    iktp: [
      'IKTP 3.1: Memilih alat ukur yang sesuai untuk mengukur arus, beda potensial, dan hambatan listrik beserta satuan dan cara pemasangannya.',
      'IKTP 3.2: Merangkai amperemeter (seri) dan voltmeter (paralel) dengan benar pada rangkaian sederhana.',
      'IKTP 3.3: Mengukur dan mencatat tegangan serta kuat arus pada variasi tegangan sumber, lalu menghitung R = V/I.',
      'IKTP 3.4: Menganalisis hubungan V, I, dan R berdasarkan grafik V terhadap I dan membandingkannya dengan teori Hukum Ohm.',
    ],
    kktp: {
      1: 'Belum mampu memilih dan menggunakan alat ukur listrik yang sesuai.',
      2: 'Mampu memilih alat ukur, tetapi masih memerlukan bantuan dalam memasang alat atau membaca hasil pengukuran.',
      3: 'Mampu memilih dan memasang alat ukur dengan benar, melakukan pengukuran secara aman, serta mencatat hasilnya secara sistematis.',
      4: 'Mampu melakukan pengukuran secara mandiri dan teliti, mengolah data hasil pengukuran, serta membandingkan hasilnya dengan teori kelistrikan.',
    },
  },
  {
    code: 'TP 4',
    number: 4,
    competency: 'C4 (Menganalisis)',
    scope: 'Hukum Ohm dan Hukum Kirchhoff',
    jp: 3,
    description:
      'Peserta didik mampu menerapkan Hukum I dan II Kirchhoff pada permasalahan rangkaian listrik.',
    iktp: [
      'IKTP 4.1: Menjelaskan hubungan antara kuat arus yang masuk dan keluar pada titik percabangan berdasarkan Hukum I Kirchhoff.',
      'IKTP 4.2: Menerapkan Hukum I Kirchhoff pada permasalahan rangkaian listrik bercabang.',
      'IKTP 4.3: Menerapkan Hukum II Kirchhoff pada permasalahan rangkaian listrik satu loop.',
      'IKTP 4.4: Menerapkan gabungan Hukum I dan II Kirchhoff pada permasalahan rangkaian listrik dua loop atau lebih.',
    ],
    kktp: {
      1: 'Belum mampu menjelaskan hubungan antara kuat arus yang masuk dan keluar pada titik percabangan serta prinsip dasar Hukum I dan Hukum II Kirchhoff.',
      2: 'Mampu menjelaskan prinsip Hukum I dan Hukum II Kirchhoff, tetapi masih mengalami kesulitan dalam menerapkannya untuk menyelesaikan permasalahan rangkaian listrik.',
      3: 'Mampu menerapkan Hukum I Kirchhoff pada rangkaian bercabang dan Hukum II Kirchhoff pada rangkaian satu loop untuk menentukan kuat arus dan beda potensial.',
      4: 'Mampu menerapkan gabungan Hukum I dan Hukum II Kirchhoff untuk menganalisis dan menyelesaikan permasalahan rangkaian listrik dua loop atau lebih serta menjelaskan hasil perhitungan secara tepat.',
    },
  },
  {
    code: 'TP 5',
    number: 5,
    competency: 'C4 (Menganalisis)',
    scope: 'Rangkaian Seri, Paralel, dan Campuran',
    jp: 2,
    description:
      'Peserta didik mampu menganalisis karakteristik rangkaian seri, paralel, dan campuran serta menjelaskan pengaruh perubahan komponen terhadap arus dan tegangan dalam rangkaian.',
    iktp: [
      'IKTP 5.1: Menganalisis karakteristik arus, tegangan, dan hambatan pengganti pada rangkaian seri dan paralel.',
      'IKTP 5.2: Menghitung hambatan pengganti serta menentukan arus dan tegangan pada rangkaian campuran.',
      'IKTP 5.3: Menganalisis dampak perubahan nilai hambatan atau penambahan komponen terhadap distribusi arus dan tegangan.',
      'IKTP 5.4: Membandingkan kinerja rangkaian seri, paralel, dan campuran berdasarkan karakteristik serta kondisi penggunaannya.',
    ],
    kktp: {
      1: 'Belum mampu membedakan karakteristik rangkaian seri, paralel, dan campuran.',
      2: 'Mampu membedakan jenis rangkaian, tetapi masih kesulitan menghitung hambatan pengganti atau menganalisis pembagian arus dan tegangan.',
      3: 'Mampu menganalisis karakteristik rangkaian seri, paralel, dan campuran serta menghitung hambatan pengganti, arus, dan tegangan.',
      4: 'Mampu membandingkan kinerja berbagai rangkaian dan menganalisis pengaruh perubahan hambatan atau penambahan komponen terhadap kondisi rangkaian.',
    },
  },
  {
    code: 'TP 6',
    number: 6,
    competency: 'C3 (Menerapkan)',
    scope: 'Daya dan Efisiensi Energi Listrik',
    jp: 3,
    description:
      'Peserta didik mampu menerapkan perhitungan daya dan efisiensi penggunaan energi listrik untuk menyelesaikan permasalahan kelistrikan dalam kehidupan sehari-hari.',
    iktp: [
      'IKTP 6.1: Menghitung daya listrik menggunakan besaran tegangan, arus, dan hambatan.',
      'IKTP 6.2: Menghitung energi listrik yang digunakan berdasarkan daya dan lama pemakaian.',
      'IKTP 6.3: Menghitung efisiensi penggunaan energi listrik berdasarkan energi masukan dan energi keluaran yang bermanfaat.',
      'IKTP 6.4: Menerapkan perhitungan daya dan energi listrik untuk menyelesaikan permasalahan penggunaan perangkat listrik sehari-hari.',
    ],
    kktp: {
      1: 'Belum mampu menjelaskan konsep daya, energi listrik, dan efisiensi energi.',
      2: 'Mampu mengidentifikasi besaran daya dan energi, tetapi masih kesulitan melakukan perhitungan atau menentukan efisiensi.',
      3: 'Mampu menghitung daya, energi listrik berdasarkan lama penggunaan, dan efisiensi energi pada peralatan listrik.',
      4: 'Mampu menerapkan perhitungan daya, energi, dan efisiensi secara tepat untuk menganalisis penggunaan peralatan listrik dalam kehidupan sehari-hari.',
    },
  },
  {
    code: 'TP 7',
    number: 7,
    competency: 'C5 (Mengevaluasi)',
    scope: 'Efisiensi dan Keamanan Penggunaan Listrik',
    jp: 2,
    description:
      'Peserta didik mampu mengevaluasi efisiensi dan keamanan penggunaan daya serta energi listrik berdasarkan data konsumsi energi, spesifikasi perangkat, dan risiko penggunaannya.',
    iktp: [
      'IKTP 7.1: Menganalisis penggunaan daya dan energi listrik pada perangkat berdasarkan spesifikasi serta lama pemakaian.',
      'IKTP 7.2: Mengevaluasi efisiensi penggunaan energi berdasarkan perbandingan konsumsi energi dan manfaat perangkat.',
      'IKTP 7.3: Mengevaluasi keamanan penggunaan perangkat listrik berdasarkan kapasitas daya, arus, dan kemampuan instalasi.',
      'IKTP 7.4: Menentukan rekomendasi penggunaan listrik yang lebih efisien dan aman berdasarkan data konsumsi energi serta risiko penggunaan.',
    ],
    kktp: {
      1: 'Belum mampu mengidentifikasi penggunaan energi listrik dan aspek keselamatan peralatan.',
      2: 'Mampu mengidentifikasi daya peralatan dan beberapa aspek keselamatan, tetapi belum mampu mengevaluasi efisiensi penggunaannya secara tepat.',
      3: 'Mampu mengevaluasi efisiensi penggunaan energi dan keamanan peralatan berdasarkan daya, lama penggunaan, serta kapasitas instalasi.',
      4: 'Mampu memberikan rekomendasi penggunaan listrik yang lebih efisien dan aman berdasarkan data konsumsi energi serta analisis potensi risiko.',
    },
  },
  {
    code: 'TP 8',
    number: 8,
    competency: 'C5 (Mengevaluasi)',
    scope: 'Gangguan Rangkaian dan Troubleshooting',
    jp: 3,
    description:
      'Peserta didik mampu mengevaluasi penyebab gangguan atau kegagalan fungsi rangkaian listrik serta merancang solusi perbaikan berdasarkan hasil diagnosis dengan mempertimbangkan keselamatan kerja.',
    iktp: [
      'IKTP 8.1: Mengidentifikasi gejala gangguan pada rangkaian listrik, seperti rangkaian terbuka, hubungan singkat, dan beban berlebih.',
      'IKTP 8.2: Menganalisis penyebab gangguan berdasarkan skema rangkaian dan karakteristik komponen.',
      'IKTP 8.3: Mengevaluasi kesesuaian pengaman listrik, seperti MCB atau sekering, berdasarkan kebutuhan arus dan daya rangkaian.',
      'IKTP 8.4: Merancang solusi perbaikan berdasarkan hasil diagnosis gangguan dengan mempertimbangkan keselamatan dan fungsi rangkaian.',
    ],
    kktp: {
      1: 'Belum mampu mengidentifikasi gejala gangguan pada rangkaian listrik.',
      2: 'Mampu mengenali beberapa gejala gangguan, tetapi masih kesulitan menentukan penyebab dan solusi yang sesuai.',
      3: 'Mampu menganalisis penyebab gangguan, seperti rangkaian terbuka, hubungan singkat, atau beban berlebih, serta menentukan solusi yang aman.',
      4: 'Mampu mengevaluasi penyebab gangguan secara sistematis, menilai kesesuaian pengaman listrik, dan merancang solusi penanganan berdasarkan hasil diagnosis serta prinsip keselamatan.',
    },
  },
];

export const KKTP_LEVEL_LABELS = {
  1: { level: 1, label: 'Belum Berkembang', tone: 'danger' },
  2: { level: 2, label: 'Layak', tone: 'warning' },
  3: { level: 3, label: 'Cakap', tone: 'info' },
  4: { level: 4, label: 'Mahir', tone: 'success' },
};

export const DIAGNOSTIK_KOGNITIF_RUBRIC = [
  {
    min: 75,
    max: 100,
    category: 'Siap',
    tone: 'success',
    meaning: 'Prasyarat sudah dikuasai dengan baik.',
    followUp:
      'Mengikuti pembelajaran inti dengan tantangan pengayaan, misalnya merancang rangkaian sendiri atau menjadi tutor sebaya.',
  },
  {
    min: 50,
    max: 74.99,
    category: 'Sebagian siap',
    tone: 'warning',
    meaning: 'Ada prasyarat yang perlu diperkuat.',
    followUp:
      'Mengikuti pembelajaran inti disertai penguatan prasyarat yang lemah melalui LKPD bertahap, kartu rumus, dan latihan terbimbing.',
  },
  {
    min: 0,
    max: 49.99,
    category: 'Belum siap',
    tone: 'danger',
    meaning: 'Perlu pendampingan intensif pada prasyarat.',
    followUp:
      'Pendampingan langsung guru dalam kelompok kecil, remedial prasyarat (konversi satuan, operasi hitung, simbol, dan rangkaian dasar) dengan media konkret, kemudian dilanjutkan ke materi inti.',
  },
];

export const DIAGNOSTIK_NON_KOGNITIF_RUBRIC = [
  {
    min: 13,
    max: 16,
    category: 'Tinggi',
    tone: 'success',
    profile: 'Minat, motivasi, pengalaman, dan kepercayaan diri sudah baik.',
    followUp:
      'Beri peran sebagai tutor sebaya atau ketua kelompok, pertahankan konteks nyata (lampu rumah, senter, kabel pengisi daya), dan berikan tantangan pengayaan.',
  },
  {
    min: 9,
    max: 12,
    category: 'Sedang',
    tone: 'warning',
    profile: 'Cukup siap, perlu dorongan pada aspek tertentu.',
    followUp:
      'Terapkan pembelajaran bertahap dari mudah ke sulit, kerja berpasangan, apresiasi atas usaha, serta kesempatan mencoba ulang.',
  },
  {
    min: 4,
    max: 8,
    category: 'Rendah',
    tone: 'danger',
    profile: 'Memerlukan pendekatan motivasional dan pendampingan.',
    followUp:
      'Pendekatan personal melalui dialog singkat, pasangan tutor sebaya, praktik sederhana (baterai, kabel, lampu), dan tugas awal yang terarah.',
  },
];
