
import type { CoreLesson } from '../lessonTypes'

// Dasar pengayaan: Ivo Yuliana (2026), Associations of Caregiving Time with Dietary Habits and Lifestyles Among Japanese Adults, tesis S2 Ehime University.
// Usulan S3 bersifat hipotesis, bukan hasil tesis atau kesimpulan kausal.

const lesson: CoreLesson = {
  topic: 'Micronutrients',
  title: 'Mikronutrien: Vitamin dan Mineral',
  englishTitle: 'Micronutrients',

  introduction:
    'Mikronutrien adalah kelompok zat gizi yang terdiri atas vitamin dan mineral. Tubuh hanya membutuhkan zat gizi ini dalam jumlah relatif kecil, biasanya dalam satuan mikrogram (µg) atau miligram (mg). Meskipun demikian, mikronutrien memiliki peran yang sangat penting dalam mempertahankan fungsi tubuh. Mikronutrien membantu proses metabolisme energi, pembentukan sel darah, pertumbuhan tulang, pemeliharaan jaringan, sistem kekebalan tubuh, serta pengaturan kerja sistem saraf dan hormon. Berbeda dengan karbohidrat, protein, dan lemak, vitamin dan mineral tidak menyediakan energi (kalori) secara langsung. Namun, tanpa mikronutrien yang cukup, tubuh tidak dapat menjalankan berbagai proses metabolisme secara optimal.',

  objectives: [
    'Menjelaskan pengertian mikronutrien dan membedakan karakteristik vitamin dengan mineral.',
    'Mengidentifikasi klasifikasi vitamin berdasarkan kelarutannya, yaitu vitamin larut air dan larut lemak.',
    'Menjelaskan fungsi fisiologis vitamin dan mineral dalam metabolisme, pertumbuhan, serta pemeliharaan kesehatan.',
    'Mengidentifikasi sumber makanan yang mengandung berbagai jenis vitamin dan mineral.',
    'Memahami konsep bioavailability serta faktor yang memengaruhi penyerapan mikronutrien.',
    'Menjelaskan dampak kekurangan (deficiency) dan kelebihan (toxicity) mikronutrien terhadap kesehatan.',
    'Menerapkan prinsip keberagaman pangan untuk membantu memenuhi kebutuhan mikronutrien sehari-hari.',
    "Membedakan konsumsi kelompok pangan, estimasi asupan mikronutrien, dan defisiensi yang dinilai dengan indikator sesuai.",
  ],

  analogy:
    "Tubuh seperti sebuah sepeda motor. Bahan bakar memberi tenaga, tetapi baut kecil dan rem tetap diperlukan agar motor berfungsi. Vitamin dan mineral seperti komponen kecil yang membantu proses tubuh berjalan. Kalori yang cukup belum menjamin semua komponen kecil itu tersedia.",

  sections: [
    {
      title: '1. Mengenal Mikronutrien',

      paragraphs: [
        'Mikronutrien merupakan zat gizi esensial yang dibutuhkan tubuh dalam jumlah relatif kecil untuk mendukung pertumbuhan, perkembangan, metabolisme, dan pemeliharaan kesehatan. Istilah mikro merujuk pada jumlah kebutuhannya, bukan tingkat kepentingannya. Bahkan, kekurangan satu jenis mikronutrien tertentu dapat mengganggu fungsi tubuh yang sangat spesifik.',

        'Mikronutrien terdiri atas dua kelompok utama, yaitu vitamin dan mineral. Keduanya memiliki karakteristik kimia dan fungsi biologis yang berbeda, tetapi saling melengkapi dalam menjalankan berbagai proses fisiologis.',

        'Sebagai contoh, tubuh membutuhkan zat besi untuk membentuk hemoglobin, yaitu protein dalam sel darah merah yang mengangkut oksigen. Tubuh juga membutuhkan vitamin B12 dan folat untuk pembentukan sel darah merah yang normal. Artinya, beberapa mikronutrien dapat bekerja sama untuk mendukung satu fungsi biologis.',

        'Penting untuk memahami bahwa kebutuhan mikronutrien setiap orang tidak selalu sama. Usia, jenis kelamin, tahap pertumbuhan, kehamilan, aktivitas fisik, kondisi kesehatan, dan pola makan dapat memengaruhi kebutuhan seseorang.',
      ],

      points: [
        'Makronutrien: karbohidrat, protein, dan lemak, yang dibutuhkan dalam jumlah relatif besar.',
        'Mikronutrien: vitamin dan mineral, yang dibutuhkan dalam jumlah relatif kecil.',
        'Vitamin merupakan senyawa organik yang memiliki fungsi biologis spesifik.',
        'Mineral merupakan unsur anorganik yang berperan dalam struktur tubuh dan pengaturan berbagai proses fisiologis.',
        'Mikronutrien tidak menghasilkan kalori secara langsung, tetapi beberapa di antaranya membantu tubuh memanfaatkan energi dari makanan.',
      ],
    },

    {
      title: '2. Vitamin: Zat Pengatur Berbagai Proses Tubuh',

      paragraphs: [
        'Vitamin merupakan senyawa organik yang dibutuhkan dalam jumlah kecil untuk mendukung berbagai reaksi biokimia. Sebagian besar vitamin tidak dapat diproduksi tubuh dalam jumlah yang mencukupi, sehingga harus diperoleh melalui makanan. Vitamin berperan dalam penglihatan, pembentukan jaringan, metabolisme energi, fungsi kekebalan, pembekuan darah, dan pemeliharaan sistem saraf.',

        'Salah satu cara paling penting untuk memahami vitamin adalah dengan mengelompokkannya berdasarkan kelarutan. Berdasarkan karakteristik tersebut, vitamin dibagi menjadi dua kelompok, yaitu vitamin larut lemak (fat-soluble vitamins) dan vitamin larut air (water-soluble vitamins).',

        'Pengelompokan ini bukan hanya berdasarkan sifat kimianya. Kelarutan juga memengaruhi cara vitamin diserap, disimpan, dan dikeluarkan dari tubuh. Oleh karena itu, karakteristik kedua kelompok vitamin perlu dipahami sebelum mempelajari masing-masing jenisnya.',
      ],

      points: [
        'Vitamin larut lemak: vitamin A, D, E, dan K.',
        'Vitamin larut air: vitamin B kompleks dan vitamin C.',
        'Vitamin larut lemak umumnya diserap bersama lemak makanan dan dapat disimpan dalam tubuh.',
        'Vitamin larut air umumnya tidak disimpan dalam jumlah besar, meskipun vitamin B12 merupakan pengecualian penting karena dapat disimpan di hati.',
        'Kelebihan vitamin larut air biasanya lebih mudah dikeluarkan melalui urine, tetapi konsumsi dosis sangat tinggi tetap dapat menimbulkan efek merugikan.',
      ],
    },

    {
      title: '3. Vitamin Larut Lemak (Fat-Soluble Vitamins)',

      paragraphs: [
        'Vitamin larut lemak terdiri atas vitamin A, D, E, dan K. Vitamin-vitamin ini membutuhkan keberadaan lemak makanan dan proses pencernaan lemak agar dapat diserap secara optimal. Setelah diserap di usus halus, vitamin tersebut umumnya dibawa melalui sistem limfatik sebelum masuk ke sirkulasi darah.',

        'Karena dapat disimpan di jaringan tubuh, terutama hati dan jaringan lemak untuk beberapa vitamin, konsumsi berlebihan dalam jangka panjang dapat menyebabkan penumpukan. Kondisi ini meningkatkan risiko toksisitas, terutama apabila seseorang menggunakan suplemen dosis tinggi tanpa indikasi yang jelas.',

        'Untuk memahaminya, bayangkan vitamin larut lemak seperti persediaan barang di gudang. Tubuh dapat menyimpan sebagian persediaan untuk digunakan ketika diperlukan. Namun, apabila barang terus ditambahkan tanpa pengaturan, gudang dapat mengalami penumpukan.',
      ],

      points: [
        'Vitamin A (Retinol dan Karotenoid): mendukung penglihatan, diferensiasi sel, kesehatan kulit dan jaringan epitel, serta sistem kekebalan. Sumbernya antara lain hati, telur, wortel, ubi jalar, dan sayuran hijau tua. Kekurangan dapat menyebabkan gangguan penglihatan, termasuk rabun senja.',

        'Vitamin D (Kalsiferol): membantu penyerapan kalsium dan fosfor, serta berperan dalam kesehatan tulang dan fungsi otot. Sumbernya meliputi ikan berlemak, kuning telur, pangan fortifikasi, dan sintesis di kulit melalui paparan sinar ultraviolet B. Kekurangan dapat menyebabkan rakitis pada anak dan osteomalasia pada orang dewasa.',

        'Vitamin E (Tokoferol): berfungsi sebagai antioksidan yang membantu melindungi membran sel dari kerusakan oksidatif. Sumbernya antara lain minyak nabati, kacang-kacangan, biji-bijian, dan sayuran hijau. Kekurangan relatif jarang, tetapi dapat mengganggu fungsi saraf dan otot pada kondisi tertentu.',

        'Vitamin K (Filokuinon dan Menakuinon): berperan penting dalam proses pembekuan darah dan metabolisme tulang. Sumbernya meliputi sayuran berdaun hijau seperti bayam, brokoli, dan sawi. Kekurangan dapat meningkatkan risiko perdarahan.',
      ],
    },

    {
      title: '4. Vitamin Larut Air (Water-Soluble Vitamins)',

      paragraphs: [
        'Vitamin larut air terdiri atas vitamin B kompleks dan vitamin C. Kelompok ini dapat larut dalam air sehingga proses penyerapannya tidak membutuhkan mekanisme yang sama dengan vitamin larut lemak.',

        'Sebagian besar vitamin larut air tidak disimpan dalam jumlah besar. Oleh karena itu, asupan secara teratur sangat penting. Namun, terdapat pengecualian, terutama vitamin B12 yang memiliki cadangan tubuh cukup besar di hati.',

        'Vitamin B kompleks memiliki peran penting dalam metabolisme energi. Sebagian besar vitamin B bekerja sebagai koenzim atau bagian dari koenzim, yaitu senyawa yang membantu enzim menjalankan reaksi biokimia.',

        'Bayangkan enzim sebagai mesin yang melakukan pekerjaan tertentu. Koenzim adalah alat bantu yang memungkinkan mesin tersebut bekerja dengan benar. Tanpa koenzim yang sesuai, beberapa reaksi metabolisme tidak dapat berlangsung secara optimal.',
      ],

      points: [
        'Vitamin B1 (Tiamin): membantu metabolisme karbohidrat dan fungsi saraf. Sumbernya antara lain biji-bijian utuh, kacang-kacangan, dan daging babi. Kekurangan berat dapat menyebabkan beri-beri dan sindrom Wernicke-Korsakoff.',

        'Vitamin B2 (Riboflavin): berperan dalam reaksi produksi energi melalui koenzim FAD dan FMN. Sumbernya antara lain susu, telur, daging, dan sayuran hijau. Kekurangan dapat menyebabkan gangguan pada mulut, bibir, dan kulit.',

        'Vitamin B3 (Niasin): diperlukan untuk pembentukan NAD dan NADP yang berperan dalam metabolisme energi. Sumbernya antara lain ikan, daging, kacang-kacangan, dan pangan yang mengandung triptofan. Kekurangan berat dapat menyebabkan pellagra.',

        'Vitamin B5 (Asam Pantotenat): merupakan komponen koenzim A yang terlibat dalam metabolisme karbohidrat, lemak, dan protein. Vitamin ini ditemukan dalam berbagai jenis makanan.',

        'Vitamin B6 (Piridoksin): berperan dalam metabolisme asam amino, pembentukan neurotransmiter, dan hemoglobin. Sumbernya meliputi ikan, ayam, kentang, pisang, dan kacang-kacangan.',

        'Vitamin B7 (Biotin): membantu metabolisme lemak, karbohidrat, dan beberapa asam amino melalui reaksi karboksilasi. Sumbernya antara lain telur matang, kacang-kacangan, dan hati.',

        'Vitamin B9 (Folat): diperlukan untuk sintesis DNA, pembelahan sel, dan pembentukan sel darah merah. Sumbernya meliputi sayuran hijau, kacang-kacangan, dan pangan fortifikasi. Kebutuhan folat sangat penting pada masa sebelum dan awal kehamilan karena berperan dalam perkembangan tabung saraf janin.',

        'Vitamin B12 (Kobalamin): berperan dalam pembentukan DNA, fungsi sistem saraf, dan pembentukan sel darah merah. Sumber alaminya terutama berasal dari pangan hewani seperti ikan, daging, telur, dan susu, serta pangan fortifikasi. Kekurangan dapat menyebabkan anemia megaloblastik dan gangguan neurologis.',

        'Vitamin C (Asam Askorbat): berperan dalam sintesis kolagen, fungsi kekebalan, perlindungan antioksidan, dan peningkatan penyerapan zat besi non-heme. Sumbernya antara lain jambu biji, jeruk, stroberi, paprika, dan brokoli. Kekurangan berat dapat menyebabkan skorbut (scurvy).',
      ],
    },

    {
      title: '5. Mineral: Komponen Struktur dan Pengatur Tubuh',

      paragraphs: [
        'Mineral merupakan unsur anorganik yang dibutuhkan tubuh untuk membentuk struktur jaringan dan mengatur berbagai proses fisiologis. Berbeda dengan vitamin yang merupakan senyawa organik, mineral merupakan unsur kimia yang tidak dapat dibuat atau dihancurkan melalui proses biologis biasa.',

        'Mineral memiliki fungsi yang sangat beragam. Beberapa mineral menjadi komponen utama tulang dan gigi, sebagian berperan dalam pengangkutan oksigen, sedangkan mineral lainnya membantu menjaga keseimbangan cairan, transmisi impuls saraf, dan kontraksi otot.',

        'Berdasarkan jumlah kebutuhan tubuh, mineral dapat dikelompokkan menjadi mineral makro dan mineral jejak (trace minerals). Mineral makro dibutuhkan dalam jumlah relatif lebih besar, sedangkan mineral jejak dibutuhkan dalam jumlah relatif kecil. Namun, keduanya sama-sama penting.',
      ],

      points: [
        'Kalsium: merupakan komponen utama tulang dan gigi, serta diperlukan untuk kontraksi otot, transmisi saraf, dan pembekuan darah. Sumbernya meliputi susu, yoghurt, ikan kecil yang dimakan bersama tulangnya, tahu yang dibuat dengan kalsium, dan sayuran tertentu.',

        'Fosfor: bekerja bersama kalsium dalam pembentukan tulang dan gigi serta merupakan bagian dari ATP, DNA, RNA, dan membran sel. Sumbernya meliputi ikan, daging, telur, susu, dan kacang-kacangan.',

        'Magnesium: berperan sebagai kofaktor bagi banyak enzim, termasuk enzim yang terlibat dalam metabolisme energi dan fungsi otot serta saraf. Sumbernya meliputi kacang-kacangan, biji-bijian, sayuran hijau, dan gandum utuh.',

        'Natrium: membantu menjaga keseimbangan cairan dan berperan dalam transmisi impuls saraf serta kontraksi otot. Sumber utamanya adalah garam dan berbagai pangan olahan.',

        'Kalium: berperan dalam keseimbangan cairan, fungsi saraf, kontraksi otot, dan pengaturan tekanan darah. Sumbernya antara lain pisang, kentang, kacang-kacangan, sayuran, dan buah-buahan.',

        'Zat besi: merupakan komponen hemoglobin dan mioglobin yang membantu pengangkutan serta penyimpanan oksigen. Sumbernya meliputi daging, ikan, hati, kacang-kacangan, dan sayuran hijau.',

        'Seng (Zinc): berperan sebagai komponen atau kofaktor berbagai enzim, serta mendukung pertumbuhan, penyembuhan luka, sintesis DNA, dan sistem kekebalan tubuh. Sumbernya meliputi daging, makanan laut, telur, dan kacang-kacangan.',

        'Yodium: diperlukan untuk produksi hormon tiroid yang mengatur metabolisme dan pertumbuhan. Sumbernya meliputi garam beryodium, makanan laut, dan beberapa pangan lainnya.',

        'Selenium: merupakan bagian dari selenoprotein yang berperan dalam pertahanan antioksidan dan metabolisme hormon tiroid. Sumbernya meliputi ikan, telur, daging, dan beberapa jenis kacang.',

        'Tembaga: berperan dalam metabolisme zat besi, pembentukan jaringan ikat, dan fungsi sistem saraf. Sumbernya antara lain kerang, kacang-kacangan, biji-bijian, dan hati.',
      ],
    },

    {
      title: '6. Bagaimana Tubuh Menyerap Mikronutrien?',

      paragraphs: [
        'Mengonsumsi makanan yang mengandung vitamin dan mineral tidak secara otomatis berarti seluruh zat gizi tersebut akan masuk dan dimanfaatkan oleh tubuh. Sebelum digunakan, zat gizi harus melalui proses pencernaan, penyerapan, transportasi, dan metabolisme.',

        'Penyerapan sebagian besar mikronutrien terjadi di usus halus. Namun, lokasi penyerapan setiap zat gizi berbeda-beda. Misalnya, zat besi terutama diserap di duodenum dan bagian awal jejunum, sedangkan vitamin B12 membutuhkan faktor intrinsik (intrinsic factor) dan diserap di ileum terminal.',

        'Jumlah zat gizi yang dapat diserap dan dimanfaatkan tubuh disebut bioavailability atau ketersediaan hayati. Bioavailability dipengaruhi oleh bentuk kimia zat gizi, komposisi makanan, kondisi saluran cerna, status gizi seseorang, dan interaksi dengan zat lainnya.',

        'Contoh yang mudah dipahami adalah zat besi dari sumber nabati. Zat besi dari tumbuhan umumnya berbentuk non-heme, yang penyerapannya dapat dipengaruhi oleh komponen lain dalam makanan. Sebaliknya, zat besi dari daging dan ikan juga mengandung bentuk heme yang umumnya lebih mudah diserap.',
      ],

      points: [
        'Vitamin C membantu meningkatkan penyerapan zat besi non-heme dengan membantu menjaga zat besi dalam bentuk yang lebih mudah diserap.',
        'Fitat yang terdapat dalam kacang-kacangan dan biji-bijian dapat mengurangi penyerapan zat besi dan seng.',
        'Polifenol dalam teh dan kopi dapat menghambat penyerapan zat besi non-heme apabila dikonsumsi berdekatan dengan waktu makan.',
        'Lemak makanan membantu penyerapan vitamin A, D, E, dan K.',
        'Kondisi kesehatan saluran pencernaan, seperti gangguan penyerapan, dapat mengurangi ketersediaan mikronutrien.',
        'Kebutuhan tubuh juga memengaruhi penyerapan. Misalnya, penyerapan zat besi dapat meningkat ketika cadangan zat besi tubuh rendah.',
      ],
    },

    {
      title: '7. Interaksi Antarzat Gizi',

      paragraphs: [
        'Mikronutrien tidak bekerja secara terpisah. Di dalam tubuh, banyak zat gizi saling berinteraksi dan mendukung proses fisiologis yang sama. Interaksi tersebut dapat bersifat positif, yaitu meningkatkan fungsi atau penyerapan zat gizi lain, maupun negatif, yaitu menghambat penyerapan atau pemanfaatannya.',

        'Salah satu contoh interaksi positif adalah hubungan antara vitamin C dan zat besi. Ketika seseorang mengonsumsi makanan sumber zat besi nabati bersama buah yang kaya vitamin C, penyerapan zat besi non-heme dapat meningkat.',

        'Contoh lainnya adalah hubungan antara vitamin D dan kalsium. Vitamin D membantu tubuh menyerap kalsium di usus. Apabila vitamin D tidak mencukupi, kemampuan tubuh dalam mempertahankan keseimbangan kalsium dapat terganggu.',

        'Interaksi negatif dapat terjadi ketika suatu zat menghambat penyerapan zat gizi lainnya. Misalnya, konsumsi teh bersama makanan sumber zat besi nabati dapat mengurangi penyerapan zat besi karena kandungan polifenol.',
      ],

      points: [
        'Vitamin C + zat besi non-heme: meningkatkan penyerapan zat besi.',
        'Vitamin D + kalsium: mendukung penyerapan dan pemeliharaan kesehatan tulang.',
        'Vitamin K: berperan dalam aktivasi protein yang terlibat dalam pembekuan darah dan metabolisme tulang.',
        'Fitat + zat besi atau seng: dapat menurunkan bioavailability mineral tersebut.',
        'Polifenol teh + zat besi non-heme: dapat menghambat penyerapan zat besi.',
      ],
    },

    {
      title: '8. Kekurangan Mikronutrien (Micronutrient Deficiency)',

      paragraphs: [
        'Kekurangan mikronutrien terjadi ketika asupan atau ketersediaan suatu zat gizi tidak mencukupi kebutuhan tubuh dalam jangka waktu tertentu. Kondisi ini dapat disebabkan oleh pola makan yang tidak beragam, peningkatan kebutuhan fisiologis, gangguan penyerapan, penyakit tertentu, atau kombinasi beberapa faktor.',

        'Dampaknya bergantung pada jenis mikronutrien yang kurang, tingkat keparahan, serta lamanya kekurangan terjadi. Sebagian kekurangan dapat berkembang secara perlahan tanpa gejala yang jelas pada tahap awal.',

        'Dalam ilmu gizi masyarakat, kekurangan mikronutrien juga sering disebut sebagai hidden hunger atau kelaparan tersembunyi. Istilah ini menggambarkan keadaan ketika seseorang mungkin memperoleh kalori yang cukup, tetapi tidak mendapatkan vitamin dan mineral dalam jumlah yang memadai.',

        'Contohnya, seseorang dapat mengonsumsi nasi dalam jumlah cukup setiap hari sehingga kebutuhan energinya terpenuhi. Namun, jika pola makannya sangat terbatas dan tidak mencakup sumber pangan yang beragam, orang tersebut tetap berisiko mengalami kekurangan zat besi, vitamin A, folat, atau mikronutrien lainnya.',
      ],

      points: [
        'Kekurangan zat besi: dapat menyebabkan anemia defisiensi besi, kelelahan, dan penurunan kemampuan konsentrasi.',
        'Kekurangan vitamin A: dapat menyebabkan rabun senja dan gangguan kesehatan mata.',
        'Kekurangan yodium: dapat mengganggu produksi hormon tiroid dan perkembangan otak pada masa pertumbuhan.',
        'Kekurangan vitamin D: dapat mengganggu mineralisasi tulang dan menyebabkan rakitis pada anak.',
        'Kekurangan vitamin B12: dapat menyebabkan anemia megaloblastik serta gangguan neurologis.',
        'Kekurangan folat: dapat menyebabkan anemia megaloblastik dan meningkatkan risiko cacat tabung saraf pada janin apabila terjadi pada masa awal kehamilan.',
        'Kekurangan vitamin C: dapat menyebabkan gangguan pembentukan kolagen dan skorbut.',
        'Kekurangan seng: dapat mengganggu pertumbuhan, penyembuhan luka, dan fungsi kekebalan tubuh.',
      ],
    },

    {
      title: '9. Kelebihan Mikronutrien (Micronutrient Toxicity)',

      paragraphs: [
        'Walaupun vitamin dan mineral dibutuhkan untuk mempertahankan kesehatan, konsumsi dalam jumlah berlebihan juga dapat menimbulkan dampak negatif. Kondisi ini disebut micronutrient toxicity.',

        'Risiko kelebihan dapat berasal dari penggunaan suplemen dosis tinggi, konsumsi produk yang difortifikasi secara berlebihan, atau kondisi medis tertentu. Risiko toksisitas berbeda-beda untuk setiap jenis zat gizi.',

        'Vitamin A dan D menjadi contoh vitamin larut lemak yang dapat menumpuk dalam tubuh. Konsumsi vitamin A dosis tinggi dalam jangka panjang dapat menyebabkan kerusakan hati dan kelainan lainnya. Kelebihan vitamin D dapat meningkatkan kadar kalsium dalam darah dan menyebabkan hiperkalsemia.',

        'Mineral juga dapat menimbulkan efek negatif jika dikonsumsi secara berlebihan. Contohnya, asupan natrium berlebihan dapat berkontribusi terhadap peningkatan tekanan darah pada banyak orang. Konsumsi zat besi dosis tinggi tanpa kebutuhan medis juga dapat menyebabkan efek samping dan keracunan.',

        'Oleh karena itu, prinsip utama pemenuhan mikronutrien adalah memenuhi kebutuhan tubuh, bukan mengonsumsi sebanyak mungkin. Suplemen sebaiknya digunakan berdasarkan kebutuhan dan pertimbangan tenaga kesehatan.',
      ],

      points: [
        'Kelebihan vitamin A: berpotensi menyebabkan toksisitas hati dan gangguan kesehatan lainnya.',
        'Kelebihan vitamin D: dapat menyebabkan hiperkalsemia dan gangguan ginjal.',
        'Kelebihan zat besi: dapat menyebabkan gangguan pencernaan dan kerusakan organ pada kondisi tertentu.',
        'Kelebihan seng: dapat mengganggu metabolisme tembaga.',
        'Kelebihan natrium: dapat berkontribusi terhadap peningkatan tekanan darah.',
      ],
    },

    {
      title: '10. Strategi Memenuhi Kebutuhan Mikronutrien',

      paragraphs: [
        'Salah satu pendekatan terbaik untuk memenuhi kebutuhan mikronutrien adalah mengonsumsi makanan yang beragam dan seimbang. Setiap kelompok pangan memiliki kombinasi vitamin dan mineral yang berbeda sehingga variasi makanan membantu memperluas jenis zat gizi yang diperoleh.',

        'Sayuran berdaun hijau dapat menyumbang folat, vitamin K, dan mineral tertentu. Buah-buahan dapat menyediakan vitamin C dan berbagai komponen bioaktif. Sumber protein seperti ikan, telur, daging, dan kacang-kacangan juga menyediakan berbagai vitamin dan mineral.',

        'Selain keberagaman pangan, fortifikasi makanan merupakan strategi penting dalam kesehatan masyarakat. Fortifikasi adalah penambahan zat gizi tertentu ke dalam makanan untuk meningkatkan nilai gizinya dan membantu mencegah kekurangan zat gizi pada populasi.',

        'Contohnya adalah garam beryodium yang membantu mencegah kekurangan yodium dan beberapa produk pangan yang diperkaya dengan zat besi, asam folat, atau vitamin tertentu.',

        'Suplemen dapat bermanfaat dalam situasi tertentu, misalnya ketika seseorang memiliki kebutuhan yang meningkat, mengalami defisiensi, atau memiliki keterbatasan dalam memperoleh zat gizi dari makanan. Namun, suplemen tidak seharusnya menggantikan pola makan yang beragam tanpa alasan yang tepat.',
      ],

      points: [
        'Konsumsi berbagai jenis sayuran dan buah dengan warna yang berbeda.',
        'Sertakan sumber protein hewani maupun nabati.',
        'Pilih sumber karbohidrat yang beragam, termasuk biji-bijian utuh apabila tersedia.',
        'Perhatikan pangan yang difortifikasi dan baca informasi nilai gizinya.',
        'Gunakan garam beryodium sesuai anjuran konsumsi garam.',
        'Hindari penggunaan suplemen dosis tinggi tanpa indikasi yang jelas.',
        'Sesuaikan pola makan dengan kebutuhan usia, aktivitas, kondisi kesehatan, dan tahap kehidupan.',
      ],
    },

    {
      title: '11. Penerapan dalam Kehidupan Sehari-hari',

      paragraphs: [
        'Untuk memahami penerapan konsep mikronutrien, bayangkan seseorang yang mengonsumsi nasi, tempe, sayur bayam, dan buah jambu biji dalam satu waktu makan.',

        'Nasi terutama menyediakan karbohidrat sebagai sumber energi. Tempe menyediakan protein nabati dan sejumlah mineral. Bayam menyumbang folat dan vitamin K, sedangkan jambu biji merupakan sumber vitamin C yang sangat baik.',

        'Ketika makanan tersebut dikonsumsi bersama, vitamin C dari jambu biji dapat membantu meningkatkan penyerapan zat besi non-heme yang terdapat dalam makanan nabati. Dengan demikian, kombinasi makanan tidak hanya menyediakan berbagai zat gizi, tetapi juga dapat memengaruhi seberapa baik zat gizi tersebut diserap tubuh.',

        'Contoh ini menunjukkan bahwa kualitas pola makan tidak hanya ditentukan oleh jumlah makanan atau kalori yang dikonsumsi, tetapi juga oleh keberagaman pangan, komposisi zat gizi, dan interaksi antarzat gizi.',
      ],

      points: [
        'Nasi: sumber energi terutama dari karbohidrat.',
        'Tempe: sumber protein nabati dan mineral.',
        'Bayam: menyumbang folat, vitamin K, dan sejumlah mineral.',
        'Jambu biji: sumber vitamin C yang membantu penyerapan zat besi non-heme.',
        'Kombinasi makanan: memberikan variasi zat gizi dan memungkinkan terjadinya interaksi yang menguntungkan.',
      ],
    },
    {
      title: "12. Menilai kecukupan mikronutrien dalam penelitian",
      paragraphs: [
        "Asupan zat gizi berbeda dari status zat gizi tubuh. Peneliti dapat memperkirakan asupan vitamin dan mineral dari recall berulang atau catatan makan serta data komposisi pangan yang sesuai. Hasilnya tidak otomatis menunjukkan bahwa seseorang mengalami defisiensi.",
        "FAO (2018, hlm. 51–56) menjelaskan keberagaman pangan sebagai indikator tidak langsung. MDD-W menilai proporsi perempuan usia 15–49 tahun yang mengonsumsi sedikitnya 5 dari 10 kelompok pangan pada hari sebelumnya. Indikator populasi ini bukan diagnosis individu dan ambangnya tidak boleh langsung diterapkan pada perempuan usia lanjut.",
        "WHO (2006, hlm. 8–9) menggunakan pencegahan kekurangan yodium melalui iodisasi garam sebagai contoh epidemiologi kesehatan masyarakat. Contoh ini tidak berarti seluruh pembahasan fisiologi vitamin dan mineral bersumber dari buku tersebut.",
      ],
    },
    {
      title: "13. Penerapan tesis S2 dan pengembangan S3: mikronutrien",
      paragraphs: [
        "Pada Toon Health Study, tesis Ivo Yuliana (2026, Metode dan Tabel 1) memperkirakan konsumsi kelompok pangan menggunakan FFQ satu minggu. Kelompok pangan seperti ikan, buah dan sayuran dilaporkan dalam gram per hari. Tidak ditemukan asosiasi asupan yang signifikan dengan waktu caregiving.",
        "Ikan dan sayuran dapat menjadi sumber berbagai mikronutrien, tetapi gram ikan atau sayuran bukan langsung jumlah vitamin atau mineral. Untuk menghitung asupan zat gizi diperlukan data komposisi pangan yang sesuai, termasuk jenis makanan dan porsi. Estimasi asupan juga bukan diagnosis defisiensi (FAO, 2018, bab 3).",
        "Pengembangan S3 (usulan): teliti apakah perubahan jam caregiving berkaitan dengan perubahan estimasi asupan zat besi atau vitamin tertentu. Tentukan zat gizi berdasarkan hipotesis, gunakan pengukuran diet berulang dan, jika relevan, biomarker yang tepat. Tesis S2 tidak membuktikan bahwa caregiver mengalami defisiensi mikronutrien.",
      ],
    },
  ],

  example:
    "Contoh ilustratif: dua caregiver melaporkan konsumsi ikan 70 gram per hari. Jenis ikan dan cara pengolahannya dapat berbeda, sehingga kandungan vitamin atau mineral yang dikonsumsi belum tentu sama. Data komposisi pangan membantu memperkirakan asupan; penilaian status tubuh memerlukan informasi tambahan.",

  takeaways: [
    'Mikronutrien terdiri atas vitamin dan mineral yang dibutuhkan dalam jumlah relatif kecil, tetapi sangat penting untuk berbagai fungsi fisiologis.',
    'Vitamin dibagi menjadi vitamin larut lemak (A, D, E, K) dan vitamin larut air (B kompleks dan C).',
    'Mineral berperan dalam pembentukan tulang, pengangkutan oksigen, keseimbangan cairan, kontraksi otot, dan pengaturan metabolisme.',
    'Bioavailability menjelaskan seberapa banyak zat gizi yang dapat diserap dan dimanfaatkan oleh tubuh.',
    'Interaksi antarzat gizi dapat meningkatkan maupun menghambat penyerapan zat gizi tertentu.',
    'Kekurangan mikronutrien dapat terjadi meskipun asupan kalori seseorang sudah mencukupi. Kondisi ini dikenal sebagai hidden hunger.',
    'Kelebihan mikronutrien juga dapat membahayakan kesehatan, khususnya ketika suplemen dosis tinggi digunakan tanpa indikasi.',
    'Keberagaman makanan merupakan salah satu strategi utama untuk membantu memenuhi kebutuhan vitamin dan mineral.',
    "Data kelompok pangan pada tesis S2 dapat menjadi titik awal hipotesis mikronutrien, bukan bukti defisiensi.",
  ],

  references: [
    {
      title: "Dietary Assessment (2018) — Keberagaman pangan dan kecukupan mikronutrien, hlm. 51–56",
      author: "FAO",
      url: "https://www.fao.org/3/i9940en/I9940EN.pdf#page=69",
    },
    {
      title: "Basic Epidemiology, edisi 2 (2006) — Pencegahan kekurangan yodium, hlm. 8–9",
      author: "R. Bonita, R. Beaglehole, T. Kjellström (WHO)",
      url: "https://iris.who.int/bitstream/handle/10665/43541/9241547073_eng.pdf?sequence=1#page=21",
    },
  ],
}

export default lesson
