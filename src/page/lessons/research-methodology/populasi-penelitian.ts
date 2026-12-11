import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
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
  }

export default lesson
