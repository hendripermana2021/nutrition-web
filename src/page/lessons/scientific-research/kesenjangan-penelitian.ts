import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Kesenjangan Penelitian',
  englishTitle: 'Research Gap',

  introduction:
    'Bayangkan kamu ingin melakukan penelitian, tetapi sudah ada ratusan penelitian yang membahas topik serupa. Apakah kamu masih perlu melakukan penelitian tersebut? Jawabannya bergantung pada apakah masih ada pertanyaan penting yang belum terjawab. Pertanyaan atau ketidakpastian inilah yang disebut Research Gap. Research gap membantu peneliti menentukan alasan mengapa penelitian baru perlu dilakukan dan pengetahuan apa yang ingin ditambahkan.',

  objectives: [
    'Memahami pengertian dan fungsi research gap.',
    'Membedakan research gap, research problem, dan research question.',
    'Mengenali berbagai jenis research gap.',
    'Menemukan research gap melalui penelitian terdahulu.',
    'Mengevaluasi pentingnya suatu research gap.',
    'Merumuskan research gap dalam bahasa akademik.',
    'Menghubungkan research gap dengan tujuan dan desain penelitian.',
    "Merumuskan kandidat research gap S3 yang berasal dari keterbatasan tesis, tetapi masih harus divalidasi melalui pencarian bukti baru.",
  ],

  analogy:
    "Research gap seperti potongan puzzle yang belum terpasang. Pastikan bagian itu benar-benar masih kosong dan penting untuk gambar, bukan sekadar karena belum melihat kotak lain. Penelitian baru harus mampu mengisi potongan itu dengan desain yang tepat.",

  map: [
    'Pahami topik penelitian',
    'Kumpulkan literatur',
    'Bandingkan penelitian terdahulu',
    'Temukan ketidakpastian',
    'Evaluasi pentingnya gap',
    'Rumuskan pertanyaan penelitian',
  ],

  sections: [
    [
      "Jembatan ke tesis S2 — keterbatasan terdokumentasi versus gap terbukti",
      "Tesis Ivo mendokumentasikan dua desain potong lintang, sehingga tidak memastikan apakah durasi caregiving mendahului perubahan diet/aktivitas. Studi 1 tidak menganalisis caregiver laki-laki karena jumlah kecil, sementara studi web tidak memiliki ukuran diet/aktivitas kuantitatif yang sebanding.",
      "Kandidat gap temporal: apakah perubahan durasi caregiving diikuti perubahan diet atau aktivitas pada individu yang sama? Kandidat gap measurement: apakah pola aktivitas total berbeda dari exercise dan bagaimana hasilnya bila penilaian berulang? Kandidat gap populasi: apakah hubungan berbeda menurut penerima care, usia atau jenis kelamin?",
      "Hiyoshi et al. (2023; PMID 36930838) telah memakai desain longitudinal untuk caregiver dan kesehatan di Eropa. Karena itu, jangan mengklaim penelitian longitudinal tentang caregiving belum pernah ada. Pertanyaan spesifik durasi, outcome kuantitatif dan konteks Jepang perlu ditelusuri ulang.",
      "WHO Basic Epidemiology bab 3 mendasari pemilihan desain; FAO Dietary Assessment §3.6–3.9 mendasari instrumentasi, measurement error dan validitas. Keterbatasan suatu studi adalah petunjuk gap, bukan bukti kebaruan literatur global."
    ],
    [
      "Latihan S3 — dari gap menjadi PECO dan rencana pengukuran",
      "Kandidat pertanyaan: Among Japanese women aged 60 years or older, is a change in weekly family caregiving time associated with subsequent changes in dietary intake or total physical activity?",
      "P = perempuan Jepang ≥60; E = perubahan durasi caregiving (jam/minggu, berulang); C = durasi stabil/lebih rendah sesuai estimand; O = perubahan asupan atau total aktivitas (tetapkan satu outcome primer). Pertimbangkan kelompok lain jika pertanyaan dan ukuran sampel mendukung.",
      "Desain usulan: kohort dengan repeated measures atau analisis data kohort yang sesuai, jika tersedia dan disetujui. Ukur paparan sebelum outcome, rencanakan kovariat berdasarkan DAG/teori, missing, validitas instrumen dan analisis sensitivitas; kebutuhan data, etik, kelayakan dan ukuran sampel diperiksa bersama supervisor.",
      "Contoh gap draft: “The cross-sectional analyses could not determine whether changes in caregiving time preceded changes in dietary or activity patterns. A longitudinal analysis with repeated, comparable measures could help address this question.” Ini usulan lanjutan tesis, bukan klaim novelty absolut.",
      "Latihan: bedakan (a) keterbatasan yang dinyatakan tesis, (b) pertanyaan yang belum dijawab dua seed papers, (c) gap yang telah dibuktikan dari penelusuran terbaru. Isi (c) hanya setelah pencarian dan sintesis selesai."
    ],
    [
      'Apa Itu Research Gap?',

      'Research gap adalah bagian dari pengetahuan ilmiah yang masih belum lengkap, belum pasti, atau belum memiliki bukti yang memadai. Kesenjangan ini menjadi salah satu alasan mengapa penelitian baru perlu dilakukan.',

      `Contoh sederhana:

Penelitian A:
Meneliti hubungan aktivitas fisik dengan kesehatan lansia.

Penelitian B:
Meneliti hubungan kebiasaan makan dengan kesehatan lansia.

Penelitian C:
Meneliti tingkat stres pada pengasuh lansia.

Pertanyaan yang kemudian muncul:

Apakah waktu yang digunakan untuk merawat anggota keluarga berhubungan dengan kebiasaan makan dan aktivitas fisik perempuan lanjut usia?

Jika tinjauan literatur menunjukkan bahwa pertanyaan tersebut belum terjawab dengan baik, maka terdapat kemungkinan research gap.

Namun, research gap tidak dapat ditetapkan hanya berdasarkan tiga artikel. Peneliti perlu melakukan pencarian literatur yang memadai.`,
    ],

    [
      'Mengapa Research Gap Penting?',

      'Research gap menjelaskan mengapa penelitian perlu dilakukan. Tanpa research gap yang jelas, penelitian mungkin hanya mengulang pekerjaan sebelumnya tanpa memberikan nilai tambah yang berarti.',

      `Bayangkan sebuah jembatan sedang dibangun.

Peneliti sebelumnya telah membangun sebagian besar jembatan, tetapi masih terdapat bagian yang belum terhubung.

Penelitian baru membantu melengkapi bagian tersebut.

Research gap membantu menjawab:

1. Mengapa penelitian ini diperlukan?
2. Apa yang belum diketahui?
3. Mengapa informasi tersebut penting?
4. Apa yang dapat ditambahkan oleh penelitian baru?

Topik penelitian yang menarik belum tentu memiliki research gap yang kuat.

Sebaliknya, topik yang sudah banyak diteliti masih dapat memiliki pertanyaan penting yang belum terjawab.`,
    ],

    [
      'Research Problem, Research Gap, dan Research Question',

      'Ketiga istilah ini saling berhubungan, tetapi memiliki fungsi yang berbeda. Research problem menjelaskan masalah yang ingin dipahami, research gap menjelaskan keterbatasan pengetahuan yang tersedia, dan research question menjelaskan pertanyaan yang akan dijawab.',

      `Contoh ilustratif:

RESEARCH PROBLEM

Perempuan lanjut usia yang merawat anggota keluarga mungkin menghadapi keterbatasan waktu untuk menjaga pola makan dan aktivitas fisik.

RESEARCH GAP

Bukti mengenai hubungan antara durasi aktivitas merawat dengan kebiasaan makan dan aktivitas fisik pada kelompok tersebut masih terbatas.

RESEARCH QUESTION

Is caregiving time associated with dietary habits and physical activity among older women?

RESEARCH OBJECTIVE

To examine the associations of caregiving time with dietary habits and physical activity among older women.

Analogi:

Problem = Pasien mengalami suatu masalah.

Gap = Dokter belum memiliki informasi yang cukup untuk memahami masalah tersebut.

Question = Pemeriksaan apa yang diperlukan untuk mendapatkan jawabannya?

Objective = Tujuan pemeriksaan tersebut.

Research gap dalam contoh ini masih berupa dugaan yang harus diverifikasi melalui literatur.`,
    ],

    [
      'Knowledge Gap — Kesenjangan Pengetahuan',

      'Knowledge gap muncul ketika informasi mengenai suatu fenomena atau hubungan antarvariabel masih belum memadai.',

      `Contoh:

Sudah diketahui:
Aktivitas merawat anggota keluarga dapat memengaruhi rutinitas sehari-hari.

Belum diketahui dengan baik:
Bagaimana durasi aktivitas merawat berhubungan dengan keragaman makanan pada perempuan lanjut usia.

Kemungkinan penelitian:
Mengkaji hubungan antara caregiving time dan dietary diversity.

Analogi:

Kita mengetahui bagaimana sebuah mobil bergerak, tetapi belum mengetahui mengapa konsumsi bahan bakarnya meningkat pada kondisi tertentu.

Sebagian informasi sudah tersedia, tetapi masih ada bagian yang perlu dipelajari.`,
    ],

    [
      'Population Gap — Kesenjangan Populasi',

      'Population gap muncul ketika kelompok tertentu belum cukup terwakili dalam penelitian sebelumnya, padahal karakteristik kelompok tersebut mungkin memengaruhi hasil.',

      `Contoh hipotetis:

Penelitian A:
Pengasuh berusia 20–40 tahun.

Penelitian B:
Pengasuh berusia 40–59 tahun.

Penelitian C:
Pengasuh dari berbagai kelompok usia tanpa analisis khusus lansia.

Kemungkinan gap:

Bukti khusus mengenai perempuan lanjut usia yang berperan sebagai pengasuh masih belum memadai.

Alasan penting:

Perempuan lanjut usia dapat memiliki kondisi fisik, kebutuhan gizi, dan rutinitas yang berbeda dari kelompok usia muda.

Analogi:

Sepatu yang sesuai untuk orang dewasa belum tentu sesuai untuk anak-anak.

Begitu juga hasil penelitian pada satu kelompok belum tentu dapat langsung diterapkan pada kelompok lain.

Perbedaan populasi harus memiliki alasan ilmiah, bukan sekadar mengganti usia atau lokasi penelitian.`,
    ],

    [
      'Evidence Gap — Kesenjangan Bukti',

      'Evidence gap muncul ketika penelitian yang tersedia belum memberikan bukti yang cukup atau menghasilkan temuan yang tidak konsisten.',

      `Contoh hipotetis:

Penelitian A:
Waktu merawat yang lebih lama berhubungan dengan aktivitas fisik yang lebih rendah.

Penelitian B:
Tidak menemukan bukti statistik yang cukup mengenai hubungan tersebut.

Penelitian C:
Menemukan hubungan yang berbeda berdasarkan usia peserta.

Pertanyaan:

Mengapa hasil penelitian tersebut berbeda?

Kemungkinan penjelasan:

- Perbedaan karakteristik peserta.
- Perbedaan ukuran sampel.
- Perbedaan instrumen pengukuran.
- Perbedaan definisi caregiving.
- Perbedaan faktor perancu.
- Perbedaan desain penelitian.

Analogi:

Tiga orang melihat benda yang sama dari posisi berbeda.

Masing-masing mungkin memberikan deskripsi yang berbeda.

Peneliti perlu memahami alasan perbedaan tersebut, bukan langsung menganggap salah satu penelitian pasti salah.`,
    ],

    [
      'Methodological Gap — Kesenjangan Metode',

      'Methodological gap muncul ketika metode penelitian sebelumnya memiliki keterbatasan yang relevan terhadap pertanyaan ilmiah dan metode baru berpotensi menghasilkan bukti yang lebih informatif.',

      `Contoh:

Penelitian sebelumnya hanya mengukur caregiving menggunakan pertanyaan:

"Are you a caregiver?"

Jawaban:
Yes atau No.

Masalah:

Dua orang yang sama-sama menjawab Yes mungkin memiliki durasi merawat yang sangat berbeda.

Participant A:
1 jam per hari.

Participant B:
8 jam per hari.

Jika keduanya dimasukkan dalam satu kategori, informasi mengenai durasi merawat dapat hilang.

Pendekatan alternatif:

Mengukur caregiving time dalam jam per hari.

Analogi:

Menanyakan apakah seseorang pernah berolahraga berbeda dengan mengukur berapa menit orang tersebut berolahraga.

Pengukuran yang lebih terperinci dapat membantu menjawab pertanyaan tertentu dengan lebih baik.

Metode baru tetap harus dinilai validitas, reliabilitas, dan kelayakannya.`,
    ],

    [
      'Temporal Gap — Kesenjangan Urutan Waktu',

      'Temporal gap muncul ketika bukti yang tersedia belum cukup menjelaskan apakah suatu paparan terjadi sebelum hasil atau bagaimana hubungan berubah seiring waktu.',

      `Contoh:

Penelitian cross-sectional menemukan hubungan antara caregiving time dan aktivitas fisik.

Namun, belum diketahui apakah:

A. Waktu merawat yang lebih lama mendahului penurunan aktivitas fisik.

B. Kondisi aktivitas fisik sebelumnya memengaruhi kemampuan seseorang untuk merawat.

Desain longitudinal dapat membantu menilai urutan waktu tersebut.

Cross-sectional:

Pengukuran pada satu periode.

Longitudinal:

Pengukuran berulang atau pemantauan dari waktu ke waktu.

Analogi:

Cross-sectional seperti sebuah foto.

Longitudinal seperti sebuah video.

Foto memperlihatkan keadaan pada suatu waktu, sedangkan video dapat memperlihatkan perubahan yang terjadi.

Meski demikian, mengetahui urutan waktu saja belum cukup untuk membuktikan hubungan sebab-akibat.`,
    ],

    [
      'Contextual Gap — Kesenjangan Konteks',

      'Contextual gap muncul ketika hasil penelitian pada suatu lingkungan, negara, budaya, atau sistem sosial belum tentu dapat diterapkan pada konteks lain.',

      `Contoh hipotetis:

Penelitian A dilakukan di Amerika Serikat.

Penelitian B dilakukan di Eropa.

Penelitian C dilakukan di negara Asia lainnya.

Pertanyaan:

Apakah hubungan yang sama ditemukan pada perempuan lanjut usia di Jepang?

Kemungkinan perbedaan:

- Kebiasaan makan.
- Budaya keluarga.
- Sistem perawatan lansia.
- Dukungan sosial.
- Lingkungan tempat tinggal.
- Akses terhadap pelayanan kesehatan.

Analogi:

Cara menanam tanaman di Indonesia belum tentu berhasil dengan cara yang sama ketika dilakukan di Jepang.

Perbedaan iklim dan lingkungan dapat memengaruhi hasil.

Perbedaan negara saja tidak otomatis menjadi research gap. Harus ada alasan mengapa konteks tersebut dapat memengaruhi fenomena yang diteliti.`,
    ],

    [
      'Bagaimana Menemukan Research Gap?',

      'Research gap biasanya ditemukan ketika peneliti membaca, membandingkan, dan menyintesis beberapa penelitian, bukan hanya membaca satu artikel.',

      `LANGKAH 1 — Tentukan topik.

Contoh:
Caregiving time, dietary habits, physical activity, and older women.

LANGKAH 2 — Buat kata kunci pencarian.

- Caregiving duration
- Caregiving hours
- Informal caregivers
- Dietary habits
- Dietary diversity
- Physical activity
- Older women
- Older adults

LANGKAH 3 — Cari literatur.

Gabungkan sinonim dengan OR dan kelompok konsep dengan AND.

LANGKAH 4 — Baca bagian penting artikel.

- Abstract
- Introduction
- Methods
- Results
- Discussion
- Limitations
- Conclusion

LANGKAH 5 — Bandingkan artikel.

Perhatikan populasi, variabel, metode, hasil, dan keterbatasannya.

LANGKAH 6 — Temukan pola.

Apa yang sudah diketahui?

Apa yang belum pasti?

Apakah ada hasil yang tidak konsisten?

Apakah terdapat kelompok yang kurang terwakili?

LANGKAH 7 — Verifikasi kandidat gap.

Cari penelitian tambahan yang mungkin telah menjawab pertanyaan tersebut.

Analogi:

Menemukan research gap seperti menjadi detektif.

Satu petunjuk belum cukup. Beberapa petunjuk perlu dikumpulkan dan dibandingkan sebelum menarik kesimpulan.`,
    ],

    [
      'Literature Matrix — Membandingkan Penelitian',

      'Literature matrix adalah tabel yang digunakan untuk merangkum informasi penting dari beberapa artikel. Dengan tabel ini, peneliti lebih mudah melihat persamaan, perbedaan, dan keterbatasan penelitian sebelumnya.',

      `Contoh matriks dengan artikel hipotetis:

STUDY A

Population:
Adult caregivers.

Exposure:
Caregiver status (Yes/No).

Outcome:
Mental health.

Limitation:
Tidak mengukur durasi merawat.

STUDY B

Population:
Older adults.

Exposure:
Physical activity.

Outcome:
Nutritional status.

Limitation:
Tidak meneliti caregiving.

STUDY C

Population:
Older caregivers.

Exposure:
Caregiving time.

Outcome:
Quality of life.

Limitation:
Tidak mengukur kebiasaan makan.

STUDY D

Population:
Older women.

Exposure:
Dietary habits.

Outcome:
Health status.

Limitation:
Tidak meneliti waktu merawat.

Kemungkinan gap:

Hubungan antara caregiving time dengan dietary habits dan physical activity pada perempuan lanjut usia perlu diperiksa lebih lanjut dalam literatur.

Matriks ini hanya ilustrasi cara berpikir, bukan bukti bahwa gap tersebut benar-benar ada.`,
    ],

    [
      'Membedakan Research Gap yang Lemah dan Kuat',

      'Research gap yang kuat harus didukung literatur, memiliki alasan ilmiah, dan dapat dijawab melalui penelitian yang diusulkan.',

      `Contoh research gap yang lemah:

"Nobody has studied this topic before."

Artinya:
Tidak ada seorang pun yang pernah meneliti topik ini.

Masalah:

Apakah peneliti benar-benar telah memeriksa seluruh literatur yang relevan?

Contoh lainnya:

"This study has never been conducted in Matsuyama."

Masalah:

Mengapa lokasi Matsuyama penting secara ilmiah?

Contoh rumusan yang lebih kuat apabila didukung literatur:

"Previous studies have primarily examined the psychological health of caregivers. However, evidence regarding the associations of caregiving time with dietary habits and physical activity among older women remains limited."

Artinya:

Penelitian sebelumnya terutama mengkaji kesehatan psikologis pengasuh. Namun, bukti mengenai hubungan waktu merawat dengan kebiasaan makan dan aktivitas fisik pada perempuan lanjut usia masih terbatas.

Rumusan ini lebih spesifik karena menyebutkan:

- Apa yang telah diteliti.
- Apa yang masih terbatas.
- Variabel yang belum cukup dipahami.
- Populasi yang menjadi perhatian.

Klaim tersebut harus diverifikasi dan disertai referensi sebelum digunakan dalam tesis.`,
    ],

    [
      'Apakah Research Gap Layak Diteliti?',

      'Tidak semua kesenjangan penelitian harus dijadikan topik penelitian. Peneliti perlu mengevaluasi manfaat, kebaruan, etika, dan kelayakannya.',

      `Gunakan kerangka FINER:

F — Feasible

Apakah penelitian dapat dilakukan dengan waktu, biaya, data, jumlah peserta, dan kemampuan yang tersedia?

I — Interesting

Apakah pertanyaan tersebut menarik bagi peneliti dan relevan dengan bidangnya?

N — Novel

Apakah penelitian memberikan informasi baru, memperbaiki bukti, atau menguji temuan sebelumnya secara bermakna?

E — Ethical

Apakah penelitian dapat dilakukan dengan melindungi hak dan keselamatan peserta?

R — Relevant

Apakah hasilnya bermanfaat bagi ilmu pengetahuan, praktik, atau kebijakan?

Analogi:

Sebelum membangun rumah, kita harus memastikan tanahnya tersedia, biayanya cukup, desainnya sesuai kebutuhan, dan bangunannya aman.

Research gap yang menarik tetap harus dapat diteliti secara realistis.`,
    ],

    [
      'Cara Menulis Research Gap',

      'Research gap dapat dirumuskan menggunakan empat komponen utama: pengetahuan yang tersedia, ketidakpastian yang tersisa, alasan pentingnya pertanyaan tersebut, dan kontribusi penelitian yang diusulkan.',

      `Gunakan pola:

WHAT IS KNOWN
+
WHAT IS UNKNOWN
+
WHY IT MATTERS
+
WHAT THIS STUDY WILL DO

1. What is known?

"Previous studies have examined the health and well-being of informal caregivers."

Penelitian sebelumnya telah mengkaji kesehatan dan kesejahteraan pengasuh informal.

2. What is unknown?

"However, evidence regarding the associations of caregiving time with dietary habits and physical activity among older women remains limited."

Namun, bukti mengenai hubungan waktu merawat dengan kebiasaan makan dan aktivitas fisik pada perempuan lanjut usia masih terbatas.

3. Why does it matter?

"Understanding these associations may help identify areas of nutritional and physical activity support for older caregivers."

Memahami hubungan tersebut dapat membantu mengidentifikasi kebutuhan dukungan gizi dan aktivitas fisik bagi pengasuh lanjut usia.

4. What will this study do?

"Therefore, this study aims to examine these associations among older women."

Oleh karena itu, penelitian ini bertujuan mengkaji hubungan tersebut pada perempuan lanjut usia.

Ini merupakan template ilustratif. Dua klaim pertama memerlukan dukungan referensi penelitian yang nyata.`,
    ],

    [
      'Academic English untuk Menyampaikan Research Gap',

      'Dalam penulisan tesis, terdapat beberapa pola kalimat bahasa Inggris yang dapat digunakan untuk memperkenalkan keterbatasan pengetahuan sebelumnya.',

      `Menjelaskan penelitian sebelumnya:

"Previous studies have examined..."

Penelitian sebelumnya telah mengkaji...

"Existing research has focused primarily on..."

Penelitian yang tersedia terutama berfokus pada...

Menjelaskan keterbatasan bukti:

"However, little is known about..."

Namun, masih sedikit yang diketahui mengenai...

"Evidence regarding X remains limited."

Bukti mengenai X masih terbatas.

"Few studies have specifically examined..."

Hanya sedikit penelitian yang secara khusus mengkaji...

"The findings of previous studies have been inconsistent."

Temuan penelitian sebelumnya tidak konsisten.

Menghubungkan gap dengan tujuan:

"To address this gap, the present study aims to..."

Untuk menjawab kesenjangan tersebut, penelitian ini bertujuan...

"Therefore, further investigation is needed to..."

Oleh karena itu, diperlukan penelitian lebih lanjut untuk...

Gunakan setiap pola hanya ketika sesuai dengan bukti yang ditemukan. Hindari mengklaim bahwa tidak ada penelitian sebelumnya tanpa pencarian yang memadai.`,
    ],

    [
      'Research Gap, Novelty, dan Contribution',

      'Research gap menjelaskan apa yang belum terjawab. Novelty menjelaskan aspek baru yang ditawarkan penelitian. Contribution menjelaskan nilai tambah yang diharapkan dari penelitian tersebut.',

      `Contoh:

RESEARCH GAP

Bukti spesifik mengenai hubungan waktu merawat dengan kebiasaan makan dan aktivitas fisik pada perempuan lanjut usia masih terbatas.

NOVELTY

Penelitian mengkaji durasi caregiving dengan dua kelompok outcome, yaitu dietary habits dan physical activity, pada populasi tertentu.

CONTRIBUTION

Penelitian memberikan bukti tambahan mengenai hubungan antara waktu merawat dan perilaku kesehatan pada perempuan lanjut usia.

Analogi:

Research gap:
Bagian puzzle yang kosong.

Novelty:
Potongan puzzle yang ditawarkan.

Contribution:
Gambar menjadi lebih lengkap setelah potongan tersebut dipasang.

Novelty tidak harus berupa penemuan yang belum pernah ada di dunia. Penelitian juga dapat memberikan nilai tambah melalui replikasi, pengukuran yang lebih baik, atau pengujian pada konteks yang relevan.

Klaim kebaruan tetap harus dibandingkan dengan penelitian terdahulu.`,
    ],

    [
      'Menghubungkan Research Gap dengan Desain Penelitian',

      'Desain penelitian harus dipilih berdasarkan pertanyaan yang muncul dari research gap. Tidak semua desain mampu menjawab semua jenis pertanyaan.',

      `Contoh 1:

Research gap:
Belum diketahui prevalensi aktivitas fisik rendah pada kelompok tertentu.

Desain yang mungkin:
Cross-sectional.

Contoh 2:

Research gap:
Belum diketahui apakah caregiving time berhubungan dengan dietary habits.

Desain yang mungkin:
Cross-sectional atau cohort, sesuai tujuan dan data.

Contoh 3:

Research gap:
Belum diketahui apakah waktu merawat mendahului perubahan kebiasaan makan.

Desain yang mungkin:
Longitudinal cohort.

Contoh 4:

Research gap:
Belum diketahui apakah program dukungan tertentu menghasilkan perbaikan pola makan.

Desain yang mungkin:
Randomized controlled trial, apabila etis dan layak.

Analogi:

Research gap menunjukkan masalah yang harus diselesaikan.

Desain penelitian adalah alat untuk menyelesaikannya.

Kita menggunakan penggaris untuk mengukur panjang dan timbangan untuk mengukur berat.

Alat harus sesuai dengan pertanyaannya.`,
    ],

    [
      'Kesalahan Umum dalam Menentukan Research Gap',

      'Kesalahan menentukan research gap dapat membuat penelitian tidak memiliki alasan ilmiah yang kuat atau menggunakan metode yang tidak sesuai.',

      `KESALAHAN 1

Menganggap topik yang belum pernah didengar sebagai research gap.

Perbaikan:
Lakukan pencarian literatur secara memadai.

KESALAHAN 2

Hanya membaca satu artikel.

Perbaikan:
Bandingkan beberapa penelitian dan tinjauan literatur.

KESALAHAN 3

Menyalin limitation dari sebuah artikel tanpa memeriksa penelitian lain.

Perbaikan:
Pastikan keterbatasan tersebut masih belum terjawab.

KESALAHAN 4

Menganggap hasil yang berbeda pasti menunjukkan research gap.

Perbaikan:
Periksa apakah perbedaan dapat dijelaskan oleh populasi, metode, atau ketidakpastian statistik.

KESALAHAN 5

Menggunakan metode yang tidak dapat menjawab pertanyaan penelitian.

Perbaikan:
Sesuaikan desain dengan jenis informasi yang dibutuhkan.

KESALAHAN 6

Menyamakan research gap dengan novelty.

Perbaikan:
Bedakan keterbatasan bukti dengan nilai baru yang ditawarkan.

KESALAHAN 7

Menjanjikan penyelesaian masalah yang terlalu besar.

Perbaikan:
Batasi kontribusi sesuai kemampuan dan desain penelitian.`,
    ],
  ],

  example: `SIMULASI MENEMUKAN RESEARCH GAP

Topik:

Associations of Caregiving Time with Dietary Habits and Physical Activity among Older Women.

LANGKAH 1 — Tentukan konsep utama.

Exposure:
Caregiving time.

Outcome 1:
Dietary habits.

Outcome 2:
Physical activity.

Population:
Older women.

LANGKAH 2 — Cari penelitian terdahulu.

Contoh strategi pencarian:

("caregiving" OR "informal caregiving" OR "caregiving hours")
AND
("dietary habits" OR "dietary diversity" OR "physical activity")
AND
("older adults" OR "older women" OR "elderly")

Strategi pencarian dapat disesuaikan dengan database dan istilah indeks yang digunakan.

LANGKAH 3 — Bandingkan hasil literatur.

Misalkan hasil tinjauan menemukan pola berikut:

- Penelitian caregiving lebih banyak berfokus pada kesehatan mental.
- Sebagian penelitian mengukur status pengasuh, tetapi tidak mengukur durasi merawat.
- Beberapa penelitian membahas kebiasaan makan dan aktivitas fisik secara terpisah.
- Bukti khusus pada perempuan lanjut usia masih terbatas.

Pola tersebut perlu dibuktikan menggunakan artikel yang sebenarnya.

LANGKAH 4 — Identifikasi kandidat gap.

Possible knowledge gap:
Hubungan caregiving time dengan dietary habits dan physical activity belum cukup dipahami.

Possible methodological gap:
Pengukuran caregiver status belum memberikan informasi mengenai durasi merawat.

Possible population gap:
Perempuan lanjut usia mungkin belum cukup terwakili.

LANGKAH 5 — Rumuskan research gap.

"Although previous studies have examined the health outcomes of informal caregivers, evidence regarding the associations of caregiving time with dietary habits and physical activity among older women remains limited."

LANGKAH 6 — Rumuskan pertanyaan penelitian.

"Is caregiving time associated with dietary habits and physical activity among older women?"

LANGKAH 7 — Rumuskan tujuan penelitian.

"To examine the associations of caregiving time with dietary habits and physical activity among older women."

LANGKAH 8 — Tentukan kontribusi yang diharapkan.

Memberikan bukti tambahan mengenai hubungan durasi caregiving dengan perilaku kesehatan pada perempuan lanjut usia.

LANGKAH 9 — Pilih desain.

Cross-sectional study dapat digunakan untuk mengkaji asosiasi yang teramati pada satu periode.

Namun, desain tersebut memiliki keterbatasan dalam menentukan urutan waktu dan hubungan sebab-akibat.

CATATAN:

Seluruh temuan literatur dalam simulasi ini bersifat hipotetis. Research gap yang sebenarnya harus ditentukan berdasarkan pencarian, evaluasi, dan sintesis artikel ilmiah yang relevan.`,

  quiz: {
    question:
      'Seorang peneliti menemukan bahwa sebagian besar studi sebelumnya mengukur status caregiving menggunakan kategori Yes atau No, sementara pertanyaan penelitiannya berkaitan dengan durasi caregiving. Jika keterbatasan tersebut dikonfirmasi melalui tinjauan literatur, jenis research gap apakah yang paling sesuai?',

    options: [
      'Population Gap',
      'Methodological Gap',
      'Contextual Gap',
      'Research Objective',
    ],

    answer: 'Methodological Gap',

    explanation:
      'Methodological gap berkaitan dengan keterbatasan metode penelitian atau pengukuran. Mengukur caregiver status hanya dengan Yes atau No tidak memberikan informasi mengenai durasi caregiving, padahal durasi merupakan variabel utama dalam pertanyaan penelitian.',
  },

  glossary: [
    [
      'Research Gap',
      'Ketidakpastian atau keterbatasan penting dalam pengetahuan ilmiah yang masih perlu diselidiki.',
    ],
    [
      'Research Problem',
      'Masalah atau fenomena yang mendasari kebutuhan penelitian.',
    ],
    [
      'Research Question',
      'Pertanyaan spesifik yang akan dijawab melalui penelitian.',
    ],
    [
      'Research Objective',
      'Tujuan yang ingin dicapai melalui penelitian.',
    ],
    [
      'Knowledge Gap',
      'Keterbatasan pengetahuan mengenai suatu fenomena.',
    ],
    [
      'Population Gap',
      'Kurangnya bukti yang relevan pada kelompok populasi tertentu.',
    ],
    [
      'Evidence Gap',
      'Keterbatasan atau ketidakkonsistenan bukti yang tersedia.',
    ],
    [
      'Methodological Gap',
      'Keterbatasan metode penelitian yang relevan terhadap pertanyaan ilmiah.',
    ],
    [
      'Temporal Gap',
      'Keterbatasan bukti mengenai urutan waktu atau perubahan sepanjang waktu.',
    ],
    [
      'Contextual Gap',
      'Keterbatasan bukti dalam konteks sosial, geografis, atau budaya tertentu.',
    ],
    [
      'Literature Matrix',
      'Tabel untuk merangkum dan membandingkan penelitian terdahulu.',
    ],
    [
      'Literature Synthesis',
      'Proses menggabungkan dan menafsirkan temuan dari berbagai sumber penelitian.',
    ],
    [
      'Novelty',
      'Aspek baru atau nilai kebaruan yang ditawarkan oleh penelitian.',
    ],
    [
      'Research Contribution',
      'Nilai tambah penelitian terhadap pengetahuan, praktik, atau kebijakan.',
    ],
    [
      'FINER',
      'Kerangka untuk mengevaluasi kelayakan pertanyaan penelitian berdasarkan Feasible, Interesting, Novel, Ethical, dan Relevant.',
    ],
  ],

  takeaways: [
    'Research gap adalah bagian pengetahuan yang belum lengkap atau belum pasti.',
    'Research gap ditemukan melalui evaluasi literatur, bukan melalui asumsi pribadi.',
    'Topik yang belum pernah diteliti belum tentu memiliki nilai ilmiah.',
    'Perbedaan populasi, metode, konteks, dan hasil dapat menjadi kandidat research gap.',
    'Literature matrix membantu menemukan pola dan keterbatasan penelitian terdahulu.',
    'Research gap harus penting, didukung bukti, dan dapat dijawab.',
    'Research question dan research objective harus langsung menanggapi research gap.',
    'Desain penelitian menentukan jenis pertanyaan yang dapat dijawab.',
    'Research gap, novelty, dan contribution memiliki fungsi yang berbeda.',
    'Jangan membuat klaim kebaruan sebelum melakukan pencarian literatur yang memadai.',
    "Gap yang baik harus penting, didukung literatur, dapat dijawab dengan desain yang layak dan tidak mengklaim “yang pertama” tanpa bukti.",
  ],
})