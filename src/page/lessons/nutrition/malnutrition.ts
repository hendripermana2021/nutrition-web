
import type { CoreLesson } from '../lessonTypes'

const lesson: CoreLesson = {
  topic: 'Malnutrition',
  title: 'Malnutrisi: Kekurangan, Ketidakseimbangan, dan Kelebihan',
  englishTitle: 'Malnutrition',
  difficulty: 'beginner',
  estimatedDuration: 12,
  introduction:
    'Malnutrisi adalah kondisi ketika tubuh mengalami kekurangan, kelebihan, atau ketidakseimbangan energi dan zat gizi. Malnutrisi tidak hanya berarti kekurangan makanan. Kondisi ini juga mencakup kekurangan vitamin atau mineral, serta kelebihan energi yang dapat berkontribusi terhadap berat badan berlebih dan obesitas. Malnutrisi dapat memengaruhi pertumbuhan, kesehatan, daya tahan tubuh, dan fungsi organ.',

  objectives: [
    'Memahami pengertian dan bentuk utama malnutrisi.',
    'Membedakan kekurangan gizi, kekurangan mikronutrien, dan kelebihan gizi.',
    'Menjelaskan penyebab langsung dan faktor sosial yang berkontribusi terhadap malnutrisi.',
    'Memahami cara mengenali risiko, mencegah, dan menangani malnutrisi.',
  ],

  analogy:
    'Bayangkan tubuh seperti rumah yang sedang dibangun. Rumah membutuhkan berbagai bahan seperti batu bata, semen, kayu, dan air. Jika bahan terlalu sedikit, ada bahan penting yang tidak tersedia, atau jumlahnya tidak seimbang, rumah tidak dapat dibangun dengan baik. Tubuh juga membutuhkan energi dan berbagai zat gizi dalam jumlah yang sesuai. Karena itu, melihat penampilan luar saja tidak cukup untuk mengetahui apakah kebutuhan tubuh sudah terpenuhi.',

  sections: [
    {
      title: '1. Bentuk-bentuk malnutrisi',
      paragraphs: [
        'Malnutrisi dapat dibagi menjadi tiga kelompok besar: kekurangan gizi (undernutrition), kekurangan mikronutrien, dan kelebihan gizi (overnutrition). Ketiganya dapat terjadi pada usia dan kelompok masyarakat yang berbeda.',
        'Kekurangan gizi terjadi ketika tubuh tidak mendapatkan energi atau protein yang cukup. Pada anak, kondisi ini dapat menyebabkan pertumbuhan terhambat atau berat badan tidak sesuai dengan pertumbuhan yang diharapkan. Pada orang dewasa, kondisi ini dapat ditandai dengan penurunan berat badan dan massa otot.',
        'Kekurangan mikronutrien terjadi ketika tubuh tidak memperoleh vitamin atau mineral dalam jumlah yang dibutuhkan. Contohnya adalah kekurangan zat besi yang dapat menyebabkan anemia, kekurangan vitamin A yang dapat mengganggu penglihatan, dan kekurangan yodium yang dapat memengaruhi fungsi tiroid.',
        'Kelebihan gizi terjadi ketika asupan energi dalam jangka panjang melebihi kebutuhan tubuh. Kondisi ini dapat berkontribusi terhadap berat badan berlebih dan obesitas. Kelebihan berat badan juga dapat terjadi bersamaan dengan kekurangan vitamin atau mineral.',
      ],
      points: [
        'Undernutrition: kekurangan energi dan/atau protein.',
        'Micronutrient deficiencies: kekurangan vitamin atau mineral.',
        'Overnutrition: kelebihan asupan energi yang dapat berkontribusi terhadap berat badan berlebih dan obesitas.',
      ],
    },
    {
      title: '2. Mengapa malnutrisi terjadi?',
      paragraphs: [
        'Penyebab langsung malnutrisi umumnya berkaitan dengan asupan zat gizi yang tidak mencukupi atau gangguan kesehatan yang memengaruhi pencernaan, penyerapan, dan penggunaan zat gizi oleh tubuh.',
        'Misalnya, infeksi dapat menurunkan nafsu makan sekaligus meningkatkan kebutuhan energi tubuh. Penyakit kronis, gangguan pencernaan, nyeri, masalah gigi, kesulitan menelan, dan efek samping obat juga dapat memengaruhi asupan atau pemanfaatan zat gizi.',
        'Selain faktor kesehatan, kondisi sosial dan lingkungan juga berperan. Kemiskinan, harga pangan yang tinggi, konflik, bencana, keterbatasan air bersih, sanitasi buruk, dan sulitnya mengakses layanan kesehatan dapat meningkatkan risiko malnutrisi.',
        'Lingkungan makanan juga berpengaruh. Ketersediaan makanan bergizi, harga, iklan, kebiasaan keluarga, dan akses terhadap makanan segar dapat memengaruhi pilihan serta pola makan seseorang.',
      ],
      points: [
        'Faktor langsung: asupan tidak mencukupi dan penyakit.',
        'Faktor tidak langsung: kemiskinan, ketidakamanan pangan, sanitasi, dan akses layanan kesehatan.',
        'Faktor lingkungan: ketersediaan, harga, dan kemudahan memperoleh makanan bergizi.',
      ],
    },
    {
      title: '3. Mengenali risiko malnutrisi',
      paragraphs: [
        'Beberapa tanda yang dapat menunjukkan risiko malnutrisi adalah penurunan berat badan tanpa disengaja, nafsu makan yang menurun, kelemahan, berkurangnya massa otot, pertumbuhan anak yang tidak optimal, dan luka yang sulit sembuh.',
        'Kekurangan mikronutrien juga dapat menimbulkan tanda tertentu. Sebagai contoh, kekurangan zat besi dapat menyebabkan kelelahan dan pucat. Namun, tanda-tanda tersebut tidak selalu spesifik dan dapat disebabkan oleh kondisi kesehatan lainnya.',
        'Penilaian risiko dapat menggunakan informasi tentang perubahan berat badan, pola makan, kondisi kesehatan, serta pemeriksaan antropometri dan klinis. Pada anak, pemantauan pertumbuhan membantu melihat apakah berat dan tinggi badan berkembang sesuai usia.',
        'Skrining malnutrisi bertujuan menemukan orang yang berisiko dan membutuhkan pemeriksaan lebih lanjut. Skrining bukan diagnosis. Diagnosis memerlukan evaluasi tenaga kesehatan dengan mempertimbangkan kondisi setiap individu.',
      ],
      points: [
        'Perhatikan perubahan berat badan dan nafsu makan.',
        'Amati pertumbuhan anak secara berkala.',
        'Pertimbangkan penyakit, pola makan, dan kemampuan mengonsumsi makanan.',
        'Gunakan skrining untuk mengenali risiko, bukan untuk memastikan diagnosis.',
      ],
    },
    {
      title: '4. Pencegahan dan penanganan',
      paragraphs: [
        'Pencegahan malnutrisi membutuhkan pendekatan yang menyeluruh. Beberapa upaya penting meliputi menyediakan makanan yang beragam dan bergizi, mendukung pemberian ASI, memantau pertumbuhan anak, mencegah infeksi, serta memastikan akses terhadap air bersih dan sanitasi.',
        'Pendidikan gizi juga membantu masyarakat memahami kebutuhan tubuh dan memilih makanan yang sesuai dengan kondisi kesehatan, budaya, serta kemampuan ekonomi.',
        'Penanganan malnutrisi harus disesuaikan dengan penyebab, usia, tingkat keparahan, penyakit penyerta, dan kemampuan seseorang untuk makan. Seseorang yang mengalami kekurangan gizi mungkin membutuhkan dukungan asupan energi dan protein, sedangkan kekurangan mikronutrien tertentu dapat membutuhkan perbaikan pola makan atau suplementasi yang tepat.',
        'Pada malnutrisi berat, peningkatan asupan makanan secara sembarangan dapat berbahaya. Penanganan perlu dilakukan secara bertahap dan diawasi tenaga kesehatan karena terdapat risiko komplikasi, termasuk refeeding syndrome pada kondisi tertentu.',
        'Pada kasus kelebihan gizi, pendekatan yang tepat berfokus pada pola makan seimbang, aktivitas fisik, kualitas tidur, dan dukungan kesehatan jangka panjang, bukan sekadar pembatasan makanan secara ekstrem.',
      ],
      points: [
        'Pastikan akses terhadap makanan yang aman dan bergizi.',
        'Dukung kesehatan ibu dan anak serta pemantauan pertumbuhan.',
        'Cegah dan tangani infeksi serta penyakit yang memengaruhi status gizi.',
        'Sesuaikan penanganan dengan penyebab dan kondisi individu.',
      ],
    },
  ],

  example:
    'Seorang lansia mengalami penurunan nafsu makan setelah sakit dan berat badannya terus menurun. Masalahnya mungkin bukan hanya karena porsi makan yang sedikit. Ia bisa mengalami nyeri saat mengunyah, efek samping obat, kesulitan berbelanja, atau merasa kesepian ketika makan. Untuk membantunya, tenaga kesehatan perlu mencari penyebab tersebut dan menentukan dukungan yang sesuai, misalnya pemeriksaan kesehatan, perbaikan kondisi gigi, atau bantuan dalam menyediakan makanan bergizi.',

  takeaways: [
    'Malnutrisi mencakup kekurangan gizi, kekurangan mikronutrien, dan kelebihan gizi.',
    'Seseorang dapat mengalami berat badan berlebih sekaligus kekurangan vitamin atau mineral.',
    'Malnutrisi disebabkan oleh berbagai faktor, termasuk asupan makanan, penyakit, kondisi sosial, dan lingkungan.',
    'Skrining membantu mengenali risiko, sedangkan diagnosis membutuhkan penilaian lebih lanjut.',
    'Pencegahan dan penanganan harus disesuaikan dengan kebutuhan serta kondisi setiap individu.',
  ],

  references: [
    {
      title: 'Malnutrition',
      author: 'World Health Organization (WHO)',
      url: 'https://www.who.int/news-room/fact-sheets/detail/malnutrition',
    },
    {
      title: 'Malnutrition',
      author: 'UNICEF',
      url: 'https://www.unicef.org/nutrition',
    },
  ],
}

export default lesson
