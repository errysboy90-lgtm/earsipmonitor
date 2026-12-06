/**
 * UI.JS - Toast, Loading, Modal, & Helper UI Functions
 */

const UI = {

  // ═══ TOAST ═══
  toast(message, type = 'info', duration = 4000) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <span class="toast-icon">${icons[type] || 'ℹ️'}</span>
      <span class="toast-message">${message}</span>
    `;
    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('removing');
      setTimeout(() => toast.remove(), 300);
    }, duration);
  },

  // ═══ LOADING ═══
  showLoading(text = 'Memuat...') {
    let overlay = document.getElementById('loadingOverlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'loadingOverlay';
      overlay.style.cssText = `
        position:fixed;top:0;left:0;width:100%;height:100%;
        background:rgba(0,0,0,0.4);backdrop-filter:blur(2px);
        z-index:9998;display:flex;align-items:center;justify-content:center;
      `;
      overlay.innerHTML = `
        <div style="background:rgba(15,23,42,0.95);border:1px solid rgba(25,211,255,0.3);
          border-radius:12px;padding:1.5rem 2rem;display:flex;align-items:center;gap:1rem;">
          <div class="spinner"></div>
          <span id="loadingText" style="color:#dde2f8;font-size:0.875rem;">${text}</span>
        </div>
      `;
      document.body.appendChild(overlay);
    } else {
      const textEl = overlay.querySelector('#loadingText');
      if (textEl) textEl.textContent = text;
      overlay.style.display = 'flex';
    }
  },

  hideLoading() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) overlay.style.display = 'none';
  },

  // ═══ CONFIRM MODAL ═══
  confirm(title, message, onConfirm, type = 'danger') {
    const existing = document.getElementById('confirmModal');
    if (existing) existing.remove();

    const colorMap = {
      danger: '#ef4444',
      warning: '#f59e0b',
      info: '#19D3FF'
    };

    const modal = document.createElement('div');
    modal.id = 'confirmModal';
    modal.style.cssText = `
      position:fixed;top:0;left:0;width:100%;height:100%;
      background:rgba(0,0,0,0.5);backdrop-filter:blur(4px);
      z-index:9999;display:flex;align-items:center;justify-content:center;padding:1rem;
    `;
    modal.innerHTML = `
      <div style="background:rgba(11,17,32,0.95);border:1px solid ${colorMap[type] || colorMap.info}44;
        border-radius:16px;padding:2rem;max-width:400px;width:100%;
        box-shadow:0 20px 40px rgba(0,0,0,0.5);">
        <h3 style="font-family:Poppins,sans-serif;font-size:1.125rem;color:#dde2f8;margin-bottom:0.75rem;">
          ${title}
        </h3>
        <p style="color:#c5c5d3;font-size:0.875rem;line-height:1.6;margin-bottom:1.5rem;">${message}</p>
        <div style="display:flex;gap:0.75rem;justify-content:flex-end;">
          <button id="confirmCancel" style="
            background:transparent;color:#c5c5d3;border:1px solid #444651;
            border-radius:8px;padding:0.5rem 1.25rem;cursor:pointer;font-size:0.875rem;">
            Batal
          </button>
          <button id="confirmOk" style="
            background:${colorMap[type] || colorMap.info};color:#fff;border:none;
            border-radius:8px;padding:0.5rem 1.25rem;cursor:pointer;font-size:0.875rem;font-weight:600;">
            Ya, Lanjutkan
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    document.getElementById('confirmCancel').onclick = () => modal.remove();
    document.getElementById('confirmOk').onclick = () => {
      modal.remove();
      onConfirm();
    };
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
  },

  // ═══ SET PAGE TITLE ═══
  setPageTitle(title, subtitle = '') {
    const titleEl = document.getElementById('pageTitle');
    const subtitleEl = document.getElementById('pageSubtitle');
    if (titleEl) titleEl.textContent = title;
    if (subtitleEl) subtitleEl.textContent = subtitle;
  },

  // ═══ EMPTY STATE ═══
  emptyState(container, icon = '📂', title = 'Tidak ada data', desc = 'Belum ada data yang tersedia', btnText = '', btnAction = null) {
    container.innerHTML = `
      <div style="text-align:center;padding:3rem 2rem;color:var(--on-surface-variant);">
        <div style="font-size:3rem;margin-bottom:1rem;">${icon}</div>
        <h3 style="font-family:Poppins,sans-serif;font-size:1.125rem;color:var(--on-surface);margin-bottom:0.5rem;">${title}</h3>
        <p style="font-size:0.875rem;line-height:1.6;max-width:360px;margin:0 auto;">${desc}</p>
        ${btnText ? `<button onclick="${btnAction}" style="margin-top:1.5rem;" class="btn btn-primary btn-sm">${btnText}</button>` : ''}
      </div>
    `;
  },

  // ═══ SKELETON LOADER ═══
  skeleton(container, rows = 5) {
    const skeletonRow = `
      <div style="display:flex;gap:1rem;padding:0.875rem 1rem;border-bottom:1px solid rgba(255,255,255,0.08);">
        <div class="skeleton" style="width:120px;height:16px;border-radius:4px;"></div>
        <div class="skeleton" style="flex:1;height:16px;border-radius:4px;"></div>
        <div class="skeleton" style="width:80px;height:16px;border-radius:4px;"></div>
        <div class="skeleton" style="width:60px;height:24px;border-radius:12px;"></div>
        <div class="skeleton" style="width:72px;height:28px;border-radius:6px;"></div>
      </div>
    `;
    container.innerHTML = Array(rows).fill(skeletonRow).join('');
  },

  // ═══ FORMAT DATE ═══
  formatDate(dateStr) {
    if (!dateStr) return '-';
    const d = new Date(dateStr);
    if (isNaN(d)) return dateStr;
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
  },

  // ═══ FORMAT RUPIAH ═══
  rupiah(amount) {
    if (!amount && amount !== 0) return '-';
    return 'Rp ' + Number(amount).toLocaleString('id-ID');
  },

  // ═══ BADGE HTML ═══
  badge(text, type = 'neutral') {
    return `<span class="badge badge-${type}">${text}</span>`;
  },

  statusBadge(status) {
    const map = {
      'TERBIT': 'success', 'AKTIF': 'success', 'SELESAI': 'success',
      'DRAF': 'neutral', 'DICATAT': 'neutral',
      'DITARIK': 'danger', 'BERAKHIR': 'danger', 'NONAKTIF': 'danger',
      'MENUNGGU': 'warning', 'DIDISPOSISI': 'warning', 'PENDING': 'warning',
      'INTERNAL': 'info', 'PUBLIK': 'neutral', 'RAHASIA': 'danger'
    };
    return UI.badge(status, map[status] || 'neutral');
  },

  // ═══ FORM MODAL ═══
  showFormModal(title, htmlContent, onSave, options = {}) {
    const existing = document.getElementById('formModal');
    if (existing) existing.remove();

    const modalWidth = options.width || '720px';

    const backdrop = document.createElement('div');
    backdrop.id = 'formModal';
    backdrop.className = 'modal-backdrop';
    backdrop.innerHTML = `
      <div class="modal" style="max-width:${modalWidth};">
        <div class="modal-header">
          <h3 class="modal-title">${title}</h3>
          <button class="modal-close" onclick="UI.closeFormModal()">×</button>
        </div>
        <div class="modal-body" id="formModalBody">
          ${htmlContent}
        </div>
        <div class="modal-footer">
          <button class="btn btn-ghost" onclick="UI.closeFormModal()">Batal</button>
          <button class="btn btn-primary" id="formModalSaveBtn">💾 Simpan</button>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    // Click outside to close
    backdrop.onclick = (e) => { if (e.target === backdrop) UI.closeFormModal(); };

    // Save button handler
    document.getElementById('formModalSaveBtn').onclick = () => {
      if (onSave) onSave();
    };
  },

  closeFormModal() {
    const modal = document.getElementById('formModal');
    if (modal) modal.remove();
  }
};

// CSS untuk skeleton animation
const skeletonStyle = document.createElement('style');
skeletonStyle.textContent = `
  .spinner {
    width: 24px; height: 24px;
    border: 3px solid rgba(25,211,255,0.2);
    border-top-color: #19D3FF;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
    flex-shrink: 0;
  }
  @keyframes spin { to { transform: rotate(360deg); } }

  .skeleton {
    background: linear-gradient(90deg,
      var(--surface-container) 25%,
      var(--surface-container-high) 50%,
      var(--surface-container) 75%
    );
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
  }
  @keyframes shimmer {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }

  .toast-container {
    position: fixed; top: 1.5rem; right: 1.5rem;
    z-index: 9999; display: flex; flex-direction: column; gap: 0.5rem;
    pointer-events: none;
  }
  .toast {
    pointer-events: auto;
    display: flex; align-items: center; gap: 0.75rem;
    padding: 0.875rem 1.25rem;
    background: var(--surface-container-high);
    border: 1px solid var(--outline-variant);
    border-radius: 8px;
    box-shadow: 0 20px 25px rgba(0,0,0,0.3);
    min-width: 280px; max-width: 400px;
    animation: slideInRight 0.3s ease;
  }
  .toast.removing { animation: slideOutRight 0.3s ease forwards; }
  @keyframes slideInRight { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
  @keyframes slideOutRight { from { transform: translateX(0); opacity: 1; } to { transform: translateX(100%); opacity: 0; } }
  .toast-success { border-left: 3px solid #10b981; }
  .toast-error { border-left: 3px solid #ef4444; }
  .toast-warning { border-left: 3px solid #f59e0b; }
  .toast-info { border-left: 3px solid #3b82f6; }
  .toast-icon { font-size: 1.125rem; flex-shrink: 0; }
  .toast-message { flex: 1; font-size: 0.875rem; color: var(--on-surface); }
`;
document.head.appendChild(skeletonStyle);

window.UI = UI;