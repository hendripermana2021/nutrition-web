import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Kerangka Penelitian',
  englishTitle: 'Research Framework',
  introduction: 'Kerangka penelitian menggambarkan konsep yang diteliti dan hubungan yang diharapkan di antara variabel. Kerangka konseptual merangkum pemahaman bidang, sedangkan kerangka teoritis bertumpu pada teori tertentu; keduanya perlu dijelaskan dan konsisten dengan pertanyaan.',
  objectives: ['Membedakan kerangka konseptual dan teoritis.', 'Menghubungkan variabel dengan hipotesis atau pertanyaan.', 'Membuat diagram yang dapat dijelaskan dan diuji.'],
  analogy: 'Kerangka penelitian seperti rancangan rangka rumah: menunjukkan bagian yang saling menopang dan jalur beban, tetapi rancangan harus didasarkan pada bahan serta aturan yang nyata.',
  map: ['Tentukan konsep inti', 'Dukung hubungan dengan teori/bukti', 'Gambar jalur dan peran variabel', 'Selaraskan dengan pengukuran dan analisis'],
  sections: [
    ['Pilih konsep dan sumbernya', 'Mulai dari teori, model, tinjauan, dan bukti yang relevan. Definisikan konstruk agar maknanya tidak berubah antarbagian.', 'Jelaskan apakah diagram adalah kerangka konseptual buatan peneliti atau penerapan teori formal. Hindari menambahkan panah tanpa alasan yang dapat dijelaskan.'],
    ['Gambarkan hubungan yang diharapkan', 'Tampilkan paparan, outcome, perancu, mediator, atau moderator bila relevan. Beri legenda, arah hubungan, dan asumsi penting.', 'Diagram bukan bukti hubungan. Ia menyatakan hipotesis/struktur pemikiran yang akan diuji atau dipertimbangkan, termasuk faktor yang mungkin tidak terukur.'],
    ['Hubungkan dengan metode', 'Setiap konsep penting perlu definisi operasional, alat ukur, periode, dan rencana analisis yang konsisten dengan perannya dalam kerangka.', 'Jika data tidak dapat mengukur elemen penting, jelaskan batasnya atau sederhanakan kerangka. Jangan menyesuaikan kerangka pascahoc agar cocok dengan temuan tanpa transparansi.'],
  ],
  example: 'Dalam studi paparan makanan dan outcome metabolik, usia dapat menjadi perancu jika berhubungan dengan keduanya; jalur tersebut perlu dipertimbangkan pada kerangka dan strategi analisis berdasarkan pengetahuan bidang.',
  quiz: { question: 'Apa fungsi utama diagram kerangka penelitian?', options: ['Menjelaskan konsep dan hubungan yang menjadi dasar pertanyaan', 'Membuktikan panah kausal hanya dari gambar', 'Menggantikan metode dan definisi variabel'], answer: 'Menjelaskan konsep dan hubungan yang menjadi dasar pertanyaan', explanation: 'Kerangka menyatakan teori/asumsi yang memandu studi, bukan bukti empiris itu sendiri.' },
  glossary: [['Konstruk', 'Konsep abstrak yang menjadi objek pemikiran atau pengukuran.'], ['Mediator', 'Variabel yang berada pada jalur mekanisme antara paparan dan outcome.']],
  takeaways: ['Jelaskan sumber konsep dan makna setiap variabel.', 'Panah menunjukkan asumsi atau hipotesis, bukan bukti.', 'Selaraskan kerangka dengan pengukuran dan analisis.'],
})
