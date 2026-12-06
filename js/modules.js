/**
 * MODULES.JS - CRUD Logic untuk semua modul
 * SuratMasuk, SuratKeluar, Kontrak, BeritaAcara, Arsip, CRM, Laporan, Pengaturan
 */

/* ════════════════════════════════════════════════════════════════════════
   SURAT MASUK
   ════════════════════════════════════════════════════════════════════════ */
const SuratMasuk = {
  _page: 1,
  _limit: 20,

  async load() {
    UI.skeleton(document.getElementById('smTableBody'), 5);

    const filters = {
      tglDari: document.getElementById('smFilterFrom').value,
      tglSampai: document.getElementById('smFilterTo').value,
      sifat: document.getElementById('smFilterSifat').value,
      status: document.getElementById('smFilterStatus').value,
      search: document.getElementById('smSearch').value,
      page: this._page,
      limit: this._limit
    };

    const res = await API.getSuratMasuk(filters);
    const tbody = document.getElementById('smTableBody');

    if (!res.success || !res.data || !res.data.data || res.data.data.length === 0) {
      UI.emptyState(tbody, '📭', 'Tidak Ada Data', 'Belum ada surat masuk yang tercatat', '+ Catat Surat Masuk', 'SuratMasuk.showForm()');
      document.getElementById('smPaginationInfo').textContent = 'Tidak ada data';
      document.getElementById('smPaginationPages').innerHTML = '';
      return;
    }

    tbody.innerHTML = res.data.data.map(r => `
      <tr>
        <td><strong>${r.nomorAgenda || '-'}</strong></td>
        <td>${UI.formatDate(r.tanggalTerima)}</td>
        <td>${r.asalSurat || '-'}</td>
        <td>${r.perihal || '-'}</td>
        <td><span class="badge badge-${r.sifat==='Rahasia'?'danger':r.sifat==='Penting'?'warning':'neutral'}">${r.sifat}</span></td>
        <td>${UI.statusBadge(r.status)}</td>
        <td>
          <div class="action-btns">
            <button class="btn-icon btn-icon-view" title="Lihat Detail" onclick='SuratMasuk.showDetail("${r.id}")'>👁️</button>
            <button class="btn-icon btn-icon-edit" title="Edit" onclick='SuratMasuk.showForm("${r.id}")'>✏️</button>
            <button class="btn-icon btn-icon-delete" title="Hapus" onclick='SuratMasuk.confirmDelete("${r.id}")'>🗑️</button>
          </div>
        </td>
      </tr>
    `).join('');

    document.getElementById('smPaginationInfo').textContent = `${res.data.total || 0} data`;
  },

  resetFilter() {
    document.getElementById('smFilterFrom').value = '';
    document.getElementById('smFilterTo').value = '';
    document.getElementById('smFilterSifat').value = '';
    document.getElementById('smFilterStatus').value = '';
    document.getElementById('smSearch').value = '';
    this._page = 1;
    this.load();
  },

  showForm(id) {
    const isEdit = !!id;
    const title = isEdit ? '✏️ Edit Surat Masuk' : '📨 Catat Surat Masuk Baru';

    const html = `
      <form id="formSuratMasuk">
        <input type="hidden" id="smId" value="${id || ''}">
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label form-label-required">Nomor Agenda</label>
            <input type="text" id="smNomorAgenda" class="form-control" required placeholder="Misal: 001/SM/2026">
            <span class="form-hint">Nomor registrasi internal</span>
          </div>
          <div class="form-group">
            <label class="form-label form-label-required">Tanggal Terima</label>
            <input type="date" id="smTanggalTerima" class="form-control" required>
          </div>
          <div class="form-group">
            <label class="form-label form-label-required">Nomor Surat</label>
            <input type="text" id="smNomorSurat" class="form-control" required placeholder="Nomor surat dari pengirim">
          </div>
          <div class="form-group">
            <label class="form-label">Tanggal Surat</label>
            <input type="date" id="smTanggalSurat" class="form-control">
          </div>
          <div class="form-group full-width">
            <label class="form-label form-label-required">Asal Surat</label>
            <input type="text" id="smAsalSurat" class="form-control" required placeholder="Nama pengirim / instansi">
          </div>
          <div class="form-group full-width">
            <label class="form-label form-label-required">Perihal</label>
            <textarea id="smPerihal" class="form-control" rows="3" required placeholder="Ringkasan isi surat"></textarea>
          </div>
          <div class="form-group">
            <label class="form-label form-label-required">Sifat Surat</label>
            <select id="smSifat" class="form-control" required>
              <option value="">Pilih Sifat</option>
              <option>Biasa</option><option>Penting</option><option>Segera</option><option>Rahasia</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Status</label>
            <select id="smStatus" class="form-control">
              <option>DICATAT</option><option>DIDISPOSISI</option><option>SELESAI</option>
            </select>
          </div>
          <div class="form-group full-width">
            <label class="form-label">Catatan / Disposisi</label>
            <textarea id="smCatatan" class="form-control" rows="2" placeholder="Instruksi disposisi atau catatan tambahan"></textarea>
          </div>
        </div>
        <div class="info-box" style="margin-top:1rem;">
          ℹ️ Setelah disimpan, Anda dapat upload file PDF/gambar sebagai bukti surat di halaman detail.
        </div>
      </form>
    `;

    UI.showFormModal(title, html, async () => {
      const data = {
        id: document.getElementById('smId').value,
        nomorAgenda: document.getElementById('smNomorAgenda').value,
        tanggalTerima: document.getElementById('smTanggalTerima').value,
        nomorSurat: document.getElementById('smNomorSurat').value,
        tanggalSurat: document.getElementById('smTanggalSurat').value,
        asalSurat: document.getElementById('smAsalSurat').value,
        perihal: document.getElementById('smPerihal').value,
        sifat: document.getElementById('smSifat').value,
        status: document.getElementById('smStatus').value,
        catatan: document.getElementById('smCatatan').value
      };

      if (!data.nomorAgenda || !data.tanggalTerima || !data.nomorSurat || !data.asalSurat || !data.perihal || !data.sifat) {
        UI.toast('Lengkapi semua field yang wajib diisi', 'warning');
        return;
      }

      UI.showLoading('Menyimpan surat masuk...');
      const res = await API.saveSuratMasuk(data);
      UI.hideLoading();

      if (res.success) {
        UI.toast(isEdit ? 'Surat masuk diperbarui' : 'Surat masuk dicatat', 'success');
        UI.closeFormModal();
        SuratMasuk.load();
      } else {
        UI.toast(res.message || 'Gagal menyimpan', 'error');
      }
    });

    // Load data if edit
    if (isEdit) {
      (async () => {
        UI.showLoading('Memuat data...');
        const res = await API.getSuratMasukDetail(id);
        UI.hideLoading();
        if (res.success && res.data) {
          const d = res.data;
          document.getElementById('smNomorAgenda').value = d.nomorAgenda || '';
          document.getElementById('smTanggalTerima').value = d.tanggalTerima || '';
          document.getElementById('smNomorSurat').value = d.nomorSurat || '';
          document.getElementById('smTanggalSurat').value = d.tanggalSurat || '';
          document.getElementById('smAsalSurat').value = d.asalSurat || '';
          document.getElementById('smPerihal').value = d.perihal || '';
          document.getElementById('smSifat').value = d.sifat || '';
          document.getElementById('smStatus').value = d.status || 'DICATAT';
          document.getElementById('smCatatan').value = d.catatan || '';
        }
      })();
    } else {
      // Set default tanggal terima = hari ini
      const today = new Date().toISOString().split('T')[0];
      setTimeout(() => {
        document.getElementById('smTanggalTerima').value = today;
        document.getElementById('smStatus').value = 'DICATAT';
      }, 100);
    }
  },

  showDetail(id) {
    UI.toast('Detail surat masuk: ' + id, 'info');
  },

  confirmDelete(id) {
    UI.confirm('Hapus Surat Masuk', 'Yakin ingin menghapus surat ini?', async () => {
      UI.showLoading('Menghapus...');
      const res = await API.deleteSuratMasuk(id);
      UI.hideLoading();
      if (res.success) {
        UI.toast('Surat masuk dihapus', 'success');
        this.load();
      } else {
        UI.toast(res.message || 'Gagal hapus', 'error');
      }
    });
  }
};

/* ════════════════════════════════════════════════════════════════════════
   SURAT KELUAR
   ════════════════════════════════════════════════════════════════════════ */
const SuratKeluar = {
  _page: 1,
  _limit: 20,

  async load() {
    UI.skeleton(document.getElementById('skTableBody'), 5);

    const filters = {
      tglDari: document.getElementById('skFilterFrom').value,
      tglSampai: document.getElementById('skFilterTo').value,
      jenisSurat: document.getElementById('skFilterJenis').value,
      status: document.getElementById('skFilterStatus').value,
      search: document.getElementById('skSearch').value,
      page: this._page,
      limit: this._limit
    };

    const res = await API.getSuratKeluar(filters);
    const tbody = document.getElementById('skTableBody');

    if (!res.success || !res.data || !res.data.data || res.data.data.length === 0) {
      UI.emptyState(tbody, '📤', 'Tidak Ada Data', 'Belum ada surat keluar yang dibuat', '+ Buat Surat Keluar', 'SuratKeluar.showForm()');
      document.getElementById('skPaginationInfo').textContent = 'Tidak ada data';
      document.getElementById('skPaginationPages').innerHTML = '';
      return;
    }

    tbody.innerHTML = res.data.data.map(r => `
      <tr>
        <td><strong>${r.nomorSurat || '-'}</strong></td>
        <td>${UI.formatDate(r.tanggalSurat)}</td>
        <td><span class="badge badge-info">${r.jenisSurat}</span></td>
        <td>${r.tujuan || '-'}</td>
        <td>${r.perihal || '-'}</td>
        <td>${r.qrCode ? '<span title="Ada QR">✅</span>' : '-'}</td>
        <td>${UI.statusBadge(r.status)}</td>
        <td>
          <div class="action-btns">
            <button class="btn-icon btn-icon-view" title="Detail" onclick='SuratKeluar.showDetail("${r.id}")'>👁️</button>
            ${r.status === 'DRAF' ? `<button class="btn-icon btn-icon-edit" title="Edit" onclick='SuratKeluar.showForm("${r.id}")'>✏️</button>` : ''}
            ${r.status === 'TERBIT' ? `<button class="btn-icon btn-icon-print" title="Print QR" onclick='SuratKeluar.printQR("${r.id}")'>🖨️</button>` : ''}
            ${r.status === 'DRAF' ? `<button class="btn-icon btn-icon-delete" title="Hapus" onclick='SuratKeluar.confirmDelete("${r.id}")'>🗑️</button>` : ''}
          </div>
        </td>
      </tr>
    `).join('');

    document.getElementById('skPaginationInfo').textContent = `${res.data.total || 0} data`;
  },

  resetFilter() {
    document.getElementById('skFilterFrom').value = '';
    document.getElementById('skFilterTo').value = '';
    document.getElementById('skFilterJenis').value = '';
    document.getElementById('skFilterStatus').value = '';
    document.getElementById('skSearch').value = '';
    this._page = 1;
    this.load();
  },

  showForm(id) {
    const isEdit = !!id;
    const title = isEdit ? '✏️ Edit Surat Keluar' : '📤 Buat Surat Keluar Baru';

    const jenisSuratOpts = ['SPN','SPP','PO','SPK','KTR','ADD','BAP','BAST','SJ','INV',
      'KWT','SKS','SPY','SPW','STG','SU','ST','SK','BG-JL','BG-JH','BG-JP','BG-JU','REF','DUKB','REKOR'];

    const html = `
      <form id="formSuratKeluar">
        <input type="hidden" id="skId" value="${id || ''}">
        <div class="info-box warning" style="margin-bottom:1rem;">
          ⚠️ Surat akan tersimpan sebagai DRAF. Nomor surat otomatis akan diterbitkan saat Anda klik tombol "Terbitkan Surat".
        </div>
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label form-label-required">Jenis Surat</label>
            <select id="skJenis" class="form-control" required>
              <option value="">Pilih Jenis</option>
              ${jenisSuratOpts.map(j => `<option value="${j}">${j}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label form-label-required">Tanggal Surat</label>
            <input type="date" id="skTanggalSurat" class="form-control" required>
            <span class="form-hint">Tanggal sistem saat nomor diterbitkan</span>
          </div>
          <div class="form-group full-width">
            <label class="form-label form-label-required">Tujuan Surat</label>
            <input type="text" id="skTujuan" class="form-control" required placeholder="Nama penerima / instansi">
          </div>
          <div class="form-group full-width">
            <label class="form-label form-label-required">Perihal</label>
            <textarea id="skPerihal" class="form-control" rows="3" required placeholder="Ringkasan isi surat"></textarea>
          </div>
          <div class="form-group full-width">
            <label class="form-label">Isi Ringkas</label>
            <textarea id="skIsiRingkas" class="form-control" rows="4" placeholder="Isi lengkap surat (opsional)"></textarea>
          </div>
          <div class="form-group">
            <label class="form-label">Pejabat Penandatangan</label>
            <select id="skPejabatId" class="form-control">
              <option value="">Pilih Pejabat</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Tembusan</label>
            <input type="text" id="skTembusan" class="form-control" placeholder="Tembusan surat (opsional)">
          </div>
        </div>
      </form>
    `;

    UI.showFormModal(title, html, async () => {
      const data = {
        id: document.getElementById('skId').value,
        jenisSurat: document.getElementById('skJenis').value,
        tanggalSurat: document.getElementById('skTanggalSurat').value,
        tujuan: document.getElementById('skTujuan').value,
        perihal: document.getElementById('skPerihal').value,
        isiRingkas: document.getElementById('skIsiRingkas').value,
        pejabatPenandatanganId: document.getElementById('skPejabatId').value,
        tembusan: document.getElementById('skTembusan').value
      };

      if (!data.jenisSurat || !data.tanggalSurat || !data.tujuan || !data.perihal) {
        UI.toast('Lengkapi semua field yang wajib diisi', 'warning');
        return;
      }

      UI.showLoading('Menyimpan surat keluar...');
      const res = await API.saveSuratKeluar(data);
      UI.hideLoading();

      if (res.success) {
        UI.toast(isEdit ? 'Surat keluar diperbarui' : 'Surat keluar disimpan sebagai draf', 'success');
        UI.closeFormModal();
        SuratKeluar.load();
      } else {
        UI.toast(res.message || 'Gagal menyimpan', 'error');
      }
    });

    // Load pejabat list
    (async () => {
      const res = await API.getPejabat();
      if (res.success && res.data) {
        const sel = document.getElementById('skPejabatId');
        if (sel) {
          res.data.filter(p => p.status === 'AKTIF').forEach(p => {
            const opt = document.createElement('option');
            opt.value = p.id;
            opt.textContent = `${p.nama} - ${p.jabatan}`;
            sel.appendChild(opt);
          });
        }
      }
    })();

    // Load data if edit
    if (isEdit) {
      (async () => {
        UI.showLoading('Memuat data...');
        const res = await API.getSuratKeluarDetail(id);
        UI.hideLoading();
        if (res.success && res.data) {
          const d = res.data;
          document.getElementById('skJenis').value = d.jenisSurat || '';
          document.getElementById('skTanggalSurat').value = d.tanggalSurat || '';
          document.getElementById('skTujuan').value = d.tujuan || '';
          document.getElementById('skPerihal').value = d.perihal || '';
          document.getElementById('skIsiRingkas').value = d.isiRingkas || '';
          document.getElementById('skPejabatId').value = d.pejabatPenandatanganId || '';
          document.getElementById('skTembusan').value = d.tembusan || '';
        }
      })();
    } else {
      // Set default tanggal = hari ini
      const today = new Date().toISOString().split('T')[0];
      setTimeout(() => {
        document.getElementById('skTanggalSurat').value = today;
      }, 100);
    }
  },

  showDetail(id) {
    UI.toast('Detail surat keluar: ' + id, 'info');
  },

  printQR(id) {
    UI.toast('Print QR (placeholder)', 'info');
  },

  confirmDelete(id) {
    UI.confirm('Hapus Surat Keluar', 'Yakin ingin menghapus surat ini?', async () => {
      UI.showLoading('Menghapus...');
      const res = await API.deleteSuratKeluar(id);
      UI.hideLoading();
      if (res.success) {
        UI.toast('Surat keluar dihapus', 'success');
        this.load();
      } else {
        UI.toast(res.message || 'Gagal hapus', 'error');
      }
    });
  }
};

/* ════════════════════════════════════════════════════════════════════════
   KONTRAK
   ════════════════════════════════════════════════════════════════════════ */
const Kontrak = {
  _page: 1,
  _limit: 20,
  _currentTab: 'PO',

  async load() {
    UI.skeleton(document.getElementById('ktTableBody'), 5);

    const filters = { jenis: this._currentTab, page: this._page, limit: this._limit };
    if (this._currentTab === '') delete filters.jenis;

    const res = await API.getKontrak(filters);
    const tbody = document.getElementById('ktTableBody');

    if (!res.success || !res.data || !res.data.data || res.data.data.length === 0) {
      UI.emptyState(tbody, '📑', 'Tidak Ada Data', 'Belum ada kontrak yang tercatat', '+ Tambah Kontrak', 'Kontrak.showForm()');
      document.getElementById('ktPaginationInfo').textContent = 'Tidak ada data';
      document.getElementById('ktPaginationPages').innerHTML = '';
      return;
    }

    tbody.innerHTML = res.data.data.map(r => `
      <tr>
        <td><strong>${r.nomorKontrak || '-'}</strong></td>
        <td><span class="badge badge-info">${r.jenis}</span></td>
        <td>${r.pihakKedua || '-'}</td>
        <td>${UI.rupiah(r.nilai)}</td>
        <td>${UI.formatDate(r.tanggalMulai)}</td>
        <td>${UI.formatDate(r.tanggalBerakhir)}</td>
        <td>${UI.statusBadge(r.statusMasaBerlaku)}</td>
        <td>
          <div class="action-btns">
            <button class="btn-icon btn-icon-view" title="Detail" onclick='Kontrak.showDetail("${r.id}")'>👁️</button>
            <button class="btn-icon btn-icon-edit" title="Edit" onclick='Kontrak.showForm("${r.id}")'>✏️</button>
            <button class="btn-icon btn-icon-delete" title="Hapus" onclick='Kontrak.confirmDelete("${r.id}")'>🗑️</button>
          </div>
        </td>
      </tr>
    `).join('');

    document.getElementById('ktPaginationInfo').textContent = `${res.data.total || 0} data`;
  },

  switchTab(jenis, btn) {
    this._currentTab = jenis;
    this._page = 1;
    document.querySelectorAll('#page-kontrak .tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    this.load();
  },

  showForm(id) {
    const isEdit = !!id;
    const title = isEdit ? '✏️ Edit Kontrak' : '📑 Tambah Kontrak Baru';

    const html = `
      <form id="formKontrak">
        <input type="hidden" id="ktId" value="${id || ''}">
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label form-label-required">Jenis Kontrak</label>
            <select id="ktJenis" class="form-control" required>
              <option value="">Pilih Jenis</option>
              <option>PO</option><option>SPK</option><option>KTR</option><option>ADD</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label form-label-required">Nomor Kontrak</label>
            <input type="text" id="ktNomor" class="form-control" required placeholder="Misal: 001/PO/2026">
          </div>
          <div class="form-group full-width">
            <label class="form-label form-label-required">Pihak Kedua</label>
            <input type="text" id="ktPihak2" class="form-control" required placeholder="Nama vendor / klien">
          </div>
          <div class="form-group">
            <label class="form-label form-label-required">Tanggal Mulai</label>
            <input type="date" id="ktTglMulai" class="form-control" required>
          </div>
          <div class="form-group">
            <label class="form-label form-label-required">Tanggal Berakhir</label>
            <input type="date" id="ktTglAkhir" class="form-control" required>
          </div>
          <div class="form-group full-width">
            <label class="form-label form-label-required">Nilai Kontrak (Rp)</label>
            <input type="number" id="ktNilai" class="form-control" required placeholder="0" min="0" step="1000">
          </div>
          <div class="form-group full-width">
            <label class="form-label">Keterangan</label>
            <textarea id="ktKeterangan" class="form-control" rows="3" placeholder="Deskripsi kontrak"></textarea>
          </div>
        </div>
      </form>
    `;

    UI.showFormModal(title, html, async () => {
      const data = {
        id: document.getElementById('ktId').value,
        jenis: document.getElementById('ktJenis').value,
        nomorKontrak: document.getElementById('ktNomor').value,
        pihakKedua: document.getElementById('ktPihak2').value,
        tanggalMulai: document.getElementById('ktTglMulai').value,
        tanggalBerakhir: document.getElementById('ktTglAkhir').value,
        nilai: parseFloat(document.getElementById('ktNilai').value || 0),
        keterangan: document.getElementById('ktKeterangan').value
      };

      if (!data.jenis || !data.nomorKontrak || !data.pihakKedua || !data.tanggalMulai || !data.tanggalBerakhir) {
        UI.toast('Lengkapi semua field yang wajib diisi', 'warning');
        return;
      }

      UI.showLoading('Menyimpan kontrak...');
      const res = await API.saveKontrak(data);
      UI.hideLoading();

      if (res.success) {
        UI.toast(isEdit ? 'Kontrak diperbarui' : 'Kontrak ditambahkan', 'success');
        UI.closeFormModal();
        Kontrak.load();
      } else {
        UI.toast(res.message || 'Gagal menyimpan', 'error');
      }
    });

    if (isEdit) {
      // Load kontrak detail
      UI.toast('Load detail kontrak belum diimplementasikan', 'info');
    }
  },

  showDetail(id) {
    UI.toast('Detail kontrak: ' + id, 'info');
  },

  confirmDelete(id) {
    UI.confirm('Hapus Kontrak', 'Yakin ingin menghapus kontrak ini?', async () => {
      UI.showLoading('Menghapus...');
      const res = await API.deleteKontrak(id);
      UI.hideLoading();
      if (res.success) {
        UI.toast('Kontrak dihapus', 'success');
        this.load();
      } else {
        UI.toast(res.message || 'Gagal hapus', 'error');
      }
    });
  }
};

/* ════════════════════════════════════════════════════════════════════════
   BERITA ACARA
   ════════════════════════════════════════════════════════════════════════ */
const BeritaAcara = {
  _currentTab: 'BAP',

  async load() {
    UI.skeleton(document.getElementById('baTableBody'), 5);

    const filters = { jenis: this._currentTab };
    if (this._currentTab === '') delete filters.jenis;

    const res = await API.getBeritaAcara(filters);
    const tbody = document.getElementById('baTableBody');

    if (!res.success || !res.data || res.data.length === 0) {
      UI.emptyState(tbody, '📋', 'Tidak Ada Data', 'Belum ada berita acara', '+ Buat Berita Acara', 'BeritaAcara.showForm()');
      return;
    }

    tbody.innerHTML = res.data.map(r => `
      <tr>
        <td><strong>${r.nomorBA || '-'}</strong></td>
        <td><span class="badge badge-${r.jenis==='BAP'?'warning':'success'}">${r.jenis}</span></td>
        <td>${UI.formatDate(r.tanggalKegiatan)}</td>
        <td>${r.tempatKegiatan || '-'}</td>
        <td>${r.agenda || '-'}</td>
        <td>
          <div class="action-btns">
            <button class="btn-icon btn-icon-view" title="Detail" onclick='BeritaAcara.showDetail("${r.id}")'>👁️</button>
            <button class="btn-icon btn-icon-edit" title="Edit" onclick='BeritaAcara.showForm("${r.id}")'>✏️</button>
            <button class="btn-icon btn-icon-delete" title="Hapus" onclick='BeritaAcara.confirmDelete("${r.id}")'>🗑️</button>
          </div>
        </td>
      </tr>
    `).join('');
  },

  switchTab(jenis, btn) {
    this._currentTab = jenis;
    document.querySelectorAll('#page-berita-acara .tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    this.load();
  },

  showForm(id) {
    const isEdit = !!id;
    const title = isEdit ? '✏️ Edit Berita Acara' : '📋 Buat Berita Acara';

    const html = `
      <form id="formBA">
        <input type="hidden" id="baId" value="${id || ''}">
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label form-label-required">Jenis BA</label>
            <select id="baJenis" class="form-control" required>
              <option value="">Pilih Jenis</option>
              <option>BAP</option><option>BAST</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label form-label-required">Nomor BA</label>
            <input type="text" id="baNomor" class="form-control" required placeholder="Misal: 001/BAP/2026">
          </div>
          <div class="form-group">
            <label class="form-label form-label-required">Tanggal Kegiatan</label>
            <input type="date" id="baTglKegiatan" class="form-control" required>
          </div>
          <div class="form-group">
            <label class="form-label form-label-required">Tempat Kegiatan</label>
            <input type="text" id="baTempat" class="form-control" required placeholder="Lokasi kegiatan">
          </div>
          <div class="form-group full-width">
            <label class="form-label form-label-required">Agenda</label>
            <textarea id="baAgenda" class="form-control" rows="3" required placeholder="Agenda kegiatan"></textarea>
          </div>
          <div class="form-group full-width">
            <label class="form-label">Hasil / Kesimpulan</label>
            <textarea id="baHasil" class="form-control" rows="3" placeholder="Hasil atau kesimpulan"></textarea>
          </div>
        </div>
      </form>
    `;

    UI.showFormModal(title, html, async () => {
      const data = {
        id: document.getElementById('baId').value,
        jenis: document.getElementById('baJenis').value,
        nomorBA: document.getElementById('baNomor').value,
        tanggalKegiatan: document.getElementById('baTglKegiatan').value,
        tempatKegiatan: document.getElementById('baTempat').value,
        agenda: document.getElementById('baAgenda').value,
        hasil: document.getElementById('baHasil').value
      };

      if (!data.jenis || !data.nomorBA || !data.tanggalKegiatan || !data.tempatKegiatan || !data.agenda) {
        UI.toast('Lengkapi semua field yang wajib diisi', 'warning');
        return;
      }

      UI.showLoading('Menyimpan berita acara...');
      const res = await API.saveBeritaAcara(data);
      UI.hideLoading();

      if (res.success) {
        UI.toast(isEdit ? 'Berita acara diperbarui' : 'Berita acara disimpan', 'success');
        UI.closeFormModal();
        BeritaAcara.load();
      } else {
        UI.toast(res.message || 'Gagal menyimpan', 'error');
      }
    });

    if (!isEdit) {
      setTimeout(() => {
        document.getElementById('baTglKegiatan').value = new Date().toISOString().split('T')[0];
      }, 100);
    }
  },

  showDetail(id) {
    UI.toast('Detail BA: ' + id, 'info');
  },

  confirmDelete(id) {
    UI.confirm('Hapus Berita Acara', 'Yakin ingin menghapus BA ini?', async () => {
      UI.showLoading('Menghapus...');
      const res = await API.deleteBeritaAcara(id);
      UI.hideLoading();
      if (res.success) {
        UI.toast('Berita acara dihapus', 'success');
        this.load();
      } else {
        UI.toast(res.message || 'Gagal hapus', 'error');
      }
    });
  }
};

/* ════════════════════════════════════════════════════════════════════════
   ARSIP
   ════════════════════════════════════════════════════════════════════════ */
const Arsip = {
  async load() {
    UI.skeleton(document.getElementById('arTableBody'), 5);

    const filters = {
      kategori: document.getElementById('arFilterKat').value,
      klasifikasi: document.getElementById('arFilterKlas').value,
      search: document.getElementById('arSearch').value
    };

    const res = await API.getArsip(filters);
    const tbody = document.getElementById('arTableBody');

    if (!res.success || !res.data || res.data.length === 0) {
      UI.emptyState(tbody, '🗂️', 'Tidak Ada Data', 'Belum ada arsip penting', '+ Tambah Arsip', 'Arsip.showForm()');
      return;
    }

    tbody.innerHTML = res.data.map(r => `
      <tr>
        <td><strong>${r.kodeArsip || '-'}</strong></td>
        <td>${r.namaDokumen || '-'}</td>
        <td><span class="badge badge-neutral">${r.kategori}</span></td>
        <td>${r.masaBerlakuSampai ? UI.formatDate(r.masaBerlakuSampai) : 'Tanpa batas'}</td>
        <td>${UI.statusBadge(r.klasifikasi)}</td>
        <td>${UI.statusBadge(r.status)}</td>
        <td>
          <div class="action-btns">
            <button class="btn-icon btn-icon-view" title="Detail" onclick='Arsip.showDetail("${r.id}")'>👁️</button>
            <button class="btn-icon btn-icon-edit" title="Edit" onclick='Arsip.showForm("${r.id}")'>✏️</button>
            <button class="btn-icon btn-icon-delete" title="Hapus" onclick='Arsip.confirmDelete("${r.id}")'>🗑️</button>
          </div>
        </td>
      </tr>
    `).join('');
  },

  resetFilter() {
    document.getElementById('arFilterKat').value = '';
    document.getElementById('arFilterKlas').value = '';
    document.getElementById('arSearch').value = '';
    this.load();
  },

  showForm(id) {
    const isEdit = !!id;
    const title = isEdit ? '✏️ Edit Arsip' : '🗂️ Tambah Arsip';

    const html = `
      <form id="formArsip">
        <input type="hidden" id="arId" value="${id || ''}">
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label form-label-required">Kode Arsip</label>
            <input type="text" id="arKode" class="form-control" required placeholder="Misal: ARS-001">
          </div>
          <div class="form-group">
            <label class="form-label form-label-required">Kategori</label>
            <select id="arKategori" class="form-control" required>
              <option value="">Pilih Kategori</option>
              <option>Akta</option><option>Izin Usaha</option><option>Pajak</option>
              <option>Sertifikat</option><option>Kontrak</option><option>Lainnya</option>
            </select>
          </div>
          <div class="form-group full-width">
            <label class="form-label form-label-required">Nama Dokumen</label>
            <input type="text" id="arNama" class="form-control" required placeholder="Nama dokumen arsip">
          </div>
          <div class="form-group">
            <label class="form-label form-label-required">Klasifikasi</label>
            <select id="arKlasifikasi" class="form-control" required>
              <option>PUBLIK</option><option>INTERNAL</option><option>RAHASIA</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Masa Berlaku Sampai</label>
            <input type="date" id="arMasaBerlaku" class="form-control">
            <span class="form-hint">Kosongkan jika permanen</span>
          </div>
          <div class="form-group full-width">
            <label class="form-label">Keterangan</label>
            <textarea id="arKeterangan" class="form-control" rows="3" placeholder="Keterangan arsip"></textarea>
          </div>
        </div>
      </form>
    `;

    UI.showFormModal(title, html, async () => {
      const data = {
        id: document.getElementById('arId').value,
        kodeArsip: document.getElementById('arKode').value,
        kategori: document.getElementById('arKategori').value,
        namaDokumen: document.getElementById('arNama').value,
        klasifikasi: document.getElementById('arKlasifikasi').value,
        masaBerlakuSampai: document.getElementById('arMasaBerlaku').value,
        keterangan: document.getElementById('arKeterangan').value
      };

      if (!data.kodeArsip || !data.kategori || !data.namaDokumen || !data.klasifikasi) {
        UI.toast('Lengkapi semua field yang wajib diisi', 'warning');
        return;
      }

      UI.showLoading('Menyimpan arsip...');
      const res = await API.saveArsip(data);
      UI.hideLoading();

      if (res.success) {
        UI.toast(isEdit ? 'Arsip diperbarui' : 'Arsip ditambahkan', 'success');
        UI.closeFormModal();
        Arsip.load();
      } else {
        UI.toast(res.message || 'Gagal menyimpan', 'error');
      }
    });
  },

  showDetail(id) {
    UI.toast('Detail arsip: ' + id, 'info');
  },

  confirmDelete(id) {
    UI.confirm('Hapus Arsip', 'Yakin ingin menghapus arsip ini?', async () => {
      UI.showLoading('Menghapus...');
      const res = await API.deleteArsip(id);
      UI.hideLoading();
      if (res.success) {
        UI.toast('Arsip dihapus', 'success');
        this.load();
      } else {
        UI.toast(res.message || 'Gagal hapus', 'error');
      }
    });
  }
};

/* ════════════════════════════════════════════════════════════════════════
   CRM
   ════════════════════════════════════════════════════════════════════════ */
const CRM = {
  async load() {
    const tbody = document.getElementById('crmTableBody');
    UI.emptyState(tbody, '👥', 'CRM Belum Tersedia', 'Modul CRM akan tersedia di update berikutnya');
  },

  showForm(id) {
    UI.toast('Form CRM (placeholder)', 'info');
  }
};

/* ════════════════════════════════════════════════════════════════════════
   LAPORAN
   ════════════════════════════════════════════════════════════════════════ */
const Laporan = {
  async load() {
    UI.showLoading('Menyusun laporan...');

    const modul = document.getElementById('lapFilterModul').value;
    const tglDari = document.getElementById('lapFilterFrom').value;
    const tglSampai = document.getElementById('lapFilterTo').value;

    if (!tglDari || !tglSampai) {
      UI.hideLoading();
      UI.toast('Pilih rentang tanggal laporan', 'warning');
      return;
    }

    // Placeholder
    setTimeout(() => {
      UI.hideLoading();
      document.getElementById('laporanResult').style.display = 'block';
      document.getElementById('lapTotal').textContent = '0';
      document.getElementById('lapPeriode').textContent = UI.formatDate(tglDari) + ' - ' + UI.formatDate(tglSampai);
      document.getElementById('lapSelesai').textContent = '0';

      const thead = document.getElementById('lapTableHead');
      const tbody = document.getElementById('lapTableBody');

      thead.innerHTML = '<tr><th>Nomor</th><th>Tanggal</th><th>Keterangan</th><th>Status</th></tr>';
      UI.emptyState(tbody, '📊', 'Tidak Ada Data', 'Tidak ada data pada rentang tanggal tersebut');
    }, 800);
  },

  exportExcel() {
    UI.toast('Export Excel (placeholder)', 'info');
  }
};

/* ════════════════════════════════════════════════════════════════════════
   PENGATURAN
   ════════════════════════════════════════════════════════════════════════ */
const Pengaturan = {
  _currentTab: 'perusahaan',

  init() {
    this.switchTab(this._currentTab, document.querySelector('#page-pengaturan .tab-btn.active'));
  },

  switchTab(tab, btn) {
    this._currentTab = tab;
    document.querySelectorAll('#page-pengaturan .tab-panel').forEach(p => p.style.display = 'none');
    document.querySelectorAll('#page-pengaturan .tab-btn').forEach(b => b.classList.remove('active'));

    const panel = document.getElementById('tab-' + tab);
    if (panel) panel.style.display = 'block';
    if (btn) btn.classList.add('active');

    // Load data per tab
    if (tab === 'perusahaan') this.loadPerusahaan();
    if (tab === 'pejabat') this.loadPejabat();
    if (tab === 'pengguna') this.loadPengguna();
  },

  async loadPerusahaan() {
    const res = await API.getPerusahaan();
    if (res.success && res.data) {
      const d = res.data;
      document.getElementById('pNamaLengkap').value = d.namaLengkap || '';
      document.getElementById('pNamaSingkat').value = d.namaSingkat || '';
      document.getElementById('pNpwp').value = d.npwp || '';
      document.getElementById('pTelepon').value = d.telepon || '';
      document.getElementById('pEmail').value = d.email || '';
      document.getElementById('pWebsite').value = d.website || '';
      document.getElementById('pKota').value = d.kota || '';
      document.getElementById('pAlamat').value = d.alamat || '';
    }
  },

  async savePerusahaan(e) {
    e.preventDefault();
    UI.showLoading('Menyimpan...');

    const data = {
      namaLengkap: document.getElementById('pNamaLengkap').value,
      namaSingkat: document.getElementById('pNamaSingkat').value,
      npwp: document.getElementById('pNpwp').value,
      telepon: document.getElementById('pTelepon').value,
      email: document.getElementById('pEmail').value,
      website: document.getElementById('pWebsite').value,
      kota: document.getElementById('pKota').value,
      alamat: document.getElementById('pAlamat').value
    };

    const res = await API.savePerusahaan(data);
    UI.hideLoading();

    if (res.success) {
      UI.toast('Data perusahaan disimpan', 'success');
    } else {
      UI.toast(res.message || 'Gagal simpan', 'error');
    }
  },

  async loadPejabat() {
    const tbody = document.getElementById('pejabatTableBody');
    UI.skeleton(tbody, 3);

    const res = await API.getPejabat();
    if (!res.success || !res.data || res.data.length === 0) {
      UI.emptyState(tbody, '👤', 'Belum Ada Pejabat', 'Tambahkan pejabat penandatangan surat', '+ Tambah Pejabat', 'Pengaturan.showPejabatForm()');
      return;
    }

    tbody.innerHTML = res.data.map(r => `
      <tr>
        <td>${r.nama || '-'}</td>
        <td>${r.jabatan || '-'}</td>
        <td>${r.nik || '-'}</td>
        <td>${r.ttd ? '✅' : '-'}</td>
        <td>${r.urutan || '-'}</td>
        <td>${UI.statusBadge(r.status)}</td>
        <td>
          <div class="action-btns">
            <button class="btn-icon btn-icon-edit" title="Edit" onclick='Pengaturan.showPejabatForm("${r.id}")'>✏️</button>
            <button class="btn-icon btn-icon-delete" title="Hapus" onclick='Pengaturan.confirmDeletePejabat("${r.id}")'>🗑️</button>
          </div>
        </td>
      </tr>
    `).join('');
  },

  showPejabatForm(id) {
    const isEdit = !!id;
    const title = isEdit ? '✏️ Edit Pejabat' : '👤 Tambah Pejabat';

    const html = `
      <form id="formPejabat">
        <input type="hidden" id="pjId" value="${id || ''}">
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label form-label-required">Nama Lengkap</label>
            <input type="text" id="pjNama" class="form-control" required placeholder="Nama pejabat">
          </div>
          <div class="form-group">
            <label class="form-label form-label-required">Jabatan</label>
            <input type="text" id="pjJabatan" class="form-control" required placeholder="Misal: Direktur Utama">
          </div>
          <div class="form-group">
            <label class="form-label">NIK</label>
            <input type="text" id="pjNik" class="form-control" placeholder="NIK KTP (opsional)">
          </div>
          <div class="form-group">
            <label class="form-label form-label-required">Urutan TTD</label>
            <input type="number" id="pjUrutan" class="form-control" required value="1" min="1">
            <span class="form-hint">Urutan 1 = default penandatangan</span>
          </div>
          <div class="form-group">
            <label class="form-label form-label-required">Status</label>
            <select id="pjStatus" class="form-control" required>
              <option>AKTIF</option><option>NONAKTIF</option>
            </select>
          </div>
        </div>
        <div class="info-box" style="margin-top:1rem;">
          ℹ️ Upload gambar tanda tangan (PNG transparan) dapat dilakukan setelah pejabat disimpan.
        </div>
      </form>
    `;

    UI.showFormModal(title, html, async () => {
      const data = {
        id: document.getElementById('pjId').value,
        nama: document.getElementById('pjNama').value,
        jabatan: document.getElementById('pjJabatan').value,
        nik: document.getElementById('pjNik').value,
        urutan: parseInt(document.getElementById('pjUrutan').value || 1),
        status: document.getElementById('pjStatus').value
      };

      if (!data.nama || !data.jabatan || !data.urutan) {
        UI.toast('Lengkapi semua field yang wajib diisi', 'warning');
        return;
      }

      UI.showLoading('Menyimpan pejabat...');
      const res = await API.savePejabat(data);
      UI.hideLoading();

      if (res.success) {
        UI.toast(isEdit ? 'Pejabat diperbarui' : 'Pejabat ditambahkan', 'success');
        UI.closeFormModal();
        Pengaturan.loadPejabat();
      } else {
        UI.toast(res.message || 'Gagal menyimpan', 'error');
      }
    });

    if (isEdit) {
      // TODO: Load pejabat detail
      UI.toast('Load detail pejabat belum diimplementasikan', 'info');
    }
  },

  showPenggunaForm(id) {
    const isEdit = !!id;
    const title = isEdit ? '✏️ Edit Pengguna' : '👥 Tambah Pengguna';

    const html = `
      <form id="formPengguna">
        <input type="hidden" id="pgId" value="${id || ''}">
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label form-label-required">Username</label>
            <input type="text" id="pgUsername" class="form-control" required placeholder="Username login" ${isEdit ? 'readonly' : ''}>
            ${isEdit ? '<span class="form-hint">Username tidak dapat diubah</span>' : ''}
          </div>
          <div class="form-group">
            <label class="form-label ${isEdit ? '' : 'form-label-required'}">Password</label>
            <div class="password-wrapper">
              <input type="password" id="pgPassword" class="form-control" ${isEdit ? '' : 'required'} placeholder="${isEdit ? 'Kosongkan jika tidak ingin ubah' : 'Minimal 8 karakter'}" minlength="8" style="padding-right:3rem;">
              <button type="button" class="password-toggle" onclick="togglePw('pgPassword', this)">👁️</button>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label form-label-required">Nama Lengkap</label>
            <input type="text" id="pgNama" class="form-control" required placeholder="Nama lengkap">
          </div>
          <div class="form-group">
            <label class="form-label">Email</label>
            <input type="email" id="pgEmail" class="form-control" placeholder="email@perusahaan.com">
          </div>
          <div class="form-group">
            <label class="form-label form-label-required">Role</label>
            <select id="pgRole" class="form-control" required>
              <option value="">Pilih Role</option>
              <option>SUPER_ADMIN</option><option>ADMIN</option><option>STAFF</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label form-label-required">Status</label>
            <select id="pgStatus" class="form-control" required>
              <option>AKTIF</option><option>NONAKTIF</option>
            </select>
          </div>
        </div>
        <div class="alert alert-warning" style="margin-top:1rem;">
          ⚠️ Hanya Super Admin yang dapat menambah/menghapus pengguna.
        </div>
      </form>
    `;

    UI.showFormModal(title, html, async () => {
      const data = {
        id: document.getElementById('pgId').value,
        username: document.getElementById('pgUsername').value,
        password: document.getElementById('pgPassword').value,
        nama: document.getElementById('pgNama').value,
        email: document.getElementById('pgEmail').value,
        role: document.getElementById('pgRole').value,
        status: document.getElementById('pgStatus').value
      };

      if (!data.username || !data.nama || !data.role) {
        UI.toast('Lengkapi semua field yang wajib diisi', 'warning');
        return;
      }

      if (!isEdit && !data.password) {
        UI.toast('Password wajib diisi untuk pengguna baru', 'warning');
        return;
      }

      UI.showLoading('Menyimpan pengguna...');
      const res = await API.savePengguna(data);
      UI.hideLoading();

      if (res.success) {
        UI.toast(isEdit ? 'Pengguna diperbarui' : 'Pengguna ditambahkan', 'success');
        UI.closeFormModal();
        Pengaturan.loadPengguna();
      } else {
        UI.toast(res.message || 'Gagal menyimpan', 'error');
      }
    });

    if (isEdit) {
      // TODO: Load pengguna detail
      UI.toast('Load detail pengguna belum diimplementasikan', 'info');
    }
  },

  confirmDeletePejabat(id) {
    UI.confirm('Hapus Pejabat', 'Yakin ingin menghapus pejabat ini?', async () => {
      UI.showLoading('Menghapus...');
      const res = await API.deletePejabat(id);
      UI.hideLoading();
      if (res.success) {
        UI.toast('Pejabat dihapus', 'success');
        this.loadPejabat();
      } else {
        UI.toast(res.message || 'Gagal hapus', 'error');
      }
    });
  },

  async loadPengguna() {
    const tbody = document.getElementById('penggunaTableBody');
    UI.skeleton(tbody, 3);

    const res = await API.getPengguna();
    if (!res.success || !res.data || res.data.length === 0) {
      UI.emptyState(tbody, '👥', 'Belum Ada Pengguna', 'Tambahkan pengguna sistem', '+ Tambah Pengguna', 'Pengaturan.showPenggunaForm()');
      return;
    }

    tbody.innerHTML = res.data.map(r => `
      <tr>
        <td><strong>${r.username}</strong></td>
        <td>${r.nama || '-'}</td>
        <td>${r.email || '-'}</td>
        <td><span class="badge badge-${r.role==='SUPER_ADMIN'?'danger':r.role==='ADMIN'?'warning':'info'}">${r.role}</span></td>
        <td>${UI.statusBadge(r.status)}</td>
        <td>
          <div class="action-btns">
            <button class="btn-icon btn-icon-edit" title="Edit" onclick='Pengaturan.showPenggunaForm("${r.id}")'>✏️</button>
            <button class="btn-icon btn-icon-delete" title="Hapus" onclick='Pengaturan.confirmDeletePengguna("${r.id}")'>🗑️</button>
          </div>
        </td>
      </tr>
    `).join('');
  },

  showPenggunaForm(id) {
    const isEdit = !!id;
    const title = isEdit ? '✏️ Edit Pengguna' : '👥 Tambah Pengguna';

    const html = `
      <form id="formPengguna">
        <input type="hidden" id="pgId" value="${id || ''}">
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label form-label-required">Username</label>
            <input type="text" id="pgUsername" class="form-control" required placeholder="Username login" ${isEdit ? 'readonly' : ''}>
            ${isEdit ? '<span class="form-hint">Username tidak dapat diubah</span>' : ''}
          </div>
          <div class="form-group">
            <label class="form-label ${isEdit ? '' : 'form-label-required'}">Password</label>
            <div class="password-wrapper">
              <input type="password" id="pgPassword" class="form-control" ${isEdit ? '' : 'required'} placeholder="${isEdit ? 'Kosongkan jika tidak ingin ubah' : 'Minimal 8 karakter'}" minlength="8" style="padding-right:3rem;">
              <button type="button" class="password-toggle" onclick="togglePw('pgPassword', this)">👁️</button>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label form-label-required">Nama Lengkap</label>
            <input type="text" id="pgNama" class="form-control" required placeholder="Nama lengkap">
          </div>
          <div class="form-group">
            <label class="form-label">Email</label>
            <input type="email" id="pgEmail" class="form-control" placeholder="email@perusahaan.com">
          </div>
          <div class="form-group">
            <label class="form-label form-label-required">Role</label>
            <select id="pgRole" class="form-control" required>
              <option value="">Pilih Role</option>
              <option>SUPER_ADMIN</option><option>ADMIN</option><option>STAFF</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label form-label-required">Status</label>
            <select id="pgStatus" class="form-control" required>
              <option>AKTIF</option><option>NONAKTIF</option>
            </select>
          </div>
        </div>
        <div class="alert alert-warning" style="margin-top:1rem;">
          ⚠️ Hanya Super Admin yang dapat menambah/menghapus pengguna.
        </div>
      </form>
    `;

    UI.showFormModal(title, html, async () => {
      const data = {
        id: document.getElementById('pgId').value,
        username: document.getElementById('pgUsername').value,
        password: document.getElementById('pgPassword').value,
        nama: document.getElementById('pgNama').value,
        email: document.getElementById('pgEmail').value,
        role: document.getElementById('pgRole').value,
        status: document.getElementById('pgStatus').value
      };

      if (!data.username || !data.nama || !data.role) {
        UI.toast('Lengkapi semua field yang wajib diisi', 'warning');
        return;
      }

      if (!isEdit && !data.password) {
        UI.toast('Password wajib diisi untuk pengguna baru', 'warning');
        return;
      }

      UI.showLoading('Menyimpan pengguna...');
      const res = await API.savePengguna(data);
      UI.hideLoading();

      if (res.success) {
        UI.toast(isEdit ? 'Pengguna diperbarui' : 'Pengguna ditambahkan', 'success');
        UI.closeFormModal();
        Pengaturan.loadPengguna();
      } else {
        UI.toast(res.message || 'Gagal menyimpan', 'error');
      }
    });

    if (isEdit) {
      // TODO: Load pengguna detail
      UI.toast('Load detail pengguna belum diimplementasikan', 'info');
    }
  }
};

  confirmDeletePengguna(id) {
    UI.confirm('Hapus Pengguna', 'Yakin ingin menghapus pengguna ini?', async () => {
      UI.showLoading('Menghapus...');
      const res = await API.deletePengguna(id);
      UI.hideLoading();
      if (res.success) {
        UI.toast('Pengguna dihapus', 'success');
        this.loadPengguna();
      } else {
        UI.toast(res.message || 'Gagal hapus', 'error');
      }
    });
  },

  async changePassword(e) {
    e.preventDefault();

    const pwLama = document.getElementById('pwLama').value;
    const pwBaru = document.getElementById('pwBaru').value;
    const pwKonfirmasi = document.getElementById('pwKonfirmasi').value;

    if (pwBaru !== pwKonfirmasi) {
      UI.toast('Password baru dan konfirmasi tidak sama', 'warning');
      return;
    }

    UI.showLoading('Mengubah password...');

    const res = await API.changePassword({ passwordLama: pwLama, passwordBaru: pwBaru });
    UI.hideLoading();

    if (res.success) {
      UI.toast('Password berhasil diubah', 'success');
      document.getElementById('formPassword').reset();
    } else {
      UI.toast(res.message || 'Gagal ubah password', 'error');
    }
  }
};

window.SuratMasuk = SuratMasuk;
window.SuratKeluar = SuratKeluar;
window.Kontrak = Kontrak;
window.BeritaAcara = BeritaAcara;
window.Arsip = Arsip;
window.CRM = CRM;
window.Laporan = Laporan;
window.Pengaturan = Pengaturan;