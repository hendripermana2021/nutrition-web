
import type { CoreLesson } from '../lessonTypes'

// Dasar pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Usulan S3 bersifat hipotesis, bukan hasil tesis atau kesimpulan kausal.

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
    "Membedakan hipotesis risiko malnutrisi dari prevalensi malnutrisi yang benar-benar diukur.",
  ],

  analogy:
    "Tubuh seperti rumah yang dibangun dengan berbagai bahan. Terlalu sedikit bahan, bahan penting yang hilang, atau campuran yang tidak seimbang dapat menimbulkan masalah. Jumlah bahan yang banyak tidak menjamin semua jenis bahan tersedia.",

  sections: [
    {
      title: '1. Bentuk-bentuk malnutrisi',
      paragraphs: [
        'Malnutrisi dapat dibagi menjadi tiga kelompok besar: kekurangan gizi (undernutrition), malnutrisi terkait mikronutrien (kekurangan atau kelebihan), serta berat badan berlebih, obesitas dan penyakit tidak menular terkait pola makan. Ketiganya dapat terjadi pada usia dan kelompok masyarakat yang berbeda.',
        'Kekurangan gizi terjadi ketika tubuh tidak mendapatkan energi atau protein yang cukup. Pada anak, kondisi ini dapat menyebabkan pertumbuhan terhambat atau berat badan tidak sesuai dengan pertumbuhan yang diharapkan. Pada orang dewasa, kondisi ini dapat ditandai dengan penurunan berat badan dan massa otot.',
        'Kekurangan mikronutrien terjadi ketika tubuh tidak memperoleh vitamin atau mineral dalam jumlah yang dibutuhkan. Contohnya adalah kekurangan zat besi yang dapat menyebabkan anemia, kekurangan vitamin A yang dapat mengganggu penglihatan, dan kekurangan yodium yang dapat memengaruhi fungsi tiroid.',
        'Berat badan berlebih dan obesitas berkaitan dengan penumpukan lemak tubuh yang dapat dipengaruhi keseimbangan energi jangka panjang serta berbagai faktor biologis, sosial dan lingkungan. Penyakit tidak menular terkait pola makan juga termasuk dalam kelompok ini. Kelebihan berat badan juga dapat terjadi bersamaan dengan kekurangan vitamin atau mineral.',
      ],
      points: [
        'Undernutrition: kekurangan energi dan/atau protein.',
        'Micronutrient-related malnutrition: kekurangan atau kelebihan vitamin atau mineral.',
        'Overweight, obesity and diet-related NCDs: berat badan berlebih, obesitas dan penyakit tidak menular terkait pola makan.',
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
    {
      title: "5. Asupan tidak memadai dan malnutrisi bukan indikator yang sama",
      paragraphs: [
        "FAO (2018, hlm. 79–80) membedakan pengukuran rata-rata asupan kelompok dari perkiraan proporsi populasi yang berisiko mengalami asupan tidak memadai. Untuk memperkirakan distribusi asupan biasa, dibutuhkan pengukuran ulang dan pengolahan variasi harian.",
        "Risiko asupan tidak memadai tidak sama dengan prevalensi malnutrisi klinis. Jika ingin menghitung prevalensi suatu kondisi, definisikan kondisi dan populasi yang dinilai terlebih dahulu (WHO, 2006, hlm. 15–22).",
        "Contoh penelitian: survei asupan dapat mengidentifikasi kelompok yang membutuhkan penilaian lebih lanjut, tetapi hasilnya tidak cukup untuk memastikan diagnosis atau menentukan terapi individu.",
      ],
    },
    {
      title: "6. Penerapan tesis S2: hipotesis risiko malnutrisi",
      paragraphs: [
        "Dalam survei daring tesis Ivo Yuliana (2026), sejumlah perilaku seperti melewatkan sarapan dan sering mengonsumsi makanan instan berbeda menurut caregiving, khususnya pada laki-laki. Namun survei tersebut tidak mengukur diagnosis malnutrisi atau jumlah asupan zat gizi secara kuantitatif.",
        "Perilaku makan dapat menjadi petunjuk untuk merumuskan hipotesis, tetapi tidak cukup untuk menyatakan seseorang mengalami malnutrisi. Bahkan kelompok yang memiliki rata-rata asupan serupa dapat memiliki distribusi asupan dan kebutuhan yang berbeda (FAO, 2018, bab 4).",
        "Pengembangan S3 (usulan): jika fokusnya malnutrisi caregiver, pilih alat skrining tervalidasi untuk populasi sasaran dan kriteria konfirmasi yang sesuai. Bedakan prevalensi risiko skrining dari prevalensi kondisi terdiagnosis, tentukan penyebut populasi, dan pertimbangkan penyakit serta faktor sosial (WHO, 2006, bab 2–3).",
      ],
    },
  ],

  example:
    "Contoh ilustratif: seorang caregiver sering melewatkan sarapan, tetapi informasi total asupan, perubahan berat badan dan kondisi tubuhnya belum diketahui. Peneliti boleh menyusun hipotesis tentang risiko gizi, tetapi belum dapat menyimpulkan bahwa orang tersebut mengalami malnutrisi.",

  takeaways: [
    'Malnutrisi mencakup kekurangan gizi, ketidakseimbangan mikronutrien, serta kelebihan gizi.',
    'Seseorang dapat mengalami berat badan berlebih sekaligus kekurangan vitamin atau mineral.',
    'Malnutrisi disebabkan oleh berbagai faktor, termasuk asupan makanan, penyakit, kondisi sosial, dan lingkungan.',
    'Skrining membantu mengenali risiko, sedangkan diagnosis membutuhkan penilaian lebih lanjut.',
    'Pencegahan dan penanganan harus disesuaikan dengan kebutuhan serta kondisi setiap individu.',
    "Hasil tentang perilaku makan caregiver tidak dapat digunakan langsung untuk menghitung prevalensi malnutrisi.",
  ],

  references: [
    {
      title: "Dietary Assessment (2018) — Tujuan pengukuran dan risiko asupan tidak memadai, hlm. 79–80",
      author: "FAO",
      url: "https://www.fao.org/3/i9940en/I9940EN.pdf#page=97",
    },
    {
      title: "Basic Epidemiology, edisi 2 (2006) — Definisi kondisi dan prevalensi, hlm. 15–22",
      author: "R. Bonita, R. Beaglehole, T. Kjellström (WHO)",
      url: "https://iris.who.int/bitstream/handle/10665/43541/9241547073_eng.pdf?sequence=1#page=28",
    },
    {
      title: 'Malnutrition (2024) — definisi dan kelompok malnutrisi',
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
