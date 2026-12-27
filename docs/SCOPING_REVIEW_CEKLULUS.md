# Scoping Review Terarah — CekLulus

## Pemetaan literatur tentang prediksi keberhasilan akademik mahasiswa berbasis learning analytics dan machine learning serta implikasinya bagi CekLulus

**Tanggal penelusuran:** 8 Desember 2026  
**Desain:** Scoping review terarah pada tingkat review (*review-of-reviews*)  
**Sumber disertakan:** tujuh artikel review/sintesis ilmiah terbit 2020–2026.

## Abstrak

Kajian ini memetakan bukti tingkat review mengenai penggunaan learning analytics (LA), educational data mining (EDM), dan machine learning (ML) untuk memantau performa, mengenali risiko akademik, memprediksi penyelesaian studi, menyajikan indikator kepada mahasiswa, memberikan feedback, serta melindungi data pendidikan. Kerangka Population–Concept–Context (PCC) digunakan dan pelaporan mengadaptasi prinsip PRISMA-ScR. Tujuh artikel review/sintesis dipilih dari penelusuran terarah pada laman penerbit dan indeks ilmiah. Literatur menunjukkan bahwa riwayat nilai, data akademik LMS, dan karakteristik mahasiswa sering digunakan sebagai prediktor; pendekatan klasifikasi serta algoritma tree-based dan ensemble banyak dibahas. Sistem student-facing didominasi dashboard, sedangkan rekomendasi dan early warning lebih jarang. Literatur feedback menekankan kesesuaian data, metode, tujuan dan penerima feedback. Literatur privasi menunjukkan isu perlindungan data berlangsung sepanjang siklus LA, sementara bukti terapan atas efektivitas solusi masih terbatas. Bagi CekLulus, implikasinya adalah memperkuat kualitas data KHS, transparansi rumus dan asumsi prediksi, feedback yang dapat ditindaklanjuti, serta tata kelola data mahasiswa.

**Kata kunci:** learning analytics; machine learning; prediksi performa akademik; kelulusan tepat waktu; pendidikan tinggi; privasi data.

## 1. Pendahuluan dan pertanyaan review

Perguruan tinggi menghasilkan data dari KHS, registrasi mata kuliah, nilai, aktivitas learning management system (LMS), dan layanan akademik. Data tersebut dapat digunakan untuk memantau kemajuan studi, mengenali risiko, dan mendukung perencanaan akademik. Namun, kemampuan memprediksi tidak sama dengan bukti bahwa intervensi yang diberikan pasti meningkatkan hasil akademik.

Pertanyaan review:
1. Data, variabel, dan pendekatan analitik apa yang digunakan untuk memprediksi performa atau penyelesaian studi mahasiswa pendidikan tinggi?
2. Bagaimana indikator learning analytics disajikan dan diintegrasikan ke sistem yang digunakan langsung oleh mahasiswa?
3. Bagaimana learning analytics dimanfaatkan untuk memberikan feedback kepada mahasiswa dan pendidik?
4. Isu privasi, perlindungan data, transparansi dan tata kelola apa yang perlu diperhatikan?

## 2. Metode

### 2.1 Desain dan kerangka PCC

Kajian menggunakan scoping review terarah pada tingkat review (*review-of-reviews*), yaitu memetakan temuan dari artikel systematic review/literature review yang relevan. Pelaporan mengadaptasi PRISMA-ScR (Tricco et al., 2018). Kajian tidak melakukan meta-analisis atau menyimpulkan efek kausal.

| Komponen PCC | Definisi operasional |
|---|---|
| Population | Mahasiswa pendidikan tinggi/perguruan tinggi. |
| Concept | LA, EDM, ML untuk performa akademik, risiko, retensi, kelulusan, dashboard, feedback, privasi dan tata kelola. |
| Context | Perguruan tinggi dan sistem informasi/lingkungan pembelajaran digital. |

### 2.2 Strategi pencarian

Penelusuran dilakukan 8 Desember 2026 melalui indeks pencarian ilmiah dan laman penerbit yang dapat diverifikasi, termasuk SpringerLink, Wiley Online Library, Elsevier/ScienceDirect, metadata IEEE Xplore, MDPI, dan laman PRISMA.

String utama: `("higher education" OR university OR college) AND ("learning analytics" OR "educational data mining" OR "machine learning") AND ("student performance" OR "academic success" OR "graduation prediction" OR "study success" OR retention)`.

Pencarian tambahan menggabungkan istilah `student-facing`, `dashboard`, `feedback`, `early warning`, `privacy`, `data protection`, `ethics`, `bias`, dan `governance`.

### 2.3 Kriteria seleksi

**Inklusi:** artikel jurnal peer-reviewed berupa systematic review, literature review atau sintesis ilmiah; terbit 2020–2026; konteks pendidikan tinggi; membahas sekurang-kurangnya satu tema prediksi akademik, kelulusan, student-facing analytics, feedback atau privasi; metadata dan temuan utama dapat diverifikasi.

**Eksklusi:** editorial/opini, sumber tanpa metode yang dapat ditelusuri, kajian yang hanya berfokus pada pendidikan dasar/menengah, atau sumber di luar konteks analitik akademik.

**Proses seleksi dan batas pelaporan:** tujuh artikel review/sintesis dipilih secara purposif. Jumlah total rekaman awal dan duplikasi pada penelusuran mandiri ini tidak tercatat sebagai log database yang dapat diaudit; karena itu angka PRISMA untuk penelusuran ini tidak dibuat. Angka seperti 46, 47, 67, 162 dan 25 di bawah adalah jumlah studi dalam artikel review masing-masing, bukan jumlah rekaman review ini. Tidak dilakukan screening dua reviewer independen atau appraisal risiko bias formal.

## 3. Hasil pemetaan literatur

| No. | Penulis/tahun | Fokus dan cakupan | Temuan utama | Implikasi CekLulus |
|---:|---|---|---|---|
| 1 | Ifenthaler & Yau (2020) | LA dan keberhasilan studi; 6.220 rekaman awal dan 46 publikasi kunci dalam review mereka. | LA berpotensi mendukung kelanjutan studi dan membantu mengenali mahasiswa berisiko; bukti efektivitas berskala besar masih terbatas. | Dashboard kemajuan dan indikator risiko; jangan klaim prediksi otomatis meningkatkan kelulusan. |
| 2 | Alalawi, Athauda, & Chiong (2023) | 162 artikel tentang ML untuk prediksi performa (2010–Oktober 2022). | Nilai historis, data akademik LMS dan demografi sering digunakan; klasifikasi dominan; sedikit studi mengevaluasi tindakan remedial. | Kualitas input KHS, transparansi dasar risiko, dan evaluasi tindak lanjut. |
| 3 | Banihashem et al. (2022) | 46 studi LA untuk feedback pendidikan tinggi. | Kerangka what/how/why/who menghubungkan data, metode, tujuan dan penerima feedback; visualisasi sering digunakan. | Kartu ringkasan, mata kuliah berisiko, saran yang dapat dilakukan, dan jawaban Lulu AI yang sesuai data. |
| 4 | Liu & Khalil (2023) | 47 artikel tentang privasi dan perlindungan data dalam LA. | Delapan isu privasi/data protection saling terkait; bukti terapan untuk menilai efektivitas solusi masih kurang. | Autentikasi, role, sesi dapat dicabut, keamanan upload, minimisasi, retensi dan penghapusan data. |
| 5 | Chen et al. (2025) | 67 artikel empiris (2016–2024) tentang performa, engagement dan self-efficacy. | Decision tree, random forest, SVM, neural network dan ensemble dibahas; metrik meliputi accuracy, precision, recall dan F1. | Rencana evaluasi jika ML dibangun; jangan asumsikan engagement/self-efficacy dari KHS yang tidak memuat datanya. |
| 6 | Yáñez et al. (2026) | Review prediksi kelulusan tepat waktu; 278 rekaman dan 25 studi memenuhi kriteria. | Klasifikasi terawasi serta model tree/ensemble banyak digunakan; 24 dari 25 studi menggunakan dataset satu institusi. | Estimasi kelulusan harus mempertimbangkan kurikulum/aturan lokal, serta menyatakan asumsi dan batas prediksi. |
| 7 | Yücepur, Misiejuk, & Jivet (2026) | Review 38 sistem student-facing LA pendidikan tinggi. | Dashboard dominan; rekomendasi, nudges, feedback berbasis aturan, prediksi nilai dan early warning lebih jarang. | Definisi IPK/SKS/progres, sumber data, pembaruan, label kandidat dan tindakan untuk mahasiswa. |

### 3.1 Prediksi performa akademik

Alalawi et al. (2023) melaporkan bahwa 122 artikel menggunakan rekam nilai/performa historis, 98 menggunakan fitur akademik terkait LMS, dan 97 memasukkan karakteristik demografis. Algoritma yang sering muncul mencakup decision tree, random forest, naïve Bayes, artificial neural network dan support vector machine. Pendekatan klasifikasi digunakan untuk mengelompokkan performa atau risiko, sedangkan regresi digunakan untuk target kontinu.

Chen et al. (2025) memperluas pembahasan ke engagement dan self-efficacy. Metrik yang lazim adalah accuracy, precision, recall dan F1. Akurasi saja tidak cukup, terutama jika proporsi mahasiswa berisiko jauh lebih kecil.

### 3.2 Prediksi kelulusan dan generalisasi

Yáñez et al. (2026) memetakan 25 studi yang secara eksplisit memprediksi timely graduation, time-to-degree atau degree completion. Sebagian besar menggunakan supervised classification dan variabel performa akademik. Karena 24 dari 25 studi menggunakan data satu institusi, hasil tidak otomatis dapat ditransfer ke universitas, program studi atau angkatan lain.

CekLulus menggunakan kurikulum STI UHAMKA, KHS dan tahun angkatan. Estimasi harus memperhitungkan aturan lokal; simulasi berbasis beban SKS atau tren IPK perlu diberi label sebagai estimasi, dengan asumsi dan batas yang terlihat. Fungsi simulasi CekLulus saat ini tidak boleh disebut sebagai model ML jika implementasinya berupa rumus atau simulasi berbasis aturan.

### 3.3 Dashboard, feedback dan privasi

Yücepur et al. (2026) mencatat dashboard pada 31 dari 38 sistem (81,6%); nudges pada 9 sistem (23,7%), rekomendasi pada 7 (18,4%), feedback berbasis aturan pada 5 (13,2%), prediksi nilai pada 5 (13,2%), dan early warning pada 3 (7,9%). Beberapa pendekatan dapat hadir bersamaan.

Banihashem et al. (2022) menunjukkan hubungan penting antara data, metode analitik, tujuan, dan penerima feedback. Bagi CekLulus, kartu risiko perlu menjelaskan dasar penandaan dan memberi langkah tindak lanjut yang aman, misalnya memeriksa data KHS atau berkonsultasi dengan dosen wali/prodi.

Liu dan Khalil (2023) mengidentifikasi delapan isu privasi/data protection yang saling terkait dalam siklus LA. Keamanan perlu mencakup pengumpulan, pemrosesan, penyimpanan, penyajian dan penghapusan data, bukan hanya halaman login.

## 4. Implikasi terhadap CekLulus

| Area | Tindakan yang direkomendasikan | Keterkaitan uji silang |
|---|---|---|
| Kualitas KHS | Uji parser lintas format; tandai baris ambigu; minta konfirmasi sebelum data disimpan. | BUG-05 |
| IPK dan mata kuliah ulang | Dokumentasikan aturan nilai ulang; bedakan IPS semester dan IPK kumulatif; validasi dengan prodi. | BUG-06 |
| Prediksi tepat waktu | Tampilkan asumsi SKS, angkatan, batas 8 semester dan perbedaan simulasi dari keputusan resmi. | BUG-02, BUG-03 |
| Dashboard/feedback | Berikan definisi indikator dan langkah tindak lanjut, bukan hanya angka/label risiko. | BUG-10 |
| Privasi/keamanan | Jaga autentikasi, role, sesi dapat dicabut, keamanan upload, minimisasi dan retensi data. | BUG-01, BUG-04, BUG-07 |
| Evaluasi | Pertahankan tes regresi parser/IPK/proyeksi/API/UI; tambah uji manual berizin; evaluasi metrik jika ML diterapkan. | BUG-12 |

## 5. Keterbatasan

Kajian memetakan tujuh artikel review/sintesis, bukan menelaah seluruh artikel primer yang dikutip di dalamnya. Tidak tersedia ekspor hasil Scopus, Web of Science, ERIC atau ACM untuk deduplikasi dan screening ulang. Jumlah rekaman awal review mandiri tidak dihitung; screening tidak dilakukan oleh dua reviewer independen; penilaian risiko bias dan meta-analisis tidak dilakukan. Artikel yang dipetakan adalah sumber alternatif terverifikasi dan belum dapat diklaim sebagai lima artikel yang sebelumnya lolos screening kelompok. Daftar sumber perlu dicocokkan dengan lembar seleksi asli jika tersedia.

## 6. Kesimpulan

Literatur menunjukkan bahwa LA dan ML berpotensi mendukung pemantauan performa, identifikasi risiko dan prediksi kelulusan. Manfaatnya bergantung pada kualitas data, kesesuaian target dan model, transparansi indikator, feedback yang dapat ditindaklanjuti, serta perlindungan privasi. Prioritas praktis bagi CekLulus adalah memastikan parser KHS andal, perhitungan akademik sesuai aturan prodi, simulasi kelulusan menjelaskan asumsi, dashboard mudah dipahami, dan data mahasiswa dilindungi. Review ini memberi landasan konseptual, bukan bukti bahwa aplikasi telah meningkatkan kelulusan.

## Daftar pustaka

1. Alalawi, K., Athauda, R., & Chiong, R. (2023). Contextualizing the current state of research on the use of machine learning for student performance prediction: A systematic literature review. *Engineering Reports, 5*(12), e12699. https://doi.org/10.1002/eng2.12699
2. Banihashem, S. K., Noroozi, O., van Ginkel, S., Macfadyen, L. P., & Biemans, H. J. A. (2022). A systematic review of the role of learning analytics in enhancing feedback practices in higher education. *Educational Research Review, 37*, Article 100489. https://doi.org/10.1016/j.edurev.2022.100489
3. Chen, J., Zhou, X., Yao, J., & Tang, S. K. (2025). Application of machine learning in higher education to predict students’ performance, learning engagement and self-efficacy: A systematic literature review. *Asian Education and Development Studies, 14*(2), 205–240. https://doi.org/10.1108/AEDS-08-2024-0166
4. Ifenthaler, D., & Yau, J. Y.-K. (2020). Utilising learning analytics to support study success in higher education: A systematic review. *Educational Technology Research and Development, 68*, 1961–1990. https://doi.org/10.1007/s11423-020-09788-z
5. Liu, Q., & Khalil, M. (2023). Understanding privacy and data protection issues in learning analytics using a systematic review. *British Journal of Educational Technology, 54*(6), 1715–1747. https://doi.org/10.1111/bjet.13388
6. Tricco, A. C., et al. (2018). PRISMA extension for scoping reviews (PRISMA-ScR): Checklist and explanation. *Annals of Internal Medicine, 169*(7), 467–473. https://doi.org/10.7326/M18-0850
7. Yáñez, A., Crawford, B., Monfroy, E., Paz, Á., Barrera-García, J., Cisternas-Caneo, F., Peña Fritz, Á., & Soto, R. (2026). Machine learning for graduation prediction in higher education: A systematic review with a bio-inspired optimization perspective. *Biomimetics, 11*(7), 512. https://doi.org/10.3390/biomimetics11070512
8. Yücepur, V., Misiejuk, K., & Jivet, I. (2026). From rationale to integration: A systematic review of indicators in student-facing learning analytics systems in higher education. *Technology, Knowledge and Learning*. https://doi.org/10.1007/s10758-026-10047-y
