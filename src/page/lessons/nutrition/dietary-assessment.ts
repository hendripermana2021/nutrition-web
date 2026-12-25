
import type { CoreLesson } from '../lessonTypes'

// Dasar pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Usulan S3 bersifat hipotesis, bukan hasil tesis atau kesimpulan kausal.

const lesson: CoreLesson = {
  topic: 'Dietary Assessment',
  title: 'Penilaian Asupan Makanan',
  englishTitle: 'Dietary Assessment',

  coverImage: {
    src: 'https://www.devdiscourse.com/img?format=jpeg&imageUrl=https%3A%2F%2Fdevdiscourse.blob.core.windows.net%2Fdevnews%2F24_04_2026_09_45_30_7134736.png&width=920',
    alt: 'Ahli gizi sedang melakukan konsultasi penilaian makanan',
    caption: 'Penilaian asupan makanan membantu memahami kebiasaan makan seseorang.',
  },

  introduction:
    'Penilaian asupan makanan adalah cara sistematis untuk mengumpulkan informasi tentang apa, kapan, dan seberapa banyak seseorang makan atau minum. Informasi ini membantu menggambarkan kebiasaan, mengevaluasi kecukupan zat gizi, dan merancang penelitian atau pendampingan. Tidak ada satu metode yang sempurna untuk semua tujuan.',

  objectives: [
    'Membedakan metode penilaian asupan yang umum digunakan.',
    'Mengenali kelebihan, keterbatasan, dan sumber kesalahan dalam data makanan.',
    'Memahami mengapa metode dan rentang waktu harus sesuai dengan pertanyaan penilaian.',
    "Menjelaskan cara pengukuran FFQ pada tesis S2 dan memilih instrumen yang cocok untuk penelitian lanjutan.",
  ],

  analogy:
    "Recall 24 jam seperti mengingat foto kemarin. FFQ seperti merangkum album selama periode tertentu. Food record seperti menulis buku harian saat kejadian berlangsung. Ketiganya membantu melihat pola makan, tetapi masing-masing bisa melewatkan informasi.",

  sections: [
    {
      title: 'Metode yang sering digunakan',
      paragraphs: [
        'Wawancara ingatan makan 24 jam meminta responden menceritakan semua makanan dan minuman pada hari sebelumnya, sering kali dengan pertanyaan penelusuran tentang waktu, bahan, cara memasak, dan jumlah. Metode ini cukup rinci untuk satu hari, tetapi satu hari belum tentu mewakili kebiasaan jangka panjang.',
        'Catatan makanan meminta seseorang mencatat konsumsi saat atau segera setelah makan selama beberapa hari. Catatan dapat memuat detail, tetapi dapat mengubah perilaku makan dan membebani responden. Kuesioner frekuensi makanan menanyakan seberapa sering kelompok makanan dikonsumsi selama periode tertentu; metode ini berguna untuk pola jangka panjang, tetapi frekuensi dan porsi sering sulit diingat secara tepat.',
        'Penimbangan makanan atau pengamatan langsung dapat memberikan ukuran lebih terperinci dalam situasi tertentu, tetapi memerlukan sumber daya, dapat mengubah perilaku, dan belum tentu mencerminkan pola keseharian. Biomarker dapat menjadi pembanding atau pelengkap untuk asupan tertentu, tetapi bukan metode yang mencatat semua makanan yang dikonsumsi.',
      ],
      image: {
        src: 'https://287524.fs1.hubspotusercontent-na1.net/hubfs/287524/01.UNITEC/2024/09/nutricion-s-2.jpg',
        alt: 'Petugas mengukur berat makanan menggunakan timbangan digital',
        caption: 'Berbagai metode dapat digunakan untuk mengukur dan memperkirakan asupan makanan.',
        position: 'middle',
      },
    },

    {
      title: 'Bagian penting saat mengumpulkan data',
      paragraphs: [
        'Pencatatan yang baik menguraikan makanan campuran menjadi bahan dan cara pengolahan bila memungkinkan. Pewawancara dapat menggunakan ukuran rumah tangga, foto porsi, alat bantu ukuran, atau contoh wadah agar perkiraan lebih konsisten. Merek, fortifikasi, tambahan gula, minyak, saus, camilan, minuman, dan sisa makanan dapat mengubah estimasi asupan.',
        'Wawancara recall dapat memakai beberapa tahap (multiple-pass): mulai dari daftar makanan, tanyakan makanan yang mungkin terlupa, periksa waktu dan rincian porsi, lalu lakukan pemeriksaan akhir. Hari kerja dan akhir pekan mungkin berbeda. Pada banyak tujuan penelitian, pengukuran berulang pada hari yang tidak berurutan lebih informatif daripada satu kali pengukuran. Pemilihan hari perlu mengikuti tujuan dan mempertimbangkan variasi musiman atau hari khusus.',
      ],
      image: {
        src: 'https://www.nutriciologiya.com/upload/webp/52a/6q1rf3h41xld1zlwufkrkrrgkftl1bvq.webp',
        alt: 'Seseorang sedang mencatat makanan dalam buku catatan',
        caption: 'Catatan makanan membantu merekam jenis makanan dan minuman yang dikonsumsi.',
        position: 'middle',
      },
    },

    {
      title: 'Sumber kesalahan dan bias',
      paragraphs: [
        'Orang dapat lupa, salah memperkirakan ukuran porsi, tidak melaporkan makanan tertentu, atau mengubah jawaban karena ingin terlihat sesuai harapan sosial. Kesalahan juga dapat muncul dari basis data komposisi pangan yang tidak cocok dengan resep lokal, variasi resep, atau ketidakakuratan alat ukur.',
        'Kesalahan acak membuat nilai berubah-ubah, sedangkan kesalahan sistematis secara konsisten menggeser hasil ke arah tertentu. Keduanya dapat mengaburkan hubungan antara asupan dan kesehatan. Reproducibility menilai konsistensi saat pengukuran diulang, sedangkan validity menilai sejauh mana instrumen mengukur asupan yang dimaksud. Instrumen yang konsisten belum tentu valid. Karena itu, data asupan perlu ditafsirkan bersama konteks, kualitas pengukuran, dan tujuan analisis.',
      ],
      image: {
        src: 'https://cdn.slism.jp/calorie/foodImages/204348-3.jpg',
        alt: 'Makanan di atas timbangan digital untuk mengukur berat porsi',
        caption: 'Perkiraan ukuran porsi yang kurang tepat dapat memengaruhi hasil penilaian asupan.',
        position: 'middle',
      },
    },

    {
      title: 'Memilih metode sesuai pertanyaan',
      paragraphs: [
        'Jika pertanyaannya adalah “apa yang dikonsumsi kemarin?”, ingatan 24 jam mungkin sesuai. Jika yang dicari adalah frekuensi kebiasaan selama berbulan-bulan, kuesioner frekuensi mungkin lebih relevan. Jika ingin mengukur asupan zat gizi tertentu secara presisi, peneliti mungkin perlu menggabungkan metode, pengulangan, dan alat analisis yang tervalidasi.',
        'Penilaian asupan bukan tes untuk menghakimi seseorang. Data sebaiknya dikumpulkan dengan persetujuan, menjaga privasi, menggunakan bahasa yang tidak menyalahkan, serta mempertimbangkan budaya dan ketersediaan pangan.',
      ],
      image: {
        src: 'https://www.frontiersin.org/files/Articles/1505606/fnut-11-1505606-HTML/image_m/fnut-11-1505606-g006.jpg',
        alt: 'Serangkaian contoh porsi makanan dengan ukuran berbeda',
        caption: 'Alat bantu visual porsi dapat membantu memperkirakan jumlah makanan yang dikonsumsi.',
        position: 'middle',
      },
    },
    {
      title: "5. Metode langsung dan tidak langsung",
      paragraphs: [
        "FAO (2018, hlm. 3–10) membedakan metode tidak langsung, seperti neraca pangan nasional (Food Balance Sheets/FBS) dan survei konsumsi serta pengeluaran rumah tangga (HCES), dari metode langsung yang mengumpulkan informasi dari individu. Ketersediaan pangan nasional atau rumah tangga tidak sama dengan asupan orang tertentu.",
        "Metode langsung retrospektif menanyakan konsumsi yang telah terjadi: FFQ, recall 24 jam dan dietary history. Metode prospektif mencatat konsumsi saat terjadi: estimated food record, weighed food record, serta duplicate meal (mengumpulkan duplikat makanan untuk analisis).",
      ],
      points: [
        "Retrospektif: menanyakan makanan yang sudah dikonsumsi.",
        "Prospektif: mencatat atau mengambil contoh makanan saat konsumsi.",
        "Tidak langsung: data ketersediaan atau konsumsi pada tingkat nasional/rumah tangga.",
      ],
    },
    {
      title: "6. Dari data makanan menjadi asupan zat gizi",
      paragraphs: [
        "Data makanan perlu dicocokkan dengan tabel komposisi pangan yang relevan, termasuk satuan porsi dan bagian yang dapat dimakan. Untuk makanan campuran, resep dan jumlah bahan membantu memperkirakan kontribusi masing-masing bahan.",
        "Langkah sederhana: catat jenis makanan, perkirakan gram yang dikonsumsi, cocokkan komposisinya per 100 gram, lalu jumlahkan estimasi zat gizi setiap makanan. Contoh ini merupakan proses pengolahan data, bukan anjuran jumlah makanan.",
        "FAO (2018, hlm. 63–76) membahas sumber kesalahan ukuran porsi, komposisi pangan, validitas dan kontrol mutu. Gunakan instrumen yang sesuai populasi, prosedur konsisten, latihan pewawancara dan uji coba.",
      ],
    },
    {
      title: "7. Penerapan pada penelitian perempuan usia lanjut",
      paragraphs: [
        "Contoh rancangan: jika penelitian ingin mempelajari hubungan waktu caregiving dengan kebiasaan makan dan aktivitas fisik, tentukan terlebih dahulu hasil yang akan diukur. FFQ dapat digunakan untuk frekuensi konsumsi dalam periode tertentu; recall berulang dapat membantu memperkirakan asupan. Pilih instrumen yang telah sesuai atau divalidasi untuk populasi penelitian.",
        "Pengukuran satu kali dapat membantu memperkirakan rata-rata kelompok jika hari pengukuran terwakili dan sampel memadai, tetapi bukan gambaran asupan biasa setiap orang. Estimasi distribusi asupan biasa memerlukan pengukuran ulang dan metode analisis yang sesuai (FAO, 2018, hlm. 79–85).",
        "Bila menggunakan desain potong lintang, hasil menunjukkan hubungan pada periode pengamatan, bukan bukti bahwa caregiving menyebabkan perubahan pola makan. Pertimbangkan usia, kondisi kesehatan dan faktor sosial sebagai calon perancu berdasarkan kerangka kausal (WHO, 2006, hlm. 44 dan 51–58).",
      ],
    },
    {
      title: "8. Studi kasus tesis S2: dua cara mengukur diet",
      paragraphs: [
        "Studi 1 menggunakan data Toon Health Study tahun 2015–2018 pada 514 perempuan Jepang usia ≥60 tahun. Waktu caregiving dilaporkan sendiri dan dikelompokkan menjadi non-caregiver, <7 jam/minggu dan ≥7 jam/minggu. FFQ menanyakan jumlah dan frekuensi konsumsi selama satu minggu; dietisien terlatih memeriksa kelengkapan dan ketepatan pengisian (Ivo Yuliana, 2026, Metode Studi 1).",
        "Studi 2 menggunakan survei daring Januari–Februari 2025 terhadap 1.168 orang berusia 21–69 tahun. Kuesioner menilai perilaku makan, seperti melewatkan sarapan, makan malam larut dan konsumsi makanan instan. Survei ini tidak menyediakan jumlah asupan zat gizi atau aktivitas fisik kuantitatif seperti Studi 1 (Metode dan Diskusi Studi 2).",
        "FAO (2018, bab 2–4) menekankan bahwa instrumen dipilih sesuai tujuan, populasi, periode rujukan, validitas dan sumber daya. Pemeriksaan oleh dietisien membantu mutu pengisian, tetapi tidak menghilangkan seluruh kesalahan ingatan, porsi atau pelaporan.",
        "Pengembangan S3 (usulan): validasi FFQ untuk populasi caregiver dengan metode pembanding yang sesuai, misalnya recall berulang pada hari yang berbeda. Pertimbangkan perubahan asupan antarhari, kesalahan pengukuran yang berkorelasi, serta beban responden.",
      ],
    },
  ],

  example:
    "Contoh ilustratif: seorang caregiver menjawab sering makan makanan instan. Jawaban itu menggambarkan frekuensi perilaku, tetapi belum memberi jumlah gram, energi atau natrium yang dikonsumsi. FFQ yang memuat porsi atau recall terperinci dapat membantu menjawab pertanyaan kuantitatif yang berbeda.",

  takeaways: [
    'Recall 24 jam, catatan makan, kuesioner frekuensi, penimbangan, dan biomarker menjawab pertanyaan yang berbeda.',
    'Ingatan, perkiraan porsi, perubahan perilaku, dan basis data pangan dapat menimbulkan kesalahan.',
    'Satu pengukuran tidak cukup untuk memperkirakan asupan biasa individu; kebutuhan pengulangan bergantung pada tujuan penelitian.',
    "FFQ kuantitatif Studi 1 dan pertanyaan perilaku Studi 2 mengukur aspek diet yang berbeda; hasilnya tidak dapat dipertukarkan.",
  ],

  references: [
    {
      title: "Dietary Assessment (2018) — Klasifikasi metode, hlm. 3–10",
      author: "FAO",
      url: "https://www.fao.org/3/i9940en/I9940EN.pdf#page=21",
    },
    {
      title: "Dietary Assessment (2018) — FFQ, recall, dietary history, food records dan duplicate meal, hlm. 10–38",
      author: "FAO",
      url: "https://www.fao.org/3/i9940en/I9940EN.pdf#page=28",
    },
    {
      title: "Dietary Assessment (2018) — Variasi, porsi, data komposisi, kesalahan dan validitas, hlm. 59–76",
      author: "FAO",
      url: "https://www.fao.org/3/i9940en/I9940EN.pdf#page=77",
    },
    {
      title: "Dietary Assessment (2018) — Pemilihan metode dan desain studi, hlm. 79–85; Tabel 14–16",
      author: "FAO",
      url: "https://www.fao.org/3/i9940en/I9940EN.pdf#page=97",
    },
    {
      title: "Basic Epidemiology, edisi 2 (2006) — Studi potong lintang, bias, perancu dan validitas, hlm. 44, 51–58",
      author: "R. Bonita, R. Beaglehole, T. Kjellström (WHO)",
      url: "https://iris.who.int/bitstream/handle/10665/43541/9241547073_eng.pdf?sequence=1#page=57",
    },
  ],
}

export default lesson
