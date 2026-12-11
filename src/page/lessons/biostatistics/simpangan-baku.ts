import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
    topic: 'Simpangan Baku',
    englishTitle: 'Standard Deviation',
    introduction:
      'Simpangan baku (standard deviation/SD) menggambarkan seberapa tersebar nilai data di sekitar mean. SD besar menunjukkan variasi yang lebih lebar pada skala data tersebut; SD kecil menunjukkan nilai lebih berkumpul dekat mean. SD bukan ukuran ketidakpastian mean—itu biasanya dinyatakan dengan standard error.',
    objectives: [
      'Menjelaskan makna simpangan baku dan satuannya.',
      'Membedakan simpangan baku dari rentang dan standard error.',
      'Menafsirkan SD bersama bentuk distribusi.',
    ],
    analogy:
      'Jika mean adalah titik tengah kelompok, simpangan baku memberi gambaran seberapa rapat orang berkumpul di sekitarnya. Dua kelompok dapat memiliki titik tengah yang sama, tetapi kelompok dengan jarak antaranggota lebih beragam memiliki SD lebih besar.',
    map: ['Tentukan mean', 'Ukur jarak nilai dari mean', 'Ringkas variasi', 'Tafsirkan sesuai bentuk data'],
    formula: 'SD sampel: s = √[Σ(xᵢ − x̄)² ÷ (n − 1)]',
    sections: [
      {
        title: 'Apa yang diringkas SD?',
        paragraphs: [
          'Secara konsep, SD merangkum jarak nilai terhadap mean. Perhitungan menguadratkan deviasi agar nilai positif dan deviasi besar mendapat bobot lebih besar, menghitung rata-rata kuadrat deviasi, lalu mengambil akar kuadrat.',
          'SD memiliki satuan yang sama dengan variabel asal. Jika tekanan darah diukur dalam mmHg, SD juga dalam mmHg. Varians adalah kuadrat SD sehingga satuannya ikut dikuadratkan.',
        ],
      },
      {
        title: 'Sampel dan populasi',
        paragraphs: [
          'Untuk data sampel, rumus lazim menggunakan n−1 pada penyebut sebagai koreksi estimasi varians populasi. Untuk seluruh populasi yang memang diamati, rumus populasi menggunakan N. Perangkat lunak biasanya membedakan keduanya.',
          'Dalam distribusi yang mendekati normal, kira-kira 68% nilai berada dalam satu SD dari mean dan sekitar 95% dalam dua SD. Aturan ini bukan jaminan untuk data yang sangat miring atau memiliki pencilan.',
        ],
      },
      {
        title: 'Jangan tertukar dengan standard error',
        paragraphs: [
          'SD menggambarkan variasi antarindividu atau pengamatan. Standard error menggambarkan ketidakpastian suatu estimasi, seperti mean sampel, dari sampel ke sampel. Menambah ukuran sampel dapat mengecilkan standard error mean, tetapi tidak otomatis mengurangi variasi alami individu.',
          'Sajikan SD untuk menggambarkan sebaran data individu; gunakan SE atau interval kepercayaan untuk ketidakpastian estimasi, sesuai tujuan laporan.',
        ],
      },
    ],
    example:
      'Dua kelompok memiliki mean skor tidur 7 jam. Jika SD kelompok A adalah 0,5 jam dan kelompok B 2 jam, skor kelompok B lebih beragam. Mean yang sama tidak berarti pengalaman setiap orang sama.',
    takeaways: [
      'SD mengukur variasi nilai di sekitar mean dengan satuan variabel asal.',
      'Interpretasi SD dipengaruhi bentuk distribusi dan pencilan.',
      'SD menggambarkan sebaran data; SE menggambarkan ketidakpastian estimasi.',
    ],
    quiz: {
      question: 'Apa yang terutama digambarkan oleh simpangan baku?',
      options: ['Sebaran pengamatan di sekitar mean', 'Peluang bahwa hipotesis nol benar', 'Jumlah kasus baru per waktu'],
      answer: 'Sebaran pengamatan di sekitar mean',
      explanation: 'SD merangkum variasi pengamatan pada skala variabel, bukan ketidakpastian mean atau peluang hipotesis.',
    },
    glossary: [
      { term: 'Varians', definition: 'Rata-rata kuadrat deviasi dari mean; akar kuadratnya adalah simpangan baku.' },
      { term: 'Standard error', definition: 'Ukuran ketidakpastian suatu estimasi akibat variasi sampling.' },
    ],
  }

export default lesson
