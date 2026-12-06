# 🚀 Quick Start Guide — e-Arsip UMKM v1.6

## ⚡ 3 Langkah Cepat

### 1️⃣ Setup Backend (10 menit)

```javascript
// Di Google Apps Script Editor
1. Copy semua file backend-v1.6/*.gs
2. Run function: setupAppEnvironment
3. Authorize aplikasi
4. Copy URL deployment:
   https://script.google.com/macros/s/XXXXX/exec
5. Deploy → New deployment → Web app → Deploy
```

### 2️⃣ Setup Frontend (5 menit)

```javascript
// Edit frontend-v1.6/js/config.js
const CONFIG = {
  GAS_URL: 'https://script.google.com/macros/s/XXXXX/exec', // <-- Paste URL backend
  SESSION_KEY: 'earsip_session',
  SESSION_IDLE_MINUTES: 15
};
```

### 3️⃣ Deploy & Test (5 menit)

**Option A: GitHub Pages**
```bash
cd frontend-v1.6
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/username/e-arsip.git
git push -u origin main

# GitHub → Settings → Pages → Source: main → Save
# URL: https://username.github.io/e-arsip/
```

**Option B: Local Test**
```bash
cd frontend-v1.6
python -m http.server 8000
# Buka: http://localhost:8000/login.html
```

---

## 🔐 Login Default

```
Username: superadmin
Password: Admin123!
```

**⚠️ WAJIB GANTI** setelah login pertama!

---

## ✅ Testing Flow

1. **Login** → `login.html`
2. **Dashboard** → Lihat KPI cards
3. **Surat Masuk** → Tambah surat baru
4. **Surat Keluar** → Buat draf → Terbitkan (dapat nomor otomatis)
5. **Kontrak** → Tab PO → Tambah kontrak
6. **Pengaturan** → Data Perusahaan → Isi & simpan
7. **Logout** → Test auto-logout setelah 15 menit

---

## 🐛 Troubleshooting Quick Fix

### CORS Error
```
1. Pastikan backend sudah deploy
2. Cek GAS_URL di config.js sudah benar
3. Pastikan backend pakai Content-Type: text/plain
```

### Session Expired
```
1. Clear localStorage (F12 → Application → Local Storage → Clear)
2. Login ulang
```

### Form Tidak Submit
```
1. Cek browser console (F12 → Console)
2. Cek network tab (F12 → Network)
3. Pastikan backend endpoint tersedia
```

---

## 📚 Full Documentation

- **Backend Setup:** `README-IMPLEMENTASI.md`
- **Backend API:** `README-BACKEND.md`
- **Frontend Deploy:** `README-DEPLOYMENT.md`
- **Completion Summary:** `COMPLETION-SUMMARY.md`

---

**🎉 Done! Your e-Arsip is ready to use! 🎉**
