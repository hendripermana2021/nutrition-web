import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Menulis Diskusi',
  englishTitle: 'Discussion Writing',
  introduction: 'Diskusi menjelaskan makna hasil dalam konteks pertanyaan dan bukti terdahulu. Diskusi yang kuat menyebut temuan utama, membandingkannya dengan literatur, menimbang alasan kemungkinan, serta mengakui keterbatasan dan implikasi secara proporsional.',
  objectives: ['Menyusun interpretasi berdasarkan hasil utama.', 'Membandingkan temuan dengan bukti terdahulu.', 'Menjelaskan keterbatasan dan implikasi tanpa klaim berlebih.'],
  analogy: 'Jika bagian hasil adalah foto, diskusi adalah pemandu yang menjelaskan apa yang tampak, bagaimana dibandingkan dengan foto lain, dan bagian mana yang tidak tertangkap kamera.',
  map: ['Ringkas jawaban utama', 'Bandingkan bukti', 'Timbang kekuatan dan keterbatasan', 'Tarik implikasi yang proporsional'],
  sections: [
    ['Mulai dari temuan utama', 'Buka dengan jawaban ringkas terhadap tujuan, bukan mengulang seluruh tabel. Jelaskan apakah temuan sesuai dugaan dan apa yang paling penting.', 'Tafsirkan besar dan ketidakpastian estimasi. Hasil yang tidak signifikan bukan bukti otomatis bahwa tidak ada efek; pertimbangkan presisi dan rentang nilai yang kompatibel.'],
    ['Tempatkan dalam literatur', 'Bandingkan arah, besar, populasi, pengukuran, dan desain dengan studi terdahulu. Jelaskan kemungkinan sumber kesamaan atau perbedaan tanpa menyatakan mekanisme sebagai fakta bila tidak diukur.', 'Gunakan sintesis bukti yang relevan dan seimbang. Hindari hanya memilih studi yang mendukung kesimpulan sendiri.'],
    ['Akui keterbatasan dan implikasi', 'Jelaskan sumber bias, ukuran sampel, missing, pengukuran, generalisasi, atau batas desain dan arah pengaruhnya bila dapat dinilai.', 'Implikasi klinis atau kebijakan harus sepadan dengan kekuatan bukti. Usulan penelitian lanjut sebaiknya menjawab keterbatasan spesifik, bukan sekadar “perlu studi lebih banyak”.'],
  ],
  example: 'Jika studi potong lintang menemukan hubungan pola makan dan tekanan darah, diskusi dapat menyebut asosiasi, membandingkan definisi diet dengan studi lain, dan menekankan bahwa urutan waktu serta sebab-akibat tidak dapat dipastikan.',
  quiz: { question: 'Bagaimana menyampaikan keterbatasan yang baik?', options: ['Jelaskan sumbernya dan bagaimana hal itu mungkin memengaruhi interpretasi', 'Sembunyikan agar kesimpulan terlihat kuat', 'Tuliskan bahwa studi tidak memiliki keterbatasan'], answer: 'Jelaskan sumbernya dan bagaimana hal itu mungkin memengaruhi interpretasi', explanation: 'Keterbatasan yang spesifik membantu pembaca menimbang kekuatan bukti.' },
  glossary: [['Generalisasi', 'Penerapan temuan dari sampel ke populasi atau konteks lain.'], ['Interpretasi', 'Penjelasan makna hasil berdasarkan desain, konteks, dan bukti yang tersedia.']],
  takeaways: ['Jawab tujuan penelitian lebih dulu.', 'Bandingkan studi dengan memperhatikan perbedaan metode dan populasi.', 'Bahas keterbatasan dan implikasi secara proporsional.'],
})
