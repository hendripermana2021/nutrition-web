
import type { StudyLesson } from '../lessonTypes'

const lesson: StudyLesson = {
  topic: 'Bias Informasi',
  englishTitle: 'Information Bias',

  introduction:
    'Bias informasi (information bias) adalah kesalahan sistematis dalam mengukur, mencatat, atau mengklasifikasikan informasi tentang paparan, hasil kesehatan, atau variabel lainnya. Bayangkan seorang peneliti ingin mengetahui hubungan antara kebiasaan makan dan penyakit diabetes. Jika peserta salah mengingat makanan yang dikonsumsi, alat ukur tidak akurat, atau pewawancara memberikan pertanyaan yang berbeda kepada setiap kelompok, informasi yang dikumpulkan mungkin tidak menggambarkan keadaan sebenarnya. Akibatnya, hubungan yang ditemukan dapat terlihat lebih kuat, lebih lemah, atau berbeda dari hubungan yang sebenarnya. Oleh karena itu, peneliti perlu memahami sumber kesalahan pengukuran dan cara mencegahnya sejak awal penelitian.',

  objectives: [
    'Menjelaskan pengertian bias informasi dan kesalahan pengukuran.',
    'Membedakan kesalahan klasifikasi paparan dan hasil kesehatan.',
    'Mengenali bias ingatan, bias pewawancara, bias pelaporan, dan kesalahan alat ukur.',
    'Membedakan salah klasifikasi diferensial dan nondiferensial.',
    'Memahami bahwa kesalahan pengukuran tidak selalu memiliki arah dampak yang sama.',
    'Menjelaskan cara meningkatkan kualitas dan konsistensi pengumpulan data.',
  ],

  analogy:
    'Bayangkan kamu sedang menimbang berat badan sepuluh orang menggunakan timbangan. Timbangan pertama selalu menunjukkan berat 2 kilogram lebih tinggi daripada berat sebenarnya. Ini adalah kesalahan sistematis karena hasil pengukuran selalu bergeser ke arah yang sama. Sekarang bayangkan timbangan kedua kadang menunjukkan angka lebih tinggi dan kadang lebih rendah tanpa pola tertentu. Ini lebih mirip kesalahan acak. Dalam penelitian, bias informasi terjadi ketika kesalahan pengukuran memiliki pola tertentu yang membuat informasi yang dikumpulkan menyimpang secara sistematis. Jika kesalahan tersebut berbeda antara kelompok penelitian, perbandingannya dapat menjadi tidak adil.',

  map: [
    'Tentukan apa yang ingin diukur',
    'Pahami sumber kesalahan pengukuran',
    'Kenali bias informasi',
    'Periksa salah klasifikasi',
    'Bedakan kesalahan diferensial dan nondiferensial',
    'Perbaiki alat dan prosedur pengukuran',
    'Evaluasi kualitas data',
  ],

  sections: [
    {
      title: '1. Apa itu bias informasi?',
      paragraphs: [
        'Dalam penelitian, peneliti mengumpulkan informasi untuk menjawab pertanyaan ilmiah. Informasi tersebut dapat berupa usia, berat badan, tinggi badan, kebiasaan makan, aktivitas fisik, atau diagnosis penyakit.',
        'Bias informasi terjadi ketika proses pengumpulan atau pengukuran informasi menghasilkan kesalahan sistematis. Artinya, kesalahan tersebut tidak hanya terjadi secara kebetulan, tetapi memiliki pola tertentu yang dapat memengaruhi hasil penelitian.',
        'Contohnya, peneliti menggunakan alat pengukur tinggi badan yang tidak terpasang dengan benar. Jika alat tersebut selalu menunjukkan tinggi badan lebih rendah daripada keadaan sebenarnya, hasil pengukuran akan mengalami pergeseran sistematis.',
        'Bias informasi dapat terjadi pada variabel paparan, hasil kesehatan, maupun variabel lain yang digunakan dalam analisis. Kesalahan pada satu variabel saja dapat memengaruhi kesimpulan penelitian.',
      ],
      points: [
        'Paparan (exposure): faktor yang sedang diteliti, seperti konsumsi makanan atau aktivitas fisik.',
        'Hasil (outcome): kondisi yang ingin diketahui, seperti diabetes atau hipertensi.',
        'Pengukuran: proses mendapatkan informasi tentang variabel penelitian.',
        'Salah klasifikasi: memasukkan seseorang atau suatu hasil pengukuran ke kategori yang keliru.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=80',
        alt: 'Peneliti memeriksa dokumen dan data penelitian',
        caption: 'Kualitas informasi yang dikumpulkan memengaruhi kualitas hasil penelitian.',
        position: 'middle',
      },
    },

    {
      title: '2. Kesalahan acak dan kesalahan sistematis',
      paragraphs: [
        'Tidak semua kesalahan pengukuran disebut bias. Dalam penelitian, kita perlu membedakan kesalahan acak (random error) dan kesalahan sistematis (systematic error).',
        'Kesalahan acak terjadi ketika hasil pengukuran berubah-ubah tanpa pola tetap. Misalnya, timbangan yang sama kadang menunjukkan 60,1 kg, kadang 60,3 kg, dan kadang 59,9 kg untuk berat yang sebenarnya relatif sama.',
        'Kesalahan sistematis terjadi ketika pengukuran menyimpang secara konsisten ke arah tertentu. Misalnya, timbangan selalu menunjukkan berat 2 kg lebih tinggi karena tidak dikalibrasi dengan benar.',
        'Kesalahan acak dapat mengurangi ketepatan atau presisi pengukuran. Kesalahan sistematis dapat mengurangi akurasi dan menimbulkan bias. Namun, kesalahan acak juga dapat memengaruhi estimasi hubungan statistik, sehingga keduanya tetap perlu diperhatikan.',
      ],
      points: [
        'Random error: hasil berubah-ubah tanpa pola sistematis.',
        'Systematic error: hasil menyimpang secara konsisten.',
        'Akurasi (accuracy): kedekatan hasil pengukuran dengan nilai sebenarnya.',
        'Presisi (precision): konsistensi hasil pengukuran ketika dilakukan berulang.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80',
        alt: 'Peralatan pemeriksaan dan pengukuran kesehatan',
        caption: 'Alat ukur yang akurat dan konsisten membantu menghasilkan data yang berkualitas.',
        position: 'middle',
      },
    },

    {
      title: '3. Sumber bias informasi',
      paragraphs: [
        'Bias informasi dapat muncul dari banyak bagian dalam proses penelitian. Salah satunya adalah alat ukur yang tidak akurat atau tidak dikalibrasi. Contohnya, alat pengukur tekanan darah yang memberikan hasil terlalu tinggi.',
        'Sumber lainnya adalah definisi operasional yang tidak jelas. Jika dua petugas menggunakan definisi kasus yang berbeda, orang yang sama mungkin dikategorikan sebagai sakit oleh petugas pertama tetapi tidak oleh petugas kedua.',
        'Pencatatan yang tidak lengkap, pertanyaan kuesioner yang membingungkan, kesalahan kode data, dan perubahan sistem administrasi juga dapat menyebabkan informasi tidak sesuai keadaan sebenarnya.',
        'Selain itu, cara peserta mengingat atau melaporkan informasi dapat memengaruhi kualitas data. Hal ini sering ditemukan pada penelitian yang mengandalkan wawancara atau kuesioner.',
      ],
      points: [
        'Alat ukur yang rusak atau tidak dikalibrasi.',
        'Definisi variabel atau kasus yang tidak konsisten.',
        'Kesalahan pencatatan dan pengkodean.',
        'Pertanyaan yang mengarahkan jawaban.',
        'Perbedaan cara mengingat atau melaporkan informasi.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=1200&q=80',
        alt: 'Petugas kesehatan melakukan pemeriksaan menggunakan alat medis',
        caption: 'Prosedur dan alat pemeriksaan harus sesuai standar.',
        position: 'middle',
      },
    },

    {
      title: '4. Bias ingatan (Recall Bias)',
      paragraphs: [
        'Recall bias adalah bias informasi yang terjadi ketika peserta mengingat paparan atau kejadian masa lalu secara tidak akurat. Bias ini sering menjadi perhatian dalam penelitian yang meminta peserta mengingat kebiasaan mereka sebelumnya.',
        'Contohnya, peneliti ingin mengetahui apakah konsumsi makanan tertentu berhubungan dengan penyakit. Peserta yang sudah didiagnosis penyakit mungkin lebih berusaha mengingat makanan yang pernah dikonsumsi karena ingin mengetahui penyebab penyakitnya.',
        'Sebaliknya, peserta yang tidak mengalami penyakit mungkin tidak terlalu memperhatikan atau mengingat makanan yang sama. Akibatnya, informasi yang dilaporkan kedua kelompok dapat berbeda karena cara mengingat, bukan semata-mata karena pola makan mereka memang berbeda.',
        'Recall bias sering dibahas dalam penelitian kasus-kontrol karena peneliti meminta peserta mengingat paparan yang terjadi sebelum penyakit muncul. Namun, kesalahan ingatan juga dapat ditemukan dalam jenis penelitian lainnya.',
      ],
      points: [
        'Recall: mengingat kembali informasi masa lalu.',
        'Recall bias: perbedaan sistematis dalam mengingat informasi antar kelompok.',
        'Contoh: pasien lebih teliti mengingat makanan sebelum sakit dibandingkan kelompok kontrol.',
        'Pencegahan: gunakan periode ingatan yang jelas, alat bantu porsi, catatan makanan, atau sumber data lain bila tersedia.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=1200&q=80',
        alt: 'Seseorang menuliskan catatan dan kegiatan sehari-hari',
        caption: 'Catatan yang dibuat secara rutin dapat membantu mengurangi ketergantungan pada ingatan.',
        position: 'middle',
      },
    },

    {
      title: '5. Bias pewawancara dan bias pelaporan',
      paragraphs: [
        'Bias pewawancara (interviewer bias) terjadi ketika cara pewawancara bertanya, memberikan penjelasan, atau mencatat jawaban memengaruhi informasi yang diperoleh.',
        'Misalnya, seorang pewawancara mengetahui bahwa peserta termasuk kelompok yang memiliki penyakit. Tanpa disadari, ia mungkin bertanya lebih rinci tentang kebiasaan makan peserta tersebut dibandingkan kepada peserta yang tidak sakit.',
        'Bias pelaporan (reporting bias) dapat terjadi ketika peserta memberikan informasi yang berbeda dari keadaan sebenarnya. Salah satu contohnya adalah social desirability bias, yaitu ketika seseorang memberikan jawaban yang dianggap lebih baik atau lebih dapat diterima secara sosial.',
        'Contohnya, seseorang mungkin melaporkan bahwa ia makan sayuran setiap hari, padahal kenyataannya hanya beberapa kali dalam seminggu. Peserta tidak selalu bermaksud berbohong; rasa malu, ingatan, dan cara pertanyaan disampaikan dapat memengaruhi jawaban.',
      ],
      points: [
        'Interviewer bias: informasi dipengaruhi cara pewawancara melakukan wawancara.',
        'Social desirability bias: peserta memberikan jawaban yang dianggap lebih baik secara sosial.',
        'Pencegahan: gunakan panduan wawancara standar, pertanyaan netral, dan pelatihan pewawancara.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&q=80',
        alt: 'Beberapa orang melakukan diskusi atau wawancara',
        caption: 'Wawancara yang netral dan konsisten membantu mengurangi pengaruh pewawancara.',
        position: 'middle',
      },
    },

    {
      title: '6. Salah klasifikasi paparan dan hasil',
      paragraphs: [
        'Salah klasifikasi (misclassification) terjadi ketika seseorang, paparan, atau hasil kesehatan dimasukkan ke dalam kategori yang tidak sesuai dengan keadaan sebenarnya.',
        'Misalnya, penelitian membagi peserta menjadi dua kelompok: aktif secara fisik dan tidak aktif secara fisik. Seseorang yang sebenarnya jarang berolahraga mungkin dimasukkan ke kelompok aktif karena kesalahan dalam pengisian kuesioner.',
        'Salah klasifikasi juga dapat terjadi pada hasil kesehatan. Misalnya, seseorang yang memiliki hipertensi dikategorikan tidak hipertensi karena pengukuran tekanan darah dilakukan dengan prosedur yang tidak tepat.',
        'Kesalahan klasifikasi paparan dan hasil dapat mengubah hubungan yang terlihat antara kedua variabel. Karena itu, peneliti harus memastikan bahwa definisi dan prosedur klasifikasi dibuat dengan jelas.',
      ],
      points: [
        'Exposure misclassification: kesalahan mengelompokkan paparan.',
        'Outcome misclassification: kesalahan mengelompokkan hasil kesehatan.',
        'Contoh paparan: orang yang tidak aktif dikategorikan aktif.',
        'Contoh hasil: peserta dengan hipertensi dikategorikan tidak hipertensi.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&q=80',
        alt: 'Seseorang memasukkan informasi ke dalam komputer',
        caption: 'Kesalahan pencatatan dan klasifikasi dapat mengubah informasi penelitian.',
        position: 'middle',
      },
    },

    {
      title: '7. Salah klasifikasi diferensial (Differential Misclassification)',
      paragraphs: [
        'Salah klasifikasi diferensial terjadi ketika kemungkinan atau pola kesalahan klasifikasi berbeda menurut kelompok tertentu. Dalam penelitian paparan dan hasil, salah satu contohnya adalah ketika status penyakit memengaruhi ketelitian peserta dalam mengingat paparan sebelumnya.',
        'Bayangkan penelitian kasus-kontrol tentang konsumsi makanan tertentu dan penyakit. Peserta yang mengalami penyakit mungkin lebih sering mengingat dan melaporkan konsumsi makanan tersebut dibandingkan peserta yang tidak mengalami penyakit.',
        'Karena cara pelaporan berbeda antara kelompok kasus dan kontrol, kesalahan klasifikasi paparan dapat terjadi secara diferensial. Hasil penelitian dapat terlihat lebih kuat atau lebih lemah daripada hubungan sebenarnya.',
        'Dampak salah klasifikasi diferensial tidak memiliki satu arah yang selalu sama. Kesalahan dapat menggeser hasil menuju nilai nol, menjauhi nilai nol, atau bahkan mengubah arah hubungan, tergantung pola kesalahannya.',
      ],
      points: [
        'Kesalahan pengukuran berbeda antar kelompok.',
        'Contoh: kelompok kasus mengingat paparan dengan lebih rinci daripada kelompok kontrol.',
        'Dampak: dapat memperbesar, memperkecil, atau mengubah arah asosiasi.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1200&q=80',
        alt: 'Seseorang sedang melakukan wawancara atau konsultasi',
        caption: 'Perbedaan cara memperoleh informasi antar kelompok dapat memengaruhi perbandingan.',
        position: 'middle',
      },
    },

    {
      title: '8. Salah klasifikasi nondiferensial (Non-differential Misclassification)',
      paragraphs: [
        'Salah klasifikasi nondiferensial terjadi ketika pola kesalahan pengukuran relatif serupa pada kelompok yang dibandingkan. Artinya, kemungkinan kesalahan tidak berbeda secara sistematis menurut kelompok lain yang menjadi pembanding.',
        'Contohnya, sebuah kuesioner aktivitas fisik memiliki keterbatasan yang sama ketika digunakan pada kelompok dengan dan tanpa penyakit. Kedua kelompok sama-sama dapat salah melaporkan jumlah aktivitas fisik.',
        'Dalam situasi sederhana, khususnya ketika paparan dikategorikan menjadi dua kelompok dan kesalahan klasifikasi paparan tidak bergantung pada status hasil, salah klasifikasi nondiferensial sering menggeser asosiasi menuju nilai nol. Namun, aturan ini tidak berlaku untuk semua situasi.',
        'Jika terdapat lebih dari dua kategori, kesalahan pada variabel hasil, atau struktur kesalahan yang lebih kompleks, arah dampaknya dapat berbeda. Karena itu, peneliti tidak boleh langsung menganggap bahwa semua kesalahan nondiferensial pasti membuat hubungan terlihat lebih lemah.',
      ],
      points: [
        'Pola kesalahan relatif serupa pada kelompok yang dibandingkan.',
        'Contoh: kuesioner memiliki keterbatasan yang sama pada kedua kelompok.',
        'Dalam kondisi sederhana, asosiasi sering bergeser menuju nilai nol.',
        'Dampak sebenarnya bergantung pada jenis variabel dan pola kesalahan.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80',
        alt: 'Grafik dan visualisasi data penelitian',
        caption: 'Pola kesalahan pengukuran perlu dipertimbangkan ketika menafsirkan hasil analisis.',
        position: 'middle',
      },
    },

    {
      title: '9. Cara mengurangi bias informasi',
      paragraphs: [
        'Pencegahan bias informasi dimulai dengan menentukan definisi operasional yang jelas. Peneliti harus menjelaskan secara tepat apa yang dimaksud dengan setiap variabel dan bagaimana variabel tersebut akan diukur.',
        'Gunakan instrumen yang telah diuji validitas dan reliabilitasnya. Validitas menunjukkan apakah alat mengukur hal yang memang ingin diukur, sedangkan reliabilitas berkaitan dengan konsistensi hasil pengukuran.',
        'Petugas pengumpul data perlu mendapatkan pelatihan dan menggunakan prosedur yang sama untuk semua peserta. Alat seperti timbangan, stadiometer, dan tensimeter perlu diperiksa atau dikalibrasi sesuai kebutuhan.',
        'Pertanyaan wawancara harus netral, jelas, dan tidak mengarahkan peserta. Bila memungkinkan, pembutaan (blinding) dapat digunakan agar penilai tidak mengetahui informasi tertentu yang berpotensi memengaruhi penilaiannya.',
        'Uji coba kuesioner, pemeriksaan kelengkapan data, pengukuran berulang, dan validasi terhadap sumber data lain juga dapat membantu meningkatkan kualitas informasi.',
      ],
      points: [
        'Gunakan definisi operasional yang jelas.',
        'Pilih alat ukur yang valid dan reliabel.',
        'Lakukan pelatihan petugas dan standardisasi prosedur.',
        'Kalibrasi alat pengukuran.',
        'Gunakan pertanyaan netral dan prosedur yang sama.',
        'Lakukan uji coba, pemeriksaan data, dan validasi.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&q=80',
        alt: 'Seseorang melakukan pekerjaan teknis dengan peralatan',
        caption: 'Standardisasi dan pemeriksaan alat merupakan bagian dari pengendalian mutu data.',
        position: 'middle',
      },
    },

    {
      title: '10. Contoh dalam penelitian gizi',
      paragraphs: [
        'Bayangkan seorang peneliti ingin mengetahui apakah konsumsi sayuran berhubungan dengan status kesehatan lansia. Peneliti menggunakan kuesioner untuk menanyakan berapa kali peserta makan sayuran dalam satu minggu.',
        'Bias ingatan dapat terjadi ketika peserta tidak mampu mengingat kebiasaan makannya secara akurat. Bias pelaporan dapat terjadi ketika peserta melaporkan konsumsi sayur lebih sering karena ingin memberikan jawaban yang dianggap sehat.',
        'Bias pewawancara dapat muncul jika petugas memberikan pertanyaan tambahan kepada peserta tertentu, tetapi tidak kepada peserta lainnya. Salah klasifikasi juga dapat terjadi ketika peserta yang jarang makan sayur dimasukkan ke kelompok konsumsi tinggi.',
        'Untuk mengurangi masalah tersebut, peneliti dapat menggunakan kuesioner yang sesuai, memberikan panduan ukuran porsi, melatih pewawancara, menetapkan periode pengukuran yang jelas, dan menerapkan prosedur yang sama kepada semua peserta.',
        'Contoh ini menunjukkan bahwa kualitas penelitian gizi sangat bergantung pada kualitas informasi konsumsi makanan yang dikumpulkan.',
      ],
      points: [
        'Paparan: frekuensi konsumsi sayuran.',
        'Hasil: status kesehatan lansia.',
        'Potensi masalah: bias ingatan, bias pelaporan, dan salah klasifikasi.',
        'Solusi: kuesioner terstandar, panduan porsi, dan pelatihan pewawancara.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1200&q=80',
        alt: 'Berbagai jenis sayuran segar',
        caption: 'Penilaian konsumsi makanan membutuhkan pertanyaan dan metode pengukuran yang tepat.',
        position: 'middle',
      },
    },

    {
      title: '11. Mengevaluasi kualitas informasi penelitian',
      paragraphs: [
        'Setelah data dikumpulkan, peneliti tetap perlu memeriksa kualitasnya. Pemeriksaan dapat mencakup data yang kosong, nilai yang tidak masuk akal, satuan yang berbeda, duplikasi, dan ketidaksesuaian antara jawaban dengan definisi variabel.',
        'Sebagai contoh, jika berat badan peserta dicatat dalam kilogram pada sebagian formulir dan dalam satuan lain pada formulir lainnya, data perlu diperiksa sebelum dianalisis.',
        'Peneliti juga dapat melakukan pengukuran ulang pada sebagian peserta atau membandingkan informasi dengan sumber lain jika tersedia dan sesuai secara etis.',
        'Jika masih terdapat kemungkinan bias informasi, peneliti harus menjelaskan keterbatasan tersebut. Hasil penelitian tidak boleh dianggap sempurna hanya karena sudah melewati analisis statistik.',
      ],
      points: [
        'Periksa data kosong dan nilai yang tidak masuk akal.',
        'Pastikan satuan dan definisi variabel konsisten.',
        'Periksa duplikasi dan kesalahan pengkodean.',
        'Lakukan validasi atau pengukuran ulang bila memungkinkan.',
        'Laporkan keterbatasan pengukuran secara transparan.',
      ],
      image: {
        src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80',
        alt: 'Visualisasi data dan laporan analisis',
        caption: 'Pemeriksaan kualitas data perlu dilakukan sebelum menarik kesimpulan.',
        position: 'middle',
      },
    },
  ],

  example:
    'Dalam penelitian kasus-kontrol, peneliti ingin mengetahui apakah konsumsi makanan tertentu berhubungan dengan suatu penyakit. Peserta yang sakit mungkin lebih sering mengingat makanan yang dikonsumsi sebelum sakit karena mereka sedang mencari kemungkinan penyebab penyakit. Sementara itu, kelompok kontrol mungkin tidak mengingat makanan tersebut dengan tingkat ketelitian yang sama. Ini merupakan kemungkinan recall bias dan salah klasifikasi diferensial. Untuk mengurangi masalah, peneliti dapat menggunakan pertanyaan yang terstandar, periode ingatan yang sama, panduan ukuran porsi, serta pewawancara yang tidak mengetahui status penyakit peserta jika memungkinkan.',

  takeaways: [
    'Bias informasi terjadi ketika pengukuran, pencatatan, atau klasifikasi informasi mengalami kesalahan sistematis.',
    'Kesalahan acak dan kesalahan sistematis merupakan dua konsep yang berbeda.',
    'Recall bias, interviewer bias, dan social desirability bias merupakan contoh sumber bias informasi.',
    'Salah klasifikasi dapat terjadi pada variabel paparan maupun hasil kesehatan.',
    'Salah klasifikasi diferensial berarti pola kesalahan berbeda antar kelompok.',
    'Salah klasifikasi nondiferensial berarti pola kesalahan relatif serupa antar kelompok.',
    'Arah dampak salah klasifikasi tidak selalu dapat diprediksi secara sederhana.',
    'Instrumen valid, prosedur terstandar, pelatihan, dan pemeriksaan data membantu meningkatkan kualitas informasi.',
  ],

  quiz: {
    question:
      'Seorang peneliti melakukan studi kasus-kontrol tentang konsumsi makanan dan penyakit. Peserta yang mengalami penyakit mengingat konsumsi makanan masa lalu dengan lebih rinci dibandingkan peserta yang tidak mengalami penyakit. Masalah yang paling mungkin terjadi adalah ...',
    options: [
      'Bias seleksi karena peserta berasal dari wilayah berbeda',
      'Recall bias dan kemungkinan salah klasifikasi diferensial',
      'Kesalahan acak karena jumlah peserta terlalu sedikit',
      'Perancu karena alat pengukur berat badan tidak dikalibrasi',
    ],
    answer:
      'Recall bias dan kemungkinan salah klasifikasi diferensial',
    explanation:
      'Peserta dengan penyakit dan peserta tanpa penyakit memiliki cara mengingat paparan masa lalu yang berbeda. Perbedaan ini dapat menyebabkan informasi paparan diklasifikasikan secara berbeda antar kelompok, sehingga merupakan kemungkinan recall bias dan salah klasifikasi diferensial.',
  },

  glossary: [
    {
      term: 'Bias Informasi (Information Bias)',
      definition:
        'Kesalahan sistematis dalam pengukuran, pencatatan, atau klasifikasi informasi penelitian.',
    },
    {
      term: 'Kesalahan Acak (Random Error)',
      definition:
        'Kesalahan pengukuran yang berubah-ubah tanpa pola sistematis.',
    },
    {
      term: 'Kesalahan Sistematis (Systematic Error)',
      definition:
        'Kesalahan pengukuran yang menyimpang secara konsisten ke arah tertentu.',
    },
    {
      term: 'Akurasi (Accuracy)',
      definition:
        'Seberapa dekat hasil pengukuran dengan nilai yang sebenarnya.',
    },
    {
      term: 'Presisi (Precision)',
      definition:
        'Seberapa konsisten hasil pengukuran ketika dilakukan berulang.',
    },
    {
      term: 'Recall Bias',
      definition:
        'Bias yang terjadi ketika kemampuan atau cara mengingat informasi masa lalu berbeda antar kelompok.',
    },
    {
      term: 'Interviewer Bias',
      definition:
        'Bias yang muncul ketika cara pewawancara bertanya atau mencatat memengaruhi informasi yang dikumpulkan.',
    },
    {
      term: 'Social Desirability Bias',
      definition:
        'Kecenderungan peserta memberikan jawaban yang dianggap lebih baik atau diterima secara sosial.',
    },
    {
      term: 'Misclassification',
      definition:
        'Kesalahan memasukkan seseorang atau suatu informasi ke kategori yang tidak sesuai keadaan sebenarnya.',
    },
    {
      term: 'Exposure Misclassification',
      definition:
        'Kesalahan klasifikasi pada variabel paparan.',
    },
    {
      term: 'Outcome Misclassification',
      definition:
        'Kesalahan klasifikasi pada variabel hasil kesehatan.',
    },
    {
      term: 'Differential Misclassification',
      definition:
        'Kesalahan klasifikasi yang pola atau kemungkinannya berbeda menurut kelompok yang dibandingkan.',
    },
    {
      term: 'Non-differential Misclassification',
      definition:
        'Kesalahan klasifikasi yang pola atau kemungkinannya relatif serupa antar kelompok yang dibandingkan.',
    },
    {
      term: 'Validitas (Validity)',
      definition:
        'Sejauh mana instrumen benar-benar mengukur konsep atau variabel yang ingin diukur.',
    },
    {
      term: 'Reliabilitas (Reliability)',
      definition:
        'Sejauh mana instrumen memberikan hasil yang konsisten ketika pengukuran diulang dalam kondisi yang sebanding.',
    },
    {
      term: 'Kalibrasi (Calibration)',
      definition:
        'Proses memeriksa dan menyesuaikan alat ukur agar hasilnya sesuai dengan standar yang ditetapkan.',
    },
    {
      term: 'Standardisasi',
      definition:
        'Penggunaan prosedur pengukuran yang sama untuk seluruh peserta atau kelompok penelitian.',
    },
  ],
}

export default lesson
