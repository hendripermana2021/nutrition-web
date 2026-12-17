
import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Ringkasan Statistik (PROC MEANS)',
  title: 'Statistik Deskriptif dan Distribusi Data',
  englishTitle: 'PROC MEANS',

  introduction:
    'PROC MEANS merupakan prosedur SAS untuk memahami karakteristik data numerik melalui statistik deskriptif. Prosedur ini membantu peneliti mengetahui jumlah data yang tersedia, nilai rata-rata, nilai tengah, variasi, nilai ekstrem, dan perbedaan karakteristik antar kelompok sebelum melakukan analisis statistik lanjutan.',

  objectives: [
    'Memahami tujuan PROC MEANS.',
    'Menghitung statistik deskriptif numerik.',
    'Membedakan mean, median, dan simpangan baku.',
    'Memahami persentil dan kuartil.',
    'Menggunakan CLASS dan BY untuk pengelompokan.',
    'Mendeteksi missing value dan pencilan.',
    'Menyimpan statistik ke dataset baru.',
  ],

  analogy:
    'Bayangkan seorang guru memiliki nilai ujian dari 100 siswa. Membaca seluruh nilai satu per satu membutuhkan waktu lama. Guru kemudian membuat ringkasan berupa rata-rata, nilai tertinggi, nilai terendah, dan seberapa beragam nilai siswa. PROC MEANS bekerja seperti asisten guru yang membuat ringkasan tersebut secara otomatis.',

  map: [
    'Siapkan dataset',
    'Periksa variabel numerik',
    'Pilih statistik deskriptif',
    'Tentukan kelompok',
    'Periksa missing value',
    'Evaluasi distribusi dan pencilan',
    'Interpretasikan hasil',
  ],

  formula: `/* Basic descriptive statistics */
proc means data=elderly
  n nmiss mean median std min max;
  var age protein energy;
run;

/* Grouped descriptive statistics */
proc means data=elderly
  n mean std median p25 p75;
  class care_group;
  var protein;
run;

/* Save summary statistics */
proc means data=elderly nway noprint;
  class care_group;
  var protein;

  output out=summary_data
    n=n_protein
    mean=mean_protein
    std=sd_protein;
run;`,

  sections: [
    {
      title: 'Apa Itu PROC MEANS?',

      paragraphs: [
        'PROC MEANS digunakan untuk menghitung statistik deskriptif dari variabel numerik. Prosedur ini biasanya digunakan pada tahap awal penelitian untuk memahami karakteristik data sebelum melakukan pengujian hipotesis atau membangun model regresi.',
        'Statistik deskriptif membantu menemukan pola, variasi, nilai hilang, dan kemungkinan kesalahan pengukuran.',
      ],

      points: [
        'Memeriksa karakteristik responden.',
        'Menghitung rata-rata asupan zat gizi.',
        'Mengetahui variasi aktivitas fisik.',
        'Mendeteksi nilai ekstrem.',
        'Membandingkan karakteristik antar kelompok.',
        'Memeriksa kualitas data sebelum analisis.',
      ],
    },

    {
      title: 'Ukuran Pemusatan Data',

      paragraphs: [
        'Ukuran pemusatan menggambarkan nilai yang mewakili bagian tengah atau pusat suatu kumpulan data.',
        'Mean menggunakan seluruh nilai numerik, sedangkan median menggunakan posisi tengah setelah data diurutkan. Karena itu, median biasanya lebih tahan terhadap nilai ekstrem.',
      ],

      points: [
        'MEAN: rata-rata seluruh nilai valid.',
        'MEDIAN: nilai tengah setelah data diurutkan.',
        'SUM: jumlah seluruh nilai valid.',
        'Mean cocok untuk menggambarkan pusat distribusi yang relatif simetris.',
        'Median sering lebih informatif untuk distribusi yang sangat miring.',
        'Mean dan median dapat berbeda ketika terdapat pencilan.',
      ],
    },

    {
      title: 'Ukuran Penyebaran Data',

      paragraphs: [
        'Ukuran penyebaran menunjukkan seberapa berbeda nilai antarobservasi. Dua kelompok dapat memiliki rata-rata yang sama tetapi variasi yang berbeda.',
        'Simpangan baku atau standard deviation menggambarkan penyebaran nilai di sekitar mean.',
      ],

      points: [
        'STD: simpangan baku sampel.',
        'VAR: varians sampel.',
        'MIN: nilai terkecil.',
        'MAX: nilai terbesar.',
        'RANGE: maksimum dikurangi minimum.',
        'STDERR: standard error dari mean.',
        'SD kecil menunjukkan nilai relatif berdekatan.',
        'SD besar menunjukkan nilai lebih beragam.',
        'Standard error berbeda dengan standard deviation.',
      ],
    },

    {
      title: 'Persentil dan Kuartil',

      paragraphs: [
        'Persentil menunjukkan posisi suatu nilai dalam distribusi data yang telah diurutkan. Kuartil membagi distribusi menjadi empat bagian.',
        'Interquartile Range atau IQR menggambarkan penyebaran bagian tengah data dan relatif tahan terhadap pencilan.',
      ],

      points: [
        'P25 atau Q1: kuartil pertama.',
        'P50 atau Q2: median.',
        'P75 atau Q3: kuartil ketiga.',
        'P90: persentil ke-90.',
        'P95: persentil ke-95.',
        'IQR = Q3 - Q1.',
        'Median dan IQR sering digunakan untuk data yang tidak simetris.',
      ],
    },

    {
      title: 'Jumlah Data Valid dan Missing Value',

      paragraphs: [
        'PROC MEANS umumnya menghitung statistik numerik berdasarkan nilai yang tidak hilang. Jumlah nilai valid dapat berbeda untuk setiap variabel meskipun berasal dari dataset yang sama.',
        'Missing value tidak boleh dianggap sebagai nol karena keduanya memiliki arti yang berbeda.',
      ],

      points: [
        'N: jumlah nilai yang tersedia.',
        'NMISS: jumlah nilai yang hilang.',
        'Missing value numerik ditulis dengan titik.',
        'Special missing seperti .A juga merupakan nilai hilang.',
        'Nilai nol merupakan nilai numerik yang valid.',
        'Mean yang sama belum tentu berasal dari jumlah data yang sama.',
        'Periksa pola missing value sebelum menarik kesimpulan.',
      ],
    },

    {
      title: 'Pengelompokan Menggunakan CLASS dan BY',

      paragraphs: [
        'CLASS memungkinkan statistik dihitung berdasarkan kategori, seperti kelompok usia atau kelompok caregiving, tanpa harus mengurutkan dataset terlebih dahulu.',
        'BY memproses setiap kelompok secara terpisah dan umumnya membutuhkan data yang telah diurutkan sesuai variabel BY.',
      ],

      points: [
        'CLASS care_group: ringkasan berdasarkan kelompok caregiving.',
        'CLASS care_group age_group: ringkasan berdasarkan beberapa kategori.',
        'BY care_group: memproses setiap kelompok secara terpisah.',
        'PROC SORT digunakan sebelum BY jika data belum terurut.',
        'NWAY membatasi dataset keluaran pada kombinasi CLASS paling rinci.',
        'MISSING memungkinkan kategori CLASS yang hilang ikut dihitung.',
      ],
    },

    {
      title: 'Memahami Distribusi dan Pencilan',

      paragraphs: [
        'Pencilan atau outlier adalah nilai yang sangat berbeda dari sebagian besar observasi lainnya. Pencilan dapat berasal dari variasi alami, kesalahan pengukuran, atau kesalahan memasukkan data.',
        'Mean dan simpangan baku cukup sensitif terhadap pencilan. Oleh karena itu, statistik deskriptif sebaiknya diperiksa bersama grafik distribusi dan data individu.',
      ],

      points: [
        'Distribusi simetris: mean dan median biasanya berdekatan.',
        'Distribusi miring ke kanan: mean sering lebih besar dari median.',
        'Distribusi miring ke kiri: mean sering lebih kecil dari median.',
        'MIN dan MAX membantu menemukan nilai ekstrem.',
        'Median lebih tahan terhadap pencilan dibandingkan mean.',
        'Pencilan tidak boleh langsung dihapus tanpa pemeriksaan.',
        'Statistik deskriptif tidak cukup untuk membuktikan distribusi normal.',
      ],
    },

    {
      title: 'Menyimpan Hasil Statistik',

      paragraphs: [
        'Seperti PROC SUMMARY, PROC MEANS juga dapat menyimpan statistik ke dataset baru menggunakan statement OUTPUT.',
        'Dataset hasil dapat digunakan kembali untuk membuat laporan, menghitung statistik tambahan, atau membandingkan kelompok.',
      ],

      points: [
        'OUTPUT OUT= menentukan nama dataset keluaran.',
        'MEAN= menentukan nama variabel rata-rata.',
        'STD= menyimpan simpangan baku.',
        'N= menyimpan jumlah nilai valid.',
        'AUTONAME menghasilkan nama statistik secara otomatis.',
        'NOPRINT menyembunyikan tampilan statistik langsung.',
      ],
    },
  ],

  example:
    'Seorang peneliti ingin mengetahui karakteristik asupan protein perempuan lansia berdasarkan waktu caregiving. Kelompok caregiving rendah memiliki mean protein 70 gram dengan SD 8 gram, sedangkan kelompok caregiving tinggi memiliki mean 50 gram dengan SD 10 gram. Hasil tersebut menggambarkan perbedaan karakteristik kedua kelompok, tetapi belum membuktikan bahwa caregiving menyebabkan perubahan asupan protein.',

  sasLabs: [
    {
      id: 'means-basic-statistics',

      title: 'Lab 1 — Statistik Deskriptif Dasar',

      description:
        'Menghitung statistik deskriptif usia, protein, dan energi pada data perempuan lansia.',

      initialCode: `/* Participant data */
data elderly;
  input id age protein energy;

  datalines;
1 65 60 1800
2 68 70 2000
3 70 50 1600
4 72 80 2100
5 75 65 1700
6 78 75 1900
;
run;

/* Inspect original data */
proc print data=elderly;
run;

/* Descriptive statistics */
proc means data=elderly
  n nmiss mean median std var
  min max range sum stderr;

  var age protein energy;
run;

/* Percentile statistics */
proc means data=elderly
  p25 p50 p75 p90 p95;

  var protein;
run;

/* Visualize individual observations */
proc sgplot data=elderly;
  scatter x=id y=protein;
run;`,

      codeExplanations: [
        {
          code: 'n nmiss',
          explanation:
            'Menghitung jumlah nilai valid dan nilai hilang.',
        },
        {
          code: 'mean median',
          explanation:
            'Menghitung rata-rata dan nilai tengah.',
        },
        {
          code: 'std var',
          explanation:
            'Mengukur variasi nilai antarresponden.',
        },
        {
          code: 'min max range',
          explanation:
            'Menampilkan nilai ekstrem dan rentang data.',
        },
        {
          code: 'stderr',
          explanation:
            'Menghitung standard error dari mean.',
        },
        {
          code: 'p25 p50 p75',
          explanation:
            'Menghitung kuartil pertama, median, dan kuartil ketiga.',
        },
      ],

      interpretation: [
        'Dataset memiliki 6 responden.',
        'Seluruh nilai protein tersedia.',
        'Mean protein sekitar 66,67 gram.',
        'Median protein adalah 67,5 gram.',
        'Minimum protein adalah 50 gram.',
        'Maksimum protein adalah 80 gram.',
        'Rentang protein adalah 30 gram.',
        'Mean energi adalah 1850 kcal.',
      ],

      exercises: [
        {
          title: 'Mengubah Nilai Protein',

          instruction:
            'Ubah protein ID 3 dari 50 menjadi 80 gram.',

          expectedResult:
            'Mean protein meningkat menjadi sekitar 71,67 gram.',
        },
        {
          title: 'Menambahkan Missing Value',

          instruction:
            'Ubah protein ID 6 menjadi titik.',

          expectedResult:
            'N menjadi 5, NMISS menjadi 1, dan mean menjadi 65 gram.',
        },
        {
          title: 'Memilih Statistik',

          instruction:
            'Gunakan hanya n mean std pada PROC MEANS pertama.',

          expectedResult:
            'Output hanya menampilkan statistik yang dipilih.',
        },
      ],
    },

    {
      id: 'means-outlier-distribution',

      title: 'Lab 2 — Mean, Median, dan Pencilan',

      description:
        'Mempelajari bagaimana satu nilai ekstrem dapat mengubah mean dan simpangan baku.',

      initialCode: `/* Data without an extreme value */
data normal_data;
  input id protein;

  datalines;
1 40
2 50
3 60
4 70
5 80
;
run;

/* Data containing an extreme value */
data extreme_data;
  input id protein;

  datalines;
1 40
2 50
3 60
4 70
5 300
;
run;

/* Statistics before an extreme value */
proc means data=normal_data
  n mean median std min max
  p25 p75;

  var protein;
run;

/* Statistics after an extreme value */
proc means data=extreme_data
  n mean median std min max
  p25 p75;

  var protein;
run;

/* Compare individual observations */
proc sgplot data=normal_data;
  scatter x=id y=protein;
run;

proc sgplot data=extreme_data;
  scatter x=id y=protein;
run;`,

      codeExplanations: [
        {
          code: 'data normal_data;',
          explanation:
            'Membuat dataset tanpa nilai ekstrem.',
        },
        {
          code: 'data extreme_data;',
          explanation:
            'Membuat dataset dengan satu nilai yang sangat besar.',
        },
        {
          code: 'mean median std',
          explanation:
            'Membandingkan pusat dan penyebaran kedua dataset.',
        },
        {
          code: 'p25 p75',
          explanation:
            'Memeriksa kuartil bawah dan atas.',
        },
      ],

      interpretation: [
        'Mean dataset pertama adalah 60 gram.',
        'Mean dataset kedua meningkat menjadi 104 gram.',
        'Median kedua dataset tetap 60 gram.',
        'SD dataset pertama sekitar 15,81 gram.',
        'SD dataset kedua sekitar 110,36 gram.',
        'Satu nilai ekstrem dapat meningkatkan mean dan SD secara drastis.',
        'Median lebih tahan terhadap nilai ekstrem.',
        'Nilai ekstrem perlu diperiksa, bukan langsung dihapus.',
      ],

      exercises: [
        {
          title: 'Memperbesar Pencilan',

          instruction:
            'Ubah nilai 300 menjadi 500.',

          expectedResult:
            'Mean menjadi 144 gram, sedangkan median tetap 60 gram.',
        },
        {
          title: 'Mengembalikan Nilai',

          instruction:
            'Ubah nilai ekstrem kembali menjadi 80.',

          expectedResult:
            'Kedua dataset menghasilkan statistik yang sama.',
        },
        {
          title: 'Memilih Statistik yang Tepat',

          instruction:
            'Bandingkan mean dan median ketika terdapat pencilan.',

          expectedResult:
            'Median lebih stabil dalam contoh ini.',
        },
      ],
    },

    {
      id: 'means-class-by',

      title: 'Lab 3 — Statistik Berdasarkan Kelompok',

      description:
        'Menggunakan CLASS dan BY untuk membandingkan karakteristik asupan protein antar kelompok caregiving.',

      initialCode: `/* Participant characteristics */
data elderly;
  input id care_group $ age protein;

  datalines;
1 Low 65 60
2 High 70 40
3 Low 68 70
4 High 72 50
5 Low 75 80
6 High 78 60
7 Low 80 70
8 High 82 .
;
run;

/* Overall statistics */
proc means data=elderly
  n nmiss mean median std;
  var age protein;
run;

/* Group statistics using CLASS */
proc means data=elderly
  n nmiss mean median std;
  class care_group;
  var age protein;
run;

/* Sort before BY processing */
proc sort data=elderly;
  by care_group;
run;

/* Group statistics using BY */
proc means data=elderly
  n nmiss mean median std;
  by care_group;
  var age protein;
run;`,

      codeExplanations: [
        {
          code: 'class care_group;',
          explanation:
            'Menghitung statistik berdasarkan kategori caregiving.',
        },
        {
          code: 'proc sort data=elderly;',
          explanation:
            'Mengurutkan dataset sebelum menggunakan BY.',
        },
        {
          code: 'by care_group;',
          explanation:
            'Memproses setiap kelompok secara terpisah.',
        },
        {
          code: 'var age protein;',
          explanation:
            'Menghitung statistik usia dan asupan protein.',
        },
      ],

      interpretation: [
        'Dataset memiliki 8 responden.',
        'Kelompok Low memiliki 4 responden.',
        'Kelompok High memiliki 4 responden.',
        'Mean protein kelompok Low adalah 70 gram.',
        'Mean protein kelompok High adalah 50 gram.',
        'Kelompok High hanya memiliki 3 nilai protein valid.',
        'Mean protein keseluruhan sekitar 61,43 gram.',
        'CLASS tidak membutuhkan pengurutan sebelumnya.',
        'BY membutuhkan pengurutan yang sesuai dalam latihan ini.',
      ],

      exercises: [
        {
          title: 'Memperbaiki Missing Value',

          instruction:
            'Ubah protein ID 8 menjadi 70 gram.',

          expectedResult:
            'Mean protein kelompok High menjadi 55 gram.',
        },
        {
          title: 'Memeriksa Jumlah Data',

          instruction:
            'Bandingkan N usia dan N protein pada kelompok High.',

          expectedResult:
            'N usia adalah 4, sedangkan N protein awal adalah 3.',
        },
        {
          title: 'Menghapus Pengurutan',

          instruction:
            'Hapus PROC SORT dan jalankan kembali program.',

          expectedResult:
            'CLASS tetap dapat digunakan, tetapi BY dapat menghasilkan error karena data belum terurut.',
        },
      ],
    },

    {
      id: 'means-output-dataset',

      title: 'Lab 4 — Membuat Dataset Statistik',

      description:
        'Menyimpan mean, median, simpangan baku, kuartil, dan jumlah nilai valid ke dataset baru.',

      initialCode: `/* Individual participant data */
data elderly;
  input id care_group $ protein;

  datalines;
1 Low 60
2 Low 70
3 Low 80
4 Low 70
5 High 40
6 High 50
7 High 60
8 High .
;
run;

/* Save descriptive statistics */
proc means data=elderly nway noprint;

  class care_group;

  var protein;

  output out=summary_data
    n=n_protein
    nmiss=missing_protein
    mean=mean_protein
    median=median_protein
    std=sd_protein
    p25=q1
    p75=q3;
run;

/* Calculate interquartile range */
data results;
  set summary_data;

  iqr = q3 - q1;
run;

/* Display final summary */
proc print data=results;
  var care_group
      n_protein
      missing_protein
      mean_protein
      median_protein
      sd_protein
      q1 q3 iqr;
run;

/* Inspect dataset structure */
proc contents data=results varnum;
run;`,

      codeExplanations: [
        {
          code: 'nway noprint',
          explanation:
            'Membatasi output pada kelompok rinci dan menyembunyikan tabel statistik langsung.',
        },
        {
          code: 'output out=summary_data',
          explanation:
            'Menyimpan statistik ke dataset baru.',
        },
        {
          code: 'p25=q1',
          explanation:
            'Menyimpan persentil ke-25 sebagai variabel q1.',
        },
        {
          code: 'p75=q3',
          explanation:
            'Menyimpan persentil ke-75 sebagai variabel q3.',
        },
        {
          code: 'iqr = q3 - q1;',
          explanation:
            'Menghitung rentang interkuartil.',
        },
      ],

      interpretation: [
        'Dataset awal memiliki 8 observasi.',
        'Dataset summary_data memiliki 2 observasi.',
        'Setiap baris mewakili satu kelompok caregiving.',
        'Mean kelompok Low adalah 70 gram.',
        'Median kelompok Low adalah 70 gram.',
        'SD kelompok Low sekitar 8,16 gram.',
        'Mean kelompok High adalah 50 gram.',
        'Median kelompok High adalah 50 gram.',
        'SD kelompok High adalah 10 gram.',
        'IQR menggambarkan penyebaran bagian tengah data.',
        'Dataset hasil dapat digunakan kembali untuk analisis lanjutan.',
      ],

      exercises: [
        {
          title: 'Menambahkan Statistik',

          instruction:
            'Tambahkan min=min_protein dan max=max_protein pada OUTPUT.',

          expectedResult:
            'Dataset summary_data memiliki dua variabel tambahan.',
        },
        {
          title: 'Menampilkan Statistik Langsung',

          instruction:
            'Hapus NOPRINT dan tambahkan n mean std pada header PROC MEANS.',

          expectedResult:
            'Statistik juga ditampilkan pada tab Results.',
        },
        {
          title: 'Menggunakan AUTONAME',

          instruction:
            'Ganti OUTPUT menjadi output out=summary_data mean= std= / autoname; dan sesuaikan DATA Step serta PROC PRINT berikutnya.',

          expectedResult:
            'Variabel protein_mean dan protein_std dibuat secara otomatis.',
        },
      ],
    },
  ],

  takeaways: [
    'PROC MEANS menghitung statistik deskriptif numerik.',
    'Mean dan median menggambarkan pusat data.',
    'SD menggambarkan penyebaran data.',
    'Standard error menggambarkan ketidakpastian estimasi mean.',
    'Persentil membantu memahami distribusi data.',
    'N dan NMISS membantu memeriksa kualitas data.',
    'CLASS dan BY memungkinkan analisis berdasarkan kelompok.',
    'Mean dan SD sensitif terhadap pencilan.',
    'Median dan IQR sering berguna untuk distribusi miring.',
    'OUTPUT menyimpan statistik ke dataset baru.',
    'Statistik deskriptif tidak membuktikan hubungan sebab-akibat.',
  ],

  quiz: {
    question:
      'Data protein terdiri dari 40, 50, 60, 70, dan 300 gram. Statistik mana yang lebih tahan terhadap pengaruh nilai ekstrem 300 gram?',

    options: [
      'Median',
      'Mean',
      'Standard deviation',
      'Range',
    ],

    answer: 'Median',

    explanation:
      'Median ditentukan berdasarkan posisi tengah data yang telah diurutkan. Nilai 300 gram meningkatkan mean dan penyebaran secara drastis, tetapi median tetap 60 gram.',
  },

  glossary: [
    {
      term: 'Descriptive Statistics',
      definition:
        'Statistik yang digunakan untuk menggambarkan karakteristik data.',
    },
    {
      term: 'Mean',
      definition:
        'Jumlah seluruh nilai valid dibagi jumlah nilai valid.',
    },
    {
      term: 'Median',
      definition:
        'Nilai tengah dari data yang telah diurutkan.',
    },
    {
      term: 'Standard Deviation',
      definition:
        'Ukuran penyebaran nilai di sekitar mean.',
    },
    {
      term: 'Variance',
      definition:
        'Ukuran variasi yang merupakan kuadrat simpangan baku.',
    },
    {
      term: 'Standard Error',
      definition:
        'Ukuran ketidakpastian estimasi suatu statistik, seperti mean.',
    },
    {
      term: 'Range',
      definition:
        'Selisih antara nilai maksimum dan minimum.',
    },
    {
      term: 'Percentile',
      definition:
        'Nilai yang menunjukkan posisi tertentu dalam distribusi data.',
    },
    {
      term: 'Quartile',
      definition:
        'Nilai yang membagi distribusi data menjadi empat bagian.',
    },
    {
      term: 'Interquartile Range (IQR)',
      definition:
        'Selisih antara kuartil ketiga dan kuartil pertama.',
    },
    {
      term: 'Outlier',
      definition:
        'Observasi yang sangat berbeda dari sebagian besar observasi lainnya.',
    },
    {
      term: 'Skewness',
      definition:
        'Karakteristik yang menggambarkan ketidaksimetrisan distribusi.',
    },
    {
      term: 'N',
      definition:
        'Jumlah nilai yang tidak hilang pada variabel analisis.',
    },
    {
      term: 'NMISS',
      definition:
        'Jumlah nilai yang hilang pada variabel analisis.',
    },
    {
      term: 'CLASS',
      definition:
        'Statement untuk membentuk ringkasan berdasarkan kategori.',
    },
    {
      term: 'BY',
      definition:
        'Statement untuk memproses kelompok data secara terpisah.',
    },
  ],
}

export default lesson
