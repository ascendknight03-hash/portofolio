# Portofolio Alfio Acneilsen

Website portofolio statis sederhana yang dibuat dengan HTML, CSS, dan JavaScript murni agar siap di-deploy ke Vercel tanpa proses build tambahan.

## Struktur Berkas

- `index.html` — Halaman utama portofolio
- `style.css` — Styling responsif dengan mode gelap & terang
- `script.js` — Interaksi filter kategori keahlian dan toggle tema
- `assets/profile.jpg` — Foto profil
- `vercel.json` — Konfigurasi statis Vercel (`cleanUrls`)

## Cara Deploy ke Vercel

1. Upload folder ini ke repository GitHub (atau deploy langsung via Vercel CLI).
2. Di dashboard Vercel, pilih **Add New... -> Project** lalu import repository Anda.
3. Pastikan pengaturan project menggunakan:
   - **Framework Preset:** `Other`
   - **Build Command:** *(kosongkan)*
   - **Output Directory:** `.` (atau biarkan default)
4. Klik **Deploy**.
