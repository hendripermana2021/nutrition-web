import { createStudyLesson } from '../createStudyLesson'

export default createStudyLesson({
  topic: 'Pembersihan Data',
  englishTitle: 'Data Cleaning',

  introduction:
    'Pembersihan data atau Data Cleaning adalah proses menemukan, memeriksa, dan menangani masalah pada dataset sebelum digunakan untuk analisis statistik. Masalah tersebut dapat berupa data hilang, kesalahan pengetikan, duplikasi, perbedaan format, ketidaksesuaian satuan, atau nilai yang tidak masuk akal. Data yang tidak dibersihkan dengan baik dapat menghasilkan rata-rata, grafik, koefisien regresi, dan kesimpulan penelitian yang menyesatkan. Tujuan pembersihan data bukan membuat hasil penelitian menjadi sesuai harapan, melainkan memastikan bahwa data yang dianalisis seakurat, sekonsisten, dan sedapat mungkin sesuai dengan kondisi sebenarnya.',

  objectives: [
    'Memahami pengertian dan tujuan Data Cleaning.',
    'Membedakan data mentah dan data bersih.',
    'Memahami fungsi kamus data atau Data Dictionary.',
    'Mengidentifikasi kesalahan tipe dan format data.',
    'Menemukan data duplikat dan data hilang.',
    'Memeriksa nilai yang tidak masuk akal.',
    'Membedakan kesalahan data dan pencilan yang valid.',
    'Memeriksa konsistensi antarvariabel.',
    'Melakukan standardisasi kategori dan satuan.',
    'Menggunakan SAS untuk pemeriksaan dan pembersihan data.',
    'Mendokumentasikan setiap perubahan data.',
    'Menghasilkan dataset yang siap digunakan untuk analisis.',
    "Membuat jejak audit dan kategori durasi caregiving dari data mentah tanpa menghapus nilai valid.",
  ],

  analogy:
    "Membersihkan data seperti memeriksa daftar nilai sebelum rapor dicetak. Jika satu nama muncul dua kali atau nilai tertulis 850 dari maksimum 100, cari bukti pada catatan asli. Nilai tinggi yang benar tetap dipertahankan; nilai kosong tidak diubah menjadi nol.",

  map: [
    'Simpan data mentah',
    'Pahami kamus data',
    'Periksa struktur dataset',
    'Periksa tipe dan format',
    'Identifikasi duplikasi',
    'Identifikasi missing data',
    'Periksa rentang nilai',
    'Identifikasi pencilan',
    'Periksa konsistensi antarvariabel',
    'Standardisasi kategori dan satuan',
    'Verifikasi dengan sumber asli',
    'Dokumentasikan perubahan',
    'Validasi ulang dataset',
    'Siapkan dataset untuk analisis',
  ],

  formula: `/* =====================================
   1. MEMBUAT SALINAN DATA MENTAH
   ===================================== */

data work.cleaning_data;
  set work.raw_data;
run;


/* =====================================
   2. MEMERIKSA STRUKTUR DATASET
   ===================================== */

proc contents data=work.cleaning_data
  varnum;
run;

proc print data=work.cleaning_data(obs=10);
run;


/* =====================================
   3. MEMERIKSA RENTANG DAN MISSING
   ===================================== */

proc means data=work.cleaning_data
  n nmiss min max mean std median;

  var usia
      berat_badan
      tinggi_badan
      caregiving_hours
      physical_activity
      dietary_score;

run;


/* =====================================
   4. MEMERIKSA KATEGORI
   ===================================== */

proc freq data=work.cleaning_data;

  tables caregiving_status
         smoking_status
         education
         / missing;

run;


/* =====================================
   5. STANDARDISASI TEKS
   ===================================== */

data work.standardized_data;
  set work.cleaning_data;

  caregiving_status =
    upcase(strip(caregiving_status));

  smoking_status =
    upcase(strip(smoking_status));

  education =
    upcase(strip(education));

run;


/* =====================================
   6. MENANDAI KODE MISSING KHUSUS
   ===================================== */

/* Asumsi:
   Berdasarkan kamus data,
   -99 dan -999 adalah kode missing.
*/

data work.missing_cleaned;
  set work.standardized_data;

  caregiving_raw = caregiving_hours;
  activity_raw = physical_activity;

  flag_care_missing_code =
    caregiving_hours in (-99, -999);

  flag_activity_missing_code =
    physical_activity in (-99, -999);

  if flag_care_missing_code then
    caregiving_hours = .;

  if flag_activity_missing_code then
    physical_activity = .;

run;


/* =====================================
   7. MEMERIKSA DUPLIKASI ID
   ===================================== */

/* Berlaku apabila satu peserta
   seharusnya memiliki satu baris.
*/

proc sql;

  create table work.duplicate_ids as

  select id_peserta,
         count(*) as jumlah_baris

  from work.missing_cleaned

  where not missing(id_peserta)

  group by id_peserta

  having calculated jumlah_baris > 1;

quit;


/* =====================================
   8. MENAMPILKAN SELURUH BARIS
      DENGAN ID DUPLIKAT
   ===================================== */

proc sql;

  create table work.duplicate_records as

  select a.*

  from work.missing_cleaned as a

  inner join work.duplicate_ids as b

    on a.id_peserta = b.id_peserta

  order by a.id_peserta;

quit;

proc print data=work.duplicate_records;
run;


/* =====================================
   9. MEMERIKSA RENTANG NILAI
   ===================================== */

/* Asumsi protokol pembelajaran:
   Usia peserta: minimal 65 tahun.
   Caregiving: jam per hari.
   Aktivitas fisik: menit per minggu.
   Dietary score: skala 0-100.
*/

data work.validated_data;
  set work.missing_cleaned;

  flag_missing_id =
    missing(id_peserta);

  flag_age = 0;
  flag_caregiving = 0;
  flag_activity = 0;
  flag_diet = 0;

  if not missing(usia) then do;

    if usia < 65 or usia > 120 then
      flag_age = 1;

  end;

  if not missing(caregiving_hours) then do;

    if caregiving_hours < 0 or
       caregiving_hours > 24 then
      flag_caregiving = 1;

  end;

  if not missing(physical_activity) then do;

    if physical_activity < 0 or
       physical_activity > 10080 then
      flag_activity = 1;

  end;

  if not missing(dietary_score) then do;

    if dietary_score < 0 or
       dietary_score > 100 then
      flag_diet = 1;

  end;

run;


/* =====================================
   10. MEMERIKSA KONSISTENSI LOGIS
   ===================================== */

/* Asumsi:
   YES = melakukan caregiving.
   NO  = tidak melakukan caregiving.

   Status dan durasi mengacu pada
   periode pengukuran yang sama.
*/

data work.consistency_checked;
  set work.validated_data;

  flag_care_consistency = 0;

  if caregiving_status = 'NO' and
     not missing(caregiving_hours) and
     caregiving_hours > 0 then
       flag_care_consistency = 1;

  if caregiving_status = 'YES' and
     caregiving_hours = 0 then
       flag_care_consistency = 1;

run;


/* =====================================
   11. MEMBUAT VARIABEL TURUNAN
   ===================================== */

/* Berat badan dalam kilogram.
   Tinggi badan dalam sentimeter.
*/

data work.derived_data;
  set work.consistency_checked;

  if not missing(tinggi_badan) and
     not missing(berat_badan) and
     tinggi_badan > 0 and
     berat_badan > 0 then do;

    tinggi_meter = tinggi_badan / 100;

    bmi = berat_badan /
          (tinggi_meter ** 2);

  end;

  else bmi = .;

run;


/* =====================================
   12. MEMERIKSA PENCILAN
   ===================================== */

proc univariate data=work.derived_data;

  var bmi
      caregiving_hours
      physical_activity
      dietary_score;

run;

proc sgplot data=work.derived_data;

  vbox physical_activity;

run;

proc sgplot data=work.derived_data;

  histogram bmi;

run;


/* =====================================
   13. MENGHITUNG JUMLAH MASALAH
   ===================================== */

data work.review_data;
  set work.derived_data;

  total_flags = sum(
    flag_missing_id,
    flag_age,
    flag_caregiving,
    flag_activity,
    flag_diet,
    flag_care_consistency
  );

run;


/* =====================================
   14. MEMBUAT DATASET UNTUK REVIEW
   ===================================== */

data work.records_for_review;
  set work.review_data;

  if total_flags > 0;

run;

proc print data=work.records_for_review;
run;


/* =====================================
   15. RINGKASAN MASALAH DATA
   ===================================== */

proc freq data=work.review_data;

  tables flag_missing_id
         flag_age
         flag_caregiving
         flag_activity
         flag_diet
         flag_care_consistency
         / missing;

run;

proc means data=work.review_data sum;

  var flag_missing_id
      flag_age
      flag_caregiving
      flag_activity
      flag_diet
      flag_care_consistency;

run;


/* =====================================
   16. VALIDASI ULANG
   ===================================== */

proc contents data=work.review_data;
run;

proc means data=work.review_data
  n nmiss min max mean std median;
run;


/* =====================================
   CATATAN

   review_data masih merupakan dataset
   pemeriksaan, bukan dataset final.

   Verifikasi semua masalah, duplikasi,
   dan keputusan perubahan sebelum
   membuat analysis_data.

   Jangan menghapus observasi hanya
   karena memiliki flag.
   ===================================== */`,

  sections: [
    [
      "Jembatan ke tesis S2: bersihkan sesuai instrumen, bukan harapan",
      "Pada Studi 1, FFQ satu minggu ditinjau oleh dietisien terlatih. Ini contoh quality control instrumen; prosedur detail cleaning SAS asli tidak tersedia. FAO Dietary Assessment §3.6–3.9 mengingatkan kesalahan pengukuran dan validitas informasi konsumsi.",
      "Definisikan aturan sebelum mengolah data. Untuk konteks Studi 1, 0 jam/minggu = non-caregiver, 0 < jam < 7 = kategori 1, ≥7 = kategori 2. Ambang 7 berasal dari median waktu caregiver dalam populasi itu, bukan ambang klinis. Untuk Studi 2 waktu orang tua dibagi 0, positif <7, 7–<21, ≥21; caregiver pasangan biner. Aturan kedua studi jangan disamakan.",
      "Pada data latihan, negatif durasi dan kode sarapan=2 tidak valid. Jika sumber asli belum dapat mengonfirmasi nilai yang benar, flag dan tandai missing pada dataset bersih; pertahankan raw. Dalam SAS, missing numerik lebih kecil dari bilangan; periksa missing terlebih dahulu sebelum IF care_hours_week < 7.",
      "Nilai 28 jam/minggu adalah valid dalam latihan; jangan dibuang hanya karena relatif besar. Bedakan kesalahan pencatatan dan nilai ekstrem yang benar."
    ],
    [
      "Lab terpadu 2 — dari care_raw ke care_clean",
      "Jalankan bagian 2 di analysis_lab_workflow.sas. Gunakan PROC SORT dan daftar duplikat, setelah ID 3 dikonfirmasi identik. Pertahankan satu baris; data mentah tidak ditimpa.",
      "Hasil acuan: 20 → 19 individu, flag_bad_care=1 pada ID 17, flag_bad_skip=1 pada ID 19. Durasi missing=2 (ID 16 dan 17), sarapan missing=1 (ID 19), aktivitas missing=1 (ID 18).",
      "care_group: 0 sejumlah 6, 1 sejumlah 5, 2 sejumlah 6, missing sejumlah 2. Catat perubahan dan denominator dalam log.",
      "Latihan: ID 11 merawat 7 jam per minggu; kategori 2, bukan 1. ID 16 missing tidak menjadi non-caregiver. ID 15 tetap 28 jam/minggu."
    ],
    [
      '1. Apa itu Data Cleaning?',

      'Data Cleaning adalah proses menemukan, memeriksa, dan menangani masalah yang terdapat dalam dataset.',

      'Data yang dikumpulkan melalui kuesioner, wawancara, pemeriksaan kesehatan, atau sistem elektronik dapat mengandung kesalahan.',

      'Kesalahan tersebut dapat terjadi saat pengukuran, pencatatan, pengetikan, pengiriman, atau penggabungan data.',

      'Contohnya, usia peserta tercatat 680 tahun, berat badan tercatat -55 kg, atau satu peserta dimasukkan dua kali.',

      'Jika kesalahan tersebut tidak ditemukan, hasil analisis statistik dapat menjadi tidak akurat.',

      'Data Cleaning membantu memastikan bahwa dataset layak digunakan untuk menjawab pertanyaan penelitian.',
    ],

    [
      '2. Mengapa Data Cleaning Penting?',

      'Analisis statistik sangat bergantung pada kualitas data yang digunakan.',

      'Software seperti SAS akan melakukan perhitungan berdasarkan data yang diberikan, termasuk ketika data tersebut mengandung kesalahan.',

      'Misalnya, terdapat lima peserta dengan usia 65, 68, 70, 72, dan 700 tahun.',

      'Rata-rata usia yang dihitung adalah 195 tahun.',

      'Jika nilai 700 ternyata merupakan kesalahan pengetikan dari 70, rata-rata yang benar menjadi 69 tahun.',

      'Satu kesalahan saja dapat mengubah hasil analisis secara besar.',

      'Prinsip ini sering disebut Garbage In, Garbage Out, yaitu data yang buruk dapat menghasilkan informasi yang buruk.',
    ],

    [
      '3. Raw Data, Cleaned Data, dan Analysis Data',

      'Raw Data adalah data mentah yang diperoleh langsung dari sumber pengumpulan data.',

      'Raw Data harus dipertahankan dalam bentuk aslinya dan tidak ditimpa oleh hasil pembersihan.',

      'Cleaned Data adalah dataset yang telah melalui pemeriksaan dan penanganan kesalahan yang diperlukan.',

      'Analysis Data adalah dataset yang telah disiapkan sesuai kebutuhan analisis penelitian tertentu.',

      'Analysis Data dapat berisi variabel turunan, kategori penelitian, dan peserta yang memenuhi kriteria analisis.',

      'Ketiga dataset tersebut sebaiknya disimpan secara terpisah agar proses penelitian dapat ditelusuri kembali.',
    ],

    [
      '4. Data Cleaning vs Data Transformation',

      'Data Cleaning berfokus pada penanganan kesalahan dan inkonsistensi data.',

      'Data Transformation berfokus pada perubahan bentuk atau representasi data agar sesuai dengan kebutuhan analisis.',

      'Memperbaiki usia 680 menjadi 68 setelah memeriksa kuesioner merupakan Data Cleaning.',

      'Mengubah tinggi badan dari sentimeter menjadi meter merupakan Data Transformation.',

      'Menghitung BMI dari berat badan dan tinggi badan merupakan pembuatan variabel turunan atau Derived Variable.',

      'Ketiga proses tersebut dapat dilakukan dalam satu alur Data Preparation, tetapi memiliki tujuan yang berbeda.',
    ],

    [
      '5. Data Quality atau Kualitas Data',

      'Kualitas data menunjukkan seberapa baik data memenuhi kebutuhan penelitian.',

      'Accuracy berarti data mencerminkan nilai yang sebenarnya.',

      'Completeness berarti informasi yang dibutuhkan tersedia secara memadai.',

      'Consistency berarti nilai tidak saling bertentangan.',

      'Validity berarti nilai memenuhi aturan format, tipe, atau rentang yang ditentukan.',

      'Uniqueness berarti tidak terdapat rekaman ganda berdasarkan kunci yang seharusnya unik.',

      'Data yang memenuhi aturan validitas belum tentu akurat. Misalnya, usia 70 tahun merupakan nilai yang masuk akal, tetapi dapat tetap salah apabila usia sebenarnya adalah 75 tahun.',
    ],

    [
      '6. Data Dictionary atau Kamus Data',

      'Data Dictionary adalah dokumen yang menjelaskan arti dan aturan setiap variabel dalam dataset.',

      'Kamus data biasanya berisi nama variabel, definisi, tipe data, satuan, kategori, kode missing, dan rentang nilai yang diizinkan.',

      'Contohnya, caregiving_hours merupakan variabel numerik yang menunjukkan durasi caregiving dalam jam per hari.',

      'Nilai caregiving_hours secara logis berada antara 0 dan 24 apabila mengukur total waktu dalam satu hari tanpa penghitungan ganda.',

      'Dietary score dapat memiliki rentang 0 sampai 100 apabila instrumen penelitian memang menggunakan skala tersebut.',

      'Aturan pembersihan harus berasal dari kamus data, protokol, instrumen penelitian, atau dokumentasi sumber.',

      'Peneliti tidak boleh membuat batas nilai secara sembarangan hanya berdasarkan distribusi data.',
    ],

    [
      '7. Memahami Unit Observasi dan Kunci Unik',

      'Unit observasi adalah entitas atau kejadian yang diwakili oleh satu baris dataset.',

      'Satu baris dapat mewakili satu peserta, satu kunjungan, satu hari pengukuran, atau satu jenis makanan.',

      'Dalam penelitian cross-sectional, satu peserta mungkin hanya memiliki satu baris.',

      'Dalam penelitian longitudinal, satu peserta dapat memiliki beberapa baris karena diukur berulang kali.',

      'Dalam food record, satu peserta dapat memiliki banyak baris karena mengonsumsi beberapa makanan dalam satu hari.',

      'Kunci unik harus ditentukan berdasarkan unit observasi tersebut.',

      'Contohnya, participant_id dapat menjadi kunci unik untuk dataset peserta, sedangkan participant_id dan visit_id dapat menjadi kunci gabungan untuk dataset kunjungan.',
    ],

    [
      '8. Memeriksa Struktur Dataset',

      'Pemeriksaan struktur merupakan langkah awal sebelum melakukan perubahan data.',

      'Periksa jumlah baris, jumlah kolom, nama variabel, tipe data, panjang karakter, format, dan label variabel.',

      'Pastikan setiap variabel memiliki definisi yang jelas.',

      'Contohnya, variabel weight harus diketahui apakah menggunakan kilogram atau pound.',

      'Dalam SAS, PROC CONTENTS digunakan untuk melihat metadata dataset.',

      'PROC PRINT dapat digunakan untuk melihat contoh beberapa baris data.',

      'PROC MEANS dan PROC FREQ membantu memahami isi serta distribusi variabel.',
    ],

    [
      '9. Kesalahan Tipe Data',

      'Tipe data menentukan bagaimana suatu nilai disimpan dan diproses oleh software.',

      'Dalam SAS, tipe dasar variabel adalah numeric dan character.',

      'Usia, berat badan, tinggi badan, dan durasi aktivitas biasanya disimpan sebagai numeric.',

      'Nama peserta, kode kategori, dan ID tertentu dapat disimpan sebagai character.',

      'Kesalahan dapat terjadi ketika usia disimpan sebagai teks seperti "68 tahun" sehingga tidak dapat langsung digunakan dalam perhitungan numerik.',

      'Fungsi INPUT dapat digunakan untuk mengubah teks menjadi numerik berdasarkan informat yang sesuai.',

      'Fungsi PUT dapat digunakan untuk menghasilkan representasi karakter dari suatu nilai.',

      'ID seperti "000125" sebaiknya tidak langsung diubah menjadi numerik apabila angka nol di depan merupakan bagian dari identitas.',
    ],

    [
      '10. Kesalahan Format Data',

      'Format menunjukkan bagaimana suatu nilai direpresentasikan atau ditampilkan.',

      'Contohnya, tanggal 1 Desember 2026 dapat ditulis sebagai 2026-12-01, 01/12/2026, atau 01DEC2026.',

      'Perbedaan format dapat menyulitkan penggabungan dan pemeriksaan data.',

      'Tanggal seperti 03/04/2026 juga dapat berarti 3 April atau 4 Maret, tergantung aturan sumber.',

      'Dalam SAS, tanggal biasanya disimpan sebagai nilai numerik yang menunjukkan jumlah hari sejak 1 Januari 1960.',

      'Format seperti DATE9. atau YYMMDD10. mengatur bagaimana tanggal tersebut ditampilkan.',

      'Peneliti harus memastikan bahwa tanggal telah dibaca menggunakan informat yang benar sebelum mengubah format tampilannya.',
    ],

    [
      '11. Standardisasi Nama Variabel',

      'Nama variabel yang konsisten membuat kode analisis lebih mudah dipahami dan dipelihara.',

      'Misalnya, Age, AGE, dan participant_age dapat merujuk pada konsep yang sama dalam dataset berbeda.',

      'Nama variabel dapat distandardisasi menjadi age atau usia sesuai konvensi proyek.',

      'Gunakan nama yang jelas seperti caregiving_hours, physical_activity, dan dietary_score.',

      'Hindari nama yang terlalu umum seperti x1, x2, dan data1 apabila tidak disertai dokumentasi.',

      'Dalam SAS, perbedaan huruf besar dan kecil pada nama variabel biasanya tidak membedakan variabel, tetapi konsistensi penamaan tetap membantu keterbacaan kode.',

      'Perubahan nama variabel harus dicatat dalam kamus data.',
    ],

    [
      '12. Standardisasi Data Kategorik',

      'Data kategorik dapat memiliki beberapa penulisan yang sebenarnya menunjukkan kategori yang sama.',

      'Contohnya, Yes, YES, yes, dan " Yes " dapat berarti kategori yang sama.',

      'Jika tidak distandardisasi, software dapat memperlakukannya sebagai kategori berbeda.',

      'Dalam SAS, fungsi UPCASE mengubah teks menjadi huruf besar.',

      'Fungsi LOWCASE mengubah teks menjadi huruf kecil.',

      'Fungsi STRIP menghilangkan spasi pada awal dan akhir teks.',

      'Namun, kategori dengan arti berbeda tidak boleh digabungkan hanya karena terlihat mirip.',

      'Contohnya, Never Smoker dan Former Smoker merupakan kategori yang berbeda secara ilmiah.',
    ],

    [
      '13. Duplicate Data atau Data Duplikat',

      'Duplicate Data adalah rekaman berulang yang seharusnya tidak muncul lebih dari satu kali berdasarkan struktur dataset.',

      'Duplikasi dapat terjadi karena peserta mengisi formulir dua kali, kesalahan impor, atau penggabungan file yang tidak tepat.',

      'Exact Duplicate adalah baris yang memiliki nilai sama pada seluruh variabel yang dibandingkan.',

      'Key Duplicate terjadi ketika kunci yang seharusnya unik muncul lebih dari satu kali.',

      'Misalnya, peserta P001 memiliki dua baris dengan usia, berat badan, dan dietary score yang sama.',

      'Namun, dua baris dengan participant_id yang sama belum tentu merupakan kesalahan.',

      'Dalam data kunjungan, food record, dan pengukuran berulang, ID yang sama dapat muncul secara sah.',

      'Periksa sumber data dan kunci unik sebelum memutuskan apakah suatu rekaman benar-benar duplikat.',
    ],

    [
      '14. Menangani Duplikasi Menggunakan SAS',

      'PROC SORT dengan opsi NODUPKEY dapat mempertahankan satu observasi untuk setiap kombinasi variabel BY.',

      'Opsi DUPOUT dapat menyimpan observasi tambahan yang dikeluarkan oleh NODUPKEY.',

      'Namun, NODUPKEY tidak mengetahui rekaman mana yang paling akurat.',

      'Jika dua rekaman memiliki ID yang sama tetapi berat badan berbeda, SAS tidak dapat menentukan berat badan mana yang benar berdasarkan ID saja.',

      'Gunakan PROC SQL atau pemeriksaan kelompok ID untuk melihat seluruh rekaman yang diduga duplikat.',

      'Bandingkan tanggal pencatatan, formulir asli, dan informasi sumber sebelum menentukan rekaman yang dipertahankan.',

      'Gunakan NODUPKEY hanya setelah aturan pemilihan rekaman telah ditentukan dan diverifikasi.',
    ],

    [
      '15. Missing Data atau Data Hilang',

      'Missing Data adalah kondisi ketika nilai yang seharusnya tersedia tidak tercatat atau tidak dapat diperoleh.',

      'Contohnya, peserta tidak menjawab pertanyaan mengenai konsumsi makanan atau tidak mengikuti pengukuran berat badan.',

      'Dalam SAS, missing numerik biasanya ditampilkan sebagai tanda titik.',

      'Missing karakter biasanya berupa nilai kosong atau blank.',

      'Beberapa dataset menggunakan kode khusus seperti -99, -999, 9999, NA, atau Unknown.',

      'Kode tersebut hanya boleh diubah menjadi missing apabila kamus data menyatakan bahwa kode tersebut memang berarti data hilang.',

      'Data Cleaning bertugas mengenali dan merepresentasikan missing secara benar.',

      'Keputusan menggunakan complete-case analysis, multiple imputation, atau metode lainnya merupakan bagian dari strategi analisis missing data.',
    ],

    [
      '16. Missing Value vs Zero',

      'Missing Value dan angka nol memiliki arti yang berbeda.',

      'Caregiving hours sebesar 0 berarti peserta tidak melakukan caregiving selama periode yang diukur.',

      'Caregiving hours yang missing berarti informasi durasi caregiving tidak diketahui atau tidak tersedia.',

      'Physical activity sebesar 0 dapat menunjukkan bahwa peserta tidak melakukan aktivitas yang termasuk dalam definisi instrumen.',

      'Physical activity yang missing berarti informasi tersebut belum diketahui.',

      'Mengubah seluruh missing menjadi nol dapat menyebabkan rata-rata menjadi lebih rendah dan menghasilkan kesimpulan yang salah.',

      'Nilai nol hanya boleh digunakan ketika nol memang merupakan nilai yang benar berdasarkan definisi variabel.',
    ],

    [
      '17. Structural Missing dan Not Applicable',

      'Tidak semua nilai kosong memiliki penyebab yang sama.',

      'Structural Missing terjadi ketika suatu pertanyaan memang tidak berlaku bagi peserta tertentu.',

      'Contohnya, peserta yang bukan caregiver tidak perlu menjawab pertanyaan mengenai hubungan dengan orang yang dirawat.',

      'Not Applicable berarti pertanyaan tersebut tidak relevan untuk peserta tersebut.',

      'Berbeda dengan peserta caregiver yang seharusnya menjawab pertanyaan tetapi tidak memberikan jawaban.',

      'Kedua kondisi tersebut perlu dibedakan karena memiliki makna yang berbeda.',

      'Peneliti dapat menggunakan kode atau variabel indikator terpisah untuk mempertahankan informasi mengenai alasan nilai tidak tersedia.',
    ],

    [
      '18. Range Check atau Pemeriksaan Rentang',

      'Range Check digunakan untuk menemukan nilai yang berada di luar batas yang diperbolehkan.',

      'Contohnya, berat badan negatif merupakan nilai yang tidak mungkin secara fisik.',

      'Durasi caregiving sebesar 30 jam per hari tidak mungkin apabila variabel mengukur total waktu dalam satu hari tanpa penghitungan ganda.',

      'Dietary score sebesar 120 tidak valid apabila instrumen menggunakan skala 0 sampai 100.',

      'Rentang nilai harus ditentukan berdasarkan definisi variabel dan instrumen penelitian.',

      'Nilai yang melanggar rentang perlu ditandai untuk pemeriksaan.',

      'Jika sumber asli tidak tersedia, keputusan penanganannya harus mengikuti aturan penelitian yang terdokumentasi.',
    ],

    [
      '19. Impossible Value vs Implausible Value',

      'Impossible Value adalah nilai yang tidak mungkin berdasarkan definisi atau kondisi fisik.',

      'Contohnya, berat badan -60 kg atau durasi harian sebesar -5 jam.',

      'Implausible Value adalah nilai yang mungkin terjadi tetapi terlihat sangat tidak biasa atau meragukan.',

      'Contohnya, seorang wanita lanjut usia memiliki berat badan 150 kg.',

      'Nilai tersebut tidak boleh langsung dianggap salah hanya karena berbeda dari sebagian besar peserta.',

      'Nilai yang tidak mungkin biasanya menunjukkan masalah pencatatan, pengkodean, atau definisi.',

      'Nilai yang tidak biasa membutuhkan pemeriksaan tambahan untuk mengetahui apakah merupakan kesalahan atau kondisi yang sebenarnya.',
    ],

    [
      '20. Outlier atau Pencilan',

      'Outlier adalah observasi yang memiliki nilai relatif jauh dari sebagian besar observasi lainnya.',

      'Misalnya, sebagian besar peserta memiliki aktivitas fisik antara 60 sampai 300 menit per minggu, tetapi satu peserta memiliki aktivitas fisik 900 menit per minggu.',

      'Nilai 900 dapat merupakan kesalahan pencatatan, tetapi juga dapat merupakan nilai yang benar.',

      'Outlier dapat ditemukan menggunakan histogram, boxplot, scatterplot, atau ringkasan statistik.',

      'Salah satu metode pemeriksaan adalah aturan Interquartile Range atau IQR.',

      'IQR dihitung sebagai Q3 dikurangi Q1.',

      'Batas bawah pemeriksaan adalah Q1 dikurangi 1.5 kali IQR.',

      'Batas atas pemeriksaan adalah Q3 ditambah 1.5 kali IQR.',

      'Nilai di luar batas tersebut merupakan kandidat pencilan untuk diperiksa, bukan otomatis data yang harus dihapus.',
    ],

    [
      '21. Standardisasi Satuan Pengukuran',

      'Satuan pengukuran harus konsisten untuk seluruh peserta.',

      'Contohnya, berat badan dapat dicatat dalam kilogram atau gram.',

      'Tinggi badan dapat dicatat dalam meter atau sentimeter.',

      'Aktivitas fisik dapat dicatat dalam jam per minggu atau menit per minggu.',

      'Jika peserta A memiliki tinggi badan 1.60 meter dan peserta B memiliki tinggi badan 160 sentimeter, keduanya memiliki tinggi badan yang sama.',

      'Namun, apabila nilai 1.60 dan 160 langsung dianalisis sebagai satu satuan, hasilnya akan salah.',

      'Peneliti harus memeriksa satuan sumber sebelum melakukan konversi.',

      'Satuan tidak boleh ditebak hanya berdasarkan besar kecilnya angka apabila informasi sumber masih dapat diperiksa.',
    ],

    [
      '22. Kesalahan Pengetikan dan Posisi Desimal',

      'Kesalahan pengetikan atau Typographical Error dapat terjadi ketika data dimasukkan secara manual.',

      'Contohnya, usia 68 ditulis menjadi 86, berat badan 55.5 kg ditulis menjadi 555 kg, atau tinggi badan 160 cm ditulis menjadi 106 cm.',

      'Beberapa kesalahan mudah ditemukan karena menghasilkan nilai yang tidak mungkin.',

      'Kesalahan lain lebih sulit ditemukan karena masih berada dalam rentang yang masuk akal.',

      'Pemeriksaan rentang saja tidak dapat menemukan seluruh kesalahan pengetikan.',

      'Verifikasi dengan formulir asli, double data entry, atau pemeriksaan sumber elektronik dapat membantu meningkatkan akurasi.',
    ],

    [
      '23. Logical Consistency Check',

      'Logical Consistency Check adalah pemeriksaan apakah nilai antarvariabel memiliki hubungan yang masuk akal berdasarkan definisinya.',

      'Contohnya, status caregiving adalah NO tetapi durasi caregiving tercatat enam jam per hari pada periode yang sama.',

      'Kedua nilai tersebut terlihat bertentangan dan perlu diperiksa.',

      'Contoh lainnya adalah tanggal selesai penelitian lebih awal daripada tanggal mulai penelitian.',

      'Atau peserta memiliki status tidak pernah merokok tetapi tercatat mengonsumsi sepuluh batang rokok per hari.',

      'Pemeriksaan konsistensi membutuhkan pemahaman mengenai hubungan antarvariabel.',

      'Jangan langsung menentukan variabel mana yang salah sebelum memeriksa sumber dan definisi pengukurannya.',
    ],

    [
      '24. Memeriksa Konsistensi Waktu',

      'Data penelitian dapat mengandung tanggal lahir, tanggal wawancara, tanggal pemeriksaan, dan tanggal follow-up.',

      'Tanggal lahir tidak boleh berada setelah tanggal pemeriksaan peserta.',

      'Tanggal follow-up seharusnya tidak berada sebelum tanggal baseline apabila desain penelitian menetapkan urutan tersebut.',

      'Usia peserta harus dihitung berdasarkan tanggal referensi yang ditentukan dalam protokol.',

      'Misalnya, usia pada saat wawancara dapat berbeda dari usia pada saat data dianalisis.',

      'Kesalahan tanggal dapat memengaruhi perhitungan usia, durasi follow-up, dan incidence rate.',

      'Pemeriksaan tanggal sangat penting dalam penelitian kohort dan longitudinal.',
    ],

    [
      '25. Derived Variables atau Variabel Turunan',

      'Derived Variable adalah variabel baru yang dihitung atau dibentuk dari variabel lain.',

      'Contohnya, Body Mass Index atau BMI dihitung menggunakan berat badan dan tinggi badan.',

      'Rumus BMI adalah berat badan dalam kilogram dibagi kuadrat tinggi badan dalam meter.',

      'Jika berat badan adalah 60 kg dan tinggi badan adalah 1.60 meter, BMI adalah sekitar 23.44 kg/m2.',

      'Variabel sumber harus diperiksa sebelum digunakan untuk menghitung variabel turunan.',

      'Jika tinggi badan salah atau missing, BMI yang dihitung juga dapat salah atau tidak tersedia.',

      'Rumus, satuan, dan aturan pembentukan variabel turunan harus dicatat agar dapat direproduksi.',
    ],

    [
      '26. Recoding atau Pengkodean Ulang',

      'Recoding adalah proses mengubah representasi nilai atau kategori menjadi bentuk yang dibutuhkan.',

      'Contohnya, kategori caregiver dapat dikodekan sebagai 1 dan non-caregiver sebagai 0.',

      'Recoding juga dapat digunakan untuk membentuk kelompok usia atau kategori durasi caregiving.',

      'Misalnya, durasi caregiving dapat dikelompokkan menjadi rendah, sedang, dan tinggi berdasarkan aturan penelitian.',

      'Batas kategori harus memiliki alasan ilmiah atau metodologis yang jelas.',

      'Pengelompokan variabel kontinu dapat menyebabkan hilangnya informasi.',

      'Simpan variabel asli dan buat variabel baru agar informasi awal tetap tersedia.',

      'Jangan mengubah batas kategori hanya untuk memperoleh hasil statistik yang signifikan.',
    ],

    [
      '27. Data Cleaning dalam Dietary Assessment',

      'Data konsumsi makanan memiliki tantangan pembersihan yang berbeda dari data kesehatan biasa.',

      'Kesalahan dapat terjadi pada nama makanan, ukuran porsi, frekuensi konsumsi, satuan, dan kode makanan.',

      'Contohnya, konsumsi nasi dapat tercatat dalam gram, mangkuk, atau porsi.',

      'Peneliti perlu menggunakan aturan konversi ukuran porsi yang sesuai dengan instrumen penelitian.',

      'Periksa apakah kode makanan sesuai dengan database komposisi pangan yang digunakan.',

      'Periksa kemungkinan pencatatan makanan yang sama secara berulang, tetapi jangan menghapusnya jika memang dikonsumsi pada waktu yang berbeda.',

      'Asupan energi yang sangat tinggi atau rendah perlu dievaluasi berdasarkan metode dietary assessment dan karakteristik peserta.',

      'Asupan yang tidak biasa dapat mencerminkan kesalahan pengukuran, underreporting, overreporting, atau konsumsi yang sebenarnya.',
    ],

    [
      '28. Data Cleaning dalam Physical Activity',

      'Data aktivitas fisik dapat berasal dari kuesioner, pedometer, accelerometer, atau catatan aktivitas harian.',

      'Setiap metode memiliki aturan pemeriksaan yang berbeda.',

      'Contohnya, kuesioner dapat mencatat frekuensi aktivitas dalam hari per minggu dan durasi dalam menit per hari.',

      'Frekuensi sebesar delapan hari per minggu tidak valid apabila pertanyaan memiliki batas tujuh hari.',

      'Data accelerometer dapat mengandung periode ketika perangkat tidak digunakan atau non-wear time.',

      'Non-wear time tidak boleh langsung dianggap sebagai tidak melakukan aktivitas fisik.',

      'Perhitungan total aktivitas dan MET-minutes harus mengikuti pedoman instrumen yang digunakan.',

      'Pembersihan data harus mempertahankan perbedaan antara aktivitas nol, data hilang, dan periode pengukuran yang tidak valid.',
    ],

    [
      '29. Data Cleaning dalam Caregiving Research',

      'Data caregiving dapat mencakup status caregiver, durasi caregiving, jenis tugas, hubungan dengan penerima perawatan, dan frekuensi caregiving.',

      'Periksa apakah durasi caregiving dicatat dalam jam per hari atau jam per minggu.',

      'Pastikan periode referensi seluruh variabel sesuai, misalnya tujuh hari terakhir atau satu bulan terakhir.',

      'Periksa kemungkinan penghitungan ganda apabila beberapa tugas caregiving dilakukan pada waktu yang sama.',

      'Periksa konsistensi antara status caregiver dan durasi caregiving.',

      'Peserta dengan durasi caregiving yang sangat tinggi belum tentu memiliki data yang salah.',

      'Durasi tinggi dapat mencerminkan beban caregiving yang sebenarnya dan justru merupakan informasi penting dalam penelitian.',
    ],

    [
      '30. Data Cleaning Setelah Penggabungan Dataset',

      'Penelitian dapat menggunakan beberapa dataset yang berasal dari sumber berbeda.',

      'Contohnya, dataset karakteristik peserta, dietary assessment, physical activity, dan caregiving questionnaire.',

      'Dataset tersebut dapat digabungkan menggunakan participant_id atau kunci gabungan yang sesuai.',

      'Kesalahan penggabungan dapat menyebabkan peserta hilang atau jumlah baris bertambah secara tidak terduga.',

      'Periksa apakah hubungan antar-dataset merupakan one-to-one, one-to-many, atau many-to-many.',

      'Pastikan tipe dan format kunci penggabungan konsisten.',

      'Periksa jumlah peserta sebelum dan sesudah penggabungan.',

      'Identifikasi peserta yang tidak memiliki pasangan data pada sumber lainnya.',

      'Jangan menganggap penggabungan berhasil hanya karena software tidak menghasilkan error.',
    ],

    [
      '31. Flagging atau Penandaan Masalah',

      'Flagging adalah proses membuat variabel indikator untuk menandai observasi yang memerlukan pemeriksaan.',

      'Contohnya, flag_age bernilai 1 apabila usia berada di luar batas pemeriksaan dan 0 apabila tidak terdeteksi masalah berdasarkan aturan tersebut.',

      'Flag dapat dibuat untuk nilai ekstrem, kategori tidak dikenal, duplikasi, missing ID, dan inkonsistensi antarvariabel.',

      'Keuntungan flagging adalah peneliti dapat menemukan masalah tanpa langsung mengubah atau menghapus data.',

      'Satu peserta dapat memiliki lebih dari satu flag.',

      'Jumlah flag menunjukkan jumlah aturan yang dilanggar, bukan jumlah peserta yang bermasalah.',

      'Flag merupakan sinyal untuk peninjauan, bukan keputusan akhir mengenai validitas suatu observasi.',
    ],

    [
      '32. Verifikasi dengan Sumber Asli',

      'Verifikasi adalah proses membandingkan nilai yang dicurigai dengan sumber data sebenarnya.',

      'Sumber tersebut dapat berupa kuesioner, formulir pemeriksaan, catatan wawancara, rekam pengukuran, atau database asli.',

      'Misalnya, berat badan tercatat 600 kg dalam dataset.',

      'Jika formulir asli menunjukkan 60.0 kg, nilai tersebut dapat diperbaiki menjadi 60.0 kg.',

      'Jika sumber asli tidak tersedia, peneliti tidak boleh langsung menebak bahwa nilai yang benar adalah 60 kg.',

      'Masalah yang tidak dapat diselesaikan harus ditangani berdasarkan aturan penelitian dan didokumentasikan.',

      'Dalam kondisi tertentu, nilai yang terbukti tidak valid tetapi tidak dapat dikoreksi dapat ditetapkan sebagai missing tanpa menghapus seluruh peserta.',
    ],

    [
      '33. Audit Trail dan Cleaning Log',

      'Audit Trail adalah catatan yang memungkinkan peneliti menelusuri setiap perubahan terhadap data.',

      'Cleaning Log merupakan dokumentasi khusus mengenai masalah yang ditemukan dan tindakan yang dilakukan.',

      'Catatan dapat mencakup ID peserta, nama variabel, nilai sebelum perubahan, nilai setelah perubahan, alasan, tanggal, dan penanggung jawab.',

      'Contohnya, participant_id P015 memiliki berat badan 600 kg yang dikoreksi menjadi 60 kg berdasarkan formulir pengukuran asli.',

      'Cleaning Log membantu peneliti menjelaskan perubahan kepada supervisor, anggota tim, atau pemeriksa penelitian.',

      'Catatan harus disimpan dengan pengamanan yang sesuai karena dapat mengandung informasi penelitian yang sensitif.',

      'Data Cleaning yang baik tidak hanya menghasilkan data bersih, tetapi juga proses yang transparan.',
    ],

    [
      '34. Reproducibility atau Keterulangan',

      'Reproducibility berarti proses yang sama dapat dijalankan kembali menggunakan data, kode, dan aturan yang sama untuk menghasilkan hasil yang konsisten.',

      'Pembersihan data secara manual langsung di spreadsheet dapat sulit ditelusuri apabila perubahan tidak dicatat.',

      'Menggunakan SAS memungkinkan banyak aturan pembersihan ditulis dalam bentuk kode.',

      'Kode dapat disimpan, diperiksa, diperbaiki, dan dijalankan kembali ketika terdapat versi data baru.',

      'Keputusan manual yang telah diverifikasi juga perlu disimpan dalam tabel koreksi atau dokumentasi yang dapat diterapkan kembali.',

      'Simpan versi data, kode, kamus data, dan cleaning log secara terorganisasi.',

      'Gunakan penyimpanan permanen yang aman untuk data penting karena library WORK di SAS bersifat sementara.',
    ],

    [
      '35. Validasi Setelah Data Cleaning',

      'Data yang telah dibersihkan harus diperiksa kembali sebelum digunakan untuk analisis.',

      'Bandingkan jumlah observasi sebelum dan sesudah pembersihan.',

      'Periksa apakah jumlah missing berubah dan apakah perubahan tersebut dapat dijelaskan.',

      'Periksa kembali rentang numerik, kategori, duplikasi, dan konsistensi antarvariabel.',

      'Pastikan tidak terdapat variabel penting yang hilang atau berubah tipe secara tidak sengaja.',

      'Periksa variabel turunan menggunakan beberapa perhitungan manual sebagai pembanding.',

      'Pastikan seluruh masalah yang belum terselesaikan telah didokumentasikan.',

      'Validasi akhir membantu memastikan bahwa proses pembersihan tidak menciptakan kesalahan baru.',
    ],

    [
      '36. Kesalahan Umum dalam Data Cleaning',

      'Menghapus seluruh observasi yang memiliki missing tanpa mempertimbangkan tujuan analisis.',

      'Mengubah seluruh missing menjadi nol.',

      'Menghapus seluruh pencilan hanya karena berbeda dari peserta lainnya.',

      'Menggunakan NODUPKEY tanpa memahami unit observasi.',

      'Mengubah nilai berdasarkan dugaan tanpa memeriksa sumber asli.',

      'Menggunakan batas rentang yang tidak sesuai dengan instrumen penelitian.',

      'Menimpa dataset mentah dengan dataset hasil pembersihan.',

      'Menghapus peserta karena hasil analisis menjadi tidak signifikan.',

      'Tidak mencatat perubahan yang telah dilakukan.',

      'Tidak melakukan validasi ulang setelah pembersihan.',
    ],

    [
      '37. Etika dalam Data Cleaning',

      'Data Cleaning bertujuan meningkatkan kualitas data, bukan memanipulasi hasil penelitian.',

      'Peneliti tidak boleh mengubah nilai agar hipotesis penelitian terlihat benar.',

      'Peneliti juga tidak boleh menghapus peserta hanya karena nilai mereka membuat p-value menjadi lebih besar.',

      'Setiap koreksi harus memiliki alasan yang dapat dipertanggungjawabkan.',

      'Aturan yang ditentukan setelah melihat data perlu didokumentasikan secara transparan.',

      'Jika suatu keputusan pembersihan dapat memengaruhi kesimpulan, pertimbangkan analisis sensitivitas.',

      'Kejujuran, transparansi, dan perlindungan kerahasiaan peserta merupakan bagian penting dari integritas penelitian.',
    ],
  ],

  example: `
    STUDI KASUS

    Data Cleaning in Nutritional Epidemiology


    1. LATAR BELAKANG

    Seorang peneliti mengumpulkan data
    untuk mengetahui hubungan antara
    durasi caregiving, dietary habits,
    dan physical activity pada wanita
    lanjut usia.


    2. DATA DIKUMPULKAN

    Jumlah baris awal:
    200 observasi.

    Variabel:

    - Participant ID
    - Age
    - Weight
    - Height
    - Caregiving Status
    - Caregiving Hours
    - Physical Activity
    - Dietary Score


    3. DATA DICTIONARY

    Participant ID:
    Identitas unik peserta.

    Age:
    Usia dalam tahun.
    Kriteria peserta minimal 65 tahun.

    Weight:
    Berat badan dalam kilogram.

    Height:
    Tinggi badan dalam sentimeter.

    Caregiving Status:
    YES atau NO.

    Caregiving Hours:
    Jam per hari.
    Rentang 0-24.

    Physical Activity:
    Menit per minggu.

    Dietary Score:
    Skala 0-100.

    Missing Code:
    -99, berdasarkan kamus data.


    4. MASALAH YANG DITEMUKAN

    P003:
    Age = 680.

    P007:
    Weight = 555.

    P012:
    Height = 1.58.

    P018:
    Caregiving Hours = 30.

    P025:
    Caregiving Status = " yes ".

    P032:
    Dietary Score = 120.

    P041:
    Physical Activity = -99.

    P050:
    Caregiving Status = NO.
    Caregiving Hours = 5.

    P065:
    Physical Activity = 900.

    P080:
    Participant ID muncul dua kali.


    5. PEMERIKSAAN USIA

    Participant:
    P003.

    Nilai awal:
    680 tahun.

    Setelah memeriksa formulir asli,
    usia sebenarnya adalah 68 tahun.

    Tindakan:
    Koreksi 680 menjadi 68.

    Alasan:
    Kesalahan pengetikan terverifikasi.


    6. PEMERIKSAAN BERAT BADAN

    Participant:
    P007.

    Nilai awal:
    555 kg.

    Formulir asli:
    55.5 kg.

    Tindakan:
    Koreksi menjadi 55.5 kg.

    Alasan:
    Kesalahan posisi desimal.


    7. PEMERIKSAAN TINGGI BADAN

    Participant:
    P012.

    Nilai awal:
    1.58.

    Dataset menggunakan sentimeter.

    Setelah diperiksa, nilai sumber
    menggunakan satuan meter.

    Konversi:

    1.58 x 100 = 158 cm.

    Tindakan:
    Standardisasi menjadi 158 cm.


    8. PEMERIKSAAN DURASI CAREGIVING

    Participant:
    P018.

    Nilai awal:
    30 jam per hari.

    Setelah diperiksa, peserta sebenarnya
    melakukan caregiving selama 30 jam
    dalam tujuh hari.

    Instrumen meminta rata-rata durasi
    caregiving per hari selama tujuh hari.

    Konversi:

    30 / 7 = 4.29 jam per hari.

    Tindakan:
    Koreksi menjadi 4.29 jam per hari.

    Alasan:
    Kesalahan satuan waktu yang telah
    dikonfirmasi.


    9. STANDARDISASI KATEGORI

    Participant:
    P025.

    Nilai awal:
    " yes ".

    Standardisasi:

    STRIP:
    "yes".

    UPCASE:
    "YES".

    Tindakan:
    Simpan kategori sebagai YES.


    10. PEMERIKSAAN DIETARY SCORE

    Participant:
    P032.

    Nilai awal:
    120.

    Rentang instrumen:
    0-100.

    Setelah dilakukan pemeriksaan,
    formulir sumber tidak tersedia.

    Nilai 120 dipastikan tidak valid
    berdasarkan aturan instrumen.

    Tindakan:
    Tetapkan nilai analisis menjadi missing.

    Pertahankan nilai asli dalam
    dataset mentah dan cleaning log.

    Jangan menebak nilai yang benar.


    11. PENANGANAN MISSING CODE

    Participant:
    P041.

    Physical Activity:
    -99.

    Berdasarkan kamus data,
    -99 berarti tidak ada jawaban.

    Tindakan:
    Ubah menjadi missing SAS (.).

    Jangan mengubahnya menjadi nol.


    12. PEMERIKSAAN KONSISTENSI

    Participant:
    P050.

    Caregiving Status:
    NO.

    Caregiving Hours:
    5.

    Kedua variabel mengacu pada
    periode pengukuran yang sama.

    Setelah memeriksa kuesioner,
    peserta sebenarnya adalah caregiver.

    Tindakan:
    Koreksi status NO menjadi YES.

    Durasi lima jam tetap dipertahankan.


    13. PEMERIKSAAN OUTLIER

    Participant:
    P065.

    Physical Activity:
    900 menit per minggu.

    Nilai tersebut jauh lebih tinggi
    dibanding sebagian besar peserta.

    Setelah diverifikasi, peserta memang
    memiliki tingkat aktivitas tinggi.

    Tindakan:
    Pertahankan nilai 900.

    Alasan:
    Pencilan merupakan nilai yang valid.


    14. PEMERIKSAAN DUPLIKASI

    Participant:
    P080.

    Terdapat dua rekaman dengan ID sama.

    Penelitian menetapkan satu baris
    untuk setiap peserta.

    Setelah memeriksa sumber, kedua
    rekaman berasal dari formulir yang sama.

    Tindakan:
    Pertahankan satu rekaman dan simpan
    rekaman tambahan dalam arsip duplikasi.


    15. HASIL DATA CLEANING

    Jumlah baris awal:
    200.

    Rekaman duplikat yang dikeluarkan:
    1.

    Jumlah baris setelah pembersihan:
    199.

    Koreksi nilai terverifikasi:
    5.

    Standardisasi kategori:
    1.

    Nilai tidak valid menjadi missing:
    1.

    Kode missing distandardisasi:
    1.

    Pencilan valid dipertahankan:
    1.


    16. CLEANING LOG

    P003:
    Age, 680 -> 68.

    P007:
    Weight, 555 -> 55.5.

    P012:
    Height, 1.58 -> 158.

    P018:
    Caregiving Hours, 30 -> 4.29.

    P025:
    Caregiving Status, " yes " -> YES.

    P032:
    Dietary Score, 120 -> Missing.

    P041:
    Physical Activity, -99 -> Missing.

    P050:
    Caregiving Status, NO -> YES.

    P065:
    Physical Activity, 900 -> 900.

    P080:
    Satu rekaman duplikat dikeluarkan.


    17. VALIDASI AKHIR

    Periksa kembali:

    - Jumlah peserta.
    - Keunikan participant_id.
    - Rentang usia.
    - Satuan berat dan tinggi badan.
    - Durasi caregiving.
    - Kategori caregiving.
    - Dietary score.
    - Missing data.
    - Konsistensi antarvariabel.


    18. KESIMPULAN

    Dataset menjadi lebih konsisten
    setelah kesalahan yang terverifikasi
    diperbaiki.

    Nilai ekstrem yang valid tetap
    dipertahankan.

    Data yang tidak dapat dikoreksi
    ditangani berdasarkan aturan penelitian.

    Seluruh perubahan didokumentasikan
    agar proses dapat ditelusuri dan diulang.

    Dataset kemudian dapat dipersiapkan
    untuk analisis deskriptif, bivariat,
    dan multivariabel.

    Seluruh data dalam studi kasus ini
    merupakan simulasi pembelajaran.
  `,

  quiz: {
    question:
      'Seorang peneliti menemukan peserta dengan aktivitas fisik 900 menit per minggu, sedangkan sebagian besar peserta hanya memiliki aktivitas fisik 60 sampai 300 menit per minggu. Apa tindakan yang paling tepat?',

    options: [
      'Memeriksa sumber data dan mempertahankan nilai tersebut apabila terbukti valid',
      'Langsung menghapus peserta karena merupakan outlier',
      'Mengubah nilai menjadi rata-rata seluruh peserta',
      'Mengubah nilai menjadi 300 agar sesuai dengan peserta lainnya',
    ],

    answer:
      'Memeriksa sumber data dan mempertahankan nilai tersebut apabila terbukti valid',

    explanation:
      'Nilai yang berbeda dari sebagian besar observasi tidak otomatis merupakan kesalahan. Outlier dapat mencerminkan variasi nyata dalam populasi. Peneliti harus memeriksa sumber, satuan, dan definisi pengukuran sebelum menentukan tindakan. Menghapus atau mengubah pencilan yang valid dapat menimbulkan bias dan menghilangkan informasi penting.',
  },

  glossary: [
    [
      'Data Cleaning',
      'Proses menemukan, memeriksa, dan menangani masalah kualitas data.',
    ],
    [
      'Raw Data',
      'Data mentah yang dipertahankan sesuai bentuk aslinya.',
    ],
    [
      'Cleaned Data',
      'Dataset yang telah melalui pemeriksaan dan penanganan masalah kualitas data.',
    ],
    [
      'Analysis Data',
      'Dataset yang telah dipersiapkan untuk kebutuhan analisis tertentu.',
    ],
    [
      'Data Preparation',
      'Keseluruhan proses mempersiapkan data sebelum analisis.',
    ],
    [
      'Data Dictionary',
      'Dokumen yang menjelaskan definisi, tipe, satuan, kategori, dan aturan variabel.',
    ],
    [
      'Data Quality',
      'Tingkat kesesuaian kualitas data dengan kebutuhan penelitian.',
    ],
    [
      'Accuracy',
      'Tingkat kesesuaian nilai data dengan kondisi sebenarnya.',
    ],
    [
      'Completeness',
      'Tingkat kelengkapan informasi yang dibutuhkan.',
    ],
    [
      'Consistency',
      'Kesesuaian nilai antarvariabel atau antarsumber data.',
    ],
    [
      'Validity',
      'Kesesuaian data dengan aturan tipe, format, dan rentang yang ditentukan.',
    ],
    [
      'Uniqueness',
      'Kondisi ketika rekaman tidak berulang berdasarkan kunci yang seharusnya unik.',
    ],
    [
      'Unit of Observation',
      'Entitas atau kejadian yang diwakili oleh satu baris dataset.',
    ],
    [
      'Unique Key',
      'Variabel atau kombinasi variabel yang mengidentifikasi satu rekaman secara unik.',
    ],
    [
      'Duplicate Data',
      'Rekaman berulang yang tidak sesuai dengan aturan keunikan dataset.',
    ],
    [
      'Exact Duplicate',
      'Rekaman yang memiliki nilai sama pada seluruh variabel yang dibandingkan.',
    ],
    [
      'Key Duplicate',
      'Rekaman yang memiliki kunci sama ketika kunci tersebut seharusnya unik.',
    ],
    [
      'Missing Data',
      'Informasi yang seharusnya tersedia tetapi tidak diketahui atau tidak tercatat.',
    ],
    [
      'Missing Code',
      'Kode khusus yang digunakan untuk merepresentasikan data hilang.',
    ],
    [
      'Structural Missing',
      'Nilai yang tidak tersedia karena pertanyaan atau pengukuran tidak berlaku berdasarkan struktur instrumen.',
    ],
    [
      'Not Applicable',
      'Kondisi ketika pertanyaan atau pengukuran tidak relevan bagi suatu observasi.',
    ],
    [
      'Range Check',
      'Pemeriksaan apakah nilai berada dalam rentang yang ditentukan.',
    ],
    [
      'Impossible Value',
      'Nilai yang tidak mungkin berdasarkan definisi atau kondisi fisik.',
    ],
    [
      'Implausible Value',
      'Nilai yang mungkin terjadi tetapi memerlukan pemeriksaan karena sangat tidak biasa.',
    ],
    [
      'Outlier',
      'Observasi yang memiliki nilai relatif jauh dari sebagian besar observasi lainnya.',
    ],
    [
      'Interquartile Range',
      'Selisih antara kuartil ketiga dan kuartil pertama.',
    ],
    [
      'Typographical Error',
      'Kesalahan yang terjadi ketika mengetik atau memasukkan data.',
    ],
    [
      'Standardization',
      'Proses menyeragamkan representasi, format, kategori, atau satuan data.',
    ],
    [
      'Data Transformation',
      'Proses mengubah bentuk atau representasi data untuk kebutuhan tertentu.',
    ],
    [
      'Logical Consistency Check',
      'Pemeriksaan kesesuaian logis antara beberapa variabel.',
    ],
    [
      'Derived Variable',
      'Variabel baru yang dihitung atau dibentuk dari variabel lainnya.',
    ],
    [
      'Recoding',
      'Proses mengubah pengkodean atau pengelompokan nilai variabel.',
    ],
    [
      'Flagging',
      'Proses menandai observasi yang membutuhkan pemeriksaan tambahan.',
    ],
    [
      'Verification',
      'Proses membandingkan data dengan sumber asli untuk memastikan kebenarannya.',
    ],
    [
      'Data Validation',
      'Proses memeriksa apakah data memenuhi aturan dan kebutuhan yang ditentukan.',
    ],
    [
      'Cleaning Log',
      'Catatan mengenai masalah data dan tindakan pembersihan yang dilakukan.',
    ],
    [
      'Audit Trail',
      'Dokumentasi yang memungkinkan perubahan data ditelusuri kembali.',
    ],
    [
      'Reproducibility',
      'Kemampuan menjalankan kembali proses dengan data, kode, dan aturan yang sama untuk menghasilkan hasil yang konsisten.',
    ],
    [
      'Sensitivity Analysis',
      'Analisis untuk mengevaluasi apakah kesimpulan berubah ketika asumsi atau keputusan analisis tertentu diubah.',
    ],
    [
      'Garbage In, Garbage Out',
      'Prinsip bahwa kualitas hasil analisis sangat bergantung pada kualitas data masukan.',
    ],
  ],

  takeaways: [
    'Data Cleaning dilakukan sebelum analisis statistik utama.',
    'Data yang buruk dapat menghasilkan kesimpulan yang menyesatkan.',
    'Pertahankan dataset mentah tanpa menimpa nilai aslinya.',
    'Gunakan Data Dictionary sebagai dasar pemeriksaan.',
    'Pahami unit observasi sebelum menentukan kunci unik.',
    'ID yang sama tidak selalu menunjukkan duplikasi.',
    'Missing Value berbeda dari angka nol.',
    'Kode missing harus ditangani berdasarkan dokumentasi sumber.',
    'Standardisasi tipe, kategori, format, dan satuan data.',
    'Periksa rentang nilai berdasarkan definisi variabel.',
    'Bedakan nilai yang tidak mungkin dari nilai yang tidak biasa.',
    'Outlier tidak otomatis merupakan kesalahan.',
    'Periksa konsistensi logis antarvariabel.',
    'Validasi variabel sumber sebelum menghitung variabel turunan.',
    'Gunakan flag untuk menandai masalah tanpa langsung menghapus data.',
    'Verifikasi kesalahan dengan sumber asli.',
    'Jangan menebak nilai pengganti tanpa dasar yang dapat dipertanggungjawabkan.',
    'Dokumentasikan setiap keputusan dalam Cleaning Log.',
    'Lakukan validasi ulang setelah proses pembersihan.',
    'Simpan kode pembersihan agar proses dapat direproduksi.',
    'Jangan melakukan pembersihan untuk memaksakan hasil penelitian yang diinginkan.',
    'Tujuan Data Cleaning adalah meningkatkan kualitas dan integritas penelitian.',
    "Data cleaning yang baik menghasilkan data dan catatan keputusan yang dapat diaudit; tidak menjamin bebas bias pengukuran.",
  ],
})