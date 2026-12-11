import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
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
  }

export default lesson
