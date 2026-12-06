# 📖 Panduan Instalasi Lengkap — e-Arsip UMKM v1.6

Panduan step-by-step instalasi & deployment aplikasi e-Arsip UMKM dari nol sampai production.

---

## 📋 Daftar Isi

1. [Persiapan](#persiapan)
2. [Instalasi Backend (Google Apps Script)](#instalasi-backend)
3. [Instalasi Frontend](#instalasi-frontend)
4. [Deployment Options](#deployment-options)
5. [Konfigurasi Awal](#konfigurasi-awal)
6. [Testing](#testing)
7. [Troubleshooting](#troubleshooting)

---

## 🎯 Persiapan

### Yang Anda Butuhkan:

- ✅ **Akun Google** (untuk Google Apps Script & Google Drive)
- ✅ **Google Chrome** / Firefox / Edge (browser modern)
- ✅ **Text Editor** (VS Code, Notepad++, atau editor lainnya)
- ✅ **Git** (opsional, untuk GitHub Pages deployment)

### Estimasi Waktu:
- Backend Setup: **15-20 menit**
- Frontend Setup: **10-15 menit**
- Testing: **10 menit**
- **Total: ± 45 menit**

---

## 🔧 Instalasi Backend (Google Apps Script)

### Langkah 1: Buka Google Apps Script

1. Buka browser, kunjungi: **https://script.google.com**
2. Login dengan akun Google Anda
3. Klik tombol **"+ New project"** (pojok kiri atas)
4. Rename project: **"e-Arsip UMKM Backend v1.6"**

### Langkah 2: Copy File Backend

Anda akan membuat **15 file** di Apps Script:

#### File 1: Config.gs
1. Di Apps Script Editor, klik **"+"** → **Script**
2. Rename file dari `Untitled` menjadi `Config`
3. Copy seluruh isi dari `backend-v1.6/Config.gs`
4. Paste ke editor
5. **Save** (Ctrl+S)

#### File 2-15: Ulangi untuk file lainnya
Buat file baru untuk masing-masing:
- `Setup.gs`
- `Cache.gs`
- `Kode.gs`
- `Auth.gs`
- `Nomor.gs`
- `QR.gs`
- `Upload.gs`
- `Utils.gs`
- `Master.gs`
- `SuratMasuk.gs`
- `SuratKeluar.gs`
- `Kontrak.gs`
- `BeritaAcara.gs`
- `Arsip.gs`

**Tips:** Copy-paste isi setiap file dari folder `backend-v1.6/`

### Langkah 3: Hapus File Default

1. Delete file `Code.gs` yang default (tidak digunakan)
2. Pastikan hanya ada **15 file .gs** yang Anda buat

### Langkah 4: Jalankan Setup Awal

1. Di dropdown function (di toolbar), pilih: **`setupAppEnvironment`**
2. Klik tombol **Run** (▶️ Play icon)
3. **Pop-up Authorization** akan muncul:
   - Klik **"Review Permissions"**
   - Pilih akun Google Anda
   - Klik **"Advanced"**
   - Klik **"Go to e-Arsip UMKM Backend (unsafe)"**
   - Klik **"Allow"**
4. Tunggu 30-60 detik sampai proses selesai
5. Lihat **Execution log** (Ctrl+Enter):
   ```
   ✅ Spreadsheet database dibuat
   ✅ Folder Drive dibuat
   ✅ Super Admin dibuat
   ✅ Emergency access dibuat
   ✅ Setup selesai!
   ```

**📋 CATAT INFORMASI INI:**
- **Login default:** `superadmin` / `Admin123!`
- **Emergency login:** (ada di log, catat!)
- **Spreadsheet URL:** (ada di log, bookmark!)
- **Folder Drive URL:** (ada di log, bookmark!)

### Langkah 5: Deploy Web App

1. Klik **Deploy** → **New deployment**
2. Klik **gear icon (⚙️)** di sebelah "Select type"
3. Pilih: **Web app**
4. Isi configuration:
   - **Description:** `e-Arsip v1.6.0`
   - **Execute as:** `Me (your_email@gmail.com)`
   - **Who has access:** `Anyone`
5. Klik **Deploy**
6. **PENTING:** Copy **URL deployment** yang muncul:
   ```
   https://script.google.com/macros/s/AKfycbxXXXXXXXXXX/exec
   ```
   **📋 SIMPAN URL INI!** Anda akan butuh untuk frontend.

7. Klik **Done**

### Langkah 6: Verifikasi Backend

Test backend dengan membuka URL deployment di browser:
```
https://script.google.com/macros/s/AKfycbxXXXXXXXXXX/exec
```

Harus muncul JSON response:
```json
{
  "success": true,
  "app": "e-Arsip UMKM",
  "version": "1.6.0",
  "message": "API aktif"
}
```

✅ **Backend berhasil diinstall!**

---

## 💻 Instalasi Frontend

### Langkah 1: Download File Frontend

1. Download folder **`frontend-v1.6/`**
2. Extract ke lokasi yang mudah diakses, misalnya:
   - Windows: `C:\Users\YourName\Documents\e-arsip-frontend\`
   - Mac/Linux: `~/Documents/e-arsip-frontend/`

### Langkah 2: Edit Konfigurasi

1. Buka file: `frontend-v1.6/js/config.js`
2. Ganti `YOUR_DEPLOYMENT_ID` dengan URL backend Anda:

**BEFORE:**
```javascript
const CONFIG = {
  GAS_URL: 'https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec',
  SESSION_KEY: 'earsip_session',
  SESSION_IDLE_MINUTES: 15
};
```

**AFTER:**
```javascript
const CONFIG = {
  GAS_URL: 'https://script.google.com/macros/s/AKfycbxXXXXXXXXXX/exec', // <-- URL dari backend
  SESSION_KEY: 'earsip_session',
  SESSION_IDLE_MINUTES: 15
};
```

3. **Save** file (Ctrl+S)

✅ **Frontend sudah dikonfigurasi!**

---

## 🌐 Deployment Options

Pilih salah satu metode deployment:

### Option A: GitHub Pages (Recommended) ⭐

**Kelebihan:**
- ✅ Gratis selamanya
- ✅ HTTPS otomatis
- ✅ Custom domain support
- ✅ Auto-deploy on push
- ✅ Cocok untuk production

**Langkah-langkah:**

#### 1. Install Git (jika belum ada)
- Download: https://git-scm.com/downloads
- Install dengan setting default

#### 2. Buat Repository GitHub
- Buka: https://github.com
- Login / Sign up
- Klik **"New repository"** (tombol hijau)
- **Repository name:** `e-arsip-umkm`
- **Public** / Private (pilih Public agar gratis GitHub Pages)
- **JANGAN** centang "Initialize this repository with a README"
- Klik **"Create repository"**

#### 3. Upload Frontend ke GitHub

Buka **Command Prompt** / **Terminal**, lalu:

```bash
# Masuk ke folder frontend
cd C:\Users\YourName\Documents\e-arsip-frontend\frontend-v1.6

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit e-Arsip v1.6"

# Rename branch to main
git branch -M main

# Add remote (ganti 'username' dengan username GitHub Anda)
git remote add origin https://github.com/username/e-arsip-umkm.git

# Push ke GitHub
git push -u origin main
```

**Jika diminta login:**
- Username: (username GitHub Anda)
- Password: (gunakan **Personal Access Token**, bukan password)
  
**Cara buat Personal Access Token:**
1. GitHub → Settings (pojok kanan atas)
2. Developer settings → Personal access tokens → Tokens (classic)
3. Generate new token
4. Pilih scope: **repo** (centang semua)
5. Generate token → **COPY TOKEN** (hanya muncul sekali!)
6. Paste token sebagai password saat git push

#### 4. Enable GitHub Pages

1. Di repository GitHub, klik **Settings**
2. Scroll ke **Pages** (menu kiri)
3. Di **Source**, pilih:
   - Branch: `main`
   - Folder: `/ (root)`
4. Klik **Save**
5. Tunggu 1-2 menit
6. **Refresh halaman**
7. Akan muncul:
   ```
   ✅ Your site is live at https://username.github.io/e-arsip-umkm/
   ```

**📋 COPY URL ini!** Ini adalah URL frontend Anda.

#### 5. Update Backend FRONTEND_URL

1. Kembali ke **Google Apps Script**
2. Klik **Project Settings** (⚙️ di sidebar kiri)
3. Scroll ke **Script Properties**
4. Klik **+ Add script property**
5. Isi:
   - **Property:** `FRONTEND_URL`
   - **Value:** `https://username.github.io/e-arsip-umkm`
6. Klik **Save**

✅ **GitHub Pages deployment selesai!**

---

### Option B: Vercel (Alternatif)

**Kelebihan:**
- ✅ Deploy sangat cepat
- ✅ HTTPS otomatis
- ✅ Preview deployments
- ✅ Analytics built-in

**Langkah-langkah:**

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   cd frontend-v1.6
   vercel
   ```

4. **Follow prompts:**
   - Set up and deploy? **Y**
   - Which scope? **[pilih account Anda]**
   - Link to existing project? **N**
   - Project name? **e-arsip-umkm**
   - Directory? **./` (enter saja)**
   - Override settings? **N**

5. **Production URL akan muncul:**
   ```
   ✅ https://e-arsip-umkm.vercel.app
   ```

6. **Update backend FRONTEND_URL** (sama seperti GitHub Pages)

✅ **Vercel deployment selesai!**

---

### Option C: Local Testing (Untuk Development)

**Hanya untuk testing, BUKAN production!**

#### Metode 1: Python HTTP Server

```bash
cd frontend-v1.6
python -m http.server 8000
```

Buka: http://localhost:8000/

#### Metode 2: Node.js http-server

```bash
npm install -g http-server
cd frontend-v1.6
http-server -p 8000
```

Buka: http://localhost:8000/

#### Metode 3: VS Code Live Server

1. Install extension **"Live Server"** di VS Code
2. Right-click `index.html` → **"Open with Live Server"**

---

## ⚙️ Konfigurasi Awal

Setelah deployment, lakukan setup awal:

### 1. Login Pertama Kali

1. Buka URL frontend Anda
2. Klik **"Masuk Sistem"**
3. Login dengan:
   - **Username:** `superadmin`
   - **Password:** `Admin123!`
4. Jika berhasil, akan redirect ke Dashboard

### 2. Ganti Password Super Admin (WAJIB!)

1. Klik **profil** (pojok kanan atas) atau menu **Pengaturan**
2. Tab **🔐 Keamanan**
3. Isi form:
   - **Password Lama:** `Admin123!`
   - **Password Baru:** (password kuat Anda)
   - **Konfirmasi Password:** (ketik ulang)
4. Klik **"🔒 Ganti Password"**
5. ✅ Password berhasil diganti

### 3. Isi Data Perusahaan

1. Menu **Pengaturan** → Tab **🏢 Data Perusahaan**
2. Isi form lengkap:
   - **Nama Lengkap:** `PT Maju Bersama Sejahtera`
   - **Nama Singkat:** `PT-MBS` (akan muncul di nomor surat)
   - **NPWP:** `01.234.567.8-901.000`
   - **Telepon:** `021-5551234`
   - **Email:** `info@perusahaan.com`
   - **Website:** `https://perusahaan.com`
   - **Kota:** `Jakarta`
   - **Alamat:** `Jl. Contoh No. 123, Jakarta Pusat`
3. Klik **"💾 Simpan Data Perusahaan"**

### 4. Tambah Pejabat Penandatangan

1. Tab **👤 Pejabat TTD**
2. Klik **"+ Tambah Pejabat"**
3. Isi form:
   - **Nama:** `Budi Santoso`
   - **Jabatan:** `Direktur Utama`
   - **NIK:** `3201012345678901` (opsional)
   - **Urutan:** `1` (pejabat dengan urutan 1 = default TTD)
   - **Status:** `AKTIF`
4. Klik **"💾 Simpan"**
5. ✅ Pejabat ditambahkan

### 5. Tambah Pengguna (Admin & Staff)

**⚠️ Hanya Super Admin yang bisa tambah/hapus pengguna**

1. Tab **👥 Kelola Pengguna**
2. Klik **"+ Tambah Pengguna"**
3. Isi form:
   - **Username:** `admin_siti`
   - **Password:** `Admin123` (minimal 8 karakter)
   - **Nama:** `Siti Aminah`
   - **Email:** `siti@perusahaan.com`
   - **Role:** `ADMIN` / `STAFF`
   - **Status:** `AKTIF`
4. Klik **"💾 Simpan"**
5. ✅ Pengguna ditambahkan

**Role Explanation:**
- **SUPER_ADMIN:** Full access, bisa kelola pengguna
- **ADMIN:** Bisa CRUD semua modul kecuali kelola pengguna
- **STAFF:** Read-only, tidak bisa edit/hapus

---

## 🧪 Testing

### Test 1: Login & Auto-Logout

1. **Login** dengan user baru: `admin_siti` / `Admin123`
2. Biarkan 14 menit tanpa aktivitas
3. ✅ Harus muncul **warning:** "Anda akan logout dalam 1 menit"
4. Klik **"Tetap Login"** → timer reset
5. Atau biarkan → otomatis logout setelah 15 menit

### Test 2: Surat Masuk

1. Menu **Surat Masuk**
2. Klik **"+ Catat Surat Masuk"**
3. Isi form:
   - **Nomor Agenda:** `001/SM/2026`
   - **Tanggal Terima:** (pilih hari ini)
   - **Nomor Surat:** `123/ABC/XII/2026`
   - **Asal Surat:** `PT ABC Indonesia`
   - **Perihal:** `Penawaran Barang`
   - **Sifat:** `Biasa`
   - **Status:** `DICATAT`
4. Klik **"💾 Simpan"**
5. ✅ Surat masuk tersimpan

### Test 3: Surat Keluar + Nomor Otomatis

1. Menu **Surat Keluar**
2. Klik **"+ Buat Surat Keluar"**
3. Isi form:
   - **Jenis Surat:** `SPN` (Surat Penawaran)
   - **Tanggal:** (hari ini)
   - **Tujuan:** `PT XYZ`
   - **Perihal:** `Penawaran Jasa`
   - **Pejabat TTD:** (pilih Budi Santoso)
4. Klik **"💾 Simpan"** → tersimpan sebagai **DRAF**
5. Klik **"Detail"** pada surat yang baru dibuat
6. Klik **"Terbitkan Surat"**
7. ✅ **Nomor otomatis:** `001/SPN/PT-MBS/XII/2026`
8. ✅ **QR Code** otomatis ter-generate

### Test 4: Kontrak

1. Menu **Kontrak**
2. Tab **PO** (Purchase Order)
3. Klik **"+ Tambah Kontrak"**
4. Isi form:
   - **Jenis:** `PO`
   - **Nomor:** `001/PO/2026`
   - **Pihak Kedua:** `PT Supplier ABC`
   - **Tanggal Mulai:** `2026-01-01`
   - **Tanggal Berakhir:** `2026-12-31`
   - **Nilai:** `50000000` (50 juta)
   - **Keterangan:** `Pengadaan barang tahun 2026`
5. Klik **"💾 Simpan"**
6. ✅ Kontrak tersimpan

### Test 5: Responsive Mobile

1. Buka DevTools (F12)
2. Toggle **Device Toolbar** (Ctrl+Shift+M)
3. Pilih device: **iPhone 12 Pro**
4. Test semua fitur:
   - ✅ Navbar collapse jadi hamburger menu
   - ✅ Sidebar jadi drawer
   - ✅ Table scroll horizontal
   - ✅ Form 1 kolom
   - ✅ Semua tombol accessible

---

## 🐛 Troubleshooting

### Error 1: "CORS Error" di Console

**Penyebab:** Backend belum deploy atau FRONTEND_URL belum diset.

**Solusi:**
```
1. Pastikan backend sudah deploy (ada URL deployment)
2. Set Script Properties: FRONTEND_URL = (URL frontend Anda)
3. Pastikan backend Kode.gs pakai Content-Type: text/plain
4. Clear cache browser (Ctrl+Shift+R)
```

### Error 2: "Session Expired" Terus

**Penyebab:** Token tidak valid atau backend belum setup.

**Solusi:**
```
1. Jalankan setupAppEnvironment() di backend
2. Clear localStorage:
   - F12 → Application → Local Storage
   - Delete earsip_session
3. Login ulang
```

### Error 3: "Spreadsheet Not Found"

**Penyebab:** Setup belum dijalankan atau Script Properties kosong.

**Solusi:**
```
1. Apps Script → Run setupAppEnvironment()
2. Authorize aplikasi
3. Cek Script Properties ada:
   - SPREADSHEET_ID
   - ROOT_FOLDER_ID
   - SESSION_SECRET
```

### Error 4: Form Tidak Submit

**Penyebab:** Backend endpoint tidak ada atau salah.

**Solusi:**
```
1. Cek browser console (F12 → Console)
2. Lihat error message
3. Cek backend Kode.gs, pastikan endpoint ada:
   - saveSuratMasuk
   - saveSuratKeluar
   - saveKontrak
   - dll.
4. Cek network tab (F12 → Network)
   - Lihat request/response
   - Status code 200 = OK
   - Status code 500 = Backend error
```

### Error 5: UI Blank / Tidak Muncul

**Penyebab:** CSS/JS tidak load atau path salah.

**Solusi:**
```
1. F12 → Console, cek error
2. F12 → Network, cek file mana yang 404
3. Pastikan struktur folder benar:
   frontend-v1.6/
   ├── css/
   ├── js/
   ├── index.html
   ├── login.html
   └── workspace.html
4. Clear cache (Ctrl+Shift+R)
```

### Error 6: GitHub Pages 404

**Penyebab:** Branch atau folder salah.

**Solusi:**
```
1. GitHub repo → Settings → Pages
2. Pastikan:
   - Source: main (bukan master)
   - Folder: / (root)
3. Tunggu 1-2 menit untuk deploy
4. Cek URL: https://username.github.io/repo-name/
   (bukan https://username.github.io/ saja)
```

---

## 📞 Support

### Jika Masih Bermasalah:

1. **Cek Logs:**
   - **Backend:** Apps Script → Executions (Ctrl+Enter)
   - **Frontend:** Browser Console (F12)
   - **Network:** F12 → Network tab

2. **Cek File:**
   - `config.js` → GAS_URL sudah benar?
   - Script Properties → FRONTEND_URL sudah diset?
   - Backend → Sudah deploy?

3. **Reset:**
   ```
   1. Clear localStorage (F12 → Application)
   2. Clear cache (Ctrl+Shift+R)
   3. Re-login
   ```

4. **Re-install Backend:**
   ```
   1. Run setupAppEnvironment() lagi
   2. Deploy ulang
   3. Update GAS_URL di frontend
   ```

---

## ✅ Checklist Instalasi

Print checklist ini dan centang saat selesai:

### Backend:
- [ ] Buat project Apps Script
- [ ] Copy 15 file .gs
- [ ] Run setupAppEnvironment()
- [ ] Authorize aplikasi
- [ ] Catat login default & emergency
- [ ] Deploy Web App
- [ ] Catat URL deployment
- [ ] Test backend (buka URL, harus ada JSON response)

### Frontend:
- [ ] Download folder frontend-v1.6
- [ ] Edit config.js (ganti GAS_URL)
- [ ] Deploy ke hosting (GitHub Pages / Vercel)
- [ ] Catat URL frontend

### Integrasi:
- [ ] Set Script Properties: FRONTEND_URL
- [ ] Test: buka frontend URL
- [ ] Test: login dengan superadmin
- [ ] Berhasil masuk ke dashboard

### Setup Awal:
- [ ] Ganti password superadmin
- [ ] Isi data perusahaan
- [ ] Tambah pejabat TTD
- [ ] Tambah user admin/staff

### Testing:
- [ ] Test login & auto-logout
- [ ] Test surat masuk
- [ ] Test surat keluar + nomor otomatis
- [ ] Test kontrak
- [ ] Test responsive mobile

---

## 🎉 Selamat!

Jika semua checklist ✅, aplikasi **e-Arsip UMKM v1.6** Anda sudah:
- ✅ **Terinstall lengkap**
- ✅ **Siap digunakan**
- ✅ **Production-ready**

**Next Steps:**
1. Training user (admin & staff)
2. Import data existing (jika ada)
3. Backup spreadsheet secara berkala
4. Monitor penggunaan

**Selamat menggunakan e-Arsip UMKM! 🚀**

---

**Version:** 1.6.0  
**Last Updated:** December 6, 2026  
**Support:** Lihat dokumentasi lengkap di folder `frontend-v1.6/`
