/* ANALYSIS LAB -- 9 latihan berurutan.
   DATA SINTETIS, bukan data individu tesis atau gabungan studi.
   Jalankan di SAS 9.4 / SAS Studio dengan SAS/STAT.
   Langkah 1 dan 2 menyiapkan dataset untuk langkah selanjutnya. */

/* 1. EKSPLORASI DATASET */
data care_raw;
  input id age care_hours_week activity_mets_h_day skip_breakfast;
  datalines;
1 62 0 33 0
2 65 0 35 0
3 68 0 34 1
4 71 0 36 0
5 74 0 37 1
6 63 2 35 0
7 66 3 32 1
8 69 4 36 0
9 72 5 34 1
10 75 6 37 0
11 64 7 35 1
12 67 10 38 1
13 70 14 36 0
14 73 21 40 1
15 76 28 39 0
16 67 . 35 0
17 69 -2 36 1
18 72 10 . 0
19 74 0 37 2
3 68 0 34 1
;
run;
proc contents data=care_raw varnum;
run;
proc print data=care_raw;
run;
proc freq data=care_raw;
  tables id care_hours_week skip_breakfast / missing;
run;
proc means data=care_raw n nmiss min max;
  var age care_hours_week activity_mets_h_day;
run;

/* 2. PEMBERSIHAN DATA
   Pada data sintetis ini ID 3 terverifikasi duplikat identik.
   Jangan gunakan NODUPKEY membuang duplikat sembarang pada studi nyata. */
proc sort data=care_raw out=care_sorted;
  by id;
run;
proc sort data=care_sorted out=care_unique nodupkey dupout=care_duplicates;
  by id;
run;
proc print data=care_duplicates;
run;

data care_clean;
  set care_unique;
  flag_bad_care = 0;
  flag_bad_skip = 0;
  if care_hours_week ne . and care_hours_week < 0 then flag_bad_care = 1;
  if flag_bad_care = 1 then care_hours_week = .;
  if skip_breakfast ne . and skip_breakfast ne 0 and skip_breakfast ne 1 then flag_bad_skip = 1;
  if flag_bad_skip = 1 then skip_breakfast = .;
  care_group = .;
  if care_hours_week = . then care_group = .;
  else if care_hours_week < 0 then care_group = .;
  else if care_hours_week = 0 then care_group = 0;
  else if care_hours_week < 7 then care_group = 1;
  else care_group = 2;
run;
proc freq data=care_clean;
  tables flag_bad_care flag_bad_skip care_group / missing;
run;

/* 3. ANALISIS DATA HILANG: denominator per model. */
data care_missing;
  set care_clean;
  complete_activity=(nmiss(age,care_hours_week,activity_mets_h_day)=0);
  complete_breakfast=(nmiss(care_group,skip_breakfast)=0);
  complete_all=(nmiss(age,care_hours_week,activity_mets_h_day,skip_breakfast)=0);
run;
proc means data=care_clean n nmiss;
  var age care_hours_week activity_mets_h_day skip_breakfast care_group;
run;
proc freq data=care_missing;
  tables complete_activity complete_breakfast complete_all / missing;
run;

/* 4. ANALISIS DESKRIPTIF */
proc means data=care_clean n nmiss mean std median q1 q3 maxdec=2;
  var age care_hours_week activity_mets_h_day;
run;
proc means data=care_clean n nmiss mean std median q1 q3 maxdec=2;
  class care_group;
  var activity_mets_h_day;
run;
proc freq data=care_clean;
  tables care_group / missing;
  tables care_group*skip_breakfast;
run;

/* 5. ANALISIS BIVARIAT
   Korelasi per pasangan, ANOVA kasar, tabel silang.
   CHISQ hanya ilustrasi: seluruh expected count <5; jangan mengandalkan p aproksimasi. */
proc corr data=care_clean pearson;
  var care_hours_week;
  with activity_mets_h_day;
run;
proc glm data=care_clean;
  class care_group;
  model activity_mets_h_day=care_group;
  means care_group;
run;
quit;
proc freq data=care_clean;
  tables care_group*skip_breakfast / chisq expected;
run;

/* 6. ANALISIS MULTIVARIABEL: ANCOVA, regresi kontinu. */
data care_analytic;
  set care_clean;
  if nmiss(age,care_hours_week,activity_mets_h_day)=0;
run;
proc glm data=care_analytic;
  class care_group;
  model activity_mets_h_day=care_group age;
  lsmeans care_group / cl;
run;
quit;
proc reg data=care_analytic;
  model activity_mets_h_day=care_hours_week / clb;
run;
quit;
proc reg data=care_analytic;
  model activity_mets_h_day=care_hours_week age / clb;
run;
quit;

/* 7. DIAGNOSTIK REGRESI */
proc reg data=care_analytic;
  id id;
  model activity_mets_h_day=care_hours_week age / clb vif;
  output out=care_diag p=predicted r=residual h=leverage cookd=cookd;
run;
quit;
proc sort data=care_diag out=care_diag_ranked;
  by descending cookd;
run;
proc print data=care_diag_ranked;
  var id predicted residual leverage cookd;
run;
proc sgplot data=care_diag;
  scatter x=predicted y=residual;
  refline 0 / axis=y;
  xaxis label='Prediksi aktivitas (MET.jam/hari)';
  yaxis label='Residual (MET.jam/hari)';
run;
proc univariate data=care_diag;
  var residual;
  qqplot residual / normal(mu=est sigma=est);
run;
/* Sensitivitas saja: jangan menghapus ID 15 dari dataset utama. */
proc reg data=care_analytic;
  where id ne 15;
  model activity_mets_h_day=care_hours_week age / clb;
run;
quit;

/* 8. INTERPRETASI STATISTIK
   Lihat juga koefisien linear model tersesuaikan usia pada langkah 6.
   Logistic kasar ini adalah pengayaan, bukan metode tesis. */
proc logistic data=care_clean;
  class care_group(ref='0') / param=ref;
  model skip_breakfast(event='1')=care_group;
run;

/* 9. TABEL DAN VISUALISASI */
proc format;
  value carefmt 0='0 jam/minggu' 1='>0 dan <7 jam/minggu' 2='>=7 jam/minggu';
run;
proc summary data=care_clean nway;
  class care_group;
  var activity_mets_h_day;
  output out=care_activity_summary
    n=n_activity nmiss=nmiss_activity
    mean=mean_activity std=sd_activity;
run;
proc print data=care_activity_summary noobs;
  var care_group _freq_ n_activity nmiss_activity mean_activity sd_activity;
  format care_group carefmt. mean_activity sd_activity 8.2;
run;
title 'Aktivitas fisik menurut kategori caregiving (simulasi)';
footnote 'N valid: 6 / 5 / 5; dua kategori missing dan satu aktivitas missing dikeluarkan.';
proc sgplot data=care_clean;
  where not missing(care_group) and not missing(activity_mets_h_day);
  format care_group carefmt.;
  vbox activity_mets_h_day / category=care_group;
  xaxis label='Durasi caregiving';
  yaxis label='Aktivitas fisik (MET.jam/hari)';
run;
title 'Durasi caregiving dan aktivitas fisik (simulasi)';
footnote 'N=16 kasus lengkap; titik bukan bukti kausal.';
proc sgplot data=care_analytic;
  scatter x=care_hours_week y=activity_mets_h_day;
  xaxis label='Durasi caregiving (jam/minggu)';
  yaxis label='Aktivitas fisik (MET.jam/hari)';
run;
title;
footnote;
