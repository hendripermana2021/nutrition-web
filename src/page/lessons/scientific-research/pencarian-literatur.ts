
import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Pencarian Literatur Ilmiah',
  englishTitle: 'Scientific Literature Search',

  introduction:
    'Bayangkan kamu ingin mengetahui apakah waktu yang digunakan untuk merawat anggota keluarga berhubungan dengan kebiasaan makan perempuan lanjut usia. Ketika mengetik pertanyaan tersebut di internet, kamu mungkin menemukan ribuan artikel. Sebagian relevan, sebagian tidak berkaitan, dan sebagian lainnya belum tentu dapat dipercaya. Scientific Literature Search adalah proses mencari bukti ilmiah secara terencana menggunakan kata kunci, basis data, dan strategi penyaringan yang sesuai. Tujuannya bukan sekadar mengumpulkan banyak artikel, melainkan menemukan bukti yang relevan, dapat dipercaya, dan mampu membantu menjawab pertanyaan penelitian.',

  objectives: [
    'Memahami fungsi pencarian literatur dalam penelitian.',
    'Mengenali berbagai basis data ilmiah.',
    'Mengubah pertanyaan penelitian menjadi konsep pencarian.',
    'Menggunakan kerangka PICO dan PECO.',
    'Menentukan kata kunci, sinonim, dan istilah terkontrol.',
    'Memahami operator Boolean AND, OR, dan NOT.',
    'Menggunakan phrase searching dan truncation.',
    'Menyusun strategi pencarian menggunakan PubMed.',
    'Melakukan screening dan deduplikasi artikel.',
    'Mendokumentasikan proses pencarian agar dapat direplikasi.',
    'Menggunakan hasil pencarian untuk menemukan research gap.',
    "Menyusun strategi pencarian reproducible untuk pertanyaan tentang waktu caregiving, diet dan aktivitas, beserta kriteria seleksi.",
  ],

  analogy:
    "Mencari literatur seperti mencari buku di perpustakaan besar: tulis topik yang dicari, siapkan kata yang bermakna sama, gunakan kategori dan catat rak yang diperiksa. Tidak cukup mengambil buku pertama yang mendukung dugaan kita.",

  map: [
    'Tentukan pertanyaan penelitian',
    'Identifikasi konsep utama',
    'Kumpulkan kata kunci dan sinonim',
    'Pilih database ilmiah',
    'Bangun Boolean query',
    'Uji dan perbaiki pencarian',
    'Screening dan deduplikasi',
    'Dokumentasikan hasil',
  ],

  formula: `(
  Concept A: synonym 1 OR synonym 2 OR synonym 3
)
AND
(
  Concept B: synonym 1 OR synonym 2 OR synonym 3
)

Contoh:

(caregiving OR caregiver OR informal care)
AND
(dietary habits OR dietary diversity OR food intake)
AND
(older adults OR elderly OR older women)`,

  sections: [
    [
      "Jembatan ke tesis S2 — ubah topik menjadi konsep penelusuran",
      "Tesis membahas informal caregiving time, dietary habits dan lifestyles di Jepang. Untuk S3, contoh PECO: Population = orang dewasa lanjut usia; Exposure = durasi atau perubahan caregiving; Comparator = tanpa care atau durasi lebih rendah; Outcome = kebiasaan makan atau aktivitas fisik. Ini pertanyaan usulan, belum protokol.",
      "Kelompok konsep A: caregiver, caregiving, informal care, family care. Kelompok B1: diet, dietary habits, food intake, breakfast, meal timing. Kelompok B2: physical activity, exercise, walking. Cari A AND (B1 OR B2), atau A AND B1 dan A AND B2 secara terpisah; sinonim dihubungkan OR.",
      "Japan atau older adults dapat dijadikan blok fokus sesudah penelusuran luas. Jangan mewajibkan negara, usia, durasi, outcome, dan desain dalam satu kueri awal jika berisiko melewatkan artikel relevan. Kriteria inklusi tetap diperiksa pada judul, abstrak dan full text.",
      "WHO Basic Epidemiology bab 3 membantu klasifikasi desain; FAO Dietary Assessment §3.6–3.9 membantu memilih istilah pengukuran dan instrumen. Pilih database sesuai cakupan; PubMed untuk biomedis, basis lain untuk ilmu sosial/gerontologi bila tersedia; catat tanggal, database, exact query, filter, hasil, ekspor dan duplikasi."
    ],
    [
      "Latihan S3 — bangun search log, bukan klaim “semua artikel”",
      "Mulai dengan dua artikel referensi tesis: Hiyoshi et al. (2023; PMID 36930838) tentang perubahan perilaku kesehatan pada repeated survey Eropa dan Lim et al. (2020; PMID 32215356) tentang stress dan diet pada perempuan caregiver–anak di Detroit. Keduanya berbeda paparan/populasi; ini seed articles, bukan hasil screening sistematis.",
      "Uji apakah kueri luas menangkap artikel yang relevan sebagai pemeriksaan sensitivitas awal. Jika tidak, telaah sinonim, indexing dan kriteria. Seed yang konteksnya tidak sesuai boleh tetap menjadi literatur latar, bukan studi inklusi utama.",
      "Kriteria awal: studi manusia, informal caregiver, paparan durasi/intensitas atau status caregiving dengan outcome diet/aktivitas yang terdefinisi; desain dan batas tahun/bahasa ditentukan berdasarkan pertanyaan, bukan berdasarkan hasil signifikan.",
      "Catat exact query dan N hasil pada saat benar-benar dijalankan. Lakukan deduplikasi lalu screening judul/abstrak dan full text, catat alasan eksklusi. Referensi yang belum diverifikasi jangan dianggap bukti. Lembar log praktik tersedia di academic-practice/worksheet.md.",
      "Jawaban: penelitian S3 bisa fokus Jepang, tetapi pencarian global juga berguna untuk membandingkan mekanisme, ukuran dan konteks. Jangan membuat angka jumlah temuan atau PRISMA tanpa pencarian sendiri."
    ],
    [
      'Apa Itu Scientific Literature Search?',

      'Scientific literature search adalah kegiatan mencari artikel, laporan, dan sumber ilmiah yang relevan dengan pertanyaan penelitian menggunakan strategi yang direncanakan. Pencarian yang baik membantu peneliti mengetahui apa yang sudah diketahui dan apa yang masih belum pasti.',

      `Contoh:

Research Topic:
Caregiving time and dietary habits among older women.

Pertanyaan yang ingin diketahui:

Apakah waktu merawat anggota keluarga berhubungan dengan kebiasaan makan perempuan lanjut usia?

Untuk menjawabnya, peneliti dapat mencari artikel mengenai:

- Caregiving.
- Caregiving duration.
- Dietary habits.
- Dietary diversity.
- Older adults.
- Physical activity.

Literatur yang ditemukan dapat digunakan untuk:

1. Memahami teori penelitian.
2. Menemukan research gap.
3. Menentukan variabel penelitian.
4. Memilih instrumen pengukuran.
5. Menentukan metode analisis.
6. Membandingkan hasil penelitian.

Analogi:

Sebelum membangun rumah, kita mempelajari rancangan bangunan yang sudah pernah dibuat.

Sebelum melakukan penelitian, kita mempelajari bukti ilmiah yang sudah tersedia.`,
    ],

    [
      'Literature Search dan Literature Review',

      'Literature search merupakan proses menemukan sumber ilmiah. Literature review merupakan proses membaca, mengevaluasi, membandingkan, dan menyintesis sumber yang ditemukan.',

      `LITERATURE SEARCH

Kegiatan:

Mencari artikel tentang caregiving dan dietary habits.

Hasil:

Daftar artikel yang berpotensi relevan.

LITERATURE REVIEW

Kegiatan:

Membaca artikel, membandingkan hasil, menilai keterbatasan, dan menemukan pola.

Hasil:

Pemahaman tentang pengetahuan yang tersedia.

Analogi:

Literature search seperti mengumpulkan bahan makanan di pasar.

Literature review seperti memilih, membersihkan, dan mengolah bahan tersebut menjadi sebuah hidangan.

Mengumpulkan 100 artikel belum berarti melakukan literature review.

Peneliti harus memahami dan menghubungkan isi artikel tersebut.`,
    ],

    [
      'Mengenal Database Ilmiah',

      'Database ilmiah menyediakan kumpulan catatan publikasi yang dapat dicari. Setiap database memiliki cakupan bidang, sistem pengindeksan, akses, dan aturan pencarian yang berbeda.',

      `PUBMED

Fokus:
Kedokteran, kesehatan, epidemiologi, biomedis, dan bidang terkait.

Kegunaan:
Mencari artikel mengenai nutritional epidemiology, kesehatan lansia, dan caregiving.

SCOPUS

Fokus:
Berbagai disiplin ilmu.

Kegunaan:
Menemukan artikel lintas disiplin dan menelusuri hubungan sitasi.

WEB OF SCIENCE

Fokus:
Berbagai bidang penelitian.

Kegunaan:
Pencarian literatur dan penelusuran sitasi.

EMBASE

Fokus:
Biomedis, obat-obatan, dan kesehatan.

Kegunaan:
Pencarian literatur kesehatan yang lebih luas sesuai kebutuhan.

CINAHL

Fokus:
Keperawatan dan profesi kesehatan terkait.

Kegunaan:
Penelitian tentang caregiving dan pelayanan kesehatan.

COCHRANE LIBRARY

Fokus:
Sintesis bukti kesehatan dan studi intervensi.

GOOGLE SCHOLAR

Kegunaan:
Pencarian akademik tambahan dan penelusuran sitasi.

Analogi:

Setiap database seperti perpustakaan yang memiliki koleksi berbeda.

Jika satu perpustakaan tidak memiliki buku yang dibutuhkan, perpustakaan lain mungkin memilikinya.

Tidak semua artikel dalam database menyediakan teks lengkap secara gratis. Beberapa database memerlukan akses institusi.`,
    ],

    [
      'Mengubah Research Question Menjadi Konsep',

      'Pertanyaan penelitian yang panjang perlu dipecah menjadi beberapa konsep utama sebelum dijadikan query pencarian. Langkah ini membantu menghindari pencarian menggunakan satu kalimat yang terlalu spesifik.',

      `Research Question:

"Is caregiving time associated with dietary habits and physical activity among older women?"

Konsep utama:

POPULATION

Older women.

EXPOSURE

Caregiving time.

OUTCOME 1

Dietary habits.

OUTCOME 2

Physical activity.

Jika pertanyaan lengkap langsung dimasukkan sebagai satu frasa, banyak artikel relevan mungkin tidak ditemukan karena menggunakan susunan kata yang berbeda.

Pendekatan yang lebih baik:

Cari setiap konsep menggunakan beberapa istilah.

Analogi:

Jika ingin mencari resep nasi goreng ayam, kita dapat memecahnya menjadi:

- Nasi.
- Ayam.
- Metode memasak.

Dengan cara serupa, pertanyaan penelitian dipecah menjadi bagian yang lebih mudah dicari.

Tidak semua konsep harus dipaksakan masuk ke query awal.`,
    ],

    [
      'PICO Framework',

      'PICO membantu menyusun pertanyaan penelitian yang terutama berkaitan dengan intervensi dan perbandingan hasil.',

      `P — Population

Siapa yang diteliti?

Contoh:
Older adults.

I — Intervention

Intervensi apa yang diberikan?

Contoh:
Nutrition education.

C — Comparison

Apa kelompok pembandingnya?

Contoh:
Usual care.

O — Outcome

Apa hasil yang diukur?

Contoh:
Dietary diversity.

Research Question:

"Does nutrition education improve dietary diversity among older adults compared with usual care?"

Analogi:

Bayangkan dua kelompok tanaman.

Population:
Tanaman yang diteliti.

Intervention:
Pupuk baru.

Comparison:
Pupuk biasa.

Outcome:
Pertumbuhan tanaman.

PICO membantu menentukan informasi utama yang ingin dicari.

Tidak selalu semua komponen PICO harus dimasukkan ke query pencarian.`,
    ],

    [
      'PECO Framework',

      'PECO merupakan kerangka yang berguna untuk pertanyaan epidemiologi observasional. Exposure menggantikan intervention karena peneliti mengamati paparan, bukan memberikan perlakuan.',

      `P — Population

Older women.

E — Exposure

Longer caregiving time.

C — Comparison

Shorter caregiving time.

O — Outcome

Dietary habits and physical activity.

Research Question:

"Among older women, is longer caregiving time associated with dietary habits and physical activity compared with shorter caregiving time?"

Jika caregiving time dianalisis sebagai variabel kontinu, perbandingan juga dapat dinyatakan sebagai setiap tambahan satu jam, tanpa membagi peserta menjadi kelompok.

Perbedaan PICO dan PECO:

PICO:
Penelitian yang mengkaji intervensi.

PECO:
Penelitian yang mengkaji paparan.

Untuk topik caregiving time yang bersifat observasional, PECO dapat menjadi kerangka yang sesuai.`,
    ],

    [
      'Keywords dan Synonyms',

      'Artikel yang membahas konsep serupa dapat menggunakan istilah berbeda. Oleh karena itu, peneliti perlu mengembangkan kata kunci, sinonim, variasi ejaan, dan istilah yang berkaitan.',

      `CONCEPT 1 — CAREGIVING

- Caregiving.
- Caregiver.
- Informal care.
- Informal caregiving.
- Family caregiver.
- Caregiving hours.
- Caregiving duration.

CONCEPT 2 — DIETARY HABITS

- Dietary habits.
- Eating habits.
- Dietary patterns.
- Dietary diversity.
- Food intake.
- Dietary intake.
- Diet quality.

CONCEPT 3 — PHYSICAL ACTIVITY

- Physical activity.
- Exercise.
- Walking.
- Physical inactivity.
- Sedentary behavior.

CONCEPT 4 — OLDER ADULTS

- Older adults.
- Elderly.
- Older women.
- Older people.
- Aging.
- Ageing.

Perhatikan:

Istilah dalam satu kelompok tidak selalu memiliki makna yang persis sama.

Misalnya, sedentary behavior bukan sinonim tepat dari physical inactivity.

Istilah yang berkaitan dapat digunakan untuk memperluas pencarian apabila relevan dengan pertanyaan penelitian, lalu dievaluasi pada tahap screening.

Analogi:

Seseorang dapat menyebut kendaraan sebagai mobil, car, atau automobile.

Jika hanya mencari satu istilah, informasi yang menggunakan istilah lain mungkin terlewat.`,
    ],

    [
      'Boolean Operator AND',

      'AND digunakan untuk menghubungkan konsep berbeda. Artikel hasil pencarian harus memenuhi kedua kondisi yang digabungkan.',

      `Contoh:

caregiving AND nutrition

Artikel A:
Caregiving and mental health.
Tidak memenuhi konsep nutrition.

Artikel B:
Nutrition among older adults.
Tidak memenuhi konsep caregiving.

Artikel C:
Nutrition among family caregivers.
Berpotensi memenuhi kedua konsep, bergantung pada istilah pencarian dan pengindeksan.

Secara logika:

A AND B = Irisan antara A dan B.

AND biasanya mempersempit hasil pencarian.

Analogi:

Bayangkan kamu ingin mencari seseorang yang memakai kacamata DAN membawa tas.

Orang yang hanya memakai kacamata tidak memenuhi kedua syarat.

Orang yang memenuhi kedua syarat masuk dalam hasil pencarian.

Gunakan AND untuk menghubungkan konsep utama yang berbeda.`,
    ],

    [
      'Boolean Operator OR',

      'OR digunakan untuk menerima salah satu dari beberapa istilah. Operator ini sering digunakan untuk menggabungkan sinonim dan variasi kata dalam satu kelompok konsep.',

      `Contoh:

elderly OR "older adults" OR "older women"

Artikel A:
Nutritional status among elderly people.

Artikel B:
Physical activity among older adults.

Artikel C:
Dietary habits among older women.

Ketiganya berpotensi ditemukan karena memenuhi setidaknya salah satu istilah.

Secara logika:

A OR B = Gabungan A dan B.

OR biasanya memperluas hasil pencarian.

Analogi:

Kamu mencari buah apel ATAU jeruk.

Keranjang berisi apel, jeruk, atau keduanya memenuhi kondisi pencarian.

OR tidak mengharuskan semua sinonim muncul secara bersamaan.`,
    ],

    [
      'Boolean Operator NOT',

      'NOT digunakan untuk mengecualikan hasil yang memenuhi istilah tertentu. Operator ini perlu digunakan dengan hati-hati karena artikel relevan dapat ikut terhapus.',

      `Contoh:

caregiving NOT children

Tujuan:
Mengurangi artikel mengenai caregiving pada anak.

Masalah:

Sebuah artikel mengenai older caregivers mungkin juga membahas anak-anak atau membandingkan beberapa kelompok usia.

Artikel tersebut dapat ikut terhapus.

Secara logika:

A NOT B = Anggota A yang tidak termasuk B.

Analogi:

Bayangkan kamu ingin mencari film keluarga, tetapi menghapus semua film yang mengandung kata sekolah.

Beberapa film keluarga yang sebenarnya relevan mungkin ikut hilang.

Gunakan NOT hanya setelah memahami istilah yang ingin dikecualikan dan risiko kehilangan penelitian relevan.`,
    ],

    [
      'Menggabungkan AND, OR, dan Parentheses',

      'Tanda kurung digunakan untuk mengelompokkan istilah yang harus diproses bersama. Dengan tanda kurung, hubungan logis antar-konsep menjadi lebih jelas.',

      `Contoh kurang terstruktur:

caregiver OR caregiving AND elderly OR older adults

Masalah:

Pengelompokan konsep tidak jelas.

Contoh lebih terstruktur:

(caregiver OR caregiving)
AND
(elderly OR "older adults")

Kelompok A:
Caregiver atau caregiving.

Kelompok B:
Elderly atau older adults.

Artikel harus memenuhi sedikitnya satu istilah dari masing-masing kelompok.

Contoh lebih lengkap:

(caregiving OR caregiver OR "informal care")
AND
("dietary habits" OR "dietary diversity" OR "dietary intake")
AND
("older adults" OR elderly OR "older women")

Analogi:

Tanda kurung seperti kotak yang digunakan untuk mengelompokkan barang.

Setiap kotak berisi barang yang berkaitan, kemudian beberapa kotak digabungkan untuk memenuhi kebutuhan.

Gunakan tanda kurung agar tidak bergantung pada urutan pemrosesan operator yang dapat berbeda antarplatform.`,
    ],

    [
      'Phrase Searching',

      'Phrase searching menggunakan tanda kutip untuk meminta mesin pencari mengenali beberapa kata sebagai satu frasa. Teknik ini berguna untuk istilah ilmiah yang memiliki lebih dari satu kata.',

      `Contoh:

Tanpa tanda kutip:

physical activity

Dengan tanda kutip:

"physical activity"

Contoh frasa lain:

"dietary diversity"

"caregiving time"

"older women"

"food frequency questionnaire"

Analogi:

Mencari nama seseorang menggunakan nama lengkap dapat memberikan hasil yang lebih spesifik daripada mencari setiap bagian namanya secara terpisah.

Namun, pencarian frasa yang terlalu spesifik dapat melewatkan artikel yang menggunakan variasi susunan kata.

Perlakuan terhadap tanda kutip, pemetaan istilah otomatis, dan indeks frasa bergantung pada database yang digunakan.`,
    ],

    [
      'Truncation dan Wildcard',

      'Truncation digunakan untuk menemukan variasi kata berdasarkan akar katanya. Wildcard membantu mencari variasi karakter atau bentuk kata tertentu.',

      `Contoh penggunaan asterisk di PubMed:

caregiv*

Dapat membantu menemukan bentuk seperti:

- caregiving
- caregiver
- caregivers

Contoh:

nutrition*

Dapat membantu menemukan variasi yang dimulai dengan nutrition.

Contoh pencarian:

caregiv* AND "older adults"

Analogi:

Bayangkan sebuah pohon kata.

Akar katanya sama, tetapi memiliki beberapa cabang dengan akhiran berbeda.

Truncation membantu mencari beberapa cabang sekaligus.

Gunakan akar kata yang cukup spesifik agar tidak menghasilkan terlalu banyak istilah yang tidak relevan.

Pada PubMed, diperlukan sedikitnya empat karakter sebelum wildcard pertama. Wildcard juga dapat mengubah perilaku pemetaan istilah otomatis.

Sintaks wildcard tidak selalu sama pada semua database.`,
    ],

    [
      'MeSH — Medical Subject Headings',

      'MeSH adalah kosakata terkontrol yang digunakan dalam pengindeksan literatur biomedis. Istilah terkontrol membantu peneliti menemukan artikel berdasarkan konsep, meskipun artikel menggunakan pilihan kata yang berbeda.',

      `Contoh konsep:

Aged.

Caregivers.

Exercise.

Analogi:

Di perpustakaan, dua buku menggunakan judul yang berbeda.

Buku A:
Healthy Living for Older People.

Buku B:
Health in the Elderly.

Keduanya dapat ditempatkan dalam kategori subjek yang sama.

MeSH bekerja dengan prinsip pengelompokan konsep yang serupa.

Contoh pencarian PubMed:

"Caregivers"[MeSH Terms]

OR

caregiv*[Title/Abstract]

Pendekatan ini menggabungkan:

Controlled vocabulary:
Caregivers.

Free-text keywords:
Variasi kata caregiver dan caregiving pada judul atau abstrak.

Jangan hanya bergantung pada MeSH karena sebagian catatan, termasuk artikel baru atau jenis publikasi tertentu, mungkin belum memiliki pengindeksan MeSH yang diperlukan.

Periksa istilah dan cakupannya dalam MeSH Database sebelum digunakan.`,
    ],

    [
      'Menggunakan Field Tags di PubMed',

      'Field tags digunakan untuk membatasi pencarian pada bidang tertentu dari sebuah catatan, misalnya judul, abstrak, penulis, atau istilah MeSH.',

      `Contoh:

[tiab]
Title/Abstract.

caregiv*[tiab]

[ti]
Title.

"physical activity"[ti]

[mh]
MeSH Terms.

"Caregivers"[mh]

[au]
Author.

Smith J[au]

Contoh query:

("Caregivers"[mh] OR caregiv*[tiab])
AND
("dietary habits"[tiab] OR "dietary diversity"[tiab])

Analogi:

Field tags seperti menentukan laci tertentu di lemari arsip.

Kamu dapat mencari berdasarkan judul, nama penulis, atau kategori subjek.

Pembatasan bidang dapat meningkatkan relevansi, tetapi juga dapat melewatkan informasi yang tersedia pada bidang lain.

Periksa Search Details di PubMed untuk memahami bagaimana query diterjemahkan.`,
    ],

    [
      'Membangun Strategi Pencarian Secara Bertahap',

      'Strategi pencarian biasanya perlu diuji dan diperbaiki. Peneliti dapat memulai dari konsep utama, melihat hasilnya, lalu menambahkan istilah atau pembatas yang relevan.',

      `LANGKAH 1 — Exposure

("Caregivers"[mh] OR caregiv*[tiab])

LANGKAH 2 — Tambahkan dietary outcomes

AND

("dietary habits"[tiab]
OR "dietary diversity"[tiab]
OR "dietary intake"[tiab]
OR "diet quality"[tiab])

LANGKAH 3 — Pertimbangkan population

AND

("Aged"[mh]
OR elderly[tiab]
OR "older adults"[tiab]
OR "older women"[tiab])

LANGKAH 4 — Periksa hasil.

Apakah artikel relevan ditemukan?

Apakah banyak artikel penting yang terlewat?

Apakah istilah tertentu menghasilkan terlalu banyak artikel yang tidak berkaitan?

LANGKAH 5 — Perbaiki query.

Tambahkan sinonim atau istilah terkontrol apabila diperlukan.

Coba hilangkan konsep yang terlalu membatasi.

Untuk penelitian dengan dua outcome, dietary habits dan physical activity, pencarian terpisah dapat digunakan.

Search A:
Caregiving AND dietary habits AND older adults.

Search B:
Caregiving AND physical activity AND older adults.

Menggunakan dietary habits AND physical activity secara wajib dapat melewatkan artikel yang hanya membahas salah satu outcome.

Analogi:

Seorang nelayan menyesuaikan ukuran jaring berdasarkan jenis ikan yang ingin ditangkap.`,
    ],

    [
      'Sensitivity dan Precision dalam Pencarian',

      'Sensitivity menggambarkan seberapa banyak artikel relevan yang berhasil ditemukan dari seluruh artikel relevan yang tersedia. Precision menunjukkan proporsi artikel hasil pencarian yang ternyata relevan.',

      `Contoh simulasi:

Total artikel relevan dalam koleksi:
100 artikel.

Search Strategy A:

Artikel ditemukan:
500.

Artikel relevan yang ditemukan:
90.

Sensitivity:
90 / 100 × 100% = 90%.

Precision:
90 / 500 × 100% = 18%.

Search Strategy B:

Artikel ditemukan:
80.

Artikel relevan yang ditemukan:
60.

Sensitivity:
60 / 100 × 100% = 60%.

Precision:
60 / 80 × 100% = 75%.

Strategi A menangkap lebih banyak artikel relevan, tetapi membutuhkan lebih banyak screening.

Strategi B menghasilkan proporsi artikel relevan yang lebih besar, tetapi melewatkan lebih banyak artikel penting.

Analogi:

Jaring besar menangkap lebih banyak ikan, tetapi juga dapat menangkap banyak benda lain.

Jaring yang terlalu selektif lebih mudah diperiksa, tetapi dapat melewatkan ikan yang dibutuhkan.

Dalam pencarian nyata, jumlah seluruh artikel relevan biasanya belum diketahui. Sensitivity sering dinilai secara tidak langsung melalui artikel kunci dan pengujian strategi.`,
    ],

    [
      'Menggunakan Filter dengan Hati-hati',

      'Filter dapat membantu menyaring hasil berdasarkan tanggal, bahasa, jenis artikel, populasi, atau karakteristik tertentu. Namun, setiap filter berpotensi mengecualikan artikel relevan.',

      `Contoh filter:

Publication year:
2020–2026.

Language:
English.

Article type:
Systematic Review.

Age:
Older adults.

Kapan filter digunakan?

Jika sesuai dengan kriteria penelitian yang telah ditetapkan dan memiliki alasan metodologis.

Kesalahan umum:

- Membatasi hanya lima tahun terakhir tanpa alasan.
- Hanya memilih artikel free full text.
- Menganggap artikel terbaru selalu paling berkualitas.
- Memasang banyak filter sebelum menguji hasil pencarian awal.
- Menggunakan filter desain yang tidak sesuai dengan pertanyaan.

Analogi:

Filter seperti saringan kopi.

Saringan membantu memisahkan hasil yang diinginkan dari yang tidak diperlukan.

Namun, penggunaan saringan yang salah dapat ikut menghilangkan informasi penting.

Catat seluruh filter yang diterapkan.`,
    ],

    [
      'Inclusion dan Exclusion Criteria',

      'Sebelum menyaring artikel, peneliti perlu menentukan karakteristik studi yang dapat dimasukkan dan alasan suatu studi perlu dikeluarkan.',

      `Contoh ilustratif:

INCLUSION CRITERIA

- Penelitian melibatkan orang dewasa lanjut usia sebagai pengasuh.
- Mengukur aktivitas atau durasi caregiving.
- Melaporkan dietary habits atau physical activity.
- Menggunakan desain penelitian yang sesuai dengan tujuan review.

EXCLUSION CRITERIA

- Tidak membahas caregiving.
- Tidak melaporkan outcome yang relevan.
- Populasi tidak memenuhi kriteria.
- Jenis publikasi tidak sesuai dengan tujuan review.

Peneliti perlu menetapkan batas usia, definisi exposure, tipe studi, dan kriteria lain secara operasional.

Analogi:

Sebelum mencari anggota tim sepak bola, pelatih menentukan kriteria pemain yang diperlukan.

Dengan kriteria yang jelas, proses seleksi menjadi lebih konsisten dan transparan.

Jangan mengubah kriteria hanya karena hasil sebuah artikel tidak mendukung hipotesis peneliti.`,
    ],

    [
      'Title, Abstract, dan Full-text Screening',

      'Screening merupakan proses memilih artikel berdasarkan kriteria penelitian. Peneliti biasanya memulai dari informasi yang tersedia pada judul dan abstrak, kemudian memeriksa teks lengkap jika diperlukan.',

      `TAHAP 1 — TITLE SCREENING

Artikel:
"Caregiving and dietary diversity among older women."

Keputusan:
Berpotensi relevan.

Artikel:
"Machine learning for image classification."

Keputusan:
Tidak berkaitan dengan pertanyaan.

TAHAP 2 — ABSTRACT SCREENING

Periksa:

- Population.
- Exposure atau intervention.
- Outcomes.
- Study design.

Jika informasi belum jelas, artikel dapat diteruskan ke tahap berikutnya untuk diperiksa.

TAHAP 3 — FULL-TEXT SCREENING

Periksa metode, definisi variabel, karakteristik peserta, dan kelayakan studi secara terperinci.

Catat alasan eksklusi setelah pemeriksaan teks lengkap.

Analogi:

Ketika memilih buku, kita membaca judul terlebih dahulu, kemudian ringkasan, dan akhirnya isi buku.

Tidak semua buku perlu dibaca dari halaman pertama sebelum mengetahui relevansinya.`,
    ],

    [
      'Duplicate Records dan Duplicate Studies',

      'Artikel yang sama dapat ditemukan di beberapa database. Deduplikasi membantu mencegah catatan publikasi yang sama dihitung lebih dari sekali.',

      `Contoh:

PubMed:
120 records.

Scopus:
150 records.

Total:
270 records.

Duplicate records:
50.

Unique records:
270 - 50 = 220.

Deduplikasi dapat dilakukan menggunakan:

- DOI.
- PMID jika tersedia.
- Judul.
- Nama penulis.
- Tahun publikasi.
- Informasi jurnal.

Perhatikan:

Dua artikel berbeda dapat berasal dari penelitian atau kelompok peserta yang sama.

Dalam literature review, publikasi berbeda tersebut tidak otomatis merupakan duplikat bibliografis. Namun, hubungan antar-publikasi harus dipahami agar satu penelitian tidak dihitung sebagai beberapa penelitian independen.

Analogi:

Jika kamu memiliki dua salinan buku yang sama, jumlah salinan adalah dua tetapi judul bukunya hanya satu.`,
    ],

    [
      'Citation Searching',

      'Selain menggunakan kata kunci, peneliti dapat menemukan artikel tambahan dengan menelusuri hubungan referensi dan sitasi dari artikel yang relevan.',

      `BACKWARD CITATION SEARCH

Memeriksa daftar referensi artikel yang sedang dibaca untuk menemukan penelitian sebelumnya.

FORWARD CITATION SEARCH

Mencari artikel yang mengutip penelitian tersebut untuk menemukan penelitian yang diterbitkan setelahnya.

Contoh:

Artikel B diterbitkan pada tahun 2021.

Artikel B mengutip Artikel A dari tahun 2015.

Artikel C dari tahun 2024 mengutip Artikel B.

Backward searching:
B menuju A.

Forward searching:
B menuju C.

Analogi:

Citation searching seperti mengikuti hubungan antaranggota sebuah keluarga.

Kita dapat menelusuri generasi sebelumnya dan generasi sesudahnya.

Metode ini melengkapi pencarian database, bukan otomatis menggantikannya.`,
    ],

    [
      'Search Documentation dan Reproducibility',

      'Strategi pencarian perlu dicatat agar dapat diperiksa, diperbarui, atau diulang. Dokumentasi menjadi sangat penting dalam systematic review dan bentuk sintesis bukti yang terencana.',

      `Contoh search log:

Database:
PubMed.

Platform:
PubMed.

Search date:
Tanggal pencarian aktual.

Search query:
Query lengkap yang benar-benar dijalankan.

Filters:
Seluruh filter yang diterapkan.

Number of records:
Jumlah hasil aktual.

Export format:
Format yang digunakan.

Additional notes:
Perubahan query atau peringatan mesin pencari.

Setelah menggabungkan database, catat:

- Jumlah records awal.
- Jumlah duplicate records.
- Jumlah records yang disaring.
- Jumlah full-text yang diperiksa.
- Alasan eksklusi.
- Jumlah studi atau laporan yang dimasukkan.

Analogi:

Dokumentasi pencarian seperti resep yang mencatat bahan, jumlah, dan langkah memasak.

Orang lain dapat mengikuti langkahnya, meskipun koleksi literatur dan indeks database dapat berubah seiring waktu.

Jangan mengarang tanggal pencarian atau jumlah artikel yang ditemukan.`,
    ],

    [
      'Menilai Kualitas Artikel yang Ditemukan',

      'Artikel yang relevan belum tentu memiliki kualitas metodologis yang baik. Setelah menemukan artikel, peneliti perlu menilai apakah hasilnya cukup dapat dipercaya dan berguna untuk pertanyaan penelitian.',

      `Periksa beberapa aspek:

1. Study Design

Apakah desain sesuai dengan pertanyaan?

2. Population

Apakah peserta sesuai dengan populasi yang ingin dipahami?

3. Measurement

Apakah exposure dan outcome diukur dengan metode yang sesuai?

4. Confounding

Apakah faktor perancu yang penting dipertimbangkan?

5. Statistical Analysis

Apakah pendekatan analisis sesuai?

6. Limitations

Apakah keterbatasan penelitian diakui?

7. Publication Integrity

Apakah terdapat koreksi, pencabutan artikel, atau masalah publikasi yang relevan?

Analogi:

Menemukan bahan makanan di pasar tidak berarti semua bahan memiliki mutu yang sama.

Kita tetap harus memeriksa kondisi dan kualitasnya.

Jumlah sitasi, reputasi jurnal, dan tahun terbit tidak menggantikan penilaian kualitas metode.`,
    ],

    [
      'Kesalahan Umum dalam Literature Search',

      'Kesalahan pencarian dapat menyebabkan bukti penting terlewat atau menghasilkan kumpulan artikel yang tidak mewakili pengetahuan ilmiah secara seimbang.',

      `KESALAHAN 1

Hanya menggunakan satu kata kunci.

Perbaikan:
Kembangkan sinonim dan variasi istilah.

KESALAHAN 2

Menggunakan AND di antara semua sinonim.

Perbaikan:
Gunakan OR untuk istilah dalam satu kelompok konsep.

KESALAHAN 3

Menggunakan terlalu banyak NOT.

Perbaikan:
Evaluasi kemungkinan artikel relevan ikut terhapus.

KESALAHAN 4

Hanya mencari artikel yang mendukung hipotesis.

Perbaikan:
Cari bukti secara netral dan seimbang.

KESALAHAN 5

Menganggap hasil Google Scholar sebagai pencarian sistematis yang lengkap.

Perbaikan:
Pilih sumber sesuai tujuan dan dokumentasikan strategi dengan baik.

KESALAHAN 6

Menggunakan satu query yang sama pada seluruh database tanpa adaptasi.

Perbaikan:
Sesuaikan sintaks dan kosakata terkontrol setiap platform.

KESALAHAN 7

Tidak mencatat tanggal dan jumlah hasil.

Perbaikan:
Buat search log sejak awal.

KESALAHAN 8

Menganggap tidak menemukan artikel berarti research gap telah terbukti.

Perbaikan:
Periksa kembali strategi, sinonim, database, dan cakupan pencarian.`,
    ],
  ],

  example: `SIMULASI STRATEGI PENCARIAN LITERATUR

RESEARCH QUESTION

Is caregiving time associated with dietary habits and physical activity among older women?


STEP 1 — PECO FRAMEWORK

Population:
Older women.

Exposure:
Caregiving time.

Comparison:
Shorter caregiving time, or differences in caregiving hours.

Outcomes:
Dietary habits and physical activity.


STEP 2 — CONCEPT GROUPS

Exposure:
Caregiving, caregiver, informal care, family caregiving.

Population:
Older women, elderly, older adults.

Outcome A:
Dietary habits, dietary diversity, dietary intake, diet quality.

Outcome B:
Physical activity, exercise, walking.


STEP 3 — PUBMED SEARCH A

("Caregivers"[mh]
OR caregiv*[tiab]
OR "informal care"[tiab])

AND

("dietary habits"[tiab]
OR "dietary diversity"[tiab]
OR "dietary intake"[tiab]
OR "diet quality"[tiab])

AND

("Aged"[mh]
OR elderly[tiab]
OR "older adults"[tiab]
OR "older women"[tiab])


STEP 4 — PUBMED SEARCH B

("Caregivers"[mh]
OR caregiv*[tiab]
OR "informal care"[tiab])

AND

("Exercise"[mh]
OR "physical activity"[tiab]
OR exercise[tiab]
OR walking[tiab])

AND

("Aged"[mh]
OR elderly[tiab]
OR "older adults"[tiab]
OR "older women"[tiab])


STEP 5 — TEST THE STRATEGY

Periksa apakah artikel yang diketahui relevan ditemukan.

Coba pencarian tanpa pembatas populasi untuk menilai apakah artikel penting terlewat.

Periksa istilah yang digunakan pada artikel relevan.

Perluas atau sesuaikan query berdasarkan hasil pengujian.


STEP 6 — SCREENING SIMULATION

Records from Database A:
120.

Records from Database B:
150.

Total records identified:
270.

Duplicate records removed:
50.

Records screened:
220.

Records excluded at title/abstract screening:
160.

Full-text reports sought:
60.

Reports not retrieved:
5.

Full-text reports assessed:
55.

Full-text reports excluded:
35.

Included reports:
20.

Jumlah studi unik perlu ditentukan setelah memeriksa apakah beberapa laporan berasal dari studi yang sama.


STEP 7 — DOCUMENT THE SEARCH

Catat nama database, platform, tanggal pencarian aktual, query lengkap, filter, dan jumlah hasil.

Ekspor referensi dan lakukan deduplikasi.


STEP 8 — LITERATURE SYNTHESIS

Bandingkan:

- Populasi.
- Desain penelitian.
- Exposure.
- Outcome.
- Instrumen pengukuran.
- Hasil utama.
- Keterbatasan.

Gunakan sintesis tersebut untuk menilai apakah research gap yang diusulkan benar-benar didukung bukti.


CATATAN

Query di atas merupakan strategi awal yang perlu diuji, bukan strategi sistematis final yang telah divalidasi.

Jumlah artikel pada simulasi screening bukan hasil pencarian database yang sebenarnya.`,

  quiz: {
    question:
      'Seorang peneliti ingin mencari artikel tentang caregiving dan dietary habits pada orang lanjut usia. Strategi Boolean manakah yang paling sesuai untuk menggabungkan sinonim dan konsep utama?',

    options: [
      'caregiving AND caregiver AND elderly AND older adults',
      '(caregiving OR caregiver) AND (dietary habits OR dietary diversity) AND (elderly OR older adults)',
      'caregiving OR dietary habits OR elderly',
      'caregiving NOT older adults',
    ],

    answer:
      '(caregiving OR caregiver) AND (dietary habits OR dietary diversity) AND (elderly OR older adults)',

    explanation:
      'OR menggabungkan istilah dalam satu konsep sehingga pencarian lebih luas. AND menghubungkan konsep berbeda sehingga hasil harus memenuhi setiap kelompok konsep yang ditentukan.',
  },

  glossary: [
    [
      'Literature Search',
      'Proses mencari bukti atau publikasi ilmiah yang relevan.',
    ],
    [
      'Literature Review',
      'Proses mengevaluasi dan menyintesis literatur yang tersedia.',
    ],
    [
      'Database',
      'Kumpulan informasi publikasi yang dapat dicari secara terstruktur.',
    ],
    [
      'PICO',
      'Population, Intervention, Comparison, Outcome.',
    ],
    [
      'PECO',
      'Population, Exposure, Comparison, Outcome.',
    ],
    [
      'Keyword',
      'Istilah yang digunakan untuk mencari informasi.',
    ],
    [
      'Boolean Operator',
      'Operator logika AND, OR, dan NOT yang digunakan untuk menggabungkan kondisi pencarian.',
    ],
    [
      'Search Query',
      'Rangkaian istilah dan aturan yang digunakan dalam pencarian.',
    ],
    [
      'Phrase Searching',
      'Pencarian beberapa kata sebagai satu frasa.',
    ],
    [
      'Truncation',
      'Teknik mencari variasi kata menggunakan akar kata dan simbol tertentu.',
    ],
    [
      'MeSH',
      'Kosakata terkontrol untuk pengindeksan literatur biomedis.',
    ],
    [
      'Field Tag',
      'Penanda bidang catatan tempat suatu istilah dicari.',
    ],
    [
      'Sensitivity',
      'Proporsi seluruh artikel relevan yang berhasil ditemukan.',
    ],
    [
      'Precision',
      'Proporsi hasil pencarian yang relevan.',
    ],
    [
      'Inclusion Criteria',
      'Karakteristik yang harus dipenuhi agar studi dapat dimasukkan.',
    ],
    [
      'Exclusion Criteria',
      'Karakteristik yang menyebabkan studi tidak dimasukkan.',
    ],
    [
      'Screening',
      'Proses menilai kelayakan artikel terhadap kriteria penelitian.',
    ],
    [
      'Deduplication',
      'Proses menghilangkan catatan publikasi yang berulang.',
    ],
    [
      'Citation Searching',
      'Pencarian tambahan melalui referensi dan artikel yang mengutip suatu publikasi.',
    ],
    [
      'Reproducibility',
      'Kemampuan untuk memeriksa atau mengulang proses berdasarkan dokumentasi yang tersedia.',
    ],
  ],

  takeaways: [
    'Mulailah pencarian literatur dengan pertanyaan penelitian yang jelas.',
    'Gunakan PICO atau PECO untuk mengidentifikasi konsep utama.',
    'OR menggabungkan sinonim dan memperluas pencarian.',
    'AND menghubungkan konsep berbeda dan mempersempit pencarian.',
    'Gunakan NOT secara hati-hati.',
    'Gabungkan free-text keywords dan controlled vocabulary apabila sesuai.',
    'Sesuaikan sintaks pencarian dengan database yang digunakan.',
    'Tentukan inclusion dan exclusion criteria sebelum screening.',
    'Lakukan deduplikasi sebelum menghitung catatan unik.',
    'Catat strategi, tanggal pencarian, filter, dan jumlah hasil aktual.',
    'Evaluasi kualitas artikel, bukan hanya relevansi judulnya.',
    'Literature search yang baik menjadi fondasi untuk menemukan research gap dan menyusun penelitian.',
    "Strategi pencarian harus dapat diulang, sensitif terhadap sinonim, dan transparan mengenai cakupan serta seleksi.",
  ],
})
