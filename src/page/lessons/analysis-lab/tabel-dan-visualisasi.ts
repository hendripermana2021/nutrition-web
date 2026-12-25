import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Tabel dan Visualisasi',
  englishTitle: 'Tables and Figures',

  introduction:
    'Tabel dan visualisasi merupakan cara menyajikan data dan hasil analisis statistik agar lebih mudah dipahami. Tabel membantu pembaca mengetahui angka secara tepat, sedangkan grafik membantu melihat pola, distribusi, perbedaan, tren, dan hubungan antarvariabel. Dalam penelitian epidemiologi gizi, tabel dan grafik digunakan untuk menjelaskan karakteristik peserta, kebiasaan makan, aktivitas fisik, serta hasil analisis statistik. Penyajian yang baik harus akurat, sederhana, informatif, dan tidak menyesatkan pembaca.',

  objectives: [
    'Memahami fungsi tabel dan visualisasi dalam penelitian.',
    'Membedakan kegunaan tabel dan grafik.',
    'Memilih jenis grafik berdasarkan tipe data dan tujuan analisis.',
    'Memahami cara membaca bar chart, histogram, boxplot, dan scatterplot.',
    'Memahami penggunaan line chart dan forest plot.',
    'Menyajikan frekuensi, persentase, mean, median, dan ukuran variasi.',
    'Memahami fungsi Table 1 dalam penelitian epidemiologi.',
    'Menyajikan hasil analisis regresi dalam tabel.',
    'Menampilkan interval kepercayaan dan ketidakpastian.',
    'Menghindari visualisasi yang menyesatkan.',
    'Menggunakan SAS untuk menghasilkan tabel dan grafik.',
    'Menyusun tabel dan grafik untuk tesis atau publikasi ilmiah.',
    "Membuat tabel deskriptif dan grafik aktivitas yang memperlihatkan denominator, unit dan ketidakpastian secara jujur.",
  ],

  analogy:
    "Tabel seperti daftar harga di pasar: angka tepat bisa dicari. Grafik seperti peta pasar: pola dan perbedaan lebih cepat terlihat. Keduanya harus mempunyai label jelas supaya orang tidak salah membaca satuan, kelompok, maupun banyaknya data.",

  map: [
    'Tentukan pertanyaan penelitian',
    'Kenali tipe variabel',
    'Tentukan pesan utama',
    'Pilih tabel atau grafik',
    'Hitung statistik yang sesuai',
    'Tambahkan label dan satuan',
    'Tampilkan denominator dan missing',
    'Tampilkan ketidakpastian',
    'Periksa potensi distorsi',
    'Interpretasikan hasil',
  ],

  formula: `/* =====================================
   1. TABEL STATISTIK DESKRIPTIF
   ===================================== */

proc means data=work.data
  n nmiss mean std median
  q1 q3 min max maxdec=2;

  var usia
      bmi
      caregiving_hours
      physical_activity
      dietary_score;

run;


/* =====================================
   2. TABEL FREKUENSI
   ===================================== */

proc freq data=work.data;

  tables caregiving_group
         dietary_group
         education
         smoking_status
         / missing;

run;


/* =====================================
   3. TABEL KARAKTERISTIK
      BERDASARKAN KELOMPOK
   ===================================== */

proc means data=work.data
  n mean std median q1 q3;

  class caregiving_group;

  var usia
      bmi
      physical_activity
      dietary_score;

run;


/* =====================================
   4. TABEL SILANG
   ===================================== */

proc freq data=work.data;

  tables caregiving_group*dietary_group
    / chisq;

run;


/* =====================================
   5. BAR CHART
   ===================================== */

proc sgplot data=work.data;

  vbar caregiving_group /
    stat=freq
    datalabel;

  xaxis label='Caregiving Group';
  yaxis label='Number of Participants'
        min=0;

  title 'Distribution of Caregiving Groups';

run;

title;


/* =====================================
   6. HISTOGRAM
   ===================================== */

proc sgplot data=work.data;

  histogram usia /
    scale=percent;

  density usia /
    type=normal;

  xaxis label='Age (years)';
  yaxis label='Percentage (%)';

  title 'Distribution of Participant Age';

run;

title;


/* =====================================
   7. BOXPLOT
   ===================================== */

proc sgplot data=work.data;

  vbox physical_activity /
    category=caregiving_group;

  xaxis label='Caregiving Group';

  yaxis label=
    'Physical Activity (minutes/week)';

  title 'Physical Activity by Caregiving Group';

run;

title;


/* =====================================
   8. SCATTERPLOT
   ===================================== */

proc sgplot data=work.data;

  scatter x=caregiving_hours
          y=physical_activity /
    transparency=0.2;

  reg x=caregiving_hours
      y=physical_activity /
    nomarkers
    clm;

  xaxis label='Caregiving (hours/day)';

  yaxis label=
    'Physical Activity (minutes/week)';

  title 'Caregiving and Physical Activity';

run;

title;


/* =====================================
   9. PERBANDINGAN RATA-RATA
      DAN CONFIDENCE INTERVAL
   ===================================== */

proc sgplot data=work.data;

  vbar caregiving_group /
    response=physical_activity
    stat=mean
    limitstat=clm
    alpha=0.05;

  xaxis label='Caregiving Group';

  yaxis label=
    'Mean Physical Activity (minutes/week)'
    min=0;

  title 'Mean Physical Activity with 95% CI';

run;

title;


/* =====================================
   10. LINE CHART

   Dataset contoh:
   work.monthly_summary

   Variabel:
   month, mean_activity
   ===================================== */

proc sort data=work.monthly_summary
          out=work.monthly_sorted;

  by month;

run;

proc sgplot data=work.monthly_sorted;

  series x=month
         y=mean_activity /
    markers;

  xaxis label='Month';

  yaxis label=
    'Mean Physical Activity (minutes/week)';

  title 'Monthly Physical Activity Trend';

run;

title;


/* =====================================
   11. FOREST PLOT

   Data simulasi hasil regresi.
   Beta negatif menunjukkan aktivitas
   fisik yang lebih rendah.
   ===================================== */

data work.forest_data;

  length model $30;

  input model $
        estimate
        lower_ci
        upper_ci;

  datalines;
Crude -30 -42 -18
Model_1 -25 -37 -13
Model_2 -22 -34 -10
Model_3 -18 -30 -6
;

run;

proc sgplot data=work.forest_data;

  scatter y=model
          x=estimate /
    xerrorlower=lower_ci
    xerrorupper=upper_ci
    markerattrs=(
      symbol=circlefilled
      size=9
    );

  refline 0 /
    axis=x
    lineattrs=(pattern=shortdash);

  xaxis label=
    'Beta Coefficient (minutes/week)';

  yaxis reverse
    discreteorder=data;

  title 'Association between Caregiving and Physical Activity';

run;

title;


/* =====================================
   12. MENYIMPAN HASIL REGRESI
       SEBAGAI DATASET
   ===================================== */

ods output ParameterEstimates=
  work.regression_results;

proc reg data=work.data;

  model physical_activity =
    caregiving_hours
    usia
    bmi
    / clb;

run;

quit;

ods output close;

proc print data=work.regression_results;
run;`,

  sections: [
    [
      "Jembatan ke tesis S2: tabel dan grafik sebagai bukti",
      "WHO Basic Epidemiology bab 4 menekankan tabel dan grafik yang dapat dimengerti tanpa penjelasan panjang: judul informatif, satuan, kelompok dan sumber. FAO Dietary Assessment §3.6–3.9 membantu menjelaskan metode, kesalahan pengukuran dan quality control pada laporan diet.",
      "Untuk Studi 1, tampilkan tiga kategori durasi (0, positif <7, ≥7 jam/minggu). Tabel 2 tesis melaporkan adjusted mean aktivitas total 35,4 / 34,9 / 37,1 MET·jam/hari dan p tren <0,01. Jika hanya memakai angka yang tersedia, tampilkan mean tanpa error bar rekaan; jelaskan CI tidak tersedia di tabel tersebut.",
      "Untuk data individu, boxplot atau dot plot memperlihatkan variasi dan ukuran kelompok; scatterplot sesuai durasi kontinu dan aktivitas. Untuk estimasi model, tampilkan titik dan CI bila tersedia, bukan menyamakan SD dengan CI. P-value tren tidak boleh ditempel sebagai hasil perbandingan dua kelompok.",
      "Table 1 dan hasil model sebaiknya terpisah: n, missing, mean/SD atau median dan IQR untuk deskriptif; adjusted effect dan interval untuk model. Pada grafik persentase, gunakan denominator valid dan skala wajar."
    ],
    [
      "Lab terpadu 9 — tabel dan visual yang dapat dibaca",
      "Bagian 9 analysis_lab_workflow.sas membuat PROC SUMMARY serta boxplot aktivitas menurut care_group dan scatterplot durasi–aktivitas. Sumber adalah simulasi 19 individu yang bersih; grafik model memakai kasus yang lengkap.",
      "Tabel ringkasan: grup 0 _FREQ_=6, N aktivitas=6, mean 35,33, SD 1,63; grup 1 _FREQ_=5, N=5, mean 34,80, SD 1,92; grup 2 _FREQ_=6, N=5, mean 37,60, SD 2,07. Dua orang tanpa kategori dikeluarkan dari rekap. Kategori 2 mempunyai satu aktivitas missing.",
      "Judul grafik: Aktivitas fisik menurut kategori durasi caregiving (data simulasi). Sumbu durasi jam/minggu atau kategori 0/positif <7/≥7; sumbu aktivitas MET·jam/hari; cantumkan N valid 6/5/5. Jangan membuat garis tren kausal dari tiga mean.",
      "Latihan: bandingkan tabel kasar simulasi dengan angka adjusted tesis. Apakah keduanya boleh diberi label sama? Tidak: simulasi berbeda peserta dan model; jelaskan crude versus age-adjusted."
    ],
    [
      '1. Apa itu Tabel dan Visualisasi?',

      'Tabel adalah penyajian informasi menggunakan baris dan kolom.',

      'Visualisasi data adalah penyajian informasi menggunakan grafik, diagram, atau bentuk visual lainnya.',

      'Tabel membantu pembaca menemukan nilai tertentu secara tepat.',

      'Grafik membantu pembaca memahami pola dan hubungan dengan lebih cepat.',

      'Dalam penelitian ilmiah, keduanya digunakan untuk menyampaikan informasi secara jelas dan efisien.',
    ],

    [
      '2. Mengapa Tabel dan Grafik Penting?',

      'Dataset penelitian dapat memiliki ratusan atau ribuan observasi.',

      'Membaca seluruh data mentah akan membutuhkan banyak waktu dan menyulitkan pembaca menemukan informasi penting.',

      'Tabel dan grafik membantu meringkas data menjadi informasi yang lebih mudah dipahami.',

      'Visualisasi juga membantu menemukan pola, pencilan, kesalahan data, dan hubungan antarvariabel.',

      'Namun, grafik yang terlihat menarik belum tentu menyajikan informasi secara benar.',
    ],

    [
      '3. Tabel vs Grafik',

      'Gunakan tabel ketika pembaca membutuhkan angka yang tepat.',

      'Gunakan grafik ketika pembaca perlu melihat pola, distribusi, tren, atau perbandingan.',

      'Contohnya, tabel dapat menunjukkan bahwa rata-rata usia peserta adalah 68.5 tahun.',

      'Histogram dapat menunjukkan apakah sebagian besar peserta berusia antara 65 dan 75 tahun.',

      'Tabel dan grafik dapat saling melengkapi, tetapi tidak perlu mengulang seluruh informasi yang sama.',
    ],

    [
      '4. Memilih Visualisasi Berdasarkan Tipe Data',

      'Variabel kategorik seperti status caregiver, pendidikan, dan status merokok dapat ditampilkan menggunakan bar chart.',

      'Variabel numerik seperti usia, BMI, dan asupan energi dapat ditampilkan menggunakan histogram atau boxplot.',

      'Hubungan antara dua variabel numerik dapat ditampilkan menggunakan scatterplot.',

      'Perubahan nilai berdasarkan waktu dapat ditampilkan menggunakan line chart.',

      'Estimasi hasil regresi beserta confidence interval dapat ditampilkan menggunakan forest plot.',

      'Pemilihan grafik harus mengikuti tipe data dan pertanyaan penelitian.',
    ],

    [
      '5. Komponen Tabel yang Baik',

      'Table Number adalah nomor tabel yang digunakan untuk merujuk tabel dalam laporan.',

      'Title adalah judul yang menjelaskan isi tabel.',

      'Column Header adalah nama atau definisi setiap kolom.',

      'Row Label adalah nama variabel atau kategori pada setiap baris.',

      'Table Body adalah bagian yang berisi hasil statistik.',

      'Footnote adalah catatan yang menjelaskan singkatan, denominator, missing data, metode statistik, atau informasi tambahan.',

      'Tabel sebaiknya dapat dipahami tanpa pembaca harus mencari terlalu banyak informasi dari bagian lain laporan.',
    ],

    [
      '6. Komponen Grafik yang Baik',

      'Figure Title atau Caption menjelaskan informasi utama yang disajikan.',

      'X-axis adalah sumbu horizontal.',

      'Y-axis adalah sumbu vertikal.',

      'Axis Label menjelaskan variabel yang ditampilkan pada setiap sumbu.',

      'Unit menunjukkan satuan pengukuran seperti tahun, kilogram, atau menit per minggu.',

      'Legend menjelaskan arti warna, simbol, atau jenis garis.',

      'Scale menunjukkan bagaimana nilai dipetakan pada sumbu.',

      'Setiap komponen harus membantu pembaca memahami grafik tanpa menebak.',
    ],

    [
      '7. Frequency Table atau Tabel Frekuensi',

      'Tabel frekuensi menunjukkan jumlah observasi pada setiap kategori.',

      'Misalnya, dari 200 peserta, terdapat 80 caregiver dan 120 non-caregiver.',

      'Frekuensi caregiver adalah 80 dan frekuensi non-caregiver adalah 120.',

      'Tabel frekuensi dapat dilengkapi dengan persentase agar perbandingan lebih mudah.',

      'Dalam SAS, PROC FREQ digunakan untuk membuat tabel frekuensi.',
    ],

    [
      '8. Persentase dan Denominator',

      'Persentase menunjukkan bagian dari suatu jumlah keseluruhan.',

      'Rumus persentase adalah jumlah pada kategori dibagi denominator, kemudian dikalikan 100.',

      'Jika 80 dari 200 peserta merupakan caregiver, persentasenya adalah 40%.',

      'Denominator adalah jumlah yang digunakan sebagai dasar perhitungan.',

      'Jika hanya 180 peserta memberikan informasi mengenai pola makan dan 108 memiliki pola makan sehat, persentase berdasarkan data yang tersedia adalah 108 dibagi 180, yaitu 60%.',

      'Apabila denominator seluruh peserta digunakan, hasilnya menjadi 54%.',

      'Kedua angka tersebut memiliki interpretasi berbeda sehingga denominator harus dijelaskan.',
    ],

    [
      '9. Menampilkan Missing Data dalam Tabel',

      'Jumlah peserta yang memiliki data tersedia dapat berbeda untuk setiap variabel.',

      'Misalnya, usia tersedia untuk 200 peserta, BMI untuk 195 peserta, dan aktivitas fisik untuk 180 peserta.',

      'Tabel harus menjelaskan jumlah data yang tersedia atau jumlah missing apabila relevan.',

      'Jangan menyajikan persentase seolah-olah seluruh peserta memiliki informasi lengkap.',

      'Dalam SAS, PROC MEANS dengan N dan NMISS membantu mengetahui jumlah data tersedia dan data hilang.',

      'PROC FREQ dengan opsi MISSING dapat menampilkan missing sebagai kategori dalam tabel frekuensi.',
    ],

    [
      '10. Menampilkan Mean dan Standard Deviation',

      'Mean menunjukkan rata-rata nilai dalam suatu kelompok.',

      'Standard Deviation atau SD menunjukkan seberapa tersebar nilai di sekitar mean.',

      'Contohnya, usia peserta dapat dilaporkan sebagai 68.5 (5.2) tahun, dengan angka dalam kurung menunjukkan SD.',

      'Format mean dan SD sering digunakan untuk variabel numerik dengan distribusi yang relatif simetris.',

      'Mean dan SD harus memiliki satuan yang sesuai dengan variabel.',

      'SD tidak sama dengan Standard Error atau Confidence Interval.',
    ],

    [
      '11. Menampilkan Median dan IQR',

      'Median adalah nilai tengah setelah data diurutkan.',

      'Interquartile Range atau IQR adalah selisih antara kuartil ketiga dan kuartil pertama.',

      'Median dan kuartil sering digunakan untuk data dengan distribusi miring atau memiliki nilai ekstrem.',

      'Contohnya, durasi caregiving dapat dilaporkan sebagai median 3 jam per hari dengan Q1 sebesar 1 jam dan Q3 sebesar 6 jam.',

      'Format yang dapat digunakan adalah Median (Q1–Q3), yaitu 3 (1–6).',

      'Dalam contoh tersebut, nilai IQR sebenarnya adalah 6 dikurangi 1, yaitu 5 jam.',

      'Jelaskan format yang digunakan agar pembaca tidak salah mengartikan rentang kuartil sebagai nilai IQR.',
    ],

    [
      '12. Table 1 dalam Penelitian Epidemiologi',

      'Table 1 adalah tabel yang biasanya digunakan untuk menggambarkan karakteristik peserta penelitian.',

      'Table 1 dapat berisi usia, jenis kelamin, BMI, pendidikan, status kesehatan, kebiasaan makan, dan aktivitas fisik.',

      'Variabel numerik dapat ditampilkan menggunakan mean dan SD atau median dan kuartil.',

      'Variabel kategorik biasanya ditampilkan menggunakan jumlah dan persentase atau n (%).',

      'Table 1 dapat menyajikan seluruh peserta atau membandingkan karakteristik berdasarkan kelompok paparan.',

      'Dalam penelitian caregiving, Table 1 dapat membandingkan caregiver dan non-caregiver.',

      'Tujuan utama Table 1 adalah membantu pembaca memahami karakteristik sampel penelitian.',

      'Nilai-p pada Table 1 tidak boleh menjadi satu-satunya dasar pemilihan variabel perancu.',
    ],

    [
      '13. Cross-tabulation atau Tabel Silang',

      'Tabel silang digunakan untuk menyajikan hubungan antara dua variabel kategorik.',

      'Contohnya, status caregiver dan kategori pola makan sehat.',

      'Baris dapat menunjukkan caregiver dan non-caregiver.',

      'Kolom dapat menunjukkan healthy diet dan unhealthy diet.',

      'Cell Frequency menunjukkan jumlah peserta pada kombinasi kategori tertentu.',

      'Row Percentage menunjukkan persentase berdasarkan total baris.',

      'Column Percentage menunjukkan persentase berdasarkan total kolom.',

      'Pemilihan persentase harus mengikuti pertanyaan penelitian.',

      'Dalam SAS, tabel silang dapat dibuat menggunakan PROC FREQ dengan pernyataan TABLES variabel1*variabel2.',
    ],

    [
      '14. Bar Chart atau Diagram Batang',

      'Bar Chart digunakan untuk membandingkan jumlah, persentase, atau statistik antar kategori.',

      'Setiap batang mewakili satu kategori.',

      'Panjang atau tinggi batang menunjukkan besarnya nilai yang ditampilkan.',

      'Contohnya, diagram batang dapat menunjukkan jumlah caregiver dan non-caregiver.',

      'Batang biasanya dipisahkan oleh jarak karena setiap batang mewakili kategori berbeda.',

      'Sumbu nilai pada diagram batang umumnya dimulai dari nol agar perbandingan panjang batang tidak menyesatkan.',

      'Dalam SAS, VBAR digunakan untuk membuat diagram batang vertikal dan HBAR untuk diagram batang horizontal.',
    ],

    [
      '15. Grouped dan Stacked Bar Chart',

      'Grouped Bar Chart menampilkan beberapa batang berdampingan dalam setiap kategori.',

      'Contohnya, membandingkan persentase healthy diet dan unhealthy diet antara caregiver dan non-caregiver.',

      'Stacked Bar Chart menampilkan beberapa kategori sebagai bagian dari satu batang.',

      'Diagram batang bertumpuk dapat menunjukkan komposisi suatu kelompok.',

      '100% Stacked Bar Chart menunjukkan proporsi setiap kategori dengan total setiap batang sebesar 100%.',

      'Grouped Bar Chart biasanya lebih mudah digunakan untuk membandingkan nilai kategori secara langsung.',

      'Stacked Bar Chart lebih sesuai untuk menunjukkan komposisi keseluruhan.',
    ],

    [
      '16. Histogram',

      'Histogram digunakan untuk melihat distribusi variabel numerik.',

      'Contohnya, distribusi usia, BMI, asupan energi, dan durasi aktivitas fisik.',

      'Nilai numerik dibagi menjadi beberapa interval yang disebut bin.',

      'Tinggi batang menunjukkan frekuensi, persentase, atau kepadatan sesuai skala yang digunakan.',

      'Berbeda dari bar chart, batang histogram mewakili interval numerik yang berurutan.',

      'Histogram dapat menunjukkan distribusi simetris, distribusi miring, beberapa puncak, atau nilai ekstrem.',

      'Lebar interval dapat memengaruhi bentuk histogram.',

      'Dalam SAS, histogram dapat dibuat menggunakan PROC SGPLOT dengan pernyataan HISTOGRAM.',
    ],

    [
      '17. Boxplot',

      'Boxplot digunakan untuk melihat pusat, penyebaran, dan kandidat pencilan dalam data numerik.',

      'Garis di dalam kotak menunjukkan median.',

      'Bagian bawah kotak menunjukkan kuartil pertama atau Q1.',

      'Bagian atas kotak menunjukkan kuartil ketiga atau Q3.',

      'Panjang kotak menunjukkan IQR.',

      'Whisker menunjukkan rentang nilai sesuai aturan boxplot yang digunakan.',

      'Titik di luar whisker dapat menunjukkan kandidat pencilan.',

      'Pada boxplot Tukey, whisker biasanya mencapai observasi terjauh yang masih berada dalam batas 1.5 kali IQR.',

      'Boxplot sangat berguna untuk membandingkan distribusi aktivitas fisik antar kelompok caregiving.',

      'Pencilan yang terlihat pada boxplot tidak otomatis merupakan kesalahan data.',
    ],

    [
      '18. Scatterplot',

      'Scatterplot digunakan untuk melihat hubungan antara dua variabel numerik.',

      'Setiap titik biasanya mewakili satu observasi atau peserta.',

      'Sumbu X dapat menunjukkan durasi caregiving.',

      'Sumbu Y dapat menunjukkan aktivitas fisik.',

      'Jika titik cenderung bergerak dari kiri bawah ke kanan atas, hubungan yang terlihat bersifat positif.',

      'Jika titik cenderung bergerak dari kiri atas ke kanan bawah, hubungan yang terlihat bersifat negatif.',

      'Scatterplot juga dapat menunjukkan hubungan non-linear, kelompok data, dan pencilan.',

      'Pola hubungan pada scatterplot tidak membuktikan hubungan sebab-akibat.',
    ],

    [
      '19. Regression Line',

      'Regression Line adalah garis yang menggambarkan hubungan yang diperkirakan oleh model regresi.',

      'Dalam regresi linear sederhana, garis menunjukkan rata-rata outcome yang diprediksi pada setiap nilai prediktor.',

      'Garis yang menurun menunjukkan koefisien regresi negatif.',

      'Garis yang meningkat menunjukkan koefisien regresi positif.',

      'Confidence Band dapat ditambahkan untuk menunjukkan ketidakpastian estimasi rata-rata outcome.',

      'Confidence Band berbeda dari Prediction Interval untuk nilai individual.',

      'Garis regresi tidak berarti seluruh observasi harus berada tepat pada garis tersebut.',

      'Garis regresi sederhana juga belum memperhitungkan variabel perancu.',
    ],

    [
      '20. Line Chart atau Grafik Garis',

      'Line Chart digunakan untuk menampilkan perubahan nilai berdasarkan urutan yang bermakna, terutama waktu.',

      'Contohnya, perubahan rata-rata aktivitas fisik setiap bulan selama enam bulan.',

      'Titik menunjukkan nilai pada waktu tertentu.',

      'Garis menghubungkan titik agar arah perubahan lebih mudah terlihat.',

      'Line Chart dapat menunjukkan tren meningkat, menurun, stabil, atau berfluktuasi.',

      'Jangan menghubungkan kategori yang tidak memiliki urutan alami menggunakan garis.',

      'Jika peserta yang diukur berbeda setiap bulan, perubahan rata-rata kelompok tidak otomatis menunjukkan perubahan individual.',
    ],

    [
      '21. Pie Chart',

      'Pie Chart menunjukkan bagaimana suatu keseluruhan dibagi menjadi beberapa bagian.',

      'Setiap bagian mewakili proporsi suatu kategori.',

      'Total seluruh bagian harus mewakili 100% dari denominator yang sama.',

      'Contohnya, proporsi caregiver dan non-caregiver dalam sampel penelitian.',

      'Pie Chart dapat digunakan ketika jumlah kategori sedikit dan perbedaannya cukup jelas.',

      'Jika terdapat banyak kategori atau proporsi yang hampir sama, bar chart biasanya lebih mudah dibaca.',

      'Jangan menggunakan Pie Chart untuk kategori yang saling tumpang tindih dan tidak membentuk satu keseluruhan.',
    ],

    [
      '22. Error Bar',

      'Error Bar adalah garis yang ditambahkan pada grafik untuk menunjukkan variasi atau ketidakpastian.',

      'Error Bar dapat menunjukkan Standard Deviation, Standard Error, atau Confidence Interval.',

      'Standard Deviation menunjukkan penyebaran nilai individual.',

      'Standard Error menunjukkan ketidakpastian suatu estimasi seperti mean.',

      'Confidence Interval menunjukkan rentang nilai yang kompatibel dengan data dan model berdasarkan prosedur statistik tertentu.',

      'Ketiga ukuran tersebut memiliki arti berbeda dan tidak boleh digunakan secara bergantian tanpa penjelasan.',

      'Caption grafik harus menjelaskan jenis Error Bar yang digunakan.',

      'Tumpang tindih confidence interval dua kelompok tidak dapat langsung digunakan sebagai pengganti uji perbedaan antar kelompok.',
    ],

    [
      '23. Confidence Interval dalam Visualisasi',

      'Confidence Interval membantu pembaca memahami ketepatan suatu estimasi.',

      'Contohnya, rata-rata aktivitas fisik diperkirakan sebesar 120 menit per minggu dengan 95% CI sebesar 105 sampai 135 menit.',

      'Titik atau batang dapat menunjukkan estimasi sebesar 120.',

      'Garis interval menunjukkan batas bawah 105 dan batas atas 135.',

      'Interval yang lebih lebar biasanya menunjukkan estimasi yang kurang presisi.',

      'Interval yang sempit menunjukkan estimasi lebih presisi berdasarkan model dan data yang digunakan.',

      'Confidence Interval tidak menunjukkan bahwa seluruh bias penelitian telah dihilangkan.',
    ],

    [
      '24. Forest Plot',

      'Forest Plot digunakan untuk menampilkan beberapa estimasi efek beserta confidence interval.',

      'Setiap titik menunjukkan estimasi seperti Beta Coefficient, Odds Ratio, Risk Ratio, atau Prevalence Ratio.',

      'Garis horizontal menunjukkan confidence interval.',

      'Garis referensi menunjukkan nilai tanpa asosiasi atau tanpa perbedaan.',

      'Untuk koefisien regresi dan selisih mean, garis referensi berada pada nol.',

      'Untuk ukuran rasio seperti OR, RR, dan PR, garis referensi berada pada satu.',

      'Ukuran rasio sering ditampilkan menggunakan skala logaritmik agar perbandingan rasio lebih proporsional.',

      'Forest Plot dapat digunakan untuk membandingkan hasil beberapa model regresi, analisis subkelompok, atau beberapa penelitian.',
    ],

    [
      '25. Heatmap',

      'Heatmap menggunakan warna untuk menunjukkan besar kecilnya suatu nilai.',

      'Contohnya, heatmap dapat menunjukkan korelasi antara usia, BMI, caregiving hours, dietary score, dan physical activity.',

      'Setiap kotak mewakili hubungan atau nilai tertentu.',

      'Warna yang berbeda menunjukkan arah atau kekuatan nilai berdasarkan legenda.',

      'Heatmap korelasi dapat membantu melihat banyak hubungan antarvariabel secara bersamaan.',

      'Korelasi tinggi antara dua prediktor dapat menjadi sinyal untuk memeriksa multikolinearitas.',

      'Heatmap korelasi tidak membuktikan hubungan sebab-akibat dan tidak dapat mendeteksi seluruh bentuk multikolinearitas.',
    ],

    [
      '26. Menyajikan Hasil Regresi dalam Tabel',

      'Tabel regresi menyajikan estimasi hubungan antara variabel prediktor dan outcome.',

      'Kolom yang umum digunakan adalah nama variabel, koefisien atau ukuran efek, confidence interval, dan p-value.',

      'Untuk variabel kategorik, kelompok referensi harus ditampilkan atau dijelaskan.',

      'Untuk variabel numerik, satuan perubahan prediktor harus disebutkan.',

      'Contohnya, Beta sebesar -18 untuk caregiving hours menunjukkan bahwa setiap tambahan satu jam caregiving per hari berasosiasi dengan aktivitas fisik 18 menit per minggu lebih rendah, berdasarkan model linear tersebut.',

      'Jika model telah disesuaikan terhadap kovariat, variabel penyesuaian harus dijelaskan.',

      'Jumlah peserta yang digunakan dalam setiap model juga perlu dilaporkan.',
    ],

    [
      '27. Crude dan Adjusted Results',

      'Crude Result adalah hasil analisis yang belum disesuaikan terhadap kovariat.',

      'Adjusted Result adalah hasil analisis setelah memasukkan kovariat tertentu ke dalam model.',

      'Tabel dapat menampilkan beberapa model secara berdampingan.',

      'Contohnya, Model 1 belum disesuaikan, Model 2 disesuaikan terhadap usia, dan Model 3 disesuaikan terhadap usia, BMI, serta variabel lain yang telah ditentukan.',

      'Perubahan estimasi antar model dapat membantu memahami pengaruh penyesuaian.',

      'Namun, perubahan estimasi tidak otomatis membuktikan adanya confounding.',

      'Perbandingan model juga perlu mempertimbangkan perbedaan sampel akibat missing data.',
    ],

    [
      '28. Menentukan Jumlah Digit Desimal',

      'Jumlah digit desimal harus mengikuti ketelitian pengukuran dan kebutuhan interpretasi.',

      'Usia rata-rata dapat ditampilkan sebagai 68.5 tahun, bukan 68.537829 tahun.',

      'Persentase dapat ditampilkan menggunakan satu digit desimal jika diperlukan.',

      'Koefisien regresi dapat menggunakan dua digit desimal atau ketelitian lain yang sesuai dengan skala variabel.',

      'Gunakan format yang konsisten untuk nilai yang memiliki jenis dan satuan sama.',

      'P-value yang sangat kecil dapat dilaporkan sebagai p < 0.001 sesuai pedoman publikasi.',

      'Jangan menampilkan p-value sebagai 0.000 karena nilai yang sangat kecil tidak berarti probabilitasnya tepat nol.',

      'Pembulatan dilakukan untuk penyajian, bukan dengan mengurangi ketelitian data sebelum analisis.',
    ],

    [
      '29. Manipulasi Skala Sumbu',

      'Skala sumbu dapat memengaruhi kesan pembaca terhadap suatu perbedaan.',

      'Misalnya, dua kelompok memiliki rata-rata aktivitas fisik 100 dan 110 menit per minggu.',

      'Jika diagram batang dimulai dari nol, perbedaan terlihat sesuai proporsi nilainya.',

      'Jika sumbu dimulai dari 95, batang kedua dapat terlihat beberapa kali lebih panjang daripada batang pertama.',

      'Hal tersebut dapat memberikan kesan perbedaan yang jauh lebih besar daripada kenyataannya.',

      'Diagram batang umumnya harus menggunakan titik nol sebagai dasar panjang batang.',

      'Scatterplot dan line chart dapat menggunakan rentang sumbu yang lebih sempit jika diperlukan untuk melihat pola, selama skala ditampilkan secara jelas dan tidak menyesatkan.',
    ],

    [
      '30. Linear Scale dan Logarithmic Scale',

      'Linear Scale menggunakan jarak yang sama untuk selisih nilai yang sama.',

      'Contohnya, jarak antara 10 dan 20 sama dengan jarak antara 20 dan 30.',

      'Logarithmic Scale menggunakan jarak yang sama untuk perubahan rasio yang sama.',

      'Contohnya, jarak antara 1 dan 10 sama dengan jarak antara 10 dan 100 pada skala logaritmik basis 10.',

      'Skala logaritmik dapat membantu menampilkan data dengan rentang nilai yang sangat luas.',

      'Forest Plot untuk ukuran rasio sering menggunakan skala logaritmik.',

      'Skala logaritmik biasa tidak dapat menampilkan nilai nol atau negatif.',

      'Jenis skala harus dijelaskan agar pembaca dapat menafsirkan grafik dengan benar.',
    ],

    [
      '31. Penggunaan Warna yang Tepat',

      'Warna digunakan untuk membedakan kelompok, menunjukkan nilai, atau menekankan informasi penting.',

      'Gunakan warna secara konsisten untuk kategori yang sama pada beberapa grafik.',

      'Contohnya, jika caregiver menggunakan warna biru pada satu grafik, pertahankan warna tersebut pada grafik lainnya.',

      'Hindari terlalu banyak warna yang tidak memiliki fungsi informasi.',

      'Jangan hanya mengandalkan warna merah dan hijau untuk membedakan kategori karena sebagian pembaca memiliki gangguan penglihatan warna.',

      'Tambahkan label, simbol, pola, atau jenis garis jika diperlukan.',

      'Pastikan grafik tetap dapat dipahami ketika dicetak dalam warna hitam putih.',
    ],

    [
      '32. Hindari Grafik Tiga Dimensi yang Tidak Diperlukan',

      'Grafik tiga dimensi dapat terlihat menarik, tetapi perspektif dapat mengubah kesan ukuran.',

      'Batang atau bagian grafik yang berada lebih dekat dengan pembaca dapat terlihat lebih besar.',

      'Akibatnya, pembaca dapat salah membandingkan nilai.',

      'Untuk sebagian besar penyajian statistik, grafik dua dimensi lebih sederhana dan akurat.',

      'Gunakan elemen visual tambahan hanya jika benar-benar membantu menyampaikan informasi.',
    ],

    [
      '33. Visualisasi dan Ukuran Sampel',

      'Jumlah peserta merupakan informasi penting dalam membaca tabel dan grafik.',

      'Persentase 80% dari 10 peserta tidak memiliki tingkat ketidakpastian yang sama dengan persentase 80% dari 1000 peserta.',

      'Kelompok dengan jumlah peserta kecil dapat menghasilkan estimasi yang kurang presisi.',

      'Jumlah peserta dapat ditampilkan pada label kelompok, tabel, caption, atau catatan kaki.',

      'Jika jumlah peserta berbeda antarvariabel karena missing data, denominator yang sesuai harus dijelaskan.',

      'Untuk data berulang, bedakan jumlah peserta unik dari jumlah observasi.',
    ],

    [
      '34. Caption dan Footnote',

      'Caption adalah keterangan yang menjelaskan isi suatu gambar atau grafik.',

      'Footnote adalah catatan tambahan yang biasanya diletakkan di bawah tabel.',

      'Caption dan Footnote dapat menjelaskan populasi, satuan, denominator, metode statistik, dan arti simbol.',

      'Contohnya, Error Bars represent 95% confidence intervals.',

      'Contoh lainnya, Values are presented as mean (SD), median (Q1–Q3), or n (%).',

      'Singkatan seperti BMI, OR, CI, dan SD harus dijelaskan apabila belum didefinisikan.',

      'Caption yang baik membantu pembaca memahami informasi tanpa harus membaca seluruh bagian metode penelitian.',
    ],

    [
      '35. Visualisasi dalam Nutritional Epidemiology',

      'Histogram dapat digunakan untuk melihat distribusi asupan energi atau zat gizi.',

      'Boxplot dapat digunakan untuk membandingkan dietary score antar kelompok caregiver.',

      'Bar Chart dapat menunjukkan persentase peserta yang memenuhi kategori pola makan tertentu.',

      'Scatterplot dapat menunjukkan hubungan antara caregiving hours dan physical activity.',

      'Line Chart dapat digunakan untuk melihat perubahan konsumsi makanan atau aktivitas fisik selama follow-up.',

      'Forest Plot dapat digunakan untuk menampilkan hubungan caregiving dengan dietary habits dan physical activity berdasarkan model regresi.',

      'Setiap visualisasi harus mengikuti definisi variabel, satuan, dan metode analisis penelitian.',
    ],

    [
      '36. Kesalahan Umum dalam Tabel dan Grafik',

      'Menggunakan jenis grafik yang tidak sesuai dengan tipe data.',

      'Tidak mencantumkan judul, label sumbu, atau satuan.',

      'Tidak menjelaskan denominator dan missing data.',

      'Menggunakan terlalu banyak warna dan elemen dekoratif.',

      'Memotong sumbu diagram batang sehingga perbedaan terlihat berlebihan.',

      'Tidak menjelaskan arti Error Bar.',

      'Menampilkan terlalu banyak angka desimal.',

      'Menggunakan grafik yang sama untuk mengulang seluruh informasi dalam tabel.',

      'Menghilangkan kategori atau hasil tertentu karena tidak mendukung hipotesis.',

      'Menyimpulkan hubungan sebab-akibat hanya berdasarkan pola grafik.',
    ],

    [
      '37. Prinsip Penyajian Hasil Penelitian',

      'Tabel dan grafik harus menjawab pertanyaan penelitian yang jelas.',

      'Informasi yang ditampilkan harus sesuai dengan data dan hasil analisis sebenarnya.',

      'Penyajian harus mempertahankan arah, besar, satuan, dan ketidakpastian estimasi.',

      'Hasil yang tidak signifikan secara statistik tetap dapat memiliki informasi penting.',

      'Jangan memilih skala, kategori, atau hasil hanya untuk memperkuat kesimpulan yang diinginkan.',

      'Sebelum publikasi, periksa apakah angka dalam tabel, grafik, dan narasi hasil saling konsisten.',

      'Tujuan visualisasi ilmiah adalah membantu pembaca memahami bukti, bukan memengaruhi pembaca melalui distorsi visual.',
    ],
  ],

  example: `
    STUDI KASUS

    Caregiving Time, Dietary Habits,
    and Physical Activity among Older Women


    1. TUJUAN PENELITIAN

    Mengetahui hubungan antara durasi
    caregiving dengan kebiasaan makan
    dan aktivitas fisik pada wanita
    lanjut usia.


    2. JUMLAH PESERTA

    Total:
    200 peserta.

    Non-caregiver:
    80 peserta.

    Caregiver:
    120 peserta.


    3. TABLE 1

    Karakteristik seluruh peserta:

    Age:
    Mean = 68.5 tahun.
    SD = 5.2 tahun.
    N = 200.

    BMI:
    Mean = 23.8 kg/m2.
    SD = 3.6 kg/m2.
    N = 195.

    Physical Activity:
    Median = 120 menit/minggu.
    Q1 = 60.
    Q3 = 180.
    N = 180.

    Healthy Diet:
    114 dari 190 peserta.
    Percentage = 60%.

    Missing Dietary Data:
    10 peserta.

    Missing Physical Activity:
    20 peserta.


    4. TABEL FREKUENSI CAREGIVING

    Non-caregiver:

    80 / 200 x 100 = 40%.

    Caregiver:

    120 / 200 x 100 = 60%.

    Visualisasi yang sesuai:
    Bar Chart.


    5. DISTRIBUSI USIA

    Sebagian besar peserta berusia
    antara 65 sampai 75 tahun.

    Visualisasi yang sesuai:
    Histogram.

    Tujuan:
    Melihat bentuk distribusi usia,
    penyebaran, dan nilai ekstrem.


    6. PERBANDINGAN AKTIVITAS FISIK

    Non-caregiver:

    N tersedia = 75.
    Median = 150 menit/minggu.
    Q1 = 100.
    Q3 = 220.

    Caregiver:

    N tersedia = 105.
    Median = 90 menit/minggu.
    Q1 = 45.
    Q3 = 150.

    Visualisasi yang sesuai:
    Boxplot.

    Interpretasi:

    Kelompok caregiver memiliki median
    aktivitas fisik yang lebih rendah.

    Namun, perbandingan deskriptif ini
    belum memperhitungkan perancu.


    7. HUBUNGAN DURASI CAREGIVING
       DENGAN AKTIVITAS FISIK

    Sumbu X:
    Caregiving hours per day.

    Sumbu Y:
    Physical activity minutes per week.

    Visualisasi yang sesuai:
    Scatterplot.

    Jika pola titik cenderung menurun,
    terdapat indikasi hubungan negatif.

    Pola tersebut belum membuktikan
    bahwa caregiving menyebabkan
    penurunan aktivitas fisik.


    8. HASIL ANALISIS REGRESI

    Outcome:
    Physical activity (minutes/week).

    Exposure:
    Caregiving (hours/day).


    Crude Model:

    Beta = -30.
    95% CI = -42 sampai -18.


    Model 1:

    Adjusted for age.

    Beta = -25.
    95% CI = -37 sampai -13.


    Model 2:

    Adjusted for age and BMI.

    Beta = -22.
    95% CI = -34 sampai -10.


    Model 3:

    Adjusted for age, BMI,
    education, and chronic disease.

    Beta = -18.
    95% CI = -30 sampai -6.


    9. VISUALISASI HASIL REGRESI

    Visualisasi yang sesuai:
    Forest Plot.

    Setiap titik menunjukkan Beta.

    Garis horizontal menunjukkan
    95% Confidence Interval.

    Garis referensi berada pada nol.


    10. INTERPRETASI MODEL AKHIR

    Setelah penyesuaian terhadap
    kovariat dalam Model 3, setiap
    tambahan satu jam caregiving
    per hari berasosiasi dengan
    aktivitas fisik 18 menit per
    minggu lebih rendah.

    95% CI menunjukkan estimasi
    antara 6 sampai 30 menit per
    minggu lebih rendah.

    Interpretasi ini merupakan
    asosiasi berdasarkan model,
    bukan bukti sebab-akibat.


    11. PENYAJIAN DALAM TESIS

    Table 1:
    Participant Characteristics.

    Table 2:
    Dietary Habits and Physical Activity
    by Caregiving Status.

    Table 3:
    Association between Caregiving Time
    and Physical Activity.

    Figure 1:
    Distribution of Participant Age.

    Figure 2:
    Physical Activity by Caregiving Status.

    Figure 3:
    Caregiving Time and Physical Activity.

    Figure 4:
    Regression Estimates with 95% CI.


    12. KESIMPULAN

    Tabel digunakan untuk menyajikan
    nilai statistik secara tepat.

    Grafik digunakan untuk memperlihatkan
    distribusi, pola, perbedaan,
    hubungan, dan ketidakpastian.

    Keduanya harus menyampaikan informasi
    secara akurat dan tidak menyesatkan.

    Seluruh angka dalam studi kasus
    merupakan data simulasi pembelajaran.
  `,

  quiz: {
    question:
      'Seorang peneliti ingin membandingkan distribusi aktivitas fisik antara caregiver dan non-caregiver, termasuk median, kuartil, penyebaran, dan kemungkinan pencilan. Visualisasi apa yang paling sesuai?',

    options: [
      'Boxplot',
      'Pie Chart',
      'Line Chart berdasarkan ID peserta',
      'Diagram batang frekuensi jenis kelamin',
    ],

    answer: 'Boxplot',

    explanation:
      'Boxplot menunjukkan median, kuartil pertama, kuartil ketiga, penyebaran, dan kandidat pencilan. Boxplot sangat sesuai untuk membandingkan distribusi variabel numerik antara dua atau lebih kelompok kategorik.',
  },

  glossary: [
    [
      'Table',
      'Penyajian informasi menggunakan baris dan kolom.',
    ],
    [
      'Figure',
      'Penyajian informasi dalam bentuk grafik, diagram, atau ilustrasi.',
    ],
    [
      'Data Visualization',
      'Proses menyajikan data dalam bentuk visual agar lebih mudah dipahami.',
    ],
    [
      'Table 1',
      'Tabel yang biasanya menggambarkan karakteristik peserta penelitian.',
    ],
    [
      'Frequency',
      'Jumlah observasi dalam suatu kategori.',
    ],
    [
      'Percentage',
      'Proporsi suatu bagian terhadap keseluruhan yang dinyatakan dalam persen.',
    ],
    [
      'Denominator',
      'Jumlah dasar yang digunakan untuk menghitung proporsi, persentase, atau laju.',
    ],
    [
      'Cross-tabulation',
      'Tabel yang menunjukkan kombinasi kategori dari dua atau lebih variabel.',
    ],
    [
      'Row Percentage',
      'Persentase yang dihitung berdasarkan total suatu baris.',
    ],
    [
      'Column Percentage',
      'Persentase yang dihitung berdasarkan total suatu kolom.',
    ],
    [
      'Bar Chart',
      'Grafik batang yang digunakan untuk membandingkan kategori.',
    ],
    [
      'Grouped Bar Chart',
      'Grafik batang dengan beberapa batang berdampingan dalam setiap kelompok.',
    ],
    [
      'Stacked Bar Chart',
      'Grafik batang yang dibagi menjadi beberapa bagian untuk menunjukkan komposisi.',
    ],
    [
      'Histogram',
      'Grafik yang menunjukkan distribusi variabel numerik berdasarkan interval nilai.',
    ],
    [
      'Bin',
      'Interval nilai yang digunakan untuk membentuk histogram.',
    ],
    [
      'Boxplot',
      'Grafik yang menunjukkan median, kuartil, penyebaran, dan kandidat pencilan.',
    ],
    [
      'Whisker',
      'Garis yang memanjang dari kotak pada boxplot berdasarkan aturan tertentu.',
    ],
    [
      'Scatterplot',
      'Grafik titik yang digunakan untuk melihat hubungan dua variabel numerik.',
    ],
    [
      'Line Chart',
      'Grafik garis yang menunjukkan perubahan nilai berdasarkan urutan tertentu.',
    ],
    [
      'Pie Chart',
      'Grafik lingkaran yang menunjukkan komposisi suatu keseluruhan.',
    ],
    [
      'Forest Plot',
      'Grafik yang menampilkan beberapa estimasi efek beserta confidence interval.',
    ],
    [
      'Heatmap',
      'Visualisasi yang menggunakan warna untuk menunjukkan besar atau arah nilai.',
    ],
    [
      'Regression Line',
      'Garis yang menggambarkan hubungan yang diperkirakan oleh model regresi.',
    ],
    [
      'Confidence Band',
      'Pita yang menunjukkan ketidakpastian estimasi suatu garis atau kurva.',
    ],
    [
      'Error Bar',
      'Garis yang menunjukkan ukuran variasi atau ketidakpastian tertentu.',
    ],
    [
      'Confidence Interval',
      'Interval yang menggambarkan ketidakpastian estimasi berdasarkan prosedur statistik.',
    ],
    [
      'Reference Line',
      'Garis pembanding yang menunjukkan nilai referensi tertentu.',
    ],
    [
      'Null Value',
      'Nilai yang menunjukkan tidak adanya perbedaan atau asosiasi pada ukuran tertentu.',
    ],
    [
      'Axis',
      'Sumbu yang digunakan untuk menunjukkan posisi dan nilai pada grafik.',
    ],
    [
      'Axis Label',
      'Keterangan variabel atau satuan yang ditampilkan pada suatu sumbu.',
    ],
    [
      'Legend',
      'Keterangan mengenai arti warna, simbol, pola, atau jenis garis.',
    ],
    [
      'Caption',
      'Keterangan yang menjelaskan isi suatu gambar atau grafik.',
    ],
    [
      'Footnote',
      'Catatan tambahan yang menjelaskan informasi dalam tabel.',
    ],
    [
      'Linear Scale',
      'Skala dengan jarak yang sama untuk selisih nilai yang sama.',
    ],
    [
      'Logarithmic Scale',
      'Skala dengan jarak yang sama untuk perubahan rasio yang sama.',
    ],
    [
      'Visual Distortion',
      'Penyajian visual yang dapat menghasilkan kesan berbeda dari informasi sebenarnya.',
    ],
    [
      'Crude Estimate',
      'Estimasi hubungan sebelum penyesuaian terhadap kovariat.',
    ],
    [
      'Adjusted Estimate',
      'Estimasi hubungan setelah penyesuaian terhadap kovariat tertentu.',
    ],
  ],

  takeaways: [
    'Tabel digunakan untuk menyajikan angka secara tepat.',
    'Grafik digunakan untuk memperlihatkan pola dan hubungan.',
    'Pilih visualisasi berdasarkan tipe variabel dan tujuan penelitian.',
    'Bar Chart digunakan untuk membandingkan kategori.',
    'Histogram digunakan untuk melihat distribusi data numerik.',
    'Boxplot digunakan untuk melihat median, kuartil, penyebaran, dan pencilan.',
    'Scatterplot digunakan untuk melihat hubungan dua variabel numerik.',
    'Line Chart digunakan untuk menunjukkan perubahan berdasarkan waktu.',
    'Forest Plot digunakan untuk menyajikan estimasi efek dan confidence interval.',
    'Table 1 digunakan untuk menggambarkan karakteristik peserta.',
    'Persentase harus memiliki denominator yang jelas.',
    'Jelaskan jumlah missing data apabila relevan.',
    'Bedakan Standard Deviation, Standard Error, dan Confidence Interval.',
    'Garis referensi untuk ukuran selisih adalah nol.',
    'Garis referensi untuk ukuran rasio adalah satu.',
    'Gunakan label, satuan, legenda, dan caption yang jelas.',
    'Hindari manipulasi skala dan penggunaan warna yang menyesatkan.',
    'Gunakan jumlah digit desimal yang sesuai.',
    'Grafik tidak membuktikan hubungan sebab-akibat.',
    'Pastikan angka dalam tabel, grafik, dan narasi hasil konsisten.',
    'Tujuan visualisasi ilmiah adalah menyampaikan informasi secara akurat dan transparan.',
    "Pilih visual sesuai pertanyaan; tampilkan data yang tersedia, unit, N dan ketidakpastian, tanpa menciptakan CI atau mengaburkan kelompok.",
  ],
})