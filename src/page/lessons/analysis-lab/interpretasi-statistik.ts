import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Interpretasi Statistik',
  englishTitle: 'Statistical Interpretation',
  introduction: 'Interpretasi statistik menerjemahkan output menjadi jawaban terhadap pertanyaan penelitian dengan mempertimbangkan ukuran efek, ketidakpastian, desain, dan konteks. Angka yang signifikan secara statistik belum tentu besar, penting secara klinis, atau kausal.',
  objectives: ['Menafsirkan estimasi beserta interval kepercayaan.', 'Menjelaskan keterbatasan nilai-p.', 'Mengaitkan hasil dengan desain, konteks, dan relevansi praktis.'],
  analogy: 'Nilai-p seperti alarm yang memberi sinyal bahwa pola tertentu sulit dijelaskan oleh model nol; alarm tidak mengatakan seberapa besar kebakaran, di mana sumbernya, atau apa penyebabnya.',
  map: ['Kembali ke pertanyaan dan estimand', 'Baca arah dan besar estimasi', 'Nilai ketidakpastian', 'Timbang validitas dan arti praktis'],
  sections: [
    ['Mulai dari estimasi efek', 'Sebutkan arah, besar, satuan, kelompok referensi, dan populasi yang dianalisis. Untuk rasio, jelaskan pembanding; untuk selisih, jelaskan skala dan arah pengurangan.', 'Sebelum membaca nilai-p, tanyakan apakah besarnya efek dapat relevan bagi pasien atau keputusan. Efek kecil dapat presisi pada sampel besar, sementara efek penting mungkin belum presisi pada sampel kecil.'],
    ['Pahami ketidakpastian', 'Interval kepercayaan menunjukkan rentang nilai yang kompatibel dengan data dan prosedur model pada tingkat yang ditentukan. Interval lebar menunjukkan estimasi kurang presisi; interval tidak menjamin semua bias telah teratasi.', 'Nilai-p mengukur kompatibilitas data dengan hipotesis/model nol tertentu berdasarkan asumsi. Nilai-p bukan probabilitas hipotesis nol benar dan tidak mengukur pentingnya efek.'],
    ['Hubungkan statistik dengan rancangan', 'Pertimbangkan bias seleksi, pengukuran, perancu, missing, asumsi model, dan generalisasi. Rancangan observasional memerlukan kehati-hatian khusus dalam klaim sebab-akibat.', 'Bandingkan hasil dengan bukti lain dan jelaskan keterbatasan. Hindari mengubah hipotesis atau metode setelah melihat hasil tanpa mengungkapkan bahwa analisis itu eksploratif.'],
  ],
  example: 'Hasil OR 1,4 dengan interval kepercayaan 0,9–2,1 tidak cukup diringkas sebagai “tidak ada hubungan”. Estimasi masih mencakup nilai tanpa asosiasi dan peningkatan odds yang berarti; ketidakpastiannya perlu dijelaskan.',
  quiz: { question: 'Nilai-p kecil paling tepat ditafsirkan sebagai...', options: ['Data kurang kompatibel dengan model nol tertentu, di bawah asumsi analisis', 'Hipotesis alternatif pasti benar', 'Efeknya pasti besar dan penting'], answer: 'Data kurang kompatibel dengan model nol tertentu, di bawah asumsi analisis', explanation: 'Nilai-p tidak menyatakan probabilitas hipotesis benar atau besar efek.' },
  glossary: [['Ukuran efek', 'Besarnya perbedaan atau hubungan yang diestimasi.'], ['Interval kepercayaan', 'Rentang estimasi yang menggambarkan ketidakpastian menurut prosedur statistik.']],
  takeaways: ['Utamakan estimasi, satuan, dan interval; jangan berhenti pada nilai-p.', 'Signifikansi tidak sama dengan kepentingan klinis.', 'Desain dan bias membatasi interpretasi serta klaim kausal.'],
})
