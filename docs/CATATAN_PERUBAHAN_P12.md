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

GitHub Actions **Validate CekLulus** run [48018882670](https://github.com/munggar/CekLulus/actions/runs/48018882670) pada commit `ca322cb4ca3bca345e39b123c436b1a6a6403d71` berstatus **success**. Langkah sintaks JavaScript, validasi data kurikulum, regresi parser/IPK/proyeksi/tanggal angkatan, tes API backend, responsive smoke di Chromium, dan pemeriksaan production-readiness workflow seluruhnya selesai tanpa kegagalan. Ini merupakan hasil CI workflow, bukan pengganti pengujian pengguna terhadap semua variasi PDF/OCR, akun nyata, atau bukti screenshot sebelum-sesudah.

## Batas verifikasi

Pemeriksaan kode dan tes otomatis tidak menggantikan pengujian browser, PDF/OCR nyata, layanan Groq, database PostgreSQL/Render, responsivitas 375×667, maupun screenshot sebelum-sesudah. Status setiap uji harus berdasarkan hasil nyata. Aplikasi tidak dinyatakan 100% bebas bug.
