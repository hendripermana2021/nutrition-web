import type { CoreLesson } from '../lessonTypes'

const lesson: CoreLesson = {
    topic: 'Energy Balance',
    title: 'Keseimbangan Energi',
    englishTitle: 'Energy Balance',
    introduction:
      'Keseimbangan energi menggambarkan hubungan antara energi yang masuk dari makanan dan minuman dengan energi yang digunakan tubuh. Energi dibutuhkan untuk mempertahankan fungsi dasar, mencerna makanan, bergerak, dan mendukung pertumbuhan atau pemulihan. Konsep ini membantu memahami perubahan simpanan energi tubuh, tetapi bukan satu-satunya ukuran kesehatan.',
    objectives: [
      'Menjelaskan komponen utama energi yang digunakan tubuh.',
      'Memahami hubungan asupan, penggunaan, dan simpanan energi tanpa menganggapnya sebagai hitungan yang selalu tepat.',
      'Mengenali faktor biologis dan lingkungan yang memengaruhi kebutuhan energi.',
    ],
    analogy:
      'Bayangkan rekening energi seperti rekening dengan uang masuk dan uang keluar. Makanan dan minuman adalah pemasukan; fungsi organ, pencernaan, dan aktivitas adalah pengeluaran; perubahan saldo adalah perubahan simpanan. Namun tubuh bukan rekening bank yang selalu mengikuti angka pasti: kebutuhan dan penggunaan energi berubah, estimasi memiliki kesalahan, dan kesehatan tidak bisa dinilai dari saldo saja.',
    sections: [
      {
        title: 'Dari mana energi masuk dan ke mana energi digunakan?',
        paragraphs: [
          'Energi makanan terutama berasal dari karbohidrat, protein, dan lemak. Label pangan biasanya menuliskan energi dalam kilokalori (kkal) atau kilojoule (kJ). Nilai energi memberi informasi tentang bahan bakar, tetapi tidak menjelaskan seluruh kualitas makanan, seperti kandungan serat, vitamin, mineral, atau tingkat pengolahan.',
          'Pengeluaran energi total umumnya dibahas melalui beberapa komponen: energi untuk metabolisme istirahat, efek termik makanan (energi yang digunakan untuk mencerna dan memproses makanan), serta aktivitas fisik. Aktivitas mencakup olahraga dan gerak sehari-hari, misalnya berjalan, bekerja, dan melakukan pekerjaan rumah.',
        ],
        points: [
          'Metabolisme istirahat mendukung kerja dasar seperti bernapas, sirkulasi, dan menjaga suhu tubuh.',
          'Efek termik makanan berbeda menurut jumlah dan jenis makanan serta karakteristik individu.',
          'Aktivitas fisik mencakup gerakan terencana dan gerakan spontan sepanjang hari.',
        ],
      },
      {
        title: 'Apa arti “seimbang” dalam jangka waktu?',
        paragraphs: [
          'Jika rata-rata asupan energi dalam suatu periode mendekati energi yang digunakan, simpanan energi tubuh cenderung lebih stabil. Bila asupan rata-rata lebih besar daripada penggunaan, sebagian kelebihan energi dapat disimpan; bila lebih kecil, tubuh dapat menggunakan simpanan. Perubahan berat badan bukan cerminan sempurna dari perubahan energi karena cairan, isi saluran cerna, pertumbuhan, dan faktor lain ikut memengaruhi angka timbangan.',
          'Keseimbangan energi berlangsung dari waktu ke waktu. Satu kali makan atau satu hari tidak menentukan kesehatan maupun perubahan tubuh secara permanen. Respons tubuh juga dapat berubah ketika berat badan, aktivitas, pola tidur, atau asupan berubah; karena itu, rumus sederhana tidak selalu memprediksi perubahan dengan akurat.',
        ],
      },
      {
        title: 'Mengapa kebutuhan energi berbeda?',
        paragraphs: [
          'Usia, ukuran dan komposisi tubuh, tahap pertumbuhan, kehamilan atau menyusui, aktivitas, suhu lingkungan, kondisi kesehatan, serta pemulihan dari penyakit dapat memengaruhi kebutuhan. Dua orang dengan usia yang sama dapat memiliki kebutuhan yang berbeda. Bahkan pada orang yang sama, kebutuhan dapat berubah pada tahap kehidupan yang berbeda.',
          'Tubuh memiliki mekanisme pengaturan lapar, kenyang, dan penggunaan energi, tetapi sinyal ini dapat dipengaruhi oleh tidur, stres, obat, penyakit, kebiasaan, serta lingkungan. Akses terhadap makanan dan kesempatan bergerak juga merupakan bagian dari konteks, bukan semata-mata pilihan individu.',
        ],
      },
      {
        title: 'Menggunakan konsep ini dengan sehat',
        paragraphs: [
          'Keseimbangan energi bermanfaat untuk menjelaskan salah satu aspek fisiologi, bukan untuk memberi nilai moral pada makanan atau tubuh seseorang. Angka kalori memiliki ketidakpastian dan tidak mengukur kecukupan zat gizi, kebugaran, hubungan dengan makanan, atau kondisi kesehatan secara lengkap.',
          'Untuk tujuan kesehatan, pertimbangkan pola makan yang beragam, aktivitas yang sesuai kemampuan, istirahat, dan kondisi medis. Rencana perubahan berat badan atau kebutuhan energi khusus sebaiknya dibahas dengan tenaga kesehatan atau ahli gizi, terutama bagi anak, remaja, ibu hamil, lansia rapuh, dan orang dengan riwayat gangguan makan.',
        ],
      },
    ],
    example:
      'Pada hari kerja seseorang lebih banyak duduk, sedangkan akhir pekan ia berjalan lebih lama. Penggunaan energinya dapat berbeda antara kedua hari itu. Jika ia juga sedang bertumbuh, sakit, atau memulihkan diri, kebutuhan dapat berubah lagi. Jadi angka kebutuhan bukan target kaku yang identik bagi semua hari dan semua orang.',
    takeaways: [
      'Energi masuk berasal dari makanan dan minuman; energi keluar mencakup fungsi istirahat, pencernaan, dan aktivitas.',
      'Perubahan simpanan energi dipengaruhi pola dari waktu ke waktu dan respons tubuh yang dinamis.',
      'Keseimbangan energi tidak sama dengan kualitas diet atau ukuran tunggal kesehatan.',
    ],
  }

export default lesson
