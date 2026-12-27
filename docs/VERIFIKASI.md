# Pemeriksaan setelah RC2

Jalankan dari direktori utama dengan Node.js 22 dan akses internet.

    npm ci --prefix server
    npm audit --prefix server
    node tests/assets.cjs
    node tests/academic-regression.cjs
    node tests/backend-api-smoke.cjs

Skrip aset membandingkan SHA-384 sepuluh unduhan dengan tests/assets.json. Browser memeriksa SRI tiga skrip utama. Worker, inti OCR dan data bahasa diperiksa oleh skrip terpisah. Google Fonts tidak masuk pemeriksaan ini. Untuk perubahan kelas CSS, jalankan kembali proses berikut dan sertakan utilities.css dalam commit.

    npx --yes tailwindcss@3.4.17 -c tailwind.config.cjs -o utilities.css --minify

Setelah Render selesai membangun aplikasi, bandingkan nilai commit pada /api/health dengan SHA lengkap commit deployment. Nilai null berarti identitas belum tersedia. Jika penggabungan menciptakan commit baru, gunakan SHA hasil penggabungan.
