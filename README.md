# Portal Belajar Statistika Dasar

Struktur project dipisah menjadi beberapa bagian agar mudah mengelola **desain**, **tampilan/interaktivitas**, dan **materi modul**. Aplikasi tetap bisa dibuka langsung dengan klik dua kali `index.html` tanpa server tambahan.

## Struktur Folder

```text
36_statistika_sem1/
├── index.html                 # Kerangka tampilan utama (header, sidebar, container modul)
├── css/
│   └── style.css              # Gaya kustom (scrollbar, transisi, tabel akademik, KaTeX)
├── js/
│   ├── tailwind-config.js     # Konfigurasi tema Tailwind (warna espresso/amberwarm, font)
│   ├── app.js                 # Render modul, navigasi, progress bar, dark mode, pencarian
│   └── interactive.js         # Grafik SVG, kalkulator Z, simulator normal, matriks, kuis
├── data/
│   ├── modules-meta.js        # Daftar judul modul & kata kunci pencarian
│   ├── formulas.js            # Data Bank Rumus (Modul 9)
│   └── quiz.js                # Data soal & pembahasan kuis (Modul 9)
└── modules/
    ├── modul-1.js             # Materi Modul 1
    ├── ...
    └── modul-9.js             # Materi Modul 9
```

## Cara Mengelola

- **Ubah warna / font / gaya tabel:** edit `js/tailwind-config.js` dan `css/style.css`.
- **Ubah layout sidebar / header:** edit `index.html` dan `js/app.js`.
- **Edit materi modul tertentu:** buka langsung file `modules/modul-X.js`.
  - Karena memakai `String.raw\`...\``, rumus LaTeX seperti `\frac{a}{b}` bisa ditulis langsung tanpa perlu double backslash (`\\`).
- **Tambah/ubah rumus atau soal kuis:** edit `data/formulas.js` atau `data/quiz.js`.
- **Tambah modul baru (misal Modul 10):**
  1. Tambahkan entri di `data/modules-meta.js`.
  2. Buat file `modules/modul-10.js` dengan `window.MODULE_CONTENTS[10] = String.raw\`...\`;`.
  3. Tambahkan `<script src="modules/modul-10.js"></script>` di `index.html`.
