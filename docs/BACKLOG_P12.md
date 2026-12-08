# Backlog Perbaikan CekLulus — Pertemuan 12

| Prioritas | Pekerjaan | PIC yang disarankan | Target | Kriteria selesai |
|---|---|---|---|---|
| P0 | Retest XSS tersimpan pada nama, pesan mahasiswa, jawaban Lulu, pencarian, daftar mata kuliah, dan riwayat | Frontend + QA | Sebelum demo P13 | Payload tampil sebagai teks/tidak menjalankan event; bukti browser tersimpan |
| P0 | Retest peluang lulus dan tanggal berbasis angkatan | Frontend + QA | Sebelum demo P13 | Data sintetis 3 semester/60 SKS menghasilkan peluang konsisten; angkatan 2024: Semester 7 Januari 2028 dan Semester 8 Juli 2028 |
| P0 | Retest parser KHS dan IPK mata kuliah ulang | Frontend + backend + QA | Sebelum demo P13 | Baris tanpa nilai valid tidak masuk; KHS dengan kode/angka mutu terbaca; D lalu A untuk satu mata kuliah memberi IPK nilai terbaik dan SKS unik |
| P1 | Retest API parsing KHS dengan PDF sintetis, role, MIME, cleanup temporary file, rate limit database, dan sesi logout | Backend + QA | Sebelum final P12 / P13 | Tanpa token 401; role admin 403; PDF mahasiswa terdeteksi; MIME salah 415; file sementara terhapus; request ke-16 mendapat 429; token logout ditolak 401 |
| P1 | Uji service worker network-first dan deployment Render | Frontend + backend | P13 | Ketika online aplikasi mengambil aset terbaru; cache hanya fallback offline |
| P1 | Self-host aset browser / pasang SRI dan jalankan audit dependency | Frontend | P13 | Versi, sumber, lisensi, integritas, dan hasil audit dependency terdokumentasi |
| P1 | Uji browser desktop/mobile, PDF nyata, OCR gambar, dan Groq API | QA / seluruh anggota | P13 | Test log dan screenshot dari alur nyata tersedia |
| P2 | Tingkatkan keterbacaan teks kecil, fokus keyboard, label kontrol, dan kontras | Frontend | P13 | Review aksesibilitas dan responsivitas terdokumentasi |
| P2 | Lengkapi daftar sumber Scoping Review hasil seleksi kelompok | Tim dokumentasi | Sebelum pengumpulan final | Minimal lima sumber asli kelompok dipetakan ke kebutuhan/fitur dan disitasi |
| P2 | Periksa retensi data, cadangan, mekanisme penghapusan, dan pencabutan sesi | Backend/admin | P13 | Kebijakan disetujui dan langkah pemulihan/penghapusan diuji |

## Keputusan scope

Proyek tetap melanjutkan CekLulus yang sama dengan struktur frontend/backend, PostgreSQL, kurikulum, dan alur pengguna yang sudah ada. Tidak ada penggantian proyek atau framework. Pekerjaan yang memerlukan browser, layanan Render/Groq, atau sumber Scoping Review ditandai sebagai retest/pekerjaan lanjutan, bukan dinyatakan lulus tanpa bukti.
