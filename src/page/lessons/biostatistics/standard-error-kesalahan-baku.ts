import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Standard Error (Kesalahan Baku)',
    englishTitle: 'Standard Error',
    introduction:
      'Standard error (SE) atau kesalahan baku mengukur seberapa bervariasi suatu estimasi sampel—seperti mean—dari sampel ke sampel. SE lebih kecil umumnya menunjukkan estimasi lebih presisi dalam kerangka sampling yang digunakan. SE bukan simpangan baku individu.',
    objectives: [
      'Membedakan standard error dan simpangan baku.',
      'Menghubungkan SE dengan ukuran sampel dan presisi estimasi.',
      'Memahami asumsi dasar rumus standard error.',
    ],
    analogy:
      'Simpangan baku menggambarkan variasi tinggi orang dalam satu kelompok. Standard error menggambarkan seberapa jauh rata-rata tinggi dari berbagai sampel mungkin berbeda. Yang satu tentang variasi individu; yang lain tentang kestabilan rata-rata sampel.',
    map: ['Tentukan estimasi', 'Hitung variasi sampling', 'Pertimbangkan ukuran sampel', 'Gunakan untuk interval/uji'],
    formula: 'SE(mean) = s ÷ √n  |  SE(proporsi) ≈ √[p̂(1 − p̂) ÷ n]',
    sections: [
      {
        title: 'SE untuk mean dan proporsi',
        paragraphs: [
          'Untuk mean dari pengamatan independen, SE diperkirakan dengan simpangan baku sampel dibagi akar ukuran sampel. Untuk proporsi, pendekatan sederhana adalah akar dari p̂(1−p̂)/n. Desain sampling kompleks memerlukan estimasi varians yang memperhitungkan bobot atau klaster.',
          'Karena n berada di akar, menggandakan n tidak membagi SE menjadi setengah. Untuk mengurangi SE menjadi kira-kira setengah, ukuran sampel umumnya perlu meningkat sekitar empat kali, dengan asumsi lain tetap.',
        ],
      },
      {
        title: 'SE, SD, dan ukuran presisi',
        paragraphs: [
          'SD merangkum sebaran pengamatan; SE merangkum variasi sampling dari estimasi. Jika sampel makin besar, SD populasi dapat tetap sama sedangkan SE mean biasanya mengecil.',
          'SE digunakan dalam menghitung interval kepercayaan dan statistik uji. Membaca mean ± SE sebagai rentang tempat sebagian besar individu berada adalah keliru; untuk itu gunakan ringkasan sebaran seperti mean ± SD bila sesuai.',
        ],
      },
      {
        title: 'Apa yang tidak diperbaiki oleh SE?',
        paragraphs: [
          'SE terutama menggambarkan ketidakpastian acak di bawah asumsi model dan desain. SE kecil tidak menjamin data bebas bias, instrumen valid, atau sampel mewakili populasi.',
          'Laporan sebaiknya menyebutkan metode estimasi SE, terutama pada survei berbobot, data berulang, atau pengelompokan. Metode sederhana dapat meremehkan ketidakpastian bila struktur data diabaikan.',
        ],
      },
    ],
    example:
      'Jika SD skor adalah 10 dan n=100, SE mean sederhana adalah 10/√100=1. Jika n meningkat menjadi 400 dan SD tetap 10, SE menjadi 10/20=0,5. Contoh ini mengasumsikan pengamatan independen dan sampling sederhana.',
    takeaways: [
      'SE menyatakan ketidakpastian estimasi akibat variasi sampling.',
      'SE mean sederhana = SD/√n pada asumsi pengamatan independen.',
      'SE kecil tidak menghilangkan bias atau kesalahan pengukuran.',
    ],
    quiz: {
      question: 'Apa perbedaan utama SD dan SE?',
      options: ['SD menggambarkan sebaran individu; SE ketidakpastian estimasi', 'SD dan SE selalu sama', 'SE menggambarkan variasi individu dan SD peluang hipotesis'],
      answer: 'SD menggambarkan sebaran individu; SE ketidakpastian estimasi',
      explanation: 'SD merangkum variasi data, sedangkan SE mengukur variasi sampling dari suatu estimasi seperti mean.',
    },
    glossary: [
      { term: 'Standard error', definition: 'Ukuran variasi sampling atau ketidakpastian suatu estimasi.' },
      { term: 'Presisi', definition: 'Tingkat ketepatan atau sempitnya ketidakpastian estimasi; bukan jaminan bebas bias.' },
    ],
  }

export default lesson
