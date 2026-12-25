/* SIMULASI PEMBELAJARAN - bukan data individu tesis.
   Target satu baris per orang pada satu waktu; raw memiliki duplikasi sengaja. Satuan care_hours_week = jam/minggu;
   activity_mets_h_day = MET.jam/hari; skip_breakfast = 0 tidak, 1 ya. */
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

/* Periksa raw; ID 3 adalah duplikat identik pada data latihan ini. */
proc sort data=care_raw out=care_sorted;
  by id;
run;

proc sort data=care_sorted out=care_unique nodupkey dupout=care_duplicates;
  by id;
run;

proc print data=care_duplicates;
run;

/* Simpan raw. Koreksi hanya kode yang diketahui tidak valid pada latihan. */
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

proc means data=care_clean n nmiss;
  var care_hours_week activity_mets_h_day skip_breakfast care_group;
run;

proc freq data=care_clean;
  tables flag_bad_care flag_bad_skip care_group / missing;
run;

proc freq data=care_clean;
  tables care_group / missing;
  tables care_group*skip_breakfast / chisq expected;
run;

/* ANOVA kasar untuk outcome kontinu. */
proc glm data=care_clean;
  class care_group;
  model activity_mets_h_day = care_group;
  means care_group;
run;
quit;

/* ANCOVA contoh: mempertimbangkan usia. */
proc glm data=care_clean;
  class care_group;
  model activity_mets_h_day = care_group age;
  lsmeans care_group / pdiff cl;
run;
quit;

/* Model tren ordinal ilustratif: 0, 1, 2 sebagai skor urutan kategori.
   Ini bukan pengodean median kategori yang dipakai tesis. */
proc glm data=care_clean;
  model activity_mets_h_day = care_group age;
run;
quit;


/* Ringkasan deskriptif - contoh pembelajaran, bukan replikasi tesis. */
proc means data=care_clean n nmiss mean std median maxdec=2;
  var age care_hours_week activity_mets_h_day;
run;
proc means data=care_clean n nmiss mean std median maxdec=2;
  class care_group;
  var activity_mets_h_day;
run;


/* Dataset agregat - contoh pembelajaran, bukan replikasi tesis. */
proc summary data=care_clean nway;
  class care_group;
  var activity_mets_h_day;
  output out=care_activity_summary
    n=n_activity nmiss=nmiss_activity
    mean=mean_activity std=sd_activity;
run;
proc print data=care_activity_summary;
run;


/* Uji-t dua kategori - contoh pembelajaran, bukan replikasi tesis. */
data care_two;
  set care_clean;
  if care_group=0 or care_group=2;
run;
proc ttest data=care_two;
  class care_group;
  var activity_mets_h_day;
run;


/* Regresi linear kontinu - contoh pembelajaran, bukan replikasi tesis. */
proc reg data=care_clean;
  model activity_mets_h_day = care_hours_week / clb;
  output out=care_reg_diag p=predicted r=residual;
run;
quit;
proc reg data=care_clean;
  model activity_mets_h_day = care_hours_week age / clb;
run;
quit;


/* Regresi logistik kasar - contoh pembelajaran, bukan replikasi tesis. */
proc logistic data=care_clean;
  class care_group(ref='0') / param=ref;
  model skip_breakfast(event='1') = care_group;
run;


/* Transformasi variabel - contoh pembelajaran, bukan replikasi tesis. */
data care_transform;
  set care_clean;
  care_hours_day_avg=care_hours_week/7;
  care_high_vs_non=.;
  if care_group=0 then care_high_vs_non=0;
  else if care_group=2 then care_high_vs_non=1;
run;
proc print data=care_transform;
  var id care_hours_week care_hours_day_avg care_group care_high_vs_non;
run;
proc freq data=care_transform;
  tables care_group care_high_vs_non / missing;
run;
