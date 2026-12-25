
import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Menulis Hasil',
  englishTitle: 'Results Writing',

  introduction:
    'Bayangkan kamu telah mengumpulkan data dari 200 perempuan lanjut usia, memasukkannya ke SAS, kemudian menghasilkan berbagai tabel, grafik, rata-rata, persentase, koefisien regresi, dan p-value. Sekarang kamu perlu menjelaskan semua hasil tersebut kepada pembaca. Results adalah bagian penelitian yang menyampaikan apa yang benar-benar ditemukan secara sistematis, objektif, dan mudah dipahami. Tujuannya bukan menjelaskan mengapa suatu fenomena terjadi, tetapi menunjukkan bukti yang diperoleh dari data penelitian.',

  objectives: [
    'Memahami fungsi bagian Results dalam penelitian.',
    'Membedakan Results dan Discussion.',
    'Menyusun hasil berdasarkan tujuan dan alur penelitian.',
    'Melaporkan karakteristik peserta penelitian.',
    'Menulis hasil analisis statistik deskriptif.',
    'Menulis hasil analisis bivariat dan multivariabel.',
    'Menginterpretasikan ukuran efek dan interval kepercayaan.',
    'Menyajikan tabel dan grafik secara efektif.',
    'Mengubah output SAS menjadi kalimat akademik.',
    'Memeriksa konsistensi hasil dengan data dan tujuan penelitian.',
    "Menulis Results dalam bahasa Inggris berdasarkan angka yang benar-benar tercantum di Tabel 2 dan 3 dengan konteks denominator dan p tren.",
  ],

  analogy:
    "Results seperti papan skor pertandingan: tulis apa yang terjadi, hasil dan statistiknya. Jangan menebak mengapa skor itu muncul; penjelasan tersebut milik Discussion.",

  map: [
    'Laporkan alur peserta',
    'Jelaskan karakteristik sampel',
    'Sajikan statistik deskriptif',
    'Laporkan analisis bivariat',
    'Laporkan analisis multivariabel',
    'Sajikan tabel dan grafik',
    'Periksa konsistensi hasil',
  ],

  sections: [
    [
      "Jembatan ke tesis S2 — keterlacakan angka sebelum menulis",
      "Studi 1, Tabel 2 total caregiving orang tua/pasangan: mean aktivitas tersesuaikan usia 35,4 (non-caregiver), 34,9 (positif <7 jam/minggu), 37,1 (≥7 jam/minggu) MET·jam/hari; p for trend <0,01. Selisih mean yang dibulatkan 1,7 MET·jam/hari bukan estimate contrast resmi, CI atau p pasangan.",
      "Studi 2, Tabel 3 laki-laki caregiving orang tua: adjusted proportions skipping breakfast 23,3%, 37,0%, 39,2%, 39,9% menurut kategori 0, positif <7, 7–<21, ≥21 jam/minggu; p for trend=0,02. Selisih tertinggi vs non 16,6 poin persentase, bukan OR dari model.",
      "Metode Studi 2 menyebut 1.168 peserta; jumlah kategori orang tua Tabel 3 = 1.120. Perlu konfirmasi alur pengecualian, denominator dan kovariat; jangan menebak missing. Judul tabel menyebut adjusted age/sex sedangkan metode menyebut age; gunakan adjusted dalam draft dan klarifikasi model asli sebelum final.",
      "WHO Basic Epidemiology bab 4: laporkan effect estimate, unit, CI tersedia, denominator dan ketidakpastian. Saat CI tidak dilaporkan, jangan membuatnya. FAO Dietary Assessment §3.6–3.9: pelaporan instrumen diet dan kualitas data mendukung interpretasi."
    ],
    [
      "Latihan S3 — dari tabel ke dua kalimat Results",
      "Studi 1: “In the total caregiving analysis, the age-adjusted mean physical activity levels were 35.4, 34.9, and 37.1 MET-hours/day among non-caregivers, caregivers providing <7 h/week, and those providing ≥7 h/week, respectively (p for trend <0.01).”",
      "Studi 2: “Among men, the adjusted proportions of skipping breakfast across the four categories of parental caregiving time were 23.3%, 37.0%, 39.2%, and 39.9%, respectively (p for trend = 0.02).” Sebutkan kategori secara jelas di kalimat sebelumnya/tabel; pastikan denominator final sebelum submission.",
      "Tabel 1 melaporkan tidak adanya asosiasi asupan yang signifikan secara statistik; tulis “No statistically significant associations with dietary intake were detected in Study 1,” bukan “caregiving did not affect diet.” Tetap laporkan hasil primer yang tidak signifikan.",
      "Latihan: apakah “men with higher caregiving time were 16.6% more likely to skip breakfast” tepat? Tidak: 16,6 adalah selisih poin persentase adjusted, bukan kenaikan relatif, risiko atau OR. Gunakan angka sumber dan p yang benar.",
      "Periksa dengan STROBE: peserta per tahap dan outcome, estimasi kasar/adjusted beserta presisi jika tersedia, kategori, penyesuaian dan hasil tambahan. Hasil yang belum tersedia ditandai untuk konfirmasi, bukan diisi dengan angka simulasi."
    ],
    [
      'Apa Itu Results?',

      'Results adalah bagian artikel atau tesis yang menyajikan temuan penelitian berdasarkan data dan analisis yang telah dilakukan. Bagian ini membantu pembaca mengetahui jawaban terhadap pertanyaan penelitian tanpa harus melihat seluruh data mentah.',

      `Misalkan penelitian memiliki data dari 200 peserta.

Setelah dianalisis, ditemukan:

Mean age:
68.4 tahun.

Mean caregiving time:
3.2 jam per hari.

Mean dietary diversity score:
6.5 poin.

Regression coefficient:
-0.35 poin per tambahan jam caregiving per hari.

Results menyampaikan informasi tersebut secara terstruktur.

Contoh:

"A total of 200 older women were included in the analysis, with a mean age of 68.4 years."

Artinya:

Sebanyak 200 perempuan lanjut usia dimasukkan dalam analisis, dengan rata-rata usia 68.4 tahun.

Results menjawab:

- Berapa banyak peserta yang dianalisis?
- Bagaimana karakteristik peserta?
- Apa yang ditemukan?
- Seberapa besar hubungan atau perbedaannya?
- Seberapa tidak pasti estimasi tersebut?

Jangan menambahkan hasil yang tidak berasal dari data.`,
    ],

    [
      'Perbedaan Results dan Discussion',

      'Results menyampaikan fakta yang ditemukan, sedangkan Discussion menjelaskan makna, kemungkinan mekanisme, perbandingan literatur, dan implikasinya.',

      `Contoh hasil penelitian:

Kelompok dengan caregiving time lebih lama memiliki skor keragaman makanan yang lebih rendah.

RESULTS

"Participants with longer caregiving hours had lower mean dietary diversity scores."

Artinya:

Peserta dengan waktu merawat lebih lama memiliki rata-rata skor keragaman makanan yang lebih rendah.

DISCUSSION

"One possible explanation is that longer caregiving hours may limit the time available for meal preparation."

Artinya:

Salah satu kemungkinan penjelasannya adalah waktu merawat yang lebih lama mungkin membatasi waktu untuk menyiapkan makanan.

Analogi:

Results:
Sebuah tanaman memiliki tinggi 15 cm.

Discussion:
Tanaman tersebut mungkin tumbuh lebih lambat karena perbedaan kondisi tanah atau cahaya.

Tinggi tanaman dapat diukur secara langsung, sedangkan penjelasan mengenai pertumbuhannya memerlukan bukti tambahan.

Sebagian jurnal menggabungkan Results dan Discussion, tetapi fakta dan interpretasi tetap harus dapat dibedakan.`,
    ],

    [
      'Urutan Penulisan Results',

      'Hasil penelitian sebaiknya disusun mengikuti tujuan penelitian dan rencana analisis. Urutan yang logis membantu pembaca memahami siapa yang diteliti sebelum membaca hubungan antarvariabel.',

      `Contoh struktur Results:

1. Participant Flow

Menjelaskan peserta yang direkrut, dikeluarkan, dan dianalisis.

2. Participant Characteristics

Menjelaskan usia, jenis kelamin, pendidikan, pendapatan, dan karakteristik relevan lainnya.

3. Descriptive Results

Menjelaskan distribusi variabel exposure, outcome, dan kovariat.

4. Bivariate Analysis

Menjelaskan hubungan atau perbedaan awal antarvariabel.

5. Multivariable Analysis

Menjelaskan hasil model setelah memperhitungkan variabel tambahan sesuai rencana analisis.

6. Additional Analysis

Menjelaskan analisis subgroup atau sensitivity analysis jika dilakukan.

Analogi:

Results seperti sebuah cerita.

Pembaca perlu mengenal tokoh terlebih dahulu sebelum memahami apa yang terjadi pada tokoh tersebut.

Urutan analisis dapat berbeda sesuai desain dan tujuan penelitian.`,
    ],

    [
      'Participant Flow — Alur Peserta Penelitian',

      'Participant flow menjelaskan perjalanan peserta mulai dari perekrutan hingga analisis. Informasi ini penting untuk memahami siapa yang masuk dalam penelitian dan siapa yang tidak.',

      `Contoh data simulasi:

Potential participants:
250 orang.

Excluded at screening:
30 orang.

Eligible participants:
220 orang.

Not enrolled:
20 orang.

Enrolled participants:
200 orang.

Excluded from a specific analysis because of missing data:
10 orang.

Final analytical sample:
190 orang.

Contoh penulisan:

"Of the 250 individuals assessed for eligibility, 30 did not meet the inclusion criteria and 20 eligible individuals were not enrolled. Of the 200 enrolled participants, 190 were included in the final analysis."

Artinya:

Dari 250 individu yang dinilai kelayakannya, 30 tidak memenuhi kriteria inklusi dan 20 individu yang memenuhi kriteria tidak diikutsertakan. Dari 200 peserta yang terdaftar, 190 dimasukkan dalam analisis akhir.

Peneliti juga perlu menjelaskan alasan eksklusi atau tidak berpartisipasi apabila informasi tersebut tersedia.

Analogi:

Jika sebuah kelas memiliki 40 siswa tetapi hanya 35 mengikuti ujian, rata-rata nilai ujian dihitung berdasarkan 35 siswa.

Jumlah awal dan jumlah yang dianalisis perlu diketahui pembaca.

Perbedaan jumlah peserta dapat memengaruhi interpretasi dan kemungkinan selection bias.`,
    ],

    [
      'Denominator — Memahami Dasar Persentase',

      'Denominator adalah jumlah observasi yang menjadi dasar perhitungan suatu proporsi atau persentase. Denominator penting karena jumlah peserta yang memiliki data lengkap dapat berbeda untuk setiap variabel.',

      `Contoh:

Total peserta:
200 orang.

Peserta dengan data physical activity:
180 orang.

Peserta yang dikategorikan tidak aktif:
90 orang.

Perhitungan:

90 / 180 × 100% = 50%.

Contoh laporan:

"Among the 180 participants with available physical activity data, 90 (50.0%) were classified as physically inactive."

Contoh kurang tepat:

"50% of all 200 participants were physically inactive."

Masalah:

Status aktivitas fisik 20 peserta lainnya belum diketahui.

Analogi:

Sebuah kotak berisi 200 buah, tetapi kamu hanya memeriksa 180 buah.

Jika 90 buah yang diperiksa berwarna merah, persentase merah di antara buah yang diperiksa adalah 50%.

Kamu belum dapat memastikan persentase seluruh 200 buah tanpa informasi tambahan.

Selalu laporkan numerator dan denominator yang relevan.`,
    ],

    [
      'Table 1 — Karakteristik Peserta',

      'Table 1 biasanya menyajikan gambaran karakteristik peserta penelitian. Pembaca dapat mengetahui seperti apa sampel yang dianalisis dan bagaimana variabel utama didistribusikan.',

      `Contoh data simulasi:

Total participants:
200.

Age:
Mean = 68.4 years.
SD = 5.2 years.

Caregiving time:
Median = 3.0 hours/day.
Q1 = 1.5 hours/day.
Q3 = 5.0 hours/day.

Dietary diversity score:
Mean = 6.5 points.
SD = 1.4 points.

Physically inactive:
90 dari 180 peserta dengan data tersedia (50.0%).

Contoh narasi:

"The mean age of the participants was 68.4 years (SD 5.2). The median caregiving time was 3.0 hours per day (Q1–Q3: 1.5–5.0). Among participants with available physical activity data, 50.0% were classified as physically inactive."

Tidak semua isi Table 1 harus diulang dalam teks.

Pilih karakteristik yang penting bagi tujuan penelitian.

Analogi:

Table 1 seperti profil sebuah tim sepak bola.

Pembaca perlu mengetahui siapa anggota tim sebelum memahami statistik pertandingannya.`,
    ],

    [
      'Melaporkan Mean dan Standard Deviation',

      'Mean menunjukkan pusat nilai data, sedangkan standard deviation atau SD menunjukkan seberapa tersebar nilai di sekitar mean.',

      `Contoh hasil:

Mean age = 68.4 years.
SD = 5.2 years.

Cara penulisan tabel:

68.4 (5.2)

Dengan judul kolom:
Mean (SD).

Cara penulisan narasi:

"The mean age was 68.4 years (SD 5.2)."

Artinya:

Rata-rata usia peserta adalah 68.4 tahun dengan simpangan baku 5.2 tahun.

Mean dan SD memberikan dua informasi berbeda:

Mean:
Di mana pusat data berada.

SD:
Seberapa bervariasi usia peserta.

Analogi:

Dua kelas dapat memiliki rata-rata nilai ujian yang sama, tetapi kelas pertama memiliki nilai yang hampir seragam dan kelas kedua memiliki nilai yang sangat berbeda.

Mean kedua kelas sama, tetapi SD berbeda.

 mean dan SD tidak selalu merupakan ringkasan terbaik untuk distribusi yang sangat menceng.`,
    ],

    [
      'Melaporkan Median dan Interquartile Range',

      'Median adalah nilai tengah setelah data diurutkan. Kuartil pertama dan ketiga menunjukkan batas 50% data bagian tengah. Median dan kuartil sering berguna untuk data yang menceng atau memiliki nilai ekstrem.',

      `Contoh data caregiving time:

1, 2, 2, 3, 4, 5, 12 jam.

Median:
3 jam.

Nilai ekstrem:
12 jam.

Mean:
Sekitar 4.14 jam.

Median tidak terlalu dipengaruhi oleh satu nilai ekstrem tersebut.

Contoh laporan dari dataset simulasi lain:

"The median caregiving time was 3.0 hours per day (Q1–Q3: 1.5–5.0)."

Perhatikan:

Q1 = 1.5 jam.
Q3 = 5.0 jam.

IQR sebagai ukuran lebar:

Q3 - Q1 = 3.5 jam.

Beberapa jurnal menggunakan istilah median (IQR) untuk menampilkan pasangan Q1–Q3. Ikuti format yang ditetapkan dan jelaskan artinya.

Analogi:

Jika pendapatan tujuh orang dibandingkan dan salah satunya sangat kaya, rata-rata dapat meningkat tajam.

Median membantu menunjukkan posisi tengah tanpa terlalu dipengaruhi nilai ekstrem.`,
    ],

    [
      'Melaporkan Frequency dan Percentage',

      'Variabel kategorik biasanya dilaporkan menggunakan jumlah dan persentase, misalnya kelompok usia, status merokok, atau kategori aktivitas fisik.',

      `Contoh data:

Total participants:
200.

Low caregiving duration:
120 orang.

High caregiving duration:
80 orang.

Perhitungan:

Low:
120 / 200 × 100% = 60%.

High:
80 / 200 × 100% = 40%.

Format tabel:

Low caregiving duration:
120 (60.0%).

High caregiving duration:
80 (40.0%).

Contoh kalimat:

"Of the 200 participants, 120 (60.0%) were classified in the shorter-caregiving group and 80 (40.0%) in the longer-caregiving group."

Pastikan pembaca mengetahui bagaimana kelompok tersebut didefinisikan.

Analogi:

Jika 6 dari 10 siswa menggunakan kacamata, kita dapat mengatakan 60% siswa menggunakan kacamata.

Jumlah dan persentase saling melengkapi.`,
    ],

    [
      'Menulis Hasil Analisis Bivariat',

      'Analisis bivariat mengkaji hubungan atau perbedaan antara dua variabel. Hasilnya membantu menjelaskan pola awal sebelum mempertimbangkan variabel tambahan dalam analisis yang lebih kompleks.',

      `Contoh perbandingan dua kelompok:

Group A:
Caregiving kurang dari 2 jam per hari.
Mean dietary diversity = 7.2.

Group B:
Caregiving 2 jam atau lebih per hari.
Mean dietary diversity = 5.8.

Mean difference (B minus A):
-1.4 points.

95% CI:
-1.9 to -0.9.

p < 0.001.

Contoh penulisan:

"The mean dietary diversity score was lower in Group B than in Group A (5.8 vs. 7.2 points), with a mean difference of -1.4 points (95% CI: -1.9 to -0.9; p < 0.001)."

Perhatikan informasi yang dilaporkan:

- Kelompok yang dibandingkan.
- Nilai rata-rata kedua kelompok.
- Besarnya perbedaan.
- Kelompok referensi.
- Interval kepercayaan.
- Nilai-p.

Analogi:

Mengetahui dua pelari memiliki waktu yang berbeda belum cukup.

Kita juga perlu mengetahui siapa yang lebih cepat dan berapa detik perbedaannya.`,
    ],

    [
      'Menulis Hasil Regresi Linear',

      'Regresi linear menghasilkan koefisien yang dapat digunakan untuk menjelaskan arah dan besar hubungan antara exposure dengan outcome numerik.',

      `Contoh output SAS hipotetis:

Dependent Variable:
Dietary diversity score.

Parameter:
Caregiving hours/day.

Unstandardized Estimate:
-0.35.

Standard Error:
0.127.

95% CI:
-0.60 to -0.10.

p-value:
0.006.

Covariates:
Age and household income.

Contoh penulisan:

"After adjustment for age and household income, each additional hour of caregiving per day was associated with a 0.35-point lower dietary diversity score (β = -0.35, 95% CI: -0.60 to -0.10; p = 0.006)."

Cara membaca:

After adjustment:
Variabel tambahan telah dimasukkan ke model.

Each additional hour:
Perbandingan satu unit exposure.

0.35-point lower:
Arah dan besar estimasi hubungan.

95% CI:
Ketidakpastian estimasi.

P-value:
Informasi mengenai kesesuaian data dengan hipotesis nol berdasarkan asumsi model.

Analogi:

Koefisien regresi seperti kemiringan jalan.

Kemiringan negatif menunjukkan nilai outcome yang diperkirakan lebih rendah ketika nilai exposure lebih tinggi.

Interpretasi per satu unit berlaku untuk koefisien tidak distandardisasi, sesuai satuan dan bentuk model.`,
    ],

    [
      'Menulis Hasil Regresi Logistik',

      'Regresi logistik untuk outcome biner sering dilaporkan menggunakan odds ratio atau OR. OR membandingkan odds suatu outcome antara kelompok atau perubahan satu unit exposure.',

      `Contoh:

Outcome:
Physical inactivity (Yes/No).

Exposure:
Longer versus shorter caregiving duration.

Reference group:
Shorter caregiving duration.

Adjusted OR = 1.40.

95% CI = 1.05 to 1.87.

p = 0.022.

Contoh penulisan:

"Compared with the shorter-caregiving group, the longer-caregiving group had higher adjusted odds of physical inactivity (adjusted OR = 1.40, 95% CI: 1.05–1.87; p = 0.022)."

Interpretasi:

Odds aktivitas fisik rendah diperkirakan 40% lebih tinggi pada kelompok caregiving lebih lama dibandingkan kelompok referensi, berdasarkan model yang digunakan.

Kesalahan umum:

"The risk was 40% higher."

OR tidak sama dengan risk ratio.

Analogi:

Odds dan probabilitas merupakan dua cara berbeda untuk menggambarkan kejadian.

Jika 20 dari 100 peserta mengalami outcome:

Probability = 20/100 = 20%.

Odds = 20/80 = 0.25.

Karena penyebutnya berbeda, ukuran tersebut tidak boleh dipertukarkan begitu saja.`,
    ],

    [
      'Crude dan Adjusted Results',

      'Crude estimate menunjukkan hubungan tanpa penyesuaian kovariat. Adjusted estimate menunjukkan hubungan berdasarkan model yang memperhitungkan variabel tambahan.',

      `Contoh:

Crude Model:

β = -0.50.
95% CI = -0.75 to -0.25.

Adjusted Model:

β = -0.35.
95% CI = -0.60 to -0.10.

Adjusted for:
Age and household income.

Contoh kalimat:

"The crude association between caregiving time and dietary diversity was -0.50 points per additional hour of caregiving. After adjustment for age and household income, the coefficient was -0.35 points per additional hour."

Perhatikan:

Estimasi berubah setelah memasukkan kovariat.

Namun, perubahan tersebut tidak otomatis membuktikan adanya perancuan atau bahwa seluruh confounding telah dihilangkan.

Analogi:

Saat membandingkan kecepatan dua pengendara sepeda, kita mungkin juga perlu mempertimbangkan kondisi lintasan mereka.

Penyesuaian membantu membangun perbandingan berdasarkan model, tetapi kualitasnya bergantung pada pemilihan variabel dan asumsi.`,
    ],

    [
      'Melaporkan Confidence Interval',

      'Confidence interval menggambarkan ketidakpastian estimasi berdasarkan metode statistik dan asumsi yang digunakan. Interval yang lebih lebar biasanya menunjukkan estimasi yang kurang presisi.',

      `Contoh:

Study A:
β = -0.35.
95% CI = -0.60 to -0.10.

Study B:
β = -0.35.
95% CI = -1.00 to 0.30.

Kedua penelitian memiliki point estimate yang sama.

Namun:

Study A memiliki interval lebih sempit.

Study B memiliki interval lebih lebar dan mencakup nol.

Contoh penulisan:

"The estimated association was -0.35 points per additional hour of caregiving (95% CI: -1.00 to 0.30)."

Analogi:

Dua orang mencoba memperkirakan lokasi sebuah benda.

Orang pertama memperkirakan lokasinya berada dalam area kecil.

Orang kedua memperkirakan lokasinya berada dalam area lebih luas.

Keduanya mungkin memiliki perkiraan titik yang sama, tetapi tingkat presisi berbeda.

Jangan menyatakan bahwa interval mengandung 95% peserta. Confidence interval berkaitan dengan estimasi parameter, bukan distribusi individu.`,
    ],

    [
      'Melaporkan P-value dengan Tepat',

      'P-value digunakan dalam pengujian hipotesis untuk menggambarkan seberapa tidak kompatibel data dengan suatu hipotesis nol berdasarkan model dan asumsi tertentu.',

      `Contoh:

p = 0.031.

Format:

p = 0.031.

Jika output SAS:

Pr > |t| = <.0001

Dapat dilaporkan sebagai:

p < 0.0001.

Contoh kurang tepat:

p = 0.000.

P-value yang sangat kecil tidak berarti nilainya benar-benar nol.

Kesalahan interpretasi:

- p-value merupakan probabilitas hipotesis nol benar.
- p-value menunjukkan besarnya efek.
- p-value kecil membuktikan hubungan sebab-akibat.
- p-value lebih dari 0.05 membuktikan tidak ada hubungan.

Semua pernyataan tersebut tidak tepat.

P-value sebaiknya dilaporkan bersama ukuran efek dan ketidakpastian yang relevan, bukan sebagai satu-satunya dasar menarik kesimpulan.`,
    ],

    [
      'Melaporkan Hasil yang Tidak Signifikan',

      'Results harus menyampaikan temuan secara lengkap, termasuk ketika hasil tidak mendukung hipotesis awal. Peneliti tidak boleh menyembunyikan outcome utama hanya karena p-value melebihi ambang signifikansi.',

      `Contoh hasil:

β = -0.20.

95% CI:
-0.65 to 0.25.

p = 0.38.

Contoh kurang tepat:

"There was no association between caregiving time and dietary diversity."

Contoh lebih informatif:

"The adjusted regression coefficient for caregiving time was -0.20 points per additional hour per day (95% CI: -0.65 to 0.25; p = 0.38)."

Kalimat tersebut menyampaikan:

- Arah estimasi negatif.
- Besar estimasi.
- Ketidakpastian.
- Nilai-p.

Pembaca dapat menilai hasil berdasarkan informasi yang tersedia.

Jangan menggunakan kata "trend" hanya karena p-value mendekati 0.05 tanpa dasar yang jelas.`,
    ],

    [
      'Menggunakan Tabel dengan Efektif',

      'Tabel menyajikan informasi terperinci dalam format yang terstruktur. Narasi Results sebaiknya menyoroti pola utama, bukan menyalin semua angka dari tabel.',

      `Contoh Table 2:

Variable:
Caregiving time.

Crude β:
-0.50.

Adjusted β:
-0.35.

95% CI:
-0.60 to -0.10.

p-value:
0.006.

Contoh narasi:

"As shown in Table 2, longer caregiving time was associated with lower dietary diversity scores after adjustment for age and household income."

Jika ukuran efek merupakan temuan utama, laporkan pula besarnya koefisien dan interval kepercayaan dalam narasi.

Tabel yang baik memiliki:

- Nomor tabel.
- Judul yang jelas.
- Nama variabel.
- Satuan pengukuran.
- Jumlah observasi.
- Kelompok referensi.
- Penjelasan singkatan.
- Catatan mengenai model atau penyesuaian.

Analogi:

Tabel seperti daftar harga lengkap di toko.

Narasi membantu menunjukkan informasi mana yang paling penting tanpa membacakan seluruh daftar.`,
    ],

    [
      'Memilih Grafik yang Tepat',

      'Grafik membantu pembaca mengenali pola data secara visual. Jenis grafik perlu disesuaikan dengan variabel dan informasi yang ingin disampaikan.',

      `BAR CHART

Digunakan untuk membandingkan jumlah, persentase, atau ringkasan numerik antar kategori.

HISTOGRAM

Digunakan untuk memperlihatkan distribusi variabel numerik.

BOX PLOT

Digunakan untuk melihat median, kuartil, variasi, dan kemungkinan nilai ekstrem.

SCATTER PLOT

Digunakan untuk memperlihatkan hubungan antara dua variabel numerik.

FOREST PLOT

Digunakan untuk menampilkan beberapa estimasi dan interval kepercayaan.

LINE CHART

Digunakan untuk menunjukkan perubahan menurut urutan waktu atau variabel berurutan.

Analogi:

Setiap grafik seperti alat kerja.

Palu, obeng, dan penggaris memiliki fungsi berbeda.

Gunakan grafik sesuai jenis informasi yang ingin disampaikan.

Pastikan sumbu, satuan, legenda, dan interval ketidakpastian dijelaskan jika relevan. Untuk diagram batang, titik nol biasanya diperlukan agar perbandingan panjang batang tidak menyesatkan.`,
    ],

    [
      'Melaporkan Subgroup dan Sensitivity Analysis',

      'Analisis subgroup mengkaji pola hasil pada kelompok tertentu. Sensitivity analysis menilai apakah hasil berubah ketika pendekatan analisis atau asumsi yang relevan diubah.',

      `Contoh sensitivity analysis:

Main analysis:

β = -0.35.
95% CI = -0.60 to -0.10.

Alternative missing-data analysis:

β = -0.32.
95% CI = -0.58 to -0.06.

Contoh penulisan:

"The regression coefficient from the alternative missing-data analysis was -0.32, compared with -0.35 in the primary analysis."

Contoh subgroup:

Participants aged 65–74:
β = -0.30.

Participants aged 75 or older:
β = -0.42.

Laporkan interval kepercayaan masing-masing.

Jangan langsung menyimpulkan hubungan berbeda berdasarkan usia hanya karena satu subgroup signifikan dan subgroup lain tidak.

Perbedaan antarsubgroup perlu dievaluasi melalui perbandingan atau pengujian interaksi yang sesuai.

Jelaskan apakah analisis tersebut telah direncanakan atau bersifat eksploratif.`,
    ],

    [
      'Academic English untuk Results',

      'Penulisan Results biasanya menggunakan past tense untuk melaporkan penelitian yang telah selesai. Present tense juga dapat digunakan saat merujuk pada isi tabel atau gambar yang sedang dibaca.',

      `PARTICIPANT FLOW

"A total of 200 participants were included..."

"Of the 250 individuals assessed for eligibility..."

DESCRIPTIVE RESULTS

"The mean age was..."

"The median caregiving time was..."

"Among the participants..."

GROUP COMPARISON

"The mean score was higher in Group A than in Group B."

"Participants in Group A had lower scores..."

REGRESSION ANALYSIS

"Caregiving time was associated with..."

"After adjustment for age and income..."

"Each additional hour was associated with..."

REPORTING UNCERTAINTY

"The estimated coefficient was..."

"The 95% confidence interval ranged from..."

TABLE AND FIGURE REFERENCES

"Table 1 shows the participant characteristics."

"As shown in Table 2..."

"Figure 1 illustrates the distribution of..."

Gunakan kalimat langsung, istilah konsisten, dan satuan yang jelas.`,
    ],

    [
      'Kesalahan Umum dalam Menulis Results',

      'Results yang baik harus akurat, lengkap, transparan, dan tidak melebih-lebihkan temuan statistik.',

      `KESALAHAN 1

Hanya melaporkan p-value.

Perbaikan:
Tambahkan ukuran efek dan interval kepercayaan.

KESALAHAN 2

Tidak mencantumkan denominator.

Perbaikan:
Laporkan persentase bersama jumlah observasi yang relevan.

KESALAHAN 3

Mencampurkan hasil dengan penjelasan mekanisme.

Perbaikan:
Tempatkan penjelasan lebih luas dalam Discussion.

KESALAHAN 4

Mengulang seluruh isi tabel dalam teks.

Perbaikan:
Soroti hasil yang menjawab pertanyaan penelitian.

KESALAHAN 5

Menyembunyikan hasil yang tidak signifikan.

Perbaikan:
Laporkan semua outcome utama secara transparan.

KESALAHAN 6

Menggunakan terlalu banyak angka desimal.

Perbaikan:
Gunakan pembulatan konsisten sesuai presisi data.

KESALAHAN 7

Menyamakan odds ratio dengan risk ratio.

Perbaikan:
Gunakan interpretasi sesuai ukuran statistik.

KESALAHAN 8

Angka dalam tabel, grafik, abstrak, dan narasi berbeda.

Perbaikan:
Verifikasi seluruh angka terhadap output analisis final.`,
    ],
  ],

  example: `SIMULASI PENULISAN RESULTS

RESEARCH TITLE

Associations of Caregiving Time with Dietary Habits and Physical Activity among Older Women.


1. PARTICIPANT CHARACTERISTICS

A total of 200 older women were enrolled in the study. The mean age was 68.4 years (SD 5.2), and the median caregiving time was 3.0 hours per day (Q1–Q3: 1.5–5.0).

Physical activity data were available for 180 participants, of whom 90 (50.0%) were classified as physically inactive.


2. DESCRIPTIVE RESULTS

The mean dietary diversity score was 6.5 points (SD 1.4).


3. BIVARIATE ANALYSIS

The mean dietary diversity score was lower in the longer-caregiving group than in the shorter-caregiving group (5.8 vs. 7.2 points). The mean difference was -1.4 points (95% CI: -1.9 to -0.9).


4. MULTIVARIABLE REGRESSION ANALYSIS

After adjustment for age and household income, each additional hour of caregiving per day was associated with a 0.35-point lower dietary diversity score (β = -0.35, 95% CI: -0.60 to -0.10; p = 0.006).

Among participants with available physical activity data, each additional hour of caregiving per day was associated with 12 fewer minutes of physical activity per week (β = -12.0, 95% CI: -20.0 to -4.0; p = 0.003).


5. SENSITIVITY ANALYSIS

In an alternative missing-data analysis, the regression coefficient for dietary diversity was -0.32 (95% CI: -0.58 to -0.06), compared with -0.35 in the primary analysis.


PEMBELAJARAN

Paragraf pertama menjelaskan karakteristik peserta.

Paragraf kedua menyampaikan distribusi outcome.

Paragraf ketiga menyampaikan perbandingan kelompok.

Paragraf keempat melaporkan hasil model yang telah disesuaikan.

Paragraf kelima melaporkan hasil analisis alternatif.

Dalam naskah nyata, jumlah observasi setiap model, definisi kelompok, metode penanganan missing data, dan rujukan tabel perlu dicantumkan sesuai analisis sebenarnya.

Seluruh data dan angka di atas merupakan ilustrasi pembelajaran, bukan hasil penelitian aktual.`,

  quiz: {
    question:
      'Output PROC REG menunjukkan koefisien caregiving time sebesar -0.35, dengan 95% CI -0.60 hingga -0.10 dan p = 0.006. Kalimat Results manakah yang paling informatif dan tepat?',

    options: [
      'Caregiving caused poor nutrition because the p-value was significant.',
      'The result was significant.',
      'Each additional hour of caregiving per day was associated with a 0.35-point lower dietary diversity score (95% CI: -0.60 to -0.10; p = 0.006).',
      'Caregiving should be reduced to improve dietary habits.',
    ],

    answer:
      'Each additional hour of caregiving per day was associated with a 0.35-point lower dietary diversity score (95% CI: -0.60 to -0.10; p = 0.006).',

    explanation:
      'Kalimat tersebut melaporkan arah dan besar estimasi, satuan perbandingan, interval kepercayaan, dan p-value tanpa membuat klaim sebab-akibat yang berlebihan.',
  },

  glossary: [
    [
      'Results',
      'Bagian penelitian yang menyampaikan temuan berdasarkan data dan analisis.',
    ],
    [
      'Participant Flow',
      'Alur peserta mulai dari penilaian kelayakan sampai analisis.',
    ],
    [
      'Denominator',
      'Jumlah observasi yang menjadi dasar suatu perhitungan.',
    ],
    [
      'Numerator',
      'Jumlah kejadian atau observasi yang menjadi pembilang suatu proporsi.',
    ],
    [
      'Descriptive Statistics',
      'Statistik yang merangkum karakteristik dan distribusi data.',
    ],
    [
      'Mean',
      'Rata-rata aritmetika suatu kumpulan data.',
    ],
    [
      'Standard Deviation',
      'Ukuran penyebaran nilai data di sekitar mean.',
    ],
    [
      'Median',
      'Nilai tengah dari data yang telah diurutkan.',
    ],
    [
      'Interquartile Range',
      'Selisih antara kuartil ketiga dan pertama.',
    ],
    [
      'Frequency',
      'Jumlah observasi dalam suatu kategori.',
    ],
    [
      'Mean Difference',
      'Selisih nilai rata-rata antara dua kelompok atau kondisi.',
    ],
    [
      'Regression Coefficient',
      'Parameter model yang menggambarkan hubungan antara prediktor dan outcome sesuai bentuk model.',
    ],
    [
      'Odds Ratio',
      'Rasio odds suatu outcome antara kondisi yang dibandingkan.',
    ],
    [
      'Confidence Interval',
      'Rentang yang mencerminkan ketidakpastian estimasi berdasarkan metode statistik.',
    ],
    [
      'Crude Estimate',
      'Estimasi hubungan tanpa penyesuaian kovariat.',
    ],
    [
      'Adjusted Estimate',
      'Estimasi hubungan berdasarkan model yang memperhitungkan kovariat.',
    ],
    [
      'Sensitivity Analysis',
      'Analisis alternatif untuk mengevaluasi ketahanan hasil terhadap perubahan asumsi atau metode.',
    ],
  ],

  takeaways: [
    'Results menyampaikan apa yang ditemukan secara faktual dan terstruktur.',
    'Laporkan jumlah peserta dan alur analisis secara transparan.',
    'Gunakan statistik deskriptif sesuai tipe dan distribusi data.',
    'Sertakan numerator dan denominator ketika melaporkan persentase.',
    'Laporkan arah, besar, dan ketidakpastian estimasi.',
    'P-value tidak menggantikan ukuran efek.',
    'Bedakan interpretasi koefisien regresi, odds ratio, dan risk ratio.',
    'Gunakan tabel dan grafik yang sesuai dengan jenis informasi.',
    'Laporkan hasil utama yang signifikan maupun tidak signifikan.',
    'Pisahkan fakta hasil dari kemungkinan mekanisme dan implikasi.',
    'Pastikan angka dalam narasi, tabel, grafik, dan output SAS konsisten.',
    "Results menyajikan temuan terukur, beserta unit, konteks, denominator, presisi dan jenis uji; penjelasan mekanisme ditempatkan di Discussion.",
  ],
})
