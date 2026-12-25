
import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Menulis Abstrak',
  englishTitle: 'Abstract Writing',

  introduction:
    'Bayangkan kamu telah menyelesaikan tesis sepanjang 100 halaman, tetapi seorang pembaca hanya memiliki waktu dua menit untuk memahami penelitianmu. Bagaimana cara menjelaskan alasan penelitian, tujuan, metode, hasil, dan kesimpulannya dalam waktu sesingkat itu? Di sinilah abstrak diperlukan. Abstrak adalah ringkasan mandiri yang menyampaikan inti penelitian secara singkat, jelas, lengkap, dan sesuai dengan bukti. Pembaca seharusnya dapat memahami gambaran utama penelitian tanpa harus membaca seluruh artikel.',

  objectives: [
    'Memahami pengertian dan fungsi abstrak.',
    'Mengenali struktur utama abstrak penelitian.',
    'Membedakan structured dan unstructured abstract.',
    'Menulis background, objective, methods, results, dan conclusion.',
    'Mengubah hasil analisis statistik menjadi kalimat abstrak.',
    'Memilih informasi penting sesuai batas jumlah kata.',
    'Membedakan abstrak proposal dan abstrak penelitian selesai.',
    'Menghindari kesalahan dan klaim ilmiah berlebihan.',
    "Menyusun abstrak bahasa Inggris berbasis tesis dengan objective, methods, results dan conclusion serta pemeriksaan angka dan desain.",
  ],

  analogy:
    "Abstrak seperti peta mini: hanya menampilkan jalan penting agar pembaca cepat menemukan tujuan, tetapi tidak boleh menggambar jalan yang sebenarnya tidak ada. Ringkas tanpa mengubah desain, angka, satuan atau makna penelitian.",

  map: [
    'Mengapa penelitian dilakukan?',
    'Apa tujuan penelitian?',
    'Bagaimana penelitian dilakukan?',
    'Apa hasil utamanya?',
    'Apa kesimpulannya?',
    'Periksa akurasi dan batas kata',
  ],

  sections: [
    [
      "Jembatan ke tesis S2 — ringkasan dua studi dengan konteks",
      "Abstrak tesis membedakan dua studi cross-sectional: 514 perempuan ≥60 tahun (Toon Health Study 2015–2018), serta survei web 2025 (metode menyebut 1.168 orang usia 21–69). Jangan menjumlahkan keduanya menjadi satu populasi. Tabel 3 mencantumkan 1.120 pada kategori orang tua, sehingga denominator analisis perlu diklarifikasi sebelum publikasi.",
      "Tujuan: menilai asosiasi waktu caregiving dan kebiasaan makan/lifestyles. Metode: questionnaire caregiver, FFQ/JALSPAQ Studi 1; item perilaku Studi 2; ANCOVA dan analisis tren regresi linear. Metode menyebut age adjustment; keterangan tabel Studi 2 age/sex. Klarifikasi model sebelum menyebut kovariat spesifik final.",
      "Hasil: Tabel 2 mean aktivitas total 35,4 vs 37,1 MET·jam/hari pada non-caregiver vs ≥7 h/week (p tren <0,01); Tabel 3 melewatkan sarapan pada laki-laki 23,3% vs 39,9% (non-caregiver orang tua vs ≥21 h/week, p tren 0,02). Tabel 1 tidak menemukan asosiasi diet signifikan. Abstrak sumber menyatakan p tren aktivitas <0,05, lebih longgar; gunakan batas lebih spesifik dari tabel.",
      "Kesimpulan: asosiasi bervariasi menurut kondisi, populasi, dan outcome; desain potong lintang tidak memastikan causal relationship. WHO Basic Epidemiology bab 3–4 mendukung interpretasi yang sepadan dengan desain; STROBE meminta ringkasan yang informatif dan seimbang."
    ],
    [
      "Latihan S3 — abstrak terstruktur (draft belajar, bukan submission)",
      "Objective: To examine associations between caregiving time and dietary habits and lifestyle factors among Japanese adults.",
      "Methods: Two cross-sectional analyses used data from 514 women aged ≥60 years in the Toon Health Study (2015–2018) and a 2025 web-based survey of adults aged 21–69 years. Caregiving time and lifestyle factors were assessed using questionnaires. Adjusted means or proportions and linear trends were estimated.",
      "Results: In Study 1, the age-adjusted mean total physical activity was 37.1 MET-hours/day in the ≥7 h/week caregiving group and 35.4 MET-hours/day among non-caregivers (p for trend <0.01). No statistically significant associations with dietary intake were detected. In Study 2, among men, the adjusted proportion of breakfast skipping was 39.9% in the ≥21 h/week parental caregiving group versus 23.3% among non-caregivers (p for trend = 0.02).",
      "Conclusion: Caregiving time was associated with selected lifestyle behaviors in these populations. Longitudinal research is needed to clarify the temporal relationships.",
      "Catatan sebelum submission: tambahkan denominator web yang terverifikasi (metode 1.168, tabel parent-care 1.120), detail adjustment, CI jika tersedia, dan hasil primer yang dipra-tentukan. Perhatikan batas kata jurnal. Ini parafrasa latihan dari hasil tesis, bukan abstrak yang telah disetujui atau hasil baru."
    ],
    [
      'Apa Itu Abstract?',

      'Abstract atau abstrak adalah ringkasan singkat dari keseluruhan penelitian. Abstrak membantu pembaca menentukan apakah sebuah artikel relevan dengan informasi atau pertanyaan yang sedang mereka cari.',

      `Bayangkan terdapat tiga artikel penelitian:

Artikel A:
Meneliti hubungan pola makan dengan kesehatan lansia.

Artikel B:
Meneliti aktivitas fisik pada perempuan lanjut usia.

Artikel C:
Meneliti hubungan caregiving time dengan kebiasaan makan dan aktivitas fisik.

Jika kamu sedang mencari penelitian tentang caregiving, kamu tidak perlu langsung membaca seluruh artikel.

Dengan membaca abstraknya, kamu dapat mengetahui:

- Siapa yang diteliti?
- Apa tujuan penelitiannya?
- Bagaimana penelitian dilakukan?
- Apa hasil utamanya?
- Apa kesimpulan peneliti?

Abstrak membantu menentukan apakah sebuah artikel perlu dibaca lebih lanjut.

Namun, abstrak tidak menggantikan artikel lengkap untuk menilai kualitas dan keterbatasan penelitian.`,
    ],

    [
      'Lima Komponen Utama Abstrak',

      'Abstrak penelitian umumnya menjawab lima pertanyaan utama. Nama dan jumlah subbagian dapat berbeda sesuai jenis penelitian dan ketentuan jurnal.',

      `1. BACKGROUND

Pertanyaan:
Mengapa penelitian ini penting?

Contoh:
"Caregiving responsibilities may influence the daily routines of older women."

2. OBJECTIVE

Pertanyaan:
Apa yang ingin diketahui?

Contoh:
"This study aimed to examine the association between caregiving time and dietary diversity."

3. METHODS

Pertanyaan:
Bagaimana penelitian dilakukan?

Contoh:
"A cross-sectional study was conducted among 200 older women."

4. RESULTS

Pertanyaan:
Apa yang ditemukan?

Contoh:
"Longer caregiving time was associated with lower dietary diversity scores."

5. CONCLUSION

Pertanyaan:
Apa kesimpulan yang dapat diambil?

Contoh:
"Caregiving time was inversely associated with dietary diversity among older women."

Analogi:

Background = Alasan perjalanan.
Objective = Tujuan perjalanan.
Methods = Cara mencapai tujuan.
Results = Apa yang ditemukan selama perjalanan.
Conclusion = Jawaban setelah perjalanan selesai.`,
    ],

    [
      'Structured dan Unstructured Abstract',

      'Structured abstract memiliki subjudul yang memisahkan bagian-bagian abstrak. Unstructured abstract menyampaikan informasi serupa dalam paragraf tanpa subjudul yang eksplisit.',

      `STRUCTURED ABSTRACT

Background:
Caregiving may influence daily routines.

Objective:
To examine the associations of caregiving time with dietary habits and physical activity.

Methods:
A cross-sectional study was conducted among older women.

Results:
The primary associations were reported.

Conclusion:
The findings were summarized according to the study objectives.

UNSTRUCTURED ABSTRACT

Seluruh informasi tersebut ditulis sebagai satu rangkaian paragraf tanpa subjudul Background, Methods, Results, dan Conclusion.

Analogi:

Structured abstract seperti lemari dengan beberapa laci berlabel.

Unstructured abstract seperti sebuah kotak besar dengan isi yang tetap disusun secara teratur.

Keduanya dapat digunakan selama mengikuti format jurnal.

Unstructured abstract bukan berarti isinya boleh tidak terstruktur secara logis.`,
    ],

    [
      'Menulis Background',

      'Background memberikan konteks singkat mengenai masalah penelitian. Bagian ini membantu pembaca memahami mengapa pertanyaan penelitian perlu diajukan.',

      `Contoh kurang efektif:

"Nutrition is very important for human life. Many people around the world have nutritional problems. Older people need healthy food."

Masalah:

Kalimat tersebut terlalu luas dan belum menunjukkan kaitannya dengan caregiving.

Contoh lebih terarah:

"Caregiving responsibilities may influence the daily routines of older women, including their dietary habits and physical activity."

Artinya:

Tanggung jawab merawat anggota keluarga mungkin memengaruhi rutinitas sehari-hari perempuan lanjut usia, termasuk kebiasaan makan dan aktivitas fisik.

Jika didukung tinjauan literatur, tambahkan research gap:

"However, evidence regarding these associations remains limited."

Analogi:

Background seperti pintu masuk sebuah rumah.

Pembaca tidak perlu mengetahui seluruh sejarah pembangunan rumah sebelum masuk.

Berikan informasi secukupnya agar pembaca memahami topik dan alasan penelitian.

Hindari latar belakang yang terlalu luas atau klaim research gap yang belum diverifikasi.`,
    ],

    [
      'Menulis Objective',

      'Objective menjelaskan secara langsung apa yang ingin diketahui melalui penelitian. Tujuan dalam abstrak harus konsisten dengan pertanyaan dan tujuan penelitian pada naskah utama.',

      `Contoh terlalu umum:

"This study aimed to investigate health."

Masalah:

Kesehatan apa?
Variabel apa?
Populasi siapa?

Contoh lebih spesifik:

"This study aimed to examine the associations of caregiving time with dietary habits and physical activity among older women."

Struktur kalimat:

This study aimed to examine
= tujuan penelitian.

Caregiving time
= exposure atau paparan.

Dietary habits and physical activity
= outcomes atau hasil yang diteliti.

Among older women
= populasi penelitian.

Pola yang dapat digunakan:

"This study aimed to examine the association between X and Y among Z."

Analogi:

Objective seperti alamat tujuan pada aplikasi navigasi.

Semakin jelas alamatnya, semakin mudah menentukan jalan yang harus ditempuh.`,
    ],

    [
      'Menulis Methods',

      'Methods memberikan informasi inti tentang bagaimana penelitian dilakukan. Pembaca perlu mengetahui desain, peserta, pengukuran variabel, dan pendekatan analisis yang relevan dengan hasil utama.',

      `Contoh kurang informatif:

"Data were collected and analyzed."

Masalah:

Tidak dijelaskan siapa yang diteliti, bagaimana pengukuran dilakukan, dan analisis apa yang digunakan.

Contoh lebih informatif:

"This cross-sectional study included 200 older women. Caregiving time was measured in hours per day. Dietary diversity and physical activity were assessed using questionnaires. Multiple linear regression was used to estimate the associations after adjustment for age and household income."

Informasi yang disampaikan:

Study design:
Cross-sectional.

Participants:
200 older women.

Exposure:
Caregiving time dalam jam per hari.

Outcomes:
Dietary diversity dan physical activity.

Statistical analysis:
Multiple linear regression.

Adjustment:
Usia dan pendapatan rumah tangga.

Analogi:

Methods seperti resep singkat sebuah masakan.

Pembaca perlu mengetahui bahan utama dan cara memasaknya, tetapi abstrak tidak harus menjelaskan setiap gerakan tangan saat memasak.

Informasi metode harus sesuai dengan penelitian yang benar-benar dilakukan.`,
    ],

    [
      'Menulis Results — Dari Angka Menjadi Informasi',

      'Results merupakan bagian yang menyampaikan temuan utama penelitian. Hasil sebaiknya mencakup arah hubungan, besar estimasi, dan ketidakpastiannya, bukan hanya menyatakan bahwa hasilnya signifikan.',

      `Misalkan penelitian menghasilkan data simulasi:

Outcome:
Dietary diversity score.

Exposure:
Caregiving time (hours/day).

Unstandardized regression coefficient:
β = -0.35.

95% Confidence Interval:
-0.60 to -0.10.

p-value:
0.006.

Contoh kurang informatif:

"The result was statistically significant."

Masalah:

Apa variabelnya?
Apakah hubungannya positif atau negatif?
Seberapa besar hubungannya?

Contoh lebih informatif:

"Each additional hour of caregiving per day was associated with a 0.35-point lower dietary diversity score (95% CI: -0.60 to -0.10)."

Artinya:

Setiap tambahan satu jam caregiving per hari berhubungan dengan skor keragaman makanan yang lebih rendah sebesar 0.35 poin.

Informasi yang diperoleh:

Direction:
Hubungan negatif.

Magnitude:
0.35 poin per tambahan satu jam.

Uncertainty:
95% confidence interval.

Analogi:

Jika seseorang mengatakan suhu udara berubah secara signifikan, kita belum mengetahui apakah suhu menjadi lebih panas atau lebih dingin.

Informasi menjadi lebih jelas ketika disebutkan bahwa suhu turun sebesar 3°C.

Begitu juga hasil penelitian: arah dan besarnya hubungan perlu dijelaskan.`,
    ],

    [
      'Memilih Ukuran Efek yang Tepat',

      'Jenis angka yang dilaporkan dalam abstrak bergantung pada desain penelitian, outcome, dan metode statistik yang digunakan.',

      `LINEAR REGRESSION

Contoh:
β = -0.35.

Kalimat:
"Each additional hour of caregiving was associated with a 0.35-point lower dietary diversity score."

Berlaku ketika koefisien tersebut tidak distandardisasi dan satuan variabel sesuai.

LOGISTIC REGRESSION

Contoh:
OR = 1.40.

Kalimat:
"The odds of physical inactivity were 40% higher in the longer-caregiving group."

Odds ratio 1.40 berarti odds 40% lebih tinggi, bukan otomatis probabilitas atau risiko 40% lebih tinggi.

COHORT STUDY

Contoh:
RR = 1.25.

Kalimat:
"The risk of the outcome was 25% higher in the exposed group."

GROUP COMPARISON

Contoh:
Mean difference = -1.4 points.

Kalimat:
"The mean dietary diversity score was 1.4 points lower in Group B than in Group A."

Analogi:

Penggaris mengukur panjang, timbangan mengukur berat, dan termometer mengukur suhu.

Setiap ukuran statistik memiliki fungsi dan interpretasi yang berbeda.

Gunakan ukuran yang benar dan sertakan interval kepercayaan apabila tersedia dan relevan.`,
    ],

    [
      'Menulis Hasil yang Tidak Signifikan',

      'Hasil yang tidak signifikan secara statistik tetap merupakan hasil penelitian. Peneliti tidak boleh menyembunyikannya atau langsung menyimpulkan bahwa hubungan tidak ada.',

      `Contoh data simulasi:

β = 0.12
95% CI = -0.20 to 0.44
p = 0.46

Contoh kurang tepat:

"There was no association."

Masalah:

Interval kepercayaan masih mencakup kemungkinan hubungan negatif dan positif.

Contoh lebih tepat:

"The estimate was imprecise and compatible with both negative and positive associations (β = 0.12, 95% CI: -0.20 to 0.44)."

Artinya:

Estimasi tersebut kurang presisi dan masih sesuai dengan kemungkinan hubungan negatif maupun positif.

Analogi:

Bayangkan kamu mencoba mengukur panjang meja dengan alat ukur yang kurang teliti.

Jika hasilnya belum pasti, bukan berarti meja tersebut tidak memiliki panjang.

Ketidakpastian hasil bukan bukti bahwa efek atau hubungan pasti tidak ada.

Laporkan hasil utama secara jujur, terlepas dari nilai p-value.`,
    ],

    [
      'Menulis Conclusion',

      'Conclusion memberikan jawaban singkat terhadap tujuan penelitian berdasarkan hasil yang benar-benar ditemukan. Kesimpulan tidak boleh memperkenalkan variabel, hasil, atau klaim baru.',

      `Contoh tujuan:

To examine the association between caregiving time and dietary diversity.

Contoh hasil:

Longer caregiving time was associated with lower dietary diversity scores.

Kesimpulan terlalu kuat:

"Caregiving causes poor dietary habits among older women."

Masalah:

- Menggunakan kata causes.
- Memperluas outcome dari dietary diversity menjadi poor dietary habits.
- Mengklaim kausalitas dari penelitian cross-sectional.

Kesimpulan lebih tepat:

"Longer caregiving time was associated with lower dietary diversity among older women."

Jika relevan, tambahkan:

"Longitudinal studies are needed to clarify the temporal relationship."

Analogi:

Peneliti seperti seorang detektif.

Kesimpulan harus sesuai dengan bukti yang berhasil dikumpulkan.

Jika bukti hanya menunjukkan suatu hubungan, detektif belum boleh menyatakan penyebabnya telah terbukti.`,
    ],

    [
      'Abstrak Proposal dan Abstrak Penelitian Selesai',

      'Abstrak proposal menjelaskan penelitian yang direncanakan, sedangkan abstrak penelitian selesai merangkum metode dan hasil yang sudah diperoleh.',

      `ABSTRAK PROPOSAL

Objective:
"This study aims to examine the association..."

Methods:
"Data will be collected using questionnaires."

Expected contribution:
"The study may provide additional evidence regarding..."

Belum ada hasil aktual sehingga tidak boleh membuat angka atau kesimpulan penelitian.

ABSTRAK PENELITIAN SELESAI

Objective:
"This study aimed to examine the association..."

Methods:
"Data were collected using questionnaires."

Results:
"Longer caregiving time was associated with..."

Conclusion:
"The findings suggest..."

Analogi:

Proposal seperti rencana perjalanan.

Abstrak penelitian selesai seperti laporan perjalanan.

Rencana menjelaskan kegiatan yang akan dilakukan.

Laporan menjelaskan kegiatan yang benar-benar terjadi dan apa yang ditemukan.`,
    ],

    [
      'Memahami Batas Jumlah Kata',

      'Jurnal dan institusi biasanya menetapkan batas jumlah kata abstrak. Batasnya berbeda-beda, sehingga peneliti harus memeriksa aturan publikasi yang dituju.',

      `Contoh alokasi untuk abstrak dengan batas 250 kata:

Background:
30 kata.

Objective:
25 kata.

Methods:
75 kata.

Results:
90 kata.

Conclusion:
30 kata.

Total:
250 kata.

Pembagian ini hanya contoh strategi, bukan aturan baku.

Jika abstrak terlalu panjang, pertimbangkan menghapus:

- Latar belakang yang terlalu umum.
- Pengulangan tujuan penelitian.
- Detail prosedur yang kurang relevan.
- Kata pengisi yang tidak diperlukan.
- Hasil tambahan yang bukan fokus utama.

Contoh:

Kurang ringkas:
"Due to the fact that the participants were older adults..."

Lebih ringkas:
"Because the participants were older adults..."

Analogi:

Menulis abstrak seperti menyiapkan koper dengan batas berat tertentu.

Masukkan barang yang paling penting terlebih dahulu.

Jangan membuang informasi yang dibutuhkan pembaca hanya untuk menghemat kata.`,
    ],

    [
      'Memilih Keywords',

      'Keywords atau kata kunci membantu artikel ditemukan melalui pencarian dan pengindeksan. Pilih istilah yang mewakili populasi, paparan, outcome, dan konsep utama penelitian.',

      `Contoh judul penelitian:

"Associations of Caregiving Time with Dietary Habits and Physical Activity among Older Women"

Kemungkinan keywords:

- Informal caregiving
- Caregiving time
- Dietary diversity
- Physical activity
- Older women

Keywords yang terlalu umum:

- Health
- Research
- People
- Food

Analogi:

Keywords seperti label pada kotak penyimpanan.

Label yang spesifik membantu kita menemukan isi kotak tanpa membuka semua kotak.

Ikuti jumlah dan format keywords yang ditentukan institusi atau jurnal. Gunakan istilah indeks terstandar apabila diminta.`,
    ],

    [
      'Memeriksa Konsistensi Abstract',

      'Abstrak yang baik tidak hanya benar secara tata bahasa, tetapi juga konsisten dengan isi penelitian. Peneliti perlu memeriksa apakah tujuan, metode, hasil, dan kesimpulannya saling terhubung.',

      `Contoh ketidaksesuaian:

OBJECTIVE

Meneliti dietary diversity dan physical activity.

METHODS

Hanya menjelaskan pengukuran dietary diversity.

RESULTS

Hanya melaporkan hasil dietary diversity.

CONCLUSION

Menyatakan caregiving memengaruhi dietary diversity dan physical activity.

Masalah:

Kesimpulan tentang physical activity tidak memiliki dukungan hasil.

Perbaikan:

Jika kedua outcome merupakan tujuan utama, keduanya harus memperoleh perhatian yang sesuai dalam metode dan hasil.

Jika hanya satu outcome yang dianalisis, ruang lingkup tujuan dan kesimpulan perlu disesuaikan secara transparan.

Analogi:

Jika kamu berjanji menyajikan nasi dan ikan, kamu tidak boleh hanya membawa nasi lalu mengatakan kedua hidangan sudah tersedia.

Setiap tujuan penelitian memerlukan jawaban yang sesuai.`,
    ],

    [
      'Checklist Sebelum Mengirim Abstrak',

      'Sebelum mengirim abstrak kepada pembimbing atau jurnal, lakukan pemeriksaan isi, bahasa, dan format.',

      `PEMERIKSAAN ISI

- Apakah tujuan penelitian jelas?
- Apakah desain penelitian disebutkan?
- Apakah jumlah peserta sesuai naskah utama?
- Apakah metode pengukuran dijelaskan?
- Apakah hasil utama dilaporkan?
- Apakah besar estimasi dan ketidakpastian sesuai?
- Apakah kesimpulan menjawab tujuan?
- Apakah seluruh klaim didukung hasil?

PEMERIKSAAN BAHASA

- Apakah kalimat jelas dan ringkas?
- Apakah tense sesuai konteks?
- Apakah istilah digunakan secara konsisten?
- Apakah singkatan yang diperlukan telah dijelaskan?

PEMERIKSAAN FORMAT

- Apakah batas kata terpenuhi?
- Apakah struktur abstrak sesuai panduan?
- Apakah keywords sesuai format?
- Apakah aturan jurnal telah diperiksa?

Strategi praktis:

Tulis draf abstrak setelah hasil dan kesimpulan naskah tersedia. Kemudian periksa kembali abstrak setiap kali naskah utama mengalami perubahan.`,
    ],
  ],

  example: `SIMULASI PENULISAN ABSTRAK PENELITIAN

TITLE

Associations of Caregiving Time with Dietary Habits and Physical Activity among Older Women

DATA PENELITIAN HIPOTETIS

Design:
Cross-sectional study.

Participants:
200 older women.

Mean age:
68.4 years.

Exposure:
Caregiving time (hours/day).

Outcome 1:
Dietary diversity score.

Outcome 2:
Physical activity (minutes/week).

Covariates:
Age and household income.

Analysis:
Multiple linear regression.

Results for dietary diversity:

Unstandardized β = -0.35 points per additional hour/day.
95% CI = -0.60 to -0.10.
p = 0.006.

Results for physical activity:

Unstandardized β = -12 minutes/week per additional hour/day.
95% CI = -20 to -4.
p = 0.003.


COMPLETE STRUCTURED ABSTRACT

Background:
Caregiving responsibilities may influence the daily routines of older women, including their dietary habits and physical activity.

Objective:
This study aimed to examine the associations of caregiving time with dietary diversity and physical activity among older women.

Methods:
This cross-sectional study included 200 older women. Caregiving time was assessed in hours per day, while dietary diversity and weekly physical activity were assessed using questionnaires. Multiple linear regression was used to estimate the associations after adjustment for age and household income.

Results:
The mean age of participants was 68.4 years. Each additional hour of caregiving per day was associated with a 0.35-point lower dietary diversity score (95% CI: -0.60 to -0.10) and 12 fewer minutes of physical activity per week (95% CI: -20 to -4), after adjustment for age and household income.

Conclusion:
Longer caregiving time was associated with lower dietary diversity and less physical activity among older women. Longitudinal research is needed to clarify the temporal relationships.

Keywords:
Informal caregiving; Dietary diversity; Physical activity; Older women.


CATATAN PEMBELAJARAN

Background menjelaskan alasan penelitian.

Objective menyebutkan exposure, outcomes, dan population.

Methods menjelaskan desain, pengukuran, dan analisis.

Results melaporkan kedua outcome yang menjadi tujuan penelitian, termasuk ukuran asosiasi dan interval kepercayaan.

Conclusion tidak mengklaim hubungan sebab-akibat.

Seluruh data dan hasil statistik merupakan simulasi untuk pembelajaran, bukan hasil penelitian yang sebenarnya.`,

  quiz: {
    question:
      'Sebuah penelitian cross-sectional menemukan bahwa setiap tambahan satu jam caregiving per hari berhubungan dengan skor keragaman makanan yang lebih rendah sebesar 0.35 poin. Kesimpulan abstrak manakah yang paling tepat?',

    options: [
      'Caregiving causes poor nutrition among all older adults.',
      'Longer caregiving time was associated with lower dietary diversity among older women.',
      'Caregiving must be reduced to improve nutritional status.',
      'Caregiving definitely causes unhealthy dietary habits.',
    ],

    answer:
      'Longer caregiving time was associated with lower dietary diversity among older women.',

    explanation:
      'Kesimpulan tersebut sesuai dengan outcome, populasi, dan arah hubungan yang ditemukan. Desain cross-sectional umumnya tidak cukup untuk memastikan urutan waktu atau hubungan sebab-akibat.',
  },

  glossary: [
    [
      'Abstract',
      'Ringkasan mandiri yang menyampaikan inti sebuah penelitian.',
    ],
    [
      'Structured Abstract',
      'Abstrak yang menggunakan subjudul untuk memisahkan bagian utama.',
    ],
    [
      'Unstructured Abstract',
      'Abstrak yang disusun tanpa subjudul eksplisit.',
    ],
    [
      'Background',
      'Konteks dan alasan penelitian dilakukan.',
    ],
    [
      'Objective',
      'Tujuan spesifik yang ingin dicapai oleh penelitian.',
    ],
    [
      'Methods',
      'Desain, prosedur pengukuran, dan pendekatan analisis penelitian.',
    ],
    [
      'Results',
      'Temuan yang diperoleh dari pengumpulan dan analisis data.',
    ],
    [
      'Conclusion',
      'Jawaban utama penelitian berdasarkan hasil yang diperoleh.',
    ],
    [
      'Effect Size',
      'Ukuran yang menggambarkan besarnya perbedaan atau hubungan.',
    ],
    [
      'Confidence Interval',
      'Rentang yang menggambarkan ketidakpastian estimasi berdasarkan metode statistik.',
    ],
    [
      'Adjusted Association',
      'Estimasi hubungan setelah memperhitungkan variabel tertentu dalam model.',
    ],
    [
      'Word Limit',
      'Batas jumlah kata yang ditetapkan untuk suatu tulisan.',
    ],
    [
      'Keywords',
      'Istilah utama yang membantu pencarian dan pengindeksan artikel.',
    ],
    [
      'Overclaiming',
      'Membuat klaim yang lebih kuat daripada bukti penelitian.',
    ],
  ],

  takeaways: [
    'Abstrak merupakan ringkasan inti dari keseluruhan penelitian.',
    'Gunakan alur Background, Objective, Methods, Results, dan Conclusion.',
    'Tujuan penelitian harus spesifik dan konsisten dengan naskah utama.',
    'Methods menjelaskan desain, peserta, pengukuran, dan analisis yang relevan.',
    'Results sebaiknya menyampaikan arah, besarnya hubungan, dan ketidakpastian.',
    'Hasil yang tidak signifikan tetap perlu dilaporkan secara jujur.',
    'Conclusion harus menjawab tujuan tanpa melebihi kekuatan bukti.',
    'Abstrak proposal tidak boleh memuat hasil yang belum diperoleh.',
    'Gunakan keywords yang menggambarkan konsep utama penelitian.',
    'Periksa kembali angka, bahasa, konsistensi, dan batas jumlah kata.',
    "Abstrak yang kuat menyampaikan desain, hasil dan batas bukti secara akurat, tanpa menambah angka tak diketahui atau klaim kausal.",
  ],
})
