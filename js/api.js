/**
 * API.JS - REST API Client (gas-pro-api pattern)
 * Content-Type: text/plain agar tidak trigger CORS preflight
 */

// ═══ IN-FLIGHT DEDUPLICATION (gas-scale-turbo) ═══
const _inflight = {};
let _writeEpoch = 0;

async function apiCall(action, data = {}) {
  const isRead = /^(get|list|fetch|read|boot|validate|verifikasi)/i.test(action);

  if (!isRead) {
    _writeEpoch++;
    return _apiRun(action, data);
  }

  const k = _writeEpoch + '|' + action + '|' + JSON.stringify(data);
  if (_inflight[k]) return _inflight[k];

  const p = _apiRun(action, data);
  _inflight[k] = p;
  p.then(() => delete _inflight[k], () => delete _inflight[k]);
  return p;
}

async function _apiRun(action, data) {
  const token = getToken();

  try {
    const res = await fetch(CONFIG.GAS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action, data, token })
    });

    if (!res.ok) throw new Error('HTTP error! status: ' + res.status);
    return await res.json();

  } catch (err) {
    console.error('API Error [' + action + ']:', err);
    return { success: false, message: 'Gagal terhubung ke server: ' + err.message };
  }
}

// ═══ TOKEN HELPERS ═══
function getToken() {
  try {
    const s = localStorage.getItem(CONFIG.SESSION_KEY);
    return s ? JSON.parse(s).token : null;
  } catch (e) { return null; }
}

function getSession() {
  try {
    const s = localStorage.getItem(CONFIG.SESSION_KEY);
    return s ? JSON.parse(s) : null;
  } catch (e) { return null; }
}

function saveSession(data) {
  localStorage.setItem(CONFIG.SESSION_KEY, JSON.stringify({
    ...data,
    savedAt: Date.now()
  }));
}

function clearSession() {
  localStorage.removeItem(CONFIG.SESSION_KEY);
}

// ═══ API SHORTHAND FUNCTIONS ═══
const API = {
  login: (u, p) => apiCall('loginUser', { username: u, password: p }),
  logout: () => apiCall('logoutUser'),
  validate: () => apiCall('validateSession'),
  changePassword: (d) => apiCall('changePassword', d),

  // Master
  getPerusahaan: () => apiCall('getDataPerusahaan'),
  savePerusahaan: (d) => apiCall('saveDataPerusahaan', d),
  getPejabat: () => apiCall('getPejabatList'),
  savePejabat: (d) => apiCall('savePejabat', d),
  deletePejabat: (id) => apiCall('deletePejabat', { id }),
  getPengguna: () => apiCall('getPenggunaList'),
  savePengguna: (d) => apiCall('savePengguna', d),
  deletePengguna: (id) => apiCall('deletePengguna', { id }),

  // Surat Masuk
  getSuratMasuk: (f) => apiCall('getSuratMasukList', f || {}),
  getSuratMasukDetail: (id) => apiCall('getSuratMasukDetail', { id }),
  saveSuratMasuk: (d) => apiCall('saveSuratMasuk', d),
  deleteSuratMasuk: (id) => apiCall('deleteSuratMasuk', { id }),

  // Surat Keluar
  getSuratKeluar: (f) => apiCall('getSuratKeluarList', f || {}),
  getSuratKeluarDetail: (id) => apiCall('getSuratKeluarDetail', { id }),
  saveSuratKeluar: (d) => apiCall('saveSuratKeluar', d),
  terbitkan: (id) => apiCall('terbitkanSuratKeluar', { id }),
  tarik: (id, alasan) => apiCall('tarikSuratKeluar', { id, alasan }),
  deleteSuratKeluar: (id) => apiCall('deleteSuratKeluar', { id }),

  // Kontrak
  getKontrak: (f) => apiCall('getKontrakList', f || {}),
  saveKontrak: (d) => apiCall('saveKontrak', d),
  deleteKontrak: (id) => apiCall('deleteKontrak', { id }),

  // Berita Acara
  getBeritaAcara: (f) => apiCall('getBeritaAcaraList', f || {}),
  saveBeritaAcara: (d) => apiCall('saveBeritaAcara', d),
  deleteBeritaAcara: (id) => apiCall('deleteBeritaAcara', { id }),

  // Arsip
  getArsip: (f) => apiCall('getArsipList', f || {}),
  saveArsip: (d) => apiCall('saveArsip', d),
  deleteArsip: (id) => apiCall('deleteArsip', { id }),

  // Dashboard
  getDashboardKpi: () => apiCall('getDashboardKpi'),

  // File
  uploadBuktiMasuk: (d) => apiCall('uploadBuktiSuratMasuk', d),
  uploadBuktiKeluar: (d) => apiCall('uploadBuktiSuratKeluar', d),
  deleteBukti: (id, jenis) => apiCall('deleteBuktiSurat', { suratId: id, jenisSurat: jenis })
};

// ═══ FILE TO BASE64 ═══
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function validateFile(file, maxMB = 5) {
  const allowed = ['image/png', 'image/jpeg', 'image/jpg', 'application/pdf'];
  if (!allowed.includes(file.type)) {
    return { valid: false, message: 'Tipe file tidak didukung. Gunakan PNG, JPEG, atau PDF' };
  }
  if (file.size / (1024 * 1024) > maxMB) {
    return { valid: false, message: `Ukuran file terlalu besar. Maksimal ${maxMB} MB` };
  }
  return { valid: true };
}

window.API = API;
window.getToken = getToken;
window.getSession = getSession;
window.saveSession = saveSession;
window.clearSession = clearSession;
window.fileToBase64 = fileToBase64;
window.validateFile = validateFile;