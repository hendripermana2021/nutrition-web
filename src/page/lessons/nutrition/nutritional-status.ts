
import type { CoreLesson } from '../lessonTypes'

// Dasar pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Usulan S3 bersifat hipotesis, bukan hasil tesis atau kesimpulan kausal.

const lesson: CoreLesson = {
  topic: 'Nutritional Status',
  title: 'Status Gizi dan Cara Menilainya',
  englishTitle: 'Nutritional Status',

  difficulty: 'beginner',
  estimatedDuration: 12,

  coverImage: {
    src: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1200&q=80',
    alt: 'Berbagai makanan bergizi dalam satu hidangan',
    caption: 'Status gizi berkaitan dengan asupan makanan, kebutuhan, dan kondisi kesehatan tubuh.',
  },

  introduction:
    'Status gizi adalah gambaran keadaan tubuh yang dipengaruhi oleh makanan yang dikonsumsi, kebutuhan zat gizi, dan kondisi kesehatan. Tubuh membutuhkan zat gizi untuk tumbuh, memperbaiki jaringan, dan menjalankan berbagai fungsi. Untuk mengetahui status gizi seseorang, kita tidak cukup hanya melihat berat badan. Kita perlu menggabungkan beberapa informasi tentang ukuran tubuh, hasil pemeriksaan, kondisi fisik, dan kebiasaan makan.',

  objectives: [
    'Memahami pengertian status gizi.',
    'Mengenali empat cara utama menilai status gizi (ABCD).',
    'Memahami cara menghitung dan keterbatasan IMT.',
    'Membedakan skrining dengan diagnosis.',
    'Memahami pentingnya menilai kondisi seseorang secara menyeluruh.',
    "Menentukan apakah variabel outcome penelitian menggambarkan asupan, perilaku makan, atau status gizi.",
  ],

  analogy:
    "Menilai status gizi seperti memeriksa tanaman. Tinggi tanaman saja tidak cukup; kita juga perlu melihat daun, tanah dan akarnya. Begitu pula berat badan, pemeriksaan tubuh, hasil laboratorium dan asupan makanan saling melengkapi.",

  sections: [
    {
      title: '1. Apa Itu Status Gizi?',
      paragraphs: [
        'Status gizi menggambarkan keadaan tubuh berdasarkan hubungan antara zat gizi yang masuk, kebutuhan tubuh, dan bagaimana tubuh menggunakan zat gizi tersebut.',
        'Jika tubuh mendapatkan zat gizi yang cukup dan dapat menggunakannya dengan baik, zat gizi tersebut membantu mendukung pertumbuhan dan kesehatan. Sebaliknya, kekurangan atau kelebihan zat gizi dalam jangka waktu tertentu dapat memengaruhi kondisi tubuh.',
        'Status gizi tidak hanya berkaitan dengan berat badan. Seseorang bisa memiliki berat badan yang terlihat normal, tetapi tetap mengalami kekurangan zat gizi tertentu. Karena itu, penilaian harus melihat beberapa informasi sekaligus.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=1200&q=80',
        alt: 'Berbagai bahan makanan yang menyediakan zat gizi',
        caption: 'Makanan menyediakan zat gizi yang dibutuhkan tubuh untuk tumbuh dan berfungsi.',
        position: 'middle',
      },
    },

    {
      title: '2. Empat Cara Menilai Status Gizi (ABCD)',
      paragraphs: [
        'Dalam ilmu gizi, terdapat empat kelompok informasi yang sering digunakan untuk menilai status gizi. Keempatnya dikenal sebagai ABCD.',
        'A adalah Anthropometric atau antropometri, yaitu pengukuran tubuh. B adalah Biochemical atau biokimia, yaitu pemeriksaan zat atau penanda tertentu melalui darah dan sampel tubuh lainnya. C adalah Clinical atau klinis, yaitu pemeriksaan kondisi fisik dan riwayat kesehatan. D adalah Dietary atau asupan makanan, yaitu informasi tentang makanan dan minuman yang dikonsumsi.',
        'Setiap metode memberikan informasi yang berbeda. Menggabungkan keempatnya dapat memberikan gambaran yang lebih lengkap dibandingkan hanya menggunakan satu metode.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80',
        alt: 'Tenaga kesehatan melakukan pemeriksaan pasien',
        caption: 'Penilaian status gizi dapat melibatkan pengukuran tubuh dan pemeriksaan kesehatan.',
        position: 'middle',
      },
      points: [
        'A — Antropometri: berat badan, tinggi badan, dan lingkar tubuh.',
        'B — Biokimia: pemeriksaan darah atau penanda laboratorium.',
        'C — Klinis: kondisi fisik, gejala, dan riwayat kesehatan.',
        'D — Dietary: jenis makanan, jumlah, dan kebiasaan makan.',
      ],
    },

    {
      title: '3. Mengenal Antropometri dan IMT',
      paragraphs: [
        'Antropometri adalah cara menilai tubuh dengan melakukan pengukuran, seperti berat badan, tinggi badan, dan lingkar pinggang. Pengukuran ini sering digunakan karena relatif mudah dilakukan.',
        'Salah satu indikator yang dikenal adalah Indeks Massa Tubuh (IMT). IMT dihitung dengan membagi berat badan dalam kilogram dengan tinggi badan dalam meter yang dikuadratkan.',
        'Contohnya, seseorang memiliki berat badan 60 kg dan tinggi 1,65 meter. IMT-nya adalah sekitar 22,0 kg/m².',
        'Namun, IMT tidak mengukur lemak tubuh secara langsung. Dua orang dengan IMT sama bisa memiliki jumlah otot, lemak, dan kondisi kesehatan yang berbeda. Pada anak dan remaja, penilaian juga harus menggunakan standar pertumbuhan berdasarkan usia dan jenis kelamin, bukan langsung memakai batas IMT orang dewasa.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1200&q=80',
        alt: 'Seseorang melakukan aktivitas fisik dan menjaga kebugaran',
        caption: 'Ukuran tubuh perlu dipahami bersama komposisi tubuh dan kondisi kesehatan.',
        position: 'middle',
      },
      points: [
        'Rumus IMT = berat badan (kg) ÷ tinggi badan (m)².',
        'IMT merupakan alat skrining, bukan diagnosis kesehatan.',
        'Usia, pertumbuhan, kehamilan, dan komposisi tubuh perlu dipertimbangkan.',
      ],
    },

    {
      title: '4. Mengapa Perlu Pemeriksaan Tambahan?',
      paragraphs: [
        'Pengukuran berat dan tinggi badan tidak dapat menjelaskan semua kondisi tubuh. Karena itu, tenaga kesehatan dapat menggunakan pemeriksaan tambahan sesuai kebutuhan.',
        'Pemeriksaan biokimia dapat membantu mengetahui kondisi tertentu, misalnya kadar hemoglobin untuk membantu menilai kemungkinan anemia. Pemeriksaan klinis dapat melihat tanda fisik, keluhan, dan riwayat penyakit. Sementara itu, wawancara makanan membantu mengetahui apakah seseorang mendapatkan zat gizi yang dibutuhkan.',
        'Hasil pemeriksaan juga harus dibaca dengan hati-hati. Penyakit, peradangan, kondisi cairan tubuh, dan faktor lainnya dapat memengaruhi hasil. Tidak ada satu hasil pemeriksaan yang selalu bisa menjelaskan seluruh status gizi seseorang.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1200&q=80',
        alt: 'Pemeriksaan sampel darah di laboratorium',
        caption: 'Pemeriksaan laboratorium dapat memberikan informasi tambahan tentang kondisi tubuh.',
        position: 'middle',
      },
    },

    {
      title: '5. Apa Perbedaan Skrining dan Diagnosis?',
      paragraphs: [
        'Skrining adalah pemeriksaan awal untuk menemukan seseorang yang mungkin memiliki risiko masalah gizi atau kesehatan. Tujuannya adalah menentukan siapa yang membutuhkan pemeriksaan lebih lanjut.',
        'Diagnosis adalah penilaian yang lebih lengkap untuk menentukan kondisi seseorang berdasarkan informasi dan pemeriksaan yang sesuai. Hasil skrining yang menunjukkan risiko belum berarti seseorang pasti mengalami penyakit atau masalah gizi.',
        'Misalnya, hasil IMT dapat menunjukkan bahwa seseorang perlu diperiksa lebih lanjut. Namun, tenaga kesehatan tetap perlu mempertimbangkan usia, riwayat kesehatan, pemeriksaan fisik, dan informasi lainnya sebelum membuat kesimpulan.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1666214280557-f1b5022eb634?w=1200&q=80',
        alt: 'Tenaga kesehatan berkonsultasi dengan pasien',
        caption: 'Hasil skrining dapat menjadi langkah awal menuju pemeriksaan yang lebih lengkap.',
        position: 'middle',
      },
      points: [
        'Skrining: mencari kemungkinan adanya risiko.',
        'Diagnosis: menentukan kondisi berdasarkan penilaian lebih lengkap.',
        'Hasil skrining bukan keputusan akhir tentang kesehatan seseorang.',
      ],
    },

    {
      title: '6. Mengapa Hasil Harus Dilihat Secara Menyeluruh?',
      paragraphs: [
        'Setiap orang memiliki usia, aktivitas, kondisi kesehatan, dan kebutuhan zat gizi yang berbeda. Karena itu, hasil pengukuran harus disesuaikan dengan keadaan individu.',
        'Pengukuran juga sebaiknya dilakukan dengan alat dan cara yang konsisten. Misalnya, berat badan dapat berubah karena kondisi cairan tubuh. Perubahan dari waktu ke waktu sering memberikan informasi lebih baik daripada hanya melihat satu hasil pengukuran.',
        'Status gizi bukan ukuran nilai diri seseorang. Tujuan penilaian adalah memahami kondisi tubuh dan menentukan dukungan yang sesuai, bukan menghakimi bentuk tubuh atau kebiasaan makan seseorang.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=1200&q=80',
        alt: 'Tenaga kesehatan memberikan konsultasi kesehatan',
        caption: 'Hasil penilaian perlu dipahami berdasarkan kondisi dan kebutuhan setiap individu.',
        position: 'middle',
      },
    },
    {
      title: "7. Perbedaan asupan dan status gizi dalam penelitian",
      paragraphs: [
        "FAO (2018, hlm. 3) menempatkan penilaian makanan sebagai satu dari empat pendekatan penilaian status gizi, bersama antropometri, biokimia dan klinis. Keempatnya memberikan jenis informasi berbeda.",
        "Recall dan FFQ mengukur atau memperkirakan asupan. Hasilnya tidak otomatis mendiagnosis status gizi. Peneliti harus menentukan apakah hasil penelitiannya berupa indikator konsumsi, ukuran tubuh, penanda biokimia, atau penilaian klinis.",
        "Pada survei populasi, definisi indikator dan prosedur pengukuran perlu ditetapkan sebelum analisis. WHO (2006, hlm. 15–18 dan 51–58) membahas definisi kondisi kesehatan, kesalahan pengukuran dan validitas.",
      ],
    },
    {
      title: "8. Penerapan tesis S2: dari asupan menuju status gizi",
      paragraphs: [
        "Tesis Ivo Yuliana (2026) berfokus pada waktu caregiving, asupan makanan dan perilaku hidup. Tabel 1 melaporkan konsumsi kelompok pangan dan energi, sedangkan Tabel 2–4 melaporkan aktivitas dan perilaku gaya hidup. Tabel tersebut tidak menyajikan diagnosis malnutrisi sebagai outcome.",
        "FFQ menggambarkan estimasi makanan yang masuk ke tubuh. Status gizi menggambarkan kondisi tubuh. Dua orang dengan konsumsi yang serupa dapat memiliki kondisi berbeda karena kebutuhan, penyakit, penyerapan, obat atau aktivitas yang berbeda (FAO, 2018, hlm. 3).",
        "Pengembangan S3 (usulan): apabila ingin mempelajari status gizi caregiver, definisikan outcome baru secara eksplisit, misalnya perubahan berat badan atau indikator antropometri yang sesuai. Apabila menilai komposisi tubuh atau status mikronutrien, gunakan ukuran yang sesuai dan hindari menyamakan satu indikator dengan diagnosis seluruh status gizi.",
      ],
    },
  ],

  example:
    "Contoh ilustratif: dua caregiver memiliki IMT yang sama dan frekuensi makan yang mirip, tetapi perubahan berat badan, massa otot atau kondisi kesehatannya berbeda. Peneliti tidak dapat menyatakan status gizi keduanya sama hanya berdasarkan IMT dan FFQ.",

  takeaways: [
    'Status gizi menggambarkan keadaan tubuh berdasarkan asupan, kebutuhan, dan penggunaan zat gizi.',
    'ABCD adalah empat kelompok informasi untuk menilai status gizi: antropometri, biokimia, klinis, dan dietary.',
    'IMT membantu skrining, tetapi tidak dapat menjelaskan seluruh kondisi tubuh.',
    'Skrining bukan diagnosis. Hasil yang menunjukkan risiko perlu dinilai lebih lanjut.',
    'Penilaian status gizi harus mempertimbangkan kondisi individu secara menyeluruh.',
    "Tesis S2 tidak menetapkan status gizi klinis caregiver; penelitian lanjutan memerlukan outcome dan instrumen tambahan.",
  ],

  references: [
    {
      title: "Dietary Assessment (2018) — Empat pendekatan penilaian gizi, hlm. 3",
      author: "FAO",
      url: "https://www.fao.org/3/i9940en/I9940EN.pdf#page=21",
    },
    {
      title: "Basic Epidemiology, edisi 2 (2006) — Definisi indikator kesehatan dan error pengukuran, hlm. 15–18, 51–58",
      author: "R. Bonita, R. Beaglehole, T. Kjellström (WHO)",
      url: "https://iris.who.int/bitstream/handle/10665/43541/9241547073_eng.pdf?sequence=1#page=28",
    },
    {
      title: 'Nutrition Assessment',
      author: 'Food and Agriculture Organization (FAO)',
      url: 'https://www.fao.org/nutrition/assessment/en/',
    },
    {
      title: 'Obesity and Overweight',
      author: 'World Health Organization (WHO)',
      url: 'https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight',
    },
  ],
}

export default lesson
