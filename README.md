# 📚 Sistem Pengumpulan Karya Siswa

Website sederhana untuk pengumpulan tugas/karya siswa SMK yang terintegrasi dengan Google Spreadsheet.

## ✨ Fitur

- ✅ Form pengumpulan karya dengan validasi
- ✅ Integrasi Google Spreadsheet otomatis
- ✅ Nomor urut otomatis
- ✅ Timestamp otomatis
- ✅ Desain modern dengan Tailwind CSS
- ✅ Responsive (mobile friendly)
- ✅ Loading indicator
- ✅ Notifikasi sukses/error

## 🚀 Cara Setup

### 1. Setup Google Spreadsheet

1. Buka Google Spreadsheet baru
2. Klik **Extensions** → **Apps Script**
3. Hapus semua kode default
4. Copy paste kode dari file `google-apps-script.js`
5. Klik **Deploy** → **New Deployment**
6. Pilih type: **Web App**
7. Setting:
   - Execute as: **Me**
   - Who has access: **Anyone**
8. Klik **Deploy**
9. **Copy URL Web App** yang muncul

### 2. Setup Website

1. Buka file `index.html`
2. Cari baris:
   ```javascript
   const WEB_APP_URL = "YOUR_WEB_APP_URL";
   ```
3. Ganti `YOUR_WEB_APP_URL` dengan URL yang kamu copy tadi
4. Save file

### 3. Testing Lokal

Buka `index.html` di browser atau gunakan Live Server.

### 4. Deploy ke Hosting

Upload file `index.html` ke:
- **Netlify** (drag & drop)
- **Vercel** (import dari GitHub)
- **GitHub Pages**
- **Firebase Hosting**

## 📋 Struktur Data Spreadsheet

| No | Nama | Nama Project | Penerima Manfaat | Lokasi | Timestamp |
|----|------|--------------|------------------|--------|-----------|
| 1  | ...  | ...          | ...              | ...    | ...       |

## 🎨 Teknologi

- HTML5
- Tailwind CSS (via CDN)
- Vanilla JavaScript
- Google Apps Script

## 📱 Screenshot

Form akan tampil dengan desain modern, responsive, dan user-friendly.

## 🔧 Troubleshooting

**Error: "Gagal mengirim karya"**
- Pastikan URL Web App sudah benar
- Pastikan deployment Google Apps Script sudah aktif
- Cek console browser untuk error detail

**Data tidak masuk ke spreadsheet**
- Pastikan akses Web App diset ke "Anyone"
- Pastikan spreadsheet tidak terkunci

## 📝 Lisensi

Free to use untuk keperluan pendidikan.
