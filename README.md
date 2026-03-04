# React Filter Wilayah

# About The Project

Filter wilayah Provinsi, Kota/Kabupaten, dan Kecamatan

# Features

- Filter Provinsi
- Filter Kota/Kabupaten
- Filter Kecamatan
- Menampilkan Povinsi, Kota/Kabupaten, dan Kecamatan yang dipilih

# Tech Stack

- React + TypeScript
- Vite (Build Tool)
- Tailwind CSS
- Node JS
- Javascript

# Source Data

- provinces.json
- regencies.json
- districts.json
- indonesia_regions.json (kumpulan provinces.json, regencies.json, districts.json)

# How To Run This Project

1. Pastikan Node.js sudah terintall
2. Clone Repository ini
3. Masuk ke project directory
4. Run Server: npm run dev
5. Buka browser di http://localhost:{portnumber}

# Project Structure

src/
├─ App.tsx # Main component, layout + select + reset
├─ index.css
├─ main.tsx
├─ public/
   └─ data
      └─indonesia_regions.json # Data wilayah
├─ index.css # Tailwind CSS + custom styles
└─ main.tsx # Entry point React

```

```
