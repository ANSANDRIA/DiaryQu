# 📖 DiaryQu

DiaryQu adalah aplikasi Android berbasis **React Native (Expo)** yang digunakan untuk menyimpan momen harian dalam bentuk catatan, foto, dan lokasi GPS.

Aplikasi ini dibuat sebagai proyek UAS mata kuliah **Pemrograman Perangkat Bergerak**.

---

## ✨ Fitur

- 📝 Menambahkan momen baru
- 📷 Mengambil foto langsung dari kamera
- 🖼 Memilih foto dari galeri
- 📍 Mengambil lokasi GPS secara otomatis
- 📌 Menampilkan nama lokasi (Reverse Geocoding)
- 🗓 Menyimpan tanggal dan waktu
- 💾 Menyimpan data menggunakan SQLite (database lokal)
- 📚 Menampilkan riwayat seluruh momen
- 🔍 Melihat detail momen
- ✏️ Mengedit momen
- 🗑 Menghapus momen
- 🗺 Membuka lokasi pada Google Maps

---

## 📱 Tampilan Aplikasi

### Home

- Tambah Momen Baru
- Lihat Riwayat Momen

### Tambah Momen

- Input Judul
- Input Isi Momen
- Ambil Foto Kamera
- Pilih Foto dari Galeri
- Ambil Lokasi GPS
- Simpan Momen

### Riwayat Momen

Menampilkan:

- Foto
- Judul
- Tanggal
- Jam
- Nama Lokasi

Setiap data memiliki tombol:

- Lihat Detail
- Hapus

### Detail Momen

Menampilkan:

- Foto
- Judul
- Isi Momen
- Tanggal
- Jam
- Nama Lokasi
- Latitude
- Longitude

Tersedia tombol:

- Buka Google Maps
- Edit
- Hapus

### Edit Momen

- Mengubah seluruh data momen
- Update foto
- Update lokasi
- Simpan perubahan

---

## 🗄 Database

Aplikasi menggunakan **SQLite** sebagai database lokal.

Data yang disimpan:

- ID
- Judul
- Isi Momen
- Foto
- Nama Lokasi
- Latitude
- Longitude
- Tanggal
- Jam

---

## 🛠 Teknologi

- React Native
- Expo SDK 54
- Expo Router
- Expo SQLite
- Expo Image Picker
- Expo Location
- TypeScript

---

## 📂 Struktur Project

```
app
│
├── database
│   └── database.ts
│
├── index.tsx
├── tambah-momen.tsx
├── riwayat.tsx
├── detail.tsx
├── edit.tsx
└── _layout.tsx
```

---

## 🚀 Cara Menjalankan Project

Install dependencies

```bash
npm install
```

Menjalankan project

```bash
npx expo start
```

---

## 👨‍💻 Developer

**Frans Julius Simarmata**

Universitas Panca Budi Medan

Mata Kuliah:
**Pemrograman Perangkat Bergerak**

Dosen Penguji:
**Juliandri, S.Kom., M.Kom.**

---
