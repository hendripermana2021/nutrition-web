import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Transformasi Variabel',
  englishTitle: 'Variable Transformation',
  introduction:
    'Transformasi variabel membuat representasi baru dari data untuk menyatakan konsep, memperbaiki skala, atau memenuhi kebutuhan model. Transformasi harus memiliki alasan substantif atau statistik, dijelaskan secara transparan, dan diperiksa agar tidak mengubah makna secara tidak sengaja.',
  objectives: [
    'Membedakan transformasi matematis dan pengelompokan kategori.',
    'Membuat variabel baru dengan aturan SAS yang dapat ditelusuri.',
    'Memeriksa satuan, rentang, dan konsekuensi transformasi.',
  ],
  analogy:
    'Transformasi seperti mengubah satuan jarak dari kilometer ke meter atau mengubah peta ke skala berbeda. Bentuk penyajian berubah, tetapi perlu aturan yang jelas agar pembaca tetap tahu jarak sebenarnya.',
  map: ['Tentukan alasan', 'Tulis aturan transformasi', 'Buat variabel baru', 'Validasi dan dokumentasikan'],
  formula: `data kerja;
  set sumber;
  log_biomarker = log(biomarker);
  if usia < 40 then kelompok_usia=1;
  else if usia < 65 then kelompok_usia=2;
  else if usia ne . then kelompok_usia=3;
run;`,
  sections: [
    {
      title: 'Transformasi numerik',
      paragraphs: [
        'Transformasi seperti logaritma atau akar kuadrat dapat mengubah skala dan bentuk distribusi. Pilih transformasi berdasarkan distribusi, model, interpretasi, dan apakah nilai yang diperlukan—misalnya nilai positif untuk log—tersedia.',
        'Koefisien pada skala transformasi tidak selalu berarti perubahan satuan asli. Jelaskan skala analisis dan, bila perlu, tampilkan hasil dalam bentuk yang lebih mudah dipahami.',
      ],
    },
    {
      title: 'Membuat kategori dengan batas yang eksplisit',
      paragraphs: [
        'Kategori dapat membantu komunikasi atau mengikuti batas klinis yang tervalidasi. Namun, mengelompokkan variabel kontinu sembarangan menghilangkan informasi dan dapat membuat hasil bergantung pada titik potong.',
        'Gunakan kondisi yang saling eksklusif dan mencakup rentang yang dimaksud. Tangani missing secara jelas agar nilai hilang tidak masuk ke kategori “lainnya” tanpa sengaja.',
      ],
    },
    {
      title: 'Periksa variabel hasil transformasi',
      paragraphs: [
        'Bandingkan frekuensi sebelum dan sesudah transformasi, periksa nilai minimum/maksimum, missing baru, dan kesesuaian dengan aturan. Uji batas kategori khususnya pada nilai tepat di titik potong.',
        'Simpan variabel sumber bila memungkinkan dan beri nama baru yang menunjukkan transformasi. Dokumentasikan alasan, rumus, satuan, serta versi aturan yang dipakai.',
      ],
    },
  ],
  example:
    'Kelompok usia dapat dibuat berdasarkan batas yang ditetapkan protokol. Periksa observasi tepat pada usia batas, pastikan missing tidak dikategorikan, dan laporkan batas tersebut karena hasil analisis bergantung padanya.',
  takeaways: [
    'Transformasi harus memiliki alasan dan definisi yang dapat dijelaskan.',
    'Pengategorian dapat menghilangkan informasi dan sensitif terhadap titik potong.',
    'Validasi batas, missing, satuan, dan distribusi variabel baru.',
  ],
  quiz: {
    question: 'Mengapa mengubah variabel kontinu menjadi kategori perlu alasan yang jelas?',
    options: ['Karena dapat menghilangkan informasi dan hasil bergantung pada titik potong', 'Karena SAS melarang kategori', 'Karena kategori selalu meningkatkan akurasi'],
    answer: 'Karena dapat menghilangkan informasi dan hasil bergantung pada titik potong',
    explanation: 'Pengelompokan mengurangi detail nilai dan batas yang dipilih dapat memengaruhi hasil.',
  },
  glossary: [
    { term: 'Transformasi', definition: 'Perubahan matematis atau pengodean untuk membuat representasi variabel baru.' },
    { term: 'Titik potong', definition: 'Batas nilai yang digunakan untuk membagi observasi ke dalam kategori.' },
  ],
}

export default lesson
