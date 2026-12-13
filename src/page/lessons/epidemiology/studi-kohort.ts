
import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Studi Kohort',
  englishTitle: 'Cohort Study',

  introduction:
    'Studi kohort (cohort study) adalah desain penelitian observasional analitik yang mengelompokkan peserta berdasarkan status paparan (exposure), kemudian mengamati kemunculan hasil atau penyakit (outcome) selama periode tertentu. Peneliti membandingkan kelompok terpapar dan tidak terpapar untuk mengetahui apakah kejadian kesehatan lebih sering muncul pada salah satu kelompok. Studi kohort dapat dilakukan secara prospektif dengan mengumpulkan data tindak lanjut setelah penelitian dimulai, atau secara retrospektif menggunakan catatan masa lalu. Karena paparan dapat diidentifikasi sebelum outcome terjadi, desain ini sangat berguna untuk mempelajari urutan waktu, insidensi, dan hubungan antara faktor risiko dengan berbagai hasil kesehatan.',

  objectives: [
    'Menjelaskan pengertian dan karakteristik studi kohort.',
    'Membedakan kohort prospektif dan retrospektif.',
    'Memahami cara memilih peserta dan membentuk kelompok berdasarkan paparan.',
    'Menjelaskan konsep follow-up dan person-time.',
    'Menghitung insidensi kumulatif dan laju insidensi.',
    'Memahami Risk Ratio, Risk Difference, dan Incidence Rate Ratio.',
    'Mengenali kehilangan tindak lanjut, bias seleksi, bias informasi, dan perancu.',
    'Menentukan kapan studi kohort sesuai digunakan dalam penelitian gizi dan kesehatan.',
  ],

  analogy:
    'Bayangkan seorang peneliti ingin mengetahui apakah kebiasaan berjalan kaki berhubungan dengan risiko hipertensi. Pada awal penelitian, ia mengumpulkan orang-orang yang belum mengalami hipertensi. Peserta kemudian dibagi menjadi dua kelompok: orang yang rutin berjalan kaki dan orang yang tidak rutin berjalan kaki. Peneliti mengikuti kedua kelompok selama beberapa tahun dan mencatat siapa yang mengalami hipertensi. Seperti mengamati dua kelompok yang berjalan melalui jalur berbeda, peneliti membandingkan hasil perjalanan mereka. Namun, agar perbandingan adil, kedua kelompok harus diamati dengan cara yang serupa dan faktor lain seperti usia, pola makan, serta kondisi kesehatan perlu diperhatikan.',

  map: [
    'Tentukan pertanyaan penelitian',
    'Pilih populasi yang sesuai',
    'Identifikasi peserta berdasarkan paparan',
    'Pastikan status outcome pada awal penelitian',
    'Lakukan tindak lanjut (follow-up)',
    'Catat kasus baru dan person-time',
    'Hitung ukuran insidensi dan asosiasi',
    'Evaluasi bias, perancu, dan keterbatasan',
  ],

  sections: [
    {
      title: '1. Apa Itu Studi Kohort?',
      paragraphs: [
        'Studi kohort adalah penelitian observasional analitik yang mengikuti sekelompok orang untuk mengamati apakah suatu outcome muncul selama periode tertentu.',
        'Peserta biasanya dikelompokkan berdasarkan status paparan. Kelompok pertama memiliki paparan yang sedang diteliti, sedangkan kelompok kedua tidak memiliki paparan tersebut atau memiliki tingkat paparan yang berbeda.',
        'Setelah kelompok dibentuk, peneliti mengamati kejadian outcome pada masing-masing kelompok. Contohnya, peneliti membandingkan orang yang merokok dengan orang yang tidak merokok untuk mengetahui perbedaan kejadian penyakit paru.',
        'Studi kohort tidak memberikan intervensi paparan seperti yang dilakukan dalam eksperimen. Peneliti mengamati paparan yang sudah terjadi secara alami atau tercatat dalam data.',
        'Karena peserta diikuti dari status paparan menuju outcome, desain ini memungkinkan peneliti menghitung insidensi dan membandingkan kejadian baru antara kelompok.',
      ],
      points: [
        'Desain observasional analitik.',
        'Peserta dikelompokkan berdasarkan paparan.',
        'Outcome diamati selama periode tindak lanjut.',
        'Dapat mengukur insidensi dan beberapa ukuran asosiasi.',
      ],
    },
    {
      title: '2. Bagaimana Alur Penelitian Kohort?',
      paragraphs: [
        'Langkah pertama adalah menentukan pertanyaan penelitian, termasuk paparan, outcome, populasi, dan periode pengamatan.',
        'Langkah kedua adalah memilih populasi penelitian. Untuk mempelajari kejadian baru suatu penyakit, peserta umumnya harus belum mengalami outcome tersebut pada awal tindak lanjut.',
        'Langkah ketiga adalah mengidentifikasi status paparan peserta. Peneliti dapat membagi mereka menjadi kelompok terpapar dan tidak terpapar, atau menggunakan beberapa kategori tingkat paparan.',
        'Langkah keempat adalah melakukan follow-up. Selama periode ini, peneliti mengumpulkan informasi tentang kemunculan outcome, perubahan paparan, dan kondisi lain yang relevan.',
        'Langkah terakhir adalah membandingkan kejadian outcome antar kelompok menggunakan ukuran seperti insidensi kumulatif, laju insidensi, Risk Ratio, dan Incidence Rate Ratio.',
      ],
      points: [
        'Tentukan populasi dan pertanyaan penelitian.',
        'Pilih peserta yang memenuhi kriteria.',
        'Kelompokkan peserta berdasarkan paparan.',
        'Amati outcome selama periode tindak lanjut.',
        'Hitung dan bandingkan kejadian baru.',
      ],
    },
    {
      title: '3. Memahami Paparan (Exposure)',
      paragraphs: [
        'Paparan adalah faktor atau karakteristik yang ingin diteliti hubungannya dengan outcome. Paparan dapat berupa kebiasaan, kondisi lingkungan, karakteristik biologis, atau faktor sosial.',
        'Dalam penelitian gizi, paparan dapat berupa konsumsi protein, asupan serat, pola makan, aktivitas fisik, atau kebiasaan mengonsumsi makanan tinggi garam.',
        'Paparan perlu didefinisikan secara operasional. Misalnya, aktivitas fisik tinggi dapat ditentukan berdasarkan durasi, frekuensi, intensitas, atau skor dari instrumen yang tervalidasi.',
        'Peneliti juga harus menentukan kapan paparan diukur. Paparan dapat diukur sekali pada awal penelitian atau berulang kali selama follow-up jika kebiasaan peserta mungkin berubah.',
        'Kesalahan klasifikasi paparan dapat menyebabkan estimasi hubungan dengan outcome menjadi kurang akurat. Karena itu, metode pengukuran harus konsisten dan sesuai dengan pertanyaan penelitian.',
      ],
      points: [
        'Paparan dapat berupa faktor perilaku, biologis, lingkungan, atau sosial.',
        'Gunakan definisi operasional yang jelas.',
        'Tentukan metode dan waktu pengukuran.',
        'Pertimbangkan perubahan paparan selama follow-up.',
      ],
    },
    {
      title: '4. Memahami Outcome (Hasil Penelitian)',
      paragraphs: [
        'Outcome adalah kondisi atau kejadian kesehatan yang ingin diamati selama penelitian.',
        'Contohnya meliputi kejadian hipertensi baru, diabetes baru, penurunan kekuatan otot, patah tulang, atau perubahan status gizi.',
        'Outcome harus memiliki definisi yang jelas dan metode pengukuran yang konsisten. Misalnya, hipertensi dapat ditentukan berdasarkan prosedur pengukuran tekanan darah dan kriteria diagnostik yang telah ditetapkan.',
        'Peneliti perlu memastikan bahwa peserta yang dihitung sebagai kasus baru benar-benar belum mengalami outcome pada awal pengamatan.',
        'Jika outcome tidak diukur dengan cara yang sama pada kelompok terpapar dan tidak terpapar, hasil penelitian dapat dipengaruhi bias informasi atau bias deteksi.',
      ],
      points: [
        'Outcome adalah kejadian atau kondisi yang diamati.',
        'Tentukan definisi dan kriteria outcome sejak awal.',
        'Gunakan prosedur pengukuran yang konsisten.',
        'Bedakan kasus baru dengan kasus yang sudah ada.',
      ],
    },
    {
      title: '5. Kohort Prospektif (Prospective Cohort)',
      paragraphs: [
        'Kohort prospektif adalah penelitian yang mengidentifikasi peserta berdasarkan paparan pada awal penelitian, kemudian mengikuti mereka ke masa depan untuk mengamati outcome.',
        'Contohnya, peneliti merekrut 1.000 perempuan berusia 60 tahun ke atas yang belum mengalami osteoporosis. Status aktivitas fisik mereka diukur pada awal penelitian, kemudian mereka diikuti selama lima tahun untuk mencatat kejadian osteoporosis baru.',
        'Keuntungan desain ini adalah peneliti dapat merencanakan pengukuran paparan dan outcome sejak awal. Informasi dapat dikumpulkan dengan instrumen yang sama pada semua peserta.',
        'Kohort prospektif juga memudahkan peneliti mengamati perubahan paparan, faktor kesehatan, dan kondisi peserta selama tindak lanjut.',
        'Namun, desain ini dapat memerlukan waktu lama, biaya besar, dan sumber daya yang cukup banyak. Kehilangan peserta selama follow-up juga dapat menjadi masalah.',
      ],
      points: [
        'Data paparan diidentifikasi pada awal penelitian.',
        'Outcome diamati setelah penelitian dimulai.',
        'Pengukuran dapat direncanakan secara sistematis.',
        'Membutuhkan waktu dan sumber daya untuk follow-up.',
      ],
    },
    {
      title: '6. Kohort Retrospektif (Retrospective Cohort)',
      paragraphs: [
        'Kohort retrospektif menggunakan data atau catatan masa lalu untuk mengidentifikasi paparan dan mengamati outcome yang telah terjadi.',
        'Contohnya, peneliti menggunakan catatan kesehatan pekerja sejak tahun 2015. Berdasarkan catatan tersebut, peserta dikelompokkan menurut paparan di tempat kerja, kemudian kejadian penyakit sampai tahun 2025 dianalisis.',
        'Berbeda dengan kohort prospektif, proses pengumpulan data tidak harus menunggu kejadian outcome di masa depan karena periode pengamatan sudah terjadi.',
        'Desain ini dapat lebih cepat dan hemat biaya jika tersedia data yang lengkap dan berkualitas baik.',
        'Namun, peneliti tidak selalu dapat mengendalikan bagaimana data lama dikumpulkan. Informasi paparan, faktor perancu, atau outcome mungkin tidak lengkap, tidak konsisten, atau tidak tersedia.',
        'Retrospektif tidak berarti otomatis lebih lemah daripada prospektif. Kualitas kesimpulan bergantung pada kualitas data, definisi variabel, proses pemilihan peserta, dan rancangan analisis.',
      ],
      points: [
        'Menggunakan catatan atau data masa lalu.',
        'Paparan dan outcome direkonstruksi dari periode yang telah terjadi.',
        'Dapat lebih cepat dan hemat biaya.',
        'Sangat bergantung pada kelengkapan dan akurasi data lama.',
      ],
    },
    {
      title: '7. Memahami Follow-up atau Tindak Lanjut',
      paragraphs: [
        'Follow-up adalah proses mengamati peserta selama periode penelitian untuk mengetahui apakah outcome terjadi.',
        'Tindak lanjut dapat dilakukan melalui kunjungan langsung, wawancara, pemeriksaan kesehatan, rekam medis, registri penyakit, atau sistem pencatatan lainnya.',
        'Durasi follow-up harus sesuai dengan waktu yang dibutuhkan agar outcome dapat muncul dan terdeteksi.',
        'Selama penelitian, peserta dapat berpindah tempat, menolak melanjutkan, tidak dapat dihubungi, atau meninggal. Peneliti perlu mencatat alasan dan waktu peserta berhenti diamati.',
        'Jika peluang kehilangan tindak lanjut berbeda antara kelompok terpapar dan tidak terpapar, hasil penelitian dapat menjadi bias.',
        'Peneliti juga perlu menentukan bagaimana menangani perubahan paparan, peserta yang meninggal sebelum mengalami outcome, dan kejadian lain yang mengakhiri pengamatan.',
      ],
      points: [
        'Follow-up mengamati kemunculan outcome dari waktu ke waktu.',
        'Gunakan prosedur tindak lanjut yang serupa pada semua kelompok.',
        'Catat waktu dan alasan peserta berhenti diamati.',
        'Tentukan cara menangani kematian dan kejadian yang mengakhiri follow-up.',
      ],
    },
    {
      title: '8. Insidensi Kumulatif (Cumulative Incidence)',
      paragraphs: [
        'Insidensi kumulatif atau cumulative incidence adalah proporsi peserta yang awalnya berisiko dan mengalami outcome baru selama periode tertentu.',
        'Pembilangnya adalah jumlah peserta yang mengalami outcome baru selama periode pengamatan. Penyebutnya adalah jumlah peserta yang berisiko pada awal periode.',
        'Contohnya, terdapat 500 peserta tanpa diabetes pada awal penelitian. Setelah satu tahun, 25 orang mengalami diabetes baru. Insidensi kumulatif adalah 25 dibagi 500, yaitu 5% selama satu tahun.',
        'Angka 5% tersebut menggambarkan risiko teramati selama periode satu tahun pada populasi penelitian, dengan asumsi definisi outcome dan status tindak lanjut telah ditangani secara tepat.',
        'Jika lama follow-up berbeda secara substansial antar peserta atau terdapat penyensoran, analisis survival seperti Kaplan-Meier dapat lebih sesuai daripada sekadar membagi kasus baru dengan jumlah awal.',
      ],
      points: [
        'Insidensi kumulatif = kasus baru / populasi berisiko pada awal.',
        'Hasil berupa proporsi atau risiko selama periode tertentu.',
        'Harus selalu menyebutkan periode pengamatan.',
        'Perbedaan lama follow-up perlu dipertimbangkan.',
      ],
    },
    {
      title: '9. Laju Insidensi (Incidence Rate)',
      paragraphs: [
        'Laju insidensi adalah jumlah kejadian outcome baru dibagi total waktu pengamatan yang disumbangkan oleh peserta yang masih berisiko.',
        'Waktu pengamatan tersebut disebut person-time. Satuannya dapat berupa person-years, person-months, atau person-days.',
        'Contohnya, sebuah kohort mencatat 10 kasus baru selama total 2.000 person-years. Laju insidensinya adalah 10 dibagi 2.000, yaitu 0,005 kasus per person-year atau 5 kasus per 1.000 person-years.',
        'Laju insidensi memperhitungkan bahwa peserta dapat memiliki lama pengamatan yang berbeda.',
        'Laju insidensi bukan probabilitas seseorang mengalami penyakit. Nilainya menggambarkan kecepatan kemunculan kejadian dalam kumpulan waktu pengamatan.',
      ],
      points: [
        'Laju insidensi = kasus baru / total person-time.',
        'Satuan dapat berupa kasus per 1.000 person-years.',
        'Memperhitungkan perbedaan lama pengamatan.',
        'Bukan ukuran probabilitas atau risiko langsung.',
      ],
    },
    {
      title: '10. Memahami Person-Time',
      paragraphs: [
        'Person-time adalah jumlah keseluruhan waktu ketika peserta berada dalam pengamatan dan masih berisiko mengalami outcome.',
        'Misalnya, tiga peserta masing-masing diikuti selama dua tahun, satu tahun, dan tiga tahun. Jika semuanya tetap berisiko selama periode tersebut, total kontribusi pengamatan adalah enam person-years.',
        'Jika peserta mengalami outcome, meninggal, keluar dari penelitian, atau tidak lagi dapat diamati, kontribusi waktu mereka biasanya dihentikan pada saat tersebut sesuai definisi analisis.',
        'Person-time sangat berguna ketika peserta memiliki durasi follow-up yang berbeda. Namun, dua kohort dengan person-time yang sama belum tentu memiliki pola risiko yang sama karena waktu kejadian dapat tersebar secara berbeda.',
        'Penggunaan person-time juga memerlukan definisi yang jelas mengenai awal dan akhir pengamatan serta siapa yang masih dianggap berisiko.',
      ],
      points: [
        'Satu orang diikuti satu tahun = satu person-year.',
        'Total person-time merupakan penjumlahan waktu seluruh peserta.',
        'Waktu pengamatan berakhir sesuai kejadian yang ditentukan dalam protokol.',
        'Person-time digunakan sebagai penyebut laju insidensi.',
      ],
    },
    {
      title: '11. Risk Ratio (RR) atau Risiko Relatif',
      paragraphs: [
        'Risk Ratio adalah perbandingan insidensi kumulatif pada kelompok terpapar dengan insidensi kumulatif pada kelompok tidak terpapar.',
        'Misalnya, selama lima tahun terdapat 40 kasus baru dari 400 orang terpapar, sedangkan pada kelompok tidak terpapar terdapat 20 kasus baru dari 400 orang.',
        'Risiko pada kelompok terpapar adalah 40 dibagi 400 atau 10%. Risiko pada kelompok tidak terpapar adalah 20 dibagi 400 atau 5%.',
        'Risk Ratio adalah 10% dibagi 5%, yaitu 2. Artinya, risiko teramati pada kelompok terpapar adalah dua kali risiko pada kelompok tidak terpapar selama periode lima tahun.',
        'Jika RR = 1, risiko terukur sama pada kedua kelompok. Jika RR lebih besar dari 1, risiko pada kelompok terpapar lebih tinggi. Jika RR lebih kecil dari 1, risiko pada kelompok terpapar lebih rendah.',
        'RR menunjukkan asosiasi dan tidak otomatis membuktikan hubungan sebab-akibat. Perancu, bias, dan kesalahan pengukuran tetap perlu dipertimbangkan.',
      ],
      points: [
        'RR = risiko kelompok terpapar / risiko kelompok tidak terpapar.',
        'RR = 1: tidak ada perbedaan risiko relatif.',
        'RR > 1: risiko lebih tinggi pada kelompok terpapar.',
        'RR < 1: risiko lebih rendah pada kelompok terpapar.',
      ],
    },
    {
      title: '12. Risk Difference (RD) atau Perbedaan Risiko',
      paragraphs: [
        'Risk Difference adalah selisih antara risiko pada kelompok terpapar dan risiko pada kelompok tidak terpapar.',
        'Dengan contoh sebelumnya, risiko pada kelompok terpapar adalah 10%, sedangkan risiko pada kelompok tidak terpapar adalah 5%. Risk Difference adalah 10% dikurangi 5%, yaitu 5 poin persentase.',
        'Artinya, terdapat selisih risiko teramati sebesar lima kasus tambahan per 100 orang selama lima tahun pada kelompok terpapar dibandingkan kelompok tidak terpapar.',
        'RD memberikan informasi tentang perbedaan absolut, sedangkan RR memberikan informasi tentang perbandingan relatif.',
        'Jika RD = 0, tidak ada perbedaan risiko absolut yang terukur. Nilai positif menunjukkan risiko lebih tinggi pada kelompok terpapar, sedangkan nilai negatif menunjukkan risiko lebih rendah.',
        'Interpretasi RD harus selalu menyebutkan periode pengamatan dan populasi yang dibandingkan.',
      ],
      points: [
        'RD = risiko kelompok terpapar − risiko kelompok tidak terpapar.',
        'RD menggunakan satuan selisih proporsi atau poin persentase.',
        'RD menunjukkan perbedaan absolut.',
        'RR menunjukkan perbandingan relatif.',
      ],
    },
    {
      title: '13. Incidence Rate Ratio (IRR)',
      paragraphs: [
        'Incidence Rate Ratio adalah perbandingan laju insidensi antara kelompok terpapar dan tidak terpapar.',
        'Misalnya, laju insidensi pada kelompok terpapar adalah 8 kasus per 1.000 person-years, sedangkan pada kelompok tidak terpapar adalah 4 kasus per 1.000 person-years.',
        'IRR adalah 8 dibagi 4, yaitu 2. Artinya, laju kemunculan outcome pada kelompok terpapar adalah dua kali laju pada kelompok tidak terpapar.',
        'IRR berbeda dari Risk Ratio. RR membandingkan risiko selama periode tertentu, sedangkan IRR membandingkan laju kejadian per unit person-time.',
        'IRR sering dianalisis menggunakan regresi Poisson atau model lain yang sesuai dengan struktur data. Jika terdapat overdispersion atau ketergantungan antar pengamatan, model yang lebih sesuai perlu dipertimbangkan.',
      ],
      points: [
        'IRR = laju insidensi kelompok terpapar / laju insidensi kelompok tidak terpapar.',
        'IRR = 1: laju sama.',
        'IRR > 1: laju lebih tinggi pada kelompok terpapar.',
        'IRR < 1: laju lebih rendah pada kelompok terpapar.',
      ],
    },
    {
      title: '14. Perancu (Confounding) dalam Studi Kohort',
      paragraphs: [
        'Perancu adalah faktor yang dapat mendistorsi hubungan antara paparan dan outcome karena memiliki hubungan kausal yang relevan dengan keduanya.',
        'Contohnya, peneliti ingin mengetahui hubungan aktivitas fisik dengan hipertensi pada lansia. Usia dapat berhubungan dengan tingkat aktivitas fisik sekaligus risiko hipertensi.',
        'Jika kelompok dengan aktivitas fisik rendah memiliki proporsi peserta berusia lebih tua, perbedaan hipertensi yang ditemukan mungkin sebagian dipengaruhi oleh usia.',
        'Perancu dapat dikendalikan melalui rancangan, seperti restriction atau matching, serta analisis seperti stratifikasi, standardisasi, dan regresi multivariabel.',
        'Pemilihan faktor yang perlu dikendalikan sebaiknya didasarkan pada pengetahuan ilmiah dan struktur kausal, bukan hanya karena suatu variabel memiliki nilai p tertentu.',
        'Penyesuaian statistik tidak otomatis menghilangkan semua perancu, terutama jika faktor penting tidak diukur atau diukur dengan buruk.',
      ],
      points: [
        'Identifikasi faktor yang berhubungan dengan paparan dan outcome.',
        'Gunakan pengetahuan ilmiah untuk menentukan faktor penyesuaian.',
        'Pertimbangkan confounding sejak tahap desain.',
        'Penyesuaian statistik tidak mengatasi semua sumber bias.',
      ],
    },
    {
      title: '15. Kehilangan Tindak Lanjut (Loss to Follow-up)',
      paragraphs: [
        'Loss to follow-up terjadi ketika peserta tidak lagi dapat diamati selama periode penelitian sebelum outcome atau akhir pengamatan yang direncanakan.',
        'Contohnya, peserta pindah ke kota lain, tidak lagi merespons, atau memutuskan berhenti berpartisipasi.',
        'Kehilangan tindak lanjut menjadi sangat bermasalah ketika kemungkinan keluar berkaitan dengan paparan dan outcome. Misalnya, peserta dengan aktivitas fisik rendah dan kondisi kesehatan yang memburuk lebih sering berhenti mengikuti penelitian.',
        'Jika peserta yang hilang berbeda secara sistematis dari peserta yang tetap diamati, estimasi risiko dapat menjadi bias.',
        'Peneliti dapat mengurangi masalah ini melalui komunikasi yang baik, prosedur follow-up yang konsisten, pencatatan alasan peserta keluar, serta penggunaan analisis yang sesuai seperti inverse probability weighting ketika asumsi dan data mendukungnya.',
        'Menambah jumlah peserta pada awal penelitian tidak otomatis menghilangkan bias akibat kehilangan tindak lanjut yang tidak acak.',
      ],
      points: [
        'Catat jumlah, waktu, dan alasan peserta keluar.',
        'Bandingkan karakteristik peserta yang bertahan dan yang hilang.',
        'Gunakan prosedur tindak lanjut yang konsisten.',
        'Pertimbangkan analisis sensitivitas atau metode pembobotan jika sesuai.',
      ],
    },
    {
      title: '16. Kelebihan dan Keterbatasan Studi Kohort',
      paragraphs: [
        'Studi kohort dapat mengamati beberapa outcome dari satu paparan. Misalnya, peneliti yang mempelajari kebiasaan merokok dapat mengamati kejadian penyakit paru, penyakit jantung, dan berbagai kondisi kesehatan lainnya.',
        'Desain ini memungkinkan penghitungan insidensi dan membantu memperjelas urutan waktu antara paparan dan outcome.',
        'Kohort juga berguna untuk meneliti paparan yang relatif jarang karena peneliti dapat merekrut peserta berdasarkan keberadaan paparan tersebut.',
        'Namun, kohort dapat memerlukan waktu, biaya, dan jumlah peserta yang besar. Desain ini kurang efisien untuk outcome yang sangat jarang atau memiliki masa laten sangat panjang, terutama jika tidak tersedia data historis yang baik.',
        'Perubahan paparan, kehilangan tindak lanjut, perancu, dan kesalahan pengukuran dapat memengaruhi hasil penelitian.',
        'Walaupun paparan diukur sebelum outcome, desain observasional kohort tetap tidak otomatis membuktikan kausalitas. Peneliti perlu mengevaluasi penjelasan alternatif dan kualitas rancangan.',
      ],
      points: [
        'Dapat mengukur insidensi.',
        'Dapat meneliti beberapa outcome dari satu paparan.',
        'Membantu memahami urutan waktu.',
        'Berguna untuk paparan yang jarang.',
        'Dapat membutuhkan biaya dan waktu besar.',
        'Rentan terhadap perancu dan kehilangan tindak lanjut.',
      ],
    },
    {
      title: '17. Penerapan dalam Penelitian Gizi dan Kesehatan Lansia',
      paragraphs: [
        'Bayangkan seorang peneliti ingin mengetahui apakah asupan protein berhubungan dengan penurunan kekuatan otot pada perempuan lanjut usia.',
        'Peneliti merekrut perempuan berusia 60 tahun ke atas yang belum mengalami kondisi penurunan kekuatan otot sesuai definisi outcome penelitian.',
        'Pada awal penelitian, asupan protein diukur menggunakan metode penilaian konsumsi makanan yang sesuai. Peserta kemudian dikelompokkan berdasarkan tingkat asupan protein.',
        'Selama beberapa tahun, peneliti melakukan pengukuran kekuatan otot secara berkala dan mencatat peserta yang mengalami penurunan sesuai kriteria yang telah ditentukan.',
        'Peneliti menghitung insidensi pada setiap kelompok dan membandingkan risiko atau laju kejadian.',
        'Faktor seperti usia, aktivitas fisik, kondisi kesehatan, asupan energi, dan penyakit kronis perlu dipertimbangkan karena dapat memengaruhi hubungan antara asupan protein dan kekuatan otot.',
        'Penelitian ini dapat membantu memahami hubungan temporal antara asupan protein dan perubahan fungsi otot. Namun, kesimpulan kausal tetap membutuhkan evaluasi terhadap perancu, bias, dan kemungkinan perubahan pola makan akibat kondisi kesehatan peserta.',
      ],
      points: [
        'Paparan: tingkat asupan protein.',
        'Outcome: penurunan kekuatan otot yang baru terjadi.',
        'Populasi: perempuan lanjut usia.',
        'Follow-up: pengukuran berkala.',
        'Perancu potensial: usia, aktivitas fisik, energi, dan kondisi kesehatan.',
      ],
    },
    {
      title: '18. Cara Melaporkan Hasil Penelitian Kohort',
      paragraphs: [
        'Laporan studi kohort harus menjelaskan sumber populasi, kriteria pemilihan peserta, definisi paparan dan outcome, serta waktu awal dan akhir pengamatan.',
        'Peneliti perlu melaporkan jumlah peserta pada setiap kelompok, durasi follow-up, jumlah kasus baru, dan jumlah peserta yang hilang selama tindak lanjut.',
        'Ukuran hasil harus sesuai dengan desain dan data. Insidensi kumulatif dapat dilaporkan sebagai risiko selama periode tertentu, sedangkan laju insidensi dilaporkan dengan penyebut person-time.',
        'Jika membandingkan kelompok, peneliti dapat melaporkan Risk Ratio, Risk Difference, atau Incidence Rate Ratio beserta interval kepercayaan 95%.',
        'Faktor perancu yang dipertimbangkan dan metode penyesuaian statistik harus dijelaskan. Peneliti juga harus melaporkan bagaimana perubahan paparan, kematian, dan kehilangan tindak lanjut ditangani.',
        'Kesimpulan harus membedakan antara asosiasi yang diamati dan hubungan sebab-akibat yang dapat didukung oleh rancangan serta asumsi penelitian.',
      ],
      points: [
        'Jelaskan populasi dan kriteria peserta.',
        'Jelaskan definisi paparan dan outcome.',
        'Laporkan durasi follow-up dan jumlah kasus baru.',
        'Laporkan kehilangan tindak lanjut.',
        'Sertakan ukuran asosiasi dan interval kepercayaan.',
        'Jelaskan pengendalian perancu dan keterbatasan penelitian.',
      ],
    },
  ],

  formula: [
    {
      label: 'Insidensi Kumulatif',
      expression:
        'Cumulative Incidence = Kasus baru / Populasi berisiko pada awal periode',
    },
    {
      label: 'Laju Insidensi',
      expression:
        'Incidence Rate = Kasus baru / Total person-time',
    },
    {
      label: 'Risk Ratio',
      expression:
        'RR = Risiko pada kelompok terpapar / Risiko pada kelompok tidak terpapar',
    },
    {
      label: 'Risk Difference',
      expression:
        'RD = Risiko pada kelompok terpapar - Risiko pada kelompok tidak terpapar',
    },
    {
      label: 'Incidence Rate Ratio',
      expression:
        'IRR = Laju insidensi kelompok terpapar / Laju insidensi kelompok tidak terpapar',
    },
  ],

  example:
    'Seorang peneliti ingin mengetahui apakah aktivitas fisik rendah berhubungan dengan kejadian hipertensi pada perempuan berusia 60 tahun ke atas. Peneliti merekrut 800 perempuan yang belum mengalami hipertensi pada awal penelitian. Sebanyak 400 orang memiliki aktivitas fisik rendah dan 400 orang memiliki aktivitas fisik lebih tinggi. Selama lima tahun, ditemukan 80 kasus hipertensi baru pada kelompok aktivitas rendah dan 40 kasus pada kelompok aktivitas lebih tinggi. Risiko pada kelompok aktivitas rendah adalah 80/400 = 20%, sedangkan risiko pada kelompok aktivitas lebih tinggi adalah 40/400 = 10%. Risk Ratio = 20%/10% = 2. Risk Difference = 20% - 10% = 10 poin persentase. Artinya, risiko teramati pada kelompok aktivitas rendah adalah dua kali risiko pada kelompok aktivitas lebih tinggi, dengan selisih absolut 10 poin persentase selama lima tahun. Hasil ini menunjukkan asosiasi, bukan bukti bahwa aktivitas fisik rendah pasti menyebabkan hipertensi. Peneliti tetap harus mempertimbangkan usia, pola makan, kondisi kesehatan, dan faktor perancu lainnya.',

  takeaways: [
    'Studi kohort mengelompokkan peserta berdasarkan paparan dan mengamati outcome selama waktu tertentu.',
    'Peserta umumnya belum mengalami outcome yang diteliti pada awal pengamatan jika tujuan penelitian adalah menghitung kasus baru.',
    'Kohort prospektif mengamati outcome setelah penelitian dimulai.',
    'Kohort retrospektif menggunakan catatan atau data masa lalu.',
    'Follow-up merupakan bagian penting dalam studi kohort.',
    'Insidensi kumulatif mengukur proporsi peserta yang mengalami outcome selama periode tertentu.',
    'Laju insidensi membandingkan kasus baru dengan total person-time.',
    'Risk Ratio membandingkan risiko antara kelompok terpapar dan tidak terpapar.',
    'Risk Difference menunjukkan selisih absolut risiko dalam poin persentase.',
    'Incidence Rate Ratio membandingkan laju insidensi antar kelompok.',
    'Perancu, perubahan paparan, dan loss to follow-up dapat memengaruhi hasil.',
    'Studi kohort membantu memperjelas urutan waktu, tetapi tidak otomatis membuktikan kausalitas.',
  ],

  quiz: {
    question:
      'Seorang peneliti merekrut peserta yang belum mengalami diabetes, mengelompokkan mereka berdasarkan tingkat aktivitas fisik, kemudian mengikuti kedua kelompok selama lima tahun untuk mengamati kejadian diabetes baru. Desain penelitian apakah yang digunakan?',
    options: [
      'Studi kasus-kontrol',
      'Studi kohort',
      'Studi potong lintang',
      'Studi ekologi',
    ],
    answer: 'Studi kohort',
    explanation:
      'Studi kohort dimulai dengan mengelompokkan peserta berdasarkan paparan, seperti tingkat aktivitas fisik, kemudian mengamati kemunculan outcome baru selama periode follow-up. Karena peserta diamati dari paparan menuju outcome, peneliti dapat menghitung insidensi dan membandingkan risiko atau laju kejadian.',
  },

  glossary: [
    {
      term: 'Kohort (Cohort)',
      definition:
        'Kelompok peserta yang diamati selama periode tertentu untuk mempelajari kemunculan kejadian atau perubahan kesehatan.',
    },
    {
      term: 'Studi Kohort (Cohort Study)',
      definition:
        'Desain penelitian observasional analitik yang mengelompokkan peserta berdasarkan paparan dan mengamati outcome dari waktu ke waktu.',
    },
    {
      term: 'Paparan (Exposure)',
      definition:
        'Faktor atau karakteristik yang ingin diteliti hubungannya dengan outcome.',
    },
    {
      term: 'Outcome',
      definition:
        'Kondisi atau kejadian kesehatan yang menjadi hasil utama penelitian.',
    },
    {
      term: 'Kohort Prospektif (Prospective Cohort)',
      definition:
        'Studi kohort yang mengidentifikasi paparan terlebih dahulu dan mengamati outcome setelah penelitian dimulai.',
    },
    {
      term: 'Kohort Retrospektif (Retrospective Cohort)',
      definition:
        'Studi kohort yang menggunakan catatan atau data masa lalu untuk mengidentifikasi paparan dan outcome.',
    },
    {
      term: 'Follow-up',
      definition:
        'Proses mengamati peserta selama periode penelitian untuk mencatat kemunculan outcome atau perubahan kondisi.',
    },
    {
      term: 'Insidensi Kumulatif (Cumulative Incidence)',
      definition:
        'Proporsi peserta yang awalnya berisiko dan mengalami outcome baru selama periode tertentu.',
    },
    {
      term: 'Laju Insidensi (Incidence Rate)',
      definition:
        'Jumlah kejadian baru dibagi total waktu pengamatan atau person-time.',
    },
    {
      term: 'Person-Time',
      definition:
        'Total waktu pengamatan yang disumbangkan oleh peserta selama mereka masih berisiko mengalami outcome.',
    },
    {
      term: 'Risk Ratio (RR)',
      definition:
        'Perbandingan risiko outcome antara kelompok terpapar dan kelompok tidak terpapar.',
    },
    {
      term: 'Risk Difference (RD)',
      definition:
        'Selisih risiko outcome antara kelompok terpapar dan kelompok tidak terpapar.',
    },
    {
      term: 'Incidence Rate Ratio (IRR)',
      definition:
        'Perbandingan laju insidensi antara kelompok terpapar dan kelompok tidak terpapar.',
    },
    {
      term: 'Loss to Follow-up',
      definition:
        'Kondisi ketika peserta tidak lagi dapat diamati sebelum periode tindak lanjut yang direncanakan selesai.',
    },
    {
      term: 'Perancu (Confounder)',
      definition:
        'Faktor yang dapat mendistorsi hubungan paparan dan outcome karena memiliki hubungan kausal yang relevan dengan keduanya.',
    },
    {
      term: 'Penyensoran (Censoring)',
      definition:
        'Kondisi ketika waktu kejadian outcome tidak diketahui secara lengkap karena pengamatan peserta berakhir sebelum kejadian teramati.',
    },
    {
      term: 'Interval Kepercayaan (Confidence Interval)',
      definition:
        'Rentang estimasi yang menggambarkan ketidakpastian ukuran statistik berdasarkan metode analisis yang digunakan.',
    },
  ],
}

export default lesson
