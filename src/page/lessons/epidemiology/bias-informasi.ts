import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Bias Informasi',
    englishTitle: 'Information Bias',
    introduction:
      'Bias informasi adalah kesalahan sistematis dalam mengukur atau mengklasifikasikan paparan, hasil, atau variabel lain. Jika data salah dicatat dengan pola tertentu, asosiasi dapat melemah, menguat, atau bahkan tampak berbalik. Kesalahan pengukuran tidak selalu menimbulkan bias, tetapi perlu dinilai sumber dan polanya.',
    objectives: [
      'Membedakan kesalahan klasifikasi paparan dan hasil.',
      'Mengenali bias ingatan, pewawancara, dan alat ukur.',
      'Memahami perbedaan kesalahan diferensial dan nondiferensial secara dasar.',
    ],
    analogy:
      'Timbangan yang selalu menunjukkan dua kilogram lebih berat membuat semua hasil bergeser; itu kesalahan sistematis. Jika timbangan kadang naik dan kadang turun tanpa pola, itu lebih mirip kesalahan acak. Dalam studi, cara bertanya atau alat ukur yang berbeda antarkelompok dapat membuat perbandingan menjadi tidak adil.',
    map: ['Definisikan variabel', 'Pilih alat dan prosedur', 'Ukur secara konsisten', 'Nilai salah klasifikasi'],
    sections: [
      {
        title: 'Sumber bias informasi',
        paragraphs: [
          'Sumbernya dapat berupa alat yang tidak terkalibrasi, definisi kasus yang tidak konsisten, pencatatan yang tidak lengkap, wawancara yang memberi petunjuk jawaban, atau responden yang mengingat paparan masa lalu dengan akurasi berbeda. Data administratif juga dapat mengandung kesalahan kode atau perubahan sistem.',
          'Bias ingatan sering dibahas pada studi yang meminta peserta mengingat paparan sebelumnya. Pewawancara yang mengetahui status kasus dapat tanpa sengaja menyelidiki riwayat kasus lebih mendalam daripada kontrol, sehingga informasi yang terkumpul berbeda.',
        ],
      },
      {
        title: 'Salah klasifikasi diferensial dan nondiferensial',
        paragraphs: [
          'Salah klasifikasi terjadi ketika seseorang atau pengukuran dimasukkan ke kategori yang keliru. Kesalahan disebut diferensial bila peluang atau arah kesalahan berbeda menurut kelompok lain—misalnya status penyakit memengaruhi ketelitian mengingat paparan.',
          'Kesalahan nondiferensial berarti pola kesalahan pengukuran relatif serupa antarkelompok. Dalam beberapa situasi sederhana, ini dapat menggeser asosiasi menuju nilai nol, tetapi tidak selalu; arah dampaknya bergantung pada variabel, kategori, serta struktur kesalahan. Hindari menganggap semua kesalahan nondiferensial pasti mengecilkan hasil.',
        ],
      },
      {
        title: 'Cara mengurangi kesalahan pengukuran',
        paragraphs: [
          'Gunakan definisi operasional yang jelas, instrumen tervalidasi, pelatihan pengumpul data, kalibrasi alat, pertanyaan netral, serta prosedur yang seragam untuk semua peserta. Bila mungkin, penilai hasil tidak mengetahui status paparan untuk mengurangi pengaruh harapan.',
          'Uji coba formulir, pemeriksaan data, pengukuran berulang, dan validasi terhadap sumber lain dapat membantu. Catat perubahan instrumen selama penelitian dan jelaskan keterbatasannya saat melaporkan hasil.',
        ],
      },
    ],
    example:
      'Dalam studi kasus-kontrol, kasus mungkin lebih sering mengingat konsumsi makanan tertentu setelah mendengar dugaan hubungannya dengan penyakit. Jika kontrol ditanya dengan cara yang kurang rinci, perbedaan laporan dapat mencerminkan proses wawancara, bukan perbedaan paparan sebenarnya.',
    takeaways: [
      'Bias informasi timbul dari pengukuran atau klasifikasi yang sistematis dan tidak akurat.',
      'Kesalahan dapat bersifat diferensial atau nondiferensial; arah bias tidak selalu sederhana.',
      'Definisi jelas, alat tervalidasi, dan prosedur seragam meningkatkan mutu data.',
    ],
    quiz: {
      question: 'Manakah contoh yang paling sesuai dengan bias informasi?',
      options: ['Alat ukur paparan tidak terkalibrasi', 'Peserta dipilih hanya dari satu wilayah', 'Jumlah peserta lebih kecil dari rencana'],
      answer: 'Alat ukur paparan tidak terkalibrasi',
      explanation: 'Bias informasi berasal dari pengukuran atau pencatatan variabel yang sistematis dan tidak akurat.',
    },
    glossary: [
      { term: 'Salah klasifikasi', definition: 'Pengelompokan paparan atau hasil yang tidak sesuai keadaan sebenarnya.' },
      { term: 'Validitas alat ukur', definition: 'Sejauh mana alat mengukur konsep yang memang ingin diukur.' },
    ],
  }

export default lesson
