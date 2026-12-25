/* THESIS CAPSTONE -- latihan cross-sectional.
   Seluruh data fiktif, bukan partisipan tesis atau data longitudinal.
   Program dapat dijalankan dari awal di SAS 9.4/SAS Studio dengan SAS/STAT.
   Primary contrast pedagogis: kategori >=7 vs 0, age-adjusted.
   Bukan SAP preregistered; angka hanya pembanding latihan. */

/* 1. Raw data dan audit. */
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
proc freq data=care_raw;
  tables id care_hours_week skip_breakfast / missing;
run;
proc print data=care_raw;
run;
/* ID 3 data sintetis ini sudah dipastikan identik; jangan mengasumsikan
   dua ID sama berarti duplikat pada data longitudinal. */
proc sort data=care_raw out=care_sorted;
  by id;
run;
proc sort data=care_sorted out=care_unique nodupkey dupout=care_duplicates;
  by id;
run;
proc print data=care_duplicates;
run;

/* 2. Cleaning dan analytic sample. Raw tidak ditimpa. */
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
  tables care_group flag_bad_care flag_bad_skip / missing;
run;
data care_audit;
  set care_clean;
  complete_activity=(nmiss(care_group,activity_mets_h_day,age)=0);
run;
proc freq data=care_audit;
  tables complete_activity / missing;
run;

data care_analytic;
  set care_audit;
  if complete_activity=1;
run;

/* 3. Deskripsi dan denominator. */
proc means data=care_clean n nmiss mean std median q1 q3 maxdec=2;
  var age care_hours_week activity_mets_h_day skip_breakfast;
run;
proc means data=care_clean n nmiss mean std maxdec=2;
  class care_group;
  var activity_mets_h_day;
run;

/* 4. Primary pedagogical ANCOVA. LS-means and pairwise differences.
   Read planned contrast high vs non (2 minus 0). If displayed as
   0 minus 2, reverse sign/CI endpoints. PDIFF is unadjusted here;
   other comparisons not primary. No inference about real population. */
proc glm data=care_analytic order=internal;
  class care_group;
  model activity_mets_h_day=care_group age;
  lsmeans care_group / pdiff cl;
run;
quit;

/* 5. Secondary linear model: care time continuous, adjusted age. */
proc reg data=care_analytic;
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
run;
proc univariate data=care_diag;
  var residual;
  qqplot residual / normal(mu=est sigma=est);
run;
/* Sensitivitas untuk model kontinu, bukan penghapusan observasi utama. */
proc reg data=care_analytic;
  where id ne 15;
  model activity_mets_h_day=care_hours_week age / clb;
run;
quit;

/* 6. Tabel kasar siap audit. Bukan adjusted LS-means. */
proc summary data=care_clean nway;
  class care_group;
  var activity_mets_h_day;
  output out=care_activity_summary
    n=n_activity nmiss=nmiss_activity
    mean=mean_activity std=sd_activity;
run;
proc print data=care_activity_summary noobs;
  var care_group _freq_ n_activity nmiss_activity mean_activity sd_activity;
  format mean_activity sd_activity 8.2;
run;
