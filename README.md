# Ruang Ilmu — Personal Learning

Dashboard belajar pribadi yang responsif untuk ponsel, tablet, dan desktop. Materi disusun dalam delapan modul dengan 97 topik: Nutrition Science, Epidemiology, Research Methodology, Biostatistics, SAS Programming, Statistical Analysis Laboratory, Scientific Research, dan Thesis Research Studio.

## Fitur

- Navigasi bertingkat untuk modul dan seluruh topik belajar.
- Pencarian modul/topik dan tampilan outline per modul.
- Dashboard progres dengan ringkasan belajar dan grafik mingguan.
- Thesis Research Studio sebagai ruang kerja khusus proyek tesis utama.
- Materi lengkap Introduction to Human Nutrition dengan diagram SVG, tabel nutrien, glosarium, kuis, dan referensi WHO/NIH.
- Tailwind CSS v4 untuk styling, komponen shadcn/ui, ikon Lucide React, dan grafik analitik Recharts.

Materi detail saat ini tersedia khusus untuk Introduction to Human Nutrition; topik lainnya masih berupa kerangka untuk dikembangkan. Angka progres dan grafik adalah contoh. Akun, penyimpanan progres, dan backend belum dihubungkan.

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

## Build dan deploy ke Vercel

```bash
npm run build
```

Hubungkan repo Git ke Vercel dan pilih folder `wife-study-dashboard` sebagai **Root Directory**. Vercel akan mendeteksi Vite; gunakan `npm run build` sebagai build command dan `dist` sebagai output directory.
