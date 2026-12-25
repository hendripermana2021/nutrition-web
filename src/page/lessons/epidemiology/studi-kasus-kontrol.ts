import type { StudyLesson } from '../lessonTypes'

// Bacaan: WHO Basic Epidemiology (2006), Bab 3, hlm. 44–46, Gambar 3.5 (kasus-kontrol dan OR); hlm. 49 (nested case-control); hlm. 53–58 (bias, matching dan validitas).
// https://iris.who.int/bitstream/handle/10665/43541/9241547073_eng.pdf?sequence=1#page=57
// FAO Dietary Assessment (2018), Bab 4, hlm. 81–85 (pemilihan metode menurut desain).
// https://www.fao.org/3/i9940en/I9940EN.pdf#page=99

const lesson: StudyLesson = {
  topic: 'Studi Kasus-Kontrol',
  englishTitle: 'Case-control Study',
  introduction: 'Studi kasus-kontrol dimulai dengan memilih orang yang memiliki outcome (kasus) dan kelompok pembanding tanpa outcome tersebut pada waktu pemilihan yang relevan (kontrol). Peneliti membandingkan riwayat paparan kedua kelompok. Desain ini efisien untuk outcome langka atau yang memerlukan waktu lama untuk muncul, dengan pemilihan kontrol yang tepat sebagai kunci.',
  objectives: [
    'Memahami arah penelitian dari outcome menuju riwayat paparan.',
    'Menentukan kelompok kasus dan kontrol yang sesuai.',
    'Menghitung dan menafsirkan odds ratio.',
    'Mengenali recall bias, bias seleksi, dan matching.',
    "Mengenali kapan kasus-kontrol dapat digunakan sebagai studi lanjutan, bukan salah mengklasifikasikan tesis S2.",
  ],
  analogy: "Perpustakaan memilih buku rusak dan buku pembanding dari koleksi yang sama, lalu memeriksa apakah sebelumnya disimpan di tempat lembap. Mulai dari hasil, kemudian telusuri paparan.",
  map: [
    'Definisikan kasus dan populasi sumber',
    'Pilih kontrol yang sesuai',
    'Ukur paparan sebelum outcome',
    'Susun tabel 2 × 2',
    'Hitung OR dan tafsirkan',
  ],
  sections: [
    {
      title: '1. Kasus dan kontrol berasal dari populasi sumber',
      paragraphs: [
        'Kasus harus memenuhi kriteria outcome yang sama. Kontrol harus mewakili distribusi paparan dalam populasi yang menghasilkan kasus; pada sampling tertentu kontrol masih dapat menjadi kasus di kemudian hari.',
        'Kontrol bukan sekadar orang yang tampak sehat atau mudah ditemukan. Bila orang memenuhi kriteria populasi sumber dan kemudian mengalami outcome, ia seharusnya dapat terpilih sebagai kasus.',
      ],
    },
    {
      title: '2. Membandingkan riwayat paparan',
      paragraphs: [
        'Paparan harus merujuk pada periode sebelum outcome atau waktu indeks yang setara bagi kontrol. Riwayat dapat diperoleh dari catatan atau wawancara dengan prosedur yang konsisten.',
        'Kasus-kontrol tidak harus seluruhnya memakai data retrospektif; contoh nested case-control menggunakan kasus dan kontrol dari kohort dengan data paparan yang mungkin telah dikumpulkan sebelum outcome.',
      ],
    },
    {
      title: '3. Tabel 2 × 2 dan odds ratio',
      paragraphs: [
        'Contoh hipotetis: dari 100 kasus, 60 terpapar (a) dan 40 tidak (c). Dari 100 kontrol, 30 terpapar (b) dan 70 tidak (d). Susun kolom kasus dan kontrol, baris terpapar dan tidak terpapar.',
        'OR = (a/c)/(b/d) = (a × d)/(b × c) = (60×70)/(30×40) = 3,5. Odds paparan pada kasus adalah 3,5 kali odds paparan pada kontrol. OR > 1 menunjukkan asosiasi positif; OR < 1 asosiasi negatif; OR = 1 tidak menunjukkan perbedaan odds pada estimasi tersebut.',
      ],
      points: [
        'Kasus terpapar a = 60; kontrol terpapar b = 30.',
        'Kasus tidak terpapar c = 40; kontrol tidak terpapar d = 70.',
        'OR = ad/bc = 3,5.',
      ],
    },
    {
      title: '4. Mengapa tidak langsung menghitung risiko?',
      paragraphs: [
        'Jumlah kasus dan kontrol dipilih berdasarkan outcome. Maka persentase kasus dalam sampel bukan risiko atau prevalensi populasi. Pada desain konvensional dengan kontrol nonkasus, OR dapat mendekati RR jika outcome jarang dan sampling tepat.',
        'Pada desain dengan incidence-density sampling, OR dapat mengestimasi rasio laju tanpa asumsi outcome jarang. Interpretasi bergantung pada cara kontrol diambil.',
      ],
    },
    {
      title: '5. Sumber bias dan matching',
      paragraphs: [
        'Kasus dapat lebih giat mengingat paparan dibanding kontrol karena telah mengalami outcome (recall bias). Pemilihan kontrol yang berkaitan dengan paparan dapat menimbulkan bias seleksi. Penggunaan instrumen yang sama, sumber catatan yang independen, dan prosedur rekrutmen konsisten dapat membantu.',
        'Matching memilih kontrol dengan karakteristik tertentu yang sesuai kasus, misalnya usia. Matching bukan jaminan perancu hilang; analisis harus mempertimbangkan rancangan matching dan jangan melakukan matching sembarangan pada mediator.',
      ],
    },
    {
      title: '6. Kapan cocok untuk penelitian gizi?',
      paragraphs: [
        'Kasus-kontrol dapat dipilih jika outcome yang diteliti relatif jarang dan peneliti memiliki sumber kasus serta kontrol yang baik. Contoh hipotetis: membandingkan riwayat caregiving sebelum kejadian outcome gizi yang didefinisikan dengan jelas.',
        'Untuk tujuan sederhana mengukur hubungan caregiving dengan pola makan dalam survei satu waktu, desain potong lintang mungkin lebih sesuai. Pilih berdasarkan pertanyaan, bukan hanya karena kasus-kontrol terlihat cepat.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tesis Ivo Yuliana (2026) tidak merekrut peserta berdasarkan status outcome, sehingga kedua studinya bukan kasus-kontrol. Kategori caregiver dan non-caregiver adalah kelompok paparan, bukan definisi kasus dan kontrol.",
        "Pengayaan S3 (rancangan hipotetis): jika ingin menilai outcome kesehatan yang jarang terjadi pada caregiver, tentukan kasus baru dengan kriteria valid, kemudian pilih kontrol dari populasi sumber yang dapat menjadi kasus pada waktu yang relevan. Riwayat caregiving harus mendahului outcome. Jangan memilih kontrol hanya karena mereka bukan caregiver.",
        "Analisis odds ratio bergantung pada cara memilih kontrol. Dengan risk-set sampling, OR dapat mengestimasi rasio laju kejadian di bawah asumsi yang sesuai; pada desain lain interpretasinya berbeda. Perhatikan recall bias, pemilihan kontrol, dan analisis matching bila digunakan (WHO, 2006, bab 3).",
      ],
    },
    {
      title: 'Bacaan sumber',
      paragraphs: [
        "Ivo Yuliana (2026). Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults. Tesis S2, Ehime University; Metode, Hasil, Diskusi, Tabel 1–4. Dokumen sumber dalam proyek.",
        'Bonita R, Beaglehole R, Kjellström T. Basic Epidemiology, edisi kedua (WHO, 2006). Bab 3, hlm. 44–46, Gambar 3.5 (kasus-kontrol dan OR); hlm. 49 (nested case-control); hlm. 53–58 (bias, matching dan validitas).',
        'FAO. Dietary Assessment (2018). Bab 4, hlm. 81–85 (pemilihan metode menurut desain).',
        'Penjelasan incidence-density sampling dan konsekuensi matching pada analisis merupakan pengayaan agar interpretasi OR lebih tepat.',
        'Angka yang dirujuk secara eksplisit ke tesis S2 berasal dari dokumen penelitian. Analogi, latihan hitung hipotetis, dan usulan S3 adalah pengayaan pembelajaran, bukan hasil tambahan dari tesis.',
      ],
    },
  ],
  example: '60 kasus terpapar dan 40 tidak; 30 kontrol terpapar dan 70 tidak. OR = (60×70)/(40×30) = 3,5. Artinya odds memiliki riwayat paparan pada kasus 3,5 kali odds pada kontrol, bukan berarti 3,5 kali probabilitas atau bahwa paparan pasti menyebabkan outcome.',
  takeaways: [
    'Mulai dari kasus dan kontrol, lalu bandingkan paparan.',
    'Kontrol harus berasal dari populasi sumber yang tepat.',
    'OR adalah ukuran utama; risiko populasi tidak langsung diperoleh.',
    'Matching dan prosedur pengukuran harus sesuai analisis.',
    "Kasus-kontrol ditentukan cara memilih peserta berdasarkan outcome, bukan sekadar ada kelompok pembanding.",
  ],
  quiz: {
    question: 'Dalam tabel kasus-kontrol, a=60, b=30, c=40, d=70. Berapa OR?',
    options: [
      '3,5',
      '2',
      '0,29',
      '7',
    ],
    answer: '3,5',
    explanation: 'OR = (a×d)/(b×c) = (60×70)/(30×40) = 3,5.',
  },
  glossary: [
    {
      term: 'Kasus',
      definition: 'Peserta yang memenuhi kriteria outcome.',
    },
    {
      term: 'Kontrol',
      definition: 'Peserta pembanding yang dipilih dari populasi sumber dengan aturan yang sesuai.',
    },
    {
      term: 'Populasi sumber',
      definition: 'Populasi yang menghasilkan kasus dan kontrol.',
    },
    {
      term: 'Odds ratio',
      definition: 'Rasio odds paparan pada kasus dan kontrol.',
    },
    {
      term: 'Recall bias',
      definition: 'Perbedaan ketepatan ingatan antar kelompok.',
    },
    {
      term: 'Matching',
      definition: 'Pemilihan pembanding berdasarkan karakteristik yang ditetapkan.',
    },
  ],
}

export default lesson
