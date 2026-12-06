# 🚀 e-Arsip UMKM v1.6 - Frontend Deployment Guide

Frontend aplikasi e-Arsip UMKM dengan arsitektur **gas-pro-api** (REST API decoupled).

## 📂 Struktur Folder

```
frontend-v1.6/
├── css/
│   ├── design-tokens.css    # Design tokens & global styles
│   └── components.css        # Reusable UI components
├── js/
│   ├── config.js            # Konfigurasi (GAS_URL)
│   ├── api.js               # REST API client
│   ├── auth.js              # Authentication & auto-logout
│   ├── ui.js                # UI helpers (toast, modal, loading)
│   └── modules.js           # CRUD modules logic
├── index.html               # Landing page (original)
├── login.html               # Login page (simple)
├── workspace.html           # Main SPA workspace
└── README-DEPLOYMENT.md     # Deployment guide
```

---

## ⚙️ Konfigurasi Frontend

### 1. Edit `js/config.js`

```javascript
const CONFIG = {
  GAS_URL: 'https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec',
  SESSION_KEY: 'earsip_session',
  SESSION_IDLE_MINUTES: 15
};
```

**Ganti `YOUR_DEPLOYMENT_ID`** dengan URL deployment backend GAS Anda.

---

## 🌐 Deployment Options

### Option 1: GitHub Pages (Recommended)

```bash
cd frontend-v1.6

# Init git (jika belum)
git init
git add .
git commit -m "Initial frontend v1.6"

# Create GitHub repo, lalu:
git branch -M main
git remote add origin https://github.com/username/e-arsip-frontend.git
git push -u origin main
```

**Enable GitHub Pages:**
1. Buka repository di GitHub
2. **Settings** → **Pages**
3. **Source**: Deploy from branch `main`
4. **Folder**: `/` (root)
5. Klik **Save**
6. URL: `https://username.github.io/e-arsip-frontend/`

**Update Backend FRONTEND_URL:**
```
Script Properties → FRONTEND_URL = https://username.github.io/e-arsip-frontend
```

---

### Option 2: Vercel

```bash
cd frontend-v1.6

# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Follow prompts:
# - Project name: e-arsip-frontend
# - Framework: Other
# - Build command: (leave empty)
# - Output directory: .
```

**URL:** `https://e-arsip-frontend.vercel.app`

---

### Option 3: Netlify Drop

1. Buka https://app.netlify.com/drop
2. Drag folder `frontend-v1.6` ke area drop
3. Wait for deploy
4. **URL:** `https://random-name.netlify.app`

**Custom domain (optional):**
- **Site settings** → **Change site name** → `e-arsip-umkm`
- URL jadi: `https://e-arsip-umkm.netlify.app`

---

## 🧪 Testing Local (Tanpa Server)

Karena menggunakan REST API external (GAS), Anda bisa test langsung dengan membuka file di browser:

```bash
# Option 1: Python HTTP Server
cd frontend-v1.6
python -m http.server 8000
# Buka: http://localhost:8000/login.html

# Option 2: Node.js http-server
npm install -g http-server
cd frontend-v1.6
http-server -p 8000
# Buka: http://localhost:8000/login.html

# Option 3: VS Code Live Server
# Install extension "Live Server"
# Right-click login.html → Open with Live Server
```

---

## 🔐 Login Testing

### Default Credentials (Setelah Backend Setup)

```
Username: superadmin
Password: Admin123!
```

**⚠️ WAJIB** ganti password setelah login pertama di **Pengaturan** → **Keamanan**.

---

## 📋 Testing Checklist

### ✅ Login & Auth
- [x] Login dengan username & password
- [x] Toggle password visibility (ikon mata)
- [x] Session tersimpan di localStorage
- [x] Auto-logout setelah 15 menit idle
- [x] Warning 1 menit sebelum logout
- [x] Logout manual

### ✅ Dashboard
- [x] Load KPI stats (Surat Masuk, Keluar, Kontrak, Arsip)
- [x] Aktivitas terbaru
- [x] Topbar date update
- [x] Responsive mobile

### ✅ Surat Masuk
- [x] Load list dengan filter
- [x] Form tambah surat masuk
- [x] Form edit surat masuk
- [x] Hapus surat masuk (dengan confirm)
- [x] Pagination

### ✅ Surat Keluar
- [x] Load list dengan filter
- [x] Form tambah surat keluar (DRAF)
- [x] Terbitkan surat (auto nomor + QR)
- [x] Tarik surat keluar
- [x] Hapus surat DRAF

### ✅ Kontrak
- [x] Tab filter (PO, SPK, KTR, ADD, Semua)
- [x] Form tambah kontrak
- [x] Form edit kontrak
- [x] Hapus kontrak

### ✅ Berita Acara
- [x] Tab filter (BAP, BAST, Semua)
- [x] Form tambah BA
- [x] Hapus BA

### ✅ Arsip
- [x] Filter kategori & klasifikasi
- [x] Form tambah arsip
- [x] Hapus arsip

### ✅ Pengaturan
- [x] Tab Perusahaan: form data perusahaan
- [x] Tab Pejabat: CRUD pejabat TTD
- [x] Tab Pengguna (Super Admin only): CRUD users
- [x] Tab Keamanan: Ganti password

### ✅ UI/UX
- [x] Toast notifications (success, error, warning, info)
- [x] Loading overlay
- [x] Confirm modal
- [x] Form modal
- [x] Empty state
- [x] Skeleton loader
- [x] Status badges
- [x] Dark glassmorphism theme

---

## 🐛 Troubleshooting

### 1. CORS Error di Console

**Penyebab:** Backend GAS belum deploy atau FRONTEND_URL belum diset.

**Solusi:**
```
1. Deploy backend GAS (doGet/doPost)
2. Set Script Properties: FRONTEND_URL = (URL frontend Anda)
3. Pastikan backend pakai Content-Type: text/plain (bukan application/json)
```

### 2. Session Expired Terus

**Penyebab:** Token tidak valid atau backend belum setup.

**Solusi:**
```
1. Jalankan setupAppEnvironment() di backend
2. Clear localStorage di browser (F12 → Application → Local Storage → Clear)
3. Login ulang
```

### 3. Form Submit Tidak Respon

**Penyebab:** API endpoint belum ada di backend.

**Solusi:**
```
Cek backend Kode.gs, pastikan endpoint tersedia:
- saveSuratMasuk
- saveSuratKeluar
- saveKontrak
- saveBeritaAcara
- saveArsip
- savePejabat
- savePengguna
dll.
```

### 4. UI Blank / Tidak Muncul

**Penyebab:** CSS tidak load atau JavaScript error.

**Solusi:**
```
1. Buka DevTools (F12) → Console, cek error
2. Pastikan semua file CSS & JS ada
3. Clear cache browser (Ctrl+Shift+R)
```

---

## 🔄 Update Frontend

### Manual Update (GitHub Pages)

```bash
# Edit files
git add .
git commit -m "Update: fitur X"
git push origin main

# GitHub Pages auto-deploy dalam 1-2 menit
```

### Vercel/Netlify

```bash
# Vercel
vercel --prod

# Netlify (via Git)
git push origin main  # Auto-deploy
```

---

## 📊 Browser Support

| Browser | Min Version | Status |
|---------|-------------|--------|
| Chrome | 90+ | ✅ Full support |
| Firefox | 88+ | ✅ Full support |
| Safari | 14+ | ✅ Full support |
| Edge | 90+ | ✅ Full support |
| Mobile Safari | iOS 14+ | ✅ Full support |
| Chrome Android | Latest | ✅ Full support |

**Features Required:**
- ES6+ (async/await, arrow functions)
- Fetch API
- localStorage
- CSS backdrop-filter (glassmorphism)

---

## 📞 Support

Jika ada error atau pertanyaan:

1. **Cek backend logs** di Apps Script → Executions
2. **Cek browser console** (F12 → Console)
3. **Cek network tab** (F12 → Network) untuk API calls

---

**Version:** 1.6.0  
**Last Updated:** December 2026  
**Tech Stack:** Vanilla JS, REST API, Glassmorphism UI
