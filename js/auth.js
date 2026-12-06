/**
 * AUTH.JS - Session & Auto-Logout Management
 * Auto logout 15 menit idle + warning 1 menit sebelumnya
 */

const SESSION_IDLE_MS = 15 * 60 * 1000; // 15 menit
const SESSION_WARN_MS = 14 * 60 * 1000; // Warning di menit ke-14

let _idleTimer = null;
let _warnTimer = null;
let _currentUser = null;

// ═══ INIT AUTH ═══
async function initAuth() {
  const session = getSession();

  if (!session || !session.token) {
    redirectToLogin();
    return false;
  }

  // Validate token ke server
  const res = await API.validate();

  if (!res.success) {
    clearSession();
    redirectToLogin();
    return false;
  }

  _currentUser = res.data;
  renderUserInfo(_currentUser);
  startIdleTimer();
  setupActivityListeners();

  return true;
}

// ═══ REDIRECT ═══
function redirectToLogin() {
  window.location.href = 'index.html';
}

// ═══ LOGOUT ═══
async function doLogout(silent = false) {
  clearIdleTimers();
  removeActivityListeners();

  if (!silent) {
    await API.logout().catch(() => {});
  }

  clearSession();
  redirectToLogin();
}

// ═══ IDLE TIMER ═══
function startIdleTimer() {
  clearIdleTimers();

  _warnTimer = setTimeout(() => {
    showIdleWarning();
  }, SESSION_WARN_MS);

  _idleTimer = setTimeout(() => {
    hideIdleWarning();
    doLogout(true);
  }, SESSION_IDLE_MS);
}

function clearIdleTimers() {
  clearTimeout(_idleTimer);
  clearTimeout(_warnTimer);
  _idleTimer = null;
  _warnTimer = null;
}

function resetIdleTimer() {
  hideIdleWarning();
  startIdleTimer();
}

// ═══ ACTIVITY LISTENERS ═══
const _activityEvents = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];

function _onActivity() {
  resetIdleTimer();
}

function setupActivityListeners() {
  _activityEvents.forEach(e => document.addEventListener(e, _onActivity, { passive: true }));
}

function removeActivityListeners() {
  _activityEvents.forEach(e => document.removeEventListener(e, _onActivity));
}

// ═══ IDLE WARNING MODAL ═══
function showIdleWarning() {
  let modal = document.getElementById('idleWarningModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'idleWarningModal';
    modal.style.cssText = `
      position:fixed;top:0;left:0;width:100%;height:100%;
      background:rgba(0,0,0,0.6);backdrop-filter:blur(4px);
      z-index:9999;display:flex;align-items:center;justify-content:center;
    `;
    modal.innerHTML = `
      <div style="background:rgba(11,17,32,0.95);border:1px solid rgba(239,68,68,0.5);
        border-radius:16px;padding:2rem;max-width:420px;width:90%;text-align:center;
        box-shadow:0 20px 40px rgba(0,0,0,0.5);">
        <div style="font-size:3rem;margin-bottom:1rem;">⏰</div>
        <h3 style="font-family:Poppins,sans-serif;font-size:1.25rem;color:#dde2f8;margin-bottom:0.75rem;">
          Sesi Akan Berakhir
        </h3>
        <p style="color:#c5c5d3;font-size:0.875rem;line-height:1.6;margin-bottom:1.5rem;">
          Anda tidak aktif selama <strong style="color:#f59e0b;">14 menit</strong>.
          Sesi akan logout otomatis dalam <strong id="idleCountdown" style="color:#ef4444;">60 detik</strong>.
        </p>
        <div style="display:flex;gap:0.75rem;justify-content:center;">
          <button onclick="keepSession()" style="
            background:#04cffb;color:#0d1322;border:none;border-radius:8px;
            padding:0.625rem 1.5rem;font-weight:600;cursor:pointer;font-size:0.875rem;">
            ✅ Tetap Login
          </button>
          <button onclick="doLogout()" style="
            background:transparent;color:#ef4444;border:1px solid rgba(239,68,68,0.4);
            border-radius:8px;padding:0.625rem 1.5rem;cursor:pointer;font-size:0.875rem;">
            🚪 Logout
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  modal.style.display = 'flex';

  // Countdown timer
  let seconds = 60;
  const countdownEl = document.getElementById('idleCountdown');
  const interval = setInterval(() => {
    seconds--;
    if (countdownEl) countdownEl.textContent = seconds + ' detik';
    if (seconds <= 0) clearInterval(interval);
  }, 1000);

  modal._countdownInterval = interval;
}

function hideIdleWarning() {
  const modal = document.getElementById('idleWarningModal');
  if (modal) {
    if (modal._countdownInterval) clearInterval(modal._countdownInterval);
    modal.style.display = 'none';
  }
}

function keepSession() {
  hideIdleWarning();
  resetIdleTimer();
  UI.toast('Sesi diperpanjang', 'success');
}

// ═══ RENDER USER INFO ═══
function renderUserInfo(user) {
  if (!user) return;

  const nameEl = document.getElementById('currentUserName');
  const roleEl = document.getElementById('currentUserRole');
  const avatarEl = document.getElementById('currentUserAvatar');

  if (nameEl) nameEl.textContent = user.nama || user.email;
  if (roleEl) roleEl.textContent = user.role;
  if (avatarEl) avatarEl.textContent = (user.nama || user.email || 'U').charAt(0).toUpperCase();

  // Tampilkan/sembunyikan menu berdasarkan role
  const adminMenus = document.querySelectorAll('[data-role="ADMIN"]');
  const superAdminMenus = document.querySelectorAll('[data-role="SUPER_ADMIN"]');

  adminMenus.forEach(el => {
    el.style.display = ['SUPER_ADMIN', 'ADMIN'].includes(user.role) ? '' : 'none';
  });

  superAdminMenus.forEach(el => {
    el.style.display = user.role === 'SUPER_ADMIN' ? '' : 'none';
  });
}

// ═══ GET CURRENT USER ═══
function getCurrentUser() {
  return _currentUser;
}

window.initAuth = initAuth;
window.doLogout = doLogout;
window.keepSession = keepSession;
window.getCurrentUser = getCurrentUser;