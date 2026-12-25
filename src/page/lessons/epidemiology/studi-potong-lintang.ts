import type { StudyLesson } from '../lessonTypes'

// Bacaan: WHO Basic Epidemiology (2006), Bab 3, hlm. 44 (cross-sectional); hlm. 49–58 (perbandingan desain, kesalahan dan validitas); Bab 2, hlm. 19–20 (prevalensi).
// https://iris.who.int/bitstream/handle/10665/43541/9241547073_eng.pdf?sequence=1#page=57
// FAO Dietary Assessment (2018), Bab 4, hlm. 79–85, Tabel 15–16 (metode asupan menurut desain).
// https://www.fao.org/3/i9940en/I9940EN.pdf#page=97

const lesson: StudyLesson = {
  topic: 'Studi Potong Lintang',
  englishTitle: 'Cross-sectional Study',
  introduction: 'Studi potong lintang (cross-sectional study) menilai paparan dan outcome pada satu periode pengamatan. Desain ini berguna untuk menggambarkan prevalensi dan menguji hubungan antarvariabel. Karena urutan waktu sering tidak jelas, hasilnya biasanya tidak cukup untuk membuktikan sebab-akibat.',
  objectives: [
    'Memahami bagaimana studi potong lintang bekerja.',
    'Membedakan studi deskriptif dan analitik.',
    'Menghitung prevalensi, PR, dan POR.',
    'Mengenali keterbatasan temporality dan perancu.',
    "Menjelaskan cara membaca proporsi dan p tren dari analisis potong lintang tesis.",
  ],
  analogy: "Foto kelas menunjukkan siapa yang hadir dan siapa memakai jaket pada saat itu. Foto tidak menunjukkan kapan mereka mulai memakai jaket. Survei potong lintang bekerja seperti foto.",
  map: [
    'Tentukan populasi dan periode',
    'Ambil sampel dan ukur paparan serta outcome',
    'Hitung prevalensi',
    'Bandingkan kelompok',
    'Tafsirkan hubungan dan batasannya',
  ],
  formula: [
    {
      label: 'Prevalensi',
      expression: 'Prevalence = Jumlah seluruh kasus / Jumlah populasi yang dinilai',
    },
    {
      label: 'Prevalence Ratio',
      expression: 'PR = Prevalensi kelompok terpapar / Prevalensi kelompok tidak terpapar',
    },
    {
      label: 'Prevalence Odds',
      expression: 'Prevalence Odds = Prevalensi / (1 - Prevalensi)',
    },
    {
      label: 'Prevalence Odds Ratio',
      expression: 'POR = Odds outcome kelompok terpapar / Odds outcome kelompok tidak terpapar',
    },
  ],
  sections: [
    {
      title: '1. Apa yang diukur pada satu periode?',
      paragraphs: [
        'Peneliti memilih peserta dari suatu populasi dan mengukur variabel pada periode survei. Variabel dapat diperoleh dari wawancara, kuesioner, pengukuran fisik, atau catatan yang sesuai.',
        'Studi deskriptif menjawab seberapa umum kondisi; studi analitik menjawab apakah prevalensi atau skor outcome berbeda menurut paparan. Pengukuran biasanya dilakukan pada satu kesempatan, meskipun kuesioner dapat menanyakan riwayat.',
      ],
    },
    {
      title: '2. Prevalensi dan kelompok pembanding',
      paragraphs: [
        'Misalnya, 30 dari 100 perempuan dengan caregiving lama melaporkan jadwal makan tidak teratur, sedangkan 15 dari 100 perempuan pembanding melaporkan hal sama. Prevalensinya 30% dan 15%.',
        'PR = 0,30/0,15 = 2. Artinya prevalensi perilaku yang diukur pada kelompok caregiving lama dua kali prevalensi kelompok pembanding pada survei. Ini bukan dua kali risiko kejadian baru.',
      ],
    },
    {
      title: '3. Prevalence odds ratio (POR)',
      paragraphs: [
        'Odds outcome pada kelompok pertama = 30/70 ≈ 0,429. Pada kelompok pembanding = 15/85 ≈ 0,176. POR ≈ 2,43. POR tidak sama dengan PR (2,0) karena odds bukan proporsi.',
        'Jika outcome sering ditemukan, perbedaan antara PR dan POR dapat cukup besar. Untuk outcome numerik, seperti skor aktivitas fisik, pertimbangkan perbedaan mean atau regresi yang sesuai.',
      ],
      points: [
        'Prevalensi = kasus yang ada ÷ populasi yang sesuai.',
        'PR = rasio prevalensi.',
        'POR = rasio odds prevalensi.',
      ],
    },
    {
      title: '4. Keterbatasan urutan waktu dan bias',
      paragraphs: [
        'Jika waktu caregiving dan kebiasaan makan diukur bersamaan, kita belum tahu mana yang lebih dahulu. Kesehatan atau pola makan sebelumnya mungkin memengaruhi kemampuan memberi perawatan; ini contoh kemungkinan kausalitas terbalik.',
        'Bias seleksi dapat timbul jika perempuan dengan kesibukan tinggi sulit ikut. Bias informasi dapat muncul karena recall atau pengukuran yang tidak konsisten. Pertimbangkan perancu berdasarkan kerangka penelitian.',
      ],
    },
    {
      title: '5. Merancang survei caregiving',
      paragraphs: [
        'Tetapkan populasi sasaran, cara merekrut sampel, definisi caregiving, periode rujukan, dan instrumen pola makan serta aktivitas fisik yang sesuai. FAO menekankan tujuan penelitian dan validitas instrumen sebelum pengumpulan data asupan.',
        'Dengan hasil potong lintang, laporkan estimasi asosiasi dan ketidakpastian. Gunakan frasa “berkaitan dengan” atau “memiliki prevalensi lebih tinggi”, bukan “menyebabkan”.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tesis Ivo Yuliana (2026) mengukur caregiving dan perilaku pada periode studi, bukan kemunculan outcome baru selama follow-up. Studi 1 mengelompokkan total caregiving sebagai non-caregiver, <7, dan ≥7 jam/minggu. Studi 2 membagi caregiving orang tua menjadi non-caregiver, <7, 7–<21, dan ≥21 jam/minggu; caregiving pasangan dibagi menjadi caregiver dan non-caregiver karena keterbatasan jumlah.",
        "Pada Tabel 4, proporsi laki-laki yang makan malam larut adalah 32,2% pada non-caregiver dan 55,3% pada caregiver pasangan (p = 0,01). Selisih proporsi tersesuaikan adalah 23,1 poin persentase. Ini perbandingan proporsi model pada satu survei, bukan perubahan 23,1 poin pada individu atau risiko masa depan.",
        "Pengayaan S3: jika mengulang survei, dokumentasikan periode rujukan, sumber populasi, nonrespons, definisi variabel, pembanding, serta model penyesuaian. Jika ingin menguji perubahan individu setelah caregiving dimulai, gunakan data longitudinal (WHO, 2006, bab 3; FAO, 2018, bab 4).",
      ],
    },
    {
      title: 'Bacaan sumber',
      paragraphs: [
        "Ivo Yuliana (2026). Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults. Tesis S2, Ehime University; Metode, Hasil, Diskusi, Tabel 1–4. Dokumen sumber dalam proyek.",
        'Bonita R, Beaglehole R, Kjellström T. Basic Epidemiology, edisi kedua (WHO, 2006). Bab 3, hlm. 44 (cross-sectional); hlm. 49–58 (perbandingan desain, kesalahan dan validitas); Bab 2, hlm. 19–20 (prevalensi).',
        'FAO. Dietary Assessment (2018). Bab 4, hlm. 79–85, Tabel 15–16 (metode asupan menurut desain).',
        'PR/POR dan kausalitas terbalik dijelaskan sebagai pengayaan untuk interpretasi survei modern.',
        'Angka yang dirujuk secara eksplisit ke tesis S2 berasal dari dokumen penelitian. Analogi, latihan hitung hipotetis, dan usulan S3 adalah pengayaan pembelajaran, bukan hasil tambahan dari tesis.',
      ],
    },
  ],
  example: 'Pada 200 peserta ilustratif, prevalensi jadwal makan tidak teratur 30/100 pada kelompok caregiving lama dan 15/100 pada pembanding. PR = 2; POR = (30×85)/(70×15) ≈ 2,43. Kesimpulan terbatas pada hubungan prevalensi yang diamati, bukan risiko masa depan atau sebab-akibat.',
  takeaways: [
    'Potong lintang mengukur kondisi pada satu periode.',
    'PR dan POR bukan ukuran yang sama.',
    'Desain ini biasanya tidak menentukan urutan sebab dan akibat.',
    'Representativitas, kualitas data, dan perancu penting.',
    "Studi potong lintang tesis mengukur asosiasi, tidak menentukan arah waktu atau insidensi.",
  ],
  quiz: {
    question: 'Studi mengukur caregiving dan aktivitas fisik pada satu survei. Kesimpulan mana yang paling tepat?',
    options: [
      'Caregiving pasti menyebabkan perubahan aktivitas',
      'Dapat menilai asosiasi pada periode survei',
      'Dapat menghitung insidensi dari satu pengukuran',
      'Tidak memerlukan kelompok pembanding',
    ],
    answer: 'Dapat menilai asosiasi pada periode survei',
    explanation: 'Desain potong lintang dapat membandingkan variabel yang diukur, tetapi biasanya tidak menetapkan urutan waktu yang dibutuhkan untuk kesimpulan kausal.',
  },
  glossary: [
    {
      term: 'Cross-sectional',
      definition: 'Desain yang menilai kondisi pada suatu periode.',
    },
    {
      term: 'PR',
      definition: 'Rasio prevalensi kelompok yang dibandingkan.',
    },
    {
      term: 'POR',
      definition: 'Rasio odds prevalensi.',
    },
    {
      term: 'Temporality',
      definition: 'Urutan waktu paparan sebelum outcome.',
    },
    {
      term: 'Reverse causation',
      definition: 'Outcome atau keadaan sebelumnya mungkin memengaruhi paparan.',
    },
    {
      term: 'Representativitas',
      definition: 'Kesesuaian sampel dengan populasi sasaran untuk tujuan estimasi.',
    },
  ],
}

export default lesson
