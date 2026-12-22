import type { StudyLesson } from '../lessonTypes'

// Bacaan: WHO Basic Epidemiology (2006), Bab 3, hlm. 46–50, Gambar 3.6 (kohort dan perbandingan desain); hlm. 53–58 (bias dan perancu); Bab 2, hlm. 20–22 dan 34–36 (ukuran kejadian).
// https://iris.who.int/bitstream/handle/10665/43541/9241547073_eng.pdf?sequence=1#page=59
// FAO Dietary Assessment (2018), Bab 4, hlm. 79–85, Tabel 15 (pemilihan metode asupan menurut desain).
// https://www.fao.org/3/i9940en/I9940EN.pdf#page=97

const lesson: StudyLesson = {
  topic: 'Studi Kohort',
  englishTitle: 'Cohort Study',
  introduction: 'Studi kohort mengikuti sekelompok orang yang dikelompokkan menurut paparan untuk melihat kemunculan outcome. Karena keadaan awal dan kejadian setelahnya dapat dipisahkan, kohort berguna untuk mengukur insidensi dan memeriksa urutan waktu. Namun, asosiasi dari kohort observasional tetap dapat dipengaruhi bias dan perancu.',
  objectives: [
    'Memahami alur paparan menuju kejadian baru.',
    'Membedakan kohort prospektif dan retrospektif.',
    'Menghitung risiko, RR, RD, dan laju insidensi.',
    'Mengenali dampak kehilangan tindak lanjut.',
  ],
  analogy: 'Bayangkan dua kelompok siswa yang awalnya belum memiliki sertifikat kelulusan, satu mengikuti kursus tambahan dan satu tidak. Kita mencatat kondisi awal lalu melihat siapa yang memperoleh sertifikat setelah setahun. Arah penelitiannya seperti Gambar 3.6 WHO: mulai dari paparan, ikuti waktu, lalu lihat outcome. Pilihan mengikuti kursus bukan acak, sehingga faktor seperti waktu belajar bisa memengaruhi hasil.',
  map: [
    'Pilih populasi awal berisiko',
    'Ukur paparan sebelum outcome',
    'Catat follow-up dan person-time',
    'Bandingkan kejadian baru',
    'Periksa bias dan perancu',
  ],
  formula: [
    {
      label: 'Insidensi Kumulatif',
      expression: 'Cumulative Incidence = Kasus baru / Populasi berisiko pada awal periode',
    },
    {
      label: 'Laju Insidensi',
      expression: 'Incidence Rate = Kasus baru / Total person-time',
    },
    {
      label: 'Risk Ratio',
      expression: 'RR = Risiko pada kelompok terpapar / Risiko pada kelompok tidak terpapar',
    },
    {
      label: 'Risk Difference',
      expression: 'RD = Risiko pada kelompok terpapar - Risiko pada kelompok tidak terpapar',
    },
    {
      label: 'Incidence Rate Ratio',
      expression: 'IRR = Laju insidensi kelompok terpapar / Laju insidensi kelompok tidak terpapar',
    },
  ],
  sections: [
    {
      title: '1. Alur dan jenis kohort',
      paragraphs: [
        'Untuk kejadian pertama, pilih peserta yang belum memiliki outcome saat awal pengamatan. Ukur paparan, misalnya durasi caregiving, lalu amati apakah outcome muncul selama periode yang ditetapkan.',
        'Kohort prospektif mengidentifikasi paparan sekarang dan mengikuti peserta ke depan. Kohort retrospektif membangun kembali urutan paparan dan outcome dari catatan masa lalu. Keduanya tetap memiliki arah logis dari paparan menuju outcome.',
      ],
      points: [
        'Prospektif memakai tindak lanjut ke depan.',
        'Retrospektif memakai riwayat terdokumentasi.',
        'Definisi awal dan akhir pengamatan harus jelas.',
      ],
    },
    {
      title: '2. Risiko, risk ratio (RR), dan risk difference (RD)',
      paragraphs: [
        'Dalam kohort hipotetis dengan follow-up satu tahun lengkap, 20 dari 100 peserta terpapar mengalami outcome baru; 10 dari 100 pembanding mengalaminya. Risiko masing-masing 20% dan 10%.',
        'RR = 20%/10% = 2: risiko kelompok terpapar dua kali kelompok pembanding. RD = 20% − 10% = 10 poin persentase. Ini adalah perbedaan teramati, belum tentu efek kausal.',
      ],
    },
    {
      title: '3. Laju insidensi dan incidence rate ratio',
      paragraphs: [
        'Peserta dapat memiliki lama pengamatan berbeda. Untuk kejadian pertama, hitung waktu sebelum kejadian, akhir studi, atau hilang tindak lanjut sebagai person-time berisiko.',
        'Misalnya, kelompok A memiliki 20 kejadian selama 180 orang-tahun dan B 10 kejadian selama 190 orang-tahun. Laju A = 11,11 per 100 orang-tahun; B = 5,26 per 100 orang-tahun. IRR = (20/180)/(10/190) ≈ 2,11.',
      ],
      points: [
        'Risiko memakai jumlah orang berisiko awal.',
        'Laju memakai total person-time.',
        'IRR membandingkan dua laju.',
      ],
    },
    {
      title: '4. Kelebihan dan keterbatasan',
      paragraphs: [
        'Kohort membantu menyusun urutan waktu, mengukur kejadian baru, dan mempelajari beberapa outcome dari satu paparan. Kelemahannya adalah waktu dan biaya, kebutuhan sampel besar untuk outcome langka, dan kemungkinan perubahan paparan selama tindak lanjut.',
        'Kehilangan peserta (loss to follow-up) dapat membiaskan hasil jika berkaitan dengan paparan dan kemungkinan outcome. Catat alasan serta waktu kehilangan, dan gunakan analisis yang sesuai. Ukuran sampel besar tidak menghapus bias.',
      ],
    },
    {
      title: '5. Contoh rancangan untuk penelitian gizi',
      paragraphs: [
        'Misalkan peneliti mengukur caregiving dan kondisi awal kebiasaan makan perempuan lansia, lalu mengulang pengukuran enam atau dua belas bulan kemudian. Definisikan perubahan yang diteliti dan populasi yang berisiko mengalami perubahan tersebut.',
        'Ukur potensial perancu seperti usia atau kesehatan awal berdasarkan pengetahuan kausal. Pilih metode diet yang sesuai populasi serta tujuan. Laporkan durasi tindak lanjut, jumlah kejadian, estimasi, interval kepercayaan, dan keterbatasan.',
      ],
    },
    {
      title: 'Bacaan sumber',
      paragraphs: [
        'Bonita R, Beaglehole R, Kjellström T. Basic Epidemiology, edisi kedua (WHO, 2006). Bab 3, hlm. 46–50, Gambar 3.6 (kohort dan perbandingan desain); hlm. 53–58 (bias dan perancu); Bab 2, hlm. 20–22 dan 34–36 (ukuran kejadian).',
        'FAO. Dietary Assessment (2018). Bab 4, hlm. 79–85, Tabel 15 (pemilihan metode asupan menurut desain).',
        'Angka, cerita analogi, dan skenario caregiving pada materi ini adalah contoh pembelajaran ilustratif, bukan hasil penelitian nyata, kecuali dinyatakan sebagai contoh historis dari buku.',
      ],
    },
  ],
  example: 'Kohort ilustratif: 100 peserta dalam masing-masing kelompok diikuti satu tahun dengan status outcome lengkap. Kejadian baru: 20 pada kelompok terpapar dan 10 kelompok pembanding. RR = 2; RD = 10 poin persentase. Untuk menghitung laju insidensi diperlukan person-time, bukan hanya jumlah peserta.',
  takeaways: [
    'Kohort mengikuti urutan paparan menuju outcome.',
    'Kohort prospektif dan retrospektif sama-sama dapat mengukur insidensi bila data memadai.',
    'RR, RD dan IRR harus sesuai penyebut.',
    'Perancu dan kehilangan tindak lanjut tetap perlu diperiksa.',
  ],
  quiz: {
    question: 'Manakah ukuran yang menggunakan total waktu berisiko setiap peserta sebagai penyebut?',
    options: [
      'Prevalensi titik',
      'Laju insidensi',
      'Insidensi kumulatif',
      'Odds Ratio kasus-kontrol',
    ],
    answer: 'Laju insidensi',
    explanation: 'Laju insidensi = kejadian baru dibagi total person-time yang berisiko.',
  },
  glossary: [
    {
      term: 'Kohort',
      definition: 'Kelompok orang dengan awal pengamatan yang didefinisikan dan diikuti menurut waktu.',
    },
    {
      term: 'Follow-up',
      definition: 'Pengamatan peserta setelah awal studi.',
    },
    {
      term: 'Risk ratio',
      definition: 'Rasio risiko dua kelompok.',
    },
    {
      term: 'Risk difference',
      definition: 'Selisih risiko dua kelompok.',
    },
    {
      term: 'Person-time',
      definition: 'Jumlah waktu peserta berisiko dan diamati.',
    },
    {
      term: 'Loss to follow-up',
      definition: 'Peserta tidak lagi dapat diikuti sebelum akhir studi.',
    },
    {
      term: 'IRR',
      definition: 'Rasio dua laju insidensi.',
    },
  ],
}

export default lesson
