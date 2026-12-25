
import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Menulis Diskusi',
  englishTitle: 'Discussion Writing',

  introduction:
    'Bayangkan kamu telah menyelesaikan penelitian, melakukan analisis menggunakan SAS, dan mendapatkan berbagai tabel, grafik, koefisien regresi, serta p-value. Namun, kumpulan angka tersebut belum menjelaskan apa arti hasil penelitianmu. Apakah hasilnya sesuai dengan dugaan? Mengapa hubungan tersebut mungkin terjadi? Apakah penelitian lain menemukan hal yang sama? Apakah terdapat keterbatasan yang dapat memengaruhi hasil? Discussion adalah bagian penelitian yang menjawab pertanyaan-pertanyaan tersebut. Tujuannya adalah mengubah hasil analisis menjadi pemahaman ilmiah tanpa membuat kesimpulan yang melebihi bukti.',

  objectives: [
    'Memahami fungsi bagian Discussion dalam penelitian.',
    'Membedakan Results, Discussion, dan Conclusion.',
    'Menginterpretasikan hasil statistik secara tepat.',
    'Membandingkan hasil dengan penelitian terdahulu.',
    'Menjelaskan kemungkinan mekanisme suatu hubungan.',
    'Memahami dan membahas hasil yang tidak signifikan.',
    'Mengidentifikasi kekuatan dan keterbatasan penelitian.',
    'Merumuskan implikasi dan rekomendasi penelitian lanjutan.',
    'Menyusun paragraf diskusi dalam bahasa Inggris akademik.',
    "Membangun Discussion dari temuan utama, bukti pembanding, penjelasan alternatif, keterbatasan dan agenda S3.",
  ],

  analogy:
    "Discussion seperti detektif yang menjelaskan bukti setelah kejadian diperiksa: kaitkan dengan bukti lain, pertimbangkan beberapa penjelasan, akui yang belum diketahui dan sarankan penyelidikan berikutnya. Jangan mengubah kemungkinan menjadi fakta.",

  map: [
    'Identifikasi temuan utama',
    'Interpretasikan hasil',
    'Bandingkan literatur',
    'Jelaskan kemungkinan mekanisme',
    'Evaluasi kekuatan dan keterbatasan',
    'Rumuskan implikasi',
    'Tarik kesimpulan',
  ],

  sections: [
    [
      "Jembatan ke tesis S2 — dari temuan ke interpretasi",
      "Temuan utama Studi 1: mean aktivitas total tersesuaikan usia lebih tinggi pada kategori caregiving ≥7 vs non-caregiver (37,1 vs 35,4 MET·jam/hari; p tren <0,01); asupan diet tidak menunjukkan asosiasi signifikan. Studi 2 mengidentifikasi beberapa kebiasaan kurang menguntungkan pada caregiver laki-laki, misalnya melewatkan sarapan pada care orang tua.",
      "Mekanisme yang mungkin, bukan hasil yang diukur: tugas merawat dapat melibatkan berjalan, pekerjaan rumah atau bantuan mobilitas, sementara keterbatasan waktu dapat mengganggu jadwal makan. Tetapi orang yang lebih sehat/aktif juga mungkin lebih mampu memberi care; confounding dan reverse causation bisa menjelaskan asosiasi.",
      "Bandingkan artikel Hiyoshi 2023 (PMID 36930838; longitudinal Eropa): perilaku berubah berbeda menurut jenis/konteks caregiver. Lim 2020 (PMID 32215356) menilai stress dan diet caregiver–anak, bukan durasi caregiving lansia. Gunakan sebagai konteks, jangan menyatakan desain, outcome atau populasinya sama.",
      "Kekuatan: Studi 1 mengukur diet dan aktivitas secara kuantitatif; Studi 2 memperluas umur dan jenis kelamin. Keterbatasan: cross-sectional, pengukuran self-report, keterbatasan generalisasi, male caregiver kecil pada Studi 1, dan instrumen web tidak kuantitatif seperti Studi 1. FAO Dietary Assessment §3.6–3.9 dan WHO Basic Epidemiology bab 3–4 mendasari pembahasan error, bias, serta inferensi."
    ],
    [
      "Latihan S3 — susun tiga paragraf Discussion dalam English",
      "Main finding: “Longer caregiving time was associated with higher total physical activity in older Japanese women, whereas several less favorable eating behaviors were observed among male caregivers in the web-based survey.” Ini merangkum dua studi terpisah.",
      "Possible explanation: “Caregiving-related tasks and time constraints may partly explain these patterns. However, the different populations and measures limit direct comparisons between the two datasets.” Jelaskan kemungkinan reverse causation, confounding, dan bahwa mekanisme tidak diuji langsung.",
      "Implications and limits: “Because the analyses were cross-sectional, the temporal sequence of caregiving and lifestyle behaviors could not be determined. Longitudinal studies with repeated, comparable measurements could clarify these associations.” Implikasi penelitian, bukan efektivitas intervensi yang sudah dibuktikan.",
      "Latihan: koreksi “Caregiving affected men more than women because men were significant and women were not.” Jawaban: perbedaan signifikansi antar-subkelompok bukan bukti perbedaan efek; perlu uji interaksi/contrast, estimasi dan CI, serta populasi yang sebanding.",
      "Akhiri dengan rekomendasi penelitian yang proporsional, bukan klaim sebab-akibat atau saran intervensi yang tidak diuji. Tambahkan referensi yang benar-benar dibaca untuk setiap klaim eksternal."
    ],
    [
      'Apa Itu Discussion?',

      'Discussion adalah bagian penelitian yang menjelaskan makna hasil berdasarkan tujuan penelitian, teori, bukti terdahulu, dan keterbatasan metode. Bagian ini tidak sekadar mengulang tabel atau grafik, tetapi membantu pembaca memahami informasi yang diperoleh dari penelitian.',

      `Misalkan hasil penelitian menunjukkan:

Perempuan lanjut usia yang menghabiskan lebih banyak waktu untuk merawat anggota keluarga memiliki skor keragaman makanan yang lebih rendah.

Results menjelaskan:

Apa hubungan yang ditemukan?
Seberapa besar hubungan tersebut?
Seberapa pasti estimasinya?

Discussion menjelaskan:

Mengapa hubungan tersebut mungkin terjadi?
Apakah penelitian lain menemukan hasil serupa?
Apakah terdapat penjelasan alternatif?
Apakah metode penelitian memiliki keterbatasan?
Apa manfaat informasi tersebut?

Analogi:

Results seperti sebuah foto.

Discussion seperti pemandu yang menjelaskan isi foto, keadaan di sekitarnya, dan hal-hal yang tidak dapat diketahui hanya dengan melihat foto.

Discussion yang baik membantu pembaca memahami hasil, bukan sekadar membaca angka.`,
    ],

    [
      'Perbedaan Results, Discussion, dan Conclusion',

      'Ketiga bagian ini memiliki fungsi yang berbeda, meskipun saling berhubungan. Results melaporkan temuan, Discussion membahas maknanya, dan Conclusion memberikan jawaban utama penelitian.',

      `RESULTS

"Longer caregiving time was associated with lower dietary diversity scores."

Artinya:

Waktu merawat yang lebih lama berhubungan dengan skor keragaman makanan yang lebih rendah.

Fokus:
Apa yang ditemukan?

DISCUSSION

"One possible explanation is that longer caregiving hours may limit the time available for meal planning and preparation."

Artinya:

Salah satu kemungkinan penjelasannya adalah waktu merawat yang lebih lama dapat membatasi waktu yang tersedia untuk merencanakan dan menyiapkan makanan.

Fokus:
Apa kemungkinan makna atau penjelasan hasil tersebut?

CONCLUSION

"Longer caregiving time was associated with lower dietary diversity among older women."

Fokus:
Apa jawaban utama penelitian?

Analogi:

Results:
Suhu udara turun sebesar 5°C.

Discussion:
Penurunan suhu tersebut mungkin berkaitan dengan perubahan kondisi cuaca.

Conclusion:
Suhu udara lebih rendah dibandingkan pengukuran sebelumnya.

Jangan mencampurkan kemungkinan penjelasan dengan fakta yang benar-benar diukur.`,
    ],

    [
      'Struktur Utama Discussion',

      'Discussion umumnya bergerak dari temuan utama menuju konteks yang lebih luas, kemudian membahas keterbatasan dan implikasi penelitian. Struktur ini dapat disesuaikan dengan kebutuhan artikel atau tesis.',

      `1. MAIN FINDINGS

Apa hasil utama penelitian?

2. INTERPRETATION

Apa arti hasil tersebut?

3. COMPARISON WITH PREVIOUS STUDIES

Apakah hasilnya sesuai atau berbeda dengan penelitian terdahulu?

4. POSSIBLE MECHANISMS

Mengapa hubungan tersebut mungkin terjadi?

5. STRENGTHS

Apa kekuatan penelitian?

6. LIMITATIONS

Apa yang membatasi interpretasi hasil?

7. IMPLICATIONS

Apa manfaat temuan penelitian?

8. FUTURE RESEARCH

Penelitian lanjutan seperti apa yang diperlukan?

Analogi:

Bayangkan kamu menceritakan sebuah perjalanan.

Mulailah dari apa yang ditemukan, kemudian jelaskan pengalaman tersebut, bandingkan dengan perjalanan orang lain, dan ceritakan hal-hal yang belum dapat diketahui.

Urutan ini membantu pembaca mengikuti alur pemikiran peneliti.`,
    ],

    [
      'Memulai Discussion dengan Temuan Utama',

      'Paragraf pertama Discussion biasanya memberikan jawaban singkat terhadap tujuan penelitian. Peneliti tidak perlu mengulang setiap angka dalam tabel, tetapi perlu menyampaikan temuan yang paling relevan, termasuk hasil utama yang tidak sesuai dugaan.',

      `Tujuan penelitian:

Mengkaji hubungan caregiving time dengan dietary diversity dan physical activity pada perempuan lanjut usia.

Hasil simulasi:

Dietary diversity:
β = -0.35.

Physical activity:
β = -12.0.

Contoh kurang efektif:

"Table 1 shows the characteristics of the participants. Table 2 shows the regression results. Table 3 shows..."

Masalah:

Kalimat tersebut hanya mengulang bagian Results.

Contoh lebih efektif:

"In this study, longer caregiving time was associated with lower dietary diversity and less physical activity among older women, after adjustment for age and household income."

Artinya:

Dalam penelitian ini, waktu merawat yang lebih lama berhubungan dengan keragaman makanan dan aktivitas fisik yang lebih rendah setelah penyesuaian usia dan pendapatan rumah tangga.

Pola kalimat:

"The present study found that..."

"Our findings showed that..."

"The primary finding of this study was..."

Analogi:

Jika seseorang bertanya bagaimana perjalananmu, kamu akan menyampaikan pengalaman yang paling penting terlebih dahulu, bukan menceritakan setiap langkah sejak keluar rumah.`,
    ],

    [
      'Menginterpretasikan Besarnya Hasil Statistik',

      'Discussion perlu menjelaskan apa arti angka statistik dalam konteks penelitian. Jangan hanya berfokus pada apakah p-value kurang dari 0.05. Pertimbangkan arah, besar estimasi, satuan, dan relevansi ilmiahnya.',

      `Contoh regresi linear hipotetis:

Exposure:
Caregiving time (hours/day).

Outcome:
Dietary diversity score.

Unstandardized β = -0.35.
95% CI = -0.60 to -0.10.

Interpretasi:

Setiap tambahan satu jam waktu merawat per hari berhubungan dengan skor keragaman makanan yang lebih rendah sebesar 0.35 poin.

Jika membandingkan selisih waktu merawat sebesar 4 jam:

4 × -0.35 = -1.40 poin.

Dalam model linear yang sama, perbedaan 4 jam berkaitan dengan estimasi perbedaan skor sebesar -1.40 poin, dengan kovariat lain tetap.

Contoh diskusi:

"The observed association suggests that differences in caregiving duration may be relevant to understanding dietary diversity among older women."

Apakah perbedaan 1.40 poin penting?

Untuk menjawabnya, peneliti perlu mengetahui:

- Rentang dan definisi skor.
- Makna praktis skor tersebut.
- Distribusi skor pada populasi.
- Besarnya ketidakpastian estimasi.

Analogi:

Selisih 2 cm mungkin kecil untuk panjang sebuah jalan, tetapi besar untuk ukuran komponen elektronik.

Besarnya efek harus dinilai berdasarkan konteksnya, bukan angkanya saja.`,
    ],

    [
      'Memahami Hasil yang Tidak Signifikan',

      'Ketika hasil tidak signifikan secara statistik, peneliti tidak boleh langsung menyimpulkan bahwa tidak ada hubungan. Hasil dapat tidak pasti karena variasi data, ukuran sampel, pengukuran, atau besarnya hubungan yang diteliti.',

      `Contoh:

β = -0.20.
95% CI = -0.65 to 0.25.
p = 0.38.

Interpretasi:

Estimasi menunjukkan arah negatif, tetapi interval kepercayaan masih mencakup kemungkinan hubungan negatif, nol, dan positif.

Contoh kurang tepat:

"Caregiving time had no effect on dietary diversity."

Contoh lebih tepat:

"The estimate was imprecise and did not provide sufficient statistical evidence of an association between caregiving time and dietary diversity."

Kemungkinan yang perlu dipertimbangkan:

- Sampel mungkin belum memberikan presisi yang cukup.
- Durasi caregiving memiliki variasi terbatas.
- Instrumen pengukuran mungkin kurang sensitif.
- Hubungan sebenarnya mungkin kecil atau tidak ada.

Peneliti tidak boleh menyatakan salah satu kemungkinan tersebut sebagai penyebab pasti tanpa bukti.

Analogi:

Bayangkan seseorang mencoba melihat benda dalam kabut.

Jika benda tersebut belum terlihat jelas, kita tidak bisa langsung mengatakan bahwa benda itu tidak ada.

Ketiadaan bukti yang cukup berbeda dengan bukti bahwa suatu hubungan tidak ada.`,
    ],

    [
      'Membandingkan dengan Penelitian Sebelumnya',

      'Peneliti perlu menempatkan hasilnya dalam konteks penelitian terdahulu. Perbandingan tidak hanya melihat kesamaan kesimpulan, tetapi juga arah, besar estimasi, populasi, pengukuran, dan desain penelitian.',

      `Contoh hipotetis:

Study A:
β = -0.30.

Study B:
β = -0.45.

Present Study:
β = -0.35.

Jika seluruh penelitian menggunakan satuan dan definisi yang sebanding, ketiganya menunjukkan arah hubungan yang serupa.

Contoh kalimat:

"Our findings are consistent with previous studies reporting inverse associations between caregiving duration and dietary diversity."

Artinya:

Temuan penelitian ini sejalan dengan penelitian sebelumnya yang melaporkan hubungan negatif antara durasi caregiving dan keragaman makanan.

Jika hasil berbeda:

"In contrast to previous studies, the present study observed a weaker association."

Artinya:

Berbeda dengan penelitian sebelumnya, penelitian ini mengamati hubungan yang lebih lemah.

Namun, jangan membandingkan nilai koefisien secara langsung apabila unit, model, atau outcome yang digunakan berbeda.

Analogi:

Membandingkan nilai ujian dari dua sekolah akan lebih bermakna apabila skala penilaian dan materi ujiannya sebanding.

Semua contoh Study A dan Study B bersifat ilustratif, bukan penelitian nyata.`,
    ],

    [
      'Mengapa Hasil Penelitian Bisa Berbeda?',

      'Penelitian dengan topik yang sama dapat menghasilkan temuan berbeda. Perbedaan tersebut tidak otomatis berarti salah satu penelitian salah atau tidak berkualitas.',

      `Beberapa kemungkinan penjelasan:

1. POPULATION

Penelitian A melibatkan pengasuh usia dewasa.

Penelitian B melibatkan pengasuh lanjut usia.

2. MEASUREMENT

Penelitian A mengukur caregiver status.

Penelitian B mengukur caregiving time dalam jam per hari.

3. STUDY DESIGN

Penelitian A menggunakan cross-sectional.

Penelitian B menggunakan longitudinal cohort.

4. CONFOUNDING

Penelitian A menyesuaikan usia.

Penelitian B menyesuaikan usia, pendapatan, dan beberapa faktor lainnya.

5. CONTEXT

Penelitian dilakukan dalam lingkungan sosial dan sistem dukungan keluarga yang berbeda.

6. SAMPLING VARIATION

Estimasi dapat berbeda karena variasi sampel dan ketidakpastian statistik.

Contoh kalimat:

"The differences between studies may partly reflect variations in participant characteristics, exposure assessment, and statistical adjustment."

Analogi:

Dua orang menggunakan resep yang sama, tetapi bahan, suhu, dan alat memasaknya berbeda.

Hasil masakannya mungkin tidak persis sama.

Tugas peneliti adalah menilai penjelasan yang masuk akal dengan dukungan data dan literatur.`,
    ],

    [
      'Menjelaskan Possible Mechanisms',

      'Possible mechanism adalah jalur yang mungkin menjelaskan mengapa suatu hubungan terjadi. Dalam Discussion, mekanisme dapat diusulkan berdasarkan teori dan penelitian terdahulu, tetapi harus dibedakan dari mekanisme yang benar-benar diuji.',

      `Contoh jalur hipotetis:

Caregiving time lebih lama

↓

Waktu untuk menyiapkan makanan mungkin berkurang

↓

Pilihan makanan mungkin menjadi lebih terbatas

↓

Dietary diversity mungkin lebih rendah

Contoh penulisan terlalu pasti:

"Longer caregiving time reduced dietary diversity because caregivers had less time to prepare food."

Masalah:

Kalimat menyatakan mekanisme tersebut telah terbukti.

Contoh lebih tepat:

"One possible explanation is that longer caregiving hours may limit the time available for meal planning and preparation, potentially contributing to lower dietary diversity."

Jika waktu menyiapkan makanan tidak diukur, tambahkan:

"However, meal preparation time was not directly assessed in this study."

Analogi:

Ketika menemukan tanaman yang layu, kita mungkin menduga tanaman tersebut kekurangan air.

Namun, penyebabnya juga bisa berkaitan dengan akar, penyakit, atau kondisi tanah.

Mekanisme yang masuk akal belum tentu merupakan mekanisme yang terbukti.`,
    ],

    [
      'Membahas Penjelasan Alternatif',

      'Peneliti yang berpikir kritis tidak hanya mencari penjelasan yang mendukung hipotesisnya, tetapi juga mempertimbangkan faktor lain yang mungkin menjelaskan hasil.',

      `Contoh:

Caregiving time berhubungan dengan dietary diversity.

Kemungkinan penjelasan pertama:

Waktu merawat membatasi waktu menyiapkan makanan.

Kemungkinan penjelasan kedua:

Kondisi kesehatan peserta memengaruhi kemampuan merawat dan kebiasaan makan.

Kemungkinan penjelasan ketiga:

Pendapatan rumah tangga memengaruhi kebutuhan caregiving dan akses terhadap makanan.

Kemungkinan penjelasan keempat:

Terdapat perbedaan dalam dukungan keluarga atau lingkungan tempat tinggal.

Contoh kalimat:

"Residual confounding by health status or social support may partly explain the observed association."

Artinya:

Perancuan residual akibat status kesehatan atau dukungan sosial mungkin turut menjelaskan hubungan yang teramati.

Analogi:

Saat sebuah lampu tidak menyala, penyebabnya mungkin bohlam rusak, sakelar bermasalah, atau listrik terputus.

Kita perlu mempertimbangkan lebih dari satu kemungkinan.

Variabel tertentu tidak otomatis merupakan perancu. Perannya harus dinilai berdasarkan hubungan kausal dan waktu pengukuran.`,
    ],

    [
      'Membahas Strengths — Kekuatan Penelitian',

      'Strengths menjelaskan aspek penelitian yang meningkatkan kegunaan, ketepatan, atau kualitas informasi yang diperoleh.',

      `Contoh kekuatan penelitian:

- Pengukuran durasi caregiving dalam satuan jam per hari.
- Penggunaan instrumen pengukuran yang telah divalidasi.
- Analisis beberapa outcome yang relevan.
- Penyesuaian faktor perancu yang dipilih berdasarkan teori.
- Analisis sensitivitas untuk menilai ketahanan hasil.

Contoh penulisan:

"A strength of this study was the assessment of caregiving duration rather than caregiver status alone, which allowed a more detailed examination of the exposure."

Artinya:

Salah satu kekuatan penelitian ini adalah pengukuran durasi caregiving, bukan hanya status pengasuh, sehingga paparan dapat dikaji secara lebih terperinci.

Analogi:

Sebuah kamera dengan resolusi lebih tinggi memungkinkan kita melihat detail yang tidak terlihat pada foto beresolusi rendah.

Namun, kamera yang lebih baik tidak otomatis memastikan semua aspek foto akurat.

Jangan menyebut suatu aspek sebagai kekuatan jika penelitian tidak benar-benar menerapkannya.`,
    ],

    [
      'Membahas Limitations — Keterbatasan Penelitian',

      'Limitations menjelaskan faktor yang dapat membatasi validitas, presisi, atau penerapan hasil penelitian. Keterbatasan perlu dihubungkan dengan kemungkinan dampaknya terhadap interpretasi hasil.',

      `Gunakan pola:

LIMITATION
+
POSSIBLE CONSEQUENCE
+
INTERPRETATION

Contoh 1 — Cross-sectional Design

Limitation:
Paparan dan outcome diukur pada satu periode.

Consequence:
Urutan waktu belum dapat dipastikan.

Academic writing:

"Because of the cross-sectional design, the temporal relationships could not be established."

Contoh 2 — Self-reported Data

Limitation:
Peserta melaporkan sendiri durasi caregiving.

Consequence:
Peserta mungkin salah mengingat durasi yang sebenarnya.

Academic writing:

"Self-reported caregiving duration may have been subject to recall error."

Contoh 3 — Residual Confounding

Limitation:
Beberapa faktor relevan tidak diukur.

Consequence:
Hubungan yang ditemukan mungkin dipengaruhi oleh faktor lain.

Academic writing:

"Residual confounding by unmeasured factors cannot be ruled out."

Contoh 4 — Generalizability

Limitation:
Peserta berasal dari kelompok atau lokasi tertentu.

Consequence:
Hasil belum tentu berlaku untuk populasi lain.

Academic writing:

"The generalizability of the findings to other populations may be limited."

Jangan menebak arah bias apabila tidak ada dasar yang memadai.

Analogi:

Ketika menggunakan kamera dengan sudut pandang terbatas, kita perlu memberi tahu pembaca bagian mana yang tidak terlihat.

Mengakui keterbatasan bukan berarti penelitian gagal.`,
    ],

    [
      'Memahami Generalizability',

      'Generalizability atau generalisasi menjelaskan sejauh mana hasil dari suatu sampel dapat diterapkan pada populasi target atau konteks lain.',

      `Contoh:

Populasi penelitian:
Perempuan lanjut usia yang menjadi pengasuh di suatu wilayah Jepang.

Apakah hasilnya langsung berlaku untuk:

Laki-laki lanjut usia?

Pengasuh usia muda?

Perempuan lanjut usia di Indonesia?

Seluruh masyarakat Jepang?

Belum tentu.

Peneliti perlu mempertimbangkan:

- Karakteristik peserta.
- Metode pemilihan sampel.
- Kriteria partisipasi.
- Perbedaan budaya dan lingkungan.
- Perbedaan sistem dukungan sosial.

Contoh kalimat:

"The findings should be interpreted in the context of the study population and may not be directly generalizable to younger caregivers or other settings."

Analogi:

Jaket yang cocok digunakan saat musim dingin di Jepang belum tentu cocok digunakan dalam cuaca tropis di Indonesia.

Hasil yang sesuai pada satu konteks belum tentu dapat langsung diterapkan pada konteks lainnya.`,
    ],

    [
      'Menulis Implications',

      'Implications menjelaskan bagaimana hasil penelitian dapat berkontribusi pada pemahaman ilmiah, praktik, atau kebijakan. Implikasi harus sesuai dengan kekuatan dan keterbatasan bukti.',

      `Scientific implication:

Temuan memberikan informasi mengenai kemungkinan hubungan antara durasi caregiving dan perilaku kesehatan.

Contoh:

"The findings highlight caregiving duration as a potentially relevant factor in research on dietary habits among older women."

Practical implication:

Temuan dapat menjadi dasar untuk mengevaluasi kebutuhan dukungan pengasuh lanjut usia.

Contoh:

"The results may inform further assessment of nutritional support needs among older caregivers."

Contoh yang terlalu kuat:

"Caregivers must reduce their caregiving hours to improve nutrition."

Masalah:

Penelitian observasional tersebut belum membuktikan bahwa mengurangi waktu merawat akan memperbaiki pola makan.

Analogi:

Menemukan bahwa dua keadaan saling berhubungan dapat menjadi petunjuk untuk pemeriksaan lebih lanjut, tetapi belum tentu cukup untuk menentukan tindakan yang harus dilakukan.

Implikasi harus proporsional, bukan sekadar rekomendasi yang terdengar meyakinkan.`,
    ],

    [
      'Menulis Future Research',

      'Rekomendasi penelitian lanjutan sebaiknya muncul dari pertanyaan atau keterbatasan spesifik yang belum dijawab oleh penelitian sekarang.',

      `Contoh terlalu umum:

"More research is needed."

Masalah:

Tidak dijelaskan penelitian seperti apa dan untuk menjawab pertanyaan apa.

Contoh lebih spesifik:

Limitation:
Urutan waktu belum diketahui.

Future research:
"Longitudinal studies are needed to clarify the temporal relationship between caregiving time and dietary diversity."

Limitation:
Waktu menyiapkan makanan tidak diukur.

Future research:
"Future studies should assess meal preparation time to investigate whether it may help explain the observed association."

Limitation:
Pengukuran aktivitas fisik berdasarkan laporan peserta.

Future research:
"Future studies could incorporate validated device-based physical activity measurements."

Analogi:

Jika puzzle belum lengkap, penelitian berikutnya perlu mencari potongan yang hilang, bukan sekadar menambahkan potongan secara acak.

Sebutkan pertanyaan atau metode yang dapat memperbaiki keterbatasan penelitian.`,
    ],

    [
      'Academic English untuk Discussion',

      'Discussion sering menggunakan ungkapan akademik yang membedakan temuan aktual, perbandingan literatur, kemungkinan mekanisme, dan ketidakpastian.',

      `MENYAMPAIKAN TEMUAN

"The present study found that..."

"Our findings showed that..."

"A key finding was..."

MEMBANDINGKAN LITERATUR

"These findings are consistent with..."

"In contrast to previous studies..."

"The observed association was similar to..."

MENJELASKAN MEKANISME

"One possible explanation is that..."

"This association may partly reflect..."

"A potential mechanism is..."

MENYATAKAN KETIDAKPASTIAN

"However, this mechanism was not directly assessed."

"Residual confounding cannot be ruled out."

"The findings should be interpreted with caution."

MENJELASKAN KETERBATASAN

"Several limitations should be considered."

"Because of the cross-sectional design..."

"Self-reported data may have been subject to..."

MENYAMPAIKAN IMPLIKASI

"The findings may help inform..."

"These results provide additional evidence regarding..."

PENELITIAN LANJUTAN

"Future longitudinal studies are needed to..."

"Further investigation may help clarify..."

Gunakan setiap ungkapan sesuai konteks, data, dan referensi penelitian.`,
    ],

    [
      'Kesalahan Umum dalam Menulis Discussion',

      'Discussion yang kurang baik sering terjadi ketika peneliti mengulang Results, membuat klaim terlalu kuat, atau tidak mempertimbangkan penjelasan alternatif.',

      `KESALAHAN 1

Mengulang seluruh isi tabel.

Perbaikan:
Fokus pada interpretasi hasil utama.

KESALAHAN 2

Menyamakan signifikansi statistik dengan kepentingan praktis.

Perbaikan:
Pertimbangkan besar efek, satuan, konteks, dan ketidakpastian.

KESALAHAN 3

Menyatakan hubungan sebagai sebab-akibat.

Perbaikan:
Gunakan bahasa yang sesuai desain dan asumsi penelitian.

KESALAHAN 4

Hanya mengutip penelitian yang mendukung hasil.

Perbaikan:
Bandingkan bukti yang relevan, termasuk temuan yang berbeda.

KESALAHAN 5

Menyatakan mekanisme yang belum diukur sebagai fakta.

Perbaikan:
Gunakan bahasa kemungkinan dan jelaskan keterbatasannya.

KESALAHAN 6

Menuliskan keterbatasan tanpa menjelaskan dampaknya.

Perbaikan:
Hubungkan sumber keterbatasan dengan interpretasi hasil.

KESALAHAN 7

Menggeneralisasi hasil kepada seluruh populasi.

Perbaikan:
Batasi kesimpulan sesuai sampel, metode, dan konteks penelitian.

KESALAHAN 8

Menambahkan hasil baru yang belum dilaporkan.

Perbaikan:
Pastikan semua interpretasi merujuk pada hasil yang telah disajikan.`,
    ],
  ],

  example: `SIMULASI PENULISAN DISCUSSION

RESEARCH TITLE

Associations of Caregiving Time with Dietary Habits and Physical Activity among Older Women.

STUDY DESIGN

Cross-sectional study.

PARTICIPANTS

200 older women.

RESULTS

Dietary diversity:

β = -0.35 points per additional hour/day.
95% CI = -0.60 to -0.10.

Physical activity:

β = -12 minutes/week per additional hour/day.
95% CI = -20 to -4.

Adjusted for:
Age and household income.


PARAGRAPH 1 — MAIN FINDINGS

"In the present study, longer caregiving time was associated with lower dietary diversity and less physical activity among older women, after adjustment for age and household income."

Fungsi:

Memberikan jawaban utama berdasarkan kedua outcome penelitian.


PARAGRAPH 2 — INTERPRETATION

"The observed associations suggest that caregiving duration may be relevant to understanding differences in health-related behaviors among older women."

Fungsi:

Menjelaskan relevansi temuan dalam konteks perilaku kesehatan.


PARAGRAPH 3 — COMPARISON WITH PREVIOUS STUDIES

Bandingkan dengan artikel ilmiah yang benar-benar ditemukan.

Apabila hasilnya sejalan:

"These findings are consistent with previous studies reporting similar associations between caregiving responsibilities and health-related behaviors."

Apabila hasilnya berbeda:

"Differences in participant characteristics, exposure assessment, and statistical adjustment may partly explain the variation in findings."

Tambahkan referensi yang mendukung perbandingan tersebut.


PARAGRAPH 4 — POSSIBLE MECHANISMS

"One possible explanation is that longer caregiving hours may limit the time available for meal planning and leisure-time physical activity. However, these potential mechanisms were not directly assessed in the present study."

Fungsi:

Mengusulkan penjelasan tanpa menyatakan mekanisme telah terbukti.


PARAGRAPH 5 — STRENGTHS

"A strength of this study was the assessment of caregiving duration rather than caregiver status alone, allowing a more detailed examination of the exposure."

Fungsi:

Menjelaskan nilai pengukuran paparan dalam penelitian.


PARAGRAPH 6 — LIMITATIONS

"Several limitations should be considered. First, the cross-sectional design limited the assessment of temporal relationships. Second, self-reported measurements may have been subject to recall error. Finally, residual confounding by unmeasured factors, such as health status and social support, cannot be ruled out."

Fungsi:

Menjelaskan batas interpretasi yang penting.


PARAGRAPH 7 — IMPLICATIONS AND FUTURE RESEARCH

"The findings may inform further assessment of nutritional and physical activity support needs among older caregivers. Future longitudinal studies should investigate the temporal relationships and evaluate potential mechanisms, including meal preparation time."

Fungsi:

Mengusulkan langkah berikutnya berdasarkan keterbatasan penelitian.


CONCLUSION

"Longer caregiving time was associated with lower dietary diversity and less physical activity among older women. Further research is needed to clarify the temporal relationships and potential mechanisms."


CATATAN

Seluruh angka dan hasil penelitian di atas merupakan simulasi.

Paragraf perbandingan literatur merupakan template, bukan sintesis penelitian nyata. Klaim tersebut harus didukung artikel yang benar-benar ditemukan sebelum digunakan dalam tesis.`,

  quiz: {
    question:
      'Penelitian cross-sectional menemukan bahwa waktu merawat yang lebih lama berhubungan dengan skor keragaman makanan yang lebih rendah. Waktu menyiapkan makanan tidak diukur. Bagaimana cara membahas kemungkinan mekanismenya?',

    options: [
      'Caregiving reduced dietary diversity because caregivers had less time to prepare food.',
      'One possible explanation is that caregiving may limit meal preparation time, although this mechanism was not directly assessed.',
      'The mechanism has been proven because the association was statistically significant.',
      'Caregiving always causes poor dietary habits.',
    ],

    answer:
      'One possible explanation is that caregiving may limit meal preparation time, although this mechanism was not directly assessed.',

    explanation:
      'Kalimat tersebut membedakan mekanisme yang diusulkan dari mekanisme yang benar-benar diuji. Hubungan statistik tidak otomatis membuktikan penjelasan kausal atau jalur mekanismenya.',
  },

  glossary: [
    [
      'Discussion',
      'Bagian penelitian yang menjelaskan makna, konteks, dan keterbatasan hasil.',
    ],
    [
      'Main Findings',
      'Temuan utama yang menjawab tujuan penelitian.',
    ],
    [
      'Interpretation',
      'Proses menjelaskan makna hasil berdasarkan desain dan konteks penelitian.',
    ],
    [
      'Possible Mechanism',
      'Jalur atau proses yang mungkin menjelaskan hubungan yang ditemukan.',
    ],
    [
      'Alternative Explanation',
      'Penjelasan lain yang mungkin menerangkan hasil penelitian.',
    ],
    [
      'Residual Confounding',
      'Perancuan yang masih tersisa setelah upaya pengendalian dilakukan.',
    ],
    [
      'Reverse Causation',
      'Kemungkinan bahwa arah hubungan sebab-akibat berlawanan dengan dugaan awal.',
    ],
    [
      'Strengths',
      'Aspek penelitian yang meningkatkan kualitas atau kegunaan bukti.',
    ],
    [
      'Limitations',
      'Faktor yang membatasi interpretasi, validitas, atau presisi hasil.',
    ],
    [
      'Generalizability',
      'Sejauh mana hasil penelitian dapat diterapkan pada populasi atau konteks lain.',
    ],
    [
      'Practical Significance',
      'Kepentingan atau makna suatu hasil dalam konteks praktik nyata.',
    ],
    [
      'Implications',
      'Makna dan kemungkinan kegunaan temuan bagi ilmu, praktik, atau kebijakan.',
    ],
    [
      'Future Research',
      'Penelitian lanjutan yang diusulkan untuk menjawab pertanyaan yang masih tersisa.',
    ],
    [
      'Hedging',
      'Penggunaan bahasa yang menyatakan tingkat kepastian secara proporsional.',
    ],
  ],

  takeaways: [
    'Discussion menjelaskan makna hasil, bukan sekadar mengulang Results.',
    'Mulailah dengan temuan utama yang menjawab tujuan penelitian.',
    'Interpretasikan arah, besar, dan ketidakpastian estimasi.',
    'Signifikansi statistik tidak sama dengan kepentingan praktis.',
    'Hasil yang tidak signifikan bukan bukti otomatis bahwa hubungan tidak ada.',
    'Bandingkan literatur secara kritis dan seimbang.',
    'Bedakan mekanisme yang diusulkan dari mekanisme yang terbukti.',
    'Pertimbangkan penjelasan alternatif dan kemungkinan perancuan.',
    'Jelaskan keterbatasan beserta dampaknya terhadap interpretasi.',
    'Rumuskan implikasi yang sepadan dengan kekuatan bukti.',
    'Usulkan penelitian lanjutan yang menjawab keterbatasan spesifik.',
    'Kesimpulan tidak boleh melebihi hasil dan desain penelitian.',
    "Discussion menjelaskan makna dan alternatif berdasarkan seluruh bukti, memperjelas batas desain, dan menghubungkan hasil dengan penelitian lanjutan.",
  ],
})
