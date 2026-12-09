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

type MethodologySection = {
  title: string
  paragraphs: string[]
  points?: string[]
}

type MethodologyLesson = {
  topic: string
  englishTitle: string
  introduction: string
  objectives: string[]
  analogy: string
  map: string[]
  formula?: string
  sections: MethodologySection[]
  example: string
  takeaways: string[]
  quiz: {
    question: string
    options: string[]
    answer: string
    explanation: string
  }
  glossary: { term: string; definition: string }[]
}

const lessons: MethodologyLesson[] = [
  {
    topic: 'Proses Penelitian Ilmiah',
    englishTitle: 'Scientific Research Process',
    introduction:
      'Penelitian ilmiah adalah proses terencana untuk menjawab pertanyaan dengan mengumpulkan dan menafsirkan bukti secara sistematis. Penelitian bukan sekadar mencari angka yang mendukung dugaan, melainkan merumuskan pertanyaan yang jelas, memilih metode yang sesuai, melindungi peserta, dan melaporkan hasil secara jujur.',
    objectives: [
      'Menjelaskan tahapan umum penelitian dari pertanyaan hingga penyebaran hasil.',
      'Memahami bahwa proses penelitian bersifat terstruktur tetapi dapat berulang.',
      'Mengenali pentingnya protokol, etika, dan transparansi.',
    ],
    analogy:
      'Penelitian seperti merencanakan perjalanan ke tempat yang belum dikenal. Pertanyaan penelitian adalah tujuan, tinjauan pustaka adalah peta yang sudah ada, metode adalah rute, pengumpulan data adalah perjalanan, analisis adalah membaca petunjuk, dan laporan adalah berbagi pengalaman agar orang lain dapat menilai rutenya.',
    map: ['Pertanyaan dan bukti awal', 'Protokol dan persetujuan etik', 'Data dan analisis', 'Kesimpulan dan komunikasi'],
    sections: [
      {
        title: 'Mulai dari masalah dan pengetahuan yang tersedia',
        paragraphs: [
          'Penelitian biasanya berawal dari masalah yang penting dan belum terjawab dengan baik. Tinjauan pustaka membantu mengetahui apa yang sudah dipelajari, bagaimana penelitian sebelumnya dilakukan, dan bagian mana yang masih belum pasti. Sumber bukti perlu dinilai mutunya, bukan hanya dikumpulkan sebanyak mungkin.',
          'Pertanyaan yang fokus membantu menentukan populasi, konsep atau paparan, hasil yang diminati, serta konteks. Pertanyaan dapat diperbaiki setelah peneliti memahami istilah dan bukti yang ada, tetapi perubahan penting perlu dijelaskan.',
        ],
      },
      {
        title: 'Rancang cara menjawab sebelum mengumpulkan data',
        paragraphs: [
          'Protokol penelitian menjabarkan tujuan, desain, peserta, pengukuran, prosedur, rencana analisis, tata kelola data, dan pertimbangan etika. Rencana ini mencegah keputusan besar dibuat hanya setelah peneliti melihat hasil.',
          'Desain harus sesuai pertanyaan dan layak dilakukan dengan sumber daya yang tersedia. Sebelum pengumpulan data, penelitian yang melibatkan manusia perlu ditinjau oleh komite etik sesuai ketentuan institusi dan peraturan yang berlaku.',
        ],
        points: [
          'Tentukan hasil utama dan cara mengukurnya.',
          'Buat prosedur yang cukup rinci agar tim bekerja konsisten.',
          'Rencanakan perlindungan privasi, keamanan, dan penyimpanan data.',
        ],
      },
      {
        title: 'Kumpulkan, kelola, dan analisis data',
        paragraphs: [
          'Pengumpulan data mengikuti prosedur yang telah ditetapkan, dengan pemeriksaan mutu dan dokumentasi perubahan. Data perlu dikelola dengan aman, diberi kode yang konsisten, serta diperiksa untuk nilai hilang, duplikasi, dan ketidaksesuaian.',
          'Analisis harus menjawab pertanyaan penelitian dan mengikuti jenis desain serta data. Hasil yang tidak sesuai hipotesis tetap perlu dilaporkan; analisis tambahan sebaiknya dibedakan dari analisis yang telah direncanakan.',
        ],
      },
      {
        title: 'Tafsirkan dan komunikasikan hasil',
        paragraphs: [
          'Kesimpulan mempertimbangkan besar efek, ketidakpastian, keterbatasan desain, potensi bias, dan kecocokan hasil dengan bukti lain. Nilai statistik tidak menggantikan pertimbangan klinis, sosial, atau manfaat praktis.',
          'Pelaporan yang lengkap memungkinkan pembaca memahami apa yang dilakukan, mengapa, dan apa yang masih belum diketahui. Hasil dapat disebarluaskan melalui laporan, artikel, presentasi, atau ringkasan yang mudah diakses masyarakat.',
        ],
      },
    ],
    example:
      'Tim ingin mengetahui apakah kelas edukasi gizi membantu mahasiswa memahami label makanan. Mereka meninjau literatur, menentukan mahasiswa sasaran, memilih alat ukur pemahaman, meminta persetujuan etik, menjalankan kelas, menganalisis perubahan nilai, lalu menjelaskan hasil serta keterbatasannya.',
    takeaways: [
      'Pertanyaan yang jelas menjadi dasar pilihan desain, pengukuran, dan analisis.',
      'Protokol dan tinjauan etik disiapkan sebelum pengumpulan data.',
      'Hasil harus dilaporkan transparan, termasuk ketidakpastian dan keterbatasan.',
    ],
    quiz: {
      question: 'Mengapa rencana penelitian sebaiknya dibuat sebelum hasil diketahui?',
      options: ['Agar keputusan sesuai pertanyaan dan tidak dipilih hanya setelah melihat hasil', 'Agar hasil selalu mendukung hipotesis', 'Agar peneliti tidak perlu melaporkan keterbatasan'],
      answer: 'Agar keputusan sesuai pertanyaan dan tidak dipilih hanya setelah melihat hasil',
      explanation: 'Protokol yang direncanakan sebelumnya membantu menjaga konsistensi metode dan mengurangi keputusan analisis yang dipengaruhi hasil.',
    },
    glossary: [
      { term: 'Protokol', definition: 'Dokumen yang menjelaskan tujuan, metode, prosedur, analisis, dan perlindungan peserta penelitian.' },
      { term: 'Reprodusibilitas', definition: 'Sejauh mana proses dan analisis dapat ditelusuri atau diulang menggunakan informasi yang memadai.' },
    ],
  },
  {
    topic: 'Pertanyaan Penelitian',
    englishTitle: 'Research Questions',
    introduction:
      'Pertanyaan penelitian menyatakan dengan tepat hal yang ingin diketahui. Pertanyaan yang baik cukup fokus untuk dijawab dengan data, tetapi juga penting dan relevan. Rumusan ini menjadi kompas bagi pemilihan desain, populasi, variabel, instrumen, dan analisis.',
    objectives: [
      'Menyusun pertanyaan yang jelas, spesifik, dan dapat dijawab.',
      'Mengenali ciri pertanyaan yang layak diteliti.',
      'Membedakan tujuan penelitian dengan pertanyaan penelitian.',
    ],
    analogy:
      'Pertanyaan penelitian seperti alamat tujuan pada aplikasi peta. Jika alamatnya hanya “pergi ke suatu tempat”, rute tidak dapat direncanakan. Semakin jelas tujuan, titik awal, dan batas waktunya, semakin mudah memilih rute penelitian yang sesuai.',
    map: ['Masalah yang penting', 'Bukti yang belum cukup', 'Populasi dan konsep', 'Pertanyaan yang terukur'],
    sections: [
      {
        title: 'Mulai dari masalah yang nyata',
        paragraphs: [
          'Pilih masalah berdasarkan dampaknya, relevansi bagi masyarakat atau ilmu, dan adanya ketidakpastian yang bisa dijawab. Tinjauan literatur awal membantu memastikan penelitian tidak sekadar mengulang hal yang sudah mapan tanpa alasan.',
          'Bedakan topik luas seperti “kesehatan mahasiswa” dari pertanyaan spesifik seperti “apakah durasi tidur berkaitan dengan konsentrasi belajar pada mahasiswa tahun pertama selama satu semester?”. Pertanyaan spesifik membantu menentukan siapa yang diteliti, apa yang diukur, dan kapan.',
        ],
      },
      {
        title: 'Gunakan kriteria kelayakan',
        paragraphs: [
          'Kerangka FINER dapat membantu menilai pertanyaan: feasible (layak dilakukan), interesting (menarik bagi peneliti dan pemangku kepentingan), novel (menambah pengetahuan), ethical (dapat dilakukan secara etis), dan relevant (bermanfaat). Kerangka ini adalah alat berpikir, bukan skor mekanis yang menggantikan pertimbangan.',
          'Kelayakan mencakup waktu, biaya, akses peserta, keterampilan tim, kualitas alat ukur, dan jumlah data yang mungkin diperoleh. Pertanyaan yang penting tetapi mustahil dijawab dengan sumber daya yang ada dapat dipersempit atau diubah metodenya.',
        ],
      },
      {
        title: 'Buat pertanyaan yang dapat dioperasionalkan',
        paragraphs: [
          'Jelaskan populasi, paparan atau intervensi, pembanding bila relevan, hasil, dan rentang waktu. Definisikan istilah yang berpotensi ditafsirkan berbeda, misalnya “aktivitas tinggi”, “kepatuhan”, atau “perbaikan”.',
          'Pertanyaan kuantitatif biasanya menilai frekuensi, hubungan, perbedaan, atau efek. Pertanyaan kualitatif dapat mengeksplorasi pengalaman, makna, hambatan, dan proses. Metode harus sesuai dengan jenis pengetahuan yang ingin diperoleh.',
        ],
      },
    ],
    example:
      'Topik “stres pada mahasiswa” dapat dipersempit menjadi: “Bagaimana mahasiswa tahun pertama menggambarkan faktor yang membantu mereka mengelola stres selama masa ujian?”. Ini merupakan pertanyaan pengalaman, sehingga wawancara kualitatif mungkin lebih sesuai daripada menghitung prevalensi saja.',
    takeaways: [
      'Pertanyaan penelitian menentukan arah seluruh keputusan metodologis.',
      'Pertanyaan yang fokus menyebutkan populasi, konsep atau paparan, hasil, dan konteks yang relevan.',
      'Kelayakan, etika, kepentingan, dan relevansi perlu diperiksa sejak awal.',
    ],
    quiz: {
      question: 'Manakah ciri pertanyaan penelitian yang lebih siap diteliti?',
      options: ['Topiknya sangat luas dan belum menyebut populasi', 'Variabel, populasi, dan konteksnya cukup jelas untuk menentukan metode', 'Sudah mengasumsikan hasil yang diharapkan benar'],
      answer: 'Variabel, populasi, dan konteksnya cukup jelas untuk menentukan metode',
      explanation: 'Pertanyaan yang spesifik membantu peneliti menentukan desain dan data yang diperlukan tanpa mengunci kesimpulan terlebih dahulu.',
    },
    glossary: [
      { term: 'FINER', definition: 'Kerangka untuk menilai kelayakan, daya tarik, kebaruan, etika, dan relevansi pertanyaan penelitian.' },
      { term: 'Operasionalisasi', definition: 'Menentukan bagaimana konsep abstrak akan didefinisikan dan diukur.' },
    ],
  },
  {
    topic: 'PICO / PECO',
    englishTitle: 'PICO / PECO',
    introduction:
      'PICO dan PECO adalah kerangka untuk menyusun pertanyaan penelitian kesehatan secara teratur. PICO umumnya dipakai untuk pertanyaan intervensi; PECO lebih cocok untuk pertanyaan paparan. Keduanya membantu peneliti dan pembaca melihat siapa yang diteliti, apa yang dibandingkan, hasil apa yang dinilai, dan dalam rentang waktu berapa.',
    objectives: [
      'Menjelaskan arti setiap unsur PICO dan PECO.',
      'Memilih kerangka yang sesuai dengan pertanyaan intervensi atau paparan.',
      'Mengubah topik umum menjadi pertanyaan yang lebih terarah.',
    ],
    analogy:
      'PICO/PECO seperti daftar bahan sebelum memasak. Jika satu unsur—misalnya bahan utama atau hasil yang diinginkan—tidak jelas, resep penelitian sulit diikuti. Kerangka ini membantu merapikan pertanyaan, bukan menentukan desain atau membuktikan jawaban dengan sendirinya.',
    map: ['P: Populasi', 'I/E: Intervensi atau paparan', 'C: Pembanding', 'O: Hasil (+ T: waktu)'],
    sections: [
      {
        title: 'Memahami setiap unsur',
        paragraphs: [
          'P adalah populasi atau kelompok yang menjadi fokus. I pada PICO berarti intervensi; E pada PECO berarti paparan. C adalah pembanding, seperti perawatan biasa, tanpa paparan, atau kelompok alternatif. O adalah outcome atau hasil yang diukur.',
          'Terkadang kerangka diperluas menjadi PICOT atau PECOT dengan T untuk waktu tindak lanjut atau periode yang relevan. Tidak semua pertanyaan memerlukan pembanding eksplisit atau batas waktu yang sama detailnya.',
        ],
        points: [
          'P: mahasiswa tahun pertama dengan gangguan tidur.',
          'I/E: program edukasi tidur (I) atau paparan kebisingan malam (E).',
          'C: layanan biasa atau paparan yang lebih rendah.',
          'O: kualitas tidur yang diukur dengan instrumen tervalidasi.',
        ],
      },
      {
        title: 'Kapan menggunakan PICO dan PECO?',
        paragraphs: [
          'PICO sesuai bila pertanyaan menilai intervensi yang sengaja diberikan, misalnya apakah konseling dibandingkan edukasi standar meningkatkan kepatuhan. Kerangka ini sering digunakan dalam uji klinis dan telaah bukti intervensi.',
          'PECO sesuai bila peneliti mengamati paparan yang tidak dialokasikan, seperti kebisingan, pola kerja, atau konsumsi tertentu. Paparan bisa berupa faktor risiko atau faktor pelindung; penggunaan PECO tidak berarti hubungan yang diteliti pasti kausal.',
        ],
      },
      {
        title: 'Perbaiki pertanyaan secara bertahap',
        paragraphs: [
          'Mulailah dari topik, lalu isi unsur yang relevan. Pastikan hasil dapat didefinisikan dan diukur; “kesehatan membaik” terlalu umum jika tidak dijelaskan apakah yang dimaksud gejala, kualitas hidup, tekanan darah, atau hasil lain.',
          'Jika kerangka terasa memaksa, jangan menambahkan unsur yang tidak relevan hanya demi melengkapi singkatan. Pertanyaan kualitatif atau eksploratif mungkin lebih cocok memakai kerangka lain atau rumusan terbuka.',
        ],
      },
    ],
    example:
      'PICO: Pada orang dewasa dengan tekanan darah tinggi (P), apakah konseling aktivitas fisik (I), dibandingkan edukasi standar (C), menurunkan tekanan darah sistolik (O) setelah enam bulan (T)? PECO: Pada pekerja malam (P), apakah paparan cahaya terang saat malam (E), dibandingkan paparan lebih rendah (C), berkaitan dengan kualitas tidur (O)?',
    takeaways: [
      'PICO merapikan pertanyaan intervensi; PECO merapikan pertanyaan paparan.',
      'Unsur utama adalah populasi, intervensi/paparan, pembanding, dan hasil; waktu dapat ditambahkan bila relevan.',
      'Kerangka membantu menyusun pertanyaan, tetapi tidak menggantikan pemilihan desain dan analisis.',
    ],
    quiz: {
      question: 'Kerangka mana yang umumnya lebih sesuai untuk pertanyaan tentang paparan lingkungan yang diamati?',
      options: ['PECO', 'PICO saja', 'Tidak perlu menentukan populasi atau hasil'],
      answer: 'PECO',
      explanation: 'Huruf E pada PECO mewakili exposure atau paparan, sehingga sesuai untuk pertanyaan paparan yang diamati.',
    },
    glossary: [
      { term: 'Intervensi', definition: 'Tindakan atau perlakuan yang diberikan atau ditetapkan dalam penelitian.' },
      { term: 'Outcome', definition: 'Hasil atau keadaan kesehatan yang diukur untuk menjawab pertanyaan penelitian.' },
    ],
  },
  {
    topic: 'Pengembangan Hipotesis',
    englishTitle: 'Hypothesis Development',
    introduction:
      'Hipotesis adalah pernyataan yang dapat diuji mengenai dugaan hubungan, perbedaan, atau efek. Hipotesis yang baik berasal dari pertanyaan dan teori atau bukti sebelumnya, menyebutkan variabel yang relevan, serta dapat diperiksa dengan data. Hipotesis bukan janji bahwa hasil tertentu pasti ditemukan.',
    objectives: [
      'Membedakan hipotesis nol dan hipotesis alternatif.',
      'Menyusun hipotesis yang spesifik dan dapat diuji.',
      'Memahami keterbatasan pengujian signifikansi statistik.',
    ],
    analogy:
      'Hipotesis seperti perkiraan cuaca sebelum berangkat. Perkiraan membantu menentukan apa yang perlu diamati, tetapi data cuaca nyata tetap yang menentukan apakah perkiraan didukung. Jika perkiraan tidak cocok, kita memperbarui pemahaman—bukan mengubah catatan cuaca.',
    map: ['Pertanyaan dan teori', 'Hipotesis terukur', 'Rencana pengujian', 'Bukti dan ketidakpastian'],
    sections: [
      {
        title: 'Hipotesis nol dan alternatif',
        paragraphs: [
          'Hipotesis nol (H₀) biasanya menyatakan tidak ada perbedaan atau hubungan pada parameter yang ditentukan. Hipotesis alternatif (H₁ atau Ha) menyatakan ada perbedaan atau hubungan. Bentuk persisnya bergantung pada pertanyaan dan analisis.',
          'Hipotesis dapat bersifat berarah bila dasar ilmiahnya cukup kuat untuk memprediksi arah, atau tidak berarah bila hanya menyatakan adanya perbedaan. Pemilihan arah perlu dilakukan sebelum melihat hasil, bukan setelah mengetahui kelompok mana yang lebih tinggi.',
        ],
      },
      {
        title: 'Buat hipotesis dapat diuji',
        paragraphs: [
          'Sebutkan populasi, paparan atau intervensi, hasil, dan arah hubungan bila relevan. “Tidur yang baik meningkatkan kesehatan” terlalu luas; hipotesis operasional dapat menyebut hubungan antara durasi tidur yang diukur dengan instrumen tertentu dan skor konsentrasi pada populasi serta periode yang jelas.',
          'Hipotesis statistik menautkan klaim substantif dengan parameter yang dapat dianalisis. Tetapkan hasil utama dan analisis yang direncanakan agar peneliti tidak memilih hanya hasil yang tampak signifikan.',
        ],
      },
      {
        title: 'Menafsirkan hasil uji dengan hati-hati',
        paragraphs: [
          'Nilai p bukan probabilitas bahwa hipotesis nol benar, dan bukan ukuran besar atau pentingnya efek. Hasil yang tidak signifikan tidak membuktikan bahwa efek sama sekali tidak ada; data mungkin kurang presisi atau ukuran sampel terbatas.',
          'Laporkan estimasi efek dan interval kepercayaan, serta makna praktisnya. Hipotesis membantu mengarahkan pengujian, tetapi kesimpulan tetap mempertimbangkan desain, kualitas data, asumsi, dan bukti lain.',
        ],
      },
    ],
    example:
      'Pertanyaan: apakah program istirahat terjadwal berkaitan dengan penurunan kelelahan perawat? Hipotesis alternatif dapat menyatakan bahwa skor kelelahan rata-rata setelah program lebih rendah dibanding kelompok pembanding pada akhir tindak lanjut. Skor, waktu, populasi, dan pembanding harus didefinisikan.',
    takeaways: [
      'Hipotesis menyatakan dugaan yang dapat diperiksa, bukan kepastian hasil.',
      'H₀ dan Ha harus sesuai dengan pertanyaan serta ukuran yang direncanakan.',
      'Nilai p tidak menggantikan estimasi efek, interval kepercayaan, dan relevansi praktis.',
    ],
    quiz: {
      question: 'Pernyataan mana yang benar tentang hasil tidak signifikan?',
      options: ['Selalu membuktikan tidak ada efek sama sekali', 'Tidak otomatis membuktikan tidak ada efek; presisi dan desain juga perlu dinilai', 'Membuktikan hipotesis alternatif benar'],
      answer: 'Tidak otomatis membuktikan tidak ada efek; presisi dan desain juga perlu dinilai',
      explanation: 'Hasil tidak signifikan dapat mencerminkan efek kecil, data yang tidak presisi, atau ukuran sampel yang terbatas; interpretasi memerlukan konteks.',
    },
    glossary: [
      { term: 'Hipotesis nol (H₀)', definition: 'Pernyataan acuan yang biasanya menyatakan tidak ada perbedaan atau hubungan pada parameter tertentu.' },
      { term: 'Hipotesis alternatif (Ha)', definition: 'Pernyataan yang mewakili perbedaan atau hubungan yang ingin dinilai.' },
    ],
  },
  {
    topic: 'Populasi Penelitian',
    englishTitle: 'Study Population',
    introduction:
      'Populasi penelitian adalah kelompok yang menjadi sasaran pertanyaan penelitian. Peneliti perlu membedakan populasi target yang ingin dipahami dari populasi sumber tempat peserta dapat direkrut, lalu menjelaskan siapa yang memenuhi syarat dan bagaimana hasil akan digeneralisasi.',
    objectives: [
      'Membedakan populasi target, populasi sumber, dan sampel.',
      'Menyusun kriteria inklusi dan eksklusi yang jelas.',
      'Memahami kaitan populasi dengan generalisasi dan bias seleksi.',
    ],
    analogy:
      'Jika ingin mengetahui rasa sup, satu sendok adalah sampel, panci adalah populasi yang tersedia, dan semua sup yang ingin diwakili adalah populasi target. Sendok harus diambil dengan cara yang masuk akal; mencicipi hanya bagian atas panci mungkin tidak mewakili seluruh isi.',
    map: ['Populasi target', 'Populasi sumber', 'Kriteria kelayakan', 'Sampel dan generalisasi'],
    sections: [
      {
        title: 'Target, sumber, dan sampel',
        paragraphs: [
          'Populasi target adalah kelompok yang ingin menjadi sasaran kesimpulan, misalnya seluruh mahasiswa tahun pertama di suatu negara. Populasi sumber adalah kelompok yang benar-benar dapat dijangkau selama periode penelitian, misalnya mahasiswa di tiga universitas yang berpartisipasi.',
          'Sampel adalah anggota populasi sumber yang dipilih atau direkrut. Semakin berbeda sampel dari populasi target, semakin hati-hati generalisasi harus dilakukan. Jelaskan konteks, waktu, dan jalur perekrutan agar pembaca dapat menilai kecocokan hasil.',
        ],
      },
      {
        title: 'Kriteria inklusi dan eksklusi',
        paragraphs: [
          'Kriteria inklusi menyebutkan ciri yang harus dimiliki untuk ikut; kriteria eksklusi menyebutkan kondisi yang membuat seseorang tidak disertakan. Kriteria perlu terkait tujuan atau keselamatan, diterapkan konsisten, dan tidak mempersempit populasi tanpa alasan yang kuat.',
          'Definisi seperti “dewasa”, “kasus baru”, atau “mampu memberikan persetujuan” harus dijabarkan sesuai protokol. Kriteria yang terlalu sempit dapat mengurangi keterterapan hasil atau mengecualikan kelompok yang justru penting.',
        ],
      },
      {
        title: 'Unit analisis dan unit pengamatan',
        paragraphs: [
          'Unit pengamatan adalah sumber data yang diukur, seperti individu atau rekam medis. Unit analisis adalah entitas yang dibandingkan dalam analisis; keduanya tidak selalu sama. Dalam studi sekolah, misalnya, siswa dapat diukur tetapi sekolah menjadi unit penetapan program.',
          'Jika data berkelompok—misalnya pasien dalam klinik—analisis perlu mempertimbangkan kemiripan dalam kelompok. Mengabaikan struktur tersebut dapat membuat ketidakpastian tampak lebih kecil daripada sebenarnya.',
        ],
      },
    ],
    example:
      'Peneliti ingin menilai kebiasaan tidur mahasiswa baru di sebuah provinsi. Targetnya adalah semua mahasiswa baru di provinsi tersebut, sedangkan sumbernya mungkin mahasiswa pada kampus yang memberi izin. Jika hanya satu kampus swasta ikut, keterwakilan dan batas generalisasi harus dijelaskan.',
    takeaways: [
      'Populasi target, populasi sumber, dan sampel adalah konsep berbeda.',
      'Kriteria peserta harus jelas, relevan, dan diterapkan secara konsisten.',
      'Deskripsi populasi membantu pembaca menilai kepada siapa hasil dapat diterapkan.',
    ],
    quiz: {
      question: 'Apa perbedaan utama populasi sumber dan sampel?',
      options: ['Populasi sumber adalah kelompok yang dapat dijangkau; sampel adalah bagian yang direkrut/dipilih', 'Sampel selalu lebih besar dari populasi sumber', 'Keduanya selalu berarti kelompok yang sama'],
      answer: 'Populasi sumber adalah kelompok yang dapat dijangkau; sampel adalah bagian yang direkrut/dipilih',
      explanation: 'Sampel merupakan bagian dari populasi sumber yang benar-benar diikutsertakan atau dipilih untuk penelitian.',
    },
    glossary: [
      { term: 'Populasi target', definition: 'Kelompok yang ingin menjadi sasaran kesimpulan penelitian.' },
      { term: 'Kriteria inklusi', definition: 'Syarat yang harus dipenuhi seseorang agar memenuhi kelayakan ikut penelitian.' },
    ],
  },
  {
    topic: 'Metode Sampling',
    englishTitle: 'Sampling Methods',
    introduction:
      'Sampling adalah proses memilih sebagian anggota populasi untuk diteliti. Metode pemilihan memengaruhi keterwakilan, peluang generalisasi, biaya, dan potensi bias. Sampel yang besar tidak otomatis representatif; cara peserta dipilih dan siapa yang tidak terjangkau juga penting.',
    objectives: [
      'Membedakan sampling probabilitas dan nonprobabilitas.',
      'Mengenali metode sampling yang umum dan situasi penggunaannya.',
      'Memahami peran kerangka sampel, nonrespons, dan desain bertingkat.',
    ],
    analogy:
      'Memilih sampel seperti mengambil kelereng dari kantong. Jika kantong diaduk dan setiap kelereng punya peluang terpilih yang diketahui, kita dapat memperkirakan isi kantong dengan lebih terstruktur. Jika hanya mengambil kelereng yang mudah dijangkau di bagian atas, sampel bisa berat sebelah.',
    map: ['Tentukan populasi', 'Buat kerangka sampel', 'Pilih metode', 'Rekrut dan pantau nonrespons'],
    sections: [
      {
        title: 'Sampling probabilitas',
        paragraphs: [
          'Pada sampling probabilitas, setiap anggota dalam kerangka memiliki peluang terpilih yang diketahui dan lebih besar dari nol. Sampling acak sederhana memilih secara acak; sistematis memilih setiap anggota ke-k setelah titik awal acak; stratifikasi membagi populasi ke strata lalu mengambil sampel; klaster memilih kelompok seperti sekolah atau desa.',
          'Sampling multistage menggabungkan beberapa tahap, misalnya memilih kabupaten, kemudian sekolah, lalu siswa. Desain ini dapat menghemat biaya, tetapi analisis dan ukuran sampel perlu memperhitungkan klaster serta bobot bila peluang pemilihan berbeda.',
        ],
      },
      {
        title: 'Sampling nonprobabilitas',
        paragraphs: [
          'Sampling kemudahan merekrut peserta yang mudah dijangkau; purposif memilih peserta dengan karakteristik tertentu; kuota mengisi jumlah pada kategori tertentu; snowball meminta peserta merujuk orang lain. Metode ini dapat berguna untuk penelitian kualitatif, populasi sulit dijangkau, atau studi awal.',
          'Karena peluang terpilih tidak diketahui, generalisasi statistik ke populasi luas lebih terbatas. Peneliti perlu menjelaskan jalur rekrutmen, konteks, dan alasan memilih metode tersebut.',
        ],
      },
      {
        title: 'Kerangka sampel dan nonrespons',
        paragraphs: [
          'Kerangka sampel adalah daftar atau mekanisme yang digunakan untuk memilih anggota populasi. Daftar yang tidak lengkap dapat mengecualikan kelompok tertentu; daftar duplikat dapat memberi sebagian orang peluang terpilih lebih besar.',
          'Orang yang tidak merespons mungkin berbeda dari yang ikut. Catat jumlah yang diundang, memenuhi syarat, menolak, dan menyelesaikan pengumpulan data bila memungkinkan. Tindak lanjut dan pembobotan dapat membantu pada kondisi tertentu, tetapi tidak selalu menghilangkan bias.',
        ],
      },
    ],
    example:
      'Untuk survei siswa di beberapa kabupaten, peneliti dapat memilih kabupaten, lalu sekolah, lalu siswa secara acak. Ini lebih hemat daripada mendatangi semua sekolah, tetapi siswa dari sekolah yang sama mungkin memiliki pengalaman serupa sehingga analisis harus memperhitungkan desain klaster.',
    takeaways: [
      'Sampling probabilitas memberi peluang pemilihan yang diketahui; nonprobabilitas tidak.',
      'Metode sampling dipilih berdasarkan tujuan, populasi, biaya, dan akses.',
      'Kerangka sampel, nonrespons, dan struktur klaster dapat memengaruhi hasil.',
    ],
    quiz: {
      question: 'Apa ciri sampling probabilitas?',
      options: ['Peluang pemilihan anggota diketahui berdasarkan mekanisme acak', 'Peserta selalu dipilih dari orang terdekat', 'Semua peserta harus menjadi relawan daring'],
      answer: 'Peluang pemilihan anggota diketahui berdasarkan mekanisme acak',
      explanation: 'Pada sampling probabilitas, pemilihan menggunakan mekanisme acak sehingga peluang terpilih dapat ditentukan.',
    },
    glossary: [
      { term: 'Kerangka sampel', definition: 'Daftar atau mekanisme yang menjadi dasar pemilihan peserta.' },
      { term: 'Nonrespons', definition: 'Keadaan ketika orang yang terpilih atau diundang tidak memberikan data yang direncanakan.' },
    ],
  },
  {
    topic: 'Perhitungan Ukuran Sampel',
    englishTitle: 'Sample Size Calculation',
    introduction:
      'Ukuran sampel direncanakan agar penelitian memiliki ketepatan yang memadai untuk menjawab pertanyaan. Perhitungannya bergantung pada tujuan dan desain, hasil utama, besar efek yang dianggap penting, variasi data, tingkat kesalahan yang ditoleransi, daya statistik, serta kehilangan peserta yang diperkirakan.',
    objectives: [
      'Mengenali informasi yang dibutuhkan untuk perhitungan ukuran sampel.',
      'Membedakan daya statistik dari besar efek.',
      'Memahami bahwa rumus harus sesuai dengan desain dan hasil utama.',
    ],
    analogy:
      'Ukuran sampel seperti resolusi foto. Terlalu sedikit titik membuat detail sulit dibedakan, tetapi menambah titik terus-menerus tidak otomatis membuat foto lebih bermakna. Perlu dipilih resolusi yang cukup untuk tujuan, dengan memperhitungkan kualitas alat dan kondisi pengambilan gambar.',
    map: ['Tentukan hasil utama', 'Tentukan efek dan variasi', 'Tetapkan alpha dan daya', 'Sesuaikan desain dan kehilangan'],
    formula: 'Estimasi satu proporsi pada sampel acak sederhana: n ≈ Z² × p × (1 − p) ÷ d²',
    sections: [
      {
        title: 'Komponen yang menentukan kebutuhan sampel',
        paragraphs: [
          'Perhitungan biasanya membutuhkan jenis hasil, proporsi atau rerata yang diperkirakan, besar perbedaan yang dianggap bermakna, variasi, tingkat signifikansi (alpha), dan daya statistik (power). Untuk perbandingan dua kelompok, rasio alokasi dan korelasi pengukuran juga dapat berpengaruh.',
          'Daya adalah peluang mendeteksi efek sebesar yang diasumsikan jika efek tersebut benar ada, menurut model dan asumsi perhitungan. Sampel yang lebih besar umumnya meningkatkan presisi dan daya, tetapi bukan pengganti desain baik atau pengukuran akurat.',
        ],
      },
      {
        title: 'Contoh rumus untuk satu proporsi',
        paragraphs: [
          'Untuk memperkirakan satu proporsi pada populasi besar dengan sampling acak sederhana, pendekatan umum menggunakan n ≈ Z² × p × (1 − p) ÷ d². Z bergantung tingkat kepercayaan, p adalah perkiraan proporsi, dan d adalah setengah lebar kesalahan absolut yang ditoleransi.',
          'Sebagai contoh pendidikan, gunakan tingkat kepercayaan 95% (Z≈1,96), p=0,50, dan d=0,05. Hasilnya sekitar 384,2 sehingga dibulatkan ke atas menjadi 385 peserta sebelum penyesuaian. Nilai ini bukan rekomendasi universal.',
        ],
        points: [
          'Jika p belum diketahui, 0,50 sering memberi kebutuhan sampel konservatif untuk rumus proporsi sederhana.',
          'Populasi terbatas dapat memerlukan koreksi populasi hingga.',
          'Sampling klaster dapat memerlukan pengali design effect.',
          'Tambahkan cadangan untuk nonrespons atau kehilangan tindak lanjut berdasarkan perkiraan yang masuk akal.',
        ],
      },
      {
        title: 'Jangan gunakan rumus tanpa mencocokkan desain',
        paragraphs: [
          'Rumus untuk prevalensi berbeda dari rumus untuk membandingkan dua rerata, dua proporsi, analisis survival, atau model multivariabel. Studi berpasangan, klaster, pengukuran berulang, dan desain bertingkat juga memerlukan asumsi khusus.',
          'Besarnya efek yang diharapkan sebaiknya berdasarkan bukti atau pertimbangan bermakna secara praktis, bukan dipilih agar sampel tampak mudah dicapai. Jelaskan semua asumsi dan gunakan kalkulator atau konsultasi statistik yang sesuai dengan rancangan.',
        ],
      },
      {
        title: 'Sampel terlalu kecil atau terlalu besar',
        paragraphs: [
          'Sampel terlalu kecil dapat menghasilkan estimasi tidak presisi dan gagal mendeteksi efek yang relevan. Sampel sangat besar dapat membuat perbedaan yang amat kecil tampak signifikan secara statistik, sekaligus menggunakan sumber daya peserta tanpa manfaat yang sepadan.',
          'Ukuran sampel bukan satu-satunya pertimbangan etik, tetapi melibatkan manusia dalam studi yang tidak mampu menjawab pertanyaan juga menimbulkan persoalan etis. Rencana harus menyeimbangkan ketepatan, risiko, biaya, dan nilai ilmiah.',
        ],
      },
    ],
    example:
      'Dengan contoh proporsi di atas, p=0,50, Z=1,96, dan d=0,05 menghasilkan n≈385. Jika penelitian memakai klaster, memiliki nonrespons, atau membandingkan beberapa kelompok, angka akhir harus disesuaikan; jangan langsung memakai 385 sebagai target semua penelitian.',
    takeaways: [
      'Ukuran sampel bergantung pada pertanyaan, desain, hasil utama, efek, variasi, alpha, dan power.',
      'Rumus proporsi sederhana hanya berlaku pada asumsi tertentu.',
      'Penyesuaian klaster, populasi terbatas, dan kehilangan peserta perlu dipertimbangkan.',
    ],
    quiz: {
      question: 'Apa arti daya statistik (power) secara sederhana?',
      options: ['Peluang mendeteksi efek yang diasumsikan bila efek itu benar ada', 'Peluang bahwa hipotesis penelitian pasti benar', 'Persentase peserta yang bersedia ikut'],
      answer: 'Peluang mendeteksi efek yang diasumsikan bila efek itu benar ada',
      explanation: 'Power berkaitan dengan kemampuan rancangan dan ukuran sampel mendeteksi efek tertentu di bawah asumsi analisis.',
    },
    glossary: [
      { term: 'Daya statistik', definition: 'Peluang mendeteksi efek sebesar yang ditentukan bila efek tersebut benar ada, berdasarkan asumsi model.' },
      { term: 'Design effect', definition: 'Faktor penyesuaian kebutuhan sampel akibat desain seperti sampling klaster.' },
    ],
  },
  {
    topic: 'Variabel Independen',
    englishTitle: 'Independent Variables',
    introduction:
      'Variabel independen adalah variabel yang digunakan untuk menjelaskan, membandingkan, atau memprediksi variasi hasil. Dalam penelitian intervensi, variabel ini sering berupa perlakuan yang ditetapkan; dalam penelitian observasional, istilah paparan atau prediktor sering lebih tepat. Nama “independen” sendiri tidak membuktikan bahwa variabel menyebabkan hasil.',
    objectives: [
      'Mengenali peran variabel independen, paparan, dan prediktor.',
      'Mendefinisikan cara pengukuran dan kategorisasi variabel.',
      'Menghindari tafsir kausal hanya berdasarkan nama variabel.',
    ],
    analogy:
      'Dalam percobaan tanaman, jumlah cahaya yang diberikan adalah faktor yang diubah atau diamati, sedangkan pertumbuhan tanaman adalah hasil. Cahaya menjadi variabel penjelas dalam rancangan itu. Tetapi jika tanaman berbeda jenis dan jenis tanaman tidak diperhatikan, perbandingan cahaya bisa menyesatkan.',
    map: ['Konsep/paparan', 'Definisi operasional', 'Skala dan kategori', 'Pencatatan dan pemeriksaan'],
    sections: [
      {
        title: 'Peran variabel dalam pertanyaan',
        paragraphs: [
          'Variabel independen dapat berupa paparan lingkungan, kebiasaan, karakteristik sosial, intervensi, atau skor psikologis. Peneliti menentukan apakah variabel diperlakukan sebagai kategori, urutan, atau angka kontinu berdasarkan makna dan rencana analisis.',
          'Pada studi observasional, “paparan” lebih netral daripada “penyebab” sebelum bukti kausal dinilai. Prediktor dapat membantu memprediksi hasil tanpa ditafsirkan sebagai faktor penyebab.',
        ],
      },
      {
        title: 'Buat definisi operasional yang jelas',
        paragraphs: [
          'Jelaskan apa yang diukur, alat atau sumber datanya, satuan, waktu pengukuran, dan aturan kategorisasi. Contoh “aktivitas fisik tinggi” belum jelas sebelum peneliti menyebut instrumen, ambang, dan periode rujukan.',
          'Hindari membagi angka kontinu menjadi kategori tanpa alasan karena informasi dapat hilang dan hasil bergantung pada titik potong. Jika kategori diperlukan, gunakan definisi yang memiliki dasar substantif dan jelaskan alasannya.',
        ],
      },
      {
        title: 'Kualitas pengukuran dan pengodean',
        paragraphs: [
          'Pastikan nilai yang lebih tinggi memiliki makna konsisten, data hilang diberi kode yang jelas, dan kategori acuan ditentukan. Periksa rentang, nilai yang tidak mungkin, dan kesesuaian dengan formulir sumber.',
          'Pengukuran berulang dapat berubah dari waktu ke waktu. Tentukan apakah paparan diukur sekali, sebagai rata-rata, atau sebagai perubahan, sesuai pertanyaan penelitian.',
        ],
      },
    ],
    example:
      'Penelitian tidur dan konsentrasi dapat mengukur durasi tidur dengan jurnal tujuh hari. Variabel independennya adalah rata-rata jam tidur per malam, yang dapat dianalisis sebagai angka kontinu. Mengubahnya menjadi “cukup/kurang” memerlukan ambang yang dijelaskan dan dapat mengurangi detail.',
    takeaways: [
      'Variabel independen menjelaskan atau membandingkan variasi hasil; istilahnya tidak otomatis berarti sebab.',
      'Definisikan alat ukur, satuan, waktu, dan kategorisasi.',
      'Jaga konsistensi kode, kategori acuan, serta penanganan data hilang.',
    ],
    quiz: {
      question: 'Apakah label “variabel independen” membuktikan bahwa variabel tersebut menyebabkan hasil?',
      options: ['Ya, selalu', 'Tidak; kesimpulan sebab membutuhkan desain dan bukti tambahan', 'Ya, jika variabelnya berupa angka'],
      answer: 'Tidak; kesimpulan sebab membutuhkan desain dan bukti tambahan',
      explanation: 'Nama variabel menggambarkan peran dalam analisis, bukan jaminan hubungan sebab-akibat.',
    },
    glossary: [
      { term: 'Definisi operasional', definition: 'Aturan konkret mengenai bagaimana variabel didefinisikan dan diukur.' },
      { term: 'Variabel kontinu', definition: 'Variabel numerik yang dapat memiliki banyak nilai dalam suatu rentang.' },
    ],
  },
  {
    topic: 'Variabel Dependen',
    englishTitle: 'Dependent Variables',
    introduction:
      'Variabel dependen adalah hasil atau outcome yang ingin dijelaskan, dibandingkan, atau diprediksi. Pemilihan hasil utama yang tepat menentukan pengukuran, waktu tindak lanjut, ukuran sampel, dan analisis. Hasil sebaiknya relevan, terdefinisi jelas, dan diukur dengan cara yang konsisten.',
    objectives: [
      'Membedakan hasil utama dan hasil sekunder.',
      'Menentukan definisi operasional, skala, dan waktu pengukuran outcome.',
      'Memahami dampak salah klasifikasi dan banyaknya hasil.',
    ],
    analogy:
      'Jika penelitian adalah resep untuk melihat apakah cara belajar membantu, nilai ujian bisa menjadi salah satu hasil. Tetapi nilai ujian bukan satu-satunya gambaran belajar: pemahaman, retensi, dan stres juga penting. Hasil harus dipilih sesuai pertanyaan, bukan hanya karena paling mudah dihitung.',
    map: ['Tentukan outcome', 'Pilih definisi dan instrumen', 'Tetapkan waktu', 'Rencanakan analisis dan pelaporan'],
    sections: [
      {
        title: 'Pilih hasil yang bermakna',
        paragraphs: [
          'Outcome dapat berupa kejadian ya/tidak, jumlah kejadian, waktu sampai kejadian, skor kontinu, atau kategori berurutan. Pilih hasil yang menjawab pertanyaan dan bermakna bagi pasien, masyarakat, atau ilmu.',
          'Tentukan outcome primer sebelum analisis. Outcome sekunder dapat memberi informasi tambahan, tetapi banyak pengujian meningkatkan peluang menemukan hasil positif secara kebetulan. Jelaskan rencana dan cara menafsirkan analisis tambahan.',
        ],
      },
      {
        title: 'Definisi, alat, dan waktu pengukuran',
        paragraphs: [
          'Nyatakan kriteria hasil secara operasional: siapa yang dikategorikan mengalami kejadian, alat atau pemeriksaan apa yang digunakan, siapa yang menilai, serta kapan pengukuran dilakukan. Instrumen tervalidasi dapat meningkatkan konsistensi, tetapi tetap perlu sesuai bahasa dan populasi.',
          'Waktu pengukuran harus sesuai proses yang dipelajari. Hasil terlalu dini mungkin belum berubah; tindak lanjut terlalu lama dapat meningkatkan kehilangan peserta atau kejadian lain yang memengaruhi interpretasi.',
        ],
      },
      {
        title: 'Kurangi kesalahan dan bias pengukuran',
        paragraphs: [
          'Gunakan prosedur yang sama pada semua kelompok. Jika mungkin, penilai outcome tidak mengetahui paparan atau alokasi intervensi agar harapan penilai tidak memengaruhi klasifikasi. Catat alat, pelatihan, dan penanganan hasil yang tidak dapat diukur.',
          'Hasil pengganti (surrogate) seperti biomarker dapat berguna, tetapi perubahan biomarker belum tentu berarti manfaat klinis yang dirasakan pasien. Jelaskan jarak antara outcome yang diukur dan manfaat yang ingin disimpulkan.',
        ],
      },
    ],
    example:
      'Untuk menguji program pencegahan jatuh, peneliti dapat menetapkan jumlah jatuh yang tercatat selama enam bulan sebagai outcome utama dan kualitas hidup sebagai outcome sekunder. Definisi jatuh, metode pencatatan, dan periode pemantauan dibuat sama pada semua kelompok.',
    takeaways: [
      'Outcome adalah hasil yang ingin dijelaskan dan harus sejalan dengan pertanyaan.',
      'Tetapkan hasil utama, definisi, instrumen, penilai, dan waktu pengukuran.',
      'Hasil pengganti dan banyaknya pengujian perlu ditafsirkan hati-hati.',
    ],
    quiz: {
      question: 'Mengapa outcome primer sebaiknya ditentukan sebelum analisis?',
      options: ['Untuk mengurangi pemilihan hasil setelah melihat data dan memperjelas fokus', 'Agar hasil selalu signifikan', 'Agar outcome sekunder tidak boleh dilaporkan'],
      answer: 'Untuk mengurangi pemilihan hasil setelah melihat data dan memperjelas fokus',
      explanation: 'Penetapan sebelumnya memperjelas pertanyaan utama dan mengurangi risiko hanya menonjolkan hasil yang kebetulan mendukung dugaan.',
    },
    glossary: [
      { term: 'Outcome primer', definition: 'Hasil utama yang menjadi fokus untuk menjawab tujuan pokok penelitian.' },
      { term: 'Outcome pengganti', definition: 'Ukuran tidak langsung yang digunakan sebagai pengganti hasil klinis atau manfaat yang lebih penting.' },
    ],
  },
  {
    topic: 'Kovariat',
    englishTitle: 'Covariates',
    introduction:
      'Kovariat adalah variabel tambahan yang dimasukkan dalam deskripsi atau analisis bersama variabel utama. Kovariat dapat membantu menjelaskan variasi, meningkatkan presisi, atau mengendalikan perancu—tetapi tidak semua variabel tambahan harus disesuaikan. Pemilihannya perlu didasarkan pada pertanyaan dan pemahaman hubungan antarvariabel.',
    objectives: [
      'Menjelaskan apa yang dimaksud kovariat.',
      'Membedakan kovariat perancu dari mediator atau variabel yang tidak perlu disesuaikan.',
      'Memahami risiko penyesuaian berlebihan dan kualitas pengukuran kovariat.',
    ],
    analogy:
      'Saat membandingkan waktu lari dua kelompok, kondisi lintasan dapat menjadi informasi tambahan yang membantu menafsirkan hasil. Namun, jika kita “mengendalikan” sesuatu yang justru merupakan bagian dari cara latihan bekerja, kita bisa menghapus sebagian efek yang ingin diukur. Menambah informasi bukan berarti semua kolom harus dimasukkan ke model.',
    map: ['Tentukan estimasi yang dicari', 'Gambar hubungan variabel', 'Pilih kovariat beralasan', 'Periksa asumsi model'],
    sections: [
      {
        title: 'Kapan kovariat berguna?',
        paragraphs: [
          'Kovariat dapat digunakan untuk penyesuaian perancu, meningkatkan presisi, menangani desain stratifikasi, atau menggambarkan karakteristik peserta. Contoh potensial meliputi usia, tingkat pendidikan, atau kondisi kesehatan awal—tergantung pertanyaan dan hubungan kausal yang masuk akal.',
          'Kovariat yang dipilih tanpa alasan dapat membuat model sulit ditafsirkan, menurunkan presisi, atau menciptakan bias. Keputusan sebaiknya mengikuti protokol, pengetahuan bidang, dan diagram hubungan variabel bila relevan.',
        ],
      },
      {
        title: 'Perancu, mediator, dan collider',
        paragraphs: [
          'Perancu dapat menjadi penjelasan alternatif bagi hubungan paparan dan hasil. Mediator berada pada jalur yang meneruskan sebagian efek paparan ke hasil; menyesuaikannya dapat mengubah estimasi dari efek total menjadi efek langsung.',
          'Collider adalah variabel yang dipengaruhi oleh dua variabel lain. Mengondisikan atau menyesuaikan collider dapat membuka hubungan semu di antara penyebabnya. Karena itu, penyesuaian statistik memerlukan pemahaman kausal, bukan hanya daftar kovariat yang tersedia.',
        ],
      },
      {
        title: 'Pengukuran dan spesifikasi model',
        paragraphs: [
          'Kovariat yang diukur dengan buruk mungkin tidak mengendalikan perancu secara memadai. Tentukan waktu pengukuran, satuan, kategori, bentuk hubungan dengan outcome, dan penanganan nilai hilang.',
          'Jumlah kovariat perlu seimbang dengan ukuran sampel dan rancangan. Periksa kolinearitas, asumsi model, serta apakah hasil berubah dalam analisis sensitivitas yang masuk akal.',
        ],
      },
    ],
    example:
      'Dalam studi paparan polusi dan fungsi paru, usia mungkin perlu dipertimbangkan karena berkaitan dengan paparan pekerjaan dan fungsi paru. Namun, peneliti perlu menilai kapan usia diukur dan variabel lain apa yang berada pada jalur kausal sebelum memutuskan penyesuaian.',
    takeaways: [
      'Kovariat adalah variabel tambahan, tetapi perannya bergantung pada pertanyaan.',
      'Perancu berbeda dari mediator dan collider; penyesuaian yang keliru dapat menambah bias.',
      'Pilih kovariat dengan alasan substantif dan ukur secara memadai.',
    ],
    quiz: {
      question: 'Mengapa semua variabel yang tersedia tidak otomatis dimasukkan sebagai kovariat?',
      options: ['Karena penyesuaian yang tidak tepat dapat menambah bias atau mengubah efek yang diestimasi', 'Karena model tidak boleh memiliki variabel', 'Karena kovariat selalu tidak berguna'],
      answer: 'Karena penyesuaian yang tidak tepat dapat menambah bias atau mengubah efek yang diestimasi',
      explanation: 'Mediator, collider, atau variabel yang dipilih tanpa dasar dapat menimbulkan interpretasi keliru atau bias.',
    },
    glossary: [
      { term: 'Kovariat', definition: 'Variabel tambahan yang dipertimbangkan dalam analisis atau model bersama variabel utama.' },
      { term: 'Collider', definition: 'Variabel yang dipengaruhi oleh dua variabel lain; mengondisikannya dapat membuka asosiasi semu.' },
    ],
  },
  {
    topic: 'Perancangan Kuesioner',
    englishTitle: 'Questionnaire Design',
    introduction:
      'Kuesioner adalah alat untuk mengumpulkan jawaban terstruktur mengenai pengetahuan, pengalaman, perilaku, atau karakteristik. Kuesioner yang baik dimulai dari tujuan pengukuran, menggunakan pertanyaan yang dipahami responden, menyediakan pilihan jawaban yang sesuai, dan diuji sebelum digunakan luas.',
    objectives: [
      'Menulis pertanyaan yang jelas, netral, dan sesuai dengan konsep.',
      'Memilih periode ingatan dan pilihan jawaban yang tepat.',
      'Memahami uji coba, validitas, reliabilitas, dan perlindungan data.',
    ],
    analogy:
      'Kuesioner seperti alat ukur panjang. Penggaris yang bengkok akan memberi angka dengan rapi tetapi salah. Pertanyaan yang terdengar jelas bagi peneliti belum tentu dipahami responden dengan cara yang sama; karena itu alat perlu diuji pada orang yang akan menggunakannya.',
    map: ['Tentukan konstruk', 'Tulis dan susun item', 'Uji pemahaman dan alur', 'Evaluasi mutu dan revisi'],
    sections: [
      {
        title: 'Mulai dari tujuan dan konstruk',
        paragraphs: [
          'Tentukan informasi apa yang benar-benar diperlukan dan bagaimana setiap item akan digunakan. Konsep abstrak seperti stres, kepuasan, atau aktivitas fisik perlu diuraikan menjadi dimensi yang dapat ditanyakan atau diukur.',
          'Gunakan instrumen yang sudah tervalidasi bila sesuai dan periksa izin penggunaan. Adaptasi bahasa atau budaya dapat mengubah makna, sehingga terjemahan perlu ditinjau dan diuji, bukan hanya diterjemahkan kata demi kata.',
        ],
      },
      {
        title: 'Tulis pertanyaan yang mudah dijawab',
        paragraphs: [
          'Gunakan bahasa sederhana, satu gagasan per pertanyaan, hindari istilah teknis yang tidak dijelaskan, pertanyaan menggiring, serta pertanyaan ganda seperti “Apakah layanan cepat dan ramah?”. Pastikan responden memiliki informasi yang dibutuhkan untuk menjawab.',
          'Tentukan periode ingatan yang realistis dan sesuai konsep, misalnya tujuh hari terakhir atau satu bulan terakhir. Periode yang terlalu panjang dapat meningkatkan lupa; periode yang terlalu singkat mungkin tidak menangkap kebiasaan.',
        ],
        points: [
          'Pilihan jawaban saling jelas dan mencakup kemungkinan yang relevan.',
          'Sediakan “tidak tahu” atau “tidak berlaku” bila memang sesuai.',
          'Periksa apakah skala jawaban konsisten arahnya.',
        ],
      },
      {
        title: 'Susun urutan dan alur kuesioner',
        paragraphs: [
          'Mulai dengan petunjuk dan pertanyaan yang mudah, kelompokkan topik, dan tempatkan pertanyaan sensitif setelah kepercayaan terbentuk bila sesuai. Gunakan logika lompatan agar responden tidak menjawab pertanyaan yang tidak relevan.',
          'Panjang kuesioner memengaruhi kelelahan dan kualitas jawaban. Uji waktu pengisian serta aksesibilitas pada perangkat dan kebutuhan responden yang beragam.',
        ],
      },
      {
        title: 'Uji coba dan evaluasi kualitas',
        paragraphs: [
          'Wawancara kognitif dapat membantu mengetahui bagaimana responden memahami pertanyaan, mengingat informasi, memilih jawaban, dan menggunakan kategori. Pilot kecil dapat menemukan masalah alur, istilah, dan beban waktu sebelum pelaksanaan utama.',
          'Validitas menilai apakah instrumen mengukur konsep yang dimaksud; reliabilitas menilai konsistensi pengukuran dalam kondisi yang sesuai. Instrumen yang konsisten belum tentu valid, sehingga kedua hal ini perlu dibedakan.',
        ],
      },
    ],
    example:
      'Pertanyaan “Apakah Anda sering berolahraga?” terlalu kabur karena “sering” dan “olahraga” dapat ditafsirkan berbeda. Versi lebih terukur: “Dalam tujuh hari terakhir, pada berapa hari Anda berjalan cepat setidaknya 10 menit tanpa berhenti?” Pertanyaan tersebut tetap perlu diuji agar sesuai tujuan dan populasi.',
    takeaways: [
      'Setiap item harus punya tujuan dan mengukur konsep yang jelas.',
      'Pertanyaan netral, periode ingatan sesuai, dan pilihan jawaban yang memadai meningkatkan mutu respons.',
      'Uji kognitif, pilot, validitas, dan reliabilitas adalah bagian penting pengembangan instrumen.',
    ],
    quiz: {
      question: 'Apa kelemahan pertanyaan “Apakah layanan cepat dan ramah?”',
      options: ['Memuat dua gagasan dalam satu pertanyaan', 'Terlalu netral', 'Tidak memiliki kata kerja'],
      answer: 'Memuat dua gagasan dalam satu pertanyaan',
      explanation: 'Responden bisa menilai layanan cepat tetapi tidak ramah, atau sebaliknya. Dua gagasan sebaiknya ditanyakan secara terpisah.',
    },
    glossary: [
      { term: 'Validitas', definition: 'Sejauh mana instrumen mengukur konsep yang memang ingin diukur.' },
      { term: 'Reliabilitas', definition: 'Konsistensi hasil pengukuran dalam kondisi yang sebanding.' },
    ],
  },
  {
    topic: 'Etika Penelitian',
    englishTitle: 'Research Ethics',
    introduction:
      'Etika penelitian melindungi hak, keselamatan, martabat, dan kesejahteraan peserta sekaligus menjaga kepercayaan publik terhadap ilmu. Penelitian yang bernilai tetap dapat merugikan bila peserta tidak memahami keterlibatannya, risiko tidak dikelola, atau data pribadi ditangani dengan ceroboh.',
    objectives: [
      'Menjelaskan prinsip penghormatan terhadap peserta, manfaat, dan keadilan.',
      'Memahami persetujuan setelah penjelasan, privasi, dan pengelolaan risiko.',
      'Mengetahui peran komite etik dan integritas penelitian.',
    ],
    analogy:
      'Etika penelitian seperti aturan keselamatan saat membangun jembatan. Tujuannya bukan menghambat pekerjaan, melainkan memastikan orang yang menggunakan atau terlibat tidak menanggung risiko yang tidak perlu. Pemeriksaan dilakukan sebelum, selama, dan setelah pekerjaan, bukan hanya saat dokumen disetujui.',
    map: ['Nilai ilmiah dan risiko', 'Tinjauan independen', 'Persetujuan dan perlindungan', 'Pemantauan dan pelaporan jujur'],
    sections: [
      {
        title: 'Prinsip utama perlindungan manusia',
        paragraphs: [
          'Penghormatan terhadap individu berarti peserta diberi informasi dan ruang untuk memutuskan secara sukarela. Prinsip manfaat dan tidak merugikan mendorong peneliti memaksimalkan manfaat yang masuk akal dan mengurangi risiko. Keadilan menuntut pemilihan peserta serta pembagian manfaat dan beban yang wajar.',
          'Prinsip ini membantu menilai desain, perekrutan, persetujuan, pengumpulan data, dan penyebaran hasil. Perlindungan tidak berhenti setelah formulir persetujuan ditandatangani.',
        ],
      },
      {
        title: 'Persetujuan setelah penjelasan',
        paragraphs: [
          'Calon peserta perlu mendapat informasi yang mudah dipahami tentang tujuan, prosedur, durasi, risiko, manfaat yang mungkin, alternatif, kerahasiaan, kontak peneliti, dan hak untuk menolak atau berhenti tanpa hukuman yang tidak semestinya. Persetujuan harus diberikan secara sukarela dan dapat ditarik sesuai ketentuan.',
          'Persetujuan adalah proses komunikasi, bukan sekadar tanda tangan. Untuk anak atau orang yang membutuhkan dukungan pengambilan keputusan, prosedur izin wali dan persetujuan peserta mengikuti aturan etik dan hukum yang berlaku.',
        ],
      },
      {
        title: 'Risiko, privasi, dan keamanan data',
        paragraphs: [
          'Risiko dapat bersifat fisik, psikologis, sosial, ekonomi, atau terkait privasi. Peneliti perlu menilai kemungkinan dan tingkat dampak, mengurangi risiko yang dapat dicegah, menjelaskan risiko sisa, serta menyiapkan prosedur jika masalah muncul.',
          'Kerahasiaan berarti membatasi akses dan penggunaan data sesuai tujuan; anonimitas berarti identitas tidak dikumpulkan atau tidak dapat dihubungkan kembali. Data berkode masih dapat diidentifikasi bila kunci penghubung disimpan, sehingga harus dilindungi dengan akses terbatas, penyimpanan aman, dan jadwal retensi yang jelas.',
        ],
      },
      {
        title: 'Tinjauan etik dan integritas ilmiah',
        paragraphs: [
          'Komite etik penelitian menilai protokol secara independen sebelum penelitian yang memerlukan tinjauan dimulai. Peneliti tetap bertanggung jawab melaporkan perubahan, kejadian tidak diharapkan, dan informasi baru sesuai prosedur institusi.',
          'Integritas ilmiah melarang fabrikasi data, falsifikasi, plagiarisme, dan pelaporan yang menyesatkan. Konflik kepentingan perlu diungkapkan; kontribusi penulis harus wajar; hasil negatif dan keterbatasan tidak boleh disembunyikan.',
        ],
      },
    ],
    example:
      'Dalam survei kesehatan mental mahasiswa, peneliti menjelaskan bahwa pertanyaan bersifat pribadi, partisipasi sukarela, data disimpan berkode dengan akses terbatas, dan peserta dapat melewati pertanyaan atau berhenti sesuai protokol. Tim juga menyiapkan informasi bantuan bila pertanyaan menimbulkan ketidaknyamanan.',
    takeaways: [
      'Etika melindungi hak, keselamatan, privasi, dan martabat peserta.',
      'Persetujuan adalah proses sukarela yang membutuhkan penjelasan yang dapat dipahami.',
      'Tinjauan komite etik, keamanan data, dan integritas pelaporan sama-sama penting.',
    ],
    quiz: {
      question: 'Apa yang paling tepat menggambarkan persetujuan setelah penjelasan?',
      options: ['Tanda tangan yang membuat peserta tidak boleh berhenti', 'Proses sukarela agar peserta memahami penelitian dan dapat memutuskan', 'Izin yang hanya diperlukan setelah data dikumpulkan'],
      answer: 'Proses sukarela agar peserta memahami penelitian dan dapat memutuskan',
      explanation: 'Persetujuan adalah proses komunikasi dan keputusan sukarela; peserta tetap memiliki hak sesuai protokol untuk menolak atau berhenti.',
    },
    glossary: [
      { term: 'Persetujuan setelah penjelasan', definition: 'Persetujuan sukarela setelah calon peserta memahami informasi penting penelitian.' },
      { term: 'Kerahasiaan', definition: 'Perlindungan informasi peserta dari akses atau penggunaan yang tidak berwenang.' },
    ],
  },
]

type ResearchMethodologyTopicLessonProps = {
  topic: string
}

export default function ResearchMethodologyTopicLesson({ topic }: ResearchMethodologyTopicLessonProps) {
  const lesson = lessons.find((item) => item.topic === topic)
  const [answerState, setAnswerState] = useState<{ topic: string; answer: string } | null>(null)

  if (!lesson) return null

  const selectedAnswer = answerState?.topic === topic ? answerState.answer : null

  return (
    <article aria-labelledby="methodology-lesson-title" className="text-foreground">
      <header className="border-b pb-6">
        <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
          <Badge className="gap-1.5 bg-violet-100 text-[10px] font-bold tracking-wide text-violet-900" variant="secondary">
            <Sparkles size={13} /> MATERI METODOLOGI PENELITIAN
          </Badge>
          <span className="inline-flex items-center gap-1"><Clock3 size={14} /> 12–15 menit</span>
          <span className="inline-flex items-center gap-1"><BookOpen size={14} /> Konsep inti</span>
        </div>
        <h2 className="font-heading text-3xl font-normal leading-tight text-emerald-950 sm:text-4xl" id="methodology-lesson-title">
          {topic}
        </h2>
        <p className="mt-2 text-xs font-medium text-violet-800">{lesson.englishTitle}</p>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">{lesson.introduction}</p>
        <nav aria-label="Bagian materi" className="mt-5 flex flex-wrap gap-2">
          <a className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-violet-200 hover:bg-violet-50 hover:text-violet-900" href="#methodology-objectives">Tujuan pembelajaran</a>
          {lesson.sections.map((section, index) => (
            <a
              className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-violet-200 hover:bg-violet-50 hover:text-violet-900"
              href={`#methodology-section-${index}`}
              key={section.title}
            >
              {section.title}
            </a>
          ))}
          <a className="rounded-full border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-violet-200 hover:bg-violet-50 hover:text-violet-900" href="#methodology-quiz">Uji pemahaman</a>
        </nav>
      </header>

      <div className="mx-auto max-w-4xl pt-2 text-sm leading-7 text-muted-foreground [&_strong]:font-semibold [&_strong]:text-foreground [&_h3]:font-heading [&_h3]:text-xl [&_h3]:font-normal [&_h3]:leading-tight [&_h3]:text-foreground">
        <section aria-labelledby="methodology-objectives-title" className="py-6" id="methodology-objectives">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-violet-100 font-heading text-sm text-violet-900">01</span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">MULAI DARI GAMBARAN UMUM</span>
              <h3 className="mt-1" id="methodology-objectives-title">Tujuan pembelajaran</h3>
            </div>
          </div>
          <Card className="border-violet-100 bg-violet-50/40 ring-0">
            <CardContent className="p-4 sm:p-5">
              <p className="mb-3">Setelah mempelajari materi ini, Anda diharapkan mampu:</p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {lesson.objectives.map((objective) => (
                  <li className="flex items-start gap-2 rounded-lg border border-violet-100 bg-white p-3" key={objective}>
                    <Check className="mt-1 size-4 shrink-0 text-violet-700" />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        <section aria-label="Peta konsep" className="border-t py-6">
          <div className="mb-4 flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-lg bg-sky-100 text-sky-800"><Target size={18} /></span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">LIHAT HUBUNGAN ANTARKONSEP</span>
              <h3 className="mt-1">Peta konsep</h3>
            </div>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {lesson.map.map((step, index) => (
              <div className="flex items-start gap-3 rounded-xl border bg-white p-3" key={step}>
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-violet-100 font-mono text-[10px] font-semibold text-violet-900">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-sm font-medium leading-snug text-foreground">{step}</span>
              </div>
            ))}
          </div>
          {lesson.formula && (
            <div className="mt-3 rounded-xl border border-sky-200 bg-sky-50/70 p-4">
              <strong className="block text-sm text-sky-950">Rumus ringkas</strong>
              <p className="mt-1 font-mono text-xs leading-relaxed text-sky-950">{lesson.formula}</p>
            </div>
          )}
          {topic === 'Perhitungan Ukuran Sampel' && (
            <div className="mt-3 rounded-xl border border-violet-200 bg-violet-50/50 p-4">
              <strong className="block text-sm text-violet-950">Contoh hitungan ilustratif</strong>
              <div className="mt-3 grid gap-2 sm:grid-cols-4">
                {[
                  ['Tingkat kepercayaan', '95% (Z ≈ 1,96)'],
                  ['Perkiraan proporsi', 'p = 0,50'],
                  ['Batas kesalahan', 'd = 0,05'],
                  ['Hasil pendekatan', 'n ≈ 385'],
                ].map(([label, value]) => (
                  <div className="rounded-lg border bg-white p-3" key={label}>
                    <span className="block text-[10px] text-muted-foreground">{label}</span>
                    <strong className="mt-1 block text-sm text-violet-950">{value}</strong>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                Ini hanya contoh untuk estimasi satu proporsi dengan asumsi sampling acak sederhana dan populasi besar; bukan target universal untuk semua penelitian.
              </p>
            </div>
          )}
        </section>

        <aside className="my-2 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-amber-950">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-800"><Lightbulb size={18} /></span>
          <div>
            <strong className="block text-sm">Analogi sederhana</strong>
            <p className="mt-1">{lesson.analogy}</p>
          </div>
        </aside>

        {lesson.sections.map((section, index) => (
          <section aria-labelledby={`methodology-section-heading-${index}`} className="border-t py-6" id={`methodology-section-${index}`} key={section.title}>
            <div className="mb-4 flex items-start gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-violet-100 font-heading text-sm text-violet-900">{String(index + 2).padStart(2, '0')}</span>
              <div>
                <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">PELAJARI KONSEP</span>
                <h3 className="mt-1" id={`methodology-section-heading-${index}`}>{section.title}</h3>
              </div>
            </div>
            <Card className="ring-0">
              <CardContent className="space-y-3 p-4 sm:p-5">
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.points && (
                  <ul className="grid gap-2 pt-1 sm:grid-cols-2">
                    {section.points.map((point) => (
                      <li className="flex items-start gap-2 rounded-lg bg-muted/50 p-3" key={point}>
                        <Sparkles className="mt-1 size-3.5 shrink-0 text-violet-700" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>
          </section>
        ))}

        <section aria-labelledby="methodology-example-title" className="border-t py-6">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-sky-900"><BookOpen size={16} /></span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">CONTOH UNTUK BERLATIH</span>
              <h3 className="mt-1" id="methodology-example-title">Hubungkan dengan situasi nyata</h3>
            </div>
          </div>
          <Card className="border-sky-100 bg-sky-50/40 ring-0">
            <CardContent className="p-4 sm:p-5">
              <p>{lesson.example}</p>
            </CardContent>
          </Card>
        </section>

        <section aria-labelledby="methodology-quiz-title" className="border-t py-6" id="methodology-quiz">
          <div className="mb-4 flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-violet-100 font-heading text-sm text-violet-900">?</span>
            <div>
              <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">BERHENTI SEJENAK DAN INGAT KEMBALI</span>
              <h3 className="mt-1" id="methodology-quiz-title">Uji pemahaman singkat</h3>
            </div>
          </div>
          <Card className="ring-0">
            <CardContent className="p-4 sm:p-5">
              <p className="mb-4 font-medium text-foreground">{lesson.quiz.question}</p>
              <div aria-label="Pilih satu jawaban" className="flex flex-col gap-2" role="group">
                {lesson.quiz.options.map((option) => {
                  const isSelected = selectedAnswer === option
                  const isCorrect = option === lesson.quiz.answer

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
                  className={`mt-3 rounded-lg border p-3 text-sm leading-relaxed ${selectedAnswer === lesson.quiz.answer ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-rose-200 bg-rose-50 text-rose-900'}`}
                >
                  {selectedAnswer === lesson.quiz.answer ? 'Benar. ' : 'Belum tepat. '}
                  {lesson.quiz.explanation}
                </div>
              )}
              {selectedAnswer && (
                <Button className="mt-2" onClick={() => setAnswerState(null)} size="sm" variant="ghost">
                  Coba lagi <ArrowRight />
                </Button>
              )}
            </CardContent>
          </Card>
        </section>

        <details className="my-4 rounded-xl border bg-white">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
            <span className="inline-flex items-center gap-2 font-medium text-foreground"><BookOpen size={16} /> Istilah penting</span>
            <span className="text-xs text-muted-foreground">Buka glosarium</span>
          </summary>
          <dl className="divide-y border-t px-4 pb-2">
            {lesson.glossary.map((item) => (
              <div className="grid gap-1 py-3 sm:grid-cols-[190px_1fr]" key={item.term}>
                <dt className="font-semibold text-foreground">{item.term}</dt>
                <dd>{item.definition}</dd>
              </div>
            ))}
          </dl>
        </details>

        <aside className="my-5 flex items-start gap-3 rounded-xl border border-sky-200 bg-sky-50/70 p-4">
          <ShieldCheck className="mt-1 size-5 shrink-0 text-sky-800" />
          <p>
            <strong>Catatan metodologis:</strong> Contoh pada materi ini digunakan untuk belajar konsep. Pilihan metode dan perhitungan untuk penelitian nyata perlu disesuaikan dengan pertanyaan, desain, data, pedoman, dan tinjauan etik yang berlaku.
          </p>
        </aside>

        <section aria-labelledby="methodology-takeaways-title" className="my-5 rounded-xl border border-violet-100 bg-violet-50/60 p-4 sm:p-5">
          <h3 className="flex items-center gap-2 text-lg" id="methodology-takeaways-title"><Check className="size-5 text-violet-700" /> Poin-poin utama</h3>
          <ul className="mt-3 space-y-2">
            {lesson.takeaways.map((takeaway) => (
              <li className="flex items-start gap-2" key={takeaway}>
                <Check className="mt-1 size-4 shrink-0 text-violet-700" />
                <span>{takeaway}</span>
              </li>
            ))}
          </ul>
        </section>

        <footer className="border-t py-6">
          <h3 className="text-lg">Bacaan lanjutan</h3>
          <p className="mb-3 mt-2 text-xs leading-relaxed">Sumber berikut membantu memperdalam metode dan pelaporan penelitian.</p>
          <ul className="space-y-3 text-xs leading-relaxed">
            <li>
              <a className="font-medium text-emerald-800 underline-offset-2 hover:underline" href="https://www.equator-network.org/" rel="noreferrer" target="_blank">
                EQUATOR Network
              </a>
              <span> — panduan pelaporan penelitian kesehatan.</span>
            </li>
            <li>
              <a className="font-medium text-emerald-800 underline-offset-2 hover:underline" href="https://www.who.int/teams/health-ethics-governance/human-subjects-research" rel="noreferrer" target="_blank">
                Organisasi Kesehatan Dunia (WHO), Research Ethics
              </a>
              <span> — sumber terkait etika penelitian yang melibatkan manusia.</span>
            </li>
          </ul>
          <Button asChild className="mt-4 h-auto p-0 text-emerald-800" variant="link">
            <a href="#methodology-objectives">Kembali ke tujuan pembelajaran <ArrowRight /></a>
          </Button>
        </footer>
      </div>
    </article>
  )
}
