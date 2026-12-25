/* Opsional: jalankan pada SAS 9.4/SAS Studio yang memiliki akses file.
   Unggah caregiver_simulasi.csv, lalu ubah path di bawah ke path server SAS.
   WORK.CARE_RAW berasal dari CSV berisi data sintetis; jangan jalankan
   bersama blok DATALINES workflow jika ingin mempertahankan hasil impor. */
proc import datafile="/path/ke/caregiver_simulasi.csv"
  out=work.care_raw
  dbms=csv
  replace;
  getnames=yes;
  guessingrows=max;
run;

proc contents data=work.care_raw varnum;
run;

proc print data=work.care_raw;
run;

proc means data=work.care_raw n nmiss;
  var age care_hours_week activity_mets_h_day skip_breakfast;
run;
