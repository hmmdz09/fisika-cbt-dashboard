export const SUMATIF_QUESTIONS = [
  {
    orderIndex: 1,
    tpCode: 'TP 1',
    iktpCode: 'IKTP 1.1 & 1.2',
    cognitiveLevel: 'C4',
    questionType: 'mcq',
    prompt:
      'Dua buah balon karet identik digantungkan berdampingan menggunakan benang isolator tipis. Balon X digosokkan ke rambut kepala kering yang bersih, sedangkan balon Y digosokkan ke selembar kain wol murni. Selanjutnya, sebuah batang kaca yang telah digosok dengan kain sutera didekatkan di antara kedua balon tersebut tanpa menyentuhnya. Berdasarkan teori transfer muatan dan interaksi elektrostatik, prediksi yang paling tepat mengenai gejala yang teramati adalah ....',
    options: [
      {
        key: 'A',
        text: 'Balon X dan Y saling tolak-menolak karena keduanya kelebihan proton, dan keduanya menolak batang kaca yang kekurangan elektron.',
      },
      {
        key: 'B',
        text: 'Balon X dan Y saling tolak-menolak karena keduanya kelebihan elektron, dan keduanya tertarik mendekati batang kaca yang kekurangan elektron.',
      },
      {
        key: 'C',
        text: 'Balon X bermuatan positif dan balon Y bermuatan negatif akibat perbedaan bahan penggosok, sehingga kedua balon saling tarik-menarik di dekat kaca.',
      },
      {
        key: 'D',
        text: 'Balon X dan Y saling tolak-menolak, namun kedua balon tersebut tidak terpengaruh oleh batang kaca karena kaca merupakan isolator murni.',
      },
      {
        key: 'E',
        text: 'Balon X dan Y saling tarik-menarik dengan batang kaca karena batang kaca menyerap seluruh muatan negatif dari udara di sekitar balon.',
      },
    ],
    correctKey: 'B',
    explanation:
      'Karet memiliki afinitas elektron lebih besar daripada rambut kering maupun kain wol, sehingga balon X dan balon Y sama-sama menerima elektron (bermuatan negatif) dan saling tolak-menolak. Batang kaca yang digosok kain sutera melepas elektron ke sutera sehingga kaca bermuatan positif (kekurangan elektron) dan menarik kedua balon.',
    misconceptions: {},
  },
  {
    orderIndex: 2,
    tpCode: 'TP 1',
    iktpCode: 'IKTP 1.3',
    cognitiveLevel: 'C4',
    questionType: 'mcq',
    prompt:
      'Sebuah elektroskop telah diberi muatan awal sehingga kedua daun elektroskopnya mekar membentuk sudut tertentu. Ketika sebuah benda konduktor bermuatan tak dikenal didekatkan ke kepala elektroskop secara perlahan (tanpa terjadi kontak fisik), teramati daun elektroskop semakin membuka lebih lebar. Namun, ketika benda konduktor lain didekatkan, daun elektroskop menguncup perlahan mendekati posisi tertutup. Pernyataan analisis yang paling tepat untuk menjelaskan mekanisme fisis tersebut adalah ....',
    options: [
      {
        key: 'A',
        text: 'Benda pertama memiliki muatan berlawanan jenis dengan elektroskop sehingga menarik muatan sejenis dari daun menuju ke kepala elektroskop.',
      },
      {
        key: 'B',
        text: 'Benda pertama memiliki jenis muatan yang sejenis dengan muatan elektroskop sehingga menolak muatan sejenis dari kepala menuju daun elektroskop, menambah kerapatan muatan pada daun.',
      },
      {
        key: 'C',
        text: 'Benda kedua memiliki muatan sejenis dengan elektroskop sehingga menetralkan daun elektroskop secara induksi tanpa mengubah muatan kepala.',
      },
      {
        key: 'D',
        text: 'Benda pertama menginduksi loncatan elektron dari udara menuju daun elektroskop sehingga daun elektroskop mengalami penambahan massa muatan.',
      },
      {
        key: 'E',
        text: 'Benda kedua menyebabkan daun menguncup karena menarik muatan yang berbeda jenis dari daun menuju ke kepala elektroskop.',
      },
    ],
    correctKey: 'B',
    explanation:
      'Jika benda bermuatan sejenis didekatkan ke kepala elektroskop bermuatan, muatan bebas yang sejenis pada kepala akan tertolak menuju daun elektroskop sehingga kerapatan muatan sejenis di kedua daun bertambah dan daun mekar lebih lebar.',
    misconceptions: {},
  },
  {
    orderIndex: 3,
    tpCode: 'TP 1',
    iktpCode: 'IKTP 1.4',
    cognitiveLevel: 'C4',
    questionType: 'mcq',
    prompt:
      'Sekelompok siswa melakukan eksperimen induksi elektrostatika pada elektroskop netral di laboratorium dengan langkah kerja:\n(1) Langkah 1: Batang plastik yang telah bermuatan negatif didekatkan pada jarak 2 cm di atas kepala elektroskop netral.\n(2) Langkah 2: Sambil mempertahankan posisi batang plastik, salah satu siswa menyentuh kepala elektroskop dengan ujung jarinya (grounding).\n(3) Langkah 3: Siswa melepaskan jarinya dari kepala elektroskop.\n(4) Langkah 4: Batang plastik bermuatan negatif dijauhkan dari elektroskop.\n\nBerdasarkan percobaan tersebut, analisis kondisi daun elektroskop, arah perpindahan elektron pada Langkah 2, serta muatan akhir dan simpulan prinsip induksi yang paling tepat ditunjukkan oleh baris ....',
    tableData: {
      caption: 'Tabel perbandingan analisis induksi elektroskop pada Langkah 1 sampai 4',
      headers: [
        'Pilihan',
        'Kondisi Daun (Langkah 1 -> 2 -> 3 -> 4)',
        'Aliran Elektron (Langkah 2)',
        'Muatan Akhir & Prinsip Induksi',
      ],
      rows: [
        [
          'A',
          'Mekar -> tetap mekar -> menguncup -> mekar kembali',
          'Dari bumi ke kepala elektroskop',
          'Negatif (sejenis dengan penginduksi)',
        ],
        [
          'B',
          'Mekar -> menguncup -> mekar kembali -> menguncup',
          'Dari bumi ke kepala elektroskop',
          'Positif (berlawanan jenis dengan penginduksi)',
        ],
        [
          'C',
          'Mekar -> menguncup -> tetap menguncup -> mekar kembali',
          'Dari kepala elektroskop ke bumi',
          'Positif (berlawanan jenis dengan penginduksi)',
        ],
        [
          'D',
          'Menguncup -> mekar -> tetap mekar -> menguncup',
          'Dari kepala elektroskop ke bumi',
          'Negatif (sejenis dengan penginduksi)',
        ],
        [
          'E',
          'Mekar -> menguncup -> tetap menguncup -> menguncup',
          'Tidak ada aliran elektron',
          'Netral (muatan kembali seimbang)',
        ],
      ],
    },
    options: [
      { key: 'A', text: 'Baris A pada tabel' },
      { key: 'B', text: 'Baris B pada tabel' },
      { key: 'C', text: 'Baris C pada tabel' },
      { key: 'D', text: 'Baris D pada tabel' },
      { key: 'E', text: 'Baris E pada tabel' },
    ],
    correctKey: 'C',
    explanation:
      'Langkah 1: elektron tertolak ke daun sehingga daun mekar. Langkah 2 (grounding): elektron tertolak mengalir keluar menuju bumi melalui jari sehingga daun menguncup. Langkah 3: jari dilepas saat penginduksi masih dekat, muatan positif masih terikat di kepala sehingga daun tetap menguncup. Langkah 4: penginduksi dijauhkan, kekurangan elektron menyebar ke seluruh elektroskop termasuk daun sehingga daun mekar kembali dengan muatan akhir positif (berlawanan jenis dengan penginduksi).',
    misconceptions: {},
  },
  {
    orderIndex: 4,
    tpCode: 'TP 2',
    iktpCode: 'IKTP 2.1 & 2.2',
    cognitiveLevel: 'C4',
    questionType: 'mcq',
    prompt:
      'Dua komponen listrik, kawat M dan kawat N, diuji di laboratorium dengan mengubah nilai tegangan dan mencatat kuat arusnya. Hasil pengukuran ditunjukkan pada tabel berikut. Berdasarkan data tersebut, seorang peserta didik diminta menganalisis karakteristik hambatan kedua kawat. Pernyataan yang tepat adalah ....',
    tableData: {
      caption: 'Hasil pengukuran tegangan dan kuat arus kawat M serta kawat N',
      headers: ['Tegangan (V)', 'Arus M', 'Arus N'],
      rows: [
        ['3 V', '0,15 A', '0,10 A'],
        ['6 V', '0,30 A', '0,18 A'],
        ['9 V', '0,45 A', '0,24 A'],
        ['12 V', '0,60 A', '0,28 A'],
      ],
    },
    options: [
      {
        key: 'A',
        text: 'Kawat M dan N sama-sama bersifat ohmik karena arus keduanya selalu meningkat seiring dinaikkannya tegangan sumber.',
      },
      {
        key: 'B',
        text: 'Kawat M bersifat ohmik dengan hambatan tetap 20 Ω, sedangkan kawat N bersifat non-ohmik karena hambatannya meningkat dari 30 Ω hingga 42,9 Ω.',
      },
      {
        key: 'C',
        text: 'Kawat M bersifat non-ohmik dengan hambatan rata-rata 0,05 Ω, sedangkan kawat N bersifat ohmik dengan hambatan rata-rata 0,03 Ω.',
      },
      {
        key: 'D',
        text: 'Kawat M bersifat ohmik dengan hambatan 20 Ω, sedangkan kawat N bersifat non-ohmik karena hambatannya menurun dari 42,9 Ω menjadi 30 Ω.',
      },
      {
        key: 'E',
        text: 'Kawat M dan N sama-sama bersifat non-ohmik karena perbandingan tegangan dan arus pada kedua kawat menghasilkan daya yang berubah.',
      },
    ],
    correctKey: 'B',
    explanation:
      'Pada kawat M, R = V/I selalu konstan: 3/0,15 = 6/0,30 = 9/0,45 = 12/0,60 = 20 Ω (bersifat ohmik). Pada kawat N, R = V/I berubah naik: 3/0,10 = 30 Ω; 6/0,18 = 33,3 Ω; 9/0,24 = 37,5 Ω; dan 12/0,28 = 42,9 Ω (bersifat non-ohmik).',
    misconceptions: {},
  },
  {
    orderIndex: 5,
    tpCode: 'TP 2',
    iktpCode: 'IKTP 2.3',
    cognitiveLevel: 'C4',
    questionType: 'mcq',
    prompt:
      'Sebuah aki mobil memiliki Gaya Gerak Listrik (GGL) sebesar 12,6 V dan hambatan dalam r = 0,05 Ω. Aki tersebut dihubungkan ke motor starter mobil yang memiliki resistansi beban R = 0,45 Ω. Sesaat ketika kunci kontak diputar dan motor starter bekerja menarik arus listrik, voltmeter dipasang di antara kedua terminal kutub aki untuk membaca nilai tegangan jepitnya (Vj). Nilai kuat arus yang ditarik starter dan tegangan jepit aki saat starter bekerja adalah ....',
    options: [
      { key: 'A', text: 'Kuat arus I = 28 A dan tegangan jepit Vj = 12,6 V' },
      { key: 'B', text: 'Kuat arus I = 25,2 A dan tegangan jepit Vj = 12,6 V' },
      { key: 'C', text: 'Kuat arus I = 25,2 A dan tegangan jepit Vj = 11,34 V' },
      { key: 'D', text: 'Kuat arus I = 28 A dan tegangan jepit Vj = 11,34 V' },
      { key: 'E', text: 'Kuat arus I = 25,2 A dan tegangan jepit Vj = 1,26 V' },
    ],
    correctKey: 'C',
    explanation:
      'Kuat arus total: I = E / (R + r) = 12,6 / (0,45 + 0,05) = 12,6 / 0,50 = 25,2 A. Tegangan jepit aki: Vj = I x R = 25,2 x 0,45 = 11,34 V (atau E - I.r = 12,6 - 1,26 = 11,34 V).',
    misconceptions: {},
  },
  {
    orderIndex: 6,
    tpCode: 'TP 2',
    iktpCode: 'IKTP 2.4',
    cognitiveLevel: 'C4',
    questionType: 'mcq',
    prompt:
      'Sebuah kawat pemanas silinder berbahan nikrom memiliki panjang L = 2 m, luas penampang A = 0,5 mm^2 (0,5 x 10^-6 m^2), dan hambatan jenis ρ = 1,0 x 10^-6 Ω.m yang dihubungkan ke sumber tegangan konstan V = 24 V. Kawat tersebut kemudian dipotong menjadi dua bagian sama panjang dan kedua potongannya disambungkan secara paralel pada sumber tegangan 24 V yang sama. Hasil analisis besaran sebelum dipotong (R1, I1), sesudah dipotong paralel (R_total, I_total), serta perbandingan daya kalornya (P2 : P1) yang paling tepat ditunjukkan oleh baris ....',
    tableData: {
      caption: 'Perbandingan besaran listrik kawat sebelum dipotong dan sesudah dipotong paralel',
      headers: [
        'Pilihan',
        'Kondisi Awal (R1 ; I1)',
        'Dipotong Paralel (R_total ; I_total)',
        'Perbandingan Daya (P2 : P1) & Alasannya',
      ],
      rows: [
        [
          'A',
          'R1 = 2 Ω ; I1 = 12 A',
          'R_total = 1 Ω ; I_total = 24 A',
          'P2 : P1 = 2 : 1 (hambatan total = 1/2 R1 pada V tetap)',
        ],
        [
          'B',
          'R1 = 4 Ω ; I1 = 6 A',
          'R_total = 2 Ω ; I_total = 12 A',
          'P2 : P1 = 2 : 1 (hambatan total = 1/2 R1 pada V tetap)',
        ],
        [
          'C',
          'R1 = 4 Ω ; I1 = 6 A',
          'R_total = 1 Ω ; I_total = 24 A',
          'P2 : P1 = 4 : 1 (hambatan total = 1/4 R1 pada V tetap)',
        ],
        [
          'D',
          'R1 = 4 Ω ; I1 = 6 A',
          'R_total = 1 Ω ; I_total = 24 A',
          'P2 : P1 = 1 : 4 (daya turun karena hambatan mengecil)',
        ],
        [
          'E',
          'R1 = 4 Ω ; I1 = 6 A',
          'R_total = 4 Ω ; I_total = 6 A',
          'P2 : P1 = 1 : 1 (panjang total kawat tidak berubah)',
        ],
      ],
    },
    options: [
      { key: 'A', text: 'Baris A pada tabel' },
      { key: 'B', text: 'Baris B pada tabel' },
      { key: 'C', text: 'Baris C pada tabel' },
      { key: 'D', text: 'Baris D pada tabel' },
      { key: 'E', text: 'Baris E pada tabel' },
    ],
    correctKey: 'C',
    explanation:
      'Kondisi awal: R1 = ρ.L/A = (1,0 x 10^-6 x 2) / (0,5 x 10^-6) = 4 Ω, sehingga I1 = 24 / 4 = 6 A dan P1 = 24 x 6 = 144 W. Setelah dipotong dua sama panjang, tiap potongan memiliki hambatan 2 Ω. Ketika dirangkai paralel, R_total = 2 / 2 = 1 Ω (1/4 R1), I_total = 24 / 1 = 24 A, dan P2 = 24 x 24 = 576 W. Jadi P2 : P1 = 4 : 1.',
    misconceptions: {},
  },
  {
    orderIndex: 7,
    tpCode: 'TP 3',
    iktpCode: 'IKTP 3.1',
    cognitiveLevel: 'C3',
    questionType: 'mcq',
    prompt:
      'Dalam diskusi kelompok sebelum percobaan virtual Hukum Ohm, lima siswa menuliskan hasil diskusinya pada tabel berikut. Berdasarkan konsep pengukuran listrik yang benar, nomor baris yang menunjukkan kesesuaian antara besaran yang diukur, alat ukur, satuan, dan cara pemasangannya adalah ....',
    tableData: {
      caption: 'Tabel hasil diskusi kelompok mengenai alat ukur listrik',
      headers: [
        'No',
        'Besaran yang Diukur',
        'Alat Ukur',
        'Satuan',
        'Cara Pemasangan',
      ],
      rows: [
        ['1', 'Kuat arus', 'Amperemeter', 'ampere (A)', 'Seri'],
        ['2', 'Beda potensial', 'Voltmeter', 'volt (V)', 'Seri'],
        ['3', 'Hambatan', 'Ohmmeter', 'ohm (Ω)', 'Pada komponen tanpa sumber'],
        ['4', 'Kuat arus', 'Voltmeter', 'ampere (A)', 'Paralel'],
        ['5', 'Beda potensial', 'Voltmeter', 'volt (V)', 'Paralel'],
      ],
    },
    options: [
      { key: 'A', text: '1, 2, dan 3' },
      { key: 'B', text: '1, 3, dan 5' },
      { key: 'C', text: '2, 4, dan 5' },
      { key: 'D', text: '1, 4, dan 5' },
      { key: 'E', text: '3, 4, dan 5' },
    ],
    correctKey: 'B',
    explanation:
      'Amperemeter mengukur kuat arus (ampere) dipasang seri (baris 1 benar). Ohmmeter mengukur hambatan (ohm) dipasang pada komponen saat tidak terhubung sumber tegangan (baris 3 benar). Voltmeter mengukur beda potensial (volt) dipasang paralel (baris 5 benar).',
    misconceptions: {},
  },
  {
    orderIndex: 8,
    tpCode: 'TP 3',
    iktpCode: 'IKTP 3.2',
    cognitiveLevel: 'C3',
    questionType: 'mcq',
    prompt:
      'Dalam percobaan virtual, Tomi merangkai baterai, sakelar, dan dua resistor (R1 dan R2) secara seri. Ia memasang tiga alat ukur seperti pada gambar untuk mengukur kuat arus rangkaian dan beda potensial pada R2. Posisi terminal (+) dan (-) ditunjukkan pada gambar. Analisis yang tepat mengenai pemasangan alat ukur tersebut adalah ....',
    images: [
      {
        src: '/diagrams/sumatif_iktp_3_2.png',
        width: 353,
        height: 236,
        alt: 'Skema rangkaian seri baterai, sakelar S, R1, dan R2. Amperemeter A1 dipasang seri di jalur bawah, Voltmeter V dipasang paralel pada R2, sedangkan Amperemeter A2 dipasang paralel melintasi R1.',
        caption: 'Rangkaian pemasangan alat ukur A1, A2, dan V oleh Tomi',
      },
    ],
    options: [
      {
        key: 'A',
        text: 'A1 dan V benar, sedangkan A2 salah karena dipasang paralel dengan R1 sehingga menyebabkan hubungan singkat',
      },
      {
        key: 'B',
        text: 'A1 dan A2 benar karena berada pada rangkaian tertutup, sedangkan V salah karena seharusnya dipasang seri',
      },
      {
        key: 'C',
        text: 'A2 dan V benar, sedangkan A1 salah karena amperemeter tidak boleh dipasang pada jalur utama',
      },
      {
        key: 'D',
        text: 'hanya V yang benar, sedangkan A1 dan A2 salah karena amperemeter harus dipasang paralel',
      },
      {
        key: 'E',
        text: 'ketiga alat ukur benar karena terminal (+) menghadap kutub positif baterai',
      },
    ],
    correctKey: 'A',
    explanation:
      'A1 terpasang seri pada jalur utama dan V terpasang paralel pada R2 dengan polaritas tepat. Sebaliknya, amperemeter A2 memiliki hambatan dalam sangat kecil sehingga pemasangannya secara paralel pada R1 menimbulkan hubungan singkat (arus memintas R1).',
    misconceptions: {},
  },
  {
    orderIndex: 9,
    tpCode: 'TP 3',
    iktpCode: 'IKTP 3.3',
    cognitiveLevel: 'C3',
    questionType: 'mcq',
    prompt:
      'Pada percobaan virtual, Dika memvariasikan tegangan sumber pada sebuah resistor. Dua data pertama sudah ia catat pada tabel. Untuk data ketiga, penunjukan alat ukur terlihat seperti gambar berikut. Berdasarkan data hasil pengukuran ketiga, nilai tegangan, kuat arus, dan hambatan serta kesimpulan mengenai sifat resistor yang tepat adalah ....',
    tableData: {
      caption: 'Catatan data pengukuran variasi tegangan oleh Dika',
      headers: ['Data', 'Tegangan V (volt)', 'Kuat Arus I (mA)', 'R = V/I (Ω)'],
      rows: [
        ['1', '2,0', '80', '25'],
        ['2', '4,0', '160', '25'],
        ['3', '?', '?', '?'],
      ],
    },
    images: [
      {
        src: '/diagrams/sumatif_iktp_3_3.png',
        width: 390,
        height: 125,
        alt: 'Voltmeter dengan batas ukur 10 V skala 0-50 menunjuk angka 30, dan Amperemeter dengan batas ukur 500 mA skala 0-50 menunjuk angka 24.',
        caption: 'Penunjukan Voltmeter (batas ukur 10 V) dan Amperemeter (batas ukur 500 mA) pada Data ke-3',
      },
    ],
    options: [
      {
        key: 'A',
        text: 'V = 3,0 V; I = 240 mA; R = 12,5 Ω; hambatan berubah sehingga resistor tidak bersifat ohmik',
      },
      {
        key: 'B',
        text: 'V = 6,0 V; I = 24 mA; R = 250 Ω; hambatan membesar sehingga resistor tidak bersifat ohmik',
      },
      {
        key: 'C',
        text: 'V = 6,0 V; I = 240 mA; R = 25 Ω; hambatan sama dengan data 1 dan 2 sehingga resistor bersifat ohmik',
      },
      {
        key: 'D',
        text: 'V = 6,0 V; I = 240 mA; R = 25 Ω; hambatan berbeda dengan data 1 dan 2 sehingga resistor tidak bersifat ohmik',
      },
      {
        key: 'E',
        text: 'V = 6,0 V; I = 240 mA; R = 0,04 Ω (dari I/V); hambatan berbeda dengan data 1 dan 2 sehingga resistor tidak bersifat ohmik',
      },
    ],
    correctKey: 'C',
    explanation:
      'Voltmeter: V = (30 / 50) x 10 V = 6,0 V. Amperemeter: I = (24 / 50) x 500 mA = 240 mA = 0,24 A. Hambatan R = 6,0 V / 0,24 A = 25 Ω, tetap sama dengan data 1 dan 2 sehingga resistor bersifat ohmik.',
    misconceptions: {},
  },
  {
    orderIndex: 10,
    tpCode: 'TP 3',
    iktpCode: 'IKTP 3.4',
    cognitiveLevel: 'C4',
    questionType: 'mcq',
    prompt:
      'Sebuah resistor berlabel 100 Ω ± 5% diuji melalui percobaan virtual dengan variasi tegangan sumber. Hasil pengukuran hubungan tegangan terhadap kuat arus disajikan pada tabel berikut. Berdasarkan data tersebut, pernyataan yang paling tepat mengenai karakteristik resistor dan kesesuaiannya dengan Hukum Ohm adalah ....',
    tableData: {
      caption: 'Data pengukuran resistor berlabel 100 Ω ± 5%',
      headers: ['Besaran', 'Data 1', 'Data 2', 'Data 3', 'Data 4'],
      rows: [
        ['Tegangan V (volt)', '1,5', '3,0', '4,5', '6,0'],
        ['Kuat arus I (mA)', '25', '40', '55', '70'],
      ],
    },
    options: [
      {
        key: 'A',
        text: 'hambatan resistor tidak konstan (60 sampai 85,7 Ω) sehingga tidak memenuhi Hukum Ohm',
      },
      {
        key: 'B',
        text: 'garis grafik tidak melalui titik asal karena resistor tidak bersifat ohmik, sehingga hambatannya tidak dapat ditentukan',
      },
      {
        key: 'C',
        text: 'hambatan rata-rata dari perbandingan V/I (sekitar 75,6 Ω) lebih akurat daripada gradien karena menggunakan seluruh data',
      },
      {
        key: 'D',
        text: 'gradien grafik sekitar 0,01 Ω sehingga hambatan resistor tidak sesuai dengan nilai pada label',
      },
      {
        key: 'E',
        text: 'gradien grafik sekitar 0,1 V/mA = 100 Ω, sesuai dengan nilai label. Garis yang tidak melalui titik asal menunjukkan adanya kesalahan sistematis pada amperemeter (titik nol bergeser sekitar 10 mA), sehingga hambatan ditentukan dari gradien grafik, bukan dari perbandingan V/I setiap data',
      },
    ],
    correctKey: 'E',
    explanation:
      'Setiap kenaikan ΔV = 1,5 V selalu diikuti kenaikan ΔI = 15 mA = 0,015 A secara konstan. Maka gradien R = ΔV / ΔI = 1,5 / 0,015 = 100 Ω (sesuai label). Saat diekstrapolasi ke V = 0 V, arus menunjuk 10 mA yang menandakan kesalahan titik nol (zero error) amperemeter sebesar +10 mA.',
    misconceptions: {},
  },
  {
    orderIndex: 11,
    tpCode: 'TP 4',
    iktpCode: 'IKTP 4.1',
    cognitiveLevel: 'C4',
    questionType: 'mcq',
    prompt:
      'Gambar berikut menunjukkan sebuah rangkaian listrik, dengan arus sebesar 6 A mengalir menuju titik percabangan P. Arus tersebut terbagi menjadi tiga cabang, masing-masing sebesar 1,5 A, 2 A, dan 2,5 A. Berdasarkan Hukum I Kirchhoff, pernyataan yang tepat mengenai hubungan kuat arus pada titik percabangan tersebut adalah ....',
    images: [
      {
        src: '/diagrams/sumatif_iktp_4_1.png',
        width: 1535,
        height: 1024,
        alt: 'Titik percabangan P menerima arus masuk 6 A dan terbagi menjadi tiga cabang arus keluar sebesar 1,5 A, 2 A, dan 2,5 A.',
        caption: 'Pembagian arus listrik pada titik percabangan P',
      },
    ],
    options: [
      {
        key: 'A',
        text: 'arus yang masuk lebih besar daripada jumlah arus yang keluar karena terbagi ke beberapa cabang',
      },
      {
        key: 'B',
        text: 'arus yang masuk lebih kecil daripada jumlah arus yang keluar karena setiap cabang memiliki hambatan berbeda',
      },
      {
        key: 'C',
        text: 'jumlah arus yang masuk sama dengan jumlah arus yang keluar karena muatan listrik kekal pada titik percabangan',
      },
      {
        key: 'D',
        text: 'arus pada setiap cabang harus sama besar karena berasal dari satu sumber tegangan',
      },
      {
        key: 'E',
        text: 'jumlah arus yang keluar selalu lebih besar daripada arus yang masuk karena terjadi percabangan',
      },
    ],
    correctKey: 'C',
    explanation:
      'Berdasarkan Hukum I Kirchhoff (kekekalan muatan listrik), tidak ada muatan yang menumpuk atau hilang di titik percabangan: ΣI_masuk = ΣI_keluar (6 A = 1,5 A + 2 A + 2,5 A = 6 A).',
    misconceptions: {},
  },
  {
    orderIndex: 12,
    tpCode: 'TP 4',
    iktpCode: 'IKTP 4.2',
    cognitiveLevel: 'C3',
    questionType: 'mcq',
    prompt:
      'Seorang teknisi sedang memeriksa sebuah rangkaian listrik bercabang yang digunakan untuk menyuplai beberapa perangkat elektronik. Pada gambar berikut, arus sebesar 7 A dan 1,5 A mengalir masuk menuju titik percabangan Q, sedangkan arus keluar terbagi melalui tiga cabang, masing-masing sebesar I, 2,5 A, dan 4 A. Berdasarkan Hukum I Kirchhoff, berapakah besar arus I yang mengalir pada cabang tersebut?',
    images: [
      {
        src: '/diagrams/sumatif_iktp_4_2.png',
        width: 1774,
        height: 887,
        alt: 'Titik percabangan Q dengan dua arus masuk 7 A dan 1,5 A serta tiga arus keluar I, 2,5 A, dan 4 A.',
        caption: 'Titik percabangan Q pada pemeriksaan rangkaian',
      },
    ],
    options: [
      { key: 'A', text: '1 A' },
      { key: 'B', text: '1,5 A' },
      { key: 'C', text: '2 A' },
      { key: 'D', text: '2,5 A' },
      { key: 'E', text: '3 A' },
    ],
    correctKey: 'C',
    explanation:
      'ΣI_masuk = ΣI_keluar -> 7 A + 1,5 A = I + 2,5 A + 4 A -> 8,5 A = I + 6,5 A -> I = 2 A.',
    misconceptions: {},
  },
  {
    orderIndex: 13,
    tpCode: 'TP 4',
    iktpCode: 'IKTP 4.3',
    cognitiveLevel: 'C3',
    questionType: 'mcq',
    prompt:
      'Seorang teknisi memeriksa rangkaian listrik satu loop tertutup yang menggunakan dua baterai dengan polaritas saling berlawanan, masing-masing ε1 = 15 V dan ε2 = 5 V, serta dua resistor R1 = 3 Ω dan R2 = 2 Ω. Arah loop ditetapkan searah dengan arus yang dihasilkan oleh baterai ε1. Berdasarkan Hukum II Kirchhoff, pasangan nilai kuat arus rangkaian dan beda potensial pada R1 serta R2 yang tepat adalah ....',
    images: [
      {
        src: '/diagrams/sumatif_iktp_4_3.png',
        width: 1367,
        height: 768,
        alt: 'Rangkaian satu loop tertutup dengan sumber tegangan ε1 = 15 V, ε2 = 5 V saling berlawanan, resistor R1 = 3 Ω dan R2 = 2 Ω.',
        caption: 'Skema rangkaian satu loop dengan dua sumber GGL berlawanan',
      },
    ],
    options: [
      {
        key: 'A',
        text: 'I = 4 A, V1 = 12 V, dan V2 = 8 V, sehingga jumlah perubahan potensial dalam loop sama dengan nol',
      },
      {
        key: 'B',
        text: 'I = 2 A, V1 = 6 V, dan V2 = 4 V, sehingga jumlah perubahan potensial dalam loop sama dengan nol',
      },
      {
        key: 'C',
        text: 'I = 2 A, V1 = 4 V, dan V2 = 6 V, sehingga jumlah perubahan potensial dalam loop sama dengan nol',
      },
      {
        key: 'D',
        text: 'I = 4 A, V1 = 6 V, dan V2 = 4 V, sehingga jumlah perubahan potensial dalam loop sama dengan nol',
      },
      {
        key: 'E',
        text: 'I = 2 A, V1 = 6 V, dan V2 = 4 V, tetapi jumlah perubahan potensial dalam loop adalah 10 V',
      },
    ],
    correctKey: 'B',
    explanation:
      'Berdasarkan Hukum II Kirchhoff (ΣE + ΣI.R = 0): -15 + 5 + I(3 + 2) = 0 -> 5I = 10 -> I = 2 A. Beda potensial pada R1 adalah V1 = 2 x 3 = 6 V dan pada R2 adalah V2 = 2 x 2 = 4 V, sehingga total perubahan potensial dalam satu loop tertutup sama dengan nol.',
    misconceptions: {},
  },
  {
    orderIndex: 14,
    tpCode: 'TP 4',
    iktpCode: 'IKTP 4.4',
    cognitiveLevel: 'C4',
    questionType: 'mcq',
    prompt:
      'Perhatikan rangkaian dua loop berikut. Rangkaian terdiri atas dua sumber tegangan ε1 = 12 V dan ε2 = 6 V serta tiga resistor, yaitu R1 = 2 Ω, R2 = 4 Ω, dan R3 = 6 Ω. Resistor R3 merupakan cabang bersama yang menghubungkan kedua loop. Kedua sumber tegangan memiliki kutub positif yang terhubung melalui R1 dan R2 menuju titik percabangan A, sedangkan R3 menghubungkan titik A dengan titik acuan bersama. Dengan mengasumsikan arus I1 dan I2 mengalir menuju titik A, sedangkan I3 mengalir meninggalkan titik A melalui R3, hasil arus berdasarkan Hukum I dan II Kirchhoff yang tepat adalah ....',
    images: [
      {
        src: '/diagrams/sumatif_iktp_4_4.png',
        width: 315,
        height: 177,
        alt: 'Rangkaian dua loop dengan titik percabangan A di atas dan cabang tengah R3 menghubungkan titik A ke titik B.',
        caption: 'Rangkaian listrik dua loop dengan cabang bersama R3',
      },
    ],
    options: [
      {
        key: 'A',
        text: 'I1 = 2 A, I2 = 0,5 A, I3 = 2,5 A, dan beda potensial pada R3 sebesar 15 V',
      },
      {
        key: 'B',
        text: 'I1 = 1,91 A, I2 = 0,55 A, I3 = 1,36 A, dan beda potensial pada R3 sebesar 8,18 V',
      },
      {
        key: 'C',
        text: 'I1 = 1,91 A, I2 = -0,55 A, I3 = 1,36 A, dan beda potensial pada R3 sebesar 8,18 V',
      },
      {
        key: 'D',
        text: 'I1 = 1,36 A, I2 = -0,55 A, I3 = 1,91 A, dan beda potensial pada R3 sebesar 11,46 V',
      },
      {
        key: 'E',
        text: 'I1 = 1,91 A, I2 = -0,55 A, I3 = 1,36 A, dan beda potensial pada R3 sebesar 6 V',
      },
    ],
    correctKey: 'C',
    explanation:
      'Dengan analisis potensial titik A (I1 + I2 = I3): (12 - VA)/2 + (6 - VA)/4 = VA/6. Kalikan 12: 6(12 - VA) + 3(6 - VA) = 2VA -> 72 - 6VA + 18 - 3VA = 2VA -> 11VA = 90 -> VA = 8,18 V (beda potensial pada R3). Maka I1 = (12 - 8,18)/2 = 1,91 A; I2 = (6 - 8,18)/4 = -0,55 A (arah arus sebenarnya meninggalkan A menuju ε2); dan I3 = 8,18 / 6 = 1,36 A.',
    misconceptions: {},
  },
  {
    orderIndex: 15,
    tpCode: 'TP 5',
    iktpCode: 'IKTP 5.1',
    cognitiveLevel: 'C4',
    questionType: 'mcq',
    prompt:
      'Dalam praktikum, siswa menggunakan baterai 6 V dan dua resistor, yaitu R1 = 10 Ω dan R2 = 20 Ω. Kedua resistor tersebut disusun dalam dua konfigurasi berbeda, yaitu Rangkaian X (seri) dan Rangkaian Y (paralel), seperti pada gambar. Berdasarkan perbandingan kedua rangkaian tersebut, pernyataan yang paling tepat adalah ....',
    images: [
      {
        src: '/diagrams/sumatif_iktp_5_1_x.png',
        width: 255,
        height: 122,
        alt: 'Rangkaian X: baterai 6 V dihubungkan seri dengan R1 = 10 Ω dan R2 = 20 Ω.',
        caption: 'Rangkaian X (seri)',
      },
      {
        src: '/diagrams/sumatif_iktp_5_1_y.png',
        width: 285,
        height: 99,
        alt: 'Rangkaian Y: baterai 6 V dihubungkan paralel dengan R1 = 10 Ω dan R2 = 20 Ω.',
        caption: 'Rangkaian Y (paralel)',
      },
    ],
    options: [
      {
        key: 'A',
        text: 'arus yang melalui R1 pada kedua rangkaian sama, yaitu 0,2 A, karena menggunakan resistor dengan nilai yang sama',
      },
      {
        key: 'B',
        text: 'tegangan pada R2 di kedua rangkaian sama, yaitu 6 V, karena menggunakan resistor yang sama',
      },
      {
        key: 'C',
        text: 'hambatan pengganti Rangkaian Y (sekitar 6,67 Ω) lebih kecil daripada Rangkaian X (30 Ω), sehingga arus total Y (0,9 A) lebih besar daripada X (0,2 A). Arus melalui R1 pada Y juga tiga kali lebih besar daripada X',
      },
      {
        key: 'D',
        text: 'hambatan pengganti Rangkaian Y lebih besar daripada X karena arus terbagi, sehingga arus total Y lebih kecil daripada X',
      },
      {
        key: 'E',
        text: 'arus yang melalui R2 pada Rangkaian Y (0,6 A) lebih besar daripada arus melalui R1 (0,3 A) karena hambatan R2 lebih besar',
      },
    ],
    correctKey: 'C',
    explanation:
      'Rangkaian X (seri): R_X = 10 + 20 = 30 Ω, arus total I_X = 6 / 30 = 0,2 A (melalui R1 juga 0,2 A). Rangkaian Y (paralel): R_Y = (10 x 20)/(10 + 20) = 6,67 Ω, arus pada R1 = 6/10 = 0,6 A (3 kali lipat 0,2 A), arus pada R2 = 6/20 = 0,3 A, sehingga arus total I_Y = 0,9 A.',
    misconceptions: {},
  },
  {
    orderIndex: 16,
    tpCode: 'TP 5',
    iktpCode: 'IKTP 5.2',
    cognitiveLevel: 'C4',
    questionType: 'mcq',
    prompt:
      'Rangkaian lampu hias memakai sumber 12 V. Lampu L1 (4 Ω) dipasang seri dengan gabungan paralel L2 (6 Ω) dan L3 (12 Ω). Seorang siswa menghitung hambatan total dengan menjumlahkan seluruh hambatan: 4 + 6 + 12 = 22 Ω, lalu memperoleh arus total I = 12 / 22 ≈ 0,55 A. Analisis yang paling tepat terhadap penyelesaian siswa tersebut adalah ....',
    images: [
      {
        src: '/diagrams/sumatif_iktp_5_2.png',
        width: 330,
        height: 118,
        alt: 'Rangkaian campuran sumber 12 V dengan L1 = 4 Ω seri terhadap percabangan paralel L2 = 6 Ω dan L3 = 12 Ω.',
        caption: 'Skema rangkaian campuran lampu hias 12 V',
      },
    ],
    options: [
      {
        key: 'A',
        text: 'penyelesaian siswa benar karena lampu L1, L2, dan L3 dialiri arus listrik yang sama, yaitu 0,55 A',
      },
      {
        key: 'B',
        text: 'penyelesaian siswa salah. Hambatan total rangkaian adalah 8 Ω dan kuat arus total sebesar 1,5 A. Dengan demikian, arus yang melalui L3 juga sebesar 1,5 A karena seluruh arus total melewati lampu tersebut',
      },
      {
        key: 'C',
        text: 'penyelesaian siswa salah. Hambatan pengganti L2 dan L3 diperoleh dari nilai rata-ratanya, yaitu 9 Ω. Oleh karena itu, hambatan total rangkaian adalah 13 Ω dan kuat arus total sekitar 0,92 A',
      },
      {
        key: 'D',
        text: 'penyelesaian siswa salah. Hambatan pengganti L2 dan L3 adalah 4 Ω, sehingga hambatan total rangkaian sebesar 8 Ω dan kuat arus total sebesar 1,5 A. Tegangan pada rangkaian paralel adalah 6 V, sehingga arus yang melalui L3 sebesar 0,5 A',
      },
      {
        key: 'E',
        text: 'penyelesaian siswa salah. Hambatan total rangkaian adalah 8 Ω dan kuat arus total sebesar 1,5 A. Namun, arus pada L2 dan L3 masing-masing sebesar 0,75 A karena arus terbagi sama besar pada kedua cabang paralel',
      },
    ],
    correctKey: 'D',
    explanation:
      'Hambatan paralel L2 dan L3: Rp = (6 x 12)/(6 + 12) = 72/18 = 4 Ω. Hambatan total: R_tot = 4 + 4 = 8 Ω. Arus total: I = 12 / 8 = 1,5 A. Tegangan pada cabang paralel: Vp = I x Rp = 1,5 x 4 = 6 V. Maka arus pada L3 adalah I3 = Vp / L3 = 6 / 12 = 0,5 A.',
    misconceptions: {},
  },
  {
    orderIndex: 17,
    tpCode: 'TP 5',
    iktpCode: 'IKTP 5.3',
    cognitiveLevel: 'C4',
    questionType: 'mcq',
    prompt:
      'Rangkaian listrik pada gambar menggunakan sumber tegangan 6 V. Lampu L1 (3 Ω) dipasang secara seri dengan gabungan paralel lampu L2 (6 Ω) dan L3 (6 Ω). Sebelum penambahan lampu L4, kuat arus total rangkaian adalah 1 A, sedangkan tegangan pada L1 dan gabungan paralel masing-masing sebesar 3 V. Selanjutnya, lampu L4 (6 Ω) dipasang secara paralel dengan L2 dan L3 pada tegangan sumber tetap 6 V. Dibandingkan dengan kondisi sebelum L4 dipasang, pernyataan yang paling tepat mengenai kondisi rangkaian setelah penambahan L4 adalah ....',
    images: [
      {
        src: '/diagrams/sumatif_iktp_5_3.png',
        width: 330,
        height: 119,
        alt: 'Rangkaian awal 6 V dengan L1 = 3 Ω seri terhadap cabang paralel L2 = 6 Ω dan L3 = 6 Ω sebelum ditambah L4 paralel.',
        caption: 'Kondisi awal rangkaian sebelum penambahan cabang paralel L4 (6 Ω)',
      },
    ],
    options: [
      {
        key: 'A',
        text: 'arus total turun menjadi 0,67 A, L1 menjadi lebih redup, dan L2 menjadi lebih terang karena tegangan pada gabungan paralel meningkat',
      },
      {
        key: 'B',
        text: 'arus total naik menjadi 1,2 A, L1 menjadi lebih terang karena tegangannya meningkat, dan L2 menjadi lebih redup karena tegangan pada gabungan paralel menurun serta arus terbagi ke tiga cabang',
      },
      {
        key: 'C',
        text: 'arus total naik menjadi 1,2 A, sehingga L1 dan L2 sama-sama menjadi lebih terang karena sumber tegangan menyuplai arus yang lebih besar',
      },
      {
        key: 'D',
        text: 'arus total tetap 1 A karena tegangan sumber tidak berubah. L2 menjadi lebih redup karena arus terbagi ke beberapa cabang, sedangkan L1 tetap memiliki tingkat kecerahan yang sama',
      },
      {
        key: 'E',
        text: 'arus total naik menjadi 1,2 A, tetapi L1 menjadi lebih redup karena tegangan sumber terbagi ke lebih banyak lampu, sehingga L2 juga menjadi lebih redup',
      },
    ],
    correctKey: 'B',
    explanation:
      'Setelah L4 (6 Ω) dipasang paralel dengan L2 dan L3, hambatan paralel turun dari 3 Ω menjadi Rp = 6/3 = 2 Ω. Hambatan total menjadi 3 + 2 = 5 Ω, sehingga arus total naik menjadi I = 6/5 = 1,2 A. Tegangan pada L1 naik menjadi 1,2 x 3 = 3,6 V (L1 makin terang), sedangkan tegangan paralel turun menjadi 6 - 3,6 = 2,4 V dan arus tiap cabang turun dari 0,5 A menjadi 0,4 A (L2 makin redup).',
    misconceptions: {},
  },
  {
    orderIndex: 18,
    tpCode: 'TP 5',
    iktpCode: 'IKTP 5.4',
    cognitiveLevel: 'C4',
    questionType: 'mcq',
    prompt:
      'Tiga lampu identik akan dipasang pada meja belajar bersama. Setiap lampu memiliki hambatan 12 Ω dan bekerja normal pada tegangan 12 V dengan daya 12 W. Sumber tegangan yang digunakan sebesar 12 V dengan pengaman yang membatasi arus maksimum 2 A. Tiga alternatif susunan rangkaian ditunjukkan pada gambar. Kebutuhan pengguna meliputi: (1) setiap lampu menyala normal dengan tingkat kecerahan yang sama; (2) apabila salah satu lampu putus, lampu lainnya tetap menyala; dan (3) arus total dari sumber tidak melebihi 2 A. Rekomendasi yang paling tepat untuk memenuhi ketiga kebutuhan tersebut adalah ....',
    images: [
      {
        src: '/diagrams/sumatif_iktp_5_4_p.png',
        width: 225,
        height: 89,
        alt: 'Susunan P: tiga lampu 12 Ω dirangkai seri pada sumber 12 V.',
        caption: 'Susunan P (seri)',
      },
      {
        src: '/diagrams/sumatif_iktp_5_4_q.png',
        width: 248,
        height: 68,
        alt: 'Susunan Q: tiga lampu 12 Ω dirangkai paralel pada sumber 12 V.',
        caption: 'Susunan Q (paralel)',
      },
      {
        src: '/diagrams/sumatif_iktp_5_4_r.png',
        width: 225,
        height: 80,
        alt: 'Susunan R: satu lampu L1 = 12 Ω dipasang seri terhadap cabang paralel L2 = 12 Ω dan L3 = 12 Ω pada sumber 12 V.',
        caption: 'Susunan R (campuran)',
      },
    ],
    options: [
      {
        key: 'A',
        text: 'susunan P (seri), karena arus total hanya 0,33 A sehingga tidak melebihi batas pengaman dan ketiga lampu menyala sama terang',
      },
      {
        key: 'B',
        text: 'susunan R (campuran), karena arus total sebesar 0,67 A masih berada di bawah batas pengaman dan lampu L1 yang paling terang dapat menghasilkan pencahayaan yang cukup',
      },
      {
        key: 'C',
        text: 'susunan Q (paralel) tanpa perubahan, karena setiap lampu dapat menyala normal secara mandiri, sedangkan arus total sebesar 3 A masih dapat ditoleransi oleh pengaman',
      },
      {
        key: 'D',
        text: 'susunan Q (paralel) dengan hanya menggunakan dua lampu, karena arus total sebesar 2 A sesuai dengan batas maksimum pengaman sehingga seluruh kebutuhan terpenuhi',
      },
      {
        key: 'E',
        text: 'susunan Q (paralel), tetapi ketiga lampu diganti dengan lampu berhambatan 24 Ω (12 V; 6 W) sehingga arus total menjadi 1,5 A, atau menggunakan sumber dan pengaman dengan kapasitas arus minimal 3 A',
      },
    ],
    correctKey: 'E',
    explanation:
      'Agar ketiga lampu mendapat tegangan penuh 12 V secara sama terang dan tetap menyala mandiri bila satu lampu putus, konfigurasi harus paralel (Susunan Q). Namun tiga lampu 12 Ω paralel menarik arus 3 x 1 A = 3 A (melebihi pengaman 2 A). Solusi teknis yang memenuhi ketiga syarat untuk tiga meja belajar adalah mengganti ketiga lampu dengan spesifikasi 12 V; 6 W (R = 24 Ω, arus total 3 x 0,5 A = 1,5 A <= 2 A) atau meningkatkan kapasitas sumber dan pengaman minimal 3 A.',
    misconceptions: {},
  },
  {
    orderIndex: 19,
    tpCode: 'TP 6',
    iktpCode: 'IKTP 6.1',
    cognitiveLevel: 'C4',
    questionType: 'mcq',
    prompt:
      'Dua pemanas dipasang terpisah pada sumber 220 V. Pemanas 1 berhambatan 55 Ω dan pemanas 2 berhambatan 110 Ω. Seorang murid menyimpulkan, "Pemanas 2 pasti berdaya lebih besar karena hambatannya lebih besar (P = I^2.R)." Evaluasi manakah yang paling tepat terhadap kesimpulan itu?',
    options: [
      {
        key: 'A',
        text: 'Benar, karena daya selalu sebanding dengan hambatan pada semua kondisi.',
      },
      {
        key: 'B',
        text: 'Benar, karena arus yang mengalir pada kedua pemanas sama besar.',
      },
      {
        key: 'C',
        text: 'Salah, karena daya tidak bergantung pada hambatan.',
      },
      {
        key: 'D',
        text: 'Salah, karena pada tegangan sama arus ikut berubah; dengan P = V^2/R pemanas 1 berdaya 880 W dan pemanas 2 berdaya 440 W.',
      },
      {
        key: 'E',
        text: 'Salah, karena pemanas 2 berdaya 880 W dan pemanas 1 berdaya 440 W.',
      },
    ],
    correctKey: 'D',
    explanation:
      'Karena kedua pemanas dihubungkan terpisah pada tegangan sumber yang sama (V = 220 V konstan), kuat arus pada masing-masing pemanas berbeda. Menggunakan P = V^2 / R: P1 = 220^2 / 55 = 48.400 / 55 = 880 W, sedangkan P2 = 220^2 / 110 = 440 W.',
    misconceptions: {},
  },
  {
    orderIndex: 20,
    tpCode: 'TP 6',
    iktpCode: 'IKTP 6.2',
    cognitiveLevel: 'C3',
    questionType: 'mcq',
    prompt:
      'Di sebuah rumah tangga, sebuah mesin cuci berdaya 350 W digunakan selama 2 jam setiap dua hari sekali, sedangkan sebuah setrika listrik berdaya 400 W digunakan selama 1,5 jam setiap satu minggu sekali. Jika dalam satu bulan dihitung selama 30 hari (dan terdiri atas 4 minggu), total energi listrik yang digunakan oleh kedua peralatan tersebut selama satu bulan adalah ....',
    options: [
      { key: 'A', text: '12,9 kWh' },
      { key: 'B', text: '23,4 kWh' },
      { key: 'C', text: '11,1 kWh' },
      { key: 'D', text: '1,29 kWh' },
      { key: 'E', text: '12.900 kWh' },
    ],
    correctKey: 'A',
    explanation:
      'Energi mesin cuci (15 kali pemakaian dalam 30 hari): 350 W x 2 jam x 15 = 10.500 Wh = 10,5 kWh. Energi setrika (4 kali pemakaian dalam 4 minggu): 400 W x 1,5 jam x 4 = 2.400 Wh = 2,4 kWh. Total energi = 10,5 + 2,4 = 12,9 kWh.',
    misconceptions: {},
  },
  {
    orderIndex: 21,
    tpCode: 'TP 6',
    iktpCode: 'IKTP 6.3',
    cognitiveLevel: 'C3',
    questionType: 'mcq',
    prompt:
      'Sebuah teko listrik berdaya P = 500 W digunakan untuk memanaskan m = 0,5 kg air murni dengan suhu awal T1 = 20°C hingga mendidih pada suhu T2 = 100°C. Proses pemanasan tersebut membutuhkan waktu selama t = 6 menit (360 sekon). Diketahui kalor jenis air c = 4.200 J/(kg°C). Berdasarkan data eksperimen di atas, analisis yang tepat mengenai nilai efisiensi penggunaan energi listrik (η) pada teko tersebut serta besarnya energi yang terbuang ke lingkungan adalah ....',
    options: [
      {
        key: 'A',
        text: 'Efisiensi teko sebesar 93,3% dengan energi terbuang ke lingkungan sebesar 12.000 J.',
      },
      {
        key: 'B',
        text: 'Efisiensi teko sebesar 85,0% dengan energi terbuang ke lingkungan sebesar 27.000 J.',
      },
      {
        key: 'C',
        text: 'Efisiensi teko sebesar 93,3% dengan energi terbuang ke lingkungan sebesar 168.000 J.',
      },
      {
        key: 'D',
        text: 'Efisiensi teko sebesar 56,0% dengan energi terbuang ke lingkungan sebesar 79.200 J.',
      },
      {
        key: 'E',
        text: 'Efisiensi teko sebesar 80,0% dengan energi terbuang ke lingkungan sebesar 36.000 J.',
      },
    ],
    correctKey: 'A',
    explanation:
      'Energi masukan listrik (E_in) = P x t = 500 W x 360 s = 180.000 J. Energi kalor bermanfaat (Q) = m.c.ΔT = 0,5 x 4.200 x (100 - 20) = 168.000 J. Efisiensi η = (168.000 / 180.000) x 100% = 93,3%. Energi terbuang = 180.000 - 168.000 = 12.000 J.',
    misconceptions: {},
  },
  {
    orderIndex: 22,
    tpCode: 'TP 6',
    iktpCode: 'IKTP 6.4',
    cognitiveLevel: 'C3',
    questionType: 'mcq',
    prompt:
      'Sebuah keluarga mengganti lampu pijar lama berdaya 60 W di ruang tamu dengan lampu LED hemat energi berdaya 9 W yang memiliki kuat pencahayaan (lumen) setara. Lampu dinyalakan rata-rata 10 jam per hari selama 30 hari dengan tarif PLN Rp1.500,00/kWh. Analisis dampak penghematan konsumsi energi listrik per bulan dan efisiensi biaya tagihannya adalah ....',
    options: [
      {
        key: 'A',
        text: 'menghemat konsumsi energi sebesar 15,3 kWh per bulan dan menghemat biaya tagihan sebesar Rp22.950,00',
      },
      {
        key: 'B',
        text: 'menghemat konsumsi energi sebesar 18,0 kWh per bulan dan menghemat biaya tagihan sebesar Rp27.000,00',
      },
      {
        key: 'C',
        text: 'menghemat konsumsi energi sebesar 2,7 kWh per bulan dan menghemat biaya tagihan sebesar Rp4.050,00',
      },
      {
        key: 'D',
        text: 'menghemat daya sebesar 51 W per bulan tanpa mempengaruhi besarnya tagihan kWh PLN',
      },
      {
        key: 'E',
        text: 'menghemat konsumsi energi sebesar 153 kWh per bulan dan menghemat biaya tagihan sebesar Rp229.500,00',
      },
    ],
    correctKey: 'A',
    explanation:
      'Energi lampu pijar: 60 W x 10 jam x 30 hari = 18.000 Wh = 18 kWh. Energi lampu LED: 9 W x 10 jam x 30 hari = 2.700 Wh = 2,7 kWh. Selisih penghematan energi = 18 - 2,7 = 15,3 kWh. Penghematan biaya = 15,3 kWh x Rp1.500 = Rp22.950,00.',
    misconceptions: {},
  },
  {
    orderIndex: 23,
    tpCode: 'TP 7',
    iktpCode: 'IKTP 7.1',
    cognitiveLevel: 'C5',
    questionType: 'mcq',
    prompt:
      'Sebuah rumah tangga menggunakan 1 unit AC (350 W) selama 8 jam/hari, 1 unit Kulkas (100 W) yang menyala 24 jam/hari terus-menerus, dan 4 unit Lampu LED (masing-masing 10 W) selama 10 jam/hari. Tarif energi listrik yang ditetapkan PLN adalah Rp1.500,00/kWh. Berdasarkan data spesifikasi dan durasi pemakaian tersebut, analisis yang tepat mengenai konsumsi energi bulanan (30 hari) dan perangkat yang menyerap porsi energi listrik paling besar adalah ....',
    options: [
      {
        key: 'A',
        text: 'total konsumsi energi sebesar 168 kWh/bulan dengan konsumsi energi AC dan Kulkas yang bernilai sama besar (84 kWh/bulan)',
      },
      {
        key: 'B',
        text: 'total konsumsi energi sebesar 168 kWh/bulan dengan AC sebagai penyerap energi listrik terbesar (84 kWh/bulan)',
      },
      {
        key: 'C',
        text: 'total konsumsi energi sebesar 156 kWh/bulan dengan Kulkas sebagai penyerap energi listrik terbesar (72 kWh/bulan)',
      },
      {
        key: 'D',
        text: 'total konsumsi energi sebesar 180 kWh/bulan dengan Lampu LED sebagai penyerap energi listrik terbesar (12 kWh/bulan)',
      },
      {
        key: 'E',
        text: 'total konsumsi energi sebesar 5,6 kWh/bulan dengan estimasi tagihan bulanan sebesar Rp8.400,00',
      },
    ],
    correctKey: 'B',
    explanation:
      'E_AC = 350 W x 8 jam x 30 = 84.000 Wh = 84 kWh. E_Kulkas = 100 W x 24 jam x 30 = 72.000 Wh = 72 kWh. E_Lampu = (4 x 10 W) x 10 jam x 30 = 12.000 Wh = 12 kWh. Total konsumsi = 84 + 72 + 12 = 168 kWh/bulan, dengan AC menyerap porsi energi terbesar (84 kWh/bulan).',
    misconceptions: {},
  },
  {
    orderIndex: 24,
    tpCode: 'TP 7',
    iktpCode: 'IKTP 7.2',
    cognitiveLevel: 'C5',
    questionType: 'mcq',
    prompt:
      'Seorang murid memilih antara dua lampu LED yang terangnya dianggap sama. Lampu A: 10 W, harga Rp40.000. Lampu B: 7 W, harga Rp55.000. Lampu dipakai 8 jam per hari dan tarif dianggap Rp1.500 per kWh. Evaluasi yang paling tepat adalah ....',
    options: [
      {
        key: 'A',
        text: 'lampu B pasti lebih baik karena dayanya lebih kecil',
      },
      {
        key: 'B',
        text: 'lampu A lebih baik karena lebih murah, dan selisih daya 3 W terlalu kecil untuk dihitung',
      },
      {
        key: 'C',
        text: 'lampu B menghemat Rp36.000 per hari, sehingga selisih harga kembali dalam satu hari',
      },
      {
        key: 'D',
        text: 'lampu B menghemat sekitar Rp36 per hari, sehingga selisih harga Rp15.000 baru kembali dalam sekitar 417 bulan, jadi tidak layak',
      },
      {
        key: 'E',
        text: 'lampu B menghemat sekitar Rp36 per hari, sehingga selisih harga Rp15.000 baru kembali dalam sekitar 417 hari; lampu B layak jika umur pakainya lebih lama dari itu',
      },
    ],
    correctKey: 'E',
    explanation:
      'Penghematan energi harian lampu B = (10 - 7) W x 8 jam = 24 Wh = 0,024 kWh/hari. Penghematan biaya = 0,024 x Rp1.500 = Rp36/hari. Selisih harga beli = Rp55.000 - Rp40.000 = Rp15.000. Titik impas = 15.000 / 36 ≈ 416,7 hari (sekitar 417 hari), sehingga lampu B layak dipilih apabila umur pakainya melampaui 417 hari.',
    misconceptions: {},
  },
  {
    orderIndex: 25,
    tpCode: 'TP 7',
    iktpCode: 'IKTP 7.3',
    cognitiveLevel: 'C5',
    questionType: 'mcq',
    prompt:
      'Rumah berdaya 900 VA dilindungi MCB 4 A pada tegangan 220 V. Seorang murid menyalakan AC 500 W, dispenser 500 W, dan setrika 350 W bersamaan lewat satu colokan bercabang. Ia berkata, "Aman, karena setiap alat dayanya di bawah 880 W." Evaluasi pernyataan manakah yang paling tepat?',
    options: [
      {
        key: 'A',
        text: 'Pernyataan itu benar karena arus tiap alat (sekitar 2,3 A; 2,3 A; dan 1,6 A) di bawah 4 A.',
      },
      {
        key: 'B',
        text: 'Pernyataan itu benar karena pada rangkaian paralel arus total sama dengan arus alat terbesar, yaitu sekitar 2,3 A.',
      },
      {
        key: 'C',
        text: 'Pernyataan itu keliru karena alat-alat paralel menjumlahkan arusnya: 1.350 W / 220 V ≈ 6,1 A, melebihi 4 A.',
      },
      {
        key: 'D',
        text: 'Pernyataan itu keliru, tetapi pemakaian boleh dilanjutkan karena MCB akan selalu melindungi instalasi.',
      },
      {
        key: 'E',
        text: 'Pernyataan itu keliru karena arus total = 1.350 x 220 = 297.000 A, jauh melebihi 4 A.',
      },
    ],
    correctKey: 'C',
    explanation:
      'Peralatan pada colokan bercabang tersusun paralel sehingga daya dan arus totalnya dijumlahkan: P_tot = 500 + 500 + 350 = 1.350 W, menarik arus I_tot = 1.350 / 220 ≈ 6,14 A. Nilai ini melebihi batas MCB 4 A dan berisiko memanaskan colokan bercabang.',
    misconceptions: {},
  },
  {
    orderIndex: 26,
    tpCode: 'TP 7',
    iktpCode: 'IKTP 7.4',
    cognitiveLevel: 'C5',
    questionType: 'mcq',
    prompt:
      'Sebuah keluarga ingin menurunkan tagihan listrik tanpa mengorbankan keamanan. Di rumah 900 VA (MCB 4 A) itu ada 5 lampu pijar 60 W yang menyala 6 jam per hari, kulkas 100 W yang menyala terus dan dipakai menyimpan makanan, serta AC 500 W, dispenser 500 W, dan setrika 350 W yang sering dinyalakan bersamaan pada satu colokan bercabang. Apa rekomendasi solusi yang paling tepat untuk permasalahan tersebut?',
    options: [
      {
        key: 'A',
        text: 'Mematikan kulkas setiap malam karena kulkas menyala paling lama.',
      },
      {
        key: 'B',
        text: 'Mengganti MCB 4 A dengan MCB yang jauh lebih besar agar semua alat bisa menyala bersamaan, tanpa memeriksa kabel instalasi.',
      },
      {
        key: 'C',
        text: 'Membeli semua alat dengan daya terkecil tanpa memperhatikan efisiensi dan lama pemakaian.',
      },
      {
        key: 'D',
        text: 'Mengganti lampu pijar dengan LED 9 W (hemat sekitar 1,53 kWh per hari) dan menyalakan AC, dispenser, serta setrika secara bergantian, tidak bersamaan pada satu colokan bercabang.',
      },
      {
        key: 'E',
        text: 'Mengganti lampu pijar dengan LED 9 W dan menambah colokan bercabang agar AC, dispenser, serta setrika dapat menyala bersamaan.',
      },
    ],
    correctKey: 'D',
    explanation:
      'Mengganti 5 lampu pijar 60 W dengan LED 9 W menghemat daya 5 x (60 - 9) = 255 W; selama 6 jam/hari menghemat 1.530 Wh = 1,53 kWh/hari. Menjadwalkan pemakaian AC, dispenser, dan setrika secara bergantian mencegah beban berlebih (> 4 A) serta menjaga keamanan titik stopkontak.',
    misconceptions: {},
  },
  {
    orderIndex: 27,
    tpCode: 'TP 8',
    iktpCode: 'IKTP 8.1',
    cognitiveLevel: 'C5',
    questionType: 'mcq',
    prompt:
      'Tiga laporan gangguan diterima oleh teknisi:\n(1) Situasi X: Setelah steker setrika dicolokkan, MCB langsung turun. Hambatan antara fasa dan netral pada setrika (steker dilepas) terukur mendekati 0 Ω.\n(2) Situasi Y: Lampu meja tidak menyala. Tegangan stopkontak 220 V, tetapi tegangan pada fitting lampu 0 V. Pengukuran hambatan pada salah satu penghantar kabel lampu menunjukkan OL.\n(3) Situasi Z: Terminal stopkontak terasa hangat dan MCB 10 A turun setelah sekitar 3 menit ketika beberapa peralatan pemanas digunakan bersamaan. Arus total terukur 11 A.\n\nBagaimana hasil analisis jenis gangguan listrik yang terjadi pada Situasi X, Y, dan Z berdasarkan data pengukuran dan karakteristik masing-masing gangguan?',
    options: [
      {
        key: 'A',
        text: 'Situasi X merupakan rangkaian terbuka karena MCB langsung turun, situasi Y merupakan hubungan singkat karena tegangan fitting 0 V, dan situasi Z merupakan beban berlebih karena arus melebihi rating MCB.',
      },
      {
        key: 'B',
        text: 'Situasi X merupakan hubungan singkat karena hambatan mendekati 0 Ω, situasi Y merupakan rangkaian terbuka karena hambatan penghantar menunjukkan OL, dan situasi Z merupakan beban berlebih karena arus 11 A melebihi rating MCB 10 A.',
      },
      {
        key: 'C',
        text: 'Situasi X merupakan beban berlebih karena hambatan kecil, situasi Y merupakan rangkaian terbuka karena tegangan fitting 0 V, dan situasi Z merupakan hubungan singkat karena terminal stopkontak terasa hangat.',
      },
      {
        key: 'D',
        text: 'Situasi X merupakan hubungan singkat, situasi Y merupakan beban berlebih karena lampu tidak menyala, dan situasi Z merupakan rangkaian terbuka karena MCB turun setelah beberapa menit.',
      },
      {
        key: 'E',
        text: 'Situasi X merupakan hubungan singkat, situasi Y merupakan rangkaian terbuka, dan situasi Z merupakan hubungan singkat karena MCB turun setelah beberapa menit.',
      },
    ],
    correctKey: 'B',
    explanation:
      'Hambatan fasa-netral mendekati 0 Ω dan MCB langsung jatuh seketika adalah ciri hubungan singkat (Situasi X). Pembacaan hambatan OL (Over Limit / tak hingga) menunjukkan kabel putus atau rangkaian terbuka (Situasi Y). Arus 11 A sedikit melampaui rating MCB 10 A sehingga bimetal memutus setelah beberapa menit adalah ciri beban berlebih (Situasi Z).',
    misconceptions: {},
  },
  {
    orderIndex: 28,
    tpCode: 'TP 8',
    iktpCode: 'IKTP 8.2',
    cognitiveLevel: 'C5',
    questionType: 'mcq',
    prompt:
      'Dua lampu L1 dan L2 masing-masing memiliki daya 18 W dan dipasang secara paralel pada sumber tegangan 220 V. L1 menyala normal, sedangkan L2 tidak menyala. Hasil pengukuran menggunakan multimeter menunjukkan:\n(1) Tegangan T1 = 220 V.\n(2) Tegangan T2 = 220 V.\n(3) Tegangan T3 = 220 V.\n(4) Hambatan filamen L2 (lampu dilepas dan sumber dimatikan) = OL.\n(5) Hambatan filamen L1 = 250 Ω.\n\nBerdasarkan hasil pengukuran tersebut, komponen manakah yang mengalami gangguan dan bagaimana penjelasan yang paling tepat?',
    options: [
      {
        key: 'A',
        text: 'Sumber tegangan mengalami gangguan karena kedua lampu seharusnya menerima tegangan yang berbeda pada rangkaian paralel.',
      },
      {
        key: 'B',
        text: 'Kabel utama mengalami hubungan singkat karena lampu L2 tidak menyala meskipun tegangan pada titik pengukuran mencapai 220 V.',
      },
      {
        key: 'C',
        text: 'Lampu L1 mengalami kerusakan karena hambatannya 250 Ω, sedangkan lampu L2 dalam kondisi normal karena tidak dialiri arus.',
      },
      {
        key: 'D',
        text: 'Filamen lampu L2 mengalami rangkaian terbuka karena hambatannya menunjukkan OL. Lampu L1 tetap menyala karena masing-masing cabang pada rangkaian paralel memiliki jalur arus tersendiri.',
      },
      {
        key: 'E',
        text: 'Kedua lampu mengalami beban berlebih karena tegangan pada setiap titik pengukuran mencapai 220 V, sehingga seluruh rangkaian harus diganti.',
      },
    ],
    correctKey: 'D',
    explanation:
      'Tegangan 220 V telah sampai ke seluruh titik pengukuran, sedangkan hambatan filamen L2 terukur OL (putus / rangkaian terbuka). Karena L1 dan L2 dirangkai paralel, putusnya cabang L2 tidak memutus aliran arus pada cabang L1.',
    misconceptions: {},
  },
  {
    orderIndex: 29,
    tpCode: 'TP 8',
    iktpCode: 'IKTP 8.3',
    cognitiveLevel: 'C5',
    questionType: 'mcq',
    prompt:
      'Sebuah rangkaian stopkontak 220 V menggunakan kabel NYM 3 x 1,5 mm^2 dan MCB 25 A. Rangkaian tersebut digunakan secara bersamaan untuk mengoperasikan pemanas air 1.500 W, pendingin ruangan (AC) 1.000 W, dan kulkas 200 W. Anggap faktor daya seluruh peralatan adalah 1 dan KHA (Kemampuan Hantar Arus) kabel berdasarkan kondisi pemasangannya adalah 18 A. Hasil evaluasi terhadap kesesuaian rating MCB dan kemampuan kabel dalam menyalurkan arus berdasarkan total beban yang digunakan adalah ....',
    options: [
      {
        key: 'A',
        text: 'arus total 12,27 A, sehingga MCB 25 A sudah sesuai karena rating MCB lebih besar daripada arus beban dan KHA kabel tidak perlu dipertimbangkan.',
      },
      {
        key: 'B',
        text: 'arus total 10 A, sehingga MCB 10 A lebih sesuai karena seluruh peralatan memiliki daya yang relatif kecil.',
      },
      {
        key: 'C',
        text: 'arus total 12,27 A, sehingga MCB 25 A tidak sesuai karena melebihi KHA kabel 18 A. MCB 16 A lebih sesuai karena berada di atas arus beban dan tidak melebihi KHA kabel.',
      },
      {
        key: 'D',
        text: 'arus total 18 A, sehingga MCB 20 A lebih sesuai karena rating MCB harus selalu lebih besar daripada KHA kabel.',
      },
      {
        key: 'E',
        text: 'arus total 12,27 A, sehingga MCB 10 A lebih sesuai karena rating MCB harus selalu lebih kecil daripada arus beban.',
      },
    ],
    correctKey: 'C',
    explanation:
      'Daya total = 1.500 + 1.000 + 200 = 2.700 W, sehingga arus beban I_B = 2.700 / 220 = 12,27 A. Syarat koordinasi pengaman dan penghantar adalah I_B <= I_pengaman <= KHA_kabel (12,27 A <= I_MCB <= 18 A). MCB 25 A berbahaya karena kabel bisa terbakar pada arus 20 A tanpa memutus MCB; rating standar yang tepat adalah MCB 16 A.',
    misconceptions: {},
  },
  {
    orderIndex: 30,
    tpCode: 'TP 8',
    iktpCode: 'IKTP 8.4',
    cognitiveLevel: 'C5',
    questionType: 'mcq',
    prompt:
      'Sebuah bengkel kecil menggunakan mesin penggiling dengan spesifikasi 1.760 W / 220 V. Mesin tersebut dihubungkan menggunakan kabel serabut 2 x 0,75 mm^2 dan sekering 10 A. Setelah digunakan beberapa menit, kabel terasa panas dan isolasinya mulai melunak, tetapi sekering tidak putus. Diketahui KHA kabel 0,75 mm^2 = 6 A dan KHA kabel pengganti 1,5 mm^2 = 15 A. Seorang teknisi diminta merancang solusi perbaikan yang sesuai dengan kapasitas penghantar dan perlindungan rangkaian. Rekomendasi manakah yang paling tepat?',
    options: [
      {
        key: 'A',
        text: 'Mempertahankan kabel 0,75 mm^2 dan mengganti sekering menjadi 15 A agar mesin dapat bekerja tanpa gangguan pemutusan.',
      },
      {
        key: 'B',
        text: 'Mengganti kabel menjadi 1,5 mm^2, tetapi menghilangkan sekering agar arus mesin dapat mengalir tanpa hambatan tambahan.',
      },
      {
        key: 'C',
        text: 'Mempertahankan kabel dan sekering karena arus mesin masih berada di bawah 10 A, kemudian membungkus bagian kabel yang panas menggunakan isolasi tambahan.',
      },
      {
        key: 'D',
        text: 'Mengganti kabel menjadi 1,5 mm^2 dan menaikkan rating sekering menjadi 20 A agar perlindungan rangkaian lebih kuat.',
      },
      {
        key: 'E',
        text: 'Mengganti kabel dengan penghantar berpenampang 1,5 mm^2 dan mempertahankan sekering 10 A, kemudian memastikan pemasangan serta pemeriksaan rangkaian dilakukan dalam kondisi sumber terputus oleh teknisi yang kompeten.',
      },
    ],
    correctKey: 'E',
    explanation:
      'Arus kerja mesin I = 1.760 W / 220 V = 8 A. Kabel lama 0,75 mm^2 (KHA 6 A) terlalu kecil untuk arus 8 A sehingga panas, sedangkan sekering 10 A tidak putus karena 8 A < 10 A. Mengganti kabel ke penampang 1,5 mm^2 (KHA 15 A) dan mempertahankan sekering 10 A memenuhi syarat keselamatan 8 A <= 10 A <= 15 A, dikerjakan saat sumber listrik diputus (LOTO).',
    misconceptions: {},
  },
];
