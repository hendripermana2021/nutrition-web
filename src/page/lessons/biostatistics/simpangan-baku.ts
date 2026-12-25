
import type { StudyLesson } from '../lessonTypes'

// Pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Angka yang eksplisit dirujuk ke tabel tesis berasal dari dokumen; seluruh data latihan dan usulan S3 bukan hasil penelitian asli.

const lesson: StudyLesson = {
  topic: 'Simpangan Baku',
  englishTitle: 'Standard Deviation',

  introduction:
    'Simpangan baku atau Standard Deviation (SD) adalah ukuran statistik yang menunjukkan seberapa tersebar nilai-nilai data di sekitar rata-rata (mean). Jika simpangan baku kecil, sebagian besar nilai cenderung berkumpul dekat rata-rata. Jika simpangan baku besar, nilai-nilai tersebut lebih tersebar. Dalam penelitian kesehatan dan gizi, simpangan baku membantu peneliti memahami perbedaan karakteristik antarindividu, seperti berat badan, asupan energi, tekanan darah, dan durasi aktivitas fisik.',

  objectives: [
    'Memahami pengertian simpangan baku dengan sederhana.',
    'Memahami hubungan antara rata-rata dan sebaran data.',
    'Membedakan simpangan baku kecil dan besar.',
    'Menghitung simpangan baku secara manual.',
    'Memahami perbedaan varians dan simpangan baku.',
    'Membedakan simpangan baku sampel dan populasi.',
    'Memahami pengaruh nilai ekstrem terhadap simpangan baku.',
    'Membedakan simpangan baku dan standard error.',
    'Menafsirkan simpangan baku dalam penelitian kesehatan dan gizi.',
    "Menghitung SD sampel dan membedakannya dari SE atau variasi antar mean tersesuaikan di tesis.",
  ],

  analogy:
    "Dua kelompok anak panah sama-sama berpusat di tengah sasaran. Kelompok pertama rapat, kelompok kedua tersebar. SD mengukur seberapa tersebar nilai di sekitar mean, bukan seberapa tepat mean itu diperkirakan.",

  map: [
    'Kumpulkan data',
    'Hitung rata-rata',
    'Hitung selisih setiap nilai dari rata-rata',
    'Kuadratkan setiap selisih',
    'Hitung varians',
    'Ambil akar kuadrat varians',
    'Interpretasikan simpangan baku',
  ],

  formula:
    'SD populasi: σ = √[Σ(xᵢ − μ)² / N] | SD sampel: s = √[Σ(xᵢ − x̄)² / (n − 1)]',

  sections: [
    {
      title: '1. Apa itu simpangan baku?',
      paragraphs: [
        'Simpangan baku merupakan ukuran yang menunjukkan seberapa tersebar nilai-nilai data di sekitar rata-rata.',
        'Bayangkan terdapat lima siswa dengan nilai ujian 68, 69, 70, 71, dan 72. Rata-ratanya adalah 70 dan semua nilai berada dekat rata-rata tersebut.',
        'Sekarang bayangkan kelompok lain memiliki nilai 50, 60, 70, 80, dan 90. Rata-ratanya juga 70, tetapi nilai-nilainya jauh lebih tersebar.',
        'Kelompok pertama memiliki simpangan baku kecil, sedangkan kelompok kedua memiliki simpangan baku besar.',
        'Dengan demikian, mengetahui rata-rata saja belum cukup untuk memahami karakteristik suatu kelompok data.',
      ],
    },
    {
      title: '2. Simpangan baku kecil, besar, dan nol',
      paragraphs: [
        'Simpangan baku kecil menunjukkan bahwa nilai-nilai data relatif dekat dengan rata-rata.',
        'Simpangan baku besar menunjukkan bahwa nilai-nilai data memiliki variasi yang lebih luas.',
        'Jika seluruh nilai sama, misalnya 70, 70, 70, 70, dan 70, simpangan bakunya adalah nol.',
        'Simpangan baku tidak dapat bernilai negatif karena diperoleh dari akar kuadrat varians.',
        'Simpangan baku besar tidak selalu berarti buruk. Besar atau kecilnya variasi harus ditafsirkan sesuai jenis data dan tujuan penelitian.',
      ],
    },
    {
      title: '3. Hubungan rata-rata dan simpangan baku',
      paragraphs: [
        'Rata-rata menunjukkan pusat data, sedangkan simpangan baku menunjukkan sebaran data di sekitar pusat tersebut.',
        'Dua kelompok dapat memiliki rata-rata yang sama tetapi simpangan baku berbeda.',
        'Misalnya, dua kelompok memiliki rata-rata waktu tidur 7 jam per hari.',
        'Kelompok A memiliki SD 0,5 jam, sedangkan kelompok B memiliki SD 2 jam.',
        'Kelompok A memiliki durasi tidur yang lebih seragam, sedangkan kelompok B memiliki durasi tidur yang lebih beragam.',
        'Oleh karena itu, rata-rata dan simpangan baku sering disajikan bersama dalam laporan penelitian.',
      ],
    },
    {
      title: '4. Memahami deviasi atau simpangan',
      paragraphs: [
        'Deviasi adalah selisih antara suatu nilai dan rata-rata data.',
        'Rumus deviasi adalah xᵢ − x̄.',
        'Jika rata-rata nilai ujian adalah 70 dan seorang siswa memperoleh nilai 80, deviasinya adalah +10.',
        'Jika siswa lain memperoleh nilai 60, deviasinya adalah −10.',
        'Deviasi positif menunjukkan nilai berada di atas rata-rata, sedangkan deviasi negatif menunjukkan nilai berada di bawah rata-rata.',
        'Jika seluruh deviasi dari rata-rata dijumlahkan, hasilnya adalah nol secara matematis. Karena itu, deviasi dikuadratkan agar nilai positif dan negatif tidak saling menghilangkan.',
      ],
    },
    {
      title: '5. Apa itu varians?',
      paragraphs: [
        'Varians adalah ukuran variasi yang dihitung berdasarkan kuadrat selisih setiap nilai terhadap rata-rata.',
        'Mengkuadratkan deviasi membuat seluruh hasil menjadi tidak negatif dan memberikan bobot lebih besar pada nilai yang jauh dari rata-rata.',
        'Varians populasi diperoleh dengan membagi jumlah kuadrat deviasi dengan jumlah anggota populasi.',
        'Untuk mengestimasi varians populasi dari sampel, rumus yang umum digunakan membagi jumlah kuadrat deviasi dengan n − 1.',
        'Simpangan baku merupakan akar kuadrat dari varians.',
        'Jika varians adalah 25, simpangan bakunya adalah √25 = 5.',
      ],
    },
    {
      title: '6. Menghitung simpangan baku secara manual',
      paragraphs: [
        'Misalkan terdapat lima nilai ujian, yaitu 60, 65, 70, 75, dan 80.',
        'Langkah pertama: hitung rata-rata. Mean = (60 + 65 + 70 + 75 + 80) / 5 = 70.',
        'Langkah kedua: hitung deviasi setiap nilai dari rata-rata. Hasilnya adalah −10, −5, 0, 5, dan 10.',
        'Langkah ketiga: kuadratkan setiap deviasi. Hasilnya adalah 100, 25, 0, 25, dan 100.',
        'Langkah keempat: jumlahkan seluruh kuadrat deviasi. Hasilnya adalah 250.',
        'Langkah kelima: karena data dianggap sebagai sampel, bagi dengan n − 1. Varians sampel = 250 / 4 = 62,5.',
        'Langkah keenam: ambil akar kuadrat varians. SD = √62,5 ≈ 7,91.',
        'Artinya, data memiliki tingkat sebaran di sekitar rata-rata 70 yang diringkas oleh simpangan baku sebesar 7,91 poin.',
      ],
    },
    {
      title: '7. Simpangan baku sampel dan populasi',
      paragraphs: [
        'Populasi adalah seluruh anggota kelompok yang ingin dipelajari, sedangkan sampel adalah sebagian anggota dari populasi tersebut.',
        'Jika kita memiliki seluruh nilai dari populasi yang didefinisikan, rumus simpangan baku populasi menggunakan penyebut N.',
        'Jika kita menggunakan sampel untuk mengestimasi variasi populasi, rumus simpangan baku sampel biasanya menggunakan penyebut n − 1.',
        'Penggunaan n − 1 disebut Bessel correction dan bertujuan mengoreksi bias estimasi varians populasi dalam kondisi sampling yang sesuai.',
        'Pada contoh sebelumnya, SD populasi adalah √(250 / 5) ≈ 7,07, sedangkan SD sampel adalah √(250 / 4) ≈ 7,91.',
        'Dalam penelitian kesehatan yang menggunakan sampel peserta, simpangan baku sampel umumnya digunakan.',
      ],
    },
    {
      title: '8. Satuan simpangan baku',
      paragraphs: [
        'Simpangan baku memiliki satuan yang sama dengan data aslinya.',
        'Jika berat badan diukur dalam kilogram, simpangan bakunya juga dalam kilogram.',
        'Jika aktivitas fisik diukur dalam menit per minggu, simpangan bakunya juga dalam menit per minggu.',
        'Varians memiliki satuan kuadrat dari variabel asal.',
        'Sebagai contoh, jika SD berat badan adalah 5 kg, variansnya adalah 25 kg².',
        'Karena memiliki satuan yang sama dengan data asli, simpangan baku biasanya lebih mudah ditafsirkan daripada varians.',
      ],
    },
    {
      title: '9. Simpangan baku dan distribusi normal',
      paragraphs: [
        'Pada distribusi normal, sebagian besar nilai berkumpul di sekitar rata-rata dan semakin sedikit nilai berada jauh dari rata-rata.',
        'Sekitar 68 persen nilai berada dalam rentang mean ± 1 SD.',
        'Sekitar 95 persen nilai berada dalam rentang mean ± 2 SD.',
        'Sekitar 99,7 persen nilai berada dalam rentang mean ± 3 SD.',
        'Misalkan berat badan memiliki distribusi normal dengan mean 60 kg dan SD 5 kg.',
        'Sekitar 68 persen nilai berada antara 55 dan 65 kg, sedangkan sekitar 95 persen berada antara 50 dan 70 kg.',
        'Aturan ini dikenal sebagai empirical rule atau aturan 68–95–99,7.',
        'Aturan tersebut tidak dapat langsung diterapkan pada semua bentuk distribusi.',
      ],
    },
    {
      title: '10. Pengaruh pencilan terhadap simpangan baku',
      paragraphs: [
        'Pencilan atau outlier adalah nilai yang sangat berbeda dibandingkan sebagian besar data lainnya.',
        'Misalkan terdapat data 10, 11, 12, 13, dan 14. Nilai-nilai tersebut memiliki sebaran yang relatif kecil.',
        'Jika nilai terakhir berubah menjadi 100, simpangan baku akan meningkat secara signifikan.',
        'Hal ini terjadi karena simpangan baku menggunakan kuadrat deviasi sehingga nilai yang jauh dari rata-rata memiliki pengaruh besar.',
        'Pencilan dapat berasal dari kesalahan pencatatan, kesalahan pengukuran, atau variasi nyata dalam populasi.',
        'Peneliti tidak boleh langsung menghapus pencilan hanya karena nilainya berbeda. Penyebab dan dampaknya perlu diperiksa terlebih dahulu.',
      ],
    },
    {
      title: '11. Simpangan baku, range, dan IQR',
      paragraphs: [
        'Range atau rentang merupakan selisih antara nilai maksimum dan minimum.',
        'Range mudah dihitung, tetapi hanya menggunakan dua nilai sehingga sangat dipengaruhi nilai ekstrem.',
        'Simpangan baku menggunakan seluruh nilai untuk merangkum sebaran di sekitar rata-rata.',
        'Interquartile Range atau IQR merupakan selisih antara kuartil ketiga dan kuartil pertama.',
        'IQR menggambarkan lebar bagian tengah yang mencakup sekitar 50 persen data.',
        'Untuk data yang relatif simetris, mean dan SD sering digunakan bersama.',
        'Untuk data yang sangat miring atau memiliki pencilan besar, median dan IQR sering memberikan ringkasan yang lebih informatif.',
      ],
    },
    {
      title: '12. Standard Deviation dan Standard Error',
      paragraphs: [
        'Standard Deviation atau SD menggambarkan variasi antarindividu atau pengamatan.',
        'Standard Error atau SE menggambarkan ketidakpastian suatu estimasi akibat variasi sampling.',
        'Untuk mean dari sampel independen dengan kondisi sampling yang sesuai, standard error dapat diestimasi menggunakan rumus SE = SD / √n.',
        'Misalkan SD berat badan adalah 10 kg dan jumlah peserta adalah 100 orang. Standard error mean adalah 10 / √100 = 1 kg.',
        'Jika jumlah peserta meningkat menjadi 400 orang dengan SD yang sama, standard error menjadi 0,5 kg.',
        'Menambah jumlah peserta dapat meningkatkan presisi estimasi rata-rata, tetapi tidak otomatis mengurangi variasi berat badan antarindividu.',
        'Gunakan SD untuk menggambarkan karakteristik data individu dan SE atau interval kepercayaan untuk menggambarkan ketidakpastian estimasi.',
      ],
    },
    {
      title: '13. Simpangan baku dalam penelitian gizi',
      paragraphs: [
        'Dalam penelitian gizi, simpangan baku digunakan untuk mendeskripsikan variasi berat badan, indeks massa tubuh, asupan energi, dan berbagai karakteristik peserta.',
        'Misalnya, kelompok A memiliki rata-rata asupan energi 1.800 kkal per hari dengan SD 100 kkal.',
        'Kelompok B juga memiliki rata-rata asupan energi 1.800 kkal per hari, tetapi SD-nya adalah 400 kkal.',
        'Walaupun rata-rata kedua kelompok sama, kelompok B memiliki variasi asupan energi yang lebih besar.',
        'Informasi ini membantu peneliti memahami karakteristik peserta secara lebih menyeluruh.',
        'Namun, simpangan baku tidak menjelaskan penyebab variasi atau membuktikan adanya hubungan sebab-akibat.',
      ],
    },
    {
      title: '14. Membaca simpangan baku dalam jurnal',
      paragraphs: [
        'Dalam tabel karakteristik peserta, data numerik sering ditampilkan dalam format Mean ± SD.',
        'Sebagai contoh, usia peserta dilaporkan sebesar 70 ± 5 tahun.',
        'Angka 70 menunjukkan rata-rata usia, sedangkan angka 5 menunjukkan simpangan baku usia.',
        'Penulisan tersebut tidak berarti seluruh peserta memiliki usia antara 65 dan 75 tahun.',
        'Jika distribusi usia mendekati normal, sekitar 68 persen peserta diperkirakan berada dalam rentang tersebut.',
        'Sebelum menafsirkan angka setelah tanda ±, periksa apakah peneliti menggunakan SD, SE, atau ukuran lainnya.',
        'Mean dan SD juga perlu dipertimbangkan bersama bentuk distribusi, ukuran sampel, serta tujuan penelitian.',
      ],
    },
    {
      title: "Studi kasus tesis S2 dan pengembangan S3",
      paragraphs: [
        "Tabel 2 tesis Ivo Yuliana (2026) melaporkan mean aktivitas fisik tersesuaikan untuk kategori total caregiving sebesar 35,4; 34,9; dan 37,1 MET·jam/hari. Nilai itu merangkum kelompok, bukan pengamatan individu. Tidak ada SD individual per kategori pada tabel tersebut; menghitung SD dari tiga mean tidak memberi SD peserta dan tidak mengukur presisi hasil ANCOVA.",
        "Contoh hipotetis, aktivitas fisik lima peserta A = 32, 34, 36, 38, 40 dan lima peserta B = 28, 32, 36, 40, 44 (MET·jam/hari). Keduanya mean 36. Untuk A, jumlah kuadrat deviasi=40, varians sampel=40/(5−1)=10 dan s≈3,16. Untuk B, jumlah kuadrat deviasi=160, varians=40 dan s≈6,32. B lebih bervariasi walaupun mean sama.",
        "Untuk S3 laporkan SD bila mean relevan dan pertimbangkan median/IQR untuk distribusi yang miring. SD berhubungan dengan penyebaran individu; SE dengan ketidakpastian estimasi. Periksa pencilan, satuan, nilai mustahil, dan kesalahan recall/porsi sebelum menarik kesimpulan mengenai variasi. Variasi hari ke hari pada asupan juga berbeda dari variasi antarorang.",
        "Rujukan: WHO (2006), bab 4, hlm. 68–69; FAO (2018), bab 3.1, 3.6–3.9; tesis, Tabel 2.",
      ],
      points: [
        "Latihan SAS: masukkan data A dan B simulasi, gunakan PROC MEANS dengan CLASS group dan statistik MEAN STD; pastikan penyebut varians sampel n−1.",
        "Latihan: dua kelompok dengan mean serupa dapat mempunyai SD berbeda; apakah ini membuktikan satu kelompok lebih sehat? Tidak.",
      ],
    },
  ],

  example:
    'Dalam penelitian hipotetis mengenai aktivitas fisik wanita lanjut usia, kelompok A memiliki rata-rata aktivitas fisik 150 menit per minggu dengan SD 20 menit. Kelompok B juga memiliki rata-rata 150 menit per minggu, tetapi SD-nya adalah 60 menit. Artinya, durasi aktivitas fisik peserta kelompok A lebih seragam, sedangkan kelompok B memiliki variasi yang lebih besar. Jika kedua distribusi mendekati normal, sekitar 68 persen peserta kelompok A berada antara 130 dan 170 menit, sedangkan kelompok B berada antara 90 dan 210 menit per minggu. Contoh ini menunjukkan bahwa rata-rata yang sama tidak berarti seluruh peserta memiliki karakteristik yang sama.',

  takeaways: [
    'Mean menunjukkan pusat data, sedangkan SD menunjukkan sebaran data.',
    'SD kecil menunjukkan nilai relatif berkumpul dekat rata-rata.',
    'SD besar menunjukkan variasi yang lebih luas.',
    'SD bernilai nol jika seluruh nilai sama.',
    'Simpangan baku merupakan akar kuadrat varians.',
    'SD memiliki satuan yang sama dengan variabel asal.',
    'Rumus SD sampel umumnya menggunakan n − 1.',
    'Simpangan baku sensitif terhadap pencilan.',
    'Aturan 68–95–99,7 berlaku untuk distribusi normal.',
    'SD berbeda dengan range, IQR, dan standard error.',
    'Menambah ukuran sampel tidak otomatis mengurangi SD.',
    'Interpretasikan mean dan SD bersama bentuk distribusi data.',
    "SD memerlukan informasi penyebaran individu; SD dari beberapa mean kelompok bukan SD peserta.",
  ],

  quiz: {
    question:
      'Kelompok A memiliki mean nilai ujian 75 dengan SD 3. Kelompok B memiliki mean 75 dengan SD 15. Apa kesimpulan yang paling tepat?',

    options: [
      'Kelompok B memiliki nilai ujian yang lebih bervariasi.',
      'Kelompok A memiliki rata-rata nilai yang lebih tinggi.',
      'Seluruh siswa kelompok B memiliki nilai lebih tinggi.',
      'Kedua kelompok memiliki sebaran nilai yang sama.',
    ],

    answer:
      'Kelompok B memiliki nilai ujian yang lebih bervariasi.',

    explanation:
      'Kedua kelompok memiliki rata-rata yang sama, yaitu 75. Namun, kelompok B memiliki simpangan baku lebih besar, sehingga nilai-nilainya lebih tersebar di sekitar rata-rata dibandingkan kelompok A.',
  },

  glossary: [
    {
      term: 'Mean',
      definition: 'Rata-rata seluruh nilai dalam suatu kelompok data.',
    },
    {
      term: 'Dispersion',
      definition: 'Tingkat penyebaran atau variasi nilai dalam data.',
    },
    {
      term: 'Deviation',
      definition: 'Selisih antara suatu nilai dan rata-rata.',
    },
    {
      term: 'Variance',
      definition: 'Ukuran variasi berdasarkan kuadrat deviasi dari rata-rata.',
    },
    {
      term: 'Standard Deviation',
      definition: 'Akar kuadrat varians yang menggambarkan sebaran data di sekitar rata-rata.',
    },
    {
      term: 'Population Standard Deviation',
      definition: 'Simpangan baku seluruh anggota populasi yang dihitung menggunakan penyebut N.',
    },
    {
      term: 'Sample Standard Deviation',
      definition: 'Simpangan baku sampel yang umumnya dihitung menggunakan penyebut n − 1.',
    },
    {
      term: 'Range',
      definition: 'Selisih antara nilai maksimum dan minimum.',
    },
    {
      term: 'Interquartile Range',
      definition: 'Selisih antara kuartil ketiga dan kuartil pertama.',
    },
    {
      term: 'Outlier',
      definition: 'Nilai yang sangat berbeda dibandingkan pola sebagian besar data.',
    },
    {
      term: 'Empirical Rule',
      definition: 'Aturan 68–95–99,7 persen pada distribusi normal.',
    },
    {
      term: 'Standard Error',
      definition: 'Ukuran ketidakpastian suatu estimasi akibat variasi sampling.',
    },
  ],
}

export default lesson
