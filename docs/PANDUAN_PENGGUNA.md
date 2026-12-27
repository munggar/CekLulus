# Panduan Pengguna CekLulus

## 1. Mahasiswa

1. Buka URL aplikasi pada browser modern. Pilih **Mahasiswa**.
2. Pilih **Daftar** untuk membuat akun. Isi nama, NIM/email, kata sandi minimal 8 karakter, dan tahun angkatan bila diketahui. Akun lama dapat langsung memilih **Masuk**.
3. Setelah berhasil masuk, buka **Ringkasan** untuk melihat IPK, SKS unik, status KHS terakhir, dan estimasi dari kurikulum.
4. Pilih **Tambah KHS** atau **Upload KHS** pada menu **Riwayat**. Pilih PDF atau gambar yang tulisannya terbaca jelas.
5. Periksa hasil deteksi. Cocokkan nama mata kuliah, kode, semester, SKS, dan nilai. Baris ambigu, tidak dikenal, atau tidak sesuai semester harus diperiksa sebelum disimpan.
6. Buka **Mata Kuliah** untuk melihat daftar nilai serta mata kuliah yang perlu ditinjau.
7. Buka **Simulasi** untuk mengubah rencana SKS dan target IPS. Peluang lulus tepat waktu mengacu pada target 8 semester; peluang batas maksimum mengacu pada aturan masa studi yang diatur administrator.
8. Buka **Lulu AI** untuk bertanya tentang KHS, IPK, SKS, prasyarat, atau simulasi. Jika muncul tulisan **Jawaban lokal sementara**, aplikasi memakai aturan lokal dari data yang tersedia. Coba lagi saat layanan AI tersedia untuk memperoleh jawaban daring. Hasil AI adalah bantuan analisis, bukan keputusan kelulusan resmi.
9. Pada **Riwayat**, tombol **Cetak / Simpan sebagai PDF** membuka dialog cetak browser. Pilih opsi **Save as PDF / Simpan sebagai PDF** untuk menyimpan dokumen.
10. Tombol **Bagikan / Salin Ringkasan** memakai fitur berbagi perangkat bila tersedia atau menyalin ringkasan ke clipboard.

## 2. Administrator

1. Pilih **Admin** pada halaman masuk. Gunakan kredensial yang disiapkan pengelola aplikasi.
2. Impor kurikulum Excel dari panel admin. Periksa pratinjau, baris tidak valid, kode ganda, dan penawaran lintas semester sebelum mengonfirmasi.
3. Periksa tahun angkatan mahasiswa. Estimasi bulan/tahun kelulusan memerlukan tahun angkatan yang benar.
4. Aturan total SKS, IPK minimum, dan batas semester memengaruhi perhitungan seluruh pengguna. Ubah hanya sesuai ketentuan program studi.
5. Jangan meminta mahasiswa mengirim kata sandi, token, atau dokumen akademik berisi data pribadi melalui kanal publik.

## 3. Aturan perhitungan yang perlu diketahui

- IPS dihitung dari mata kuliah pada semester yang bersangkutan.
- IPK kumulatif dan SKS unik memakai nilai terbaik untuk satu mata kuliah yang diulang, berdasarkan kode mata kuliah/kurikulum atau nama yang dinormalisasi.
- Parser KHS hanya mengambil nilai huruf yang berdiri sendiri dan SKS yang terbaca valid. Baris tanpa nilai huruf valid diabaikan; hasil deteksi tetap perlu diperiksa pengguna.
- Estimasi bulan/tahun lulus tidak ditampilkan sebagai tanggal pasti bila tahun angkatan belum tersedia.
- "Peluang lulus maksimal 8 semester" adalah simulasi berbasis riwayat IPS, target IPS/SKS dan aturan pada aplikasi. Hasil bukan prediksi terjamin.
- Predikat pada aplikasi adalah kandidat berdasarkan IPK saja. Syarat resmi kelulusan/yudisium harus dikonfirmasi ke program studi.

## 4. Sesi dan privasi

Token sesi disimpan sementara di `sessionStorage`, bukan `localStorage`, berlaku maksimal 8 jam, dan diverifikasi terhadap sesi aktif di database pada setiap rute yang dilindungi. Tombol Keluar mengirim permintaan pencabutan sesi ke backend lalu membersihkan token browser. Menutup tab atau membersihkan data sesi dapat mengharuskan pengguna masuk kembali. Jangan memakai perangkat umum tanpa logout. Aplikasi memerlukan layanan backend dan database aktif agar autentikasi serta data akun berfungsi. Percobaan login/pendaftaran dibatasi hingga 15 permintaan per 15 menit per endpoint/IP; batas ini dapat memengaruhi banyak pengguna yang berbagi satu alamat jaringan.

## 5. Membaca hasil pencocokan kurikulum

Buka **Mata Kuliah** setelah masuk. Cari nama, kode pada KHS, atau kode acuan. Saat kurikulum dimuat, aplikasi memeriksa ulang mata kuliah tersimpan. Periksa hasil yang sama pada pratinjau unggahan.

- **Nama dan SKS cocok** menandai padanan berdasarkan judul unik dengan bobot yang sama, termasuk variasi ejaan. Kode acuan ditampilkan terpisah dari data asli.
- **Kode cocok, semester berbeda** berarti mata kuliah dikenali. Riwayat mengikuti semester saat mata kuliah ditempuh.
- **SKS berbeda** atau **Perlu konfirmasi prodi** menampilkan calon padanan untuk ditinjau. Aplikasi mempertahankan kredit asli. Calon padanan tidak otomatis memenuhi kewajiban mata kuliah dengan kode lain.
- **Tanpa padanan aktif** berarti kode atau nama tidak tersedia dalam acuan. Mata kuliah tetap tercatat di KHS dan dihitung menurut aturan IPK. Mintalah tabel konversi resmi kepada program studi sebelum menyatakan dua mata kuliah setara.

Pencocokan aplikasi membantu membaca transkrip. Keputusan pengakuan kredit tetap berada pada program studi.
