
import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Penelusuran PubMed',
  englishTitle: 'PubMed Research',

  introduction:
    'Bayangkan kamu ingin mencari penelitian mengenai hubungan waktu merawat anggota keluarga dengan kebiasaan makan perempuan lanjut usia. Jika hanya menggunakan mesin pencari umum, kamu mungkin menemukan berita, blog, iklan, dan berbagai informasi yang belum tentu ilmiah. PubMed membantu peneliti menemukan publikasi ilmiah dalam bidang kesehatan, kedokteran, epidemiologi, gizi, dan biomedis. Namun, mendapatkan hasil yang relevan membutuhkan lebih dari sekadar mengetik kata kunci. Peneliti perlu memahami cara kerja pencarian PubMed, Medical Subject Headings (MeSH), operator pencarian, field tags, filter, dan cara mengevaluasi artikel yang ditemukan.',

  objectives: [
    'Memahami pengertian dan fungsi PubMed.',
    'Membedakan PubMed, MEDLINE, dan PubMed Central.',
    'Mengenali informasi penting pada halaman artikel.',
    'Memahami Automatic Term Mapping.',
    'Menggunakan MeSH dan free-text keywords.',
    'Menggunakan field tags dan Boolean operators.',
    'Membangun strategi pencarian dengan Advanced Search.',
    'Menggunakan filter secara tepat.',
    'Menelusuri artikel berdasarkan PMID dan DOI.',
    'Menemukan artikel melalui Similar Articles dan citation searching.',
    'Menyimpan dan mengelola referensi penelitian.',
    'Menerapkan PubMed pada pertanyaan penelitian tesis.',
    "Menyusun dan memeriksa kueri PubMed berbasis MeSH dan title/abstract untuk caregiver, diet dan aktivitas fisik.",
  ],

  analogy:
    "PubMed seperti katalog perpustakaan dengan dua jalan: cari kata yang ditulis pada sampul atau cari label topik pustakawan. Kata kunci menangkap istilah penulis, MeSH membantu menemukan tema yang sama, dan keduanya sebaiknya digunakan bersama.",

  map: [
    'Tentukan research question',
    'Identifikasi konsep pencarian',
    'Cari keyword dan MeSH',
    'Bangun PubMed query',
    'Periksa Search Details',
    'Gunakan filter secara hati-hati',
    'Baca dan evaluasi artikel',
    'Simpan referensi',
  ],

  formula: `(
  "Caregivers"[MeSH Terms]
  OR caregiv*[Title/Abstract]
  OR "informal care"[Title/Abstract]
)
AND
(
  "Diet"[MeSH Terms]
  OR "dietary habits"[Title/Abstract]
  OR "dietary diversity"[Title/Abstract]
)
AND
(
  "Aged"[MeSH Terms]
  OR "older adults"[Title/Abstract]
  OR "older women"[Title/Abstract]
  OR elderly[Title/Abstract]
)`,

  sections: [
    [
      "Jembatan ke tesis S2 — kueri PubMed yang bisa dicoba",
      "Referensi NLM PubMed User Guide (https://pubmed.ncbi.nlm.nih.gov/help/): tag [MeSH Terms] mencari istilah terindeks, [tiab] mencari title/abstract dan bidang terkait. Istilah bertag membatasi pencarian dibanding kata tanpa tag; gabungkan karena artikel baru bisa belum diberi MeSH.",
      "Blok A: (\"Caregivers\"[MeSH Terms] OR caregiv*[tiab] OR \"informal care\"[tiab] OR \"family care\"[tiab]). Blok B: (\"Feeding Behavior\"[MeSH Terms] OR diet*[tiab] OR \"dietary habits\"[tiab] OR meal*[tiab] OR breakfast[tiab]). Blok C: (\"Motor Activity\"[MeSH Terms] OR \"physical activity\"[tiab] OR exercise[tiab] OR walking[tiab]).",
      "Kueri luas A AND (B OR C), atau jalankan A AND B serta A AND C sendiri. Tambahkan (Japan[MeSH Terms] OR Japan*[tiab]) hanya sebagai pencarian fokus Jepang, bukan syarat semua penelusuran. Query teks lengkap tersedia di academic-practice/pubmed_queries.txt.",
      "Jangan gunakan filter full text, free full text, usia atau jenis artikel terlalu dini bila tinjauan ingin komprehensif. Filter dapat melewatkan studi yang belum terindeks atau tidak tersedia gratis. Pastikan istilah MeSH, phrase dan wildcard bekerja melalui Advanced Search → History → Search Details."
    ],
    [
      "Latihan S3 — dari PMID ke pencarian topik",
      "Buka https://pubmed.ncbi.nlm.nih.gov/36930838/ dan https://pubmed.ncbi.nlm.nih.gov/32215356/. Catat penulis, tahun, DOI/PMID, populasi, paparan, outcome dan desain dari abstrak. Jangan menyamakan caregiver status atau stress dengan durasi caregiving.",
      "Masukkan kueri A AND B, A AND C dan versi Jepang. Periksa Search Details untuk warning, ekspansi istilah dan hasil aktual. Jika kueri tidak menemukan seed, perluas sinonim dan cek apakah seed memang memenuhi kriteria.",
      "Gunakan Show Index/MeSH Database untuk memeriksa istilah; cek riwayat query dan simpan strategi, tanggal, jumlah hasil dan ekspor sitasi ke pengelola referensi. Jangan mengandalkan ingatan terhadap History karena riwayat dapat kedaluwarsa.",
      "Latihan jawaban: OR memperluas istilah dalam konsep; AND mengharuskan konsep bertemu. Contoh query bukan pencarian sistematis yang sudah dilakukan. Jumlah hasil tidak ditentukan di muka dan berubah seiring pembaruan database."
    ],
    [
      'Apa Itu PubMed?',

      'PubMed adalah layanan pencarian literatur biomedis dan kesehatan yang disediakan oleh National Library of Medicine (NLM). PubMed menyediakan catatan publikasi ilmiah yang biasanya berisi judul, penulis, jurnal, tahun publikasi, abstrak jika tersedia, dan tautan menuju sumber artikel.',

      `PubMed dapat digunakan untuk mencari penelitian mengenai:

- Nutrition.
- Epidemiology.
- Public health.
- Nursing.
- Caregiving.
- Aging.
- Physical activity.
- Clinical research.
- Medical statistics.

Contoh pencarian:

nutrition AND older adults

Pencarian tersebut membantu menemukan publikasi yang berkaitan dengan ilmu gizi dan populasi lanjut usia.

Dalam penelitian tesis, PubMed dapat membantu:

1. Menemukan penelitian terdahulu.
2. Mengidentifikasi research gap.
3. Menentukan instrumen pengukuran.
4. Memahami desain penelitian.
5. Membandingkan hasil dalam Discussion.
6. Menemukan systematic review yang relevan.

Analogi:

PubMed seperti katalog perpustakaan ilmiah.

Katalog membantu menemukan lokasi dan informasi sebuah buku, tetapi tidak selalu menyediakan seluruh isi buku secara gratis.`,
    ],

    [
      'Perbedaan PubMed, MEDLINE, dan PubMed Central',

      'Ketiga layanan tersebut berkaitan dengan literatur biomedis, tetapi memiliki fungsi dan cakupan yang berbeda.',

      `PUBMED

Layanan untuk mencari catatan publikasi ilmiah.

Informasi yang tersedia dapat mencakup judul, abstrak, penulis, dan tautan artikel.

MEDLINE

Basis data bibliografi utama NLM yang menjadi bagian penting dari PubMed.

Publikasinya diindeks menggunakan Medical Subject Headings atau MeSH.

PUBMED CENTRAL — PMC

Repositori digital yang menyediakan akses gratis ke teks lengkap publikasi biomedis dan kesehatan yang tersimpan di dalamnya.

Analogi:

PubMed:
Katalog perpustakaan.

MEDLINE:
Koleksi catatan buku yang dipilih dan dikategorikan secara sistematis.

PMC:
Ruang penyimpanan yang menyediakan isi buku untuk dibaca.

Tidak semua artikel di PubMed memiliki teks lengkap di PMC.

Tidak semua catatan PubMed merupakan bagian dari MEDLINE.`,
    ],

    [
      'Mengenal Halaman Artikel PubMed',

      'Sebuah halaman artikel PubMed memiliki beberapa komponen penting. Peneliti perlu memahami setiap komponen agar dapat mengevaluasi relevansi dan mencatat referensi dengan tepat.',

      `TITLE

Judul penelitian.

AUTHORS

Nama-nama penulis penelitian.

JOURNAL

Nama jurnal tempat artikel diterbitkan.

PUBLICATION DATE

Tanggal atau tahun publikasi.

ABSTRACT

Ringkasan tujuan, metode, hasil, dan kesimpulan apabila tersedia.

PMID

Nomor identitas catatan artikel di PubMed.

DOI

Identitas digital publikasi yang dapat digunakan untuk menuju sumber artikel apabila tersedia.

PMCID

Identitas artikel yang tersimpan dalam PubMed Central.

MeSH TERMS

Istilah subjek terkontrol apabila telah tersedia pada catatan.

PUBLICATION TYPE

Keterangan mengenai jenis publikasi.

FULL-TEXT LINKS

Tautan menuju sumber artikel lengkap.

Analogi:

Halaman artikel PubMed seperti kartu identitas sebuah penelitian.

Sebelum membaca seluruh artikel, kamu dapat mengenali penelitian tersebut melalui informasi yang tercantum pada kartunya.

Periksa juga apakah terdapat catatan koreksi atau pencabutan publikasi.`,
    ],

    [
      'Automatic Term Mapping — ATM',

      'Automatic Term Mapping adalah proses ketika PubMed mencoba menerjemahkan istilah pencarian yang dimasukkan pengguna ke dalam bentuk pencarian yang sesuai. Pemetaan dapat melibatkan istilah MeSH, variasi kata, dan istilah lain yang berkaitan.',

      `Contoh:

Pengguna memasukkan:

heart attack

PubMed dapat mencoba menghubungkan istilah tersebut dengan konsep:

Myocardial Infarction

dan istilah lain berdasarkan aturan pemetaannya.

Contoh sederhana lainnya:

Pengguna mencari:

caregivers

Sistem dapat mencoba menemukan konsep MeSH yang sesuai serta istilah bebas terkait.

Namun, jangan menganggap PubMed selalu memahami maksud penelitian dengan tepat.

Cara memeriksanya:

1. Jalankan pencarian.
2. Buka Advanced Search.
3. Temukan pencarian dalam bagian History.
4. Buka Search Details.
5. Periksa penerjemahan query dan peringatan yang muncul.

Analogi:

Ketika mengetik kata "dokter" pada sistem pencarian, sistem mungkin mencoba memahami bahwa istilah tersebut berkaitan dengan physician.

ATM membantu menerjemahkan istilah pengguna, tetapi peneliti tetap perlu memastikan terjemahannya sesuai.

Contoh pemetaan di atas merupakan ilustrasi, bukan hasil Search Details yang diperoleh dari pencarian aktual.`,
    ],

    [
      'Apa Itu MeSH?',

      'Medical Subject Headings atau MeSH merupakan kosakata terkontrol yang digunakan untuk mengelompokkan topik literatur biomedis. MeSH membantu menyatukan konsep yang sama meskipun penulis menggunakan kata-kata yang berbeda.',

      `Contoh konsep pencarian:

Caregiver.
Family caregiver.
Informal caregiver.

Istilah MeSH yang relevan untuk diperiksa:

Caregivers.

Contoh konsep lainnya:

Older people.
Elderly.
Older adults.

Istilah MeSH yang relevan:

Aged.

Contoh PubMed query:

"Caregivers"[MeSH Terms]

AND

"Aged"[MeSH Terms]

Analogi:

Bayangkan terdapat tiga buku:

Buku A:
Nutrition in elderly people.

Buku B:
Healthy diets among older adults.

Buku C:
Food intake in aging populations.

Ketiganya menggunakan judul berbeda, tetapi dapat memiliki kategori subjek yang berkaitan.

MeSH membantu mencari berdasarkan kategori konsep, bukan hanya kata yang tertulis pada judul.

Periksa definisi dan cakupan MeSH sebelum menggunakannya. Sebuah istilah MeSH tidak selalu sama persis dengan definisi variabel penelitian.`,
    ],

    [
      'Memahami MeSH Hierarchy',

      'Istilah MeSH memiliki struktur hierarkis. Suatu konsep dapat berada di bawah kategori yang lebih luas dan memiliki istilah lain yang lebih spesifik. Secara default, pencarian MeSH umumnya mencakup istilah yang lebih sempit di bawah konsep tersebut.',

      `Contoh ilustrasi:

Age Groups

↓

Adult

↓

Aged

↓

Aged, 80 and over

Untuk melihat hierarki sebenarnya, buka catatan konsep pada MeSH Browser.

Contoh:

"Aged"[mh]

Pencarian MeSH biasa dapat mencakup konsep yang lebih sempit sesuai struktur MeSH.

Jika ingin membatasi pada istilah MeSH tersebut tanpa perluasan ke istilah yang lebih sempit:

"Aged"[mh:noexp]

Analogi:

Ketika mencari buku dengan kategori kendaraan, katalog mungkin juga menyertakan mobil, sepeda motor, dan kendaraan lain yang menjadi subkategori.

Jika hanya menginginkan kategori tertentu, cakupan tersebut dapat dibatasi.

Jangan menggunakan noexp tanpa alasan karena dapat melewatkan studi yang relevan.`,
    ],

    [
      'MeSH vs Free-text Keywords',

      'MeSH membantu pencarian berdasarkan konsep yang telah diindeks. Free-text keywords membantu menemukan istilah yang digunakan penulis dalam catatan publikasi, termasuk artikel yang belum memiliki MeSH yang diperlukan.',

      `Contoh tiga artikel hipotetis:

ARTICLE A

Title:
Health behaviors among family caregivers.

MeSH:
Caregivers.

ARTICLE B

Title:
Caregiving duration and diet quality.

MeSH:
Belum tersedia.

ARTICLE C

Title:
Health outcomes in informal care providers.

MeSH:
Caregivers.

Pencarian MeSH saja:

"Caregivers"[mh]

Berpotensi menemukan Article A dan Article C.

Pencarian free-text:

caregiv*[tiab]

Berpotensi menemukan Article A dan Article B berdasarkan informasi yang diberikan.

Gabungan keduanya:

("Caregivers"[mh] OR caregiv*[tiab])

Berpotensi menemukan ketiga artikel.

Analogi:

MeSH mencari melalui label yang diberikan petugas perpustakaan.

Free-text mencari melalui judul dan ringkasan yang ditulis penulis.

Menggunakan kedua pintu dapat membantu meningkatkan cakupan pencarian.

Contoh tersebut menyederhanakan proses pencarian PubMed untuk tujuan pembelajaran.`,
    ],

    [
      'Cara Menemukan Istilah MeSH',

      'MeSH Browser membantu peneliti mencari istilah resmi, membaca definisinya, menemukan entry terms, dan memeriksa posisi istilah dalam hierarki.',

      `LANGKAH 1

Buka:

https://meshb.nlm.nih.gov/

LANGKAH 2

Masukkan konsep penelitian.

Contoh:

Caregiving.

LANGKAH 3

Periksa istilah MeSH yang relevan.

Contoh:

Caregivers.

LANGKAH 4

Baca Scope Note atau definisinya.

Pastikan cakupannya berhubungan dengan pertanyaan penelitian.

LANGKAH 5

Periksa Entry Terms.

Istilah tersebut dapat membantu menemukan variasi bahasa yang relevan.

LANGKAH 6

Periksa Tree Structure.

Lihat apakah terdapat konsep yang lebih luas atau lebih sempit yang sesuai.

LANGKAH 7

Gabungkan dengan free-text keywords.

Contoh:

("Caregivers"[mh] OR caregiv*[tiab] OR "informal care"[tiab])

Analogi:

Sebelum menggunakan sebuah label pada katalog perpustakaan, kamu perlu memastikan label tersebut berarti hal yang benar-benar sedang dicari.`,
    ],

    [
      'Memahami Field Tags PubMed',

      'Field tags membatasi lokasi suatu istilah dicari dalam catatan publikasi. Peneliti dapat mencari berdasarkan judul, abstrak, MeSH, penulis, jurnal, dan informasi lainnya.',

      `TITLE/ABSTRACT

[tiab]

Contoh:

"dietary diversity"[tiab]

TITLE

[ti]

Contoh:

"physical activity"[ti]

MeSH TERMS

[mh]

Contoh:

"Caregivers"[mh]

AUTHOR

[au]

Contoh:

Smith J[au]

JOURNAL

[ta]

Contoh:

Nutrients[ta]

PUBLICATION DATE

[dp]

Contoh:

2020:2025[dp]

PUBLICATION TYPE

[pt]

Contoh:

"Systematic Review"[pt]

LANGUAGE

[la]

Contoh:

english[la]

PUBMED ID

[pmid]

Contoh:

Nomor PMID aktual diikuti [pmid].

Analogi:

Field tags seperti meminta petugas perpustakaan mencari informasi pada bagian tertentu dari kartu katalog.

Mencari nama seseorang pada judul berbeda dengan mencarinya pada kolom penulis.

Field tags dapat membatasi pemetaan otomatis dan cakupan pencarian. Gunakan sesuai tujuan.`,
    ],

    [
      'Menggunakan Boolean Operators di PubMed',

      'Boolean operators menghubungkan beberapa istilah atau kelompok konsep. PubMed menyediakan AND, OR, dan NOT untuk mengatur hubungan logis pencarian.',

      `AND

caregiv*[tiab] AND nutrition[tiab]

Memerlukan kedua kondisi pencarian.

OR

caregiver[tiab] OR caregiving[tiab]

Memerlukan setidaknya salah satu kondisi.

NOT

caregiv*[tiab] NOT children[tiab]

Mengecualikan catatan yang memenuhi kondisi children pada bidang pencarian tersebut.

Contoh gabungan:

("Caregivers"[mh] OR caregiv*[tiab])
AND
("Aged"[mh] OR elderly[tiab])

Tanda kurung memastikan setiap kelompok diperlakukan sebagai satu unit logis.

Analogi:

OR seperti memilih beberapa pintu masuk menuju ruangan yang sama.

AND seperti melewati dua pemeriksaan yang keduanya harus dipenuhi.

NOT seperti melarang orang dengan karakteristik tertentu masuk.

Gunakan NOT secara hati-hati karena dapat menghapus artikel yang relevan.`,
    ],

    [
      'Advanced Search dan Search History',

      'Advanced Search membantu membangun query secara bertahap, mencari istilah berdasarkan bidang, melihat riwayat pencarian, dan menggabungkan beberapa pencarian sebelumnya.',

      `Contoh:

SEARCH #1 — EXPOSURE

("Caregivers"[mh] OR caregiv*[tiab])

SEARCH #2 — POPULATION

("Aged"[mh] OR elderly[tiab] OR "older adults"[tiab])

SEARCH #3 — DIETARY OUTCOME

("dietary habits"[tiab] OR "dietary diversity"[tiab])

SEARCH #4 — PHYSICAL ACTIVITY OUTCOME

("Exercise"[mh] OR "physical activity"[tiab])

Gabungkan melalui Search History:

#1 AND #2 AND #3

Untuk mencari caregiving dan dietary habits pada lansia.

#1 AND #2 AND #4

Untuk mencari caregiving dan physical activity pada lansia.

Analogi:

Advanced Search seperti menyimpan beberapa potongan puzzle yang telah disusun.

Kamu dapat menggabungkan potongan tersebut kembali tanpa menyusun semuanya dari awal.

Nomor pencarian mengikuti riwayat pada sesi pencarian yang sedang digunakan. Nomor pada contoh tidak otomatis berlaku pada sesi PubMed yang sebenarnya.`,
    ],

    [
      'Memeriksa Search Details',

      'Search Details membantu mengetahui strategi yang sebenarnya digunakan PubMed ketika memproses query. Hal ini penting karena istilah yang dimasukkan dapat diterjemahkan secara otomatis.',

      `Contoh:

Query yang dimasukkan:

caregiving nutrition elderly

Hal yang perlu diperiksa:

- Apakah caregiving dipetakan ke konsep yang relevan?
- Apakah nutrition diterjemahkan sesuai maksud penelitian?
- Apakah elderly dihubungkan dengan kelompok usia yang tepat?
- Apakah terdapat istilah yang tidak dikenali?
- Apakah tanda kutip dan field tags diproses sesuai harapan?

Jika ditemukan pemetaan yang terlalu luas:

Gunakan istilah yang lebih spesifik.

Jika hasil terlalu sempit:

Tambahkan sinonim atau evaluasi pembatasan bidang.

Analogi:

Search Details seperti membuka kembali petunjuk navigasi dan memeriksa rute yang dipilih oleh aplikasi.

Walaupun alamat yang dimasukkan benar, kita masih perlu memastikan bahwa rutenya sesuai kebutuhan.

Simpan query yang benar-benar digunakan untuk dokumentasi penelitian.`,
    ],

    [
      'Menggunakan Filter PubMed',

      'Filter membantu membatasi hasil pencarian berdasarkan karakteristik tertentu. Penggunaannya harus sesuai dengan tujuan dan kriteria penelitian, bukan hanya untuk mengurangi jumlah artikel.',

      `Contoh filter:

Publication Date.

Article Type.

Language.

Species.

Age.

Text Availability.

Contoh penggunaan yang sesuai:

Jika penelitian hanya mengkaji bukti yang diterbitkan dalam periode tertentu karena perubahan kebijakan, filter tanggal dapat digunakan dengan alasan yang jelas.

Contoh penggunaan yang perlu dihindari:

Memilih hanya artikel Free Full Text untuk systematic review tanpa alasan metodologis yang memadai.

Risiko:

Artikel relevan yang tersedia melalui langganan universitas atau penerbit dapat ikut terhapus.

Beberapa filter bergantung pada informasi pengindeksan yang tersedia. Artikel yang belum memiliki informasi tersebut mungkin terlewat.

Analogi:

Filter seperti saringan.

Saringan yang tepat membantu memilih informasi yang dibutuhkan.

Saringan yang terlalu rapat dapat ikut menghilangkan informasi penting.

Catat seluruh filter dan periksa apakah filter sebelumnya masih aktif sebelum menjalankan pencarian lain.`,
    ],

    [
      'Mengenali Jenis Artikel Ilmiah',

      'PubMed memuat berbagai jenis publikasi. Peneliti perlu mengenali fungsi setiap jenis artikel dan memilihnya berdasarkan pertanyaan yang ingin dijawab.',

      `ORIGINAL RESEARCH

Melaporkan penelitian dan data primer atau analisis yang dilakukan peneliti.

CROSS-SECTIONAL STUDY

Mengkaji distribusi dan hubungan antarvariabel dalam satu periode.

COHORT STUDY

Mengkaji hubungan paparan dengan outcome melalui pemantauan atau informasi urutan waktu.

RANDOMIZED CONTROLLED TRIAL

Mengevaluasi efek intervensi menggunakan penempatan kelompok secara acak.

SYSTEMATIC REVIEW

Mengidentifikasi, mengevaluasi, dan menyintesis bukti menggunakan metode yang terencana.

META-ANALYSIS

Menggabungkan estimasi dari studi yang sesuai secara statistik.

NARRATIVE REVIEW

Memberikan pembahasan literatur dalam suatu topik dengan pendekatan naratif.

Analogi:

Artikel penelitian primer seperti bahan makanan.

Systematic review mengumpulkan dan mengevaluasi bahan tersebut secara sistematis.

Meta-analysis menggabungkan informasi kuantitatif yang sesuai.

Jenis artikel terbaik bergantung pada pertanyaan penelitian dan kualitas metodenya, bukan hanya label desainnya.`,
    ],

    [
      'Menemukan Artikel Menggunakan PMID dan DOI',

      'PMID adalah pengenal catatan artikel dalam PubMed. DOI adalah pengenal digital publikasi. PMCID digunakan untuk mengenali artikel yang disimpan dalam PubMed Central.',

      `PMID

PubMed Identifier.

Bentuk tautan:

https://pubmed.ncbi.nlm.nih.gov/PMID/

Ganti PMID dengan nomor artikel yang sebenarnya.

DOI

Digital Object Identifier.

Contoh pola:

10.xxxx/xxxxx

Artikel dapat ditelusuri melalui:

https://doi.org/

PMCID

PubMed Central Identifier.

Contoh pola:

PMC diikuti nomor.

Analogi:

PMID seperti nomor katalog perpustakaan.

DOI seperti pengenal digital sebuah publikasi.

PMCID seperti nomor koleksi teks lengkap di ruang penyimpanan PMC.

Ketiganya memiliki fungsi berbeda.

Jangan mengarang nomor identitas artikel. Selalu ambil dari halaman publikasi yang sebenarnya.`,
    ],

    [
      'Memanfaatkan Similar Articles dan Citation Searching',

      'Setelah menemukan satu artikel relevan, peneliti dapat menelusuri publikasi tambahan melalui fitur artikel serupa, daftar referensi, dan artikel yang mengutipnya.',

      `Misalkan kamu menemukan Artikel A mengenai caregiving dan dietary diversity.

SIMILAR ARTICLES

PubMed dapat menampilkan publikasi lain yang dinilai berkaitan dengan Artikel A.

BACKWARD SEARCHING

Periksa penelitian yang dikutip oleh Artikel A.

FORWARD SEARCHING

Cari penelitian yang mengutip Artikel A setelah diterbitkan.

Penelusuran sitasi juga dapat dilakukan melalui sumber lain yang sesuai.

Analogi:

Satu artikel yang relevan seperti sebuah pintu menuju ruangan yang berisi berbagai penelitian lainnya.

Dari satu artikel, kamu dapat menemukan teori, metode, dan penelitian lanjutan yang berkaitan.

Hasil artikel serupa dan jaringan sitasi tetap harus disaring berdasarkan kriteria penelitian.`,
    ],

    [
      'Membaca Abstract Sebelum Full Text',

      'Abstract membantu peneliti menilai relevansi awal artikel. Namun, penilaian kualitas penelitian dan pengambilan hasil terperinci biasanya memerlukan pembacaan teks lengkap.',

      `Saat membaca abstract, periksa:

POPULATION

Siapa yang diteliti?

EXPOSURE

Variabel paparan apa yang digunakan?

OUTCOME

Apa outcome yang dilaporkan?

METHODS

Apa desain dan metode analisisnya?

RESULTS

Apa temuan utamanya?

CONCLUSION

Apakah kesimpulan sesuai dengan hasil?

Contoh:

Jika artikel membahas caregiving tetapi hanya mengukur kesehatan mental, artikel tersebut mungkin tidak sesuai untuk review yang hanya memasukkan penelitian mengenai dietary habits.

Namun, artikel itu mungkin tetap berguna untuk konteks teori yang lebih luas.

Analogi:

Abstract seperti sinopsis buku.

Sinopsis membantu menentukan apakah buku tersebut menarik dan relevan.

Untuk memahami seluruh isi, kita perlu membaca bukunya.`,
    ],

    [
      'Mengakses Full-text Article',

      'PubMed menyediakan catatan publikasi dan tautan menuju sumber artikel. Akses teks lengkap dapat tersedia secara gratis atau membutuhkan akses institusi, tergantung penerbit dan sumber penyimpanannya.',

      `Beberapa pendekatan:

1. Periksa Free Full Text atau tautan PMC.

2. Buka tautan publisher pada halaman artikel.

3. Gunakan DOI untuk menelusuri sumber publikasi.

4. Periksa akses melalui perpustakaan universitas.

5. Cari versi yang dibagikan secara sah dalam repositori institusi.

6. Jika diperlukan, hubungi penulis untuk meminta akses sesuai hak distribusi.

Analogi:

Katalog perpustakaan menunjukkan buku yang tersedia, tetapi beberapa buku perlu dipinjam melalui layanan tertentu.

Jangan langsung mengeluarkan penelitian hanya karena teks lengkapnya tidak langsung tersedia dari PubMed.

Gunakan akses resmi dan catat apabila laporan tidak berhasil diperoleh.`,
    ],

    [
      'Menyimpan Artikel dan Search Strategy',

      'PubMed menyediakan beberapa fasilitas untuk mengelola pencarian dan publikasi yang ditemukan. Peneliti sebaiknya menyimpan strategi pencarian sekaligus informasi bibliografi artikel.',

      `CLIPBOARD

Digunakan untuk mengumpulkan catatan artikel sementara.

CITE

Menyediakan contoh format sitasi yang dapat diperiksa dan disesuaikan.

CITATION MANAGER

Dapat digunakan untuk mengekspor catatan dalam format yang dapat diimpor ke pengelola referensi yang kompatibel.

MY NCBI

Dapat digunakan untuk menyimpan pencarian dan mengatur pembaruan hasil pencarian.

REFERENCE MANAGER

Contoh:

- Zotero.
- Mendeley.
- EndNote.

Analogi:

Saat mencari buku di perpustakaan, kita dapat menyimpan daftar buku dalam sebuah notebook agar tidak perlu mencari dari awal.

Demikian pula, simpan query, tanggal pencarian, dan data bibliografi secara teratur.

Clipboard bukan tempat penyimpanan permanen.

Selalu periksa hasil ekspor dan format sitasi terhadap sumber asli.`,
    ],

    [
      'Strategi PubMed untuk Penelitian Tesis',

      'Penelitian yang memiliki beberapa outcome tidak selalu membutuhkan satu query yang memaksa semua outcome muncul bersama. Pencarian dapat dibagi menjadi beberapa kelompok untuk meningkatkan cakupan bukti.',

      `RESEARCH TOPIC

Associations of Caregiving Time with Dietary Habits and Physical Activity among Older Women.

SEARCH 1 — Diet

("Caregivers"[mh] OR caregiv*[tiab])

AND

("Diet"[mh]
OR "dietary habits"[tiab]
OR "dietary diversity"[tiab]
OR "diet quality"[tiab])

AND

("Aged"[mh]
OR elderly[tiab]
OR "older women"[tiab]
OR "older adults"[tiab])

SEARCH 2 — Physical Activity

("Caregivers"[mh] OR caregiv*[tiab])

AND

("Exercise"[mh]
OR "physical activity"[tiab]
OR exercise[tiab]
OR walking[tiab])

AND

("Aged"[mh]
OR elderly[tiab]
OR "older women"[tiab]
OR "older adults"[tiab])

Setelah menjalankan pencarian:

- Periksa Search Details.
- Periksa apakah artikel relevan ditemukan.
- Cari sinonim tambahan dari artikel yang diperoleh.
- Uji pencarian dengan dan tanpa pembatas populasi.
- Dokumentasikan setiap strategi.
- Gabungkan hasil dan lakukan deduplikasi.

Ini merupakan strategi pencarian awal, bukan query sistematis yang telah divalidasi.`,
    ],

    [
      'Menilai Kualitas Artikel PubMed',

      'Keberadaan sebuah artikel pada PubMed tidak otomatis menunjukkan bahwa metode penelitian tersebut bebas dari bias atau kesimpulannya pasti benar.',

      `Sebelum menggunakan artikel sebagai referensi, periksa:

Apakah desain sesuai dengan pertanyaan penelitian?

Apakah populasi dijelaskan dengan baik?

Apakah exposure dan outcome diukur secara tepat?

Apakah metode statistik sesuai?

Apakah faktor perancu penting dipertimbangkan?

Apakah hasil dilaporkan secara lengkap?

Apakah kesimpulan sesuai dengan kekuatan bukti?

Apakah terdapat koreksi atau pencabutan artikel?

Analogi:

Sebuah buku yang tersedia di perpustakaan belum tentu memiliki isi yang sepenuhnya benar untuk semua konteks.

Peneliti tetap perlu membaca dan mengevaluasinya.

Gunakan PubMed sebagai alat menemukan bukti, bukan sebagai pengganti critical appraisal.`,
    ],

    [
      'Kesalahan Umum Menggunakan PubMed',

      'Strategi yang terlalu sederhana atau terlalu sempit dapat menyebabkan penelitian penting terlewat. Peneliti perlu memeriksa pencarian secara iteratif.',

      `KESALAHAN 1

Mengetik judul tesis sebagai satu frasa panjang.

Perbaikan:
Pecah menjadi beberapa kelompok konsep.

KESALAHAN 2

Hanya menggunakan satu keyword.

Perbaikan:
Tambahkan sinonim dan istilah terkait.

KESALAHAN 3

Hanya menggunakan MeSH.

Perbaikan:
Gabungkan dengan free-text keywords.

KESALAHAN 4

Tidak memeriksa Search Details.

Perbaikan:
Periksa pemetaan istilah dan peringatan pencarian.

KESALAHAN 5

Menggunakan terlalu banyak filter.

Perbaikan:
Gunakan pembatas yang sesuai dengan kriteria penelitian.

KESALAHAN 6

Hanya mencari artikel yang mendukung hipotesis.

Perbaikan:
Gunakan strategi yang netral.

KESALAHAN 7

Mengutip detail penelitian hanya dari judul.

Perbaikan:
Baca abstrak dan teks lengkap yang relevan.

KESALAHAN 8

Tidak menyimpan query dan tanggal pencarian.

Perbaikan:
Dokumentasikan setiap pencarian secara lengkap.`,
    ],
  ],

  example: `PRAKTIK PUBMED UNTUK PENELITIAN TESIS

RESEARCH QUESTION

Is caregiving time associated with dietary habits and physical activity among older women?


STEP 1 — DEVELOP CONCEPT GROUPS

Population:

"Aged"[mh]
elderly[tiab]
"older adults"[tiab]
"older women"[tiab]

Exposure:

"Caregivers"[mh]
caregiv*[tiab]
"informal care"[tiab]

Dietary outcomes:

"Diet"[mh]
"dietary habits"[tiab]
"dietary diversity"[tiab]
"diet quality"[tiab]


STEP 2 — BUILD THE SEARCH QUERY

("Caregivers"[mh] OR caregiv*[tiab] OR "informal care"[tiab])

AND

("Diet"[mh] OR "dietary habits"[tiab] OR "dietary diversity"[tiab] OR "diet quality"[tiab])

AND

("Aged"[mh] OR elderly[tiab] OR "older adults"[tiab] OR "older women"[tiab])


STEP 3 — RUN THE SEARCH

Buka:

https://pubmed.ncbi.nlm.nih.gov/

Salin query dan jalankan pencarian.


STEP 4 — CHECK SEARCH DETAILS

Buka Advanced Search.

Periksa History dan Search Details.

Pastikan tidak terdapat kesalahan istilah atau pembatasan yang tidak disengaja.


STEP 5 — READ SEARCH RESULTS

Untuk setiap artikel yang berpotensi relevan, catat:

Title.
Authors.
Publication year.
Journal.
PMID.
DOI.
Population.
Exposure.
Outcome.
Study design.


STEP 6 — REVIEW THE ABSTRACT

Apakah artikel membahas caregiving?

Apakah populasi relevan?

Apakah outcome sesuai dengan pertanyaan?

Apakah teks lengkap perlu diperiksa?


STEP 7 — REPEAT FOR PHYSICAL ACTIVITY

Ganti kelompok dietary outcomes dengan:

("Exercise"[mh] OR "physical activity"[tiab] OR exercise[tiab] OR walking[tiab])


STEP 8 — EXPORT AND DOCUMENT

Simpan strategi pencarian.

Catat tanggal aktual dan jumlah hasil.

Ekspor referensi yang ditemukan.

Gabungkan hasil dari kedua pencarian dan lakukan deduplikasi.


STEP 9 — CONNECT TO RESEARCH GAP

Bandingkan hasil penelitian terdahulu berdasarkan:

Population.
Exposure assessment.
Outcome assessment.
Study design.
Main findings.
Limitations.

Tentukan apakah masih terdapat pertanyaan penting yang belum terjawab.

Research gap harus didasarkan pada hasil sintesis bukti, bukan pada dugaan bahwa suatu topik belum pernah diteliti.`,

  quiz: {
    question:
      'Sebuah artikel baru mengenai caregiving belum memiliki indeks MeSH. Strategi manakah yang paling sesuai untuk meningkatkan peluang menemukan artikel tersebut bersama artikel yang sudah terindeks?',

    options: [
      'Menggunakan hanya "Caregivers"[mh]',
      'Menggunakan ("Caregivers"[mh] OR caregiv*[tiab])',
      'Menggunakan "Caregivers"[mh] AND "Caregivers"[mh]',
      'Menghapus seluruh free-text keywords',
    ],

    answer:
      'Menggunakan ("Caregivers"[mh] OR caregiv*[tiab])',

    explanation:
      'Gabungan MeSH dan istilah bebas dapat membantu menemukan artikel yang telah diindeks berdasarkan konsep serta artikel yang menggunakan istilah tersebut pada judul atau abstrak. OR memungkinkan salah satu kondisi terpenuhi.',
  },

  glossary: [
    [
      'PubMed',
      'Layanan pencarian catatan literatur biomedis dan kesehatan.',
    ],
    [
      'MEDLINE',
      'Basis data bibliografi utama NLM dengan pengindeksan MeSH.',
    ],
    [
      'PubMed Central',
      'Repositori digital yang menyediakan teks lengkap publikasi biomedis dan kesehatan yang tersimpan di dalamnya.',
    ],
    [
      'MeSH',
      'Kosakata subjek terkontrol untuk literatur biomedis.',
    ],
    [
      'Automatic Term Mapping',
      'Proses penerjemahan otomatis istilah pencarian oleh PubMed.',
    ],
    [
      'Scope Note',
      'Definisi atau penjelasan cakupan suatu istilah MeSH.',
    ],
    [
      'Entry Terms',
      'Istilah yang digunakan untuk membantu mengarahkan pencarian menuju konsep MeSH terkait.',
    ],
    [
      'MeSH Hierarchy',
      'Struktur kategori konsep MeSH dari istilah luas hingga lebih spesifik.',
    ],
    [
      'Free-text Keyword',
      'Istilah pencarian yang menggunakan bahasa atau kata yang terdapat pada catatan publikasi.',
    ],
    [
      'Field Tag',
      'Penanda bidang tertentu dalam pencarian PubMed.',
    ],
    [
      'Advanced Search',
      'Fasilitas untuk membangun, memeriksa, dan menggabungkan query.',
    ],
    [
      'Search Details',
      'Informasi mengenai bagaimana PubMed menerjemahkan query.',
    ],
    [
      'Search History',
      'Riwayat pencarian yang dapat digunakan untuk melihat dan menggabungkan query.',
    ],
    [
      'PMID',
      'Nomor identitas unik catatan publikasi dalam PubMed.',
    ],
    [
      'DOI',
      'Pengenal digital suatu publikasi atau objek digital.',
    ],
    [
      'PMCID',
      'Nomor identitas publikasi yang tersedia dalam PubMed Central.',
    ],
    [
      'Similar Articles',
      'Fitur untuk menemukan publikasi yang memiliki keterkaitan dengan artikel tertentu.',
    ],
    [
      'Clipboard',
      'Fasilitas untuk mengumpulkan sementara catatan artikel.',
    ],
    [
      'My NCBI',
      'Layanan akun NCBI untuk menyimpan pencarian, preferensi, dan pembaruan tertentu.',
    ],
  ],

  takeaways: [
    'PubMed membantu menemukan literatur biomedis dan kesehatan.',
    'PubMed, MEDLINE, dan PMC memiliki fungsi yang berbeda.',
    'Gabungkan MeSH dan free-text keywords untuk meningkatkan cakupan.',
    'Gunakan AND antar-konsep dan OR antar-sinonim.',
    'Periksa Scope Note dan hierarki MeSH.',
    'Gunakan field tags sesuai kebutuhan pencarian.',
    'Periksa penerjemahan query melalui Search Details.',
    'Gunakan filter berdasarkan alasan metodologis.',
    'Pisahkan pencarian outcome apabila penggabungannya terlalu membatasi.',
    'Simpan query, tanggal, hasil, dan identitas artikel yang sebenarnya.',
    'Baca sumber lengkap sebelum mengambil kesimpulan terperinci.',
    'Artikel yang tersedia di PubMed tetap memerlukan critical appraisal.',
    "Gabungkan MeSH dan kata bebas; simpan query aktual dan jumlah hasil agar pencarian bisa direplikasi.",
  ],
})
