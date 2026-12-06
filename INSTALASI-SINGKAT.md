# ⚡ Quick Installation Guide — e-Arsip v1.6

Panduan singkat instalasi dalam 1 halaman.

---

## 🎯 Ringkasan (45 Menit Total)

```
Backend (20 min) → Frontend (15 min) → Setup Awal (10 min) → ✅ SELESAI!
```

---

## 🔧 Backend (Google Apps Script)

### 1. Buat Project (2 menit)
```
1. https://script.google.com → New Project
2. Rename: "e-Arsip UMKM Backend v1.6"
```

### 2. Copy 15 Files (10 menit)
```
Buat file baru untuk masing-masing (dari folder backend-v1.6/):
✅ Config.gs, Setup.gs, Cache.gs, Kode.gs, Auth.gs
✅ Nomor.gs, QR.gs, Upload.gs, Utils.gs, Master.gs
✅ SuratMasuk.gs, SuratKeluar.gs, Kontrak.gs
✅ BeritaAcara.gs, Arsip.gs
```

### 3. Run Setup (5 menit)
```
1. Function dropdown → setupAppEnvironment
2. Run ▶️ → Authorize
3. Catat login: superadmin / Admin123!
```

### 4. Deploy (3 menit)
```
1. Deploy → New deployment → Web app
2. Execute as: Me
3. Who has access: Anyone
4. Deploy → COPY URL
   📋 https://script.google.com/macros/s/AKfycbxXXXXX/exec
```

---

## 💻 Frontend

### 1. Edit Config (1 menit)
```javascript
// frontend-v1.6/js/config.js
GAS_URL: 'https://script.google.com/macros/s/AKfycbxXXXXX/exec' ← Paste URL backend
```

### 2. Deploy ke GitHub Pages (10 menit)

#### A. Buat Repo GitHub
```
GitHub → New repository → "e-arsip-umkm" → Create
```

#### B. Push ke GitHub
```bash
cd frontend-v1.6
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/username/e-arsip-umkm.git
git push -u origin main
```

#### C. Enable Pages
```
Repo → Settings → Pages
Source: main, Folder: / (root) → Save
Tunggu 1-2 menit
📋 URL: https://username.github.io/e-arsip-umkm/
```

### 3. Update Backend (1 menit)
```
Apps Script → Project Settings → Script Properties
+ Add: FRONTEND_URL = https://username.github.io/e-arsip-umkm
```

---

## ⚙️ Setup Awal (10 Menit)

### 1. Login (1 menit)
```
Buka frontend URL → Masuk Sistem
Username: superadmin
Password: Admin123!
```

### 2. Ganti Password (1 menit)
```
Pengaturan → Keamanan → Ganti Password → Simpan
```

### 3. Data Perusahaan (3 menit)
```
Pengaturan → Data Perusahaan
- Nama Lengkap: PT Maju Bersama Sejahtera
- Nama Singkat: PT-MBS
- NPWP, Alamat, Kontak → Simpan
```

### 4. Pejabat TTD (2 menit)
```
Pengaturan → Pejabat TTD → + Tambah
- Nama: Budi Santoso
- Jabatan: Direktur Utama
- Urutan: 1 (default)
- Status: AKTIF → Simpan
```

### 5. Tambah User (3 menit)
```
Pengaturan → Kelola Pengguna → + Tambah
- Username: admin_siti
- Password: Admin123
- Nama: Siti Aminah
- Role: ADMIN
- Status: AKTIF → Simpan
```

---

## 🧪 Quick Test

```
✅ Login → Berhasil masuk dashboard
✅ Surat Masuk → Tambah surat baru
✅ Surat Keluar → Buat draf → Terbitkan (dapat nomor otomatis)
✅ Kontrak → Tambah kontrak PO
✅ Logout → Auto-logout setelah 15 menit idle
```

---

## 🐛 Troubleshooting Quick Fix

### CORS Error
```
✓ Backend sudah deploy?
✓ GAS_URL di config.js benar?
✓ FRONTEND_URL di Script Properties sudah diset?
```

### Session Expired
```
F12 → Application → Local Storage → Clear → Login ulang
```

### Form Tidak Submit
```
F12 → Console → Lihat error
Cek backend endpoint tersedia di Kode.gs
```

---

## 📚 Dokumentasi Lengkap

- **PANDUAN-INSTALASI.md** — Panduan detail step-by-step
- **QUICK-START.md** — 3 langkah cepat
- **README-DEPLOYMENT.md** — Deployment options
- **COMPLETION-SUMMARY.md** — Feature list lengkap

---

## ✅ Checklist

```
Backend:
☐ Buat project Apps Script
☐ Copy 15 file .gs
☐ Run setupAppEnvironment()
☐ Deploy Web App → Catat URL

Frontend:
☐ Edit config.js (GAS_URL)
☐ Push ke GitHub
☐ Enable GitHub Pages → Catat URL
☐ Set Script Properties (FRONTEND_URL)

Setup:
☐ Login pertama kali
☐ Ganti password superadmin
☐ Isi data perusahaan
☐ Tambah pejabat & user
☐ Test semua fitur

✅ SELESAI! Aplikasi siap digunakan!
```

---

**🎉 Selamat! e-Arsip v1.6 Anda sudah ready untuk production!**

**Support:** Baca **PANDUAN-INSTALASI.md** untuk troubleshooting lengkap.
