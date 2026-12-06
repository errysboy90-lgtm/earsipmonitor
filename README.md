# 📦 e-Arsip UMKM v1.6 — Frontend

> Sistem Manajemen Surat & Arsip Digital untuk UMKM Pengadaan

[![Status](https://img.shields.io/badge/status-production%20ready-brightgreen)]()
[![Version](https://img.shields.io/badge/version-1.6.0-blue)]()
[![License](https://img.shields.io/badge/license-MIT-green)]()

---

## 🎯 Tentang Aplikasi

**e-Arsip UMKM v1.6** adalah platform manajemen persuratan dan arsip digital yang dirancang khusus untuk UMKM bidang pengadaan barang dan jasa.

### ✨ Fitur Utama:

✅ **Penomoran Otomatis** — Nomor surat global 001-999 tanpa duplikasi  
✅ **QR Code Verification** — Verifikasi keaslian dokumen dengan scan QR  
✅ **Auto-Logout 15 Menit** — Keamanan sesi otomatis  
✅ **25 Jenis Surat** — Template lengkap pengadaan  
✅ **4 Modul Inti** — Surat Masuk, Surat Keluar, Kontrak, Arsip  
✅ **Role-Based Access** — Super Admin, Admin, Staff  
✅ **Mobile Responsive** — Optimal di semua device  
✅ **Tanpa Biaya Server** — Hosting gratis dengan Google Apps Script  

---

## 🚀 Quick Start

### 1️⃣ Setup Backend (15 menit)
```
1. Buka https://script.google.com
2. Copy 15 file dari folder backend-v1.6/
3. Run setupAppEnvironment()
4. Deploy Web App → Copy URL
```

### 2️⃣ Setup Frontend (10 menit)
```
1. Edit js/config.js → Ganti GAS_URL
2. Deploy ke GitHub Pages / Vercel
3. Update Script Properties: FRONTEND_URL
```

### 3️⃣ Login & Test (5 menit)
```
1. Buka frontend URL
2. Login: superadmin / Admin123!
3. Test semua fitur
✅ SELESAI!
```

**📖 Panduan Lengkap:** Lihat [PANDUAN-INSTALASI.md](PANDUAN-INSTALASI.md)

---

## 📂 Struktur Folder

```
frontend-v1.6/
├── css/
│   ├── design-tokens.css        # Design system tokens
│   └── components.css           # UI components
├── js/
│   ├── config.js               # Configuration (edit GAS_URL here!)
│   ├── api.js                  # REST API client
│   ├── auth.js                 # Authentication & auto-logout
│   ├── ui.js                   # UI helpers
│   └── modules.js              # CRUD modules logic
├── index.html                  # Landing page (Tailwind CSS)
├── login.html                  # Login page
├── workspace.html              # Main SPA application
│
├── PANDUAN-INSTALASI.md        # 📖 Panduan lengkap step-by-step
├── INSTALASI-SINGKAT.md        # ⚡ Quick reference 1 halaman
├── QUICK-START.md              # 🚀 3 langkah cepat
├── README-DEPLOYMENT.md        # 🌐 Deployment options
├── COMPLETION-SUMMARY.md       # ✅ Feature list lengkap
└── FINAL-COMPLETION.md         # 🎉 Final achievement
```

---

## 🌐 Deployment Options

### Option 1: GitHub Pages (Recommended) ⭐
✅ **Gratis selamanya**  
✅ **HTTPS otomatis**  
✅ **Custom domain support**

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/username/e-arsip-umkm.git
git push -u origin main

# GitHub → Settings → Pages → Source: main → Save
# URL: https://username.github.io/e-arsip-umkm/
```

### Option 2: Vercel
```bash
npm install -g vercel
cd frontend-v1.6
vercel
```

### Option 3: Netlify
```
Drag folder ke https://app.netlify.com/drop
```

**Panduan:** [README-DEPLOYMENT.md](README-DEPLOYMENT.md)

---

## ⚙️ Konfigurasi

### Edit `js/config.js`:

```javascript
const CONFIG = {
  GAS_URL: 'https://script.google.com/macros/s/YOUR_ID/exec', // ← Ganti ini!
  SESSION_KEY: 'earsip_session',
  SESSION_IDLE_MINUTES: 15
};
```

### Set Script Properties di Backend:

```
Apps Script → Project Settings → Script Properties
+ Add: FRONTEND_URL = https://your-frontend-url.com
```

---

## 🎨 Tech Stack

### Frontend:
- **Landing Page:** Tailwind CSS + Material Symbols
- **Application:** Vanilla JavaScript + Custom CSS
- **Design:** Dark Glassmorphism Theme
- **Icons:** Material Symbols Outlined

### Backend:
- **API:** Google Apps Script (REST API)
- **Database:** Google Sheets
- **Storage:** Google Drive
- **Auth:** HMAC stateless session

### Arsitektur:
- **Pattern:** gas-pro-api (decoupled REST)
- **Performance:** Request deduplication (gas-scale-turbo)
- **Security:** gas-rahasia-script-properties

---

## 📋 Modul Aplikasi

### 🏠 Dashboard
- KPI Cards (Surat Masuk, Keluar, Kontrak, Arsip)
- Aktivitas terbaru
- Chart & statistik

### 📨 Surat Masuk
- Catat surat masuk dengan agenda otomatis
- Upload bukti (PDF/gambar)
- Disposisi & tindak lanjut
- Filter & search

### 📤 Surat Keluar
- Buat surat keluar (draf)
- Terbitkan dengan nomor otomatis
- QR Code auto-generate
- 25 jenis surat (SPN, SPK, PO, BAST, dll)

### 📑 Kontrak & Perjanjian
- Kelola PO, SPK, Kontrak, Addendum
- Monitor masa berlaku
- Nilai kontrak & termin
- Reminder berakhir

### 📋 Berita Acara
- BAP (Berita Acara Pemeriksaan)
- BAST (Berita Acara Serah Terima)
- Dokumentasi kegiatan

### 🗂️ Arsip Surat Penting
- Klasifikasi (Publik, Internal, Rahasia)
- Kategori (Akta, Izin, Pajak, Sertifikat)
- Masa berlaku dokumen
- Index lokasi fisik

### ⚙️ Pengaturan
- **Data Perusahaan:** Profil & kontak
- **Pejabat TTD:** Master penandatangan
- **Kelola Pengguna:** User management (Super Admin only)
- **Keamanan:** Ganti password

---

## 🔐 Security Features

### Authentication
✅ Username + password login  
✅ Password visibility toggle  
✅ Session token (localStorage)  
✅ Auto-logout 15 menit idle  
✅ Activity tracking (mouse, keyboard, scroll)  

### Authorization
✅ Role-based menu (SUPER_ADMIN, ADMIN, STAFF)  
✅ Server-side validation  
✅ Protected endpoints with token  

### API Security
✅ Content-Type: text/plain (CORS-safe)  
✅ Request deduplication  
✅ Token expiration handling  
✅ Error logging  

---

## 🧪 Testing

### Manual Testing:
```bash
# Local server
cd frontend-v1.6
python -m http.server 8000

# Buka: http://localhost:8000/
# Login: superadmin / Admin123!
```

### Test Checklist:
- ✅ Login & auto-logout
- ✅ Dashboard load
- ✅ Surat Masuk CRUD
- ✅ Surat Keluar + terbitkan
- ✅ Kontrak CRUD
- ✅ Responsive mobile
- ✅ Toast notifications
- ✅ Form validation

---

## 🐛 Troubleshooting

### CORS Error
```
✓ Backend sudah deploy?
✓ GAS_URL di config.js benar?
✓ FRONTEND_URL di Script Properties sudah diset?
✓ Backend pakai Content-Type: text/plain?
```

### Session Expired
```
F12 → Application → Local Storage → Clear
Login ulang
```

### Form Tidak Submit
```
F12 → Console → Lihat error
F12 → Network → Cek API response
Pastikan backend endpoint tersedia
```

**Panduan:** [PANDUAN-INSTALASI.md](PANDUAN-INSTALASI.md#troubleshooting)

---

## 📚 Dokumentasi

| File | Deskripsi |
|------|-----------|
| **PANDUAN-INSTALASI.md** | Panduan lengkap step-by-step dari nol |
| **INSTALASI-SINGKAT.md** | Quick reference 1 halaman |
| **QUICK-START.md** | 3 langkah cepat setup & deploy |
| **README-DEPLOYMENT.md** | Deployment options & troubleshooting |
| **COMPLETION-SUMMARY.md** | Feature list & achievement |
| **FINAL-COMPLETION.md** | Final status & user flow |

---

## 🌐 Browser Support

| Browser | Min Version | Status |
|---------|-------------|--------|
| Chrome | 90+ | ✅ Full support |
| Firefox | 88+ | ✅ Full support |
| Safari | 14+ | ✅ Full support |
| Edge | 90+ | ✅ Full support |
| iOS Safari | 14+ | ✅ Full support |
| Chrome Android | Latest | ✅ Full support |

**Requirements:**
- ES6+ (async/await, arrow functions)
- Fetch API
- localStorage
- CSS backdrop-filter (glassmorphism)

---

## 📊 Performance

✅ **Request Deduplication** — Prevent duplicate API calls  
✅ **In-flight Caching** — Cache pending requests  
✅ **Minimal Dependencies** — Vanilla JS, no frameworks  
✅ **CDN Fonts** — Google Fonts preconnect  
✅ **Lazy Load** — Images & components  
✅ **Optimized Assets** — Minification ready  

---

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

MIT License - feel free to use this project for commercial purposes.

---

## 📞 Support

### Documentation
- 📖 Panduan Instalasi: [PANDUAN-INSTALASI.md](PANDUAN-INSTALASI.md)
- ⚡ Quick Start: [QUICK-START.md](QUICK-START.md)
- 🌐 Deployment: [README-DEPLOYMENT.md](README-DEPLOYMENT.md)

### Troubleshooting
- Backend Logs: Apps Script → Executions
- Frontend Logs: Browser Console (F12)
- Network Issues: Network Tab (F12)

---

## 🎉 Credits

**Developed by:** Claude + Human Collaboration  
**Version:** 1.6.0  
**Released:** December 2026  
**Tech Stack:** Vanilla JS, Google Apps Script, Tailwind CSS, Material Design 3  

---

## ⭐ Show Your Support

Jika aplikasi ini membantu Anda, beri ⭐ di repository GitHub!

---

**🚀 Ready to deploy? Follow [PANDUAN-INSTALASI.md](PANDUAN-INSTALASI.md)!**
