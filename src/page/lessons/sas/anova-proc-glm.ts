
import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'ANOVA / GLM (PROC GLM)',
  title: 'Membandingkan Rata-Rata Antar Kelompok',
  englishTitle: 'Analysis of Variance (ANOVA) / PROC GLM',

  introduction:
    'ANOVA (Analysis of Variance) adalah metode statistik untuk menguji apakah rata-rata beberapa kelompok berbeda. Misalnya, apakah rata-rata asupan protein perempuan lansia berbeda antara kelompok dengan waktu caregiving rendah, sedang, dan tinggi? Dalam SAS, analisis ini dapat dilakukan menggunakan PROC GLM (General Linear Model).',

  objectives: [
    'Memahami tujuan dan cara kerja ANOVA.',
    'Membedakan variasi dalam kelompok dan antar kelompok.',
    'Memahami fungsi CLASS dan MODEL pada PROC GLM.',
    'Menafsirkan F-value dan p-value.',
    'Memahami fungsi uji lanjutan Tukey.',
    'Mengenali asumsi dasar ANOVA.',
  ],

  analogy:
    'Bayangkan ada tiga kelas yang mengikuti ujian matematika. Kelas A memiliki rata-rata 80, kelas B 75, dan kelas C 60. Apakah perbedaan tersebut benar-benar menunjukkan kemampuan yang berbeda, atau hanya karena nilai setiap siswa memang bervariasi? ANOVA membantu menjawab pertanyaan tersebut dengan membandingkan perbedaan rata-rata antarkelas dengan variasi nilai siswa di dalam masing-masing kelas.',

  map: [
    'Tentukan outcome numerik',
    'Tentukan kelompok pembanding',
    'Hitung rata-rata setiap kelompok',
    'Bandingkan variasi dalam dan antar kelompok',
    'Jalankan uji F ANOVA',
    'Lakukan perbandingan lanjutan jika diperlukan',
    'Tarik kesimpulan',
  ],

  formula: `/* Rumus dasar ANOVA */

F = Mean Square Between / Mean Square Within

/* Implementasi dalam SAS */

proc glm data=elderly;
  class caregiving;
  model protein = caregiving;
  means caregiving / tukey;
run;
quit;`,

  sections: [
    {
      title: 'Apa itu ANOVA?',
      paragraphs: [
        'ANOVA digunakan untuk menguji apakah rata-rata outcome numerik berbeda antara dua atau lebih kelompok. Metode ini sangat berguna ketika terdapat tiga kelompok atau lebih.',
        'Daripada melakukan banyak t-test secara terpisah, ANOVA terlebih dahulu menguji apakah terdapat bukti perbedaan rata-rata secara keseluruhan.',
      ],
      points: [
        'Outcome: variabel numerik yang dibandingkan.',
        'Faktor: variabel kategorik yang membagi responden.',
        'Contoh outcome: asupan protein dalam gram per hari.',
        'Contoh faktor: kelompok caregiving rendah, sedang, dan tinggi.',
      ],
    },

    {
      title: 'Kapan menggunakan ANOVA?',
      paragraphs: [
        'ANOVA digunakan ketika peneliti ingin membandingkan rata-rata outcome numerik berdasarkan kelompok tertentu.',
        'Sebagai contoh, peneliti ingin mengetahui apakah perempuan lansia dengan tingkat caregiving berbeda memiliki rata-rata asupan protein yang berbeda.',
      ],
      points: [
        'Membandingkan asupan protein pada tiga kelompok usia.',
        'Membandingkan tekanan darah berdasarkan jenis diet.',
        'Membandingkan aktivitas fisik berdasarkan tingkat caregiving.',
        'Membandingkan berat badan berdasarkan kelompok intervensi.',
      ],
    },

    {
      title: 'Variasi dalam kelompok dan antar kelompok',
      paragraphs: [
        'ANOVA bekerja dengan membandingkan dua jenis variasi, yaitu variasi dalam kelompok (within-group variation) dan variasi antar kelompok (between-group variation).',
        'Jika rata-rata antarkelompok berjauhan, sementara anggota dalam masing-masing kelompok memiliki nilai yang relatif mirip, terdapat bukti yang lebih kuat bahwa rata-rata populasi kelompok berbeda.',
      ],
      points: [
        'Within-group: perbedaan nilai antarindividu dalam kelompok yang sama.',
        'Between-group: variasi yang berkaitan dengan perbedaan rata-rata antarkelompok.',
        'ANOVA membandingkan kedua variasi tersebut menggunakan statistik F.',
      ],
    },

    {
      title: 'Hipotesis dalam ANOVA',
      paragraphs: [
        'Sebelum melakukan analisis, peneliti menentukan hipotesis nol (H0) dan hipotesis alternatif (H1).',
        'Hipotesis nol menyatakan bahwa seluruh rata-rata populasi kelompok sama. Hipotesis alternatif menyatakan bahwa setidaknya terdapat satu rata-rata yang berbeda.',
      ],
      points: [
        'H0: μ1 = μ2 = μ3.',
        'H1: tidak semua rata-rata populasi sama.',
        'Menolak H0 tidak berarti seluruh kelompok berbeda satu sama lain.',
        'Gagal menolak H0 tidak membuktikan bahwa seluruh kelompok sama.',
      ],
    },

    {
      title: 'Memahami F-value dan p-value',
      paragraphs: [
        'F-value merupakan perbandingan antara mean square antar kelompok dan mean square dalam kelompok.',
        'F-value yang besar menunjukkan bahwa perbedaan antarkelompok relatif besar dibandingkan variasi dalam kelompok.',
        'P-value membantu menilai seberapa kuat bukti terhadap hipotesis nol berdasarkan statistik F dan derajat kebebasannya.',
      ],
      points: [
        'F = MS Between / MS Within.',
        'F mendekati 1: variasi antar dan dalam kelompok relatif sebanding.',
        'F besar: bukti terhadap H0 cenderung lebih kuat.',
        'Jika p-value < 0,05, H0 ditolak pada tingkat signifikansi 5%.',
        'Jika p-value ≥ 0,05, bukti belum cukup untuk menolak H0.',
        'Signifikansi statistik tidak selalu berarti perbedaan penting secara praktis.',
      ],
    },

    {
      title: 'Memahami CLASS dan MODEL',
      paragraphs: [
        'Dalam PROC GLM, CLASS digunakan untuk memberi tahu SAS bahwa suatu variabel merupakan faktor kategorik.',
        'MODEL menentukan outcome yang ingin dianalisis dan faktor atau prediktor yang digunakan untuk menjelaskannya.',
      ],
      points: [
        'CLASS caregiving; — mendefinisikan kelompok caregiving.',
        'MODEL protein = caregiving; — membandingkan rata-rata protein berdasarkan kelompok caregiving.',
        'Outcome ditulis di sebelah kiri tanda sama dengan.',
        'Faktor atau prediktor ditulis di sebelah kanan.',
      ],
    },

    {
      title: 'One-way ANOVA dan Two-way ANOVA',
      paragraphs: [
        'One-way ANOVA menggunakan satu faktor kategorik. Two-way ANOVA menggunakan dua faktor kategorik dan dapat digunakan untuk memeriksa interaksi antara kedua faktor tersebut.',
        'Misalnya, peneliti ingin mengetahui apakah asupan protein berbeda berdasarkan tingkat caregiving dan kelompok usia.',
      ],
      points: [
        'One-way: MODEL protein = caregiving;',
        'Two-way: MODEL protein = caregiving age_group;',
        'Interaksi: MODEL protein = caregiving age_group caregiving*age_group;',
        'Interaksi membantu mengetahui apakah hubungan suatu faktor dengan outcome berbeda menurut faktor lainnya.',
      ],
    },

    {
      title: 'Post-hoc test dan Tukey',
      paragraphs: [
        'ANOVA hanya memberikan informasi apakah terdapat bukti perbedaan rata-rata secara keseluruhan. ANOVA tidak langsung menunjukkan pasangan kelompok mana yang berbeda.',
        'Tukey merupakan salah satu metode perbandingan lanjutan untuk membandingkan pasangan kelompok sambil mengendalikan risiko kesalahan akibat banyak perbandingan.',
      ],
      points: [
        'Rendah dibandingkan sedang.',
        'Rendah dibandingkan tinggi.',
        'Sedang dibandingkan tinggi.',
        'MEANS caregiving / TUKEY; menjalankan perbandingan Tukey.',
        'Perbandingan yang direncanakan sejak awal juga dapat menggunakan kontras.',
      ],
    },

    {
      title: 'Asumsi dasar ANOVA',
      paragraphs: [
        'ANOVA memiliki beberapa asumsi yang perlu diperiksa agar hasil pengujian dapat dipercaya.',
        'Jika asumsi tidak terpenuhi, peneliti mungkin membutuhkan metode alternatif yang lebih sesuai dengan karakteristik data dan desain penelitian.',
      ],
      points: [
        'Independence: observasi antarresponden independen.',
        'Normality: kesalahan dalam setiap kelompok mendekati distribusi normal.',
        'Homogeneity of variance: varians antarkelompok relatif sama.',
        'Periksa pencilan dan pola residual.',
        'Welch ANOVA dapat dipertimbangkan jika varians kelompok tidak sama.',
      ],
    },

    {
      title: 'Cara membaca output PROC GLM',
      paragraphs: [
        'Output PROC GLM menampilkan informasi mengenai variasi data, derajat kebebasan, statistik F, p-value, dan hasil perbandingan kelompok.',
        'Peneliti sebaiknya membaca rata-rata kelompok, besarnya perbedaan, dan interval kepercayaan bersama hasil pengujian statistik.',
      ],
      points: [
        'DF: derajat kebebasan.',
        'Sum of Squares: jumlah kuadrat penyimpangan.',
        'Mean Square: Sum of Squares dibagi DF.',
        'F Value: perbandingan mean square model dan error.',
        'Pr > F: p-value untuk uji F.',
        'R-Square: proporsi variasi outcome yang dijelaskan model.',
        'Tukey: hasil perbandingan pasangan kelompok.',
      ],
    },
  ],

  example:
    'Seorang peneliti membandingkan rata-rata asupan protein perempuan lansia berdasarkan waktu caregiving. Kelompok rendah memiliki rata-rata 75 gram, kelompok sedang 60 gram, dan kelompok tinggi 45 gram per hari. Jika hasil ANOVA menunjukkan p-value = 0,01, terdapat bukti bahwa tidak semua rata-rata populasi kelompok sama. Namun, uji Tukey diperlukan jika peneliti ingin mengetahui pasangan kelompok mana yang berbeda. Hasil tersebut juga belum membuktikan bahwa caregiving menyebabkan perubahan asupan protein.',

  sasLabs: [
    {
      id: 'anova-group-means',

      title: 'Lab 1 — Membandingkan Rata-Rata Kelompok',

      description:
        'Memahami dasar ANOVA dengan membandingkan rata-rata dan penyebaran asupan protein pada tiga kelompok caregiving menggunakan data fiktif.',

      initialCode: `/* Kelompok caregiving rendah */
data low_group;
  input protein;
  datalines;
70
75
80
72
78
;
run;

/* Kelompok caregiving sedang */
data medium_group;
  input protein;
  datalines;
55
60
65
58
62
;
run;

/* Kelompok caregiving tinggi */
data high_group;
  input protein;
  datalines;
40
45
50
42
48
;
run;

/* Statistik setiap kelompok */
proc means data=low_group;
  var protein;
run;

proc means data=medium_group;
  var protein;
run;

proc means data=high_group;
  var protein;
run;`,

      codeExplanations: [
        {
          code: 'data low_group;',
          explanation:
            'Membuat dataset untuk kelompok caregiving rendah.',
        },
        {
          code: 'input protein;',
          explanation:
            'Mendefinisikan asupan protein dalam gram per hari.',
        },
        {
          code: 'datalines;',
          explanation:
            'Memasukkan data asupan protein setiap responden.',
        },
        {
          code: 'proc means data=low_group;',
          explanation:
            'Menghitung statistik deskriptif kelompok rendah.',
        },
        {
          code: 'var protein;',
          explanation:
            'Menentukan variabel yang akan dihitung.',
        },
      ],

      interpretation: [
        'Kelompok rendah memiliki rata-rata protein 75 gram.',
        'Kelompok sedang memiliki rata-rata protein 60 gram.',
        'Kelompok tinggi memiliki rata-rata protein 45 gram.',
        'Simpangan baku menggambarkan penyebaran data dalam setiap kelompok.',
        'Perbedaan rata-rata secara deskriptif belum membuktikan adanya perbedaan yang signifikan.',
        'PROC MEANS belum melakukan pengujian ANOVA.',
      ],

      exercises: [
        {
          title: 'Membandingkan tiga kelompok',
          instruction:
            'Jalankan kode dan bandingkan nilai Mean dari setiap kelompok.',
          expectedResult:
            'Kelompok rendah memiliki rata-rata tertinggi dan kelompok tinggi memiliki rata-rata terendah.',
        },
        {
          title: 'Memperbesar variasi dalam kelompok',
          instruction:
            'Ubah data low_group menjadi 55, 65, 75, 85, dan 95.',
          hint:
            'Edit lima angka pada bagian DATALINES pertama.',
          expectedResult:
            'Rata-rata tetap 75 gram, tetapi simpangan baku meningkat.',
        },
        {
          title: 'Memperkecil perbedaan antar kelompok',
          instruction:
            'Ubah data high_group menjadi 65, 70, 75, 67, dan 73.',
          expectedResult:
            'Rata-rata kelompok tinggi menjadi 70 gram dan semakin mendekati kelompok rendah.',
        },
      ],
    },

    {
      id: 'anova-one-way-glm',

      title: 'Lab 2 — One-way ANOVA dengan PROC GLM',

      description:
        'Mempelajari sintaks ANOVA untuk menguji perbedaan rata-rata asupan protein berdasarkan tingkat caregiving. Eksekusi lab ini memerlukan dukungan PROC GLM pada SAS Engine atau penggunaan SAS asli.',

      initialCode: `/* Dataset penelitian */
data elderly;
  input id caregiving $ protein;
  datalines;
1 Low 70
2 Low 75
3 Low 80
4 Low 72
5 Low 78
6 Medium 55
7 Medium 60
8 Medium 65
9 Medium 58
10 Medium 62
11 High 40
12 High 45
13 High 50
14 High 42
15 High 48
;
run;

/* Menampilkan dataset */
proc print data=elderly;
run;

/* One-way ANOVA */
proc glm data=elderly;
  class caregiving;
  model protein = caregiving;
  means caregiving / tukey;
run;
quit;`,

      codeExplanations: [
        {
          code: 'input id caregiving $ protein;',
          explanation:
            'Mendefinisikan ID responden, kelompok caregiving, dan asupan protein. Tanda $ menunjukkan bahwa caregiving merupakan variabel karakter.',
        },
        {
          code: 'proc glm data=elderly;',
          explanation:
            'Menjalankan General Linear Model menggunakan dataset elderly.',
        },
        {
          code: 'class caregiving;',
          explanation:
            'Memberi tahu SAS bahwa caregiving merupakan faktor kategorik.',
        },
        {
          code: 'model protein = caregiving;',
          explanation:
            'Menguji perbedaan rata-rata protein berdasarkan kelompok caregiving.',
        },
        {
          code: 'means caregiving / tukey;',
          explanation:
            'Membandingkan rata-rata setiap pasangan kelompok menggunakan metode Tukey.',
        },
        {
          code: 'quit;',
          explanation:
            'Mengakhiri prosedur PROC GLM.',
        },
      ],

      interpretation: [
        'Perhatikan rata-rata asupan protein setiap kelompok.',
        'F-value menunjukkan perbandingan variasi antar dan dalam kelompok setelah memperhitungkan derajat kebebasan.',
        'Pr > F menunjukkan p-value untuk pengujian ANOVA.',
        'Jika p-value < 0,05, terdapat bukti bahwa tidak semua rata-rata populasi kelompok sama.',
        'Tabel Tukey membantu mengetahui pasangan kelompok yang berbeda.',
        'Hasil analisis tidak otomatis membuktikan hubungan sebab-akibat.',
      ],

      exercises: [
        {
          title: 'Menjalankan ANOVA pertama',
          instruction:
            'Jalankan kode menggunakan SAS asli atau setelah PROC GLM didukung oleh SAS Engine.',
          expectedResult:
            'F-value sebesar 135 dan p-value < 0,0001.',
        },
        {
          title: 'Membuat rata-rata kelompok sama',
          instruction:
            'Ubah nilai protein pada kelompok Medium dan High menjadi 70, 75, 80, 72, dan 78.',
          hint:
            'Gunakan nilai protein yang sama pada ketiga kelompok.',
          expectedResult:
            'Seluruh rata-rata menjadi 75 gram, F-value menjadi 0, dan p-value menjadi 1.',
        },
        {
          title: 'Memperbesar variasi dalam kelompok',
          instruction:
            'Reset kode, kemudian ubah nilai protein kelompok Low menjadi 55, 65, 75, 85, dan 95.',
          expectedResult:
            'Rata-rata kelompok Low tetap 75 gram, tetapi variasi dalam kelompok meningkat dan F-value menurun.',
        },
        {
          title: 'Memahami hasil Tukey',
          instruction:
            'Reset kode dan periksa hasil perbandingan setiap pasangan kelompok.',
          expectedResult:
            'Ketiga pasangan kelompok menunjukkan perbedaan yang signifikan pada tingkat 5%.',
        },
      ],
    },
  ],

  takeaways: [
    'ANOVA digunakan untuk menguji perbedaan rata-rata antarkelompok.',
    'ANOVA membandingkan variasi antar kelompok dengan variasi dalam kelompok.',
    'CLASS mendefinisikan faktor kategorik.',
    'MODEL menentukan outcome dan faktor yang dianalisis.',
    'F-value dan p-value membantu mengevaluasi hipotesis nol.',
    'ANOVA yang signifikan tidak berarti seluruh kelompok berbeda.',
    'Tukey membantu mengidentifikasi pasangan kelompok yang berbeda.',
    'Periksa asumsi dan besarnya perbedaan sebelum menarik kesimpulan.',
  ],

  quiz: {
    question:
      'Seorang peneliti membandingkan rata-rata asupan protein pada tiga kelompok caregiving dan memperoleh p-value ANOVA sebesar 0,01. Apa kesimpulan yang tepat?',

    options: [
      'Terdapat bukti bahwa tidak semua rata-rata populasi kelompok sama.',
      'Ketiga kelompok pasti berbeda satu sama lain.',
      'Caregiving terbukti menyebabkan penurunan asupan protein.',
      'Seluruh asumsi ANOVA pasti terpenuhi.',
    ],

    answer:
      'Terdapat bukti bahwa tidak semua rata-rata populasi kelompok sama.',

    explanation:
      'ANOVA menguji perbedaan rata-rata secara keseluruhan. Hasil signifikan menunjukkan bahwa terdapat bukti perbedaan, tetapi tidak langsung menjelaskan pasangan kelompok mana yang berbeda. Perbandingan lanjutan seperti Tukey dapat digunakan untuk menjawab pertanyaan tersebut.',
  },

  glossary: [
    {
      term: 'ANOVA',
      definition:
        'Metode statistik untuk menguji perbedaan rata-rata beberapa kelompok.',
    },
    {
      term: 'PROC GLM',
      definition:
        'Prosedur SAS untuk General Linear Model, termasuk ANOVA dan regresi linear.',
    },
    {
      term: 'Factor',
      definition:
        'Variabel kategorik yang membagi observasi menjadi beberapa kelompok.',
    },
    {
      term: 'Between-group Variation',
      definition:
        'Variasi yang berkaitan dengan perbedaan rata-rata antarkelompok.',
    },
    {
      term: 'Within-group Variation',
      definition:
        'Variasi nilai antarindividu dalam kelompok yang sama.',
    },
    {
      term: 'F-value',
      definition:
        'Rasio mean square yang digunakan untuk menguji hipotesis dalam ANOVA.',
    },
    {
      term: 'Degrees of Freedom (DF)',
      definition:
        'Jumlah informasi bebas yang digunakan dalam perhitungan statistik.',
    },
    {
      term: 'Post-hoc Test',
      definition:
        'Pengujian lanjutan untuk memeriksa perbedaan kelompok secara lebih spesifik.',
    },
    {
      term: 'Tukey Test',
      definition:
        'Metode perbandingan pasangan rata-rata dengan pengendalian kesalahan akibat banyak perbandingan.',
    },
    {
      term: 'Interaction',
      definition:
        'Kondisi ketika hubungan suatu faktor dengan outcome berbeda menurut faktor lainnya.',
    },
    {
      term: 'Homogeneity of Variance',
      definition:
        'Kondisi ketika varians populasi antarkelompok relatif sama.',
    },
    {
      term: 'Contrast',
      definition:
        'Perbandingan statistik tertentu antara rata-rata atau kombinasi rata-rata kelompok.',
    },
  ],
}

export default lesson
