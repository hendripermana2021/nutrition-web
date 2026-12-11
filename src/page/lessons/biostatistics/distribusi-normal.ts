import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Distribusi Normal',
    englishTitle: 'Normal Distribution',
    introduction:
      'Distribusi normal adalah model kontinu berbentuk lonceng yang simetris di sekitar mean. Banyak metode statistik menggunakan asumsi normalitas pada data atau residual tertentu, tetapi tidak semua variabel kesehatan berdistribusi normal dan asumsi perlu diperiksa sesuai analisis.',
    objectives: [
      'Mengenali ciri kurva normal dan peran mean serta simpangan baku.',
      'Menggunakan skor-z untuk menyatakan posisi relatif suatu nilai.',
      'Memahami aturan 68–95–99,7 dan batas penerapannya.',
    ],
    analogy:
      'Bayangkan tinggi banyak orang dewasa dalam kelompok yang cukup serupa: sebagian besar berkumpul di sekitar tinggi tengah dan makin sedikit orang pada nilai yang sangat rendah atau tinggi. Bentuk lonceng bisa menjadi model, tetapi karakteristik nyata populasi dapat membuat distribusi berbeda.',
    map: ['Kurva simetris', 'Mean menentukan pusat', 'SD menentukan lebar', 'Skor-z menyatakan posisi relatif'],
    formula: 'z = (nilai − mean) ÷ simpangan baku',
    sections: [
      {
        title: 'Ciri distribusi normal',
        paragraphs: [
          'Distribusi normal ideal simetris dan unimodal. Mean, median, dan modusnya sama; mean menentukan pusat, sedangkan SD mengatur lebar kurva. Distribusi standar memiliki mean 0 dan SD 1.',
          'Aturan empiris menyatakan kira-kira 68% nilai berada dalam ±1 SD, 95% dalam ±2 SD, dan 99,7% dalam ±3 SD jika distribusinya normal. Angka ini perkiraan teoretis, bukan persentase yang harus cocok persis pada setiap sampel.',
        ],
      },
      {
        title: 'Skor-z dan perbandingan',
        paragraphs: [
          'Skor-z menunjukkan berapa SD suatu nilai berada di atas atau di bawah mean. Skor-z positif berarti di atas mean; negatif berarti di bawah mean. Skor ini membantu membandingkan posisi relatif pada skala yang berbeda bila asumsi dan konteks sesuai.',
          'Contoh: nilai 80 pada distribusi dengan mean 70 dan SD 5 memiliki z=(80−70)/5=2, yaitu dua SD di atas mean. Skor-z bukan persentil langsung tanpa menggunakan distribusi acuan.',
        ],
      },
      {
        title: 'Periksa asumsi, jangan hanya melihat histogram',
        paragraphs: [
          'Data waktu rawat, biaya, biomarker, dan jumlah kejadian sering miring atau memiliki batas. Pada uji parametrik, yang relevan dapat berupa distribusi residual atau perbedaan berpasangan, bukan selalu distribusi mentah seluruh variabel.',
          'Gunakan grafik seperti histogram dan Q-Q plot bersama konteks serta ukuran sampel. Pilihan transformasi atau metode alternatif perlu didasarkan pada tujuan analisis, bukan sekadar membuat data terlihat normal.',
        ],
      },
    ],
    example:
      'Jika tekanan darah pada sampel cukup mendekati normal dengan mean 120 dan SD 10 mmHg, nilai 140 mmHg berada sekitar 2 SD di atas mean sampel. Ini adalah deskripsi relatif pada contoh tersebut, bukan diagnosis klinis.',
    takeaways: [
      'Distribusi normal ideal simetris dengan pusat mean dan lebar yang ditentukan SD.',
      'Aturan 68–95–99,7 berlaku sebagai pendekatan untuk distribusi normal.',
      'Tidak semua variabel atau residual mengikuti distribusi normal.',
    ],
    quiz: {
      question: 'Pada distribusi normal, kira-kira berapa bagian data berada dalam ±1 simpangan baku dari mean?',
      options: ['68%', '95%', '100%'],
      answer: '68%',
      explanation: 'Aturan empiris normal menyatakan sekitar 68% berada dalam satu SD di atas atau di bawah mean.',
    },
    glossary: [
      { term: 'Skor-z', definition: 'Jarak suatu nilai dari mean dalam satuan simpangan baku.' },
      { term: 'Q-Q plot', definition: 'Grafik untuk membandingkan kuantil data dengan kuantil distribusi acuan, sering digunakan memeriksa normalitas.' },
    ],
  }

export default lesson
