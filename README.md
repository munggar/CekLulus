# CekLulus

## Menjalankan dengan PostgreSQL

1. Pasang PostgreSQL 17 untuk Windows melalui **PowerShell yang dibuka sebagai Administrator**:

   ```powershell
   winget install --id PostgreSQL.PostgreSQL.17 --exact --accept-source-agreements --accept-package-agreements
   ```

   Pada installer, pilih port `5432` dan tetapkan password untuk akun database `postgres`.
2. Salin `server/.env.example` ke `server/.env`. Isi `DATABASE_URL` sesuai PostgreSQL lokal. Buat nilai acak baru minimal 32 karakter untuk `AUTH_TOKEN_SECRET`, lalu isi identitas admin dan sandi unik minimal 12 karakter. Biarkan `GROQ_API_KEY` kosong jika layanan Lulu belum dikonfigurasi. Jangan unggah berkas .env.
3. Buat database kosong bernama `ceklulus` menggunakan SQL shell `psql`:

   ```sql
   CREATE DATABASE ceklulus;
   ```

4. Dari folder proyek, instal dependency dan jalankan backend:

   ```powershell
   npm.cmd --prefix server install
   npm.cmd --prefix server start
   ```

5. Buka `http://localhost:3001`. Backend menyiapkan tabel PostgreSQL secara otomatis saat pertama dijalankan. Login admin memakai `ADMIN_USERNAME` dan `ADMIN_PASSWORD` dari `server/.env`.

`AUTH_TOKEN_SECRET` harus berupa nilai acak minimal 32 karakter. Contoh untuk membuatnya dengan Node.js:

```powershell
node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
```

Akun mahasiswa, hash kata sandi, konfigurasi aturan studi, KHS, rencana, dan riwayat chat disimpan di PostgreSQL. Token autentikasi di browser hanya digunakan untuk membuktikan sesi masuk; token tersebut bukan penyimpanan data aplikasi. Service worker juga tidak menyimpan respons API ke cache offline.

Jika browser masih memiliki akun/data dari versi lama, masuk dengan kredensial lama untuk memindahkan akun dan data KHS ke PostgreSQL. Setelah migrasi berhasil, salinan data lama pada browser dihapus.

## Hosting gratis (Render + Neon)

Konfigurasi [render.yaml](./render.yaml) menjalankan aplikasi dan backend Node.js sebagai satu layanan Render. PostgreSQL dihosting terpisah di Neon agar database tidak ikut terhapus saat layanan web Render tidur atau dimulai ulang. Fallback database sementara dinonaktifkan untuk hosting agar kegagalan koneksi database tidak menyebabkan data baru hilang saat aplikasi dimulai ulang.

Paket gratis cocok untuk uji coba atau proyek kecil, bukan layanan produksi dengan jaminan uptime atau backup. Render Free dapat tidur setelah 15 menit tanpa trafik sehingga kunjungan pertama berikutnya bisa lambat. Neon Free memiliki batas pemakaian dan kapasitas; periksa batas terbaru di dashboard masing-masing layanan.

1. Buat proyek PostgreSQL di Neon, lalu salin connection string pooled yang disediakan Neon. Jangan memasukkan connection string ke kode atau membagikannya.
2. Unggah seluruh folder proyek ke repository GitHub. Pastikan `server/.env` tidak ikut terunggah; file itu berisi rahasia dan sudah tercantum di `.gitignore`.
3. Buat akun Render, pilih **New > Blueprint**, lalu hubungkan repository. Render akan membaca `render.yaml` dan meminta nilai untuk `DATABASE_URL`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`, dan `GROQ_API_KEY`. Isi langsung di Render; gunakan connection string Neon, nama admin pilihan, password unik minimal 12 karakter, dan API key Groq bila memakai fitur AI. Jangan kirim nilai rahasia melalui chat.
4. `AUTH_TOKEN_SECRET` dibuat otomatis oleh konfigurasi Render. Setelah layanan berhasil deploy, buka URL `.onrender.com` yang ditampilkan Render dan uji login serta pendaftaran akun.
5. Tabel database dibuat otomatis saat backend pertama kali berjalan. Database Neon baru masih kosong: akun dan data yang sebelumnya hanya ada di PostgreSQL lokal **tidak** berpindah otomatis. Ekspor dan impor database lama perlu dilakukan secara terpisah sebelum mengandalkan hosting baru.


## Alur kurikulum, KHS, dan prediksi kelulusan

- Data acuan kurikulum STI UHAMKA dari workbook admin tersedia di `server/data/curriculum-sti.json`. Data seed ini berisi 84 baris mata kuliah dari Semester 1–8. Kode ganda dan prasyarat yang tidak dapat dipetakan tetap dipertahankan agar dapat ditinjau, bukan dihapus atau ditebak.
- Admin dapat masuk ke panel administrator, memilih file `.xlsx` / `.xls`, memeriksa pratinjau dan peringatan, lalu mengonfirmasi impor. Impor kurikulum yang baru menggantikan kurikulum aktif, tetapi tidak menghapus riwayat KHS mahasiswa.
- Mahasiswa dianjurkan mengisi tahun angkatan pada pendaftaran. Admin juga dapat memperbaiki tahun angkatan akun mahasiswa lama.
- Saat KHS diunggah, aplikasi mencoba membaca semester yang tercantum pada dokumen. Jika tidak ada, sistem mencocokkan kode/nama mata kuliah dengan kurikulum untuk memperkirakan semester. Baris ambigu, tidak dikenal, atau tidak sesuai semester harus ditinjau sebelum disimpan.
- Setelah disimpan, CekLulus menampilkan progres mata kuliah wajib, SKS lulus yang dihitung unik, nilai yang perlu ditinjau, perkiraan semester/tahun akademik lulus, dan pemeriksaan awal prasyarat skripsi. Estimasi bukan keputusan kelulusan resmi; ujian proposal dan syarat administratif tetap perlu diverifikasi kampus.
- Lulu AI menggunakan KHS, angkatan, dan kurikulum dari database untuk menjawab pertanyaan. Percakapan sebelumnya dibawa sebagai konteks. Fitur AI langsung memerlukan `GROQ_API_KEY` pada Environment Render.

## Catatan database dan akun

Hosting menggunakan PostgreSQL di Neon. Pastikan `DATABASE_URL` menunjuk ke database Neon dan `USE_PG_MEM=false` pada Render agar kegagalan koneksi tidak diam-diam berpindah ke penyimpanan sementara. Jangan menaruh connection string, kata sandi admin, atau API key di GitHub.

Database Neon CekLulus dibuat terpisah. Akun/data mahasiswa dari database atau penyimpanan sementara lama tidak otomatis berpindah ke database baru. Pulihkan melalui cadangan yang tersedia atau minta mahasiswa membuat akun kembali dan mengunggah KHS mereka. Jangan menganggap data lama sudah dimigrasikan tanpa proses impor yang diverifikasi.


## Panduan pengguna dan dokumen Pertemuan 12

- [Panduan pengguna mahasiswa dan admin](docs/PANDUAN_PENGGUNA.md)
- [Rekap uji silang, matriks integrasi, ADKAR, dan batas Scoping Review](docs/RENCANA_INTEGRASI_P12.md)
- [Scoping Review terarah CekLulus — 7 artikel terverifikasi](docs/SCOPING_REVIEW_CEKLULUS.md)
- [Risk register](docs/RISK_REGISTER.md)
- [Backlog prioritas](docs/BACKLOG_P12.md)
- [Catatan perubahan dan hasil CI](docs/CATATAN_PERUBAHAN_P12.md)
- Parser KHS bersama frontend/backend: `shared/khs-parser.js`
