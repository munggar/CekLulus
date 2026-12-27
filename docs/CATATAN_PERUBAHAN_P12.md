# Catatan Perubahan — CekLulus Pertemuan 12

## Perubahan source code pada branch perbaikan

- **BUG-01:** sanitasi allowlist untuk HTML keluaran Lulu; pesan mahasiswa dirender sebagai teks; escape nilai dinamis pada sapaan, pencarian, daftar risiko, dan nama mata kuliah yang ditandai laporan.
- **BUG-02:** peluang lulus dihitung dengan simulasi berurutan sampai batas 8 semester; peluang batas maksimum dihitung sampai aturan masa studi yang dikonfigurasi.
- **BUG-03:** bulan/tahun kelulusan diturunkan dari semester dan tahun angkatan. Bila angkatan tidak ada, aplikasi tidak menebak tanggal.
- **BUG-04:** endpoint parsing KHS dilindungi sesi mahasiswa, menerima PDF, menghapus berkas sementara di blok finally, dan tidak mengembalikan pesan galat internal.
- **BUG-05:** parser hanya menerima nilai huruf sebagai token terpisah, mengabaikan baris tanpa nilai valid, membersihkan kode 8 digit dan kolom angka mutu.
- **BUG-06:** IPK dan SKS unik memakai nilai terbaik per course key; IPS tiap semester tetap menggunakan seluruh catatan pada semester tersebut.
- **BUG-07:** pembatasan 15 permintaan/15 menit per IP dan endpoint disimpan di PostgreSQL (IP disimpan sebagai HMAC); token 8 jam dicatat sebagai sesi server dengan jti; endpoint logout mencabut sesi; token browser berada di sessionStorage; CORS same-origin sebagai default dan header keamanan. Retest API dan PostgreSQL lintas instance wajib diperiksa.
- **BUG-08:** service worker cache v11 dengan network-first untuk aset aplikasi dan cache sebagai fallback offline.
- **BUG-09:** versi Tailwind/Tesseract/SheetJS dipatok; PDF.js dipertahankan pada build UMD 3.11.174 karena aplikasi menggunakan global pdfjsLib. SRI dan self-hosting belum selesai dan tetap menjadi backlog.
- **BUG-10:** label notifikasi, progres akademik, predikat, cetak PDF dan berbagi ringkasan disesuaikan dengan tindakan aktual.
- **BUG-11:** ZIP lama dan lockfile akar tanpa package.json sudah dihapus; parser KHS dipusatkan pada `shared/khs-parser.js` yang dipakai frontend dan backend; fallbackLocalAssistant yang tidak pernah dipanggil sudah dihapus.
- **BUG-12:** ditambahkan tes regresi untuk parser dan kebijakan IPK retake; integrasi ke workflow CI.

## Hasil otomatisasi terakhir

GitHub Actions **Validate CekLulus** run [48025558092 (#75)](https://github.com/munggar/CekLulus/actions/runs/48025558092) pada commit `15269f351ae2320cd697df18c005670a144102e9` berstatus **success**. Semua langkah workflow lulus: sintaks JavaScript, validasi 84 baris kurikulum, regresi akademik, tes API/role/auth (termasuk sesi dapat dicabut dan rate limit request ke-16), 99 pemeriksaan responsivitas Chromium pada 11 lebar viewport, serta production-readiness check. Log menyatakan konfigurasi Groq tersedia. Tes API menjalankan database memori pg-mem pada CI; karena itu, hasilnya belum membuktikan perilaku PostgreSQL multi-instance produksi. Ini juga bukan pengganti PDF/OCR nyata, XSS runtime langsung, pengujian update/offline PWA, dan uji pengguna.

## Batas verifikasi

Pemeriksaan kode dan tes otomatis tidak menggantikan pengujian browser, PDF/OCR nyata, layanan Groq, database PostgreSQL/Render, responsivitas 375×667, maupun screenshot sebelum-sesudah. Status setiap uji harus berdasarkan hasil nyata. Aplikasi tidak dinyatakan 100% bebas bug.
