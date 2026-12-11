import introduction from './pengenalan-sas'
import studio from './lingkungan-sas-studio'
import structure from './struktur-dataset-sas'
import dataStep from './data-step'
import importData from './mengimpor-data-proc-import'
import contents from './memeriksa-struktur-proc-contents'
import printData from './menampilkan-data-proc-print'
import sortData from './mengurutkan-data-proc-sort'
import freq from './frekuensi-proc-freq'
import means from './ringkasan-statistik-proc-means'
import summary from './ringkasan-data-proc-summary'
import ttest from './uji-t-proc-ttest'
import glm from './anova-proc-glm'
import reg from './regresi-linear-proc-reg'
import logistic from './regresi-logistik-proc-logistic'
import cleaning from './pembersihan-data'
import missing from './data-hilang'
import transform from './transformasi-variabel'

export const sasLessons = [
  introduction,
  studio,
  structure,
  dataStep,
  importData,
  contents,
  printData,
  sortData,
  freq,
  means,
  summary,
  ttest,
  glm,
  reg,
  logistic,
  cleaning,
  missing,
  transform,
]
