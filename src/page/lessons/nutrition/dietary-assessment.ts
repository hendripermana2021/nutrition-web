
import type { CoreLesson } from '../lessonTypes'

const lesson: CoreLesson = {
  topic: 'Dietary Assessment',
  title: 'Penilaian Asupan Makanan',
  englishTitle: 'Dietary Assessment',

  coverImage: {
    src: 'https://www.devdiscourse.com/img?format=jpeg&imageUrl=https%3A%2F%2Fdevdiscourse.blob.core.windows.net%2Fdevnews%2F24_04_2026_09_45_30_7134736.png&width=920',
    alt: 'Ahli gizi sedang melakukan konsultasi penilaian makanan',
    caption: 'Penilaian asupan makanan membantu memahami kebiasaan makan seseorang.',
  },

  introduction:
    'Penilaian asupan makanan adalah cara sistematis untuk mengumpulkan informasi tentang apa, kapan, dan seberapa banyak seseorang makan atau minum. Informasi ini membantu menggambarkan kebiasaan, mengevaluasi kecukupan zat gizi, dan merancang penelitian atau pendampingan. Tidak ada satu metode yang sempurna untuk semua tujuan.',

  objectives: [
    'Membedakan metode penilaian asupan yang umum digunakan.',
    'Mengenali kelebihan, keterbatasan, dan sumber kesalahan dalam data makanan.',
    'Memahami mengapa metode dan rentang waktu harus sesuai dengan pertanyaan penilaian.',
  ],

  analogy:
    'Menilai pola makan seperti mencoba memahami sebuah film dari beberapa cuplikan. Ingatan 24 jam adalah satu cuplikan yang rinci, kuesioner kebiasaan adalah ringkasan alur dalam waktu panjang, dan catatan makan adalah rekaman saat kejadian. Tiap cuplikan memberi sudut pandang berbeda; menggabungkannya dapat memberi gambaran lebih utuh, tetapi tetap tidak membuat pengukuran menjadi sempurna.',

  sections: [
    {
      title: 'Metode yang sering digunakan',
      paragraphs: [
        'Wawancara ingatan makan 24 jam meminta responden menceritakan semua makanan dan minuman pada hari sebelumnya, sering kali dengan pertanyaan penelusuran tentang waktu, bahan, cara memasak, dan jumlah. Metode ini cukup rinci untuk satu hari, tetapi satu hari belum tentu mewakili kebiasaan jangka panjang.',
        'Catatan makanan meminta seseorang mencatat konsumsi saat atau segera setelah makan selama beberapa hari. Catatan dapat memuat detail, tetapi dapat mengubah perilaku makan dan membebani responden. Kuesioner frekuensi makanan menanyakan seberapa sering kelompok makanan dikonsumsi selama periode tertentu; metode ini berguna untuk pola jangka panjang, tetapi frekuensi dan porsi sering sulit diingat secara tepat.',
        'Penimbangan makanan atau pengamatan langsung dapat memberikan ukuran lebih terperinci dalam situasi tertentu, tetapi memerlukan sumber daya, dapat mengubah perilaku, dan belum tentu mencerminkan pola keseharian. Metode biokimia mengukur penanda tertentu di tubuh; penanda tersebut dapat melengkapi data, tetapi tidak mengukur seluruh makanan yang dikonsumsi.',
      ],
      image: {
        src: 'https://287524.fs1.hubspotusercontent-na1.net/hubfs/287524/01.UNITEC/2024/09/nutricion-s-2.jpg',
        alt: 'Petugas mengukur berat makanan menggunakan timbangan digital',
        caption: 'Berbagai metode dapat digunakan untuk mengukur dan memperkirakan asupan makanan.',
        position: 'middle',
      },
    },

    {
      title: 'Bagian penting saat mengumpulkan data',
      paragraphs: [
        'Pencatatan yang baik menguraikan makanan campuran menjadi bahan dan cara pengolahan bila memungkinkan. Pewawancara dapat menggunakan ukuran rumah tangga, foto porsi, alat bantu ukuran, atau contoh wadah agar perkiraan lebih konsisten. Merek, fortifikasi, tambahan gula, minyak, saus, camilan, minuman, dan sisa makanan dapat mengubah estimasi asupan.',
        'Hari kerja dan akhir pekan mungkin berbeda. Pada banyak tujuan penelitian, pengukuran berulang pada hari yang tidak berurutan lebih informatif daripada satu kali pengukuran. Pemilihan hari perlu mengikuti tujuan dan mempertimbangkan variasi musiman atau hari khusus.',
      ],
      image: {
        src: 'https://www.nutriciologiya.com/upload/webp/52a/6q1rf3h41xld1zlwufkrkrrgkftl1bvq.webp',
        alt: 'Seseorang sedang mencatat makanan dalam buku catatan',
        caption: 'Catatan makanan membantu merekam jenis makanan dan minuman yang dikonsumsi.',
        position: 'middle',
      },
    },

    {
      title: 'Sumber kesalahan dan bias',
      paragraphs: [
        'Orang dapat lupa, salah memperkirakan ukuran porsi, tidak melaporkan makanan tertentu, atau mengubah jawaban karena ingin terlihat sesuai harapan sosial. Kesalahan juga dapat muncul dari basis data komposisi pangan yang tidak cocok dengan resep lokal, variasi resep, atau ketidakakuratan alat ukur.',
        'Kesalahan acak membuat nilai berubah-ubah, sedangkan kesalahan sistematis secara konsisten menggeser hasil ke arah tertentu. Keduanya dapat mengaburkan hubungan antara asupan dan kesehatan. Karena itu, data asupan perlu ditafsirkan bersama konteks, kualitas pengukuran, dan tujuan analisis.',
      ],
      image: {
        src: 'https://cdn.slism.jp/calorie/foodImages/204348-3.jpg',
        alt: 'Makanan di atas timbangan digital untuk mengukur berat porsi',
        caption: 'Perkiraan ukuran porsi yang kurang tepat dapat memengaruhi hasil penilaian asupan.',
        position: 'middle',
      },
    },

    {
      title: 'Memilih metode sesuai pertanyaan',
      paragraphs: [
        'Jika pertanyaannya adalah “apa yang dikonsumsi kemarin?”, ingatan 24 jam mungkin sesuai. Jika yang dicari adalah frekuensi kebiasaan selama berbulan-bulan, kuesioner frekuensi mungkin lebih relevan. Jika ingin mengukur asupan zat gizi tertentu secara presisi, peneliti mungkin perlu menggabungkan metode, pengulangan, dan alat analisis yang tervalidasi.',
        'Penilaian asupan bukan tes untuk menghakimi seseorang. Data sebaiknya dikumpulkan dengan persetujuan, menjaga privasi, menggunakan bahasa yang tidak menyalahkan, serta mempertimbangkan budaya dan ketersediaan pangan.',
      ],
      image: {
        src: 'https://www.frontiersin.org/files/Articles/1505606/fnut-11-1505606-HTML/image_m/fnut-11-1505606-g006.jpg',
        alt: 'Serangkaian contoh porsi makanan dengan ukuran berbeda',
        caption: 'Alat bantu visual porsi dapat membantu memperkirakan jumlah makanan yang dikonsumsi.',
        position: 'middle',
      },
    },
  ],

  example:
    'Seseorang mengingat makan nasi, telur, dan sayur kemarin, tetapi lupa menyebut kopi bergula dan camilan sore. Pewawancara yang bertanya secara netral tentang minuman, waktu makan, tambahan, dan ukuran porsi mungkin membantu melengkapi ingatan. Namun, hasil itu tetap hanya gambaran satu hari, bukan otomatis pola makannya sepanjang bulan.',

  takeaways: [
    'Recall 24 jam, catatan makan, kuesioner frekuensi, penimbangan, dan biomarker menjawab pertanyaan yang berbeda.',
    'Ingatan, perkiraan porsi, perubahan perilaku, dan basis data pangan dapat menimbulkan kesalahan.',
    'Satu pengukuran jarang cukup untuk mewakili pola makan jangka panjang.',
  ],
}

export default lesson
