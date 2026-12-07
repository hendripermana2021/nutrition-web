import { useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  Check,
  Clock3,
  Lightbulb,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

type LessonSection = {
  title: string
  paragraphs: string[]
  points?: string[]
}

type TopicLesson = {
  topic: string
  title: string
  englishTitle: string
  introduction: string
  objectives: string[]
  analogy: string
  sections: LessonSection[]
  example: string
  takeaways: string[]
}

const lessons: TopicLesson[] = [
  {
    topic: 'Micronutrients',
    title: 'Mikronutrien: Vitamin dan Mineral',
    englishTitle: 'Micronutrients',
    introduction:
      'Mikronutrien adalah vitamin dan mineral yang dibutuhkan tubuh dalam jumlah relatif kecil, tetapi tetap penting untuk menjalankan banyak proses kehidupan. Mikronutrien tidak menyediakan kalori secara langsung; perannya lebih mirip membantu tubuh mengolah energi, membentuk jaringan, menjaga pertahanan tubuh, dan mengatur kerja organ.',
    objectives: [
      'Membedakan vitamin dan mineral serta memahami bahwa jumlah kebutuhan kecil bukan berarti kepentingannya kecil.',
      'Mengenali fungsi dan contoh sumber beberapa mikronutrien penting.',
      'Memahami faktor yang memengaruhi penyerapan serta risiko kekurangan dan kelebihan.',
    ],
    analogy:
      'Bayangkan tubuh seperti sebuah pabrik besar. Karbohidrat, protein, dan lemak adalah bahan baku serta sumber tenaga, sementara vitamin dan mineral adalah alat ukur, baut, pelumas, dan petugas pengatur mesin. Jumlahnya tidak banyak, tetapi tanpa bagian-bagian kecil itu proses pabrik bisa terganggu. Analogi ini hanya menjelaskan peran pendukung; vitamin dan mineral memiliki fungsi biologis yang berbeda-beda.',
    sections: [
      {
        title: 'Vitamin dan mineral: berbeda bentuk, sama-sama diperlukan',
        paragraphs: [
          'Vitamin adalah senyawa organik yang membantu reaksi tubuh, misalnya dalam penggunaan energi, pembentukan sel darah, penglihatan, dan fungsi kekebalan. Mineral adalah unsur anorganik yang berperan dalam struktur dan pengaturan tubuh, misalnya sebagai bagian tulang, cairan tubuh, atau protein pengangkut oksigen.',
          'Vitamin dapat dikelompokkan menjadi vitamin larut air (kelompok B dan C) dan larut lemak (A, D, E, dan K). Pengelompokan ini membantu menjelaskan bagaimana vitamin diserap dan disimpan, tetapi tidak berarti satu kelompok selalu lebih baik daripada yang lain. Mineral mencakup mineral yang dibutuhkan lebih banyak, seperti kalsium, serta mineral jejak seperti zat besi dan seng.',
        ],
        points: [
          'Vitamin A mendukung penglihatan dan pemeliharaan jaringan; sumbernya antara lain sayuran berwarna oranye atau hijau tua serta pangan hewani tertentu.',
          'Vitamin C membantu pembentukan kolagen dan meningkatkan penyerapan zat besi non-heme; jambu biji, jeruk, dan beberapa sayuran merupakan sumbernya.',
          'Folat berperan dalam pembentukan DNA dan sel; sayuran berdaun hijau dan kacang-kacangan dapat menyumbang folat.',
          'Kalsium berperan dalam tulang, gigi, dan kontraksi otot; zat besi membantu pengangkutan oksigen; seng berperan dalam berbagai enzim dan fungsi kekebalan.',
        ],
      },
      {
        title: 'Penyerapan dan interaksi zat gizi',
        paragraphs: [
          'Zat gizi tidak bekerja dalam ruang kosong. Bentuk makanan, cara memasak, kondisi saluran cerna, kebutuhan tubuh, serta zat lain dalam makanan dapat memengaruhi jumlah yang diserap. Contohnya, vitamin C dari buah atau sayur dapat membantu penyerapan zat besi non-heme dari pangan nabati. Sebaliknya, senyawa tertentu dalam teh dan kopi dapat mengurangi penyerapan zat besi bila dikonsumsi berdekatan dengan sumber zat besi.',
          'Vitamin larut lemak diserap bersama lemak makanan dan sebagian dapat disimpan di tubuh. Karena itu, penggunaan suplemen dosis tinggi tanpa kebutuhan yang jelas dapat berisiko, khususnya untuk vitamin yang dapat menumpuk. Suplemen juga dapat berinteraksi dengan obat atau kondisi kesehatan tertentu.',
        ],
      },
      {
        title: 'Kekurangan dan kelebihan',
        paragraphs: [
          'Asupan yang tidak mencukupi dalam waktu lama dapat menyebabkan dampak berbeda sesuai zat gizi yang kurang. Kekurangan zat besi, misalnya, dapat berkontribusi pada anemia; kekurangan vitamin A dapat mengganggu penglihatan; dan kekurangan yodium dapat memengaruhi produksi hormon tiroid. Gejalanya tidak selalu khas dan tidak dapat dipastikan hanya dari satu tanda.',
          'Kelebihan juga mungkin terjadi, terutama dari suplemen atau produk dosis tinggi, dan dapat menimbulkan efek yang merugikan. Tidak semua orang membutuhkan suplemen yang sama. Penilaian kebutuhan dan pemeriksaan sebaiknya dilakukan bersama tenaga kesehatan, terutama pada kehamilan, penyakit kronis, atau penggunaan obat.',
        ],
      },
      {
        title: 'Cara berpikir tentang kecukupan mikronutrien',
        paragraphs: [
          'Pola makan yang beragam membantu menyediakan aneka mikronutrien karena setiap kelompok pangan memiliki kombinasi zat gizi yang berbeda. Sayuran dan buah beraneka warna, kacang-kacangan, pangan pokok, sumber protein, serta pangan yang difortifikasi dapat berkontribusi dalam pola makan sehari-hari sesuai ketersediaan dan kebutuhan.',
          'Warna makanan bisa menjadi pengingat untuk bervariasi, tetapi warna bukan alat diagnosis dan tidak menjamin semua kebutuhan terpenuhi. Fortifikasi juga berarti zat gizi tertentu ditambahkan ke pangan; periksa label untuk mengetahui kandungan dan takaran saji.',
        ],
      },
    ],
    example:
      'Seseorang makan tempe dengan sayur dan buah. Tempe menyumbang protein dan sejumlah mineral; sayuran menyumbang folat serta berbagai komponen lain; buah seperti jambu biji menyumbang vitamin C. Vitamin C dapat membantu penyerapan zat besi non-heme dari makanan nabati. Ini contoh interaksi, bukan jaminan bahwa kebutuhan setiap zat gizi pasti tercukupi.',
    takeaways: [
      'Mikronutrien terdiri atas vitamin dan mineral; dibutuhkan sedikit, tetapi menjalankan fungsi penting.',
      'Sumber pangan yang beragam lebih masuk akal daripada mengandalkan satu bahan atau suplemen tanpa alasan.',
      'Kekurangan maupun kelebihan dapat berdampak pada kesehatan; gejala saja tidak cukup untuk mendiagnosisnya.',
    ],
  },
  {
    topic: 'Energy Balance',
    title: 'Keseimbangan Energi',
    englishTitle: 'Energy Balance',
    introduction:
      'Keseimbangan energi menggambarkan hubungan antara energi yang masuk dari makanan dan minuman dengan energi yang digunakan tubuh. Energi dibutuhkan untuk mempertahankan fungsi dasar, mencerna makanan, bergerak, dan mendukung pertumbuhan atau pemulihan. Konsep ini membantu memahami perubahan simpanan energi tubuh, tetapi bukan satu-satunya ukuran kesehatan.',
    objectives: [
      'Menjelaskan komponen utama energi yang digunakan tubuh.',
      'Memahami hubungan asupan, penggunaan, dan simpanan energi tanpa menganggapnya sebagai hitungan yang selalu tepat.',
      'Mengenali faktor biologis dan lingkungan yang memengaruhi kebutuhan energi.',
    ],
    analogy:
      'Bayangkan rekening energi seperti rekening dengan uang masuk dan uang keluar. Makanan dan minuman adalah pemasukan; fungsi organ, pencernaan, dan aktivitas adalah pengeluaran; perubahan saldo adalah perubahan simpanan. Namun tubuh bukan rekening bank yang selalu mengikuti angka pasti: kebutuhan dan penggunaan energi berubah, estimasi memiliki kesalahan, dan kesehatan tidak bisa dinilai dari saldo saja.',
    sections: [
      {
        title: 'Dari mana energi masuk dan ke mana energi digunakan?',
        paragraphs: [
          'Energi makanan terutama berasal dari karbohidrat, protein, dan lemak. Label pangan biasanya menuliskan energi dalam kilokalori (kkal) atau kilojoule (kJ). Nilai energi memberi informasi tentang bahan bakar, tetapi tidak menjelaskan seluruh kualitas makanan, seperti kandungan serat, vitamin, mineral, atau tingkat pengolahan.',
          'Pengeluaran energi total umumnya dibahas melalui beberapa komponen: energi untuk metabolisme istirahat, efek termik makanan (energi yang digunakan untuk mencerna dan memproses makanan), serta aktivitas fisik. Aktivitas mencakup olahraga dan gerak sehari-hari, misalnya berjalan, bekerja, dan melakukan pekerjaan rumah.',
        ],
        points: [
          'Metabolisme istirahat mendukung kerja dasar seperti bernapas, sirkulasi, dan menjaga suhu tubuh.',
          'Efek termik makanan berbeda menurut jumlah dan jenis makanan serta karakteristik individu.',
          'Aktivitas fisik mencakup gerakan terencana dan gerakan spontan sepanjang hari.',
        ],
      },
      {
        title: 'Apa arti “seimbang” dalam jangka waktu?',
        paragraphs: [
          'Jika rata-rata asupan energi dalam suatu periode mendekati energi yang digunakan, simpanan energi tubuh cenderung lebih stabil. Bila asupan rata-rata lebih besar daripada penggunaan, sebagian kelebihan energi dapat disimpan; bila lebih kecil, tubuh dapat menggunakan simpanan. Perubahan berat badan bukan cerminan sempurna dari perubahan energi karena cairan, isi saluran cerna, pertumbuhan, dan faktor lain ikut memengaruhi angka timbangan.',
          'Keseimbangan energi berlangsung dari waktu ke waktu. Satu kali makan atau satu hari tidak menentukan kesehatan maupun perubahan tubuh secara permanen. Respons tubuh juga dapat berubah ketika berat badan, aktivitas, pola tidur, atau asupan berubah; karena itu, rumus sederhana tidak selalu memprediksi perubahan dengan akurat.',
        ],
      },
      {
        title: 'Mengapa kebutuhan energi berbeda?',
        paragraphs: [
          'Usia, ukuran dan komposisi tubuh, tahap pertumbuhan, kehamilan atau menyusui, aktivitas, suhu lingkungan, kondisi kesehatan, serta pemulihan dari penyakit dapat memengaruhi kebutuhan. Dua orang dengan usia yang sama dapat memiliki kebutuhan yang berbeda. Bahkan pada orang yang sama, kebutuhan dapat berubah pada tahap kehidupan yang berbeda.',
          'Tubuh memiliki mekanisme pengaturan lapar, kenyang, dan penggunaan energi, tetapi sinyal ini dapat dipengaruhi oleh tidur, stres, obat, penyakit, kebiasaan, serta lingkungan. Akses terhadap makanan dan kesempatan bergerak juga merupakan bagian dari konteks, bukan semata-mata pilihan individu.',
        ],
      },
      {
        title: 'Menggunakan konsep ini dengan sehat',
        paragraphs: [
          'Keseimbangan energi bermanfaat untuk menjelaskan salah satu aspek fisiologi, bukan untuk memberi nilai moral pada makanan atau tubuh seseorang. Angka kalori memiliki ketidakpastian dan tidak mengukur kecukupan zat gizi, kebugaran, hubungan dengan makanan, atau kondisi kesehatan secara lengkap.',
          'Untuk tujuan kesehatan, pertimbangkan pola makan yang beragam, aktivitas yang sesuai kemampuan, istirahat, dan kondisi medis. Rencana perubahan berat badan atau kebutuhan energi khusus sebaiknya dibahas dengan tenaga kesehatan atau ahli gizi, terutama bagi anak, remaja, ibu hamil, lansia rapuh, dan orang dengan riwayat gangguan makan.',
        ],
      },
    ],
    example:
      'Pada hari kerja seseorang lebih banyak duduk, sedangkan akhir pekan ia berjalan lebih lama. Penggunaan energinya dapat berbeda antara kedua hari itu. Jika ia juga sedang bertumbuh, sakit, atau memulihkan diri, kebutuhan dapat berubah lagi. Jadi angka kebutuhan bukan target kaku yang identik bagi semua hari dan semua orang.',
    takeaways: [
      'Energi masuk berasal dari makanan dan minuman; energi keluar mencakup fungsi istirahat, pencernaan, dan aktivitas.',
      'Perubahan simpanan energi dipengaruhi pola dari waktu ke waktu dan respons tubuh yang dinamis.',
      'Keseimbangan energi tidak sama dengan kualitas diet atau ukuran tunggal kesehatan.',
    ],
  },
  {
    topic: 'Dietary Assessment',
    title: 'Penilaian Asupan Makanan',
    englishTitle: 'Dietary Assessment',
    introduction:
      'Penilaian asupan makanan adalah cara sistematis untuk mengumpulkan informasi tentang apa, kapan, dan seberapa banyak seseorang makan atau minum. Informasi ini membantu menggambarkan kebiasaan, mengevaluasi kecukupan zat gizi, dan merancang penelitian atau pendampingan. Tidak ada satu metode yang sempurna untuk semua tujuan.',
    objectives: [
      'Membedakan metode penilaian asupan yang umum digunakan.',
      'Mengenali kelebihan, keterbatasan, dan sumber kesalahan dalam data makanan.',
      'Memahami mengapa metode dan rentang waktu harus sesuai dengan pertanyaan penilaian.',
    ],
    analogy:
      'Menilai pola makan seperti mencoba memahami sebuah film dari beberapa cuplikan. Ingatan 24 jam adalah satu cuplikan yang rinci, kuesioner kebiasaan adalah ringkasan alur dalam waktu panjang, dan catatan makan adalah rekaman saat kejadian. Tiap cuplikan memberi sudut pandang berbeda; menggabungkannya dapat memberi gambaran lebih utuh, tetapi tetap tidak membuat pengukuran menjadi sempurna.',
    sections: [
      {
        title: 'Metode yang sering digunakan',
        paragraphs: [
          'Wawancara ingatan makan 24 jam meminta responden menceritakan semua makanan dan minuman pada hari sebelumnya, sering kali dengan pertanyaan penelusuran tentang waktu, bahan, cara memasak, dan jumlah. Metode ini cukup rinci untuk satu hari, tetapi satu hari belum tentu mewakili kebiasaan jangka panjang.',
          'Catatan makanan meminta seseorang mencatat konsumsi saat atau segera setelah makan selama beberapa hari. Catatan dapat memuat detail, tetapi dapat mengubah perilaku makan dan membebani responden. Kuesioner frekuensi makanan menanyakan seberapa sering kelompok makanan dikonsumsi selama periode tertentu; metode ini berguna untuk pola jangka panjang, tetapi frekuensi dan porsi sering sulit diingat secara tepat.',
          'Penimbangan makanan atau pengamatan langsung dapat memberikan ukuran lebih terperinci dalam situasi tertentu, tetapi memerlukan sumber daya, dapat mengubah perilaku, dan belum tentu mencerminkan pola keseharian. Metode biokimia mengukur penanda tertentu di tubuh; penanda tersebut dapat melengkapi data, tetapi tidak mengukur seluruh makanan yang dikonsumsi.',
        ],
      },
      {
        title: 'Bagian penting saat mengumpulkan data',
        paragraphs: [
          'Pencatatan yang baik menguraikan makanan campuran menjadi bahan dan cara pengolahan bila memungkinkan. Pewawancara dapat menggunakan ukuran rumah tangga, foto porsi, alat bantu ukuran, atau contoh wadah agar perkiraan lebih konsisten. Merek, fortifikasi, tambahan gula, minyak, saus, camilan, minuman, dan sisa makanan dapat mengubah estimasi asupan.',
          'Hari kerja dan akhir pekan mungkin berbeda. Pada banyak tujuan penelitian, pengukuran berulang pada hari yang tidak berurutan lebih informatif daripada satu kali pengukuran. Pemilihan hari perlu mengikuti tujuan dan mempertimbangkan variasi musiman atau hari khusus.',
        ],
      },
      {
        title: 'Sumber kesalahan dan bias',
        paragraphs: [
          'Orang dapat lupa, salah memperkirakan ukuran porsi, tidak melaporkan makanan tertentu, atau mengubah jawaban karena ingin terlihat sesuai harapan sosial. Kesalahan juga dapat muncul dari basis data komposisi pangan yang tidak cocok dengan resep lokal, variasi resep, atau ketidakakuratan alat ukur.',
          'Kesalahan acak membuat nilai berubah-ubah, sedangkan kesalahan sistematis secara konsisten menggeser hasil ke arah tertentu. Keduanya dapat mengaburkan hubungan antara asupan dan kesehatan. Karena itu, data asupan perlu ditafsirkan bersama konteks, kualitas pengukuran, dan tujuan analisis.',
        ],
      },
      {
        title: 'Memilih metode sesuai pertanyaan',
        paragraphs: [
          'Jika pertanyaannya adalah “apa yang dikonsumsi kemarin?”, ingatan 24 jam mungkin sesuai. Jika yang dicari adalah frekuensi kebiasaan selama berbulan-bulan, kuesioner frekuensi mungkin lebih relevan. Jika ingin mengukur asupan zat gizi tertentu secara presisi, peneliti mungkin perlu menggabungkan metode, pengulangan, dan alat analisis yang tervalidasi.',
          'Penilaian asupan bukan tes untuk menghakimi seseorang. Data sebaiknya dikumpulkan dengan persetujuan, menjaga privasi, menggunakan bahasa yang tidak menyalahkan, serta mempertimbangkan budaya dan ketersediaan pangan.',
        ],
      },
    ],
    example:
      'Seseorang mengingat makan nasi, telur, dan sayur kemarin, tetapi lupa menyebut kopi bergula dan camilan sore. Pewawancara yang bertanya secara netral tentang minuman, waktu makan, tambahan, dan ukuran porsi mungkin membantu melengkapi ingatan. Namun, hasil itu tetap hanya gambaran satu hari, bukan otomatis pola makannya sepanjang bulan.',
    takeaways: [
      'Recall 24 jam, catatan makan, kuesioner frekuensi, penimbangan, dan biomarker menjawab pertanyaan yang berbeda.',
      'Ingatan, perkiraan porsi, perubahan perilaku, dan basis data pangan dapat menimbulkan kesalahan.',
      'Satu pengukuran jarang cukup untuk mewakili pola makan jangka panjang.',
    ],
  },
  {
    topic: 'Dietary Habits',
    title: 'Kebiasaan dan Pola Makan',
    englishTitle: 'Dietary Habits',
    introduction:
      'Kebiasaan makan adalah perilaku yang berulang terkait pemilihan, waktu, tempat, dan cara mengonsumsi makanan. Kebiasaan terbentuk dari gabungan kebutuhan tubuh, pengalaman, keluarga, budaya, rutinitas, emosi, ketersediaan pangan, waktu, biaya, dan lingkungan. Memahaminya membantu menjelaskan pola makan tanpa menyederhanakannya sebagai soal kemauan semata.',
    objectives: [
      'Membedakan kebiasaan makan dari satu kali pilihan makanan.',
      'Mengenali pengaruh biologis, sosial, budaya, dan lingkungan terhadap makan.',
      'Menerapkan pendekatan perubahan kebiasaan yang realistis dan tidak menghakimi.',
    ],
    analogy:
      'Kebiasaan makan seperti jalur yang sering dilalui di taman. Semakin sering digunakan, jalur itu semakin mudah dipilih tanpa banyak berpikir. Untuk membangun jalur baru, seseorang dapat membuat langkah kecil yang mudah diulang dan mengatur lingkungan agar pilihan yang diinginkan lebih mudah dijangkau. Jalur lama tidak selalu bisa diubah hanya dengan “niat”; waktu, biaya, budaya, dan keadaan hidup ikut menentukan.',
    sections: [
      {
        title: 'Apa saja yang membentuk kebiasaan makan?',
        paragraphs: [
          'Rasa lapar dan kenyang adalah sinyal biologis, tetapi keputusan makan juga dipengaruhi jadwal kerja atau sekolah, tradisi keluarga, agama, kebiasaan berkumpul, iklan, ketersediaan toko, harga pangan, keterampilan memasak, serta fasilitas penyimpanan dan memasak.',
          'Pengalaman masa kecil, preferensi rasa, stres, suasana hati, kurang tidur, dan kondisi kesehatan juga dapat memengaruhi perilaku. Satu faktor jarang menjelaskan seluruh kebiasaan seseorang. Pola makan keluarga atau komunitas dapat menjadi sumber dukungan, identitas, dan kebersamaan, bukan sekadar daftar zat gizi.',
        ],
      },
      {
        title: 'Memahami pemicu dan rutinitas',
        paragraphs: [
          'Salah satu cara sederhana mengamati kebiasaan adalah mencatat situasi sebelum makan, perilaku yang terjadi, dan hal yang membuatnya berulang. Misalnya, jadwal rapat yang padat dapat membuat seseorang melewatkan makan siang, lalu memilih camilan yang tersedia saat sore. Pengamatan ini bukan diagnosis, melainkan petunjuk tentang kebutuhan atau hambatan.',
          'Perubahan akan lebih mungkin bertahan bila sesuai kehidupan nyata. Menyiapkan pilihan praktis, menaruh air minum di tempat mudah dijangkau, merencanakan camilan, atau menambahkan sayur ke hidangan yang sudah biasa dapat menjadi langkah kecil. Tidak semua langkah cocok untuk setiap rumah tangga.',
        ],
      },
      {
        title: 'Perubahan bertahap dan dukungan lingkungan',
        paragraphs: [
          'Pilih satu perubahan yang jelas, dapat dilakukan, dan bisa diulang, lalu amati apa yang membantu atau menghalanginya. Fokus pada penambahan kebiasaan yang mendukung—misalnya variasi pangan atau waktu makan yang lebih teratur bila memungkinkan—sering lebih konstruktif daripada memberi label makanan sebagai “baik” atau “buruk”.',
          'Lingkungan juga dapat diubah: membuat bahan makanan lebih mudah dijangkau, menyepakati waktu makan bersama, atau meminta pilihan yang sesuai di tempat kerja. Jika akses pangan terbatas, solusi perlu mempertimbangkan biaya, transportasi, waktu, serta dukungan komunitas dan layanan sosial.',
        ],
      },
      {
        title: 'Sikap yang tidak menghakimi',
        paragraphs: [
          'Berat badan atau pilihan makan tidak memberi tahu keseluruhan cerita kesehatan seseorang. Rasa bersalah dan aturan yang terlalu kaku dapat memperburuk hubungan dengan makanan bagi sebagian orang. Dengarkan pengalaman individu, hormati budaya dan preferensinya, serta gunakan tujuan yang disepakati bersama.',
          'Kesulitan makan yang berkaitan dengan rasa takut, kehilangan kendali, pembatasan ekstrem, atau tekanan emosional layak dibicarakan dengan tenaga kesehatan yang sesuai. Materi pendidikan umum tidak menggantikan penilaian profesional.',
        ],
      },
    ],
    example:
      'Jika sarapan sering terlewat karena terburu-buru, langkah pertama bukan menyalahkan diri sendiri. Amati penyebabnya: waktu bangun, rasa lapar, akses makanan, atau jadwal perjalanan. Bila sesuai, seseorang dapat mencoba menyiapkan makanan sederhana pada malam sebelumnya atau memilih opsi praktis yang tersedia. Keberhasilan diukur dari kecocokan dengan rutinitas, bukan dari kesempurnaan.',
    takeaways: [
      'Kebiasaan makan terbentuk oleh faktor biologis, budaya, sosial, ekonomi, dan lingkungan.',
      'Mengamati pemicu serta hambatan lebih berguna daripada menyalahkan diri.',
      'Perubahan kecil, realistis, dan didukung lingkungan dapat lebih mudah dipertahankan.',
    ],
  },
  {
    topic: 'Nutritional Status',
    title: 'Status Gizi dan Cara Menilainya',
    englishTitle: 'Nutritional Status',
    introduction:
      'Status gizi menggambarkan keadaan tubuh yang terbentuk dari hubungan antara asupan zat gizi, kebutuhan, penyerapan, penggunaan, kesehatan, dan lingkungan. Penilaian status gizi menggabungkan beberapa jenis informasi; satu angka atau satu tanda fisik saja biasanya tidak cukup untuk memberi gambaran menyeluruh.',
    objectives: [
      'Menjelaskan arti status gizi dan mengapa penilaiannya menggunakan beberapa sumber informasi.',
      'Mengenali komponen antropometri, biokimia, klinis, dan riwayat asupan.',
      'Memahami kegunaan sekaligus keterbatasan indikator seperti indeks massa tubuh.',
    ],
    analogy:
      'Menilai status gizi seperti memeriksa kesehatan sebuah kebun. Tinggi tanaman saja tidak menjelaskan apakah tanahnya subur, akarnya sehat, airnya cukup, atau ada hama. Kita perlu melihat beberapa petunjuk bersama: pertumbuhan, kondisi tanah, daun, air, dan riwayat perawatannya. Pada manusia, indikator tubuh juga perlu dibaca bersama riwayat makan dan kesehatan, bukan sebagai label tunggal.',
    sections: [
      {
        title: 'Empat kelompok informasi yang saling melengkapi',
        paragraphs: [
          'Pendekatan ABCD sering digunakan sebagai kerangka pengantar. Antropometri (A) mencakup ukuran tubuh seperti berat, tinggi, lingkar tubuh, dan pola pertumbuhan. Biokimia (B) mencakup pemeriksaan laboratorium tertentu. Klinis (C) mencakup riwayat kesehatan dan tanda fisik. Dietary (D) mencakup pola konsumsi, akses pangan, dan faktor yang memengaruhi asupan.',
          'Setiap kelompok memiliki kelebihan dan keterbatasan. Hasil laboratorium dapat dipengaruhi peradangan atau penyakit; ukuran tubuh dipengaruhi cairan dan komposisi tubuh; tanda fisik bisa muncul terlambat atau memiliki banyak penyebab. Karena itu, interpretasi perlu mempertimbangkan keseluruhan konteks.',
        ],
      },
      {
        title: 'Antropometri dan indeks massa tubuh',
        paragraphs: [
          'Indeks massa tubuh (IMT) dihitung dari berat dalam kilogram dibagi kuadrat tinggi dalam meter. IMT berguna sebagai alat skrining populasi atau bagian awal penilaian, tetapi tidak mengukur lemak tubuh secara langsung, tidak menunjukkan distribusi lemak, dan dapat menyesatkan untuk individu tertentu.',
          'Interpretasi IMT perlu memperhatikan usia, tahap pertumbuhan, kehamilan, komposisi tubuh, kondisi kesehatan, dan populasi yang dinilai. Pada anak dan remaja, interpretasi menggunakan rujukan pertumbuhan sesuai usia dan jenis kelamin, bukan batas dewasa secara langsung. Tren pertumbuhan dari waktu ke waktu sering lebih informatif daripada satu pengukuran.',
        ],
      },
      {
        title: 'Skrining bukan diagnosis',
        paragraphs: [
          'Skrining bertujuan menemukan orang yang mungkin memerlukan penilaian lebih lanjut. Hasil skrining yang menunjukkan risiko bukan diagnosis dan tidak seharusnya menjadi dasar untuk memberi stigma. Penilaian klinis yang lebih lengkap dapat memerlukan wawancara, pemeriksaan, laboratorium, serta pertimbangan tenaga kesehatan.',
          'Perubahan berat badan yang tidak direncanakan, kesulitan makan, gangguan menelan, luka yang sulit sembuh, atau tanda lain dapat menjadi alasan untuk mencari nasihat profesional, terutama bila disertai gejala atau penyakit. Tidak ada satu daftar gejala yang dapat menggantikan evaluasi individual.',
        ],
      },
      {
        title: 'Membaca hasil secara bertanggung jawab',
        paragraphs: [
          'Catat kapan dan bagaimana pengukuran dilakukan, alat yang dipakai, kondisi hidrasi, serta faktor yang relevan. Untuk membandingkan hasil, gunakan metode yang konsisten dan rujukan yang sesuai. Pada penelitian, cara pengukuran dan definisi kategori harus dijelaskan agar hasil dapat ditafsirkan dan dibandingkan dengan benar.',
          'Status gizi bukan nilai tentang kedisiplinan atau harga diri seseorang. Faktor kesehatan, akses makanan, obat-obatan, kondisi sosial, dan lingkungan ikut membentuk hasil. Komunikasi yang berempati membantu orang memahami data tanpa menyalahkan tubuhnya.',
        ],
      },
    ],
    example:
      'Dua orang memiliki IMT yang sama, tetapi usia, komposisi tubuh, riwayat perubahan berat, hasil laboratorium, pola makan, dan kondisi kesehatannya dapat berbeda. Karena itu, angka IMT yang sama tidak otomatis berarti status gizi atau kebutuhan mereka sama.',
    takeaways: [
      'Status gizi mencakup lebih dari berat dan tinggi badan.',
      'Antropometri, biokimia, klinis, dan riwayat asupan perlu dipertimbangkan bersama.',
      'IMT dapat membantu skrining, tetapi memiliki keterbatasan dan bukan diagnosis individual.',
    ],
  },
  {
    topic: 'Malnutrition',
    title: 'Malnutrisi: Kekurangan, Ketidakseimbangan, dan Kelebihan',
    englishTitle: 'Malnutrition',
    introduction:
      'Malnutrisi adalah istilah luas untuk keadaan ketika asupan atau pemanfaatan zat gizi tidak sesuai kebutuhan. Malnutrisi tidak hanya berarti kekurangan makan. Istilah ini dapat mencakup kekurangan energi atau protein, kekurangan mikronutrien, serta kelebihan berat badan atau obesitas dan risiko kesehatan yang terkait pola makan.',
    objectives: [
      'Membedakan bentuk utama malnutrisi.',
      'Memahami penyebab langsung dan faktor sosial yang dapat berkontribusi.',
      'Mengenali peran skrining, pencegahan, dan bantuan profesional.',
    ],
    analogy:
      'Bayangkan tubuh seperti rumah yang sedang direnovasi. Malnutrisi dapat terjadi jika bahan bangunan kurang, ada bahan penting yang hilang, bahan tidak dapat sampai ke lokasi kerja, atau persediaan yang masuk tidak seimbang dengan kebutuhan. Melihat tampilan luar rumah saja tidak cukup untuk mengetahui masalahnya; kita perlu memeriksa pasokan, kondisi struktur, dan hambatan prosesnya.',
    sections: [
      {
        title: 'Bentuk malnutrisi',
        paragraphs: [
          'Kekurangan gizi dapat melibatkan energi dan protein yang tidak mencukupi, penurunan berat atau pertumbuhan yang tidak optimal, serta kekurangan vitamin atau mineral tertentu. Kekurangan zat gizi dapat terjadi bersamaan dan penyebabnya beragam.',
          'Kelebihan berat badan dan obesitas juga termasuk bentuk malnutrisi dalam penggunaan istilah kesehatan masyarakat, terutama karena dapat berkaitan dengan pola makan, lingkungan, faktor biologis, dan peningkatan risiko penyakit tidak menular. Seseorang juga dapat memiliki berat badan tinggi sekaligus kekurangan mikronutrien; kedua hal tersebut tidak saling meniadakan.',
        ],
      },
      {
        title: 'Mengapa malnutrisi terjadi?',
        paragraphs: [
          'Penyebab langsung dapat berupa asupan yang tidak memadai atau penyakit yang mengganggu pencernaan, penyerapan, dan penggunaan zat gizi. Infeksi dapat menurunkan nafsu makan dan meningkatkan kebutuhan; penyakit kronis, nyeri, gangguan menelan, atau efek samping obat juga dapat berperan.',
          'Penyebab yang lebih luas termasuk kemiskinan, harga pangan, konflik, bencana, keterbatasan air bersih, kurangnya layanan kesehatan, ketidakamanan pangan, serta kurangnya dukungan pengasuhan. Faktor-faktor ini menunjukkan bahwa solusi tidak selalu cukup dengan memberi tahu seseorang “makan lebih baik”.',
        ],
      },
      {
        title: 'Mengenali risiko dan mencari bantuan',
        paragraphs: [
          'Tanda yang mungkin memerlukan penilaian mencakup penurunan berat tidak disengaja, pertumbuhan anak yang terhambat, kelemahan, nafsu makan menurun, luka sulit sembuh, atau kesulitan mengunyah dan menelan. Namun, tanda tersebut memiliki banyak kemungkinan penyebab dan tidak dapat digunakan sendiri untuk memastikan diagnosis.',
          'Skrining membantu mengidentifikasi risiko, sedangkan diagnosis dan perencanaan perawatan membutuhkan evaluasi sesuai kondisi. Bila seseorang sakit berat, mengalami penurunan berat cepat, tidak mampu makan atau minum, atau menunjukkan tanda dehidrasi, segera hubungi tenaga kesehatan atau layanan darurat setempat sesuai tingkat kegawatannya.',
        ],
      },
      {
        title: 'Pencegahan dan dukungan',
        paragraphs: [
          'Pencegahan dapat mencakup akses terhadap pangan yang beragam dan aman, dukungan menyusui dan tumbuh kembang, imunisasi serta pencegahan infeksi, air dan sanitasi yang layak, pendidikan gizi, dan layanan kesehatan. Pada kelompok rentan, pemantauan pertumbuhan dan skrining yang tepat dapat membantu mengenali masalah lebih dini.',
          'Penanganan berbeda tergantung penyebab, usia, tingkat keparahan, penyakit penyerta, dan kemampuan makan. Suplemen atau peningkatan asupan tertentu tidak selalu aman untuk semua orang; terutama pada malnutrisi berat, penanganan perlu dilakukan secara terencana oleh tenaga profesional.',
        ],
      },
    ],
    example:
      'Seorang lansia yang kehilangan nafsu makan setelah sakit mungkin mengalami penurunan asupan, tetapi penyebabnya dapat melibatkan rasa nyeri, obat, masalah gigi, kesepian, atau keterbatasan berbelanja. Pendekatan yang baik mencari penyebab dan dukungan yang sesuai, bukan hanya menyuruhnya menambah porsi.',
    takeaways: [
      'Malnutrisi mencakup kekurangan, kekurangan mikronutrien, serta kelebihan berat badan atau obesitas.',
      'Penyebabnya dapat melibatkan penyakit dan faktor sosial-ekonomi, bukan hanya pilihan individu.',
      'Tanda risiko perlu dinilai oleh tenaga kesehatan; penanganan harus sesuai penyebab dan kondisi.',
    ],
  },
  {
    topic: 'Nutrition and Aging',
    title: 'Gizi dan Proses Penuaan',
    englishTitle: 'Nutrition and Aging',
    introduction:
      'Kebutuhan dan tantangan gizi dapat berubah seiring bertambahnya usia, tetapi penuaan tidak berlangsung sama pada setiap orang. Perubahan fungsi tubuh, kesehatan gigi dan mulut, aktivitas, obat, selera makan, kemampuan berbelanja, serta dukungan sosial dapat memengaruhi asupan. Tujuannya adalah mendukung kesehatan, fungsi, kemandirian, dan kualitas hidup, bukan mengejar satu pola makan yang seragam.',
    objectives: [
      'Mengenali perubahan yang dapat memengaruhi asupan pada usia lanjut.',
      'Memahami perhatian umum terkait protein, cairan, kesehatan tulang, dan keamanan pangan.',
      'Mengetahui kapan hambatan makan perlu dibicarakan dengan tenaga kesehatan.',
    ],
    analogy:
      'Tubuh yang menua seperti rumah yang telah lama digunakan: bukan berarti semua bagian rusak, tetapi kebutuhan pemeliharaannya bisa berubah. Pintu yang lebih sulit dibuka, lampu yang perlu diganti, atau akses ke dapur yang tidak nyaman dapat memengaruhi kegiatan sehari-hari. Dalam gizi, hambatan kecil seperti gigi sakit, sulit membuka kemasan, atau kesepian saat makan dapat berdampak pada asupan.',
    sections: [
      {
        title: 'Perubahan tubuh dan kehidupan sehari-hari',
        paragraphs: [
          'Dengan bertambahnya usia, sebagian orang mengalami perubahan massa otot, kekuatan, rasa dan penciuman, rasa haus, pencernaan, atau kebutuhan energi. Perubahan ini bervariasi dan tidak terjadi pada semua orang dengan cara yang sama. Kebutuhan energi dapat menurun pada sebagian orang karena perubahan komposisi tubuh atau aktivitas, sementara kebutuhan zat gizi tertentu tetap penting.',
          'Kesehatan mulut, gigi palsu yang tidak pas, kesulitan menelan, penglihatan atau mobilitas yang menurun, dan penyakit kronis dapat membuat makan atau menyiapkan makanan lebih sulit. Kesepian, duka, depresi, pendapatan terbatas, serta akses transportasi juga dapat memengaruhi pilihan dan jumlah makanan.',
        ],
      },
      {
        title: 'Perhatian pada protein, cairan, dan tulang',
        paragraphs: [
          'Protein membantu pemeliharaan jaringan dan otot, tetapi kebutuhan individu dipengaruhi kesehatan, aktivitas, kondisi ginjal, dan keadaan klinis. Sumber protein yang mudah dikunyah dapat membantu sebagian orang; perubahan diet khusus tetap perlu disesuaikan dengan kondisi dan arahan tenaga kesehatan.',
          'Rasa haus dapat kurang terasa pada sebagian orang, sedangkan penyakit atau obat dapat mengubah keseimbangan cairan. Perhatikan ketersediaan minuman dan kebiasaan minum, kecuali ada pembatasan cairan medis. Kalsium dan vitamin D mendukung kesehatan tulang, tetapi kebutuhan suplemen perlu ditentukan berdasarkan pola makan, paparan, kesehatan, dan konsultasi profesional.',
        ],
      },
      {
        title: 'Membuat makan lebih mudah dan aman',
        paragraphs: [
          'Bila mengunyah sulit, pilih tekstur yang aman dan nyaman sesuai arahan tenaga kesehatan; jangan mengubah tekstur jika terdapat masalah menelan tanpa penilaian karena risiko tersedak dapat meningkat. Porsi kecil yang lebih sering, makanan yang disukai, atau bantuan menyiapkan dan membuka kemasan dapat membantu sebagian orang.',
          'Keamanan pangan penting karena sebagian lansia lebih rentan mengalami dampak penyakit bawaan makanan. Cuci tangan, pisahkan bahan mentah dan matang, masak dengan aman, simpan makanan pada suhu yang tepat, dan ikuti petunjuk penyimpanan. Perhatikan juga kebersihan alat bantu makan dan kondisi air.',
        ],
      },
      {
        title: 'Pendekatan yang berpusat pada orang',
        paragraphs: [
          'Tanyakan preferensi, budaya, jadwal, kemampuan, dan tujuan orang tersebut sebelum menawarkan perubahan. Dukungan sosial seperti makan bersama atau bantuan belanja dapat sama pentingnya dengan pilihan bahan makanan. Pertahankan kemandirian selama aman dan memungkinkan.',
          'Penurunan berat yang tidak direncanakan, sulit menelan, dehidrasi, kehilangan kekuatan, atau perubahan nafsu makan yang menetap perlu dibicarakan dengan tenaga kesehatan. Obat, penyakit, kesehatan mulut, dan suasana hati mungkin perlu ditinjau sebelum menyimpulkan bahwa penyebabnya hanya “kurang makan”.',
        ],
      },
    ],
    example:
      'Jika seseorang mulai menghindari daging karena sulit dikunyah, tanyakan apa yang membuat makan tidak nyaman. Pemeriksaan gigi atau penyesuaian tekstur yang aman mungkin membantu; pilihan lain seperti telur, ikan lembut, tahu, atau kacang yang diolah sesuai kemampuan dapat dipertimbangkan. Pilihan akhir perlu sesuai kesukaan dan kondisi kesehatannya.',
    takeaways: [
      'Penuaan beragam; kebutuhan dan kemampuan makan tidak sama untuk setiap orang.',
      'Kesehatan mulut, mobilitas, obat, akses pangan, dan hubungan sosial ikut memengaruhi asupan.',
      'Kesulitan makan atau penurunan berat yang tidak direncanakan perlu dinilai secara profesional.',
    ],
  },
]

type KnowledgeCheck = {
  question: string
  options: string[]
  answer: string
  explanation: string
}

const knowledgeChecks: Record<string, KnowledgeCheck> = {
  Micronutrients: {
    question: 'Pernyataan mana yang paling tepat tentang mikronutrien?',
    options: ['Dibutuhkan sedikit, tetapi tetap memiliki fungsi penting', 'Selalu menghasilkan energi dalam bentuk kalori', 'Hanya dibutuhkan ketika seseorang sedang sakit'],
    answer: 'Dibutuhkan sedikit, tetapi tetap memiliki fungsi penting',
    explanation: 'Vitamin dan mineral dibutuhkan dalam jumlah relatif kecil dan membantu banyak proses tubuh, tetapi tidak menyediakan kalori secara langsung.',
  },
  'Energy Balance': {
    question: 'Manakah yang termasuk komponen penggunaan energi tubuh?',
    options: ['Hanya olahraga terencana', 'Metabolisme istirahat, pencernaan, dan aktivitas', 'Hanya energi dari makanan'],
    answer: 'Metabolisme istirahat, pencernaan, dan aktivitas',
    explanation: 'Penggunaan energi mencakup fungsi dasar saat istirahat, energi untuk mencerna makanan, dan aktivitas fisik sehari-hari maupun olahraga.',
  },
  'Dietary Assessment': {
    question: 'Apa keterbatasan penting dari ingatan makan 24 jam yang hanya dilakukan sekali?',
    options: ['Tidak dapat mencatat minuman', 'Belum tentu menggambarkan kebiasaan makan jangka panjang', 'Hanya dapat digunakan pada anak-anak'],
    answer: 'Belum tentu menggambarkan kebiasaan makan jangka panjang',
    explanation: 'Satu hari dapat berbeda dari hari-hari lain. Pengukuran berulang atau metode lain mungkin diperlukan untuk memahami pola jangka panjang.',
  },
  'Dietary Habits': {
    question: 'Apa langkah awal yang membantu saat ingin memahami kebiasaan makan?',
    options: ['Mencari pemicu dan hambatan dalam rutinitas', 'Menyalahkan diri atas pilihan sebelumnya', 'Menghindari semua makanan favorit'],
    answer: 'Mencari pemicu dan hambatan dalam rutinitas',
    explanation: 'Mengamati situasi, rutinitas, dan hambatan membantu menemukan perubahan kecil yang realistis dan sesuai dengan kehidupan sehari-hari.',
  },
  'Nutritional Status': {
    question: 'Bagaimana sebaiknya hasil IMT dipahami?',
    options: ['Sebagai diagnosis yang lengkap untuk setiap individu', 'Sebagai salah satu alat skrining dengan keterbatasan', 'Sebagai pengganti riwayat kesehatan dan pemeriksaan'],
    answer: 'Sebagai salah satu alat skrining dengan keterbatasan',
    explanation: 'IMT tidak mengukur lemak tubuh atau kondisi kesehatan secara lengkap. Interpretasinya perlu mempertimbangkan konteks dan informasi lain.',
  },
  Malnutrition: {
    question: 'Manakah pernyataan yang benar tentang malnutrisi?',
    options: ['Hanya berarti kekurangan makanan', 'Dapat mencakup kekurangan dan kelebihan gizi', 'Selalu dapat diketahui dari penampilan saja'],
    answer: 'Dapat mencakup kekurangan dan kelebihan gizi',
    explanation: 'Malnutrisi adalah istilah luas yang dapat mencakup kekurangan energi atau zat gizi, kekurangan mikronutrien, serta kelebihan berat badan atau obesitas.',
  },
  'Nutrition and Aging': {
    question: 'Apa pendekatan yang tepat untuk membahas gizi pada lansia?',
    options: ['Menganggap kebutuhan semua lansia sama', 'Mempertimbangkan kesehatan, kemampuan makan, dan kondisi hidup tiap orang', 'Menganjurkan suplemen yang sama kepada semua orang'],
    answer: 'Mempertimbangkan kesehatan, kemampuan makan, dan kondisi hidup tiap orang',
    explanation: 'Proses penuaan dan kebutuhan gizi beragam. Kesehatan, obat, kemampuan mengunyah, preferensi, serta akses pangan perlu dipertimbangkan.',
  },
}

const glossaries: Record<string, { term: string; definition: string }[]> = {
  Micronutrients: [
    { term: 'Mikronutrien', definition: 'Vitamin dan mineral yang dibutuhkan dalam jumlah relatif kecil.' },
    { term: 'Fortifikasi', definition: 'Penambahan zat gizi tertentu ke dalam pangan.' },
    { term: 'Bioavailabilitas', definition: 'Bagian zat gizi yang dapat diserap dan digunakan tubuh.' },
  ],
  'Energy Balance': [
    { term: 'Metabolisme istirahat', definition: 'Energi yang digunakan untuk mempertahankan fungsi dasar tubuh saat istirahat.' },
    { term: 'Efek termik makanan', definition: 'Energi yang digunakan tubuh untuk mencerna dan memproses makanan.' },
    { term: 'Keseimbangan energi', definition: 'Hubungan antara energi yang masuk dan energi yang digunakan dalam suatu periode.' },
  ],
  'Dietary Assessment': [
    { term: 'Recall 24 jam', definition: 'Wawancara untuk mengingat semua makanan dan minuman yang dikonsumsi pada hari sebelumnya.' },
    { term: 'Kuesioner frekuensi makanan', definition: 'Alat untuk menanyakan seberapa sering kelompok pangan dikonsumsi dalam periode tertentu.' },
    { term: 'Bias', definition: 'Kesalahan sistematis yang dapat menggeser hasil pengukuran ke arah tertentu.' },
  ],
  'Dietary Habits': [
    { term: 'Kebiasaan makan', definition: 'Perilaku makan yang berulang, termasuk pilihan, waktu, tempat, dan cara makan.' },
    { term: 'Pemicu', definition: 'Situasi atau kondisi yang mendahului dan dapat memengaruhi suatu kebiasaan.' },
    { term: 'Lingkungan pangan', definition: 'Kondisi ketersediaan, keterjangkauan, dan kemudahan memperoleh pangan.' },
  ],
  'Nutritional Status': [
    { term: 'Antropometri', definition: 'Pengukuran dimensi tubuh, seperti berat, tinggi, atau lingkar tubuh.' },
    { term: 'Skrining', definition: 'Pemeriksaan awal untuk mengenali kemungkinan risiko yang perlu dinilai lebih lanjut.' },
    { term: 'IMT', definition: 'Indeks massa tubuh, yaitu berat badan dalam kilogram dibagi kuadrat tinggi badan dalam meter.' },
  ],
  Malnutrition: [
    { term: 'Malnutrisi', definition: 'Keadaan ketika asupan atau pemanfaatan zat gizi tidak sesuai kebutuhan.' },
    { term: 'Ketidakamanan pangan', definition: 'Keterbatasan akses yang konsisten terhadap pangan yang cukup dan sesuai.' },
    { term: 'Skrining gizi', definition: 'Proses awal untuk mengenali risiko masalah gizi dan kebutuhan evaluasi lanjutan.' },
  ],
  'Nutrition and Aging': [
    { term: 'Hidrasi', definition: 'Keadaan keseimbangan cairan tubuh.' },
    { term: 'Disfagia', definition: 'Kesulitan menelan yang memerlukan penilaian tenaga kesehatan.' },
    { term: 'Kepadatan tulang', definition: 'Ukuran jumlah mineral dalam tulang yang berkaitan dengan kekuatan tulang.' },
  ],
}

type NutritionTopicLessonProps = {
  topic: string
}

export default function NutritionTopicLesson({ topic }: NutritionTopicLessonProps) {
  const lesson = lessons.find((item) => item.topic === topic)
  const [answerState, setAnswerState] = useState<{ topic: string; answer: string } | null>(null)

  if (!lesson) return null

  const knowledgeCheck = knowledgeChecks[topic]
  const glossary = glossaries[topic]
  const selectedAnswer = answerState?.topic === topic ? answerState.answer : null

  function resetQuiz() {
    setAnswerState(null)
  }

  return (
    <article aria-labelledby="nutrition-topic-title" className="text-foreground">
      <header className="border-b pb-6">
        <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
          <Badge className="gap-1.5 bg-emerald-100 text-[10px] font-bold tracking-wide text-emerald-900" variant="secondary">
            <Sparkles size={13} /> MATERI PEMBELAJARAN DASAR
          </Badge>
          <span className="inline-flex items-center gap-1"><Clock3 size={14} /> 12–15 menit</span>
          <span className="inline-flex items-center gap-1"><BookOpen size={14} /> Konsep inti</span>
        </div>
        <h2 className="font-heading text-3xl font-normal leading-tight text-emerald-950 sm:text-4xl" id="nutrition-topic-title">
          {lesson.title}
        </h2>
        <p className="mt-2 text-xs font-medium text-emerald-800">{lesson.englishTitle}</p>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">{lesson.introduction}</p>
        <nav aria-label="Bagian materi" className="mt-5 flex flex-wrap gap-2">
          <a className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-900" href="#nutrition-topic-objectives">Tujuan pembelajaran</a>
          {lesson.sections.map((section, index) => (
            <a
              className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-900"
              href={`#nutrition-topic-section-${index}`}
              key={section.title}
            >
              {section.title}
            </a>
          ))}
          <a className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-900" href="#nutrition-topic-quiz">Uji pemahaman</a>
        </nav>
      </header>

      <div className="mx-auto max-w-4xl pt-2 text-sm leading-7 text-muted-foreground [&_strong]:font-semibold [&_strong]:text-foreground [&_h3]:font-heading [&_h3]:text-xl [&_h3]:font-normal [&_h3]:leading-tight [&_h3]:text-foreground">
        <section aria-labelledby="nutrition-topic-objectives-title" className="py-6" id="nutrition-topic-objectives">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 font-heading text-sm text-emerald-900">01</span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">MULAI DARI GAMBARAN UMUM</span>
              <h3 className="mt-1" id="nutrition-topic-objectives-title">Tujuan pembelajaran</h3>
            </div>
          </div>
          <Card className="border-emerald-100 bg-emerald-50/40 ring-0">
            <CardContent className="p-4 sm:p-5">
              <p className="mb-3">Setelah mempelajari materi ini, Anda diharapkan mampu:</p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {lesson.objectives.map((objective) => (
                  <li className="flex items-start gap-2 rounded-lg border border-emerald-100 bg-white p-3" key={objective}>
                    <Check className="mt-1 size-4 shrink-0 text-emerald-700" />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        <section aria-label="Peta materi" className="border-t py-6">
          <div className="mb-4 flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-lg bg-sky-100 text-sky-800"><Target size={18} /></span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">IKUTI ALUR BELAJAR</span>
              <h3 className="mt-1">Peta materi</h3>
            </div>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {lesson.sections.map((section, index) => (
              <a
                className="group flex items-start gap-3 rounded-xl border bg-white p-3 transition-colors hover:border-emerald-200 hover:bg-emerald-50/50"
                href={`#nutrition-topic-section-${index}`}
                key={section.title}
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 font-mono text-[10px] font-semibold text-emerald-900">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="flex-1 text-sm font-medium leading-snug text-foreground">{section.title}</span>
                <ArrowRight className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
              </a>
            ))}
          </div>
        </section>

        <aside className="my-2 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-amber-950">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-800"><Lightbulb size={18} /></span>
          <div>
            <strong className="block text-sm">Analogi sederhana</strong>
            <p className="mt-1">{lesson.analogy}</p>
          </div>
        </aside>

        {lesson.sections.map((section, index) => (
          <section aria-labelledby={`nutrition-topic-heading-${index}`} className="border-t py-6" id={`nutrition-topic-section-${index}`} key={section.title}>
            <div className="mb-4 flex items-start gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 font-heading text-sm text-emerald-900">
                {String(index + 2).padStart(2, '0')}
              </span>
              <div>
                <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">PELAJARI KONSEP</span>
                <h3 className="mt-1" id={`nutrition-topic-heading-${index}`}>{section.title}</h3>
              </div>
            </div>
            <Card className="ring-0">
              <CardContent className="space-y-3 p-4 sm:p-5">
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.points && (
                  <ul className="grid gap-2 pt-1 sm:grid-cols-2">
                    {section.points.map((point) => (
                      <li className="flex items-start gap-2 rounded-lg bg-muted/50 p-3" key={point}>
                        <Sparkles className="mt-1 size-3.5 shrink-0 text-emerald-700" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>
          </section>
        ))}

        <section aria-labelledby="nutrition-topic-example-title" className="border-t py-6">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sky-100 font-heading text-sm text-sky-900"><BookOpen size={16} /></span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">HUBUNGKAN DENGAN KEHIDUPAN NYATA</span>
              <h3 className="mt-1" id="nutrition-topic-example-title">Contoh sehari-hari</h3>
            </div>
          </div>
          <Card className="border-sky-100 bg-sky-50/40 ring-0">
            <CardContent className="p-4 sm:p-5">
              <p>{lesson.example}</p>
            </CardContent>
          </Card>
        </section>

        {knowledgeCheck && (
          <section aria-labelledby="nutrition-topic-quiz-title" className="border-t py-6" id="nutrition-topic-quiz">
            <div className="mb-4 flex items-start gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-violet-100 font-heading text-sm text-violet-900">?</span>
              <div>
                <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">BERHENTI SEJENAK DAN INGAT KEMBALI</span>
                <h3 className="mt-1" id="nutrition-topic-quiz-title">Uji pemahaman singkat</h3>
              </div>
            </div>
            <Card className="ring-0">
              <CardContent className="p-4 sm:p-5">
                <p className="mb-4 font-medium text-foreground">{knowledgeCheck.question}</p>
                <div aria-label="Pilih satu jawaban" className="flex flex-col gap-2" role="group">
                  {knowledgeCheck.options.map((option) => {
                    const isSelected = selectedAnswer === option
                    const isCorrect = option === knowledgeCheck.answer

                    return (
                      <Button
                        aria-pressed={isSelected}
                        className={`h-auto min-h-10 justify-start whitespace-normal py-2.5 text-left ${isSelected ? isCorrect ? 'border-emerald-600 bg-emerald-50 text-emerald-900 hover:bg-emerald-100' : 'border-rose-300 bg-rose-50 text-rose-900 hover:bg-rose-100' : ''}`}
                        key={option}
                        onClick={() => setAnswerState({ topic, answer: option })}
                        variant="outline"
                      >
                        <span className="flex-1">{option}</span>
                        {isSelected && (isCorrect ? <Check /> : <RotateCcw />)}
                      </Button>
                    )
                  })}
                </div>
                {selectedAnswer && (
                  <div
                    aria-live="polite"
                    className={`mt-3 rounded-lg border p-3 text-sm leading-relaxed ${selectedAnswer === knowledgeCheck.answer ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-rose-200 bg-rose-50 text-rose-900'}`}
                  >
                    {selectedAnswer === knowledgeCheck.answer ? 'Benar. ' : 'Belum tepat. '}
                    {knowledgeCheck.explanation}
                  </div>
                )}
                {selectedAnswer && (
                  <Button className="mt-2" onClick={resetQuiz} size="sm" variant="ghost">
                    Coba lagi <ArrowRight />
                  </Button>
                )}
              </CardContent>
            </Card>
          </section>
        )}

        {glossary && (
          <details className="my-4 rounded-xl border bg-white">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
              <span className="inline-flex items-center gap-2 font-medium text-foreground"><BookOpen size={16} /> Istilah penting</span>
              <span className="text-xs text-muted-foreground">Buka glosarium</span>
            </summary>
            <dl className="divide-y border-t px-4 pb-2">
              {glossary.map((item) => (
                <div className="grid gap-1 py-3 sm:grid-cols-[190px_1fr]" key={item.term}>
                  <dt className="font-semibold text-foreground">{item.term}</dt>
                  <dd>{item.definition}</dd>
                </div>
              ))}
            </dl>
          </details>
        )}

        <aside className="my-5 flex items-start gap-3 rounded-xl border border-sky-200 bg-sky-50/70 p-4">
          <ShieldCheck className="mt-1 size-5 shrink-0 text-sky-800" />
          <p>
            <strong>Catatan kesehatan:</strong> Materi ini untuk pembelajaran umum, bukan diagnosis atau anjuran terapi individual. Kebutuhan gizi dan saran klinis perlu disesuaikan dengan kondisi masing-masing bersama tenaga kesehatan yang berkualifikasi.
          </p>
        </aside>

        <section aria-labelledby="nutrition-topic-takeaways" className="my-5 rounded-xl border border-emerald-100 bg-emerald-50/60 p-4 sm:p-5">
          <h3 className="flex items-center gap-2 text-lg" id="nutrition-topic-takeaways"><Check className="size-5 text-emerald-700" /> Poin-poin utama</h3>
          <ul className="mt-3 space-y-2">
            {lesson.takeaways.map((takeaway) => (
              <li className="flex items-start gap-2" key={takeaway}>
                <Check className="mt-1 size-4 shrink-0 text-emerald-700" />
                <span>{takeaway}</span>
              </li>
            ))}
          </ul>
        </section>

        <footer className="border-t py-6">
          <h3 className="text-lg">Bacaan lanjutan</h3>
          <p className="mb-3 mt-2 text-xs leading-relaxed">Sumber berikut dapat digunakan untuk memperdalam konsep. Materi ini tetap merupakan pengantar dan bukan pedoman klinis.</p>
          <ul className="space-y-3 text-xs leading-relaxed">
            <li>
              <a className="font-medium text-emerald-800 underline-offset-2 hover:underline" href="https://medlineplus.gov/nutrition.html" rel="noreferrer" target="_blank">
                MedlinePlus, Nutrition
              </a>
              <span> — pengenalan zat gizi dan informasi kesehatan terkait nutrisi.</span>
            </li>
            <li>
              <a className="font-medium text-emerald-800 underline-offset-2 hover:underline" href="https://www.who.int/news-room/fact-sheets/detail/healthy-diet" rel="noreferrer" target="_blank">
                Organisasi Kesehatan Dunia (WHO), Healthy diet
              </a>
              <span> — prinsip umum pola makan sehat.</span>
            </li>
          </ul>
          <Button asChild className="mt-4 h-auto p-0 text-emerald-800" variant="link">
            <a href="#nutrition-topic-objectives">Kembali ke tujuan pembelajaran <ArrowRight /></a>
          </Button>
        </footer>
      </div>
    </article>
  )
}
