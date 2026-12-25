import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Penulisan Tesis',
  englishTitle: 'Thesis Writing',

  introduction:
    'Bayangkan kamu sudah menghabiskan berbulan-bulan membaca jurnal, mengolah data, dan melakukan analisis menggunakan SAS. Sekarang muncul pertanyaan baru, bagaimana cara menceritakan seluruh penelitian tersebut kepada orang lain? Penulisan tesis adalah proses menyusun perjalanan penelitian menjadi sebuah cerita ilmiah yang runtut, didukung bukti, dan dapat diperiksa oleh pembaca.',

  objectives: [
    'Memahami struktur dan fungsi setiap bagian tesis.',
    'Menyusun alur penulisan dari latar belakang hingga kesimpulan.',
    'Membedakan cara menulis metode, hasil, dan pembahasan.',
    'Menyajikan tabel, grafik, dan hasil statistik secara ilmiah.',
    'Menjaga konsistensi, sitasi, serta integritas akademik.',
    'Melakukan pemeriksaan akhir sebelum menyerahkan tesis.',
    "Menyusun kerangka tesis S3 berdasarkan pertanyaan, protokol, codebook, SAP, hasil nyata dan audit integritas akademik.",
  ],

  analogy:
    "Menulis tesis seperti membuat laporan perjalanan dari awal hingga tujuan. Pembaca harus tahu alasan perjalanan, rute yang dipilih, apa yang benar-benar ditemukan dan apa yang masih belum diketahui. Jangan mengarang tempat yang belum dikunjungi.",

  map: [
    'Susun kerangka penulisan',
    'Tentukan judul penelitian',
    'Tulis pendahuluan dan tinjauan pustaka',
    'Jelaskan metode penelitian',
    'Sajikan hasil analisis',
    'Bahas makna temuan',
    'Susun kesimpulan dan abstrak',
    'Periksa dan revisi naskah',
  ],

  sections: [
    [
      "Jembatan ke tesis S2 — susun alur argumentasi yang konsisten",
      "Tesis Ivo Yuliana, Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults (2026), menyusun pendahuluan, metode, hasil, discussion, references, tabel dan abstrak. Dua studi cross-sectional dipisahkan. Hal ini membantu pembaca membedakan pengukuran kuantitatif diet/aktivitas lansia dalam Studi 1 dari item kategorik survei web Studi 2.",
      "Introduction: pentingnya caregiver dan lifestyle, bukti terdahulu, kandidat gap yang telah divalidasi, tujuan. Methods: desain, populasi/setting, etik, instrumen/satuan/waktu, estimand, adjustment, missing dan sensitivitas. Results: alur peserta, deskripsi, estimasi dan CI, tabel. Discussion: temuan, literatur pembanding, penjelasan alternatif, strengths/limitations dan implikasi.",
      "WHO Basic Epidemiology bab 3–4 memberi dasar pelaporan sesuai desain dan ketidakpastian; FAO Dietary Assessment §3.6–3.9 membantu pelaporan validity dan quality control; gunakan pedoman reporting yang relevan serta ketentuan universitas/jurnal. Ikuti integritas sitasi, privasi dan etik.",
      "Pada revisi manuskrip tesis S2, verifikasi denominator web metode 1.168 vs Tabel 3 1.120 dan kovariat yang digunakan; jangan mengarang alur peserta, CI atau kode. Pastikan p tren tidak terbaca sebagai p pairwise."
    ],
    [
      "Capstone 10 — rancang proposal S3 yang siap didiskusikan",
      "Judul usulan, bukan judul penelitian final: “Changes in family caregiving time and subsequent physical activity among older Japanese women: a longitudinal study”. Proposal menuliskan future tense atau proposed methods; hasilnya masih kosong.",
      "Isi proposal: PECO dan tujuan; literature matrix dan gap kandidat; DAG; desain tiga kunjungan 0/6/12; definisi care0/care6/delta_care_7/PA0/PA12; feasibility, ukuran sampel/retensi, ethics dan data management; SAP yang ditandai draft sebelum analisis.",
      "Siapkan tabel kosong: flow baseline→6→12 bulan (N dan alasan), karakteristik baseline/missing, distribusi ΔCare, model primer β per +7 jam/minggu (CI dan N), sensitivitas. Jangan gunakan angka latihan sebagai hasil longitudinal; hanya gunakan simulasi untuk demonstrasi metode di lampiran jika diberi label jelas.",
      "Latihan audit akhir: cocokkan satu kalimat tujuan dengan exposure/outcome di Methods, model SAP dan tabel. Jika pertanyaan longitudinal tetapi data hanya cross-sectional, ubah desain atau pertanyaan dengan supervisor, jangan memaksakan model.",
      "Workbook Kesiapan S3 menyatukan output sepuluh modul. Proposal, gap, instrumen, data dan etik belum final; diskusikan dengan supervisor."
    ],
    [
      '1. Apa sebenarnya sebuah tesis?',
      'Tesis adalah karya ilmiah yang menunjukkan kemampuan mahasiswa dalam mengidentifikasi masalah, memahami penelitian sebelumnya, menggunakan metode ilmiah, menganalisis data, dan menarik kesimpulan berdasarkan bukti.',

      'Tesis yang baik memungkinkan pembaca memahami lima hal utama. Apa masalahnya? Mengapa masalah tersebut penting? Bagaimana penelitian dilakukan? Apa yang ditemukan? Apa arti temuan tersebut?',
    ],

    [
      '2. Kenali struktur utama tesis',
      'Dalam penelitian kesehatan dan epidemiologi, penulisan ilmiah sering mengikuti struktur IMRaD, yaitu Introduction, Methods, Results, and Discussion. Struktur ini membantu pembaca mengikuti perjalanan penelitian secara sistematis.',

      'Introduction menjelaskan alasan penelitian dilakukan. Methods menjelaskan caranya. Results menyampaikan temuan. Discussion menjelaskan makna temuan. Tesis biasanya juga memiliki abstrak, tinjauan pustaka, kesimpulan, daftar pustaka, dan lampiran sesuai pedoman universitas.',
    ],

    [
      '3. Buat kerangka tulisan sebelum memulai',
      'Kerangka tulisan atau outline adalah daftar bagian dan gagasan utama yang akan dikembangkan dalam tesis. Membuat outline membantu penulis mengetahui informasi apa yang diperlukan pada setiap bagian.',

      'Misalnya, pendahuluan dimulai dari peningkatan populasi lanjut usia, kemudian tanggung jawab merawat keluarga, kemungkinan perubahan kebiasaan makan dan aktivitas fisik, keterbatasan penelitian sebelumnya, hingga tujuan penelitian. Setiap paragraf membantu pembaca memahami alasan munculnya paragraf berikutnya.',
    ],

    [
      '4. Menentukan judul penelitian (Title)',
      'Judul yang baik memberikan gambaran mengenai variabel utama, populasi, dan jika relevan, desain penelitian. Gunakan istilah yang spesifik agar pembaca dapat memahami fokus penelitian sejak awal.',

      'Contoh judul untuk penelitian potong lintang adalah “Associations of Caregiving Time with Dietary Habits and Physical Activity among Older Women: A Cross-Sectional Study”. Kata associations menunjukkan bahwa penelitian mempelajari hubungan antarvariabel tanpa langsung menyatakan sebab-akibat.',
    ],

    [
      '5. Menulis pendahuluan (Introduction)',
      'Pendahuluan dapat dibayangkan seperti corong. Mulailah dari masalah yang luas, kemudian persempit pembahasan sampai pembaca memahami pertanyaan penelitian yang spesifik.',

      'Contohnya, jelaskan terlebih dahulu perkembangan populasi lanjut usia. Lanjutkan dengan peran perempuan dalam perawatan keluarga, kemungkinan keterbatasan waktu untuk menjaga kesehatan pribadi, dan alasan hubungan tersebut perlu diteliti. Setiap pernyataan faktual perlu didukung sumber yang relevan.',
    ],

    [
      '6. Menjelaskan kesenjangan penelitian (Research Gap)',
      'Research gap adalah bagian dari pengetahuan ilmiah yang masih belum terjawab dengan baik. Kesenjangan dapat berupa populasi yang belum banyak diteliti, hasil penelitian yang berbeda, keterbatasan metode, atau variabel yang belum diperiksa bersama.',

      'Misalnya, jika tinjauan literatur menunjukkan bahwa penelitian sebelumnya lebih banyak membahas kesehatan mental caregiver, sedangkan kebiasaan makan dan aktivitas fisik perempuan lanjut usia masih jarang dipelajari bersama, kondisi tersebut dapat menjadi alasan untuk melakukan penelitian baru.',
    ],

    [
      '7. Menulis tujuan penelitian (Research Objective)',
      'Tujuan penelitian menjelaskan secara langsung apa yang ingin diketahui. Gunakan kalimat yang spesifik dan sesuai dengan variabel serta desain penelitian.',

      'Contoh kalimat akademik adalah “This study aimed to examine the associations of caregiving time with dietary habits and physical activity among older women.” Artinya, penelitian ini bertujuan mempelajari hubungan waktu merawat keluarga dengan kebiasaan makan dan aktivitas fisik pada perempuan lanjut usia.',
    ],

    [
      '8. Menulis tinjauan pustaka (Literature Review)',
      'Tinjauan pustaka menyatukan pengetahuan dari berbagai penelitian sebelumnya. Penulis perlu membandingkan hasil, metode, populasi, dan keterbatasan penelitian yang relevan.',

      'Bayangkan tiga penelitian tentang caregiving. Penelitian pertama menemukan hubungan dengan pola makan, penelitian kedua tidak menemukan hubungan yang jelas, sedangkan penelitian ketiga menemukan perbedaan berdasarkan dukungan keluarga. Tugas penulis adalah membahas kemungkinan alasan perbedaan tersebut, seperti metode pengukuran atau karakteristik peserta.',
    ],

    [
      '9. Menulis metode penelitian (Methods)',
      'Bagian metode menjelaskan bagaimana penelitian dilakukan dengan cukup rinci agar peneliti lain dapat memahami dan, jika memungkinkan, mengulangi prosesnya.',

      'Jelaskan desain penelitian, lokasi dan periode penelitian, sumber data, populasi, kriteria inklusi dan eksklusi, cara memilih peserta, definisi variabel, instrumen, metode analisis statistik, serta prosedur etik yang diterapkan.',
    ],

    [
      '10. Menjelaskan pengukuran variabel',
      'Pembaca perlu mengetahui bagaimana setiap variabel diperoleh. Jelaskan alat ukur, satuan, periode pengukuran, cara menghitung nilai, dan dasar pembentukan kategori.',

      'Misalnya, jika menggunakan Food Frequency Questionnaire (FFQ), jelaskan periode konsumsi yang ditanyakan, kelompok makanan, pilihan frekuensi, informasi ukuran porsi jika tersedia, dan cara mengolah jawaban. FFQ yang hanya mencatat frekuensi tidak otomatis memberikan informasi konsumsi dalam gram per hari.',
    ],

    [
      '11. Menulis analisis statistik (Statistical Analysis)',
      'Bagian ini menjelaskan bagaimana data diolah untuk menjawab pertanyaan penelitian. Sebutkan metode statistik, alasan pemilihannya, variabel yang disesuaikan, cara menangani data hilang, serta perangkat lunak dan versi yang digunakan.',

      'Contohnya, apabila konsumsi sayur diukur dalam gram per hari dan dianalisis menggunakan regresi linear, penulis dapat menuliskan “Multivariable linear regression was used to examine the association between caregiving time and vegetable intake.” Tambahkan informasi kovariat dan pemeriksaan asumsi sesuai analisis yang benar-benar dilakukan.',
    ],

    [
      '12. Menulis hasil penelitian (Results)',
      'Bagian Results menyajikan apa yang ditemukan melalui analisis. Mulailah dari jumlah peserta, karakteristik responden, hasil analisis utama, kemudian analisis tambahan yang relevan.',

      'Misalnya, “A total of 850 women were included in the analysis. The mean age of the participants was 71.2 years.” Kalimat ini menyampaikan jumlah peserta dan rata-rata usia secara langsung. Penjelasan mengenai kemungkinan penyebab temuan dapat dikembangkan pada bagian Discussion.',
    ],

    [
      '13. Menyajikan tabel dan grafik',
      'Tabel dan grafik membantu pembaca memahami informasi yang sulit dibayangkan melalui paragraf. Setiap tabel sebaiknya memiliki nomor, judul yang informatif, nama variabel, satuan, jumlah peserta, dan catatan mengenai singkatan atau metode statistik.',

      'Contohnya, Table 1 dapat berisi karakteristik peserta berdasarkan kelompok waktu merawat. Table 2 dapat berisi hubungan waktu merawat dengan kebiasaan makan. Table 3 dapat berisi hubungan waktu merawat dengan aktivitas fisik. Pembaca sebaiknya dapat memahami isi tabel tanpa harus mencari seluruh penjelasannya di bagian lain.',
    ],

    [
      '14. Menulis hasil statistik dalam kalimat',
      'Ketika melaporkan hasil regresi, sertakan arah hubungan, besar estimasi, satuan, interval kepercayaan, dan informasi penyesuaian yang relevan. Hindari hanya menyebutkan bahwa suatu hasil signifikan.',

      'Contoh hasil simulasi adalah “Each additional hour of caregiving per day was associated with a 25 g/day lower mean vegetable intake (β = −25, 95% CI: −44 to −6, p = 0.01).” Pembaca dapat mengetahui arah, besar hubungan, dan ketidakpastian estimasinya.',
    ],

    [
      '15. Menulis pembahasan (Discussion)',
      'Pembahasan menjawab pertanyaan “Apa arti hasil penelitian ini?” Mulailah dengan temuan utama, bandingkan dengan penelitian sebelumnya, kemudian jelaskan kemungkinan mekanisme, keterbatasan, dan implikasinya.',

      'Jika perempuan dengan waktu merawat lebih lama memiliki konsumsi sayur lebih rendah, salah satu kemungkinan penjelasannya adalah berkurangnya waktu untuk berbelanja dan memasak. Jika waktu memasak tidak diukur dalam penelitian, jelaskan mekanisme tersebut sebagai kemungkinan yang masih membutuhkan bukti.',
    ],

    [
      '16. Membedakan Results dan Discussion',
      'Cara sederhana membedakan keduanya adalah dengan mengingat bahwa Results menjawab “Apa yang ditemukan?”, sedangkan Discussion menjawab “Mengapa temuan tersebut mungkin terjadi dan apa maknanya?”',

      'Contoh Results adalah “Participants with longer caregiving time reported lower vegetable intake.” Contoh Discussion adalah “One possible explanation is that caregiving responsibilities may reduce the time available for meal preparation.” Kalimat pertama menyampaikan temuan, sedangkan kalimat kedua menawarkan kemungkinan penjelasan.',
    ],

    [
      '17. Menjelaskan kelebihan dan keterbatasan',
      'Setiap penelitian memiliki kelebihan dan keterbatasan. Menjelaskannya secara terbuka membantu pembaca menilai seberapa kuat dan seberapa luas hasil penelitian dapat diterapkan.',

      'Contohnya, jumlah peserta yang besar dapat meningkatkan presisi estimasi. Namun, desain potong lintang dapat menyulitkan penentuan urutan waktu. Pengukuran makanan berdasarkan ingatan juga dapat mengalami kesalahan pelaporan. Jelaskan bagaimana keterbatasan tersebut mungkin memengaruhi hasil.',
    ],

    [
      '18. Menulis kesimpulan (Conclusion)',
      'Kesimpulan merupakan jawaban singkat terhadap tujuan penelitian berdasarkan hasil yang diperoleh. Gunakan bahasa yang sesuai dengan kemampuan desain penelitian dan hindari memperkenalkan hasil baru pada bagian ini.',

      'Contohnya, “Longer caregiving time was associated with lower vegetable intake among older women.” Untuk penelitian potong lintang, kata associated with lebih tepat daripada caused karena urutan waktu dan hubungan sebab-akibat belum dapat dipastikan.',
    ],

    [
      '19. Menulis abstrak (Abstract)',
      'Abstrak adalah ringkasan keseluruhan penelitian. Meskipun diletakkan di bagian awal tesis, abstrak sering lebih mudah ditulis setelah metode, hasil, dan kesimpulan selesai disusun.',

      'Abstrak umumnya mencakup latar belakang singkat, tujuan, metode, hasil utama beserta angka penting, dan kesimpulan. Bayangkan seorang pembaca hanya memiliki waktu satu menit. Setelah membaca abstrak, ia seharusnya sudah memahami inti penelitianmu.',
    ],

    [
      '20. Menjaga sitasi dan integritas akademik',
      'Setiap ide, teori, angka, atau hasil penelitian yang berasal dari sumber lain perlu diberikan atribusi yang tepat. Parafrasa tetap membutuhkan sitasi meskipun kalimatnya sudah ditulis menggunakan kata-kata sendiri.',

      'Periksa apakah artikel yang dikutip benar-benar mendukung pernyataan yang dibuat. Hindari membuat referensi yang tidak tersedia, mengubah hasil analisis agar sesuai hipotesis, atau menyembunyikan temuan yang tidak signifikan. Lindungi identitas dan informasi pribadi peserta penelitian.',
    ],

    [
      '21. Menjaga konsistensi seluruh tesis',
      'Sebuah tesis terdiri dari banyak bagian yang saling terhubung. Perubahan pada satu bagian sering kali mengharuskan perubahan pada bagian lainnya.',

      'Misalnya, setelah pemeriksaan terakhir jumlah peserta berubah dari 850 menjadi 830. Periksa kembali abstrak, metode, diagram pemilihan peserta, tabel, hasil, dan pembahasan. Jika jumlah peserta berbeda antar analisis karena missing data, jelaskan alasannya.',
    ],

    [
      '22. Melakukan revisi dan pemeriksaan akhir',
      'Revisi dapat dilakukan secara bertahap. Pemeriksaan pertama berfokus pada isi ilmiah dan logika penelitian. Pemeriksaan berikutnya berfokus pada angka, bahasa akademik, sitasi, tabel, serta format dokumen.',

      'Sebelum menyerahkan tesis, periksa pedoman resmi universitas, kelengkapan lampiran, persetujuan etik yang relevan, daftar pustaka, nomor halaman, kualitas gambar, dan versi dokumen yang telah diperiksa pembimbing. Pastikan file akhir dapat dibuka dan seluruh tabel dapat dibaca dengan jelas.',
    ],
  ],

  example:
    `Contoh alur penulisan tesis
    (seluruh angka merupakan data simulasi)

    TITLE

    Association between Caregiving Time
    and Vegetable Intake among Older Women:
    A Cross-Sectional Study

    INTRODUCTION

    Caregiving responsibilities may limit
    the time available for food preparation
    and other health-related activities.

    OBJECTIVE

    This study aimed to examine the association
    between caregiving time and vegetable
    intake among older women.

    METHODS

    A cross-sectional study was conducted
    among 850 women aged 65 years or older.

    Caregiving time was measured in hours
    per day, and vegetable intake was
    measured in grams per day.

    Multivariable linear regression was used
    to estimate the association after adjustment
    for age and household income.

    RESULTS

    Each additional hour of caregiving per day
    was associated with a 25 g/day lower mean
    vegetable intake.

    β = −25 g/day per additional hour/day
    95% CI = −44 to −6
    p = 0.01

    DISCUSSION

    One possible explanation is that women
    with greater caregiving responsibilities
    may have less time to purchase and
    prepare vegetables.

    LIMITATIONS

    The cross-sectional design limited our
    ability to establish the temporal relationship
    between caregiving time and vegetable intake.

    CONCLUSION

    Longer caregiving time was associated
    with lower vegetable intake among
    older women.

    Future longitudinal studies may help
    clarify the temporal relationship.

    Perhatikan bagaimana setiap bagian
    menggunakan variabel, populasi, dan
    tujuan penelitian yang konsisten.`,

  quiz: {
    question:
      'Seorang mahasiswa menemukan bahwa perempuan dengan waktu merawat keluarga lebih lama memiliki konsumsi sayur lebih rendah. Ia menduga hal tersebut terjadi karena keterbatasan waktu memasak, tetapi waktu memasak tidak diukur. Di bagian mana dugaan tersebut sebaiknya dituliskan?',

    options: [
      'Methods, sebagai prosedur pengumpulan data.',
      'Results, sebagai hasil yang sudah terbukti.',
      'Discussion, sebagai kemungkinan penjelasan yang perlu didukung literatur.',
      'Conclusion, sebagai penyebab yang sudah dipastikan.',
    ],

    answer:
      'Discussion, sebagai kemungkinan penjelasan yang perlu didukung literatur.',

    explanation:
      'Keterbatasan waktu memasak merupakan kemungkinan mekanisme yang dapat membantu menjelaskan temuan. Karena variabel tersebut tidak diukur, peneliti harus menyampaikannya secara hati-hati sebagai interpretasi dan menjelaskan keterbatasan bukti yang tersedia.',
  },

  glossary: [
    [
      'Thesis',
      'Karya ilmiah yang menyajikan proses dan hasil penelitian secara sistematis.',
    ],
    [
      'Outline',
      'Kerangka tulisan yang berisi susunan bagian dan gagasan utama.',
    ],
    [
      'IMRaD',
      'Struktur penulisan ilmiah yang terdiri dari Introduction, Methods, Results, and Discussion.',
    ],
    [
      'Abstract',
      'Ringkasan singkat mengenai keseluruhan penelitian.',
    ],
    [
      'Introduction',
      'Bagian yang menjelaskan latar belakang, masalah, dan alasan penelitian dilakukan.',
    ],
    [
      'Literature Review',
      'Pembahasan dan sintesis penelitian serta teori yang relevan.',
    ],
    [
      'Research Gap',
      'Bagian dari pengetahuan ilmiah yang masih belum terjawab dengan baik.',
    ],
    [
      'Research Objective',
      'Tujuan spesifik yang ingin dicapai melalui penelitian.',
    ],
    [
      'Methods',
      'Bagian yang menjelaskan bagaimana penelitian dilakukan.',
    ],
    [
      'Results',
      'Bagian yang menyajikan temuan berdasarkan hasil analisis data.',
    ],
    [
      'Discussion',
      'Bagian yang menjelaskan makna temuan dan hubungannya dengan bukti sebelumnya.',
    ],
    [
      'Strengths',
      'Karakteristik penelitian yang mendukung kualitas atau kegunaan hasilnya.',
    ],
    [
      'Limitations',
      'Keterbatasan yang dapat memengaruhi interpretasi dan penerapan hasil.',
    ],
    [
      'Implications',
      'Makna atau kemungkinan penerapan hasil penelitian dalam praktik maupun penelitian selanjutnya.',
    ],
    [
      'Conclusion',
      'Jawaban ringkas terhadap tujuan penelitian berdasarkan temuan.',
    ],
    [
      'Citation',
      'Penyebutan sumber yang digunakan untuk mendukung suatu pernyataan.',
    ],
    [
      'Paraphrasing',
      'Menyampaikan kembali gagasan dari sumber lain menggunakan susunan kalimat sendiri dengan tetap mencantumkan sumber.',
    ],
    [
      'References',
      'Daftar sumber yang dikutip dalam naskah.',
    ],
    [
      'Appendix',
      'Lampiran yang memuat informasi pendukung seperti kuesioner dan tabel tambahan.',
    ],
    [
      'Academic Integrity',
      'Kejujuran, transparansi, dan tanggung jawab dalam kegiatan akademik.',
    ],
    [
      'Proofreading',
      'Pemeriksaan akhir terhadap ejaan, tata bahasa, angka, dan kesalahan penulisan.',
    ],
  ],

  takeaways: [
    'Tesis yang baik memiliki alur yang jelas dari masalah hingga kesimpulan.',
    'Setiap bagian tesis mempunyai fungsi yang berbeda.',
    'Pendahuluan menjelaskan mengapa penelitian diperlukan.',
    'Metode menjelaskan bagaimana penelitian dilakukan.',
    'Results menyampaikan temuan dan Discussion menjelaskan maknanya.',
    'Setiap klaim ilmiah harus didukung data atau sumber yang sesuai.',
    'Kesimpulan harus sejalan dengan desain dan hasil penelitian.',
    'Periksa kembali angka, istilah, sitasi, tabel, serta format sebelum penyerahan.',
    "Tesis yang baik menjawab satu pertanyaan dengan metode dan hasil yang konsisten, transparan, dapat diaudit, serta tidak melampaui bukti.",
  ],
})