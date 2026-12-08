# Integrasi Proyek dan Perubahan — CekLulus P12

## Tugas 1. Rekap dan klasifikasi uji silang

Laporan uji silang Kelompok 9 mencatat 32 skenario: 16 lulus, 11 gagal, dan 5 tidak diuji. Total temuan bug adalah 12, dengan prioritas 3 tinggi, 5 sedang, dan 4 rendah. Keputusan berikut mempertahankan seluruh temuan sebagai dasar evaluasi; item yang termasuk usulan/perbaikan proses tetap dimasukkan backlog.

| No. | ID | Fitur | Kategori | Dampak utama | Prioritas pada laporan | Keputusan |
|---:|---|---|---|---|---|---|
| 1 | BUG-01 | XSS tersimpan pada tampilan/chat | Bug keamanan | HTML dinamis dapat dieksekusi atau mengubah tampilan | Tinggi | Perbaiki |
| 2 | BUG-02 | Peluang lulus tepat waktu | Bug logika | Probabilitas tidak sesuai label dan status “Tepat Waktu” | Tinggi | Perbaiki |
| 3 | BUG-03 | Bulan/tahun kelulusan | Bug logika | Tanggal tidak bergantung pada tahun angkatan | Tinggi | Perbaiki |
| 4 | BUG-04 | Endpoint parsing KHS | Bug keamanan | Upload dapat dilakukan tanpa sesi; file sementara bocor saat gagal | Sedang | Perbaiki |
| 5 | BUG-05 | Parser KHS | Bug fungsi/data | Parser bisa menghasilkan nilai palsu dan salah membersihkan kode | Sedang | Perbaiki |
| 6 | BUG-06 | IPK mata kuliah ulang | Bug logika akademik | IPK memakai dua percobaan, sedangkan SKS hanya satu | Sedang | Perbaiki |
| 7 | BUG-07 | Pengerasan autentikasi | Bug keamanan/konfigurasi | Tidak ada rate limit, CORS luas, token terlalu lama | Sedang | Perbaiki |
| 8 | BUG-08 | Service worker | Bug pembaruan | Cache-first dapat menyajikan JavaScript lama | Sedang | Perbaiki |
| 9 | BUG-09 | Dependency browser | Risiko teknis/usulan | CDN dan dependency lama/tanpa SRI | Rendah | Perbaiki bertahap; SRI/self-host tetap backlog |
| 10 | BUG-10 | Label dan fungsi UI | Usability | Teks notifikasi, progres, predikat, share/print tidak akurat | Rendah | Perbaiki |
| 11 | BUG-11 | Kebersihan repositori | Usulan/perawatan teknis | ZIP lama, lockfile akar, fallback AI tak terpakai, dan parser ganda | Rendah | Hapus artefak/fallback dan pusatkan parser di modul bersama |
| 12 | BUG-12 | Cakupan tes otomatis | Usulan kualitas | Parser, retake GPA, proyeksi dan escape belum memiliki regresi memadai | Rendah | Perbaiki dengan menambah tes |

## Tugas 2. Perbaikan dan rencana retest

| ID temuan | Kondisi awal / reproduksi | Perbaikan pada branch | Skenario retest | Status bukti |
|---|---|---|---|---|
| BUG-01 | Nama/pesan AI dimasukkan ke innerHTML | Escape nilai dinamis, render input mahasiswa sebagai teks, sanitasi allowlist HTML balasan Lulu | Masukkan nama/pesan berisi tag img/script/event handler; periksa tampilan Ringkasan, Lulu, Mata Kuliah, Riwayat | Pemeriksaan kode selesai; retest browser dan screenshot masih diperlukan |
| BUG-02 | pOn mengukur hanya penyelesaian pada semester berikutnya | Simulasi menyusuri semester sampai batas 8 semester; pMax sampai batas masa studi yang diatur | Riwayat sintetis 3 semester/60 SKS; rencana 20 SKS, IPS 3,50; bandingkan label dan peluang | Tes regresi akademik lulus pada CI run #75 (48025558092); screenshot UI manual masih perlu dilampirkan |
| BUG-03 | endOf memakai tahun 2027 tetap | Bulan/tahun dihitung dari semester dan tahun angkatan; tanpa angkatan tidak menebak tanggal | Angkatan 2024; semester 7 dan 8; cocokkan dengan Semester 8 Genap 2027/2028 | Unit regression endOf dan tanggal berbasis angkatan lulus pada CI run #75 (48025558092); screenshot UI manual masih perlu dilampirkan |
| BUG-04 | Endpoint tanpa autentikasi dan file cleanup saat parse gagal tidak terjamin | authRequired, pembatasan role mahasiswa sebelum upload, MIME PDF, cleanup pada finally, dan pesan error generik | POST tanpa token (401); role admin (403); PDF valid; file bukan PDF (415); file sementara tidak tertinggal | Source fix tersedia; CI #75 belum menguji unggah PDF ke endpoint parsing, sehingga PDF/OCR dan cleanup temp file tetap perlu diuji end-to-end |
| BUG-05 | Huruf B dalam Web terbaca sebagai nilai; kode dan angka mutu tidak dibuang | Token nilai harus terpisah, baris invalid diabaikan, kode 8 digit dan angka mutu diproses | “Pemrograman Web 3 SKS”, “Pemrograman Web 3 F”, Pancasila dan Kalkulus I | Regresi parser bersama lulus pada CI #75; variasi ekstraksi PDF dan OCR nyata masih perlu diuji |
| BUG-06 | D lalu A menghasilkan IPK 2,50 | IPK dan SKS unik menggunakan nilai terbaik per course key; IPS tiap semester tetap berbasis percobaan semester | D Semester 1 lalu A Semester 2, masing-masing 3 SKS | Regresi retake D→A dengan nilai terbaik lulus pada CI #75; bukti tampilan dan pengesahan kebijakan prodi tetap perlu diverifikasi |
| BUG-07 | Login tanpa pembatasan, token panjang tanpa pencabutan, dan penyimpanan lokal | Rate limit 15 permintaan/15 menit per endpoint/IP dicatat di PostgreSQL dengan HMAC IP; token 8 jam memiliki jti di tabel auth_sessions; logout mencabut sesi; token browser di sessionStorage; CORS same-origin sebagai default dan header keamanan | Uji 16 permintaan dari IP uji, autentikasi aktif, pemulihan sesi /api/auth/me, logout lalu akses ulang (401), serta origin lintas domain | CI #75 lulus: sesi /api/auth/me dipulihkan tanpa membuat token baru, logout mencabut sesi dan token ditolak (401), 15 request diterima lalu request ke-16 dibatasi (429). Tes menggunakan pg-mem; validasi PostgreSQL multi-instance produksi masih diperlukan |
| BUG-08 | Cache-first manual v10 | Cache v11 dan network-first untuk aset same-origin | Saat online perbarui app.js; saat offline cek fallback | Perlu uji browser/PWA |
| BUG-09 | Tailwind Play CDN, XLSX 0.18.5, CDN tanpa SRI | Versi Tailwind/Tesseract/SheetJS dipatok; PDF.js dipertahankan pada UMD 3.11.174 untuk kompatibilitas kode | Jalankan alur XLSX, OCR, PDF dan audit supply-chain | Perbaikan parsial; SRI/self-host belum tuntas |
| BUG-10 | Bell statis, label share/print/progres/predikat membingungkan | Label notifikasi dan fungsi UI diperjelas; predikat disebut kandidat | Klik notifikasi, share, print; bandingkan label dengan aksi | Perlu screenshot dan retest browser |
| BUG-11 | ZIP lama dan lockfile akar tanpa package.json | Artefak usang akan dibersihkan dari repository | Periksa root tree dan clone fresh | ZIP/lockfile akar dihapus; fallbackLocalAssistant dihapus; parser frontend/backend menggunakan shared/khs-parser.js. CI #75 lulus untuk syntax, regression dan responsive smoke |
| BUG-12 | Tidak ada tes parser dan kebijakan IPK/proyeksi | Tambah academic-regression.cjs dan integrasi ke workflow | Jalankan regresi parser dan GPA, lalu seluruh CI | CI #75 lulus untuk regresi akademik, API/auth, 99 pemeriksaan Chromium, dan production-readiness workflow |

**Batas bukti:** perubahan kode dan tes otomatis tidak menggantikan uji browser, PDF nyata/OCR, layanan Groq, database PostgreSQL/Render, atau tangkapan layar. Kolom status tidak boleh diubah menjadi “Lulus” sebelum pengujian yang bersangkutan benar-benar dijalankan.

## Tugas 3. Matriks integrasi proyek dan perubahan

| Komponen | Kondisi/masalah proyek | Tindakan integrasi | Penanggung jawab (peran) | Indikator/bukti |
|---|---|---|---|---|
| Scope dan kebutuhan | Temuan uji silang menunjukkan fungsi prediksi, parser, keamanan dan UI perlu diperbaiki | Pertahankan proyek CekLulus; prioritaskan 12 temuan dan jangan menambah fitur di luar kebutuhan P12 | Koordinator proyek + frontend/backend | Branch perbaikan, klasifikasi temuan dan backlog |
| Jadwal dan milestone | Retest browser dan produksi belum dilakukan | Milestone 1: patch kode; milestone 2: tes regresi/CI; milestone 3: browser dan deployment; milestone 4: dokumentasi dan retest penguji | Koordinator + QA | Commit, status CI, test log, screenshot, PR |
| Sumber daya dan peran | Frontend, backend, QA dan dokumentasi saling bergantung | Frontend mengerjakan escape, UI, simulasi dan PWA; backend mengerjakan API, autentikasi dan perhitungan; QA menyiapkan data sintetis dan retest; dokumentasi mengelola panduan/risk register | Seluruh anggota Kelompok 8 sesuai pembagian yang disepakati | PIC per backlog dan review antaranggota |
| Kualitas dan pengujian | Parser, IPK retake dan proyeksi belum diuji otomatis; browser test tidak tersedia pada pengujian silang | Tambahkan regression tests, jalankan CI, uji browser desktop/mobile, upload PDF/OCR, endpoint, dan AI | QA + frontend/backend | Log tes, status Actions, kasus lulus/gagal dan screenshot |
| Risiko dan mitigasi | XSS, brute force, upload anonim, cache lama, CDN | Escape/sanitasi, rate limit, authRequired, cleanup finally, cache network-first, pin dependency; SRI/self-host sebagai backlog | Backend + frontend | Risk register, hasil security retest, audit dependency |
| Komunikasi stakeholder | Penguji tidak menguji alur browser dan pengembang perlu menerima status temuan | Bagikan PR, catatan perubahan, batas pengujian dan bukti retest kepada penguji/dosen; konfirmasi kebijakan IPK retake ke prodi | Koordinator + dokumentasi | Link PR, notulen/review, persetujuan kebijakan |
| Adopsi dan dukungan pengguna | Panduan mahasiswa belum tersedia dan label fitur berpotensi menyesatkan | Terbitkan panduan mahasiswa/admin, demo alur unggah KHS, jelaskan batas estimasi dan kanal pelaporan masalah | Dokumentasi + QA | docs/PANDUAN_PENGGUNA.md, hasil demo dan umpan balik |

## Tugas 4. Rencana adopsi pengguna berbasis ADKAR

| Tahap ADKAR | Aktivitas kelompok | Sasaran pengguna | Waktu/PIC | Indikator keberhasilan |
|---|---|---|---|---|
| Awareness | Sosialisasi manfaat dan batas CekLulus; jelaskan bahwa prediksi bukan keputusan resmi | Mahasiswa dan admin prodi | P12–P13 / koordinator dan dokumentasi | Pengguna memahami tujuan dan batas aplikasi |
| Desire | Demo manfaat unggah KHS, pemantauan SKS dan simulasi rencana | Mahasiswa | P13 / presenter dan QA | Pengguna bersedia mencoba pada data sintetis/berizin |
| Knowledge | Sediakan panduan langkah login, upload KHS, verifikasi parser, membaca IPK dan simulasi | Mahasiswa/admin | P12–P13 / dokumentasi | Pengguna dapat menjelaskan alur utama |
| Ability | Praktik langsung unggah KHS, koreksi hasil baca, membaca ringkasan dan menggunakan Lulu | Mahasiswa perwakilan | P13 / QA + frontend/backend | Pengguna menyelesaikan tugas utama tanpa bantuan intensif |
| Reinforcement | Kumpulkan masukan, rilis perbaikan terjadwal, perbarui panduan dan catatan versi | Pengguna aktif dan admin | Berkelanjutan / koordinator + QA | Masukan dicatat, bug diprioritaskan, panduan mengikuti versi aplikasi |

## Tugas 5. Integrasi Scoping Review

**Catatan kejujuran akademik:** lampiran tugas yang diterima hanya berisi form uji silang dan panduan Pertemuan 12; daftar artikel yang lolos seleksi Scoping Review kelompok tidak disertakan. Untuk membantu menyusun bagian ini, dilakukan penelusuran literatur mandiri dan dipilih lima artikel ilmiah yang relevan sebagai **sumber alternatif/usulan**, bukan diklaim sebagai lima artikel yang sudah lolos seleksi kelompok. Kelompok perlu mencocokkannya dengan matriks seleksi asli sebelum menyerahkan laporan final.

| No. | Penulis/tahun | Temuan utama | Relevansi terhadap aplikasi | Bagian aplikasi yang didukung |
|---:|---|---|---|---|
| 1 | Boujmiraz, Darhmaoui, & Drissi el Maliani (2026) | Review PRISMA atas 72 studi prediksi performa mahasiswa. Model tree-based dan neural network banyak digunakan; explainable AI mulai digunakan tetapi masih terbatas. | Prediksi akademik perlu tervalidasi dan dapat dijelaskan; angka peluang tidak boleh menjadi klaim tanpa konteks. | Modul Simulasi, perhitungan IPK, penjelasan peluang dan batas prediksi. |
| 2 | Chen, Zhou, Yao, & Tang (2025) | Review 67 artikel empiris (2016–2024) membahas prediksi performa, engagement, dan self-efficacy; model umum meliputi decision tree, random forest, SVM, dan neural network; metrik evaluasi meliputi accuracy, F1, recall, precision. | Pengembangan prediksi sebaiknya memakai metrik yang sesuai dan tidak hanya mengandalkan satu ukuran akurasi; faktor engagement/self-efficacy tidak tersedia dalam KHS sehingga tidak boleh diasumsikan. | Backlog validasi model; dashboard performa dan risiko; evaluasi calon model prediksi. |
| 3 | Yücepur, Misiejuk, & Jivet (2026) | Review 38 sistem learning analytics yang ditujukan langsung kepada mahasiswa; dashboard dominan, sedangkan rekomendasi, feedback berbasis aturan, prediksi nilai, dan early warning lebih jarang. Artikel menekankan indikator yang berlandaskan teori, transparan, dan berorientasi pada kebutuhan pengguna. | Indikator SKS/IPK/kemajuan harus diterangkan maknanya, rumus, asal data, dan tindakan yang dapat dilakukan mahasiswa. | Ringkasan, Mata Kuliah, Simulasi, label predikat kandidat, dan Panduan Pengguna. |
| 4 | Banihashem et al. (2022) | Review sistematis learning analytics untuk feedback pendidikan tinggi; kerangka analisis menyoroti data yang dipakai, metode analitik, tujuan, dan penerima manfaat. Visualisasi informasi umum digunakan untuk menyampaikan feedback. | Output CekLulus perlu mengubah data akademik menjadi feedback yang dapat ditindaklanjuti, bukan hanya menampilkan angka. | Kartu ringkasan, daftar mata kuliah berisiko, saran belajar, Lulu AI, dan notifikasi/pesan. |
| 5 | Sharma, Kapoor, & Singh (2025) | Review etika EDM/learning analytics (2020–2024) menemukan perlindungan privasi eksplisit dan evaluasi bias masih jarang; keterlibatan mahasiswa/pengajar dalam tata kelola data juga rendah. | Data KHS dan identitas harus dilindungi, tujuan penggunaan transparan, akses berbasis peran, dan pengelolaan data perlu diaudit. | Autentikasi, hak akses, sesi yang dapat dicabut, upload KHS, risk register, panduan privasi. |

### Sintesis dan implikasi desain

Kelima publikasi mendukung penggunaan learning analytics sebagai alat bantu pemantauan dan feedback, tetapi juga memperlihatkan bahwa prediksi saja tidak cukup. CekLulus karena itu perlu menjaga keterlacakan data KHS/kurikulum, transparansi rumus, peringatan atas ketidakpastian, dan kesempatan pengguna memeriksa kembali hasil parser. Literatur prediksi memberi dasar bagi evaluasi model; literatur dashboard/feedback menekankan indikator yang dapat dipahami dan ditindaklanjuti; literatur etika memperkuat kebutuhan privasi, pembatasan akses, dan tata kelola data. Kesimpulan ini merupakan sintesis konseptual atas artikel yang ditelusuri, bukan hasil ekstraksi dari Scoping Review kelompok.

### Daftar pustaka sementara (APA 7)

1. Boujmiraz, S., Darhmaoui, H., & Drissi el Maliani, A. (2026). Predicting student performance: A comprehensive review of machine learning, deep learning, and explainable AI approaches. *Computers and Education: Artificial Intelligence, 10*, Article 100548. https://doi.org/10.1016/j.caeai.2026.100548
2. Chen, J., Zhou, X., Yao, J., & Tang, S. K. (2025). Application of machine learning in higher education to predict students’ performance, learning engagement and self-efficacy: A systematic literature review. *Asian Education and Development Studies, 14*(2), 205–240. https://doi.org/10.1108/AEDS-08-2024-0166
3. Yücepur, V., Misiejuk, K., & Jivet, I. (2026). From rationale to integration: A systematic review of indicators in student-facing learning analytics systems in higher education. *Technology, Knowledge and Learning*. https://doi.org/10.1007/s10758-026-10047-y
4. Banihashem, S. K., Noroozi, O., van Ginkel, S., Macfadyen, L. P., & Biemans, H. J. A. (2022). A systematic review of the role of learning analytics in enhancing feedback practices in higher education. *Educational Research Review, 37*, Article 100489. https://doi.org/10.1016/j.edurev.2022.100489
5. Sharma, H., Kapoor, G., & Singh, A. (2025). The ethical gap in educational data mining and learning analytics: A systematic review of privacy, bias, and governance (2020–2024). *Bulletin of Computer and Data Science, 6*(3), 20–33. https://doi.org/10.71448/bcds2563-2



## Tugas 6. Pembaruan dokumen proyek

- Panduan mahasiswa/admin: `docs/PANDUAN_PENGGUNA.md`.
- Risk register teknis, keamanan/privasi dan penerimaan pengguna: `docs/RISK_REGISTER.md`.
- Backlog prioritas, PIC berbasis peran dan target P13: `docs/BACKLOG_P12.md`.
- Catatan implementasi dan rencana integrasi: dokumen ini serta `docs/CATATAN_PERUBAHAN_P12.md`.
- Form uji silang asli tetap dilampirkan bersama laporan akhir; jangan mengubah status temuan penguji sebelum retest.
