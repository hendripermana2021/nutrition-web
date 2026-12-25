# Workbook Kesiapan S3 — Nutritional Epidemiology

**Dua jalur berbeda.** A: praktik analisis potong lintang dari dataset sintetis yang sama dengan modul SAS sebelumnya; hanya untuk belajar. B: calon desain longitudinal yang belum disetujui, belum memiliki data, dan belum menghasilkan estimasi. Tesis S2 merupakan sumber konteks dan hasil terdokumentasi; tidak ada data individu atau kode asli.

## 1. Research question (PECO + waktu)

Draft: Among Japanese women aged 60 years or older at baseline, is a change in weekly family caregiving time over six months associated with total physical activity at 12 months, accounting for baseline activity and prespecified baseline covariates?

| Komponen | Usulan | Keputusan akhir |
|---|---|---|
| P | Perempuan usia ≥60 tahun pada baseline di setting Jepang terdefinisi | ____ |
| E | Care6 − Care0 (jam/minggu); dibagi 7 untuk skala model | ____ |
| C | Perubahan 7 jam/minggu lebih rendah dalam model linear pada kondisi baseline sama; Δ=0 sebagai contoh referensi | ____ |
| O | Aktivitas total 12 bulan, MET·jam/hari; PA0 diperhitungkan | ____ |
| Waktu | Baseline, 6, 12 bulan; jendela jelas | ____ |
| Outcome sekunder | Diet/asupan jika tersedia, definisi dan unit dipra-spesifikasi | ____ |

**Estimand awal:** asosiasi conditional, bukan efek kausal. Uji feasibility (tersedianya data/protokol, instrumen, etik, jumlah peserta, retensi) dan literatur terbaru sebelum menetapkan proposal.

## 2. Tinjauan pustaka & research gap

- Tesis Ivo: dua analisis potong lintang; keterbatasan utama temporality dan komparabilitas instrumen antar populasi.
- Hiyoshi et al. (2023), PMID 36930838: desain longitudinal dan konteks caregiving di Eropa; bukan bukti langsung perubahan jam care dan aktivitas total wanita Jepang.
- Lim et al. (2020), PMID 32215356: analisis baseline stress dan pola makan caregiver–anak perempuan di Detroit; paparan dan populasi tidak sama.
- WHO Basic Epidemiology bab 3–4: desain, bias dan estimasi.
- FAO Dietary Assessment §3.6–3.9: measurement error, validity, reproducibility, quality control.

Kandidat gap: apakah perubahan care diikuti perbedaan aktivitas total kemudian pada older Japanese women dengan pengukuran sebanding? Belum boleh diklaim novelty sampai search dan telaah dilakukan.

| Paper dan sumber | P/E/O, desain | Hasil dan CI | Bias/keterbatasan | Relevansi |
|---|---|---|---|---|
| ____ | ____ | ____ | ____ | ____ |

Catat database, tanggal, query lengkap, filter, N hasil, alur seleksi, alasan eksklusi. Rujuk paket Academic Writing. Abstrak seed articles diverifikasi pada pengembangan paket itu; full text dan pencarian sistematis belum diselesaikan.

## 3. Kerangka konseptual (DAG usulan, bukan temuan)

```text
C0 (usia, kapasitas awal, faktor keluarga/SES yang relevan)
 ├──> ΔCare 0→6 ─────────────> PA12
 └───────────────────────────> PA12
PA0 ──> ΔCare 0→6 ; PA0 ──> PA12
Care0 ─> ΔCare 0→6 ; Care0 ─> PA12
ΔCare 0→6 ─> perubahan rutinitas/strain ─> PA12
```

Gambar adalah asumsi untuk dievaluasi. Care0 juga komponen definisi perubahan. PA0/Care0 dikondisikan sesuai pertanyaan, bukan klaim mampu menghilangkan seluruh confounding. Faktor kesehatan selama follow-up bisa berperan sebagai mediator atau time-varying confounder yang terpengaruh paparan sebelumnya; hindari penyesuaian otomatis. Pertimbangkan proses kehilangan follow-up, definisi estimand dan selection bias. Kandidat kovariat akhir: ____. Alasan untuk tiap kovariat/waktu: ____.

## 4. Desain dan kelayakan

| Waktu | Pengukuran pokok | Tugas audit |
|---|---|---|
| 0 — baseline | Eligibility, Care0, PA0, kovariat baseline, diet bila direncanakan | Validasi instrumen, izin/consent, ID pseudonim |
| 6 bulan | Care6, PA6/diet6 bila perlu | Cek jendela, cara ukur konsisten, missing visit |
| 12 bulan | PA12 primer, diet sekunder bila ditentukan | Retensi, reason for non-response, status outcome |

Populasi target baseline tidak dibatasi peserta yang menyelesaikan semua kunjungan. Tentukan lokasi/rekrutmen, kriteria, rencana ukuran sampel (effect size relevan, varians, presisi, jumlah prediktor, attrition), feasibility, etika dan biaya: ____.
Pastikan akses data atau protokol merekrut baru; jangan mengasumsikan Toon Health Study mempunyai tiga pengukuran itu.

## 5. Codebook longitudinal usulan

| Nama | Tipe | Unit / definisi | Aturan |
|---|---|---|---|
| id | character | participant ID pseudonim | unik pada wide; ID+visit unik pada long; jangan pakai nama asli |
| visit_month | numeric | 0, 6, 12 | tetapkan jendela kunjungan dan missing visit |
| care_hours_week | numeric | total jam caregiving keluarga per minggu rujukan | 0 valid; negatif invalid; aturan care simultan/penerima berbeda; missing bukan 0 |
| activity_mets_h_day | numeric | aktivitas total MET·jam/hari dari alat teruji | pembobotan/algoritma validasi instrumen konsisten; tidak sama dengan kcal |
| age0 | numeric | tahun pada baseline | usia ≥60; verifikasi data baseline |
| care0, care6 | numeric | durasi minggu pada baseline/bulan 6 | nilai dari masing-masing kunjungan; missing jika tidak diukur |
| pa0, pa12 | numeric | aktivitas total pada baseline/bulan 12 | satuan sama; missing jika outcome tak terukur |
| delta_care_7 | numeric | (care6−care0)/7 | perubahan per 7 jam/minggu; negatif valid, missing jika salah satu tidak diketahui |
| C0 | ditentukan | kovariat baseline terpilih | dokumentasikan kapan/satuan/sumber/role sesuai DAG |
| outcome diet sekunder | ditentukan | instrumen dan periode rujukan belum ditetapkan | pilih dengan supervisor; jangan menganggap FFQ semua sama |

Belajar: Care0=3, Care6=10 → delta_care_7=1; Care0=10, Care6=3 → −1. Keduanya hipotetis. Bila Care6 missing, delta_care_7 missing.

## 6. Data management dan flow peserta

- Simpan raw read-only, metadata, kode, audit dan output terpisah; kontrol versi; direct identifiers disimpan terpisah dengan akses terbatas.
- Long: satu baris per ID+visit; data wide: satu baris per ID, kolom care0/care6/pa0/pa12.
- Audit duplikat kunci, tipe, rentang, waktu, nilai hilang dan join cardinality. Jangan hapus kunjungan berulang hanya karena ID sama.
- Jika outcome dan exposure mempunyai sumber berbeda, cek kesesuaian ID+visit, nilai sebelum/sesudah merge, record yang tidak cocok dan jumlah peserta.
- Kode invalid tidak diubah ke nol; flag, konfirmasi sumber bila mungkin dan dokumentasikan perubahan.
- Peserta meninggal atau kondisi outcome yang tidak mungkin diukur membutuhkan penentuan estimand, tidak otomatis diperlakukan sebagai missing biasa.
- Penggunaan data individu harus sesuai izin/etik. Jangan kirim data asli ke playground.

### Dummy flow (tanpa angka)

| Tahap | N | Alasan belum memenuhi / kehilangan |
|---|---|---|
| Eligible baseline | ____ | ____ |
| Baseline terukur | ____ | ____ |
| Bulan 6 terukur | ____ | ____ |
| Bulan 12 terukur | ____ | ____ |
| Kasus lengkap model primer | ____ | ____ |
| Analisis missing/sensitivitas | ____ | ____ |

### Latihan terpisah cross-sectional

CSV sintetis 20 baris, 19 ID unik; ID 3 duplikat identik. ID 16 missing care, ID 17 care negatif, ID 18 aktivitas missing, ID 19 kode breakfast invalid. Clean 19; kategori valid 17; model aktivitas + durasi + usia 16. Semua variabel utama lengkap 15. Ini bukan flow penelitian longitudinal.

## 7. SAP (draft latihan, perlu persetujuan)

### A. Simulasi cross-sectional

- Primary planned-in-exercise contrast: adjusted mean difference aktivitas grup ≥7 vs non (MET·jam/hari), pada usia sama dalam model ANCOVA. n=16; kategori 0/1/2 dimodelkan nominal, age kontinu.
- Kode SAS: PROC GLM, CLASS care_group, MODEL activity_mets_h_day=care_group age, LSMEANS care_group / PDIFF CL. Laporkan contrast high minus non tanpa koreksi multipel karena latihan 1 contrast utama, bukan memilih contrast yang signifikan; hasil lain deskriptif/eksploratif.
- Secondary: PROC REG aktivitas terhadap durasi jam/minggu + usia; baca beta, CI, residual, VIF, CookD; sensitivitas tanpa ID 15, bukan menghapus dari analisis utama.
- Asumsi dan keterbatasan: data kecil fiktif, tidak untuk inferensi populasi. Rencana "primary" disusun untuk latihan setelah data ilustratif tersedia, bukan preregistrasi penelitian riil.

### B. Kandidat longitudinal (belum dijalankan)

- Model conditional awal:
  PA12 = β0 + β1 × delta_care_7 + β2 × PA0 + β3 × Care0 + β4 × age0 + kovariat baseline yang ditentukan + residual.
- β1 adalah selisih mean PA12 per perubahan care 7 jam/minggu lebih tinggi, conditional pada variabel baseline dan asumsi linear. Bukan efek intervensi. Tidak menyatakan perubahan aktivitas dalam-individu sebagai estimand langsung; outcome PA12 dengan PA0 diperhitungkan.
- Tetapkan outcome primer dan estimand, inclusions, baseline covariates, ukuran sampel, bentuk hubungan, pengelompokan/cluster SE jika desain memerlukannya, model sensitivitas dan multiplicity sebelum hasil.
- Periksa missingness per waktu, loss to follow-up, peserta dengan outcome terdefinisi, data bantu dan asumsi. Rencanakan kasus lengkap sebagai pembanding bila sesuai, MI atau weighting jika asumsi/fit memadai, sensitivitas MNAR bila perlu. Jika tujuan bergeser ke kausal dan confounding time-varying terpengaruh exposure, perlu metode dan asumsi khusus.
- Versi SAP: ____; tanggal finalisasi: ____; keputusan supervisor: ____; alasan perubahan: ____.

Kode rangka **TIDAK DIEKSEKUSI** karena dataset wide longitudinal nyata belum tersedia. Jangan jalankan pada caregiver_simulasi.csv. Tambahkan kovariat baseline dan strategi missing yang disepakati terlebih dahulu:

```sas
/* Template only: wide_ready must exist, with validated one row per ID.
   Do not substitute cross-sectional simulation. */
data wide_model;
  set wide_ready;
  if nmiss(care0, care6)=0 then delta_care_7=(care6-care0)/7;
  else delta_care_7=.;
run;
proc reg data=wide_model;
  /* Add final prespecified baseline covariates; handling missing TBD. */
  model pa12=delta_care_7 pa0 care0 age0 / clb vif;
run;
quit;
```

## 8. Implementasi SAS dan acuan hasil simulasi

Jalankan thesis_capstone_workflow.sas; periksa log, raw→clean→analytic. Kode SAS nyata belum dijalankan, angka dihitung independen dari CSV.

| Hasil latihan | Nilai acuan |
|---|---|
| N raw / clean / model aktivitas | 20 / 19 / 16 |
| Kategori 0 / 1 / 2 / missing | 6 / 5 / 6 / 2 |
| N aktivitas per kategori | 6 / 5 / 5 |
| Mean kasar aktivitas | 35,333 / 34,800 / 37,600 |
| LS-mean usia-adjusted (mean usia 69,3125) | 35,4219 / 34,8885 / 37,4052 |
| Contrast high−non age-adjusted | +1,98333 MET·jam/hari; CI 95% 0,21969–3,74697; p≈0,03058 |
| Uji kategori Type III | F(2,12)≈4,97286; p≈0,02673 |
| Beta durasi kontinu age-adjusted | 0,12035 per jam/minggu; CI 0,014335–0,226364 |
| Diagnostik kontinu: ID 15 | CookD≈0,3373, leverage≈0,5311; beta tanpa ID 15≈0,15874 |

Jika perbandingan SAS ditampilkan sebagai non−high, tanda dan ujung CI terbalik. p global bukan contrast/tren. Tidak menyatakan hasil asli tesis atau generalisasi populasi.

## 9. Interpretasi, audit klaim dan dummy tables

Pada tesis S2 Tabel 2 total care, mean adjusted 35,4/34,9/37,1, p tren <0,01; selisih 1,7 dari angka dibulatkan, bukan CI contrast. Tabel 3 laki-laki parent caregiving breakfast: 23,3/37,0/39,2/39,9%, p tren 0,02, selisih 16,6 poin persentase. Metode Studi 2 1.168 peserta, total kategori orang tua Tabel 3 1.120; konfirmasi denominator, adjustment dan alasan perbedaan.

**Dummy model longitudinal (jangan isi dari simulasi):**

| Model/estimand | Analytic N | β (MET·jam/hari per +7 jam/minggu perubahan) | CI 95% | p |
|---|---|---|---|---|
| Primary conditional adjusted | ____ | ____ | ____ | ____ |
| Sensitivity 1 (ditetapkan) | ____ | ____ | ____ | ____ |
| Sensitivity 2 (ditetapkan) | ____ | ____ | ____ | ____ |

Draft interpretasi: “For each 7 h/week greater change in caregiving time over six months, the estimated mean total physical activity at 12 months differed by [β] MET-hours/day (95% CI [lower, upper]), conditional on baseline covariates.” Jangan isi sampai analisis nyata. Nilai-p tidak membuktikan sebab-akibat.

## 10. Draft outline proposal / tesis

1. Introduction dan gap yang telah diverifikasi.
2. Research objectives, PECO + waktu, estimand.
3. Literature review, conceptual framework.
4. Methods: desain, peserta, ethics/data management, instrumen, codebook, timeline.
5. Statistical analysis plan, quality checks, power/feasibility.
6. Results: nanti diisi dengan output nyata (flow, descriptive, model, sensitivitas).
7. Discussion: nanti jelaskan evidence, alternatif, strength/limitations, generalisasi.
8. References, lampiran kode dan log, tabel kosong, dokumentasi versi.

Checklist supervisor:
- [ ] Gap dan kontribusi baru telah didukung pencarian dan sintesis.
- [ ] Populasi, data dan instrumen benar-benar tersedia/layak.
- [ ] Outcome primer, estimand, waktu, covariates dan model konsisten.
- [ ] Ukuran sampel/retensi dan etik disetujui.
- [ ] SAP, data access/privasi dan analisis sensitivitas disepakati.
- [ ] Semua hasil dipisahkan antara tesis S2, simulasi, dan penelitian S3.
