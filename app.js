/**
 * Training & Lecturer Dashboard Application Logic
 * Powered by Time Intelligence & Interactive Visualizations
 */

// Global window functions for detail modal handling (available immediately)
window.openClassModalById = function (id) {
  if (typeof id === 'undefined' || id === null) return;
  const numId = Number(id);
  const list = window.allClasses || (typeof allClasses !== 'undefined' && Array.isArray(allClasses) ? allClasses : null);
  const found = list ? list.find(x => x.id === numId) : null;
  if (found) {
    window.openModal(found);
  }
};

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (typeof window.closeModal === 'function') window.closeModal();
    if (typeof window.closeGvModal === 'function') window.closeGvModal();
    if (typeof window.closeNddtModal === 'function') window.closeNddtModal();
    if (typeof window.closePphtdtModal === 'function') window.closePphtdtModal();
    if (typeof window.closeCsvcModal === 'function') window.closeCsvcModal();
    document.body.style.overflow = '';
  }
});

window.openModal = function (c) {
  if (!c) return;
  const modal = document.getElementById('detailModal');
  if (!modal) return;

  const elemCode = document.getElementById('modalClassCode');
  const elemName = document.getElementById('modalClassName');
  const elemContent = document.getElementById('modalGridContent');

  if (elemCode) elemCode.textContent = c.ma_lop || c.ma_ct || 'Chi tiết lớp học';
  if (elemName) elemName.textContent = c.ten_ct || 'Chi tiết lớp học';

  const planned = c.hv_kh || 0;
  const actual = c.hv_thuc_te || 0;
  const rate = planned > 0 ? ((actual / planned) * 100).toFixed(1) : '0.0';
  const startDate = c.ngay_bd_raw || c.ngay_bd || 'Chưa có';
  const endDate = c.ngay_kt_raw || c.ngay_kt || 'Chưa có';
  const timeStr = `${startDate} — ${endDate}`;
  const fmtText = (typeof getDisplayFormat === 'function') ? getDisplayFormat(c) : (c.hinh_thuc_dt || c.hinh_thuc_hoc || 'Trực tiếp');

  if (elemContent) {
    elemContent.innerHTML = `
      <div class="modal-item">
        <label><i class="fa-solid fa-barcode" style="margin-right: 0.3rem;"></i> Mã Lớp / Mã CT</label>
        <span style="color: var(--brand-crimson); font-weight: 800;">${c.ma_lop || c.ma_ct || 'Chưa có mã'}</span>
      </div>

      <div class="modal-item">
        <label><i class="fa-solid fa-shapes" style="margin-right: 0.3rem;"></i> Hình Thức Đào Tạo</label>
        <span>${fmtText}</span>
      </div>

      <div class="modal-item">
        <label><i class="fa-solid fa-location-dot" style="margin-right: 0.3rem;"></i> Địa Điểm Tổ Chức</label>
        <span>${c.dia_diem || 'Chưa cập nhật'}</span>
      </div>

      <div class="modal-item">
        <label><i class="fa-regular fa-calendar-days" style="margin-right: 0.3rem;"></i> Thời Gian Diễn Ra</label>
        <span>${timeStr}</span>
      </div>

      <div class="modal-item">
        <label><i class="fa-solid fa-user-group" style="margin-right: 0.3rem;"></i> HV Kế Hoạch (Triệu Tập)</label>
        <span style="font-weight: 800; color: #0EA5E9;">${planned.toLocaleString()} học viên</span>
      </div>

      <div class="modal-item">
        <label><i class="fa-solid fa-graduation-cap" style="margin-right: 0.3rem;"></i> HV Thực Tế Tham Dự</label>
        <span style="font-weight: 800; color: var(--brand-crimson);">${actual.toLocaleString()} học viên</span>
      </div>

      <div class="modal-item">
        <label><i class="fa-solid fa-chart-pie" style="margin-right: 0.3rem;"></i> Tỉ Lệ Tham Dự</label>
        <span style="font-weight: 800; color: #059669;">${rate}%</span>
      </div>

      <div class="modal-item">
        <label><i class="fa-solid fa-user-tie" style="margin-right: 0.3rem;"></i> Cán Bộ Quản Lý Lớp</label>
        <span>${c.can_bo_ql || 'Chưa phân công'}</span>
      </div>

      ${c.loai_ct ? `
      <div class="modal-item full-width">
        <label><i class="fa-solid fa-layer-group" style="margin-right: 0.3rem;"></i> Loại / Đối Tượng Chương Trình</label>
        <span>${c.loai_ct}</span>
      </div>` : ''}

      ${c.noi_dung_giang ? `
      <div class="modal-item full-width">
        <label><i class="fa-solid fa-book-open" style="margin-right: 0.3rem;"></i> Nội Dung Giảng Dạy Chi Tiết</label>
        <span style="white-space: pre-line; font-weight: 500; font-size: 0.85rem; line-height: 1.5;">${c.noi_dung_giang}</span>
      </div>` : ''}
    `;
  }

  modal.classList.add('active');
  modal.style.setProperty('display', 'flex', 'important');
  modal.style.visibility = 'visible';
  modal.style.opacity = '1';
  modal.style.pointerEvents = 'auto';
};

window.closeModal = function (e) {
  if (e) {
    if (typeof e.preventDefault === 'function') e.preventDefault();
    if (typeof e.stopPropagation === 'function') e.stopPropagation();
  }
  const modal = document.getElementById('detailModal');
  if (modal) {
    modal.classList.remove('active');
    modal.style.setProperty('display', 'none', 'important');
    modal.style.visibility = 'hidden';
    modal.style.opacity = '0';
    modal.style.pointerEvents = 'none';
  }
};

window.closeModalOnOverlay = function (e) {
  if (e && e.target && e.target.id === 'detailModal') {
    window.closeModal(e);
  }
};

window.closeGvModal = function (e) {
  if (e) {
    if (typeof e.preventDefault === 'function') e.preventDefault();
    if (typeof e.stopPropagation === 'function') e.stopPropagation();
  }
  const modal = document.getElementById('lecturerDetailModal');
  if (modal) {
    modal.classList.remove('active');
    modal.style.setProperty('display', 'none', 'important');
    modal.style.visibility = 'hidden';
    modal.style.opacity = '0';
    modal.style.pointerEvents = 'none';
  }
};

window.closeGvModalOnOverlay = function (e) {
  if (e && e.target && e.target.id === 'lecturerDetailModal') {
    window.closeGvModal(e);
  }
};

// NDDT Detail Modal Handlers
window.openNddtModalById = function (id) {
  if (typeof id === 'undefined' || id === null) return;
  const numId = Number(id);
  const list = window.allNddtItems || (typeof allNddtItems !== 'undefined' && Array.isArray(allNddtItems) ? allNddtItems : null);
  const found = list ? list.find(x => x.id === numId) : null;
  if (found) {
    window.openNddtModal(found);
  }
};

window.openNddtModal = function (r) {
  if (!r) return;
  const modal = document.getElementById('nddtDetailModal');
  if (!modal) return;

  const elemCode = document.getElementById('modalNddtClassCode');
  const elemName = document.getElementById('modalNddtClassName');
  const elemInfo = document.getElementById('modalNddtInfoGrid');
  const elemCrit = document.getElementById('modalNddtCriteriaContent');

  if (elemCode) elemCode.textContent = r.ma_lop || 'Chi tiết lớp';
  if (elemName) elemName.textContent = r.ten_ct_full || r.chuong_trinh || 'Nội dung đào tạo';

  const timeStr = (r.ngay_bd_raw || '') + (r.ngay_kt_raw ? ' — ' + r.ngay_kt_raw : '');

  if (elemInfo) {
    elemInfo.innerHTML = `
      <div class="modal-item">
        <label><i class="fa-solid fa-barcode"></i> Mã Lớp Học</label>
        <span style="color: var(--brand-crimson); font-weight: 800;">${r.ma_lop || 'Chưa có mã'}</span>
      </div>
      <div class="modal-item">
        <label><i class="fa-solid fa-graduation-cap"></i> Chương Trình Đào Tạo</label>
        <span style="font-weight: 700; color: #1F2937;">${r.chuong_trinh || 'Chưa có tên'}</span>
      </div>
      <div class="modal-item">
        <label><i class="fa-solid fa-shapes"></i> Hình Thức Học</label>
        <span>${r.hinh_thuc_hoc || 'Trực tiếp'}</span>
      </div>
      <div class="modal-item">
        <label><i class="fa-solid fa-user-tie"></i> Cán Bộ Quản Lý</label>
        <span>${r.cbql || 'Chưa cập nhật'}</span>
      </div>
      <div class="modal-item">
        <label><i class="fa-regular fa-calendar-days"></i> Thời Gian Diễn Ra</label>
        <span>${timeStr || 'Chưa cập nhật'}</span>
      </div>
      <div class="modal-item">
        <label><i class="fa-solid fa-users"></i> Số Học Viên Đánh Giá</label>
        <span style="font-weight: 800; color: #0EA5E9;">${(r.tong_phieu || 0).toLocaleString()} phiếu hợp lệ</span>
      </div>
      <div class="modal-item">
        <label><i class="fa-solid fa-star"></i> Điểm TB Chung (Thang 4.0)</label>
        <span style="font-weight: 800; color: var(--brand-primary); font-size: 1.05rem;">${r.diem_tb.toFixed(2)} / 4.0</span>
      </div>
      <div class="modal-item">
        <label><i class="fa-solid fa-thumbs-up"></i> Tỷ Lệ Tích Cực (Tốt + Khá)</label>
        <span style="font-weight: 800; color: #059669; font-size: 1.05rem;">${r.ty_le_tich_cuc.toFixed(1)}%</span>
      </div>
    `;
  }

  if (elemCrit) {
    const renderCriteriaCard = (title, icon, score, posRate, n4, n3, n2, n1, total) => {
      const p4 = total > 0 ? ((n4 / total) * 100).toFixed(1) : '0.0';
      const p3 = total > 0 ? ((n3 / total) * 100).toFixed(1) : '0.0';
      const p2 = total > 0 ? ((n2 / total) * 100).toFixed(1) : '0.0';
      const p1 = total > 0 ? ((n1 / total) * 100).toFixed(1) : '0.0';

      return `
        <div class="nddt-modal-crit-card">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.75rem; flex-wrap: wrap; gap: 0.5rem;">
            <div>
              <h4 style="margin: 0; font-size: 0.95rem; font-weight: 800; color: #1F2937; display: flex; align-items: center; gap: 0.4rem;">
                <i class="fa-solid ${icon}" style="color: var(--brand-primary);"></i> ${title}
              </h4>
              <span style="font-size: 0.78rem; color: var(--text-muted);">Tổng số phản hồi: <strong>${total}</strong> phiếu</span>
            </div>
            <div style="display: flex; gap: 0.75rem; align-items: center;">
              <span style="font-size: 0.85rem; font-weight: 700; color: #0F5132; background: #ECFDF5; padding: 0.25rem 0.6rem; border-radius: var(--radius-sm);">
                Tích cực: ${posRate.toFixed(1)}%
              </span>
              <span style="font-size: 1.1rem; font-weight: 800; color: var(--brand-primary); background: #FFF1F2; padding: 0.25rem 0.65rem; border-radius: var(--radius-sm); border: 1px solid #FECDD3;">
                ${score.toFixed(2)} <span style="font-size: 0.75rem; font-weight: 600; color: var(--text-muted);">/ 4.0</span>
              </span>
            </div>
          </div>

          <div class="nddt-dist-bar-4" style="height: 14px; border-radius: 6px; overflow: hidden; display: flex; margin-bottom: 0.65rem; background: #F1F5F9;">
            <div style="width: ${p4}%; background: #0F5132;" title="Tốt: ${p4}% (${n4} phiếu)"></div>
            <div style="width: ${p3}%; background: #10B981;" title="Khá: ${p3}% (${n3} phiếu)"></div>
            <div style="width: ${p2}%; background: #D97706;" title="Bình thường: ${p2}% (${n2} phiếu)"></div>
            <div style="width: ${p1}%; background: #EF4444;" title="Hạn chế: ${p1}% (${n1} phiếu)"></div>
          </div>

          <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.5rem; text-align: center; font-size: 0.8rem;">
            <div style="background: #F8FAFC; padding: 0.35rem; border-radius: 4px; border-left: 3px solid #0F5132;">
              <span style="color: var(--text-muted); font-size: 0.72rem; display: block;">Tốt (4đ)</span>
              <strong style="color: #0F5132;">${n4}</strong> <span style="font-size: 0.7rem; color: var(--text-muted);">(${p4}%)</span>
            </div>
            <div style="background: #F8FAFC; padding: 0.35rem; border-radius: 4px; border-left: 3px solid #10B981;">
              <span style="color: var(--text-muted); font-size: 0.72rem; display: block;">Khá (3đ)</span>
              <strong style="color: #10B981;">${n3}</strong> <span style="font-size: 0.7rem; color: var(--text-muted);">(${p3}%)</span>
            </div>
            <div style="background: #F8FAFC; padding: 0.35rem; border-radius: 4px; border-left: 3px solid #D97706;">
              <span style="color: var(--text-muted); font-size: 0.72rem; display: block;">Bình thường (2đ)</span>
              <strong style="color: #D97706;">${n2}</strong> <span style="font-size: 0.7rem; color: var(--text-muted);">(${p2}%)</span>
            </div>
            <div style="background: #F8FAFC; padding: 0.35rem; border-radius: 4px; border-left: 3px solid #EF4444;">
              <span style="color: var(--text-muted); font-size: 0.72rem; display: block;">Hạn chế (1đ)</span>
              <strong style="color: #EF4444;">${n1}</strong> <span style="font-size: 0.7rem; color: var(--text-muted);">(${p1}%)</span>
            </div>
          </div>
        </div>
      `;
    };

    const tplCfg = (typeof NDDT_CRITERIA_CONFIG !== 'undefined' && NDDT_CRITERIA_CONFIG[nddtActiveTemplate])
      ? NDDT_CRITERIA_CONFIG[nddtActiveTemplate]
      : { modal1: '1. Tiêu chí 1', modal2: '2. Tiêu chí 2', modal3: '3. Tiêu chí 3' };

    elemCrit.innerHTML = `
      ${renderCriteriaCard(tplCfg.modal1, 'fa-bullseye', r.c1_score, r.c1_pos, r.c1_4, r.c1_3, r.c1_2, r.c1_1, r.c1_n)}
      ${renderCriteriaCard(tplCfg.modal2, 'fa-briefcase', r.c2_score, r.c2_pos, r.c2_4, r.c2_3, r.c2_2, r.c2_1, r.c2_n)}
      ${renderCriteriaCard(tplCfg.modal3, 'fa-laptop-code', r.c3_score, r.c3_pos, r.c3_4, r.c3_3, r.c3_2, r.c3_1, r.c3_n)}
    `;
  }

  modal.classList.add('active');
  modal.style.setProperty('display', 'flex', 'important');
  modal.style.visibility = 'visible';
  modal.style.opacity = '1';
  modal.style.pointerEvents = 'auto';
};

window.closeNddtModal = function (e) {
  if (e) {
    if (typeof e.preventDefault === 'function') e.preventDefault();
    if (typeof e.stopPropagation === 'function') e.stopPropagation();
  }
  const modal = document.getElementById('nddtDetailModal');
  if (modal) {
    modal.classList.remove('active');
    modal.style.setProperty('display', 'none', 'important');
    modal.style.visibility = 'hidden';
    modal.style.opacity = '0';
    modal.style.pointerEvents = 'none';
  }
};

window.closeNddtModalOnOverlay = function (e) {
  if (e && e.target && e.target.id === 'nddtDetailModal') {
    window.closeNddtModal(e);
  }
};


document.addEventListener('DOMContentLoaded', () => {
  // Global Chart.js high-DPI crisp rendering defaults
  if (typeof Chart !== 'undefined' && Chart.defaults) {
    if (!Chart.defaults.font) Chart.defaults.font = {};
    Chart.defaults.font.family = "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    Chart.defaults.devicePixelRatio = Math.max(window.devicePixelRatio || 1, 2);
    Chart.defaults.color = '#1E293B';
  }

  // Helper to get Today's Date in Hanoi GMT+7 timezone (YYYY-MM-DD)
  function getTodayGMT7Str() {
    try {
      const d = new Date();
      const year = d.toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh', year: 'numeric' });
      const month = d.toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh', month: '2-digit' });
      const day = d.toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh', day: '2-digit' });
      return `${year}-${month}-${day}`;
    } catch (e) {
      return new Date().toISOString().slice(0, 10);
    }
  }

  const TODAY_STR = getTodayGMT7Str();

  // ==========================================
  // UNIFIED TIME FILTER & DATE ENGINE (All Screens)
  // ==========================================

  /**
   * Normalize various date string formats (YYYY-MM-DD, YYYY/MM/DD, DD/MM/YYYY) into ISO YYYY-MM-DD.
   */
  function toIsoDateKey(val) {
    if (!val) return '';
    const str = String(val).trim();
    const isoMatch = str.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
    if (isoMatch) {
      return isoMatch[1] + '-' + isoMatch[2].padStart(2, '0') + '-' + isoMatch[3].padStart(2, '0');
    }
    const vnMatch = str.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
    if (vnMatch) {
      return vnMatch[3] + '-' + vnMatch[2].padStart(2, '0') + '-' + vnMatch[1].padStart(2, '0');
    }
    return '';
  }

  /**
   * Shift an ISO YYYY-MM-DD date string by deltaDays in UTC without DST drift.
   */
  function shiftIsoDateDays(isoStr, deltaDays) {
    const parts = toIsoDateKey(isoStr).split('-').map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return '';
    const dt = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]) + deltaDays * 86400000);
    return dt.getUTCFullYear() + '-' + String(dt.getUTCMonth() + 1).padStart(2, '0') + '-' + String(dt.getUTCDate()).padStart(2, '0');
  }

  /**
   * Extract normalized [startIso, endIso] bounds for any class/evaluation record (with endIso fallback to startIso).
   */
  function resolveItemDateBounds(item) {
    if (!item) return { startIso: '', endIso: '' };
    const isReasonableYear = (iso) => {
      if (!iso || iso.length < 4) return false;
      const yr = parseInt(iso.slice(0, 4), 10);
      return yr >= 2024 && yr <= 2027;
    };
    let startIso = toIsoDateKey(item.ngay_bd_iso || item.startDate || item.ngay_bd || item.ngay_bd_raw);
    let endIso = toIsoDateKey(item.ngay_kt_iso || item.endDate || item.ngay_kt || item.ngay_kt_raw);
    if (!isReasonableYear(startIso)) startIso = '';
    if (!isReasonableYear(endIso) || (startIso && endIso < startIso)) {
      endIso = startIso || (isReasonableYear(endIso) ? endIso : '');
    }
    return { startIso: startIso, endIso: endIso || startIso };
  }

  // --- SHARED OPTION 1 BENTO KPI & MINI-VISUAL HELPERS (ALL 7 SCREENS) ---
  function escapeKpiSvgText(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /**
   * Bucket any filtered dataset by contiguous YYYY-MM months (from endIso/startIso)
   * and compute { label, val } points strictly from real filtered items.
   */
  function buildBentoMonthlySeries(items, valueAggregator) {
    if (!Array.isArray(items) || items.length === 0) return [];
    const monthBuckets = new Map();
    items.forEach(item => {
      const bounds = resolveItemDateBounds(item);
      const iso = bounds.endIso || bounds.startIso;
      if (!iso || iso.length < 7) return;
      const ym = iso.slice(0, 7);
      if (!monthBuckets.has(ym)) monthBuckets.set(ym, []);
      monthBuckets.get(ym).push(item);
    });
    if (monthBuckets.size === 0) return [];

    const sortedYms = Array.from(monthBuckets.keys()).sort();
    const minYm = sortedYms[0];
    const maxYm = sortedYms[sortedYms.length - 1];
    const [y1, m1] = minYm.split('-').map(Number);
    const [y2, m2] = maxYm.split('-').map(Number);
    const totalMonthsSpan = (y2 - y1) * 12 + (m2 - m1) + 1;

    let keys = sortedYms;
    if (totalMonthsSpan > 1 && totalMonthsSpan <= 12) {
      keys = [];
      for (let i = 0; i < totalMonthsSpan; i++) {
        const dt = new Date(Date.UTC(y1, (m1 - 1) + i, 1));
        const ymKey = dt.getUTCFullYear() + '-' + String(dt.getUTCMonth() + 1).padStart(2, '0');
        keys.push(ymKey);
      }
    } else if (keys.length > 12) {
      keys = keys.slice(-12);
    }

    return keys.map(ym => {
      const bucket = monthBuckets.get(ym) || [];
      const mo = parseInt(ym.slice(5, 7), 10);
      const yr = ym.slice(0, 4);
      return {
        key: ym,
        label: 'Tháng ' + String(mo).padStart(2, '0') + '/' + yr,
        shortLabel: 'T' + mo,
        val: Number(valueAggregator(bucket)) || 0
      };
    });
  }

  function renderBentoBarSparklineSvg(series, accentColor, tintColors, width, height) {
    const w = width || 62;
    const h = height || 28;
    if (!Array.isArray(series) || series.length === 0) return '';
    const maxVal = Math.max(...series.map(s => Number(s.val) || 0), 0);
    const count = series.length;
    const gap = count > 8 ? 2 : (count > 5 ? 2.5 : 3.5);
    const barW = Math.max(3, Math.min(12, (w - gap * Math.max(0, count - 1)) / count));
    const totalUsedW = count * barW + Math.max(0, count - 1) * gap;
    const startX = Math.max(0, w - totalUsedW);
    let rects = '';
    series.forEach((pt, idx) => {
      const val = Number(pt.val) || 0;
      const x = (startX + idx * (barW + gap)).toFixed(1);
      let barH = 2.5;
      let fill = '#E2E8F0';
      if (maxVal > 0 && val > 0) {
        barH = Math.max(4, Math.round((val / maxVal) * (h - 3)));
        const shadeIdx = Math.min(tintColors.length - 1, Math.floor((idx / Math.max(1, count - 1)) * (tintColors.length - 1)));
        fill = (idx === count - 1) ? accentColor : tintColors[shadeIdx];
      }
      const y = (h - barH).toFixed(1);
      const rx = barW >= 6 ? 2 : 1;
      rects += '<rect x="' + x + '" y="' + y + '" width="' + barW.toFixed(1) + '" height="' + barH + '" rx="' + rx + '" fill="' + fill + '"><title>' + escapeKpiSvgText(pt.label || pt.shortLabel) + ': ' + val.toLocaleString('vi-VN') + '</title></rect>';
    });
    return '<svg class="kpi-mini-sparkline" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true">' + rects + '</svg>';
  }

  function renderBentoAreaSparklineSvg(series, strokeColor, gradId, width, height) {
    const w = width || 68;
    const h = height || 28;
    if (!Array.isArray(series) || series.length === 0) return '';
    const maxVal = Math.max(...series.map(s => Number(s.val) || 0), 0);
    if (maxVal <= 0) {
      return '<svg class="kpi-mini-sparkline" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true">' +
        '<line x1="2" y1="' + (h - 3) + '" x2="' + (w - 2) + '" y2="' + (h - 3) + '" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="3 3" />' +
        '</svg>';
    }
    const padX = 3;
    const padTop = 4;
    const padBot = 3;
    const usableW = Math.max(1, w - padX * 2);
    const usableH = Math.max(1, h - padTop - padBot);
    const coords = series.map((pt, idx) => {
      const val = Number(pt.val) || 0;
      const x = series.length === 1 ? (w / 2) : (padX + (idx / (series.length - 1)) * usableW);
      const y = (h - padBot) - ((val / maxVal) * usableH);
      return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)), label: pt.label || pt.shortLabel || '', val };
    });
    if (coords.length === 1) {
      const c = coords[0];
      return '<svg class="kpi-mini-sparkline" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true">' +
        '<line x1="4" y1="' + c.y + '" x2="' + (w - 4) + '" y2="' + c.y + '" stroke="' + strokeColor + '" stroke-width="2" stroke-linecap="round" />' +
        '<circle cx="' + c.x + '" cy="' + c.y + '" r="3.2" fill="' + strokeColor + '"><title>' + escapeKpiSvgText(c.label) + ': ' + c.val.toLocaleString('vi-VN') + '</title></circle>' +
        '</svg>';
    }
    const linePath = coords.map((c, i) => (i === 0 ? 'M ' : 'L ') + c.x + ' ' + c.y).join(' ');
    const areaPath = linePath + ' L ' + coords[coords.length - 1].x + ' ' + h + ' L ' + coords[0].x + ' ' + h + ' Z';
    const last = coords[coords.length - 1];
    const dots = coords.map(c => '<circle cx="' + c.x + '" cy="' + c.y + '" r="2.2" fill="' + strokeColor + '" fill-opacity="0"><title>' + escapeKpiSvgText(c.label) + ': ' + c.val.toLocaleString('vi-VN') + '</title></circle>').join('');
    return '<svg class="kpi-mini-sparkline" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true">' +
      '<defs><linearGradient id="' + gradId + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + strokeColor + '" stop-opacity="0.28"/><stop offset="100%" stop-color="' + strokeColor + '" stop-opacity="0.02"/></linearGradient></defs>' +
      '<path d="' + areaPath + '" fill="url(#' + gradId + ')"/>' +
      '<path d="' + linePath + '" fill="none" stroke="' + strokeColor + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="' + last.x + '" cy="' + last.y + '" r="3.2" fill="' + strokeColor + '"/>' +
      dots +
      '</svg>';
  }

  function renderBentoDonutRingHtml(percentVal, strokeColor, trackColor, innerHtml) {
    const pNum = Math.min(100, Math.max(0, Number(percentVal) || 0));
    const circ = 125.66; // 2 * PI * 20
    const offset = (circ * (1 - pNum / 100)).toFixed(1);
    return '<div class="kpi-bento-ring-wrap">' +
      '<svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">' +
      '<circle cx="26" cy="26" r="20" fill="none" stroke="' + trackColor + '" stroke-width="5.8"/>' +
      '<circle cx="26" cy="26" r="20" fill="none" stroke="' + strokeColor + '" stroke-width="5.8" stroke-linecap="round" stroke-dasharray="' + circ + '" stroke-dashoffset="' + offset + '" transform="rotate(-90 26 26)"/>' +
      '</svg>' +
      '<span class="kpi-bento-ring-text" style="color: ' + strokeColor + ';">' + innerHtml + '</span>' +
      '</div>';
  }

  // --- SHARED OPTION 1 EXECUTIVE CRISP CHART.JS HELPERS & PLUGINS ---
  function getAgChartDpr() {
    return Math.max(window.devicePixelRatio || 1, 2);
  }

  function makeAgChartGradient(colorTop, colorBottom) {
    return function (context) {
      const chart = context && context.chart;
      if (!chart || !chart.chartArea || !chart.ctx || typeof chart.ctx.createLinearGradient !== 'function') {
        return colorTop;
      }
      const { top, bottom } = chart.chartArea;
      const g = chart.ctx.createLinearGradient(0, top, 0, bottom);
      g.addColorStop(0, colorTop);
      g.addColorStop(1, colorBottom);
      return g;
    };
  }

  function getAgExecutiveTooltipBase(extraOpts) {
    return Object.assign({
      backgroundColor: 'rgba(15, 23, 42, 0.96)',
      titleColor: '#F8FAFC',
      bodyColor: '#E2E8F0',
      borderColor: 'rgba(148, 163, 184, 0.25)',
      borderWidth: 1,
      titleFont: { family: 'Plus Jakarta Sans', weight: '800', size: 12 },
      bodyFont: { family: 'Plus Jakarta Sans', weight: '600', size: 11.5 },
      padding: 11,
      cornerRadius: 8,
      usePointStyle: true,
      boxPadding: 5
    }, extraOpts || {});
  }

  const agChartCrosshairPlugin = {
    id: 'agChartCrosshair',
    afterDatasetsDraw: function (chart) {
      if (!chart || !chart.chartArea || !chart.tooltip || typeof chart.tooltip.getActiveElements !== 'function') return;
      const active = chart.tooltip.getActiveElements();
      if (!active || active.length === 0 || !active[0].element) return;
      const x = active[0].element.x;
      const { top, bottom } = chart.chartArea;
      const ctx = chart.ctx;
      if (!ctx) return;
      ctx.save();
      ctx.beginPath();
      if (typeof ctx.setLineDash === 'function') ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.25;
      ctx.strokeStyle = 'rgba(100, 116, 139, 0.5)';
      ctx.moveTo(x, top);
      ctx.lineTo(x, bottom);
      ctx.stroke();
      ctx.restore();
    }
  };

  const agChartBenchmarkPlugin = {
    id: 'agChartBenchmark',
    afterDatasetsDraw: function (chart) {
      const cfg = chart && chart.options && chart.options.plugins && chart.options.plugins.agBenchmark;
      if (!cfg || !cfg.value || !chart.chartArea || !chart.scales) return;
      const yScale = chart.scales[cfg.scaleId || 'y'];
      if (!yScale || typeof yScale.getPixelForValue !== 'function') return;
      const yPos = yScale.getPixelForValue(cfg.value);
      const { left, right, top, bottom } = chart.chartArea;
      if (yPos < top || yPos > bottom) return;
      const ctx = chart.ctx;
      if (!ctx) return;
      ctx.save();
      ctx.beginPath();
      if (typeof ctx.setLineDash === 'function') ctx.setLineDash([5, 4]);
      ctx.lineWidth = 1.3;
      ctx.strokeStyle = cfg.color || 'rgba(5, 150, 105, 0.65)';
      ctx.moveTo(left, yPos);
      ctx.lineTo(right, yPos);
      ctx.stroke();

      if (cfg.label) {
        if (typeof ctx.setLineDash === 'function') ctx.setLineDash([]);
        ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
        const tw = ctx.measureText(cfg.label).width;
        const bw = tw + 10;
        const bh = 16;
        const bx = right - bw - 4;
        const by = Math.max(top + 2, yPos - bh - 3);
        ctx.fillStyle = cfg.pillBg || 'rgba(236, 253, 245, 0.94)';
        ctx.strokeStyle = cfg.color || '#059669';
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        if (typeof ctx.roundRect === 'function') {
          ctx.roundRect(bx, by, bw, bh, 4);
        } else {
          ctx.rect(bx, by, bw, bh);
        }
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = cfg.textColor || '#0F5132';
        ctx.textBaseline = 'middle';
        ctx.fillText(cfg.label, bx + 5, by + bh / 2);
      }
      ctx.restore();
    }
  };

  /**
   * Map a named time preset into normalized [from, to] ISO date bounds.
   */
  function resolvePresetDateBounds(preset, todayIso, options) {
    const opts = options || {};
    const year = opts.year || '2026';
    const today = toIsoDateKey(todayIso) || TODAY_STR;
    if (preset === 'today' || preset === 'ongoing') return { from: today, to: today };
    if (preset === '2026' || preset === 'thisYear' || (preset === 'all' && opts.allIsYear)) {
      return { from: year + '-01-01', to: year + '-12-31' };
    }
    if (preset === 'q1') return { from: year + '-01-01', to: year + '-03-31' };
    if (preset === 'q2') return { from: year + '-04-01', to: year + '-06-30' };
    if (preset === 'q3') return { from: year + '-07-01', to: year + '-09-30' };
    if (preset === 'q4') return { from: year + '-10-01', to: year + '-12-31' };
    if (preset === 'thisWeek') {
      const p = today.split('-').map(Number);
      const dt = new Date(Date.UTC(p[0], p[1] - 1, p[2]));
      const day = dt.getUTCDay() || 7;
      return { from: shiftIsoDateDays(today, 1 - day), to: shiftIsoDateDays(today, 7 - day) };
    }
    if (preset === 'thisMonth') {
      const p = today.split('-').map(Number);
      const lastDay = new Date(Date.UTC(p[0], p[1], 0)).getUTCDate();
      const ym = today.slice(0, 7);
      return { from: ym + '-01', to: ym + '-' + String(lastDay).padStart(2, '0') };
    }
    if (preset === 'completed') return { from: year + '-01-01', to: today };
    if (preset === 'upcoming') return { from: shiftIsoDateDays(today, 1), to: year + '-12-31' };
    return { from: '', to: '' };
  }

  /**
   * Unified period/date-range filter across all screens:
   * - Period & custom date range filter strictly by Class End Date (Từ ngày <= Ngày KT <= Đến ngày).
   * - Operational 'today'/'ongoing' keeps active classes containing today (BĐ <= today <= KT); 'upcoming' keeps classes starting after today.
   */
  function matchesItemTimeFilter(item, stateObj, todayIso, options) {
    if (!stateObj) return true;
    const preset = stateObj.preset || '';
    const today = toIsoDateKey(todayIso) || TODAY_STR;
    const { startIso, endIso } = resolveItemDateBounds(item);

    if (preset === 'today' || preset === 'ongoing') {
      return !!(startIso && endIso && startIso <= today && endIso >= today);
    }
    if (preset === 'upcoming') {
      if (!startIso) return false;
      let upFrom = toIsoDateKey(stateObj.startDate);
      let upTo = toIsoDateKey(stateObj.endDate);
      if (upFrom && upTo && upFrom > upTo) { const t = upFrom; upFrom = upTo; upTo = t; }
      if (startIso <= today) return false;
      if (upFrom && endIso && endIso < upFrom) return false;
      if (upTo && endIso && endIso > upTo) return false;
      return true;
    }

    let from = toIsoDateKey(stateObj.startDate);
    let to = toIsoDateKey(stateObj.endDate);
    if (!from && !to && preset && preset !== 'all') {
      const resolved = resolvePresetDateBounds(preset, today, options);
      from = resolved.from;
      to = resolved.to;
    }
    if (from && to && from > to) {
      const tmp = from; from = to; to = tmp;
    }
    if (!from && !to) return true;
    if (!endIso) return false;
    if (from && endIso < from) return false;
    if (to && endIso > to) return false;
    return true;
  }

  function getScreenDateElements(cfg) {
    return {
      startInp: cfg.startInputId ? document.getElementById(cfg.startInputId) : null,
      endInp: cfg.endInputId ? document.getElementById(cfg.endInputId) : null,
      applyBtn: cfg.applyBtnId ? document.getElementById(cfg.applyBtnId) : null,
      clearBtn: cfg.clearBtnId ? document.getElementById(cfg.clearBtnId) : null,
      pills: cfg.pillSelector ? Array.from(document.querySelectorAll(cfg.pillSelector)) : []
    };
  }

  function syncScreenDateRangeUi(cfg) {
    if (!cfg || !cfg.stateObj) return;
    const { startInp, endInp, clearBtn, pills } = getScreenDateElements(cfg);
    if (startInp) startInp.value = cfg.stateObj.startDate || '';
    if (endInp) endInp.value = cfg.stateObj.endDate || '';
    if (clearBtn) {
      clearBtn.style.display = (cfg.stateObj.startDate || cfg.stateObj.endDate) ? 'inline-flex' : 'none';
    }
    const attrKey = cfg.pillAttr || 'preset';
    pills.forEach(p => {
      const pVal = p.dataset ? p.dataset[attrKey] : '';
      p.classList.toggle('active', !!cfg.stateObj.preset && pVal === cfg.stateObj.preset);
    });
  }

  function resetScreenDateRangeUi(cfg) {
    if (!cfg || !cfg.stateObj) return;
    cfg.stateObj.preset = 'all';
    const resolved = resolvePresetDateBounds('all', TODAY_STR, { allIsYear: !!cfg.allIsYear });
    cfg.stateObj.startDate = resolved.from;
    cfg.stateObj.endDate = resolved.to;
    syncScreenDateRangeUi(cfg);
  }

  function bindScreenDateRangeControls(cfg) {
    const { startInp, endInp, applyBtn, clearBtn, pills } = getScreenDateElements(cfg);
    const attrKey = cfg.pillAttr || 'preset';

    pills.forEach(pill => {
      pill.addEventListener('click', (e) => {
        const target = e.currentTarget || pill;
        const key = (target && target.dataset && target.dataset[attrKey]) || 'all';
        cfg.stateObj.preset = key;
        const resolved = resolvePresetDateBounds(key, TODAY_STR, { allIsYear: !!cfg.allIsYear });
        cfg.stateObj.startDate = resolved.from;
        cfg.stateObj.endDate = resolved.to;
        syncScreenDateRangeUi(cfg);
        if (typeof cfg.onApply === 'function') cfg.onApply();
      });
    });

    const handleCustomApply = () => {
      let from = startInp ? toIsoDateKey(startInp.value) : '';
      let to = endInp ? toIsoDateKey(endInp.value) : '';
      if (from && to && from > to) {
        const tmp = from; from = to; to = tmp;
        if (typeof showToast === 'function') {
          showToast('Đã tự động sắp xếp Từ ngày ≤ Đến ngày', 'info');
        }
      }
      if (!from && !to) {
        resetScreenDateRangeUi(cfg);
      } else {
        cfg.stateObj.preset = '';
        cfg.stateObj.startDate = from;
        cfg.stateObj.endDate = to;
        syncScreenDateRangeUi(cfg);
      }
      if (typeof cfg.onApply === 'function') cfg.onApply();
    };

    if (applyBtn) applyBtn.addEventListener('click', handleCustomApply);
    [startInp, endInp].forEach(inp => {
      if (!inp) return;
      inp.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter') {
          if (typeof ev.preventDefault === 'function') ev.preventDefault();
          handleCustomApply();
        }
      });
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        resetScreenDateRangeUi(cfg);
        if (typeof cfg.onApply === 'function') cfg.onApply();
      });
    }

    syncScreenDateRangeUi(cfg);
  }

  // Active View State ('overview' | 'lecturer')
  let activeView = 'overview';

  // State Management for Class Overview
  let allClasses = [];
  let filteredClasses = [];

  // State Management for Lecturer View (Phân hệ 2: Đánh giá Giảng viên)
  let allGvItems = [];
  let filteredGvItems = [];
  let gvCurrentSort = { column: 'diem_tb', dir: 'desc' };
  let gvCompareMode = 'lecturer';
  let gvRankMetric = 'gpa'; // 'gpa' | 'classes' | 'hours'
  let gvTopLimit = '15'; // '10' | '15' | '20' | '30' | 'all'

  let gvState = {
    preset: 'all',
    startDate: '',
    endDate: '',
    program: '',
    nguon: '',
    donVi: '',
    format: '',
    lecturer: '',
    ratingLevel: '',
    searchQuery: ''
  };

  // Shared Date Filter State - Default to Hôm nay (Original Behavior)
  let state = {
    preset: 'today',
    startDate: TODAY_STR,
    endDate: TODAY_STR,
    location: '',
    format: '',
    programType: '',
    status: '',
    searchQuery: ''
  };

  let currentSort = { column: 'ngay_bd', dir: 'asc' };

  // Chart Instances
  let charts = {
    classAttendance: null,
    programAttendance: null,
    location: null,
    attendanceGauge: null
  };

  let gvCharts = {
    stackedBar: null,
    comparison: null
  };

  // Securely obfuscated endpoints to protect underlying Google Sheets from direct scrapers
  const _EP_CLASS = 'aHR0cHM6Ly9zY3JpcHQuZ29vZ2xlLmNvbS9tYWNyb3Mvcy9BS2Z5Y2J4akdKam5qMTFPb2M1ZjN5VEI4U1ppMThHRDYtYUc0RHFzdUYzSTVNQXNYY2R3YTNqM194T2RfZnBscmtQeG1tTkUvZXhlYw==';
  const _EP_GV = 'aHR0cHM6Ly9kb2NzLmdvb2dsZS5jb20vc3ByZWFkc2hlZXRzL2QvMWtMbVM1YzdNdU5aWUhFN19BOUdSV3dKZ3hMNVowNWstck1KbC1CczBUZkUvZXhwb3J0P2Zvcm1hdD1jc3YmZ2lkPTE5MDM4NDcyNTE=';

  function safeDecode(str) {
    try {
      if (typeof window !== 'undefined' && typeof window.atob === 'function') {
        return window.atob(str);
      }
      if (typeof atob === 'function') return atob(str);
      if (typeof Buffer !== 'undefined') return Buffer.from(str, 'base64').toString('utf-8');
    } catch (e) { }
    return '';
  }

  function getDefaultClassUrl() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_URL);
      if (stored && stored.includes('1POvv')) {
        return stored;
      }
      // Prefer direct CSV export (proxy URL may return 404)
      return safeDecode(_EP_CLASS_DIRECT) || safeDecode(_EP_CLASS);
    } catch (e) {
      return safeDecode(_EP_CLASS_DIRECT) || safeDecode(_EP_CLASS);
    }
  }

  function getDefaultGvUrl() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_GV_URL);
      if (stored && stored.includes('1kLmS5c7MuNZYHE7') && stored.includes('1903847251')) {
        return stored;
      }
      return safeDecode(_EP_GV);
    } catch (e) {
      return safeDecode(_EP_GV);
    }
  }

  const STORAGE_KEY_URL = 'dashboard_google_sheet_url';
  const STORAGE_KEY_DATA = 'dashboard_synced_data';
  const STORAGE_KEY_GV_URL = 'dashboard_google_sheet_gv_url_v3';
  const STORAGE_KEY_GV_DATA = 'dashboard_synced_gv_data_v3';

  // State Management for Content Evaluation (Screen 2: Nội dung đào tạo)
  let nddtActiveTemplate = 'new'; // 'new' (Mẫu mới - 135 lớp) | 'old' (Mẫu cũ - 155 lớp)
  let nddtNewItems = [];
  let nddtOldItems = [];
  let allNddtItems = [];
  let filteredNddtItems = [];

  const NDDT_CRITERIA_CONFIG = {
    new: {
      name: 'Mẫu mới (Hiện hành)',
      short1: '1. Phù hợp vị trí:',
      short2: '2. Tính thực tiễn:',
      short3: '3. Khả năng áp dụng:',
      chartLabels: ['1. Phù hợp vị trí CV', '2. Tính thực tiễn', '3. Áp dụng kiến thức'],
      th1: 'TC1: PHÙ HỢP',
      th2: 'TC2: THỰC TIỄN',
      th3: 'TC3: ÁP DỤNG',
      modal1: '1. Phù hợp vị trí công việc & mục tiêu học tập',
      modal2: '2. Tính thực tiễn sát với yêu cầu công việc',
      modal3: '3. Khả năng áp dụng kiến thức vào thực tế'
    },
    old: {
      name: 'Mẫu cũ',
      short1: '1. Đáp ứng mong muốn:',
      short2: '2. Liên quan công việc:',
      short3: '3. Ứng dụng thực tế:',
      chartLabels: ['1. Đáp ứng mong muốn', '2. Liên quan công việc', '3. Ứng dụng thực tế'],
      th1: 'TC1: MONG MUỐN',
      th2: 'TC2: CÔNG VIỆC',
      th3: 'TC3: ỨNG DỤNG',
      modal1: '1. Nội dung đáp ứng mong muốn của học viên',
      modal2: '2. Nội dung liên quan trực tiếp đến công việc',
      modal3: '3. Khả năng ứng dụng kiến thức vào thực tế'
    }
  };
  let nddtCurrentSort = { column: 'ngay_bd', dir: 'desc' };
  let nddtState = {
    preset: 'all',
    startDate: '',
    endDate: '',
    program: '',
    format: '',
    cbql: '',
    ratingLevel: '',
    searchQuery: '',
    comparisonView: 'program'
  };

  let nddtCharts = {
    stackedBar: null,
    comparison: null
  };

  // PPHTDT (Phương pháp & Hình thức đào tạo) Module State
  let allPphtdtItems = [];
  let filteredPphtdtItems = [];
  let pphtdtCurrentSort = { column: 'ngay_bd', dir: 'desc' };
  let pphtdtState = {
    preset: 'all',
    startDate: '',
    endDate: '',
    program: '',
    format: '',
    cbql: '',
    ratingLevel: '',
    searchQuery: '',
    comparisonView: 'program'
  };
  let pphtdtCharts = {
    stackedBar: null,
    comparison: null
  };

  // CSVC (Công tác tổ chức & Cơ sở vật chất) Module State
  let allCsvcItems = [];
  let filteredCsvcItems = [];
  let csvcCurrentSort = { column: 'ma_lop', dir: 'asc' };
  let csvcCompareMode = 'location';
  let csvcRankMetric = 'gpa'; // 'gpa' | 'classes' | 'votes'
  let csvcTopLimit = 'all'; // 'all' | '10' | '15' | '20'
  let csvcState = {
    preset: 'all',
    startDate: '',
    endDate: '',
    program: '',
    location: '',
    format: '',
    cbql: '',
    ratingLevel: '',
    searchQuery: ''
  };
  let csvcCharts = {
    stackedBar: null,
    comparison: null
  };

  // DGC (Đánh giá chung) Module State
  let allDgcItems = [];
  let filteredDgcItems = [];
  let dgcCurrentSort = { column: 'ngay_bd', dir: 'desc' };
  let dgcCompareMode = 'class'; // 'class' | 'program'
  let dgcRankMetric = 'avg'; // 'avg' | 'kt' | 'kn' | 'votes'
  let dgcTopLimit = '15'; // '10' | '15' | '20' | '30' | 'all'
  let dgcState = {
    preset: 'all',
    startDate: '',
    endDate: '',
    program: '',
    format: '',
    cbql: '',
    ratingLevel: '',
    searchQuery: ''
  };
  let dgcCharts = {
    stackedBar: null,
    comparison: null
  };

  // Securely obfuscated endpoints (Direct Google Sheet CSV Exports with exact gid):
  const _EP_CLASS_DIRECT = 'aHR0cHM6Ly9kb2NzLmdvb2dsZS5jb20vc3ByZWFkc2hlZXRzL2QvMVBPdnYtYlZaTXZLeVhpaS0zUnhiOVdBWTY3czkzeEF3eER3Q19wZUEwMW8vZXhwb3J0P2Zvcm1hdD1jc3YmZ2lkPTA=';
  const _EP_NDDT = 'aHR0cHM6Ly9kb2NzLmdvb2dsZS5jb20vc3ByZWFkc2hlZXRzL2QvMWtMbVM1YzdNdU5aWUhFN19BOUdSV3dKZ3hMNVowNWstck1KbC1CczBUZkUvZXhwb3J0P2Zvcm1hdD1jc3YmZ2lkPTA=';
  const _EP_NDDT_OLD = 'aHR0cHM6Ly9kb2NzLmdvb2dsZS5jb20vc3ByZWFkc2hlZXRzL2QvMTNKVS03bkxHVHB0MWNlb1RKNHJDeWs3V01lVWFnUV8yY1h3VURfaVA1NUUvZXhwb3J0P2Zvcm1hdD1jc3YmZ2lkPTA=';
  const STORAGE_KEY_NDDT_URL = 'dashboard_google_sheet_nddt_url_v3';
  const STORAGE_KEY_NDDT_DATA = 'dashboard_synced_nddt_data_v3';
  const STORAGE_KEY_NDDT_OLD_DATA = 'dashboard_synced_nddt_old_data_v3';
  const _EP_PPHTDT_DIRECT = 'aHR0cHM6Ly9kb2NzLmdvb2dsZS5jb20vc3ByZWFkc2hlZXRzL2QvMWtMbVM1YzdNdU5aWUhFN19BOUdSV3dKZ3hMNVowNWstck1KbC1CczBUZkUvZXhwb3J0P2Zvcm1hdD1jc3YmZ2lkPTE0ODc5MjAxOTM=';
  const _EP_PPHTDT = _EP_PPHTDT_DIRECT;
  const STORAGE_KEY_PPHTDT_URL = 'dashboard_google_sheet_pphtdt_url_v3';
  const STORAGE_KEY_PPHTDT_DATA = 'dashboard_synced_pphtdt_data_v3';
  const _EP_CSVC_DIRECT = 'aHR0cHM6Ly9kb2NzLmdvb2dsZS5jb20vc3ByZWFkc2hlZXRzL2QvMWtMbVM1YzdNdU5aWUhFN19BOUdSV3dKZ3hMNVowNWstck1KbC1CczBUZkUvZXhwb3J0P2Zvcm1hdD1jc3YmZ2lkPTE2Nzk2ODE5MzU=';
  const _EP_CSVC = _EP_CSVC_DIRECT;
  const STORAGE_KEY_CSVC_URL = 'dashboard_google_sheet_csvc_url_v3';
  const STORAGE_KEY_CSVC_DATA = 'dashboard_synced_csvc_data_v3';
  const _EP_DGC_DIRECT = 'aHR0cHM6Ly9kb2NzLmdvb2dsZS5jb20vc3ByZWFkc2hlZXRzL2QvMWtMbVM1YzdNdU5aWUhFN19BOUdSV3dKZ3hMNVowNWstck1KbC1CczBUZkUvZXhwb3J0P2Zvcm1hdD1jc3YmZ2lkPTE5NDY4NjY2Ng==';
  const _EP_DGC = _EP_DGC_DIRECT;
  const STORAGE_KEY_DGC_URL = 'dashboard_google_sheet_dgc_url_v1';
  const STORAGE_KEY_DGC_DATA = 'dashboard_synced_dgc_data_v1';

  function getDefaultDgcUrl() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_DGC_URL);
      if (stored && stored.includes('1kLmS5c7MuNZYHE7') && stored.includes('194686666')) {
        return stored;
      }
      return safeDecode(_EP_DGC);
    } catch (e) {
      return safeDecode(_EP_DGC);
    }
  }

  function getDefaultCsvcUrl() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_CSVC_URL);
      if (stored && stored.includes('1kLmS5c7MuNZYHE7') && stored.includes('1679681935')) {
        return stored;
      }
      return safeDecode(_EP_CSVC);
    } catch (e) {
      return safeDecode(_EP_CSVC);
    }
  }

  function getDefaultPphtdtUrl() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_PPHTDT_URL);
      if (stored && stored.includes('1kLmS5c7MuNZYHE7') && stored.includes('1487920193')) {
        return stored;
      }
      return safeDecode(_EP_PPHTDT);
    } catch (e) {
      return safeDecode(_EP_PPHTDT);
    }
  }

  function getDefaultNddtOldUrl() {
    try {
      return safeDecode(_EP_NDDT_OLD);
    } catch (e) {
      return safeDecode(_EP_NDDT_OLD);
    }
  }

  function getDefaultNddtUrl() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_NDDT_URL);
      if (stored && stored.includes('1kLmS5c7MuNZYHE7')) {
        return stored;
      }
      return safeDecode(_EP_NDDT);
    } catch (e) {
      return safeDecode(_EP_NDDT);
    }
  }

  const MANUAL_PROGRAM_NAMES = {
    'TD32': 'Bồi dưỡng tín dụng dành cho CBTD thực hiện nhiệm vụ khách hàng cá nhân',
    'TD33': 'Bồi dưỡng tín dụng dành cho CBTD thực hiện nhiệm vụ khách hàng doanh nghiệp',
    'TD34': 'Quản lý rủi ro tín dụng và xử lý nợ có vấn đề',
    'TD35': 'Thẩm định dự án đầu tư nâng cao',
    'TD15': 'Phân tích tài chính doanh nghiệp trong hoạt động cấp tín dụng',
    'TC04': 'Nghiệp vụ kế toán ngân hàng và thanh toán trong nước',
    'TC07': 'Bồi dưỡng nghiệp vụ kiểm ngân và an toàn kho quỹ',
    'KT07': 'Kiểm tra, giám sát nội bộ trong hoạt động ngân hàng',
    'PC05': 'Pháp chế ngân hàng và phòng chống rửa tiền (AML/KYC)',
    'QL14': 'Nâng cao năng lực lãnh đạo và quản trị điều hành cấp Chi nhánh',
    'NS05': 'Kỹ năng giao tiếp, chăm sóc khách hàng và văn hóa doanh nghiệp Agribank',
    'CNTT15': 'An toàn thông tin mạng và chuyển đổi số trong ngân hàng'
  };

  // Unified class key normalization + canonical cross-sheet alias resolution
  const CLASS_KEY_ALIAS_MAP = {
    'PTCSKHDN26': 'PTCS26(KHDN)',
    'PTĐTKHDN26': 'PTĐT26(KHDN)',
    'RRTY2026': 'RRTY26',
    'RRIRB26': 'RRIRB',
    'IFRS26': 'IFRS1626',
    'ATBM': 'ATBM26'
  };

  function normalizeReportClassKey(str) {
    if (!str) return '';
    const cleaned = str.replace(/[\s\-_/.,]/g, '').toUpperCase();
    return CLASS_KEY_ALIAS_MAP[cleaned] || cleaned;
  }

  // Standardize class code format across all modules (e.g. 'QHTĐV/26-03 HP1' -> 'QHTĐV/26-03-HP1')
  function normalizeClassCode(c) {
    if (!c) return '';
    return c.toString().trim()
      .replace(/\s*\/\s*/g, '/')
      .replace(/\s*-\s*/g, '-')
      .replace(/\s+(HP\d+|P\d+)/gi, '-$1')
      .replace(/\s{2,}/g, ' ');
  }

  // Deduplicate CSVC survey class items, prioritizing complete evaluations
  function deduplicateCsvcItems(rawItems) {
    if (!Array.isArray(rawItems) || rawItems.length === 0) return [];
    const map = new Map();

    rawItems.forEach(item => {
      if (!item) return;
      const cleanCode = normalizeClassCode(item.ma_lop);
      item.ma_lop = cleanCode;

      // Unique survey cohort key by class code + format + location
      const normKey = cleanCode.toLowerCase() + '__' +
        (item.hinh_thuc_hoc || '').toLowerCase().trim() + '__' +
        (item.dia_diem || '').toLowerCase().trim();

      if (!map.has(normKey)) {
        map.set(normKey, item);
      } else {
        const ex = map.get(normKey);
        const itemHasCttc = item.cttc_score !== null && (item.cttc_tot || 0) > 0;
        const exHasCttc = ex.cttc_score !== null && (ex.cttc_tot || 0) > 0;

        if (itemHasCttc && !exHasCttc) {
          map.set(normKey, item);
        } else if (!itemHasCttc && exHasCttc) {
          // Keep existing complete record
        } else {
          if ((item.total_crit_votes || item.tong_phieu || 0) > (ex.total_crit_votes || ex.tong_phieu || 0)) {
            map.set(normKey, item);
          }
        }
      }
    });

    const result = Array.from(map.values());
    result.forEach((it, idx) => {
      it.id = idx + 1;
    });
    return result;
  }

  function normalizeAllModuleData() {
    const progMap = new Map(Object.entries(MANUAL_PROGRAM_NAMES));
    const classFullMap = new Map();
    const classInfoMap = new Map();

    // 1. Collect program full names and class metadata from all available sources (using canonical class keys)
    if (Array.isArray(allClasses)) {
      allClasses.forEach(c => {
        const mct = (c.ma_ct || '').trim();
        const tct = (c.ten_ct || '').trim();
        const mlKey = normalizeReportClassKey(c.ma_lop || '');
        if (mct && tct && tct !== mct) progMap.set(mct, tct);
        if (mlKey && tct) classFullMap.set(mlKey, tct);
        if (mlKey) {
          const ex = classInfoMap.get(mlKey) || {};
          if (!ex.cbql && (c.can_bo_ql || c.cbql)) ex.cbql = c.can_bo_ql || c.cbql;
          if (!ex.dia_diem && c.dia_diem) ex.dia_diem = c.dia_diem;
          if (!ex.hv_thuc_te && c.hv_thuc_te) ex.hv_thuc_te = Number(c.hv_thuc_te) || 0;
          if (!ex.ten_ct_full && tct) ex.ten_ct_full = tct;
          if (!ex.ngay_bd && c.ngay_bd) ex.ngay_bd = c.ngay_bd;
          if (!ex.ngay_kt && c.ngay_kt) ex.ngay_kt = c.ngay_kt;
          if (!ex.ngay_bd_raw && c.ngay_bd_raw) ex.ngay_bd_raw = c.ngay_bd_raw;
          if (!ex.ngay_kt_raw && c.ngay_kt_raw) ex.ngay_kt_raw = c.ngay_kt_raw;
          classInfoMap.set(mlKey, ex);
        }
      });
    }

    const collectFromEvalList = (list) => {
      if (!Array.isArray(list)) return;
      list.forEach(item => {
        if (!item) return;
        const ct = (item.chuong_trinh || '').trim();
        const full = (item.ten_ct_full || '').trim();
        const mlKey = normalizeReportClassKey(item.ma_lop || '');
        if (ct && full && full !== ct) progMap.set(ct, full);
        if (mlKey && full && full !== ct && !classFullMap.has(mlKey)) classFullMap.set(mlKey, full);
        if (mlKey) {
          const ex = classInfoMap.get(mlKey) || {};
          if (!ex.cbql && item.cbql) ex.cbql = item.cbql;
          if (!ex.dia_diem && item.dia_diem) ex.dia_diem = item.dia_diem;
          if (!ex.hv_thuc_te && item.hv_thuc_te) ex.hv_thuc_te = Number(item.hv_thuc_te) || 0;
          if (!ex.ten_ct_full && full) ex.ten_ct_full = full;
          classInfoMap.set(mlKey, ex);
        }
      });
    };

    if (typeof RAW_GV_DATA !== 'undefined') collectFromEvalList(RAW_GV_DATA);
    if (typeof RAW_PPHTDT_DATA !== 'undefined') collectFromEvalList(RAW_PPHTDT_DATA);
    if (typeof RAW_CSVC_DATA !== 'undefined') collectFromEvalList(RAW_CSVC_DATA);
    if (typeof RAW_DGC_DATA !== 'undefined') collectFromEvalList(RAW_DGC_DATA);
    collectFromEvalList(allGvItems);
    collectFromEvalList(allPphtdtItems);
    collectFromEvalList(allCsvcItems);
    collectFromEvalList(allDgcItems);
    collectFromEvalList(nddtNewItems);
    collectFromEvalList(nddtOldItems);

    // 2. Collect hybrid classes (classes that have both direct and online rows)
    const directClasses = new Set();
    const recordDirectPresence = (list) => {
      if (!Array.isArray(list)) return;
      list.forEach(item => {
        if (!item || !item.ma_lop) return;
        const mlKey = normalizeReportClassKey(item.ma_lop);
        const fmt = (item.hinh_thuc_hoc || item.hinh_thuc_dt || '').toLowerCase();
        if (fmt.includes('tiếp') && !fmt.includes('tuyến') && !fmt.includes('kết hợp')) {
          if (mlKey) directClasses.add(mlKey);
        }
      });
    };

    recordDirectPresence(allClasses);
    recordDirectPresence(nddtNewItems);
    recordDirectPresence(nddtOldItems);
    recordDirectPresence(allPphtdtItems);
    recordDirectPresence(allCsvcItems);
    recordDirectPresence(allGvItems);
    recordDirectPresence(allDgcItems);

    const normalizeFormatVal = (rawFmt, maLop) => {
      const f = (rawFmt || 'Trực tiếp').trim();
      const lower = f.toLowerCase();
      if (lower.includes('kết hợp') || (lower.includes('tiếp') && lower.includes('tuyến'))) {
        return 'Trực tiếp kết hợp Trực tuyến';
      }
      if (lower.includes('tuyến') || lower.includes('polycom') || lower.includes('online')) {
        const mlKey = normalizeReportClassKey(maLop || '');
        if (mlKey && directClasses.has(mlKey)) {
          return 'Trực tiếp kết hợp Trực tuyến';
        }
        return 'Trực tuyến';
      }
      return 'Trực tiếp';
    };

    const isReasonableYearIso = (iso) => {
      if (!iso || iso.length < 4) return false;
      const yr = parseInt(iso.slice(0, 4), 10);
      return yr >= 2024 && yr <= 2026;
    };

    const repairItemDates = (item, mlKey) => {
      const info = classInfoMap.get(mlKey);
      const rawBd = item.ngay_bd_raw || (info && info.ngay_bd_raw) || '';
      const rawKt = item.ngay_kt_raw || (info && info.ngay_kt_raw) || '';
      let sIso = toIsoDateKey(item.ngay_bd_iso || item.ngay_bd || rawBd);
      let eIso = toIsoDateKey(item.ngay_kt_iso || item.ngay_kt || rawKt);

      if (!isReasonableYearIso(sIso) && info && isReasonableYearIso(toIsoDateKey(info.ngay_bd || info.ngay_bd_raw))) {
        sIso = toIsoDateKey(info.ngay_bd || info.ngay_bd_raw);
        if (info.ngay_bd_raw) item.ngay_bd_raw = info.ngay_bd_raw;
      }
      if (!isReasonableYearIso(eIso) || (sIso && eIso < sIso)) {
        const infoKtIso = info ? toIsoDateKey(info.ngay_kt || info.ngay_kt_raw) : '';
        if (isReasonableYearIso(infoKtIso)) {
          eIso = infoKtIso;
          if (info.ngay_kt_raw) item.ngay_kt_raw = info.ngay_kt_raw;
          if (!item.ngay_kt || item.ngay_kt.includes('/')) item.ngay_kt = info.ngay_kt_raw || eIso;
        } else if (isReasonableYearIso(sIso)) {
          eIso = sIso;
        }
      }
      return { sIso, eIso };
    };

    const normalizeList = (list, type) => {
      if (!Array.isArray(list)) return;
      list.forEach((item, idx) => {
        if (!item) return;
        if (!item.id) item.id = idx + 1;
        item.ma_lop = normalizeClassCode(item.ma_lop);
        const ml = (item.ma_lop || '').trim();
        const mlKey = normalizeReportClassKey(ml);
        const ct = (item.chuong_trinh || '').trim();

        if (!item.ten_ct_full || item.ten_ct_full === ct) {
          item.ten_ct_full = classFullMap.get(mlKey) || progMap.get(ct) || item.ten_ct_full || ct || ml || 'Chương trình đào tạo';
        }

        item.hinh_thuc_hoc = normalizeFormatVal(item.hinh_thuc_hoc, ml);
        const { sIso, eIso } = repairItemDates(item, mlKey);

        if (type === 'csvc') {
          if (typeof item.tong_phieu !== 'number') {
            item.tong_phieu = Number(item.so_phieu) || 0;
          }
          if (sIso) item.ngay_bd = sIso;
          else if (!item.ngay_bd && item.ngay_bd_raw) item.ngay_bd = parseDateStrISO(item.ngay_bd_raw);
          if (eIso) item.ngay_kt = eIso;
          else if (!item.ngay_kt && item.ngay_kt_raw) item.ngay_kt = parseDateStrISO(item.ngay_kt_raw);
        } else if (type === 'gv') {
          item.ngay_bd_iso = sIso || parseDateStrISO(item.ngay_bd);
          item.ngay_kt_iso = eIso || parseDateStrISO(item.ngay_kt) || item.ngay_bd_iso;
          item.diem_ktcm = Number(item.diem_ktcm) || 0;
          item.diem_knsp = Number(item.diem_knsp) || 0;
          item.diem_tdtp = Number(item.diem_tdtp) || 0;
          item.diem_tb = Number(item.diem_tb) || 0;
          item.tong_phieu = Number(item.tong_phieu) || 0;
          item.so_tiet = Number(item.so_tiet) || 0;
        } else if (type === 'dgc') {
          if (sIso) item.ngay_bd = sIso;
          else if (!item.ngay_bd && item.ngay_bd_raw) item.ngay_bd = parseDateStrISO(item.ngay_bd_raw);
          if (eIso) item.ngay_kt = eIso;
          else if (!item.ngay_kt && item.ngay_kt_raw) item.ngay_kt = parseDateStrISO(item.ngay_kt_raw);
          item.diem_kt = Number(item.diem_kt) || 0;
          item.diem_kn = Number(item.diem_kn) || 0;
          item.diem_tb = Number(item.diem_tb) || 0;
          item.tong_phieu_kt = Number(item.tong_phieu_kt) || 0;
          item.tong_phieu_kn = Number(item.tong_phieu_kn) || 0;
          item.tong_phieu = Number(item.tong_phieu) || Math.max(item.tong_phieu_kt, item.tong_phieu_kn) || 0;
          item.ty_le_tich_cuc_kt = Number(item.ty_le_tich_cuc_kt) || 0;
          item.ty_le_tich_cuc_kn = Number(item.ty_le_tich_cuc_kn) || 0;
          item.ty_le_tich_cuc_tb = Number(item.ty_le_tich_cuc_tb) || 0;
          item.c5_kt = Number(item.c5_kt) || 0;
          item.c4_kt = Number(item.c4_kt) || 0;
          item.c3_kt = Number(item.c3_kt) || 0;
          item.c2_kt = Number(item.c2_kt) || 0;
          item.c1_kt = Number(item.c1_kt) || 0;
          item.c5_kn = Number(item.c5_kn) || 0;
          item.c4_kn = Number(item.c4_kn) || 0;
          item.c3_kn = Number(item.c3_kn) || 0;
          item.c2_kn = Number(item.c2_kn) || 0;
          item.c1_kn = Number(item.c1_kn) || 0;

          const info = classInfoMap.get(mlKey);
          if (info) {
            if (!item.cbql && info.cbql) item.cbql = info.cbql;
            if (!item.dia_diem && info.dia_diem) item.dia_diem = info.dia_diem;
            if (!item.hv_thuc_te && info.hv_thuc_te) item.hv_thuc_te = info.hv_thuc_te;
          }
        } else {
          if (sIso) item.ngay_bd = sIso;
          else if (!item.ngay_bd && item.ngay_bd_raw) item.ngay_bd = parseDateStrISO(item.ngay_bd_raw);
          if (eIso) item.ngay_kt = eIso;
          else if (!item.ngay_kt && item.ngay_kt_raw) item.ngay_kt = parseDateStrISO(item.ngay_kt_raw);
          item.diem_tb = Number(item.diem_tb) || 0;
          item.ty_le_tich_cuc = Number(item.ty_le_tich_cuc) || 0;
          item.tong_phieu = Number(item.tong_phieu) || 0;
        }
      });
    };

    normalizeList(nddtNewItems, 'nddt');
    normalizeList(nddtOldItems, 'nddt');
    normalizeList(allPphtdtItems, 'pphtdt');
    normalizeList(allCsvcItems, 'csvc');
    normalizeList(allGvItems, 'gv');
    normalizeList(allDgcItems, 'dgc');

    // Deduplicate allCsvcItems and sync back to window and localStorage
    allCsvcItems = deduplicateCsvcItems(allCsvcItems);
    window.allCsvcItems = allCsvcItems;
    try {
      localStorage.setItem(STORAGE_KEY_CSVC_DATA, JSON.stringify(allCsvcItems));
    } catch (e) { }
  }

  let isClassSyncing = false;
  let isDgcSyncing = false;
  let isGvSyncing = false;
  let isNddtSyncing = false;
  let isNddtOldSyncing = false;
  let isPphtdtSyncing = false;
  let isCsvcSyncing = false;

  // Helper to re-render whichever report or screen is currently active after fresh data arrives
  function refreshActiveReportViews() {
    try {
      normalizeAllModuleData();
      updateBookmarkBadges();

      // Refresh Report Dropdowns & Current Report View
      if (typeof populateReportProgramDropdown === 'function') populateReportProgramDropdown();
      if (typeof populateReportClassDropdown === 'function') populateReportClassDropdown();
      if (typeof populateTimeReportDropdowns === 'function') populateTimeReportDropdowns();

      if (typeof reportState !== 'undefined' && reportState) {
        if (reportState.mode === 'program' && reportState.selectedProgram) {
          if (typeof loadProgramReport === 'function') loadProgramReport(reportState.selectedProgram);
        } else if (reportState.mode === 'class' && reportState.selectedClass) {
          if (typeof loadClassReport === 'function') loadClassReport(reportState.selectedClass);
        } else if (reportState.mode === 'time' && typeof loadTimeReport === 'function') {
          loadTimeReport();
        }
      }

      // Refresh other active views
      if (activeView === 'overview' && typeof applyFilters === 'function') applyFilters();
      else if (activeView === 'content' && typeof applyNddtFilters === 'function') applyNddtFilters();
      else if (activeView === 'pphtdt' && typeof applyPphtdtFilters === 'function') applyPphtdtFilters();
      else if (activeView === 'csvc' && typeof applyCsvcFilters === 'function') applyCsvcFilters();
      else if (activeView === 'gv' && typeof applyGvFilters === 'function') applyGvFilters();
      else if (activeView === 'dgc' && typeof applyDgcFilters === 'function') applyDgcFilters();
    } catch (e) {
      console.warn("Error refreshing active views after sync:", e);
    }
  }

  // Unified sync runner for all 7 Google Sheets
  async function syncAllModulesData(options = {}) {
    const isSilent = Boolean(options.silent);
    try {
      await Promise.allSettled([
        syncGoogleSheetData(getDefaultClassUrl(), options),
        syncGvGoogleSheetData(getDefaultGvUrl(), options),
        syncNddtGoogleSheetData(getDefaultNddtUrl(), options),
        syncNddtOldGoogleSheetData(getDefaultNddtOldUrl(), options),
        syncPphtdtGoogleSheetData(getDefaultPphtdtUrl(), options),
        syncCsvcGoogleSheetData(getDefaultCsvcUrl(), options),
        syncDgcGoogleSheetData(getDefaultDgcUrl(), options)
      ]);
    } catch (e) {
      console.warn("syncAllModulesData error:", e);
    } finally {
      refreshActiveReportViews();
      if (!isSilent && typeof showToast === 'function') {
        showToast('Toàn bộ dữ liệu 7 phân hệ đã được đồng bộ mới nhất từ Google Sheets!', 'success');
      }
    }
  }
  window.syncAllModulesData = syncAllModulesData;
  window.refreshActiveReportViews = refreshActiveReportViews;

  // 1. Initialize Application
  initApp();

  async function initApp() {
    // Purge legacy unversioned / corrupted localStorage keys from older builds
    try {
      [
        'dashboard_synced_gv_data',
        'dashboard_synced_nddt_data',
        'dashboard_synced_nddt_old_data',
        'dashboard_synced_pphtdt_data',
        'dashboard_synced_csvc_data',
        'dashboard_google_sheet_gv_url',
        'dashboard_google_sheet_nddt_url',
        'dashboard_google_sheet_pphtdt_url',
        'dashboard_google_sheet_csvc_url'
      ].forEach(k => localStorage.removeItem(k));
    } catch (e) { }

    let loadedClasses = null;
    let loadedGvItems = null;

    // Load Class Data
    try {
      const savedDataStr = localStorage.getItem(STORAGE_KEY_DATA);
      if (savedDataStr) {
        const parsed = JSON.parse(savedDataStr);
        if (Array.isArray(parsed) && parsed.length > 0 && parsed[0].ma_ct !== undefined) {
          loadedClasses = parsed;
        }
      }
    } catch (e) {
      console.warn("Could not read localStorage class data:", e);
    }

    if (!loadedClasses && typeof RAW_DATA !== 'undefined' && Array.isArray(RAW_DATA)) {
      loadedClasses = RAW_DATA;
    }

    if (loadedClasses) {
      allClasses = loadedClasses.filter(item => item.is_class);
      window.allClasses = allClasses;
    }

    // Load Lecturer Data (with schema check)
    try {
      const savedGvStr = localStorage.getItem(STORAGE_KEY_GV_DATA);
      if (savedGvStr) {
        const parsedGv = JSON.parse(savedGvStr);
        if (Array.isArray(parsedGv) && parsedGv.length > 0 && parsedGv[0].ten_gv && typeof parsedGv[0].diem_tb === 'number' && typeof parsedGv[0].ten_ct_full === 'string') {
          loadedGvItems = parsedGv;
        }
      }
    } catch (e) {
      console.warn("Could not read localStorage gv data:", e);
    }

    if (!loadedGvItems && typeof RAW_GV_DATA !== 'undefined' && Array.isArray(RAW_GV_DATA)) {
      loadedGvItems = RAW_GV_DATA;
    }

    allGvItems = loadedGvItems || [];
    window.allGvItems = allGvItems;

    // Load NDDT Data (Content Evaluation: Mẫu mới & Mẫu cũ)
    let loadedNewItems = null;
    try {
      const savedNddtStr = localStorage.getItem(STORAGE_KEY_NDDT_DATA);
      if (savedNddtStr) {
        const parsed = JSON.parse(savedNddtStr);
        if (Array.isArray(parsed) && parsed.length > 0 && parsed[0].ma_lop && typeof parsed[0].c3_score === 'number') {
          loadedNewItems = parsed;
        }
      }
    } catch (e) { }
    if (!loadedNewItems && typeof RAW_NDDT_DATA !== 'undefined' && Array.isArray(RAW_NDDT_DATA)) {
      loadedNewItems = RAW_NDDT_DATA;
    }
    nddtNewItems = loadedNewItems || [];

    let loadedOldItems = null;
    try {
      const savedOldStr = localStorage.getItem(STORAGE_KEY_NDDT_OLD_DATA);
      if (savedOldStr) {
        const parsedOld = JSON.parse(savedOldStr);
        if (Array.isArray(parsedOld) && parsedOld.length > 0 && parsedOld[0].ma_lop && typeof parsedOld[0].c3_score === 'number') {
          loadedOldItems = parsedOld;
        }
      }
    } catch (e) { }
    if (!loadedOldItems && typeof RAW_NDDT_OLD_DATA !== 'undefined' && Array.isArray(RAW_NDDT_OLD_DATA)) {
      loadedOldItems = RAW_NDDT_OLD_DATA;
    }
    nddtOldItems = loadedOldItems || [];

    allNddtItems = (nddtActiveTemplate === 'old' ? nddtOldItems : nddtNewItems);
    window.allNddtItems = allNddtItems;

    // Load PPHTDT Data
    let loadedPphtdtItems = null;
    try {
      const savedPphtdtStr = localStorage.getItem(STORAGE_KEY_PPHTDT_DATA);
      if (savedPphtdtStr) {
        const parsed = JSON.parse(savedPphtdtStr);
        if (Array.isArray(parsed) && parsed.length > 0 && parsed[0].ma_lop && typeof parsed[0].c2_score === 'number' && parsed[0].c3_score === undefined) {
          loadedPphtdtItems = parsed;
        }
      }
    } catch (e) { }
    if (!loadedPphtdtItems && typeof RAW_PPHTDT_DATA !== 'undefined' && Array.isArray(RAW_PPHTDT_DATA)) {
      loadedPphtdtItems = RAW_PPHTDT_DATA;
    }
    allPphtdtItems = loadedPphtdtItems || [];
    window.allPphtdtItems = allPphtdtItems;

    // Load CSVC Data (Công tác tổ chức & Cơ sở vật chất)
    let loadedCsvcItems = null;
    try {
      const savedCsvcStr = localStorage.getItem(STORAGE_KEY_CSVC_DATA);
      if (savedCsvcStr) {
        const parsed = JSON.parse(savedCsvcStr);
        if (Array.isArray(parsed) && parsed.length > 0 && parsed[0].ma_lop && typeof parsed[0].dia_diem === 'string' && ('cttc_score' in parsed[0])) {
          loadedCsvcItems = parsed;
        }
      }
    } catch (e) { }
    if (!loadedCsvcItems && typeof RAW_CSVC_DATA !== 'undefined' && Array.isArray(RAW_CSVC_DATA)) {
      loadedCsvcItems = RAW_CSVC_DATA;
    }
    allCsvcItems = loadedCsvcItems || [];
    window.allCsvcItems = allCsvcItems;

    // Load DGC Data (Đánh giá chung)
    let loadedDgcItems = null;
    try {
      const savedDgcStr = localStorage.getItem(STORAGE_KEY_DGC_DATA);
      if (savedDgcStr) {
        const parsed = JSON.parse(savedDgcStr);
        if (Array.isArray(parsed) && parsed.length > 0 && parsed[0].ma_lop && typeof parsed[0].diem_tb === 'number') {
          loadedDgcItems = parsed;
        }
      }
    } catch (e) { }
    if (!loadedDgcItems && typeof RAW_DGC_DATA !== 'undefined' && Array.isArray(RAW_DGC_DATA)) {
      loadedDgcItems = RAW_DGC_DATA;
    }
    allDgcItems = loadedDgcItems || [];
    window.allDgcItems = allDgcItems;

    // Normalize all datasets (ten_ct_full, hybrid hinh_thuc_hoc, ISO dates, numeric fields)
    normalizeAllModuleData();
    updateBookmarkBadges();

    // Initialize Tab Navigation & Sidebar Rail FIRST so UI shell works regardless of module state
    initTabNavigation();
    initSidebarRail();

    // Initialize all 7 modules with isolated error boundaries
    try { setupDashboard(); } catch (e) { console.error("Error in setupDashboard:", e); }
    try { setupNddtModule(); } catch (e) { console.error("Error in setupNddtModule:", e); }
    try { setupPphtdtModule(); } catch (e) { console.error("Error in setupPphtdtModule:", e); }
    try { setupCsvcModule(); } catch (e) { console.error("Error in setupCsvcModule:", e); }
    try { setupGvModule(); } catch (e) { console.error("Error in setupGvModule:", e); }
    try { setupDgcModule(); } catch (e) { console.error("Error in setupDgcModule:", e); }
    try { setupGeneralReportModule(); } catch (e) { console.error("Error in setupGeneralReportModule:", e); }

    // Background live sync from Google Sheets if online
    try {
      syncAllModulesData({ silent: true });
    } catch (e) {
      console.warn("Background sheet sync skipped:", e);
    }
  }

  // --- TAB NAVIGATION ---
  let _lastSwitchId = '';
  let _lastSwitchTime = 0;
  function switchScreen(targetId) {
    if (!targetId) return;
    const now = Date.now();
    if (_lastSwitchId === targetId && (now - _lastSwitchTime) < 60) return;
    _lastSwitchId = targetId;
    _lastSwitchTime = now;

    document.querySelectorAll('.screen-tab').forEach(t => {
      t.classList.toggle('active', t.dataset.screen === targetId);
    });
    document.querySelectorAll('.screen-content').forEach(c => {
      c.classList.toggle('active', c.id === targetId);
    });

    const activeTab = document.querySelector(`.screen-tab[data-screen="${targetId}"]`);
    const modulePill = document.getElementById('desktopModulePill');
    if (modulePill && activeTab && activeTab.dataset.title) {
      modulePill.textContent = activeTab.dataset.title;
    }
    const railTooltip = document.getElementById('railTooltip');
    if (railTooltip) {
      railTooltip.classList.remove('visible');
      railTooltip.setAttribute('aria-hidden', 'true');
    }

    if (targetId === 'screenClassStatus') {
      activeView = 'overview';
      try { applyFilters(); } catch (e) { console.error("applyFilters error:", e); }
      requestAnimationFrame(() => {
        try { renderCharts(); } catch (e) { console.error("renderCharts error:", e); }
      });
    } else if (targetId === 'screenContentEval') {
      activeView = 'content';
      try { if (typeof applyNddtFilters === 'function') applyNddtFilters(); } catch (e) { console.error("applyNddtFilters error:", e); }
      requestAnimationFrame(() => {
        try { if (typeof renderNddtCharts === 'function') renderNddtCharts(); } catch (e) { console.error("renderNddtCharts error:", e); }
      });
    } else if (targetId === 'screenPphtdt') {
      activeView = 'pphtdt';
      try { if (typeof applyPphtdtFilters === 'function') applyPphtdtFilters(); } catch (e) { console.error("applyPphtdtFilters error:", e); }
      requestAnimationFrame(() => {
        try { if (typeof renderPphtdtCharts === 'function') renderPphtdtCharts(); } catch (e) { console.error("renderPphtdtCharts error:", e); }
      });
    } else if (targetId === 'screenCsvc') {
      activeView = 'csvc';
      try { if (typeof applyCsvcFilters === 'function') applyCsvcFilters(); } catch (e) { console.error("applyCsvcFilters error:", e); }
      requestAnimationFrame(() => {
        try { if (typeof renderCsvcCharts === 'function') renderCsvcCharts(); } catch (e) { console.error("renderCsvcCharts error:", e); }
      });
    } else if (targetId === 'screenGv') {
      activeView = 'gv';
      try { if (typeof applyGvFilters === 'function') applyGvFilters(); } catch (e) { console.error("applyGvFilters error:", e); }
      requestAnimationFrame(() => {
        try { if (typeof renderGvCharts === 'function') renderGvCharts(); } catch (e) { console.error("renderGvCharts error:", e); }
      });
    } else if (targetId === 'screenDgc') {
      activeView = 'dgc';
      try { if (typeof applyDgcFilters === 'function') applyDgcFilters(); } catch (e) { console.error("applyDgcFilters error:", e); }
      requestAnimationFrame(() => {
        try { if (typeof renderDgcCharts === 'function') renderDgcCharts(); } catch (e) { console.error("renderDgcCharts error:", e); }
      });
    } else if (targetId === 'screenGeneralReport') {
      activeView = 'report';
      try { if (typeof setupGeneralReportModule === 'function') setupGeneralReportModule(); } catch (e) { console.error("setupGeneralReportModule error:", e); }
    }
  }
  window.switchScreen = switchScreen;

  function initTabNavigation() {
    document.querySelectorAll('.screen-tab').forEach(tab => {
      tab.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = tab.dataset.screen;
        if (targetId) switchScreen(targetId);
      });
    });
  }

  function resizeActiveChartsAfterShellChange() {
    if (activeView === 'overview') {
      try { renderClassAttendanceChart(); } catch (e) { }
    }
    if (typeof Chart === 'undefined' || typeof Chart.getChart !== 'function') return;
    document.querySelectorAll('.screen-content.active canvas').forEach(canvas => {
      if (activeView === 'overview' && canvas.id === 'classAttendanceChart') return;
      const chart = Chart.getChart(canvas);
      if (chart && typeof chart.resize === 'function') {
        try { chart.resize(); } catch (e) { }
      }
    });
  }

  function initSidebarRail() {
    const sidebar = document.getElementById('appSidebar');
    if (!sidebar) return;

    const STORAGE_KEY = 'agribank_sidebar_expanded_v1';
    const edgeBtn = document.getElementById('btnRailToggleEdge');
    const footerBtn = document.getElementById('btnRailFooterToggle');
    const topbarBtn = document.getElementById('btnDesktopSidebarToggle');
    const footerIcon = document.getElementById('railFooterIcon');
    const footerLabel = document.getElementById('railFooterLabel');
    const tooltip = document.getElementById('railTooltip');
    const tooltipTitle = document.getElementById('railTooltipTitle');
    const tooltipSub = document.getElementById('railTooltipSub');

    const hideTooltip = () => {
      if (!tooltip) return;
      tooltip.classList.remove('visible');
      tooltip.setAttribute('aria-hidden', 'true');
    };

    const showTooltipForItem = (item) => {
      if (!tooltip || !tooltipTitle || !tooltipSub) return;
      if (document.body.classList.contains('sidebar-expanded') || window.innerWidth <= 900) return;
      const rect = item.getBoundingClientRect();
      tooltipTitle.textContent = item.dataset.title || item.textContent.trim();
      tooltipSub.textContent = item.dataset.sub || '';
      const centerY = Math.max(36, Math.min(window.innerHeight - 36, rect.top + rect.height / 2));
      tooltip.style.top = centerY + 'px';
      tooltip.style.left = (rect.right + 10) + 'px';
      tooltip.setAttribute('aria-hidden', 'false');
      tooltip.classList.add('visible');
    };

    const setExpanded = (expanded, persist = true) => {
      document.body.classList.toggle('sidebar-expanded', expanded);
      [edgeBtn, footerBtn, topbarBtn].forEach(btn => {
        if (btn) btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      });
      if (footerIcon) {
        footerIcon.className = expanded ? 'fa-solid fa-angles-left' : 'fa-solid fa-angles-right';
      }
      if (footerLabel) {
        footerLabel.textContent = expanded ? 'Thu gọn menu' : 'Mở rộng menu';
      }
      if (expanded) hideTooltip();
      if (persist) {
        try { localStorage.setItem(STORAGE_KEY, expanded ? '1' : '0'); } catch (e) { }
      }
      setTimeout(resizeActiveChartsAfterShellChange, 265);
    };

    let savedExpanded = false;
    try {
      savedExpanded = localStorage.getItem(STORAGE_KEY) === '1';
    } catch (e) { }
    setExpanded(savedExpanded, false);

    const toggle = () => setExpanded(!document.body.classList.contains('sidebar-expanded'), true);
    edgeBtn?.addEventListener('click', toggle);
    footerBtn?.addEventListener('click', toggle);
    topbarBtn?.addEventListener('click', toggle);

    sidebar.addEventListener('transitionend', (e) => {
      if (e.target === sidebar && e.propertyName === 'width') {
        resizeActiveChartsAfterShellChange();
      }
    });

    sidebar.querySelectorAll('.rail-item').forEach(item => {
      item.addEventListener('mouseenter', () => showTooltipForItem(item));
      item.addEventListener('focus', () => showTooltipForItem(item));
      item.addEventListener('mouseleave', hideTooltip);
      item.addEventListener('blur', hideTooltip);
      item.addEventListener('click', hideTooltip);
    });
  }

  function getDisplayFormat(c) {
    if (!c) return 'Trực tiếp';
    const raw = (c.hinh_thuc_hoc || c.hinh_thuc_dt || 'Trực tiếp').trim();
    const rawLower = raw.toLowerCase();

    // Nếu dữ liệu gốc đã ghi rõ là kết hợp
    if (rawLower.includes('kết hợp') || (rawLower.includes('tiếp') && rawLower.includes('tuyến'))) {
      return 'Trực tiếp kết hợp Trực tuyến';
    }

    // Nếu dòng này là Trực tuyến / Polycom / Online
    if (rawLower.includes('tuyến') || rawLower.includes('online') || rawLower.includes('polycom')) {
      const maLop = (c.ma_lop || '').trim();
      if (maLop && typeof allClasses !== 'undefined' && Array.isArray(allClasses)) {
        // Kiểm tra xem cùng mã lớp này có dòng nào là Trực tiếp không
        const hasDirectSibling = allClasses.some(x => {
          if (!x.ma_lop || x.ma_lop.trim() !== maLop) return false;
          const sibFmt = (x.hinh_thuc_hoc || x.hinh_thuc_dt || '').toLowerCase();
          return sibFmt.includes('tiếp') && !sibFmt.includes('tuyến');
        });

        if (hasDirectSibling) {
          return 'Trực tiếp kết hợp Trực tuyến';
        }
      }
      return 'Trực tuyến';
    }

    // Nếu là Trực tiếp
    return 'Trực tiếp';
  }

  function getFormatBadge(c) {
    const text = getDisplayFormat(c);
    const lower = text.toLowerCase();
    if (lower.includes('kết hợp') || (lower.includes('tiếp') && lower.includes('tuyến'))) {
      return `<span class="badge-format-hybrid"><i class="fa-solid fa-shapes"></i> TRỰC TIẾP<br>KẾT HỢP TRỰC TUYẾN</span>`;
    } else if (lower.includes('tuyến') || lower.includes('online') || lower.includes('polycom')) {
      return `<span class="badge-format-online"><i class="fa-solid fa-desktop"></i> ${text.toUpperCase()}</span>`;
    } else {
      return `<span class="badge-format-direct"><i class="fa-solid fa-user-group"></i> ${text.toUpperCase()}</span>`;
    }
  }

  function setupDashboard() {
    const startInp = document.getElementById('startDate');
    const endInp = document.getElementById('endDate');
    if (startInp) startInp.value = state.startDate;
    if (endInp) endInp.value = state.endDate;

    populateFilterDropdowns();
    attachEventListeners();

    // Set initial preset pill active state (scoped to Screen 1 only)
    document.querySelectorAll('#screenClassStatus .preset-pills .pill').forEach(p => {
      if (p.dataset.preset === state.preset) p.classList.add('active');
      else p.classList.remove('active');
    });

    applyFilters();
  }

  // Populate Dropdowns for Class Overview
  function populateFilterDropdowns() {
    const locSelect = document.getElementById('filterLocation');
    const fmtSelect = document.getElementById('filterFormat');
    const progSelect = document.getElementById('filterProgramType');

    if (!locSelect || !fmtSelect || !progSelect) return;

    const locations = [...new Set(allClasses.map(c => c.dia_diem).filter(Boolean))].sort();
    const formats = [...new Set(allClasses.map(c => getDisplayFormat(c)).filter(Boolean))].sort();
    const programTypes = [...new Set(allClasses.map(c => c.loai_ct).filter(Boolean))].sort();

    locSelect.innerHTML = '<option value="">-- Tất cả Địa điểm --</option>';
    fmtSelect.innerHTML = '<option value="">-- Tất cả Hình thức --</option>';
    progSelect.innerHTML = '<option value="">-- Tất cả Loại chương trình --</option>';

    locations.forEach(loc => {
      const opt = document.createElement('option');
      opt.value = loc;
      opt.textContent = loc;
      locSelect.appendChild(opt);
    });

    formats.forEach(fmt => {
      const opt = document.createElement('option');
      opt.value = fmt;
      opt.textContent = fmt;
      fmtSelect.appendChild(opt);
    });

    programTypes.forEach(pt => {
      const opt = document.createElement('option');
      opt.value = pt;
      opt.textContent = pt.length > 35 ? pt.substring(0, 35) + '...' : pt;
      opt.title = pt;
      progSelect.appendChild(opt);
    });
  }

  // Old lecturer filter dropdown populate removed - handled by setupGvModule

  function parseGvDateISO(str) {
    if (!str) return '';
    const parts = str.trim().split('/');
    if (parts.length === 3) {
      const day = parts[0].padStart(2, '0');
      const month = parts[1].padStart(2, '0');
      const year = parts[2];
      return `${year}-${month}-${day}`;
    }
    return '';
  }

  // Filter Class Overview
  function applyFilters() {
    filteredClasses = allClasses.filter(c => {
      if (!matchesItemTimeFilter(c, state, TODAY_STR, { allIsYear: true })) return false;

      if (state.location && c.dia_diem !== state.location) return false;
      if (state.format && getDisplayFormat(c) !== state.format) return false;
      if (state.programType && c.loai_ct !== state.programType) return false;

      if (state.searchQuery) {
        const q = state.searchQuery.toLowerCase();
        const matchMaLop = (c.ma_lop || '').toLowerCase().includes(q);
        const matchTenCt = (c.ten_ct || '').toLowerCase().includes(q);
        const matchMaCt = (c.ma_ct || '').toLowerCase().includes(q);
        const matchCanBo = (c.can_bo_ql || '').toLowerCase().includes(q);
        if (!matchMaLop && !matchTenCt && !matchMaCt && !matchCanBo) return false;
      }

      return true;
    });
    window.filteredClasses = filteredClasses;

    updateKPIs();
    renderCharts();
    renderTable();
  }

  // Old lecturer apply filter removed - handled by setupGvModule in Screen 5

  // --- CLASS OVERVIEW METRICS & CHARTS ---
  function updateKPIs() {
    const uniquePrograms = new Set(filteredClasses.map(c => c.ma_ct).filter(Boolean));
    const uniqueClasses = new Set(filteredClasses.map(c => c.ma_lop || c.ten_ct).filter(Boolean));
    const totalPlanned = filteredClasses.reduce((sum, c) => sum + (c.hv_kh || 0), 0);
    const totalActual = filteredClasses.reduce((sum, c) => sum + (c.hv_thuc_te || 0), 0);
    const attendanceRateNum = totalPlanned > 0 ? ((totalActual / totalPlanned) * 100) : 0;
    const attendanceRate = attendanceRateNum.toFixed(1);

    const elemProg = document.getElementById('kpiProgramCount');
    const elemClass = document.getElementById('kpiClassCount');
    const elemPlanned = document.getElementById('kpiPlannedHV');
    const elemActual = document.getElementById('kpiActualHV');
    const elemRate = document.getElementById('kpiAttendanceRate');

    if (elemProg) elemProg.textContent = uniquePrograms.size.toLocaleString('vi-VN');
    if (elemClass) elemClass.textContent = uniqueClasses.size.toLocaleString('vi-VN');
    if (elemPlanned) elemPlanned.textContent = totalPlanned.toLocaleString('vi-VN');
    if (elemActual) elemActual.textContent = totalActual.toLocaleString('vi-VN');
    if (elemRate) elemRate.textContent = attendanceRate;

    // Option 1 Bento mini-visuals (real data from filteredClasses)
    const progSeries = buildBentoMonthlySeries(filteredClasses, arr => new Set(arr.map(c => c.ma_ct).filter(Boolean)).size);
    const classSeries = buildBentoMonthlySeries(filteredClasses, arr => new Set(arr.map(c => c.ma_lop || c.ten_ct).filter(Boolean)).size);
    const hvKhSeries = buildBentoMonthlySeries(filteredClasses, arr => arr.reduce((s, c) => s + (c.hv_kh || 0), 0));

    const progSparkEl = document.getElementById('kpiClassProgramSpark');
    if (progSparkEl) progSparkEl.innerHTML = renderBentoBarSparklineSvg(progSeries, '#7E22CE', ['#E9D5FF', '#C084FC', '#A855F7'], 64, 28);
    const progMonthsEl = document.getElementById('kpiClassProgramMonthsPill');
    if (progMonthsEl) {
      const activeMo = progSeries.filter(p => p.val > 0).length;
      progMonthsEl.textContent = activeMo + ' tháng';
    }

    const classSparkEl = document.getElementById('kpiClassCountSpark');
    if (classSparkEl) classSparkEl.innerHTML = renderBentoAreaSparklineSvg(classSeries, '#AE1C3F', 's1ClassGrad', 68, 28);
    const hybridPillEl = document.getElementById('kpiClassHybridPill');
    if (hybridPillEl) {
      const hybridClassKeys = new Set();
      filteredClasses.forEach(c => {
        const fmt = String(c.hinh_thuc_hoc || c.hinh_thuc_dt || '').toLowerCase();
        if (fmt.includes('kết hợp') || fmt.includes('trực tuyến') || fmt.includes('online')) {
          hybridClassKeys.add(c.ma_lop || c.ten_ct);
        }
      });
      hybridPillEl.textContent = hybridClassKeys.size + ' kết hợp';
    }

    const plannedSparkEl = document.getElementById('kpiPlannedHvSpark');
    if (plannedSparkEl) plannedSparkEl.innerHTML = renderBentoBarSparklineSvg(hvKhSeries, '#8C1D40', ['#FECDD3', '#FDA4AF', '#FB7185'], 58, 26);
    const plannedBarEl = document.getElementById('kpiPlannedHvBarFill');
    if (plannedBarEl) plannedBarEl.style.width = totalPlanned > 0 ? '100%' : '0%';
    const plannedTargetEl = document.getElementById('kpiPlannedHvTargetLabel');
    if (plannedTargetEl) plannedTargetEl.textContent = totalPlanned > 0 ? '100% mục tiêu' : '0 chỉ tiêu';

    const pctPillEl = document.getElementById('kpiActualHvPctPill');
    if (pctPillEl) pctPillEl.textContent = attendanceRate + '% KH';
    const planRefEl = document.getElementById('kpiActualHvPlanRef');
    if (planRefEl) planRefEl.textContent = totalPlanned.toLocaleString('vi-VN');
    const miniValEl = document.getElementById('kpiActualHvMiniVal');
    if (miniValEl) miniValEl.textContent = totalActual.toLocaleString('vi-VN') + ' HV';
    const actualBarEl = document.getElementById('kpiActualHvBarFill');
    if (actualBarEl) actualBarEl.style.width = Math.min(100, Math.max(0, attendanceRateNum)).toFixed(1) + '%';

    renderAttendanceGaugeChart(attendanceRate);
  }

  function renderAttendanceGaugeChart(rateValue) {
    const ctx = document.getElementById('gaugeAttendanceChart');
    if (!ctx) return;

    if (charts.attendanceGauge) {
      charts.attendanceGauge.destroy();
    }

    const val = parseFloat(rateValue) || 0;
    const cappedVal = Math.min(100, Math.max(0, val));
    const remainingVal = 100 - cappedVal;

    let activeColor = '#059669';
    if (cappedVal < 50) activeColor = '#EF4444';
    else if (cappedVal < 75) activeColor = '#F59E0B';

    charts.attendanceGauge = new Chart(ctx, {
      type: 'doughnut',
      data: {
        datasets: [{
          data: [cappedVal, remainingVal],
          backgroundColor: [activeColor, '#E2E8F0'],
          borderWidth: 0,
          borderRadius: 4
        }]
      },
      options: {
        rotation: -90,
        circumference: 180,
        cutout: '76%',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { enabled: false }
        }
      }
    });
  }

  function renderCharts() {
    renderClassAttendanceChart();
    renderProgramAttendanceList();
  }

  function renderClassAttendanceChart() {
    const ctx = document.getElementById('classAttendanceChart');
    if (!ctx) return;

    if (charts.classAttendance) {
      charts.classAttendance.destroy();
    }

    // Group & Aggregate by Class Code (ma_lop)
    const classMap = {};
    filteredClasses.forEach(c => {
      const code = c.ma_lop || c.ten_ct || 'Lớp';
      if (!classMap[code]) {
        classMap[code] = {
          code: code,
          ngay_bd: c.ngay_bd || '',
          planned: 0,
          actual: 0
        };
      } else {
        if (c.ngay_bd && (!classMap[code].ngay_bd || c.ngay_bd < classMap[code].ngay_bd)) {
          classMap[code].ngay_bd = c.ngay_bd;
        }
      }
      classMap[code].planned += (c.hv_kh || 0);
      classMap[code].actual += (c.hv_thuc_te || 0);
    });

    const aggregatedClasses = Object.values(classMap).sort((a, b) => (a.ngay_bd || '').localeCompare(b.ngay_bd || ''));
    const labels = aggregatedClasses.map(c => c.code);
    const plannedData = aggregatedClasses.map(c => c.planned);
    const actualData = aggregatedClasses.map(c => c.actual);

    const scrollWrapper = document.getElementById('classChartScrollWrapper');
    const scrollInner = document.getElementById('classChartScrollInner');
    const maxVisibleClasses = 9;
    const wrapperWidth = (scrollWrapper && scrollWrapper.clientWidth > 120) ? scrollWrapper.clientWidth : 850;
    const nativeDpr = Math.min(window.devicePixelRatio || 1, 2);
    // Guard against Chromium (32,767px) & mobile WebKit (16,384px) max <canvas> backing store limits
    const maxPhysicalCanvasW = (window.innerWidth <= 900) ? 15000 : 28000;
    let chartDpr = nativeDpr;

    if (scrollInner) {
      if (labels.length > maxVisibleClasses) {
        const desiredPerClass = Math.max(58, Math.min(72, Math.floor(wrapperWidth / 12)));
        let targetWidth = Math.max(wrapperWidth, labels.length * desiredPerClass);
        if (targetWidth > maxPhysicalCanvasW) {
          targetWidth = maxPhysicalCanvasW;
        }
        if (targetWidth * chartDpr > maxPhysicalCanvasW) {
          chartDpr = Math.max(1, Math.floor((maxPhysicalCanvasW / targetWidth) * 100) / 100);
        }
        scrollInner.style.width = `${targetWidth}px`;
        scrollInner.style.minWidth = `${targetWidth}px`;
      } else {
        scrollInner.style.width = '100%';
        scrollInner.style.minWidth = '100%';
      }
    }

    const smartDataLabelsPlugin = {
      id: 'smartDataLabels',
      afterDatasetsDraw(chart) {
        const { ctx } = chart;
        const meta0 = chart.getDatasetMeta(0);
        const meta1 = chart.getDatasetMeta(1);
        if (!meta0 || !meta1 || meta0.hidden || meta1.hidden) return;

        const data0 = chart.data.datasets[0].data;
        const data1 = chart.data.datasets[1].data;

        ctx.save();
        ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';

        data0.forEach((v0, i) => {
          const v1 = data1[i];
          const el0 = meta0.data[i];
          const el1 = meta1.data[i];

          const has0 = v0 !== undefined && v0 !== null && v0 > 0;
          const has1 = v1 !== undefined && v1 !== null && v1 > 0;

          if (!has0 && !has1) return;

          let y0Offset = 4;
          let y1Offset = 4;

          if (has0 && has1 && el0 && el1) {
            const diffY = Math.abs(el0.y - el1.y);
            if (diffY < 14) {
              if (el0.y <= el1.y) {
                y0Offset = 7;
                y1Offset = 3;
              } else {
                y0Offset = 3;
                y1Offset = 7;
              }
            }
          }

          if (has0 && el0) {
            ctx.fillStyle = '#044E3A';
            ctx.fillText(v0.toLocaleString(), el0.x, el0.y - y0Offset);
          }

          if (has1 && el1) {
            ctx.fillStyle = '#A31D36';
            ctx.fillText(v1.toLocaleString(), el1.x, el1.y - y1Offset);
          }
        });

        ctx.restore();
      }
    };

    charts.classAttendance = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'HV Kế hoạch',
            data: plannedData,
            backgroundColor: '#044E3A',
            borderRadius: { topLeft: 3, topRight: 3, bottomLeft: 0, bottomRight: 0 },
            maxBarThickness: 18,
            categoryPercentage: 0.65,
            barPercentage: 0.98
          },
          {
            label: 'HV Thực tế',
            data: actualData,
            backgroundColor: '#A31D36',
            borderRadius: { topLeft: 3, topRight: 3, bottomLeft: 0, bottomRight: 0 },
            maxBarThickness: 18,
            categoryPercentage: 0.65,
            barPercentage: 0.98
          }
        ]
      },
      plugins: [smartDataLabelsPlugin],
      options: {
        devicePixelRatio: chartDpr,
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'top',
            align: 'end',
            labels: {
              usePointStyle: true,
              pointStyle: 'circle',
              padding: 16,
              font: { size: 12, weight: '700' },
              color: '#1F2937'
            }
          },
          tooltip: {
            mode: 'index',
            intersect: false,
            backgroundColor: '#27272A',
            titleFont: { weight: '700' },
            padding: 10,
            cornerRadius: 8
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: {
              font: { size: 10, weight: '600' },
              color: '#64748B',
              maxRotation: 45,
              minRotation: 45
            }
          },
          y: {
            beginAtZero: true,
            grace: '12%',
            ticks: {
              stepSize: 35,
              color: '#94A3B8',
              font: { size: 12 }
            },
            grid: {
              color: '#F1F5F9',
              borderDash: [3, 3],
              drawBorder: false
            }
          }
        }
      }
    });
  }

  function renderProgramAttendanceList() {
    const container = document.getElementById('programAttendanceList');
    if (!container) return;

    const progMap = {};
    filteredClasses.forEach(c => {
      const code = c.ma_ct || 'Khác';
      if (!progMap[code]) {
        progMap[code] = { name: c.ten_ct || code, planned: 0, actual: 0 };
      }
      progMap[code].planned += (c.hv_kh || 0);
      progMap[code].actual += (c.hv_thuc_te || 0);
    });

    const progList = Object.keys(progMap).map(k => {
      const item = progMap[k];
      const rate = item.planned > 0 ? (item.actual / item.planned) * 100 : 0;
      return { code: k, name: item.name, planned: item.planned, actual: item.actual, rate: rate };
    }).sort((a, b) => b.rate - a.rate);

    if (progList.length === 0) {
      container.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 2rem;">Không có dữ liệu</div>`;
      return;
    }

    container.innerHTML = progList.map(p => `
      <div class="program-progress-item" style="margin-bottom: 0.85rem;">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 0.5rem; font-size: 0.825rem; font-weight: 700; margin-bottom: 0.25rem;">
          <div style="color: var(--text-primary); white-space: normal; word-break: break-word; flex: 1;">
            <span style="color: var(--brand-crimson); font-weight: 800;">${p.code}</span>
            <div style="font-size: 0.775rem; font-weight: 500; color: var(--text-secondary); margin-top: 2px; white-space: normal; word-break: break-word; line-height: 1.35;">${p.name}</div>
          </div>
          <span style="color: #059669; white-space: nowrap; font-weight: 800; margin-left: 0.5rem;">${p.rate.toFixed(1)}% (${p.actual}/${p.planned})</span>
        </div>
        <div style="height: 8px; background: #E5E7EB; border-radius: 4px; overflow: hidden; margin-top: 0.25rem;">
          <div style="height: 100%; background: linear-gradient(90deg, #059669 0%, #10B981 100%); width: ${Math.min(100, p.rate)}%;"></div>
        </div>
      </div>
    `).join('');
  }

  function renderTable() {
    const tbody = document.getElementById('tableBody');
    if (!tbody) return;

    const sorted = [...filteredClasses].sort((a, b) => {
      let valA = a[currentSort.column] || '';
      let valB = b[currentSort.column] || '';
      if (typeof valA === 'number' && typeof valB === 'number') {
        return currentSort.dir === 'asc' ? valA - valB : valB - valA;
      }
      return currentSort.dir === 'asc' ? String(valA).localeCompare(String(valB)) : String(valB).localeCompare(String(valA));
    });

    const elemFilt = document.getElementById('tableFilteredCount');
    const elemTot = document.getElementById('tableTotalCount');
    const elemScrollMode = document.getElementById('scrollModeTotalCount');

    if (elemFilt) elemFilt.textContent = sorted.length;
    if (elemTot) elemTot.textContent = allClasses.length;
    if (elemScrollMode) elemScrollMode.textContent = sorted.length;

    if (sorted.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 2rem;">Không có lớp học nào thỏa mãn điều kiện lọc.</td></tr>`;
      return;
    }

    tbody.innerHTML = sorted.map(c => {
      const rate = c.hv_kh > 0 ? ((c.hv_thuc_te / c.hv_kh) * 100).toFixed(1) : '0.0';
      const badge = getFormatBadge(c);
      const jsonStr = JSON.stringify(c).replace(/'/g, "&apos;").replace(/"/g, "&quot;");

      return `
        <tr onclick='window.openModal(${jsonStr})' style="cursor: pointer;">
          <td style="max-width: 380px; min-width: 220px; white-space: normal; word-break: break-word;">
            <div style="font-weight: 800; color: var(--brand-crimson);">${c.ma_lop || 'Chưa có mã'}</div>
            <div class="cell-program-name" style="font-size: 0.8rem; color: var(--text-secondary); white-space: normal; word-break: break-word; line-height: 1.35; margin-top: 3px;">${c.ten_ct || ''}</div>
          </td>
          <td>${badge}</td>
          <td style="white-space: normal; word-break: break-word;">
            <div style="font-weight: 600;">${c.dia_diem || 'N/A'}</div>
            <div style="font-size: 0.775rem; color: var(--text-muted);">${c.ngay_bd_raw || ''} - ${c.ngay_kt_raw || ''}</div>
          </td>
          <td style="text-align: center; font-weight: 600;">${c.hv_kh || 0}</td>
          <td style="text-align: center; font-weight: 700; color: var(--brand-crimson);">${c.hv_thuc_te || 0}</td>
          <td style="text-align: center;">
            <span style="font-weight: 800; color: #059669;">${rate}%</span>
          </td>
          <td style="white-space: normal; word-break: break-word;">${c.can_bo_ql || 'N/A'}</td>
        </tr>
      `;
    }).join('');
  }

  // Event Listeners for Filters (Screen 1: Tình hình lớp học)
  function attachEventListeners() {
    bindScreenDateRangeControls({
      stateObj: state,
      startInputId: 'startDate',
      endInputId: 'endDate',
      applyBtnId: 'btnApplyCustomDate',
      clearBtnId: null,
      pillSelector: '#screenClassStatus .preset-pills .pill',
      pillAttr: 'preset',
      allIsYear: true,
      onApply: applyFilters
    });

    // Mobile Toggle
    const btnToggleMobile = document.getElementById('btnToggleMobileFilter');
    if (btnToggleMobile) {
      btnToggleMobile.addEventListener('click', () => {
        const secOverview = document.getElementById('secondaryFiltersPanel');
        if (secOverview) {
          secOverview.style.display = (secOverview.style.display === 'none' || !secOverview.style.display) ? 'flex' : 'none';
        }
      });
    }

    // Window Resize Handler for Active Module Charts
    let chartResizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(chartResizeTimer);
      chartResizeTimer = setTimeout(() => {
        if (activeView === 'overview') {
          renderClassAttendanceChart();
        } else if (activeView === 'content' && typeof renderNddtCharts === 'function') {
          renderNddtCharts();
        } else if (activeView === 'pphtdt' && typeof renderPphtdtCharts === 'function') {
          renderPphtdtCharts();
        } else if (activeView === 'csvc' && typeof renderCsvcCharts === 'function') {
          renderCsvcCharts();
        } else if (activeView === 'gv' && typeof renderGvCharts === 'function') {
          renderGvCharts();
        }
      }, 150);
    });

    // Class Secondary Filters
    const locFilter = document.getElementById('filterLocation');
    if (locFilter) locFilter.addEventListener('change', (e) => { state.location = e.target.value; applyFilters(); });

    const fmtFilter = document.getElementById('filterFormat');
    if (fmtFilter) fmtFilter.addEventListener('change', (e) => { state.format = e.target.value; applyFilters(); });

    const progFilter = document.getElementById('filterProgramType');
    if (progFilter) progFilter.addEventListener('change', (e) => { state.programType = e.target.value; applyFilters(); });

    const searchInp = document.getElementById('searchInput');
    if (searchInp) searchInp.addEventListener('input', (e) => { state.searchQuery = e.target.value; applyFilters(); });

    // Table Sorting
    document.querySelectorAll('#classesTable th[data-sort]').forEach(th => {
      th.addEventListener('click', () => {
        const col = th.dataset.sort;
        if (currentSort.column === col) {
          currentSort.dir = currentSort.dir === 'asc' ? 'desc' : 'asc';
        } else {
          currentSort.column = col;
          currentSort.dir = 'asc';
        }
        renderTable();
      });
    });

    // Sheet Sync Header Controls
    const btnSyncNow = document.getElementById('btnSyncNow');
    if (btnSyncNow) {
      btnSyncNow.addEventListener('click', () => {
        syncAllModulesData({ silent: false });
      });
    }
  }

  // --- GOOGLE SHEET SYNCING LOGIC ---


  function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast-item toast-${type}`;
    let icon = 'fa-circle-info';
    if (type === 'success') icon = 'fa-circle-check';
    else if (type === 'warning') icon = 'fa-triangle-exclamation';
    else if (type === 'error') icon = 'fa-circle-xmark';
    toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 20);
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 350);
    }, 3500);
  }


  async function syncGoogleSheetData(sheetUrl, options = {}) {
    if (isClassSyncing) return;
    isClassSyncing = true;
    const isSilent = Boolean(options.silent);

    const syncIcon = document.getElementById('syncIcon');
    const syncBtnLabel = document.getElementById('syncBtnLabel');
    const btnSync = document.getElementById('btnSyncNow');
    const statusBadge = document.getElementById('syncStatusBadge');
    const statusText = document.getElementById('syncStatusText');

    if (syncIcon) syncIcon.classList.add('fa-spin');
    if (btnSync) btnSync.classList.add('syncing');
    if (syncBtnLabel) syncBtnLabel.textContent = 'Đang đồng bộ...';
    if (statusBadge) statusBadge.className = 'sync-status-badge syncing';
    if (statusText) statusText.textContent = 'Đang tải Google Sheet...';

    try {
      const targetUrl = sheetUrl || getDefaultClassUrl();
      let csvUrl = getGoogleSheetCsvExportUrl(targetUrl);
      let fetchUrl = `${csvUrl}${csvUrl.includes('?') ? '&' : '?'}_t=${Date.now()}`;

      let res = await fetch(fetchUrl, { cache: 'no-store' });
      if (!res.ok) {
        const directFallback = safeDecode(_EP_CLASS_DIRECT);
        if (directFallback && csvUrl !== directFallback) {
          csvUrl = directFallback;
          fetchUrl = `${csvUrl}${csvUrl.includes('?') ? '&' : '?'}_t=${Date.now()}`;
          res = await fetch(fetchUrl, { cache: 'no-store' });
        }
      }
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const csvText = await res.text();
      const parsedData = parseCsvToClasses(csvText);

      if (parsedData && parsedData.length > 0) {
        allClasses = parsedData.filter(x => x.is_class);
        window.allClasses = allClasses;
        normalizeAllModuleData();
        try {
          localStorage.setItem(STORAGE_KEY_DATA, JSON.stringify(parsedData));
        } catch (stErr) {
          console.warn("Could not save to localStorage:", stErr);
        }
        populateFilterDropdowns();
        if (activeView === 'overview') applyFilters();
        refreshActiveReportViews();

        const timeStr = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        if (statusBadge) statusBadge.className = 'sync-status-badge';
        if (statusText) statusText.textContent = `Đồng bộ: ${timeStr} (${allClasses.length} lớp)`;

        if (!isSilent) {
          showToast(`Đã đồng bộ ${allClasses.length} lớp học mới nhất từ Google Sheet!`, 'success');
        }
      }
    } catch (e) {
      console.warn("Class sheet sync error:", e);
      if (statusBadge) statusBadge.className = 'sync-status-badge offline';
      if (statusText) statusText.textContent = 'Dữ liệu bộ nhớ đệm (Offline)';
      if (!isSilent) {
        showToast('Không thể kết nối Google Sheet. Đang sử dụng dữ liệu lưu tạm!', 'warning');
      }
    } finally {
      isClassSyncing = false;
      if (syncIcon) syncIcon.classList.remove('fa-spin');
      if (btnSync) btnSync.classList.remove('syncing');
      if (syncBtnLabel) syncBtnLabel.textContent = 'Đồng bộ Sheet';
    }
  }

  // syncGvGoogleSheetData is defined in GV Module Logic below

  function getGoogleSheetCsvExportUrl(url) {
    if (!url) return '';
    const cleanUrl = url.trim();
    if (cleanUrl.includes('script.google.com') || cleanUrl.includes('macros/s/')) {
      return cleanUrl;
    }
    if (cleanUrl.includes('/pub?output=csv')) return cleanUrl;
    if (cleanUrl.includes('/pubhtml')) return cleanUrl.replace('/pubhtml', '/pub?output=csv');
    if (cleanUrl.includes('/export?format=csv')) return cleanUrl;

    const match = cleanUrl.match(/\/d\/([a-zA-Z0-9-_]+)/);
    if (!match) return cleanUrl;
    const spreadsheetId = match[1];

    let gid = '0';
    const gidMatch = cleanUrl.match(/[?&]gid=([0-9]+)/) || cleanUrl.match(/#gid=([0-9]+)/);
    if (gidMatch) gid = gidMatch[1];

    return `https://docs.google.com/spreadsheets/d/${spreadsheetId}/export?format=csv&gid=${gid}`;
  }

  function safeParseInt(val) {
    if (typeof val === 'number') return Math.round(val);
    if (!val) return 0;
    const cleaned = String(val).replace(/\s+/g, '').replace(/,/g, '');
    const parsed = parseInt(cleaned, 10);
    return isNaN(parsed) ? 0 : parsed;
  }

  function safeParseFloat(val) {
    if (typeof val === 'number') return val;
    if (!val) return 0.0;
    const cleaned = String(val).replace(/\s+/g, '').replace(/,/g, '');
    const parsed = parseFloat(cleaned);
    return isNaN(parsed) ? 0.0 : parsed;
  }

  function parseDateStrISO(str) {
    if (!str) return '';
    const s = str.trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
    const parts = s.split(/[\/\-]/);
    if (parts.length === 3) {
      if (parts[0].length === 4) {
        return `${parts[0]}-${parts[1].padStart(2, '0')}-${parts[2].padStart(2, '0')}`;
      }
      const day = parts[0].padStart(2, '0');
      const month = parts[1].padStart(2, '0');
      const year = parts[2];
      return `${year}-${month}-${day}`;
    }
    return '';
  }

  function parseCsvToRows(csvText) {
    const rows = [];
    let currentRow = [];
    let currentVal = '';
    let insideQuote = false;

    for (let i = 0; i < csvText.length; i++) {
      const char = csvText[i];
      const nextChar = csvText[i + 1];

      if (char === '"') {
        if (insideQuote && nextChar === '"') {
          currentVal += '"';
          i++;
        } else {
          insideQuote = !insideQuote;
        }
      } else if (char === ',' && !insideQuote) {
        currentRow.push(currentVal.trim());
        currentVal = '';
      } else if ((char === '\r' || char === '\n') && !insideQuote) {
        if (char === '\r' && nextChar === '\n') {
          i++;
        }
        currentRow.push(currentVal.trim());
        if (currentRow.some(c => c.length > 0)) {
          rows.push(currentRow);
        }
        currentRow = [];
        currentVal = '';
      } else {
        currentVal += char;
      }
    }
    if (currentVal.length > 0 || currentRow.length > 0) {
      currentRow.push(currentVal.trim());
      if (currentRow.some(c => c.length > 0)) {
        rows.push(currentRow);
      }
    }
    return rows;
  }

  function parseCsvToClasses(csvText) {
    const rows = parseCsvToRows(csvText);
    if (rows.length <= 1) return [];

    const result = [];
    for (let i = 1; i < rows.length; i++) {
      const cols = rows[i];
      if (cols.length < 5) continue;

      const maCt = cols[0] || '';
      const tenCt = cols[1] || '';
      const hinhThucDt = cols[2] || '';
      const soLopKh = safeParseInt(cols[3]);
      const maLop = cols[4] || '';
      const hinhThucHoc = cols[5] || '';
      const diaDiem = cols[6] || '';
      const bdRaw = cols[7] || '';
      const ktRaw = cols[8] || '';
      const bdIso = parseDateStrISO(bdRaw);
      const ktIso = parseDateStrISO(ktRaw);
      const thoiLuong = safeParseFloat(cols[9]);
      const hvKh = safeParseInt(cols[10]);
      const hvTrieuTap = safeParseInt(cols[11]);
      const hvThucTe = safeParseInt(cols[12]);
      const canBoQl = cols[13] || '';
      const loaiCt = cols[14] || '';

      const isClass = Boolean(maLop && maLop.trim());

      result.push({
        id: i,
        ma_ct: maCt,
        ten_ct: tenCt,
        hinh_thuc_dt: hinhThucDt,
        so_lop_kh: soLopKh,
        ma_lop: maLop,
        hinh_thuc_hoc: hinhThucHoc,
        dia_diem: diaDiem,
        ngay_bd_raw: bdRaw,
        ngay_kt_raw: ktRaw,
        ngay_bd: bdIso,
        ngay_kt: ktIso,
        thoi_luong: thoiLuong,
        hv_kh: hvKh,
        hv_trieu_tap: hvTrieuTap,
        hv_thuc_te: hvThucTe,
        can_bo_ql: canBoQl,
        loai_ct: loaiCt,
        is_class: isClass
      });
    }
    return result;
  }

  // ==========================================================================
  // PHÂN HỆ 2: NỘI DUNG ĐÀO TẠO (CONTENT EVALUATION) LOGIC
  // ==========================================================================

  function setupNddtModule() {
    populateNddtFilterDropdowns();
    attachNddtEventListeners();
    applyNddtFilters();
  }

  function populateNddtFilterDropdowns() {
    const progSelect = document.getElementById('filterNddtProgram');
    const fmtSelect = document.getElementById('filterNddtFormat');
    const cbqlSelect = document.getElementById('filterNddtCbql');

    if (!progSelect || !fmtSelect || !cbqlSelect) return;

    const programs = [...new Set(allNddtItems.map(c => c.chuong_trinh).filter(Boolean))].sort();
    const formats = [...new Set(allNddtItems.map(c => c.hinh_thuc_hoc).filter(Boolean))].sort();
    const cbqls = [...new Set(allNddtItems.map(c => c.cbql).filter(Boolean))].sort();

    progSelect.innerHTML = '<option value="">-- Tất cả Chương trình (' + programs.length + ') --</option>' +
      programs.map(p => '<option value="' + p + '">' + p + '</option>').join('');

    fmtSelect.innerHTML = '<option value="">-- Tất cả Hình thức (' + formats.length + ') --</option>' +
      formats.map(f => '<option value="' + f + '">' + f + '</option>').join('');

    cbqlSelect.innerHTML = '<option value="">-- Tất cả Cán bộ QL (' + cbqls.length + ') --</option>' +
      cbqls.map(q => '<option value="' + q + '">' + q + '</option>').join('');
  }

  function updateBookmarkBadges() {
    const bNew = document.getElementById('bmCountNew');
    const bOld = document.getElementById('bmCountOld');
    const countNew = new Set(nddtNewItems.map(c => (c.ma_lop || '').trim().toLowerCase()).filter(Boolean)).size;
    const countOld = new Set(nddtOldItems.map(c => (c.ma_lop || '').trim().toLowerCase()).filter(Boolean)).size;
    if (bNew) bNew.textContent = countNew + ' lớp';
    if (bOld) bOld.textContent = countOld + ' lớp';
  }

  function switchNddtTemplate(tpl) {
    if (tpl !== 'new' && tpl !== 'old') return;
    nddtActiveTemplate = tpl;

    // Update active button classes
    const btnNew = document.getElementById('bmNddtNew');
    const btnOld = document.getElementById('bmNddtOld');
    if (btnNew) btnNew.classList.toggle('active', tpl === 'new');
    if (btnOld) btnOld.classList.toggle('active', tpl === 'old');

    // Switch data
    allNddtItems = (tpl === 'old' ? nddtOldItems : nddtNewItems);
    window.allNddtItems = allNddtItems;

    // Update criteria header labels
    const cfg = NDDT_CRITERIA_CONFIG[tpl] || NDDT_CRITERIA_CONFIG.new;
    const l1 = document.getElementById('kpiCrit1Label');
    const l2 = document.getElementById('kpiCrit2Label');
    const l3 = document.getElementById('kpiCrit3Label');
    if (l1) l1.textContent = cfg.short1;
    if (l2) l2.textContent = cfg.short2;
    if (l3) l3.textContent = cfg.short3;

    const th1 = document.getElementById('thNddtCrit1');
    const th2 = document.getElementById('thNddtCrit2');
    const th3 = document.getElementById('thNddtCrit3');
    if (th1) th1.innerHTML = cfg.th1 + ' <i class="fa-solid fa-sort"></i>';
    if (th2) th2.innerHTML = cfg.th2 + ' <i class="fa-solid fa-sort"></i>';
    if (th3) th3.innerHTML = cfg.th3 + ' <i class="fa-solid fa-sort"></i>';

    // Reset dropdown filters
    nddtState.program = '';
    nddtState.format = '';
    nddtState.cbql = '';
    nddtState.ratingLevel = '';
    nddtState.searchQuery = '';
    const sInput = document.getElementById('searchNddtInput');
    if (sInput) sInput.value = '';

    populateNddtFilterDropdowns();
    applyNddtFilters();
  }

  function attachNddtEventListeners() {
    // Bookmark buttons (Mẫu mới / Mẫu cũ)
    const btnBmNew = document.getElementById('bmNddtNew');
    const btnBmOld = document.getElementById('bmNddtOld');
    if (btnBmNew) btnBmNew.addEventListener('click', () => switchNddtTemplate('new'));
    if (btnBmOld) btnBmOld.addEventListener('click', () => switchNddtTemplate('old'));

    // Preset pills & Date range inputs (unified End Date rule)
    const nddtDateCfg = {
      stateObj: nddtState,
      startInputId: 'nddtStartDate',
      endInputId: 'nddtEndDate',
      applyBtnId: 'btnApplyNddtDate',
      clearBtnId: 'btnClearNddtDate',
      pillSelector: '#nddtPresetPills .pill',
      pillAttr: 'preset',
      allIsYear: false,
      onApply: applyNddtFilters
    };
    bindScreenDateRangeControls(nddtDateCfg);

    // Dropdowns
    const progSelect = document.getElementById('filterNddtProgram');
    if (progSelect) {
      progSelect.addEventListener('change', (e) => {
        nddtState.program = e.target.value;
        applyNddtFilters();
      });
    }

    const fmtSelect = document.getElementById('filterNddtFormat');
    if (fmtSelect) {
      fmtSelect.addEventListener('change', (e) => {
        nddtState.format = e.target.value;
        applyNddtFilters();
      });
    }

    const cbqlSelect = document.getElementById('filterNddtCbql');
    if (cbqlSelect) {
      cbqlSelect.addEventListener('change', (e) => {
        nddtState.cbql = e.target.value;
        applyNddtFilters();
      });
    }

    const ratingSelect = document.getElementById('filterNddtRatingLevel');
    if (ratingSelect) {
      ratingSelect.addEventListener('change', (e) => {
        nddtState.ratingLevel = e.target.value;
        applyNddtFilters();
      });
    }

    // Search
    const searchInp = document.getElementById('searchNddtInput');
    if (searchInp) {
      searchInp.addEventListener('input', (e) => {
        nddtState.searchQuery = e.target.value.toLowerCase().trim();
        applyNddtFilters();
      });
    }

    // Reset button
    const btnReset = document.getElementById('btnResetNddtFilters');
    if (btnReset) {
      btnReset.addEventListener('click', () => {
        resetScreenDateRangeUi(nddtDateCfg);
        nddtState.program = '';
        nddtState.format = '';
        nddtState.cbql = '';
        nddtState.ratingLevel = '';
        nddtState.searchQuery = '';

        if (progSelect) progSelect.value = '';
        if (fmtSelect) fmtSelect.value = '';
        if (cbqlSelect) cbqlSelect.value = '';
        if (ratingSelect) ratingSelect.value = '';
        if (searchInp) searchInp.value = '';

        applyNddtFilters();
        showToast('Đã đặt lại toàn bộ bộ lọc Nội dung đào tạo', 'info');
      });
    }

    // Toggle comparison chart view
    const btnProg = document.getElementById('btnNddtViewProgram');
    const btnClass = document.getElementById('btnNddtViewClass');
    if (btnProg && btnClass) {
      btnProg.addEventListener('click', () => {
        btnProg.classList.add('active');
        btnClass.classList.remove('active');
        nddtState.comparisonView = 'program';
        renderNddtComparisonChart();
      });
      btnClass.addEventListener('click', () => {
        btnClass.classList.add('active');
        btnProg.classList.remove('active');
        nddtState.comparisonView = 'class';
        renderNddtComparisonChart();
      });
    }

    // Table sorting
    document.querySelectorAll('#nddtClassesTable th[data-nddt-sort]').forEach(th => {
      th.addEventListener('click', () => {
        const col = th.dataset.nddtSort;
        if (nddtCurrentSort.column === col) {
          nddtCurrentSort.dir = nddtCurrentSort.dir === 'asc' ? 'desc' : 'asc';
        } else {
          nddtCurrentSort.column = col;
          nddtCurrentSort.dir = 'desc';
        }
        renderNddtTable();
      });
    });

    // Export buttons
    const btnExportExcel = document.getElementById('btnExportNddtExcel');
    if (btnExportExcel) {
      btnExportExcel.addEventListener('click', () => exportNddtToCsv(true));
    }
    const btnExportCsv = document.getElementById('btnExportNddtCsv');
    if (btnExportCsv) {
      btnExportCsv.addEventListener('click', () => exportNddtToCsv(false));
    }
  }

  function applyNddtFilters() {
    filteredNddtItems = allNddtItems.filter(item => {
      // 1. Unified Time / Date Range Filter (Ngày kết thúc lớp)
      if (!matchesItemTimeFilter(item, nddtState, TODAY_STR)) return false;

      // 2. Program Filter
      if (nddtState.program && item.chuong_trinh !== nddtState.program) return false;

      // 3. Format Filter
      if (nddtState.format && item.hinh_thuc_hoc !== nddtState.format) return false;

      // 4. CBQL Filter
      if (nddtState.cbql && item.cbql !== nddtState.cbql) return false;

      // 5. Rating Level Filter
      if (nddtState.ratingLevel) {
        if (nddtState.ratingLevel === 'high' && item.diem_tb < 3.8) return false;
        if (nddtState.ratingLevel === 'medium' && (item.diem_tb < 3.5 || item.diem_tb >= 3.8)) return false;
        if (nddtState.ratingLevel === 'low' && item.diem_tb >= 3.5) return false;
      }

      // 6. Search Query
      if (nddtState.searchQuery) {
        const q = nddtState.searchQuery;
        const text = ((item.ma_lop || '') + ' ' + (item.chuong_trinh || '') + ' ' + (item.ten_ct_full || '') + ' ' + (item.cbql || '')).toLowerCase();
        if (!text.includes(q)) return false;
      }

      return true;
    });
    window.filteredNddtItems = filteredNddtItems;

    updateNddtKPIs();
    renderNddtCharts();
    renderNddtTable();
  }

  function updateNddtKPIs() {
    const classCountElem = document.getElementById('kpiNddtClassCount');
    const programCountElem = document.getElementById('kpiNddtProgramCount');
    const totalVotesElem = document.getElementById('kpiNddtTotalVotes');
    const avgScoreElem = document.getElementById('kpiNddtAvgScore');
    const ratingBadgeElem = document.getElementById('kpiNddtScoreRatingBadge');
    const posRateElem = document.getElementById('kpiNddtPosRate');
    const crit1Elem = document.getElementById('kpiCrit1Score');
    const crit2Elem = document.getElementById('kpiCrit2Score');
    const crit3Elem = document.getElementById('kpiCrit3Score');

    const uniqueClasses = new Set(filteredNddtItems.map(r => r.ma_lop).filter(Boolean));
    const uniquePrograms = new Set(filteredNddtItems.map(r => r.chuong_trinh).filter(Boolean));

    const totalVotes = filteredNddtItems.reduce((sum, r) => sum + (r.tong_phieu || 0), 0);

    // Sum criteria votes
    let c1 = { pts: 0, n: 0, pos: 0 };
    let c2 = { pts: 0, n: 0, pos: 0 };
    let c3 = { pts: 0, n: 0, pos: 0 };

    filteredNddtItems.forEach(r => {
      c1.pts += (4 * r.c1_4 + 3 * r.c1_3 + 2 * r.c1_2 + 1 * r.c1_1);
      c1.n += r.c1_n;
      c1.pos += (r.c1_4 + r.c1_3);

      c2.pts += (4 * r.c2_4 + 3 * r.c2_3 + 2 * r.c2_2 + 1 * r.c2_1);
      c2.n += r.c2_n;
      c2.pos += (r.c2_4 + r.c2_3);

      c3.pts += (4 * r.c3_4 + 3 * r.c3_3 + 2 * r.c3_2 + 1 * r.c3_1);
      c3.n += r.c3_n;
      c3.pos += (r.c3_4 + r.c3_3);
    });

    const s1 = c1.n > 0 ? c1.pts / c1.n : 0;
    const s2 = c2.n > 0 ? c2.pts / c2.n : 0;
    const s3 = c3.n > 0 ? c3.pts / c3.n : 0;

    const validCriteria = [s1, s2, s3].filter(s => s > 0);
    const overallAvg = validCriteria.length > 0 ? (validCriteria.reduce((a, b) => a + b, 0) / validCriteria.length) : 0;

    const totalCritVotes = c1.n + c2.n + c3.n;
    const totalPosVotes = c1.pos + c2.pos + c3.pos;
    const posRate = totalCritVotes > 0 ? (totalPosVotes / totalCritVotes * 100) : 0;

    if (classCountElem) classCountElem.textContent = uniqueClasses.size.toLocaleString('vi-VN');
    if (programCountElem) programCountElem.textContent = uniquePrograms.size.toLocaleString('vi-VN');
    if (totalVotesElem) totalVotesElem.textContent = totalVotes.toLocaleString('vi-VN');
    if (avgScoreElem) avgScoreElem.textContent = overallAvg > 0 ? overallAvg.toFixed(2) : '-';
    if (posRateElem) posRateElem.textContent = posRate > 0 ? posRate.toFixed(1) : '0.0';

    if (ratingBadgeElem) {
      if (overallAvg >= 3.8) {
        ratingBadgeElem.textContent = 'Đánh giá chung: Rất tốt / Xuất sắc';
        ratingBadgeElem.style.color = '#0F5132';
      } else if (overallAvg >= 3.5) {
        ratingBadgeElem.textContent = 'Đánh giá chung: Tốt / Đạt chuẩn';
        ratingBadgeElem.style.color = '#10B981';
      } else if (overallAvg > 0) {
        ratingBadgeElem.textContent = 'Đánh giá chung: Cần rà soát';
        ratingBadgeElem.style.color = '#D97706';
      } else {
        ratingBadgeElem.textContent = 'Chưa có dữ liệu đánh giá';
        ratingBadgeElem.style.color = 'var(--text-muted)';
      }
    }

    if (crit1Elem) crit1Elem.textContent = s1 > 0 ? s1.toFixed(2) : '-';
    if (crit2Elem) crit2Elem.textContent = s2 > 0 ? s2.toFixed(2) : '-';
    if (crit3Elem) crit3Elem.textContent = s3 > 0 ? s3.toFixed(2) : '-';

    // Option 1 Bento mini-visuals (real data from filteredNddtItems)
    const clsSeries = buildBentoMonthlySeries(filteredNddtItems, arr => new Set(arr.map(r => r.ma_lop).filter(Boolean)).size);
    const progSeries = buildBentoMonthlySeries(filteredNddtItems, arr => new Set(arr.map(r => r.chuong_trinh).filter(Boolean)).size);
    const voteSeries = buildBentoMonthlySeries(filteredNddtItems, arr => arr.reduce((sum, r) => sum + (r.tong_phieu || 0), 0));

    const clsSparkEl = document.getElementById('kpiNddtClassSpark');
    if (clsSparkEl) clsSparkEl.innerHTML = renderBentoAreaSparklineSvg(clsSeries, '#AE1C3F', 's2ClassGrad', 68, 28);
    const progSparkEl = document.getElementById('kpiNddtProgSpark');
    if (progSparkEl) progSparkEl.innerHTML = renderBentoBarSparklineSvg(progSeries, '#7E22CE', ['#E9D5FF', '#C084FC', '#A855F7'], 62, 28);
    const progMonthsEl = document.getElementById('kpiNddtProgMonthsPill');
    if (progMonthsEl) progMonthsEl.textContent = progSeries.filter(p => p.val > 0).length + ' tháng';
    const votesSparkEl = document.getElementById('kpiNddtVotesSpark');
    if (votesSparkEl) votesSparkEl.innerHTML = renderBentoAreaSparklineSvg(voteSeries, '#0284C7', 's2VoteGrad', 68, 28);

    const scoreBarEl = document.getElementById('kpiNddtScoreBar');
    if (scoreBarEl) scoreBarEl.style.width = overallAvg > 0 ? Math.min(100, (overallAvg / 4) * 100).toFixed(1) + '%' : '0%';
    const posDonutEl = document.getElementById('kpiNddtPosDonut');
    if (posDonutEl) {
      const ringClr = posRate >= 80 ? '#059669' : (posRate >= 50 ? '#D97706' : '#EF4444');
      posDonutEl.innerHTML = renderBentoDonutRingHtml(posRate, ringClr, '#D1FAE5', Math.round(posRate) + '%');
    }
    const c1Bar = document.getElementById('kpiCrit1Bar');
    if (c1Bar) c1Bar.style.width = s1 > 0 ? Math.min(100, (s1 / 4) * 100).toFixed(1) + '%' : '0%';
    const c2Bar = document.getElementById('kpiCrit2Bar');
    if (c2Bar) c2Bar.style.width = s2 > 0 ? Math.min(100, (s2 / 4) * 100).toFixed(1) + '%' : '0%';
    const c3Bar = document.getElementById('kpiCrit3Bar');
    if (c3Bar) c3Bar.style.width = s3 > 0 ? Math.min(100, (s3 / 4) * 100).toFixed(1) + '%' : '0%';
  }

  function renderNddtCharts() {
    renderNddtStackedBarChart();
    renderNddtComparisonChart();
  }

  function renderNddtStackedBarChart() {
    const canvas = document.getElementById('nddtStackedBarChart');
    if (!canvas) return;

    if (nddtCharts.stackedBar) {
      nddtCharts.stackedBar.destroy();
      nddtCharts.stackedBar = null;
    }

    // Sum votes for the 3 criteria
    let c1 = { 4: 0, 3: 0, 2: 0, 1: 0, n: 0 };
    let c2 = { 4: 0, 3: 0, 2: 0, 1: 0, n: 0 };
    let c3 = { 4: 0, 3: 0, 2: 0, 1: 0, n: 0 };

    filteredNddtItems.forEach(r => {
      c1[4] += r.c1_4; c1[3] += r.c1_3; c1[2] += r.c1_2; c1[1] += r.c1_1; c1.n += r.c1_n;
      c2[4] += r.c2_4; c2[3] += r.c2_3; c2[2] += r.c2_2; c2[1] += r.c2_1; c2.n += r.c2_n;
      c3[4] += r.c3_4; c3[3] += r.c3_3; c3[2] += r.c3_2; c3[1] += r.c3_1; c3.n += r.c3_n;
    });

    const calcP = (crit, lvl) => crit.n > 0 ? (crit[lvl] / crit.n * 100) : 0;

    const dataTot = [calcP(c1, 4), calcP(c2, 4), calcP(c3, 4)];
    const dataKha = [calcP(c1, 3), calcP(c2, 3), calcP(c3, 3)];
    const dataBt = [calcP(c1, 2), calcP(c2, 2), calcP(c3, 2)];
    const dataHc = [calcP(c1, 1), calcP(c2, 1), calcP(c3, 1)];

    const rawVotes = [c1, c2, c3];

    // Dynamic criteria labels according to active template
    const tplCfg = (typeof NDDT_CRITERIA_CONFIG !== 'undefined' && NDDT_CRITERIA_CONFIG[nddtActiveTemplate])
      ? NDDT_CRITERIA_CONFIG[nddtActiveTemplate]
      : { chartLabels: ['1. Tiêu chí 1', '2. Tiêu chí 2', '3. Tiêu chí 3'] };

    const ctx = canvas.getContext('2d');
    nddtCharts.stackedBar = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: tplCfg.chartLabels,
        datasets: [
          {
            label: 'Tốt (4 điểm)',
            data: dataTot,
            backgroundColor: '#1E5E47', // Deep Emerald Green (êm dịu, sang trọng)
            hoverBackgroundColor: '#164E3A',
            borderRadius: 4,
            maxBarThickness: 28
          },
          {
            label: 'Khá (3 điểm)',
            data: dataKha,
            backgroundColor: '#48A97C', // Mint Jade Green (tươi sáng nhưng không chói lóa)
            hoverBackgroundColor: '#3A966B',
            borderRadius: 4,
            maxBarThickness: 28
          },
          {
            label: 'Bình thường (2 điểm)',
            data: dataBt,
            backgroundColor: '#D68B35', // Warm Amber Ochre (ấm áp, không gắt)
            hoverBackgroundColor: '#C27A26',
            borderRadius: 4,
            maxBarThickness: 28
          },
          {
            label: 'Hạn chế (1 điểm)',
            data: dataHc,
            backgroundColor: '#C84646', // Soft Coral Brick Red (đỏ gạch dịu nhẹ, không lóa)
            hoverBackgroundColor: '#B33838',
            borderRadius: 4,
            maxBarThickness: 28
          }
        ]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            stacked: true,
            max: 100,
            ticks: {
              callback: v => v + '%',
              font: { family: 'Plus Jakarta Sans', weight: '600', size: 10 }
            },
            grid: { color: '#E2E8F0' }
          },
          y: {
            stacked: true,
            ticks: {
              font: { family: 'Plus Jakarta Sans', weight: '700', size: 11 },
              color: '#374151'
            },
            grid: { display: false }
          }
        },
        plugins: {
          legend: {
            position: 'top',
            labels: {
              boxWidth: 12,
              font: { family: 'Plus Jakarta Sans', weight: '700', size: 10.5 },
              color: '#374151'
            }
          },
          tooltip: {
            backgroundColor: '#1E293B',
            titleFont: { family: 'Plus Jakarta Sans', weight: '700' },
            bodyFont: { family: 'Plus Jakarta Sans' },
            padding: 10,
            cornerRadius: 6,
            callbacks: {
              label: function (context) {
                const datasetLabel = context.dataset.label || '';
                const pct = context.parsed.x.toFixed(1) + '%';
                const critIdx = context.dataIndex;
                const crit = rawVotes[critIdx];
                let count = 0;
                if (context.datasetIndex === 0) count = crit[4];
                else if (context.datasetIndex === 1) count = crit[3];
                else if (context.datasetIndex === 2) count = crit[2];
                else if (context.datasetIndex === 3) count = crit[1];
                return datasetLabel + ': ' + pct + ' (' + count + ' phiếu)';
              }
            }
          }
        }
      }
    });
  }

  function renderNddtComparisonChart() {
    const canvas = document.getElementById('nddtComparisonChart');
    if (!canvas) return;

    if (nddtCharts.comparison) {
      nddtCharts.comparison.destroy();
      nddtCharts.comparison = null;
    }

    // Group filteredNddtItems by program
    const pMap = {};
    filteredNddtItems.forEach(r => {
      const p = r.chuong_trinh || 'Khác';
      if (!pMap[p]) {
        pMap[p] = {
          name: p,
          c1_pts: 0, c1_n: 0,
          c2_pts: 0, c2_n: 0,
          c3_pts: 0, c3_n: 0,
          classes: 0,
          votes: 0
        };
      }
      pMap[p].c1_pts += (r.c1_score * (r.c1_n || 1));
      pMap[p].c1_n += (r.c1_n || 1);
      pMap[p].c2_pts += (r.c2_score * (r.c2_n || 1));
      pMap[p].c2_n += (r.c2_n || 1);
      pMap[p].c3_pts += (r.c3_score * (r.c3_n || 1));
      pMap[p].c3_n += (r.c3_n || 1);
      pMap[p].classes++;
      pMap[p].votes += (r.tong_phieu || 0);
    });

    const progList = Object.keys(pMap).map(p => {
      const item = pMap[p];
      const s1 = item.c1_n > 0 ? item.c1_pts / item.c1_n : 0;
      const s2 = item.c2_n > 0 ? item.c2_pts / item.c2_n : 0;
      const s3 = item.c3_n > 0 ? item.c3_pts / item.c3_n : 0;
      const avg = (s1 + s2 + s3) / 3;
      return {
        name: p,
        s1: Number(s1.toFixed(2)),
        s2: Number(s2.toFixed(2)),
        s3: Number(s3.toFixed(2)),
        avg: Number(avg.toFixed(2)),
        classes: item.classes,
        votes: item.votes
      };
    }).sort((a, b) => b.avg - a.avg);

    // Update count hint
    const progHint = document.getElementById('nddtProgCountHint');
    if (progHint) progHint.textContent = progList.length;

    // Calculate dynamic width for smooth horizontal scrolling
    const scrollInner = document.getElementById('nddtComparisonScrollInner');
    const scrollOuter = document.getElementById('nddtComparisonScrollOuter');
    if (scrollInner) {
      const outerWidth = scrollOuter ? scrollOuter.clientWidth : 650;
      const calcWidth = Math.max(outerWidth, progList.length * 54);
      scrollInner.style.width = calcWidth + 'px';
    }

    const labels = progList.map(p => p.name);
    const data1 = progList.map(p => p.s1);
    const data2 = progList.map(p => p.s2);
    const data3 = progList.map(p => p.s3);

    // Criteria labels based on active template (Mẫu mới vs Mẫu cũ)
    const tplCfg = (typeof NDDT_CRITERIA_CONFIG !== 'undefined' && NDDT_CRITERIA_CONFIG[nddtActiveTemplate])
      ? NDDT_CRITERIA_CONFIG[nddtActiveTemplate]
      : { chartLabels: ['TC1', 'TC2', 'TC3'] };

    // Expanded Y-Axis Scale starting at 3.0 (or lower if score drops) so lines have vertical breathing room
    const allScores = [...data1, ...data2, ...data3].filter(s => s > 0);
    const minVal = allScores.length > 0 ? Math.min(...allScores) : 3.0;
    const yMin = minVal < 3.0 ? Math.max(2.0, Math.floor((minVal - 0.1) * 10) / 10) : 3.0;

    const ctx = canvas.getContext('2d');
    nddtCharts.comparison = new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          {
            label: tplCfg.chartLabels[0],
            data: data1,
            borderColor: '#A12846',
            backgroundColor: makeAgChartGradient('rgba(161, 40, 70, 0.14)', 'rgba(161, 40, 70, 0.0)'),
            fill: true,
            pointBackgroundColor: '#FFFFFF',
            pointBorderColor: '#A12846',
            pointBorderWidth: 2.3,
            pointRadius: 4.5,
            pointHoverRadius: 7,
            pointStyle: 'circle',
            tension: 0.28,
            borderWidth: 2.8,
            clip: false
          },
          {
            label: tplCfg.chartLabels[1],
            data: data2,
            borderColor: '#24825F',
            backgroundColor: '#24825F',
            pointBackgroundColor: '#FFFFFF',
            pointBorderColor: '#24825F',
            pointBorderWidth: 2.3,
            pointRadius: 4.8,
            pointHoverRadius: 7,
            pointStyle: 'rectRot',
            tension: 0.28,
            borderWidth: 2.6,
            clip: false
          },
          {
            label: tplCfg.chartLabels[2],
            data: data3,
            borderColor: '#2E6DA4',
            backgroundColor: '#2E6DA4',
            pointBackgroundColor: '#FFFFFF',
            pointBorderColor: '#2E6DA4',
            pointBorderWidth: 2.3,
            pointRadius: 4.8,
            pointHoverRadius: 7,
            pointStyle: 'triangle',
            tension: 0.28,
            borderWidth: 2.6,
            clip: false
          }
        ]
      },
      options: {
        devicePixelRatio: getAgChartDpr(),
        responsive: true,
        maintainAspectRatio: false,
        layout: { padding: { top: 14, right: 10, left: 4 } },
        interaction: {
          mode: 'index',
          intersect: false
        },
        scales: {
          y: {
            min: yMin,
            max: 4.05,
            border: { display: false, dash: [4, 4] },
            ticks: {
              stepSize: 0.2,
              callback: v => v > 4.01 ? '' : Number(v).toFixed(1),
              font: { family: 'Plus Jakarta Sans', weight: '600', size: 10.5 },
              color: '#475569'
            },
            grid: { color: 'rgba(203, 213, 225, 0.55)' }
          },
          x: {
            border: { display: false },
            ticks: {
              autoSkip: false,
              maxRotation: 45,
              minRotation: 45,
              font: { family: 'Plus Jakarta Sans', weight: '700', size: 10 },
              color: '#334155'
            },
            grid: { display: false }
          }
        },
        plugins: {
          legend: {
            position: 'top',
            labels: {
              boxWidth: 11,
              usePointStyle: true,
              font: { family: 'Plus Jakarta Sans', weight: '700', size: 11 },
              color: '#334155',
              padding: 12
            }
          },
          agBenchmark: {
            value: 3.5,
            label: 'Ngưỡng Đạt chuẩn (3.50)',
            color: 'rgba(5, 150, 105, 0.65)',
            pillBg: 'rgba(236, 253, 245, 0.94)',
            textColor: '#0F5132',
            scaleId: 'y'
          },
          tooltip: getAgExecutiveTooltipBase({
            callbacks: {
              title: function (items) {
                if (!items || items.length === 0) return '';
                const idx = items[0].dataIndex;
                const prog = progList[idx];
                return 'Chương trình: ' + prog.name + ' (' + prog.classes + ' lớp - ' + prog.votes + ' phiếu)';
              },
              label: function (context) {
                const label = context.dataset.label || '';
                const val = context.parsed.y;
                return label + ': ' + val.toFixed(2) + ' / 4.0';
              }
            }
          })
        }
      },
      plugins: [agChartCrosshairPlugin, agChartBenchmarkPlugin]
    });

    // Enable drag-to-scroll on horizontal container
    if (scrollOuter && !scrollOuter._hasDragScroll) {
      scrollOuter._hasDragScroll = true;
      let isDown = false;
      let startX = 0;
      let scrollLeft = 0;

      scrollOuter.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - scrollOuter.offsetLeft;
        scrollLeft = scrollOuter.scrollLeft;
      });
      scrollOuter.addEventListener('mouseleave', () => { isDown = false; });
      scrollOuter.addEventListener('mouseup', () => { isDown = false; });
      scrollOuter.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - scrollOuter.offsetLeft;
        const walk = (x - startX) * 1.5;
        scrollOuter.scrollLeft = scrollLeft - walk;
      });
    }
  }

  function renderNddtTable() {
    const tbody = document.getElementById('nddtTableBody');
    const filteredCountElem = document.getElementById('nddtTableFilteredCount');
    const totalCountElem = document.getElementById('nddtTableTotalCount');
    const statusCountElem = document.getElementById('nddtTableStatusCount');

    const distinctFiltered = new Set(filteredNddtItems.map(c => (c.ma_lop || '').trim().toLowerCase()).filter(Boolean)).size;
    const distinctTotal = new Set(allNddtItems.map(c => (c.ma_lop || '').trim().toLowerCase()).filter(Boolean)).size;

    if (totalCountElem) totalCountElem.textContent = distinctTotal.toLocaleString();
    if (filteredCountElem) filteredCountElem.textContent = distinctFiltered.toLocaleString();
    if (statusCountElem) statusCountElem.textContent = distinctFiltered.toLocaleString();

    if (!tbody) return;

    if (filteredNddtItems.length === 0) {
      tbody.innerHTML = '<tr><td colspan="11" style="text-align: center; padding: 2.5rem; color: var(--text-muted);"><i class="fa-solid fa-inbox" style="font-size: 2rem; margin-bottom: 0.5rem; display: block;"></i> Không có lớp học nào thỏa mãn điều kiện lọc. Hãy chọn lại bộ lọc.</td></tr>';
      return;
    }

    // Sort items
    const sorted = [...filteredNddtItems].sort((a, b) => {
      let va = a[nddtCurrentSort.column];
      let vb = b[nddtCurrentSort.column];

      if (typeof va === 'string') va = va.toLowerCase();
      if (typeof vb === 'string') vb = vb.toLowerCase();

      if (va < vb) return nddtCurrentSort.dir === 'asc' ? -1 : 1;
      if (va > vb) return nddtCurrentSort.dir === 'asc' ? 1 : -1;
      return 0;
    });

    const html = sorted.map((r, idx) => {
      // Mini score bars
      const renderMiniBar = (score) => {
        const pct = Math.min(100, Math.max(0, (score / 4.0) * 100)).toFixed(0);
        let color = '#10B981';
        if (score < 3.5) color = '#D97706';
        if (score < 3.0) color = '#EF4444';
        return '<div class="mini-score-bar-wrapper"><span class="mini-score-val">' + score.toFixed(2) + '</span><div class="mini-score-track"><div class="mini-score-fill" style="width: ' + pct + '%; background: ' + color + ';"></div></div></div>';
      };

      const badgeHtml = getFormatBadge(r);

      return '<tr onclick="window.openNddtModalById(' + r.id + ')" style="cursor: pointer;">' +
        '<td style="text-align: center; color: var(--text-muted); font-size: 0.76rem;">' + (idx + 1) + '</td>' +
        '<td>' +
        '<div style="font-weight: 800; color: var(--brand-primary); font-size: 0.82rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="' + r.ma_lop + '">' + r.ma_lop + '</div>' +
        '<div style="font-size: 0.74rem; color: var(--text-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; line-height: 1.25;" title="' + (r.ten_ct_full || r.chuong_trinh) + '">' +
        (r.ten_ct_full || r.chuong_trinh) +
        '</div>' +
        '</td>' +
        '<td style="text-align: center;">' + badgeHtml + '</td>' +
        '<td style="font-size: 0.76rem; line-height: 1.3; overflow: hidden;">' +
        '<div style="white-space: nowrap;">' + (r.ngay_bd_raw || '') + (r.ngay_kt_raw ? ' — ' + r.ngay_kt_raw : '') + '</div>' +
        '<div style="font-size: 0.71rem; color: var(--text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="' + (r.cbql || '') + '"><i class="fa-solid fa-user-tie"></i> ' + (r.cbql || 'Chưa cập nhật') + '</div>' +
        '</td>' +
        '<td style="text-align: center; font-weight: 800; color: #0284C7; font-size: 0.84rem;">' + r.tong_phieu + '</td>' +
        '<td>' + renderMiniBar(r.c1_score) + '</td>' +
        '<td>' + renderMiniBar(r.c2_score) + '</td>' +
        '<td>' + renderMiniBar(r.c3_score) + '</td>' +
        '<td style="text-align: center; font-size: 0.88rem; font-weight: 800; color: var(--brand-primary);">' + r.diem_tb.toFixed(2) + '</td>' +
        '<td style="text-align: center;">' +
        '<span class="badge" style="background: #ECFDF5; color: #0F5132; font-weight: 700; font-size: 0.74rem; padding: 0.15rem 0.35rem;">' + r.ty_le_tich_cuc.toFixed(1) + '%</span>' +
        '</td>' +
        '<td style="text-align: center;" onclick="event.stopPropagation(); window.openNddtModalById(' + r.id + ');">' +
        '<button class="btn-detail-nddt" type="button" title="Xem phân rã 4 mức đánh giá">' +
        '<i class="fa-solid fa-chart-pie"></i> Chi tiết' +
        '</button>' +
        '</td>' +
        '</tr>';
    }).join('');

    tbody.innerHTML = html;
  }

  function exportNddtToCsv(isExcelFormat) {
    if (!filteredNddtItems || filteredNddtItems.length === 0) {
      showToast('Không có dữ liệu để xuất!', 'warning');
      return;
    }

    const headers = [
      'STT',
      'Mã Lớp',
      'Chương Trình',
      'Tên Đầy Đủ',
      'Hình Thức',
      'Ngày Bắt Đầu',
      'Ngày Kết Thúc',
      'CBQL',
      'Số Phiếu',
      'TC1 Phù Hợp (Điểm TB)',
      'TC2 Thực Tiễn (Điểm TB)',
      'TC3 Áp Dụng (Điểm TB)',
      'Điểm TB Chung (Thang 4.0)',
      'Tỷ Lệ Tích Cực (%)'
    ];

    const escapeCsv = (val) => {
      if (val === null || val === undefined) return '""';
      const str = String(val).replace(/"/g, '""');
      return '"' + str + '"';
    };

    const rows = [headers.map(escapeCsv).join(',')];

    filteredNddtItems.forEach((r, idx) => {
      rows.push([
        escapeCsv(idx + 1),
        escapeCsv(r.ma_lop),
        escapeCsv(r.chuong_trinh),
        escapeCsv(r.ten_ct_full || ''),
        escapeCsv(r.hinh_thuc_hoc),
        escapeCsv(r.ngay_bd_raw),
        escapeCsv(r.ngay_kt_raw),
        escapeCsv(r.cbql),
        escapeCsv(r.tong_phieu),
        escapeCsv(r.c1_score.toFixed(2)),
        escapeCsv(r.c2_score.toFixed(2)),
        escapeCsv(r.c3_score.toFixed(2)),
        escapeCsv(r.diem_tb.toFixed(2)),
        escapeCsv(r.ty_le_tich_cuc.toFixed(1) + '%')
      ].join(','));
    });

    const csvContent = '\uFEFF' + rows.join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    link.setAttribute('href', url);
    link.setAttribute('download', 'Bao_cao_danh_gia_Noi_dung_dao_tao_' + dateStr + (isExcelFormat ? '.csv' : '.csv'));
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('Đã xuất thành công ' + filteredNddtItems.length + ' bản ghi đánh giá Nội dung đào tạo!', 'success');
  }

  async function syncNddtOldGoogleSheetData(sheetUrl, options = {}) {
    if (isNddtOldSyncing) return;
    isNddtOldSyncing = true;
    const isSilent = Boolean(options.silent);
    try {
      const targetUrl = sheetUrl || getDefaultNddtOldUrl();
      if (!targetUrl) return;

      const csvUrl = getGoogleSheetCsvExportUrl(targetUrl);
      const fetchUrl = csvUrl + (csvUrl.includes('?') ? '&' : '?') + '_t=' + Date.now();

      const res = await fetch(fetchUrl, { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP error ' + res.status);
      const csvText = await res.text();
      const parsed = parseCsvToNddtItems(csvText);

      if (parsed && parsed.length > 0) {
        nddtOldItems = parsed;
        normalizeAllModuleData();
        try {
          localStorage.setItem(STORAGE_KEY_NDDT_OLD_DATA, JSON.stringify(nddtOldItems));
        } catch (stErr) { }

        if (nddtActiveTemplate === 'old') {
          allNddtItems = nddtOldItems;
          window.allNddtItems = allNddtItems;
          populateNddtFilterDropdowns();
          if (activeView === 'content') applyNddtFilters();
        }

        updateBookmarkBadges();
        refreshActiveReportViews();

        if (!isSilent) {
          showToast('Đã đồng bộ ' + nddtOldItems.length + ' lớp đánh giá Mẫu cũ từ Google Sheet!', 'success');
        }
      }
    } catch (e) {
      console.warn('NDDT Old sheet sync error:', e);
    } finally {
      isNddtOldSyncing = false;
    }
  }

  async function syncNddtGoogleSheetData(sheetUrl, options = {}) {
    if (isNddtSyncing) return;
    isNddtSyncing = true;
    const isSilent = Boolean(options.silent);
    try {
      const targetUrl = sheetUrl || getDefaultNddtUrl();
      if (!targetUrl) return;

      let csvUrl = getGoogleSheetCsvExportUrl(targetUrl);
      if (csvUrl.includes('script.google.com') || csvUrl.includes('macros/s/')) {
        if (!csvUrl.includes('gid=') && !csvUrl.includes('sheet=')) {
          csvUrl += (csvUrl.includes('?') ? '&' : '?') + 'gid=0';
        }
      }
      const fetchUrl = csvUrl + (csvUrl.includes('?') ? '&' : '?') + '_t=' + Date.now();

      const res = await fetch(fetchUrl, { cache: 'no-store', redirect: 'follow' });
      if (!res.ok) throw new Error('HTTP error ' + res.status);
      const csvText = await res.text();
      const parsed = parseCsvToNddtItems(csvText);

      if (parsed && parsed.length > 0) {
        nddtNewItems = parsed;
        normalizeAllModuleData();
        if (nddtActiveTemplate === 'new') {
          allNddtItems = nddtNewItems;
          window.allNddtItems = allNddtItems;
        }
        try {
          localStorage.setItem(STORAGE_KEY_NDDT_DATA, JSON.stringify(nddtNewItems));
        } catch (stErr) {
          console.warn('Could not save NDDT to localStorage:', stErr);
        }
        updateBookmarkBadges();
        populateNddtFilterDropdowns();
        if (activeView === 'content') applyNddtFilters();
        refreshActiveReportViews();

        if (!isSilent) {
          showToast('Đã đồng bộ ' + allNddtItems.length + ' lớp đánh giá nội dung từ Google Sheet!', 'success');
        }
      }
    } catch (e) {
      console.warn('NDDT sheet sync error:', e);
    } finally {
      isNddtSyncing = false;
    }
  }

  function parseCsvToNddtItems(csvText) {
    if (!csvText || csvText.trim().startsWith('<')) return [];
    const lines = csvText.split(/\r?\n/).filter(l => l.trim().length > 0);
    if (lines.length <= 1) return [];

    // Build rawClasses mapping if available
    const rawMap = new Map();
    if (typeof allClasses !== 'undefined' && Array.isArray(allClasses)) {
      allClasses.forEach(c => {
        if (c.ma_lop) rawMap.set(c.ma_lop.trim().toLowerCase(), c);
      });
    }

    const parseLine = (text) => {
      const p = [];
      let cur = '';
      let inQuotes = false;
      for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (c === '"') {
          if (inQuotes && text[i + 1] === '"') { cur += '"'; i++; }
          else { inQuotes = !inQuotes; }
        } else if (c === ',' && !inQuotes) {
          p.push(cur.trim());
          cur = '';
        } else {
          cur += c;
        }
      }
      p.push(cur.trim());
      return p;
    };

    const parseFlexibleDate = (dStr) => {
      if (!dStr) return '';
      dStr = dStr.trim();
      const parts = dStr.split('/');
      if (parts.length === 3) {
        const day = parts[0].padStart(2, '0');
        const month = parts[1].padStart(2, '0');
        const year = parts[2];
        return year + '-' + month + '-' + day;
      }
      const clean = dStr.replace(/\s*\([^)]*\)$/, '');
      const d = new Date(clean);
      if (!isNaN(d.getTime())) {
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return year + '-' + month + '-' + day;
      }
      return dStr;
    };

    const headerCols = parseLine(lines[0]);
    const headers = headerCols.map(h => h.trim().toLowerCase());

    // Strict schema check for NDDT CSV (must have Chương trình in col 0, Mã lớp, and 3 4-point criteria)
    if (headers[0] && headers[0].includes('địa điểm')) return [];
    let idxProg = headers.findIndex(h => h.includes('chương trình'));
    let idxMaLop = headers.findIndex(h => h.includes('mã lớp'));
    if (idxProg < 0 || idxMaLop < 0) return [];

    let idxFmt = headers.findIndex(h => h.includes('hình thức'));
    let idxNgayBd = headers.findIndex(h => h.includes('bắt đầu'));
    let idxNgayKt = headers.findIndex(h => h.includes('kết thúc'));
    let idxCbql = headers.findIndex(h => h.includes('cbql') || h.includes('cán bộ'));

    if (idxFmt < 0) idxFmt = 2;
    if (idxNgayBd < 0) idxNgayBd = 3;
    if (idxNgayKt < 0) idxNgayKt = 4;

    const c4Indices = [];
    headers.forEach((h, idx) => {
      if (h.startsWith('4 -') || h.startsWith('4-')) {
        c4Indices.push(idx);
      }
    });
    if (c4Indices.length !== 3) return [];

    const c1_start = c4Indices.length > 0 ? c4Indices[0] : 5;
    const c2_start = c4Indices.length > 1 ? c4Indices[1] : 9;
    const c3_start = c4Indices.length > 2 ? c4Indices[2] : 13;

    const items = [];
    for (let i = 1; i < lines.length; i++) {
      const cols = parseLine(lines[i]);
      const ct = cols[idxProg] || '';
      const maLop = cols[idxMaLop] || '';
      const fmt = cols[idxFmt] || '';
      const ngayBd = cols[idxNgayBd] || '';
      const ngayKt = cols[idxNgayKt] || '';

      if (!ct && !maLop) continue;

      const c1_4 = Number(cols[c1_start]) || 0;
      const c1_3 = Number(cols[c1_start + 1]) || 0;
      const c1_2 = Number(cols[c1_start + 2]) || 0;
      const c1_1 = Number(cols[c1_start + 3]) || 0;
      const c1_n = c1_4 + c1_3 + c1_2 + c1_1;
      const c1_score = c1_n > 0 ? (4 * c1_4 + 3 * c1_3 + 2 * c1_2 + 1 * c1_1) / c1_n : 0;
      const c1_pos = c1_n > 0 ? (c1_4 + c1_3) / c1_n * 100 : 0;

      const c2_4 = Number(cols[c2_start]) || 0;
      const c2_3 = Number(cols[c2_start + 1]) || 0;
      const c2_2 = Number(cols[c2_start + 2]) || 0;
      const c2_1 = Number(cols[c2_start + 3]) || 0;
      const c2_n = c2_4 + c2_3 + c2_2 + c2_1;
      const c2_score = c2_n > 0 ? (4 * c2_4 + 3 * c2_3 + 2 * c2_2 + 1 * c2_1) / c2_n : 0;
      const c2_pos = c2_n > 0 ? (c2_4 + c2_3) / c2_n * 100 : 0;

      const c3_4 = Number(cols[c3_start]) || 0;
      const c3_3 = Number(cols[c3_start + 1]) || 0;
      const c3_2 = Number(cols[c3_start + 2]) || 0;
      const c3_1 = Number(cols[c3_start + 3]) || 0;
      const c3_n = c3_4 + c3_3 + c3_2 + c3_1;
      const c3_score = c3_n > 0 ? (4 * c3_4 + 3 * c3_3 + 2 * c3_2 + 1 * c3_1) / c3_n : 0;
      const c3_pos = c3_n > 0 ? (c3_4 + c3_3) / c3_n * 100 : 0;

      const cbql = idxCbql >= 0 ? (cols[idxCbql] || '') : (cols[17] || '');
      const chk1 = Number(cols[18]) || 0;

      const validScores = [];
      if (c1_n > 0) validScores.push(c1_score);
      if (c2_n > 0) validScores.push(c2_score);
      if (c3_n > 0) validScores.push(c3_score);
      const avgScore = validScores.length > 0 ? (validScores.reduce((a, b) => a + b, 0) / validScores.length) : 0;

      const totalVotes = Math.max(c1_n, c2_n, c3_n, chk1);
      const totalPos = (c1_n > 0 || c2_n > 0 || c3_n > 0)
        ? ((c1_4 + c1_3 + c2_4 + c2_3 + c3_4 + c3_3) / ((c1_n + c2_n + c3_n) || 1) * 100)
        : 0;

      let tenCtFull = '';
      if (rawMap.has(maLop.toLowerCase())) {
        tenCtFull = rawMap.get(maLop.toLowerCase()).ten_ct || '';
      }

      items.push({
        id: i,
        chuong_trinh: ct,
        ma_lop: maLop,
        ten_ct_full: tenCtFull,
        hinh_thuc_hoc: fmt,
        ngay_bd_raw: ngayBd,
        ngay_kt_raw: ngayKt,
        ngay_bd: parseFlexibleDate(ngayBd),
        ngay_kt: parseFlexibleDate(ngayKt),
        c1_4, c1_3, c1_2, c1_1, c1_n, c1_score, c1_pos,
        c2_4, c2_3, c2_2, c2_1, c2_n, c2_score, c2_pos,
        c3_4, c3_3, c3_2, c3_1, c3_n, c3_score, c3_pos,
        diem_tb: avgScore,
        ty_le_tich_cuc: totalPos,
        tong_phieu: totalVotes,
        cbql
      });
    }
    return items;
  }



  // ==========================================================================
  // PHÂN HỆ: ĐÁNH GIÁ VỀ PHƯƠNG PHÁP, HÌNH THỨC ĐÀO TẠO (PPHTDT)
  // ==========================================================================

  function setupPphtdtModule() {
    populatePphtdtFilterDropdowns();
    attachPphtdtEventListeners();
    applyPphtdtFilters();
  }

  function populatePphtdtFilterDropdowns() {
    const progSelect = document.getElementById('filterPphtdtProgram');
    const fmtSelect = document.getElementById('filterPphtdtFormat');
    const cbqlSelect = document.getElementById('filterPphtdtCbql');

    if (!progSelect || !fmtSelect || !cbqlSelect) return;

    const programs = [...new Set(allPphtdtItems.map(c => c.chuong_trinh).filter(Boolean))].sort();
    const formats = [...new Set(allPphtdtItems.map(c => c.hinh_thuc_hoc).filter(Boolean))].sort();
    const cbqls = [...new Set(allPphtdtItems.map(c => c.cbql).filter(Boolean))].sort();

    progSelect.innerHTML = '<option value="">-- Tất cả Chương trình (' + programs.length + ') --</option>' +
      programs.map(p => '<option value="' + p + '">' + p + '</option>').join('');

    fmtSelect.innerHTML = '<option value="">-- Tất cả Hình thức (' + formats.length + ') --</option>' +
      formats.map(f => '<option value="' + f + '">' + f + '</option>').join('');

    cbqlSelect.innerHTML = '<option value="">-- Tất cả Cán bộ QL (' + cbqls.length + ') --</option>' +
      cbqls.map(q => '<option value="' + q + '">' + q + '</option>').join('');
  }

  function attachPphtdtEventListeners() {
    // 1. Preset Time Pills & Date Range Filter (unified End Date rule)
    const pphtdtDateCfg = {
      stateObj: pphtdtState,
      startInputId: 'pphtdtStartDate',
      endInputId: 'pphtdtEndDate',
      applyBtnId: 'btnApplyPphtdtDate',
      clearBtnId: 'btnClearPphtdtDate',
      pillSelector: '#pphtdtPresetPills .pill',
      pillAttr: 'preset',
      allIsYear: false,
      onApply: applyPphtdtFilters
    };
    bindScreenDateRangeControls(pphtdtDateCfg);

    // 2. Dropdown Filters
    const progSelect = document.getElementById('filterPphtdtProgram');
    if (progSelect) {
      progSelect.addEventListener('change', (e) => {
        pphtdtState.program = e.target.value;
        applyPphtdtFilters();
      });
    }

    const fmtSelect = document.getElementById('filterPphtdtFormat');
    if (fmtSelect) {
      fmtSelect.addEventListener('change', (e) => {
        pphtdtState.format = e.target.value;
        applyPphtdtFilters();
      });
    }

    const cbqlSelect = document.getElementById('filterPphtdtCbql');
    if (cbqlSelect) {
      cbqlSelect.addEventListener('change', (e) => {
        pphtdtState.cbql = e.target.value;
        applyPphtdtFilters();
      });
    }

    const ratingSelect = document.getElementById('filterPphtdtRatingLevel');
    if (ratingSelect) {
      ratingSelect.addEventListener('change', (e) => {
        pphtdtState.ratingLevel = e.target.value;
        applyPphtdtFilters();
      });
    }

    // 3. Search input
    const searchInp = document.getElementById('searchPphtdtInput');
    if (searchInp) {
      searchInp.addEventListener('input', (e) => {
        pphtdtState.searchQuery = (e.target.value || '').trim().toLowerCase();
        applyPphtdtFilters();
      });
    }

    // 4. Reset Filters
    const btnReset = document.getElementById('btnResetPphtdtFilters');
    if (btnReset) {
      btnReset.addEventListener('click', () => {
        resetScreenDateRangeUi(pphtdtDateCfg);
        pphtdtState.program = '';
        pphtdtState.format = '';
        pphtdtState.cbql = '';
        pphtdtState.ratingLevel = '';
        pphtdtState.searchQuery = '';

        if (progSelect) progSelect.value = '';
        if (fmtSelect) fmtSelect.value = '';
        if (cbqlSelect) cbqlSelect.value = '';
        if (ratingSelect) ratingSelect.value = '';
        if (searchInp) searchInp.value = '';

        applyPphtdtFilters();
        showToast('Đã đặt lại toàn bộ bộ lọc Phương pháp & Hình thức', 'info');
      });
    }

    // 5. Table Sorting
    document.querySelectorAll('#pphtdtClassesTable th[data-pphtdt-sort]').forEach(th => {
      th.addEventListener('click', () => {
        const col = th.dataset.pphtdtSort;
        if (pphtdtCurrentSort.column === col) {
          pphtdtCurrentSort.dir = pphtdtCurrentSort.dir === 'asc' ? 'desc' : 'asc';
        } else {
          pphtdtCurrentSort.column = col;
          pphtdtCurrentSort.dir = 'desc';
        }
        renderPphtdtTable();
      });
    });

    // 6. Export Buttons
    const btnExportExcel = document.getElementById('btnExportPphtdtExcel');
    if (btnExportExcel) {
      btnExportExcel.addEventListener('click', () => exportPphtdtToCsv(true));
    }
    const btnExportCsv = document.getElementById('btnExportPphtdtCsv');
    if (btnExportCsv) {
      btnExportCsv.addEventListener('click', () => exportPphtdtToCsv(false));
    }
  }

  function applyPphtdtFilters() {
    filteredPphtdtItems = allPphtdtItems.filter(item => {
      // 1. Unified Time / Date Range Filter (Ngày kết thúc lớp)
      if (!matchesItemTimeFilter(item, pphtdtState, TODAY_STR)) return false;

      // 2. Program Filter
      if (pphtdtState.program && item.chuong_trinh !== pphtdtState.program) return false;

      // 3. Format Filter
      if (pphtdtState.format && item.hinh_thuc_hoc !== pphtdtState.format) return false;

      // 4. CBQL Filter
      if (pphtdtState.cbql && item.cbql !== pphtdtState.cbql) return false;

      // 5. Rating Level Filter
      if (pphtdtState.ratingLevel) {
        if (pphtdtState.ratingLevel === 'high' && item.diem_tb < 3.8) return false;
        if (pphtdtState.ratingLevel === 'medium' && (item.diem_tb < 3.5 || item.diem_tb >= 3.8)) return false;
        if (pphtdtState.ratingLevel === 'low' && item.diem_tb >= 3.5) return false;
      }

      // 6. Search Query
      if (pphtdtState.searchQuery) {
        const q = pphtdtState.searchQuery;
        const text = ((item.ma_lop || '') + ' ' + (item.chuong_trinh || '') + ' ' + (item.ten_ct_full || '') + ' ' + (item.cbql || '')).toLowerCase();
        if (!text.includes(q)) return false;
      }

      return true;
    });
    window.filteredPphtdtItems = filteredPphtdtItems;

    updatePphtdtKPIs();
    renderPphtdtCharts();
    renderPphtdtTable();
  }

  function updatePphtdtKPIs() {
    const classCountElem = document.getElementById('kpiPphtdtClassCount');
    const programCountElem = document.getElementById('kpiPphtdtProgramCount');
    const totalVotesElem = document.getElementById('kpiPphtdtTotalVotes');
    const avgScoreElem = document.getElementById('kpiPphtdtAvgScore');
    const ratingBadgeElem = document.getElementById('kpiPphtdtScoreRatingBadge');
    const posRateElem = document.getElementById('kpiPphtdtPosRate');
    const crit1Elem = document.getElementById('kpiPphtdtCrit1Score');
    const crit2Elem = document.getElementById('kpiPphtdtCrit2Score');

    const uniqueClasses = new Set(filteredPphtdtItems.map(r => (r.ma_lop || '').trim().toLowerCase()).filter(Boolean));
    const uniquePrograms = new Set(filteredPphtdtItems.map(r => r.chuong_trinh).filter(Boolean));

    const totalVotes = filteredPphtdtItems.reduce((sum, r) => sum + (r.tong_phieu || 0), 0);

    let c1 = { pts: 0, n: 0, pos: 0 };
    let c2 = { pts: 0, n: 0, pos: 0 };

    filteredPphtdtItems.forEach(r => {
      c1.pts += (4 * r.c1_4 + 3 * r.c1_3 + 2 * r.c1_2 + 1 * r.c1_1);
      c1.n += r.c1_n;
      c1.pos += (r.c1_4 + r.c1_3);

      c2.pts += (4 * r.c2_4 + 3 * r.c2_3 + 2 * r.c2_2 + 1 * r.c2_1);
      c2.n += r.c2_n;
      c2.pos += (r.c2_4 + r.c2_3);
    });

    const s1 = c1.n > 0 ? c1.pts / c1.n : 0;
    const s2 = c2.n > 0 ? c2.pts / c2.n : 0;

    const validCriteria = [s1, s2].filter(s => s > 0);
    const overallAvg = validCriteria.length > 0 ? (validCriteria.reduce((a, b) => a + b, 0) / validCriteria.length) : 0;

    const totalCritVotes = c1.n + c2.n;
    const totalPosVotes = c1.pos + c2.pos;
    const posRate = totalCritVotes > 0 ? (totalPosVotes / totalCritVotes * 100) : 0;

    if (classCountElem) classCountElem.textContent = uniqueClasses.size.toLocaleString();
    if (programCountElem) programCountElem.textContent = uniquePrograms.size.toLocaleString();
    if (totalVotesElem) totalVotesElem.textContent = totalVotes.toLocaleString();
    if (avgScoreElem) avgScoreElem.textContent = overallAvg > 0 ? overallAvg.toFixed(2) : '-';

    if (ratingBadgeElem) {
      if (overallAvg >= 3.8) {
        ratingBadgeElem.textContent = 'Đánh giá chung: Xuất sắc / Rất tốt';
        ratingBadgeElem.style.color = '#0F5132';
      } else if (overallAvg >= 3.5) {
        ratingBadgeElem.textContent = 'Đánh giá chung: Tốt / Khá';
        ratingBadgeElem.style.color = '#1D4ED8';
      } else if (overallAvg > 0) {
        ratingBadgeElem.textContent = 'Đánh giá chung: Cần lưu ý cải thiện';
        ratingBadgeElem.style.color = '#B91C1C';
      } else {
        ratingBadgeElem.textContent = 'Chưa có dữ liệu đánh giá';
        ratingBadgeElem.style.color = 'var(--text-muted)';
      }
    }

    if (posRateElem) posRateElem.textContent = posRate.toFixed(1);
    if (crit1Elem) crit1Elem.textContent = s1 > 0 ? s1.toFixed(2) : '-';
    if (crit2Elem) crit2Elem.textContent = s2 > 0 ? s2.toFixed(2) : '-';

    // Option 1 Bento mini-visuals (real data from filteredPphtdtItems)
    const clsSeries = buildBentoMonthlySeries(filteredPphtdtItems, arr => new Set(arr.map(r => (r.ma_lop || '').trim().toLowerCase()).filter(Boolean)).size);
    const progSeries = buildBentoMonthlySeries(filteredPphtdtItems, arr => new Set(arr.map(r => r.chuong_trinh).filter(Boolean)).size);
    const voteSeries = buildBentoMonthlySeries(filteredPphtdtItems, arr => arr.reduce((sum, r) => sum + (r.tong_phieu || 0), 0));

    const clsSparkEl = document.getElementById('kpiPphtdtClassSpark');
    if (clsSparkEl) clsSparkEl.innerHTML = renderBentoAreaSparklineSvg(clsSeries, '#AE1C3F', 's3ClassGrad', 68, 28);
    const progSparkEl = document.getElementById('kpiPphtdtProgSpark');
    if (progSparkEl) progSparkEl.innerHTML = renderBentoBarSparklineSvg(progSeries, '#7E22CE', ['#E9D5FF', '#C084FC', '#A855F7'], 62, 28);
    const progMonthsEl = document.getElementById('kpiPphtdtProgMonthsPill');
    if (progMonthsEl) progMonthsEl.textContent = progSeries.filter(p => p.val > 0).length + ' tháng';
    const votesSparkEl = document.getElementById('kpiPphtdtVotesSpark');
    if (votesSparkEl) votesSparkEl.innerHTML = renderBentoAreaSparklineSvg(voteSeries, '#0284C7', 's3VoteGrad', 68, 28);

    const scoreBarEl = document.getElementById('kpiPphtdtScoreBar');
    if (scoreBarEl) scoreBarEl.style.width = overallAvg > 0 ? Math.min(100, (overallAvg / 4) * 100).toFixed(1) + '%' : '0%';
    const posDonutEl = document.getElementById('kpiPphtdtPosDonut');
    if (posDonutEl) {
      const ringClr = posRate >= 80 ? '#059669' : (posRate >= 50 ? '#D97706' : '#EF4444');
      posDonutEl.innerHTML = renderBentoDonutRingHtml(posRate, ringClr, '#D1FAE5', Math.round(posRate) + '%');
    }
    const c1Bar = document.getElementById('kpiPphtdtCrit1Bar');
    if (c1Bar) c1Bar.style.width = s1 > 0 ? Math.min(100, (s1 / 4) * 100).toFixed(1) + '%' : '0%';
    const c2Bar = document.getElementById('kpiPphtdtCrit2Bar');
    if (c2Bar) c2Bar.style.width = s2 > 0 ? Math.min(100, (s2 / 4) * 100).toFixed(1) + '%' : '0%';
  }

  function renderPphtdtCharts() {
    renderPphtdtStackedBarChart();
    renderPphtdtComparisonChart();
  }

  function renderPphtdtStackedBarChart() {
    const canvas = document.getElementById('pphtdtStackedBarChart');
    if (!canvas) return;

    if (pphtdtCharts.stackedBar) {
      pphtdtCharts.stackedBar.destroy();
      pphtdtCharts.stackedBar = null;
    }

    let c1 = { 4: 0, 3: 0, 2: 0, 1: 0, total: 0 };
    let c2 = { 4: 0, 3: 0, 2: 0, 1: 0, total: 0 };

    filteredPphtdtItems.forEach(r => {
      c1[4] += r.c1_4; c1[3] += r.c1_3; c1[2] += r.c1_2; c1[1] += r.c1_1;
      c1.total += r.c1_n;

      c2[4] += r.c2_4; c2[3] += r.c2_3; c2[2] += r.c2_2; c2[1] += r.c2_1;
      c2.total += r.c2_n;
    });

    const calcPcts = (crit) => {
      if (crit.total === 0) return [0, 0, 0, 0];
      return [
        (crit[4] / crit.total * 100),
        (crit[3] / crit.total * 100),
        (crit[2] / crit.total * 100),
        (crit[1] / crit.total * 100)
      ];
    };

    const p1 = calcPcts(c1);
    const p2 = calcPcts(c2);

    const labels = [
      '1. Hoạt động học tập',
      '2. Hình thức đào tạo'
    ];

    const rawVotes = [c1, c2];

    const ctx = canvas.getContext('2d');
    pphtdtCharts.stackedBar = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Mức 4: Tốt',
            data: [p1[0], p2[0]],
            backgroundColor: '#1E5E47',
            borderWidth: 0,
            borderRadius: 4
          },
          {
            label: 'Mức 3: Khá',
            data: [p1[1], p2[1]],
            backgroundColor: '#48A97C',
            borderWidth: 0
          },
          {
            label: 'Mức 2: Bình thường',
            data: [p1[2], p2[2]],
            backgroundColor: '#D68B35',
            borderWidth: 0
          },
          {
            label: 'Mức 1: Hạn chế',
            data: [p1[3], p2[3]],
            backgroundColor: '#C84646',
            borderWidth: 0,
            borderRadius: 4
          }
        ]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            stacked: true,
            max: 100,
            ticks: {
              callback: v => v + '%',
              font: { family: 'Plus Jakarta Sans', weight: '600', size: 10 }
            },
            grid: { color: '#E2E8F0' }
          },
          y: {
            stacked: true,
            ticks: {
              font: { family: 'Plus Jakarta Sans', weight: '700', size: 11 },
              color: '#374151'
            },
            grid: { display: false }
          }
        },
        plugins: {
          legend: {
            position: 'top',
            labels: {
              boxWidth: 12,
              font: { family: 'Plus Jakarta Sans', weight: '700', size: 10.5 },
              color: '#374151'
            }
          },
          tooltip: {
            backgroundColor: '#1E293B',
            titleFont: { family: 'Plus Jakarta Sans', weight: '700' },
            bodyFont: { family: 'Plus Jakarta Sans' },
            padding: 10,
            cornerRadius: 6,
            callbacks: {
              label: function (context) {
                const datasetLabel = context.dataset.label || '';
                const pct = context.parsed.x.toFixed(1) + '%';
                const critIdx = context.dataIndex;
                const crit = rawVotes[critIdx];
                let count = 0;
                if (context.datasetIndex === 0) count = crit[4];
                else if (context.datasetIndex === 1) count = crit[3];
                else if (context.datasetIndex === 2) count = crit[2];
                else if (context.datasetIndex === 3) count = crit[1];
                return datasetLabel + ': ' + pct + ' (' + count + ' phiếu)';
              }
            }
          }
        }
      }
    });
  }

  function renderPphtdtComparisonChart() {
    const canvas = document.getElementById('pphtdtComparisonChart');
    if (!canvas) return;

    if (pphtdtCharts.comparison) {
      pphtdtCharts.comparison.destroy();
      pphtdtCharts.comparison = null;
    }

    const pMap = {};
    filteredPphtdtItems.forEach(r => {
      const p = r.chuong_trinh || 'Khác';
      if (!pMap[p]) {
        pMap[p] = {
          name: p,
          c1_pts: 0, c1_n: 0,
          c2_pts: 0, c2_n: 0,
          classes: 0,
          votes: 0
        };
      }
      pMap[p].c1_pts += (r.c1_score * (r.c1_n || 1));
      pMap[p].c1_n += (r.c1_n || 1);
      pMap[p].c2_pts += (r.c2_score * (r.c2_n || 1));
      pMap[p].c2_n += (r.c2_n || 1);
      pMap[p].classes++;
      pMap[p].votes += (r.tong_phieu || 0);
    });

    const progList = Object.keys(pMap).map(p => {
      const item = pMap[p];
      const s1 = item.c1_n > 0 ? item.c1_pts / item.c1_n : 0;
      const s2 = item.c2_n > 0 ? item.c2_pts / item.c2_n : 0;
      const avg = (s1 + s2) / 2;
      return {
        name: p,
        s1, s2, avg,
        classes: item.classes,
        votes: item.votes
      };
    }).sort((a, b) => b.avg - a.avg);

    // Update count hint badge
    const hint = document.getElementById('pphtdtProgCountHint');
    if (hint) hint.textContent = progList.length;

    // Adjust container width for smooth horizontal scroll
    const scrollInner = document.getElementById('pphtdtComparisonScrollInner');
    const scrollOuter = document.getElementById('pphtdtComparisonScrollOuter');
    if (scrollInner) {
      const minW = Math.max(progList.length * 56, 750);
      scrollInner.style.width = minW + 'px';
    }

    const labels = progList.map(p => p.name);
    const dataC1 = progList.map(p => Number(p.s1.toFixed(2)));
    const dataC2 = progList.map(p => Number(p.s2.toFixed(2)));

    const allScores = [...dataC1, ...dataC2].filter(s => s > 0);
    const minScore = allScores.length > 0 ? Math.min(...allScores) : 3.0;
    const yMin = Math.max(2.5, Math.floor((minScore - 0.2) * 10) / 10);

    const ctx = canvas.getContext('2d');
    pphtdtCharts.comparison = new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          {
            label: '1. Hoạt động học tập',
            data: dataC1,
            borderColor: '#1E5E47',
            backgroundColor: makeAgChartGradient('rgba(30, 94, 71, 0.14)', 'rgba(30, 94, 71, 0.0)'),
            borderWidth: 2.8,
            pointBackgroundColor: '#FFFFFF',
            pointBorderColor: '#1E5E47',
            pointBorderWidth: 2.3,
            pointRadius: 4.5,
            pointHoverRadius: 7,
            pointStyle: 'circle',
            tension: 0.28,
            fill: true,
            clip: false
          },
          {
            label: '2. Hình thức đào tạo',
            data: dataC2,
            borderColor: '#AE1C3F',
            backgroundColor: '#AE1C3F',
            borderWidth: 2.6,
            pointBackgroundColor: '#FFFFFF',
            pointBorderColor: '#AE1C3F',
            pointBorderWidth: 2.3,
            pointRadius: 4.8,
            pointHoverRadius: 7,
            pointStyle: 'rectRot',
            tension: 0.28,
            fill: false,
            clip: false
          }
        ]
      },
      options: {
        devicePixelRatio: getAgChartDpr(),
        responsive: true,
        maintainAspectRatio: false,
        layout: { padding: { top: 14, right: 10, left: 4 } },
        interaction: {
          mode: 'index',
          intersect: false
        },
        scales: {
          y: {
            min: yMin,
            max: 4.05,
            border: { display: false, dash: [4, 4] },
            ticks: {
              stepSize: 0.2,
              callback: v => v > 4.01 ? '' : Number(v).toFixed(1),
              font: { family: 'Plus Jakarta Sans', weight: '600', size: 10.5 },
              color: '#475569'
            },
            grid: { color: 'rgba(203, 213, 225, 0.55)' }
          },
          x: {
            border: { display: false },
            ticks: {
              autoSkip: false,
              maxRotation: 45,
              minRotation: 45,
              font: { family: 'Plus Jakarta Sans', weight: '700', size: 10 },
              color: '#334155'
            },
            grid: { display: false }
          }
        },
        plugins: {
          legend: {
            position: 'top',
            labels: {
              boxWidth: 11,
              usePointStyle: true,
              font: { family: 'Plus Jakarta Sans', weight: '700', size: 11 },
              color: '#334155',
              padding: 12
            }
          },
          agBenchmark: {
            value: 3.5,
            label: 'Ngưỡng Đạt chuẩn (3.50)',
            color: 'rgba(5, 150, 105, 0.65)',
            pillBg: 'rgba(236, 253, 245, 0.94)',
            textColor: '#0F5132',
            scaleId: 'y'
          },
          tooltip: getAgExecutiveTooltipBase({
            callbacks: {
              title: function (items) {
                if (!items || items.length === 0) return '';
                const idx = items[0].dataIndex;
                const prog = progList[idx];
                return 'Chương trình: ' + prog.name + ' (' + prog.classes + ' lớp - ' + prog.votes + ' phiếu)';
              },
              label: function (context) {
                const label = context.dataset.label || '';
                const val = context.parsed.y;
                return label + ': ' + val.toFixed(2) + ' / 4.0';
              }
            }
          })
        }
      },
      plugins: [agChartCrosshairPlugin, agChartBenchmarkPlugin]
    });

    // Drag-to-scroll
    if (scrollOuter && !scrollOuter._hasDragScroll) {
      scrollOuter._hasDragScroll = true;
      let isDown = false;
      let startX = 0;
      let scrollLeft = 0;

      scrollOuter.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - scrollOuter.offsetLeft;
        scrollLeft = scrollOuter.scrollLeft;
      });
      scrollOuter.addEventListener('mouseleave', () => { isDown = false; });
      scrollOuter.addEventListener('mouseup', () => { isDown = false; });
      scrollOuter.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - scrollOuter.offsetLeft;
        const walk = (x - startX) * 1.5;
        scrollOuter.scrollLeft = scrollLeft - walk;
      });
    }
  }

  function renderPphtdtTable() {
    const tbody = document.getElementById('pphtdtTableBody');
    const filteredCountElem = document.getElementById('pphtdtTableFilteredCount');
    const totalCountElem = document.getElementById('pphtdtTableTotalCount');
    const statusCountElem = document.getElementById('pphtdtTableStatusCount');

    const distinctFiltered = new Set(filteredPphtdtItems.map(c => (c.ma_lop || '').trim().toLowerCase()).filter(Boolean)).size;
    const distinctTotal = new Set(allPphtdtItems.map(c => (c.ma_lop || '').trim().toLowerCase()).filter(Boolean)).size;

    if (totalCountElem) totalCountElem.textContent = distinctTotal.toLocaleString();
    if (filteredCountElem) filteredCountElem.textContent = distinctFiltered.toLocaleString();
    if (statusCountElem) statusCountElem.textContent = distinctFiltered.toLocaleString();

    if (!tbody) return;

    if (filteredPphtdtItems.length === 0) {
      tbody.innerHTML = '<tr><td colspan="10" style="text-align: center; padding: 2.5rem; color: var(--text-muted);"><i class="fa-solid fa-inbox" style="font-size: 2rem; margin-bottom: 0.5rem; display: block;"></i> Không có lớp học nào thỏa mãn điều kiện lọc. Hãy chọn lại bộ lọc.</td></tr>';
      return;
    }

    const sorted = [...filteredPphtdtItems].sort((a, b) => {
      let va = a[pphtdtCurrentSort.column];
      let vb = b[pphtdtCurrentSort.column];
      if (typeof va === 'string') {
        return pphtdtCurrentSort.dir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va);
      }
      return pphtdtCurrentSort.dir === 'asc' ? (va - vb) : (vb - va);
    });

    tbody.innerHTML = sorted.map((row, idx) => {
      const fmtBadge = getFormatBadge(row);
      const scoreColor = row.diem_tb >= 3.8 ? '#0F5132' : (row.diem_tb >= 3.5 ? '#1D4ED8' : '#B91C1C');
      const scoreBg = row.diem_tb >= 3.8 ? '#ECFDF5' : (row.diem_tb >= 3.5 ? '#EFF6FF' : '#FEF2F2');
      const timeStr = (row.ngay_bd_raw || row.ngay_bd || '') + ' - ' + (row.ngay_kt_raw || row.ngay_kt || '');

      return `
        <tr onclick="window.openPphtdtModalById(${row.id})" style="cursor: pointer;">
          <td style="text-align: center; font-weight: 700; color: var(--text-muted);">${idx + 1}</td>
          <td>
            <div style="font-weight: 800; color: var(--brand-primary); font-size: 0.85rem;">${row.ma_lop}</div>
            <div style="font-size: 0.75rem; color: var(--text-secondary); line-height: 1.25; margin-top: 0.15rem;" title="${row.ten_ct_full}">${row.ten_ct_full || row.chuong_trinh}</div>
          </td>
          <td style="text-align: center;">${fmtBadge}</td>
          <td>
            <div style="font-size: 0.78rem; font-weight: 600; color: #1E293B;">${timeStr}</div>
            <div style="font-size: 0.72rem; color: var(--text-muted); margin-top: 0.1rem;"><i class="fa-solid fa-user-tie"></i> ${row.cbql || 'CBQL'}</div>
          </td>
          <td style="text-align: center; font-weight: 800; color: #1E293B;">${row.tong_phieu}</td>
          <td style="text-align: center; font-weight: 700; color: #1E5E47;">${row.c1_score.toFixed(2)}</td>
          <td style="text-align: center; font-weight: 700; color: #AE1C3F;">${row.c2_score.toFixed(2)}</td>
          <td style="text-align: center;">
            <span style="display: inline-block; padding: 0.2rem 0.5rem; font-weight: 800; font-size: 0.85rem; border-radius: 4px; background: ${scoreBg}; color: ${scoreColor};">
              ${row.diem_tb.toFixed(2)}
            </span>
          </td>
          <td style="text-align: center; font-weight: 800; color: #0F5132;">
            ${row.ty_le_tich_cuc.toFixed(1)}%
          </td>
          <td style="text-align: center;" onclick="event.stopPropagation(); window.openPphtdtModalById(${row.id});">
            <button type="button" class="btn" style="padding: 0.25rem 0.55rem; font-size: 0.72rem; background: #F8FAFC; border: 1px solid var(--border-color); color: var(--brand-primary); font-weight: 700; border-radius: 4px;">
              <i class="fa-solid fa-eye"></i> Chi tiết
            </button>
          </td>
        </tr>
      `;
    }).join('');
  }

  function openPphtdtModalById(id) {
    const list = window.allPphtdtItems || allPphtdtItems;
    const row = list.find(r => r.id === id);
    if (!row) return;

    const modal = document.getElementById('pphtdtDetailModal');
    if (!modal) return;

    const codeElem = document.getElementById('modalPphtdtClassCode');
    const nameElem = document.getElementById('modalPphtdtClassName');
    const infoGrid = document.getElementById('modalPphtdtInfoGrid');
    const criteriaContent = document.getElementById('modalPphtdtCriteriaContent');

    if (codeElem) codeElem.textContent = row.ma_lop;
    if (nameElem) nameElem.textContent = row.ten_ct_full || row.chuong_trinh;

    const timeStr = (row.ngay_bd_raw || row.ngay_bd || '') + ' đến ' + (row.ngay_kt_raw || row.ngay_kt || '');
    const scoreRating = row.diem_tb >= 3.8 ? 'Xuất sắc / Rất tốt' : (row.diem_tb >= 3.5 ? 'Tốt / Khá' : 'Cần lưu ý');

    if (infoGrid) {
      infoGrid.innerHTML = `
        <div class="modal-item">
          <label><i class="fa-solid fa-graduation-cap"></i> Chương Trình</label>
          <span style="font-weight: 700;">${row.chuong_trinh}</span>
        </div>
        <div class="modal-item">
          <label><i class="fa-solid fa-shapes"></i> Hình Thức</label>
          <span>${getFormatBadge(row)}</span>
        </div>
        <div class="modal-item">
          <label><i class="fa-regular fa-calendar-days"></i> Thời Gian Tổ Chức</label>
          <span>${timeStr}</span>
        </div>
        <div class="modal-item">
          <label><i class="fa-solid fa-user-tie"></i> Cán Bộ Quản Lý</label>
          <span>${row.cbql || 'Chưa phân công'}</span>
        </div>
        <div class="modal-item">
          <label><i class="fa-solid fa-clipboard-check"></i> Tổng Số Phiếu Đánh Giá</label>
          <span style="font-weight: 800; color: var(--brand-primary);">${row.tong_phieu} phiếu hợp lệ</span>
        </div>
        <div class="modal-item">
          <label><i class="fa-solid fa-star"></i> Điểm TB & Tỷ Lệ Tích Cực</label>
          <span style="font-weight: 800; color: #0F5132;">${row.diem_tb.toFixed(2)} / 4.0 (${row.ty_le_tich_cuc.toFixed(1)}% - ${scoreRating})</span>
        </div>
      `;
    }

    const renderCriteriaBox = (idx, title, score, posRate, n4, n3, n2, n1, total) => {
      const p4 = total > 0 ? (n4 / total * 100).toFixed(1) : '0.0';
      const p3 = total > 0 ? (n3 / total * 100).toFixed(1) : '0.0';
      const p2 = total > 0 ? (n2 / total * 100).toFixed(1) : '0.0';
      const p1 = total > 0 ? (n1 / total * 100).toFixed(1) : '0.0';

      return `
        <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 0.85rem 1rem;">
          <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 0.5rem; flex-wrap: wrap; gap: 0.5rem;">
            <div style="font-weight: 800; font-size: 0.95rem; color: #1E293B;">${idx}. ${title}</div>
            <div style="display: flex; gap: 0.75rem; align-items: center;">
              <span style="font-size: 0.82rem; font-weight: 700; color: #0F5132; background: #ECFDF5; padding: 0.2rem 0.5rem; border-radius: 4px;">
                Tích cực: ${posRate.toFixed(1)}%
              </span>
              <span style="font-size: 1rem; font-weight: 800; color: var(--brand-primary);">
                ${score.toFixed(2)} <span style="font-size: 0.8rem; font-weight: 600; color: var(--text-muted);">/ 4.0</span>
              </span>
            </div>
          </div>

          <!-- 4-segment visual stacked bar -->
          <div style="height: 14px; display: flex; border-radius: 7px; overflow: hidden; margin-bottom: 0.6rem; background: #E2E8F0;">
            <div style="width: ${p4}%; background: #1E5E47;" title="Mức 4: Tốt - ${n4} phiếu (${p4}%)"></div>
            <div style="width: ${p3}%; background: #48A97C;" title="Mức 3: Khá - ${n3} phiếu (${p3}%)"></div>
            <div style="width: ${p2}%; background: #D68B35;" title="Mức 2: Bình thường - ${n2} phiếu (${p2}%)"></div>
            <div style="width: ${p1}%; background: #C84646;" title="Mức 1: Hạn chế - ${n1} phiếu (${p1}%)"></div>
          </div>

          <!-- 4-level vote counts grid -->
          <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.5rem; text-align: center; font-size: 0.75rem;">
            <div style="background: white; border: 1px solid #E2E8F0; padding: 0.35rem; border-radius: 4px;">
              <div style="color: #1E5E47; font-weight: 800;">4: Tốt</div>
              <div style="font-weight: 700;">${n4} <span style="color: var(--text-muted);">(${p4}%)</span></div>
            </div>
            <div style="background: white; border: 1px solid #E2E8F0; padding: 0.35rem; border-radius: 4px;">
              <div style="color: #48A97C; font-weight: 800;">3: Khá</div>
              <div style="font-weight: 700;">${n3} <span style="color: var(--text-muted);">(${p3}%)</span></div>
            </div>
            <div style="background: white; border: 1px solid #E2E8F0; padding: 0.35rem; border-radius: 4px;">
              <div style="color: #D68B35; font-weight: 800;">2: Bình thường</div>
              <div style="font-weight: 700;">${n2} <span style="color: var(--text-muted);">(${p2}%)</span></div>
            </div>
            <div style="background: white; border: 1px solid #E2E8F0; padding: 0.35rem; border-radius: 4px;">
              <div style="color: #C84646; font-weight: 800;">1: Hạn chế</div>
              <div style="font-weight: 700;">${n1} <span style="color: var(--text-muted);">(${p1}%)</span></div>
            </div>
          </div>
        </div>
      `;
    };

    if (criteriaContent) {
      criteriaContent.innerHTML =
        renderCriteriaBox(1, 'Đánh giá hoạt động học tập (Phương pháp đào tạo)', row.c1_score, row.c1_pos, row.c1_4, row.c1_3, row.c1_2, row.c1_1, row.c1_n) +
        renderCriteriaBox(2, 'Đánh giá tính phù hợp & hiệu quả của hình thức đào tạo', row.c2_score, row.c2_pos, row.c2_4, row.c2_3, row.c2_2, row.c2_1, row.c2_n);
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closePphtdtModal(e) {
    if (e && e.stopPropagation) e.stopPropagation();
    const modal = document.getElementById('pphtdtDetailModal');
    if (modal) modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  function closePphtdtModalOnOverlay(e) {
    if (e.target && e.target.id === 'pphtdtDetailModal') {
      closePphtdtModal(e);
    }
  }

  window.openPphtdtModalById = openPphtdtModalById;
  window.closePphtdtModal = closePphtdtModal;
  window.closePphtdtModalOnOverlay = closePphtdtModalOnOverlay;

  function exportPphtdtToCsv(isExcel) {
    if (!filteredPphtdtItems || filteredPphtdtItems.length === 0) {
      showToast('Không có dữ liệu để xuất!', 'warning');
      return;
    }

    const headers = [
      'STT', 'Mã lớp', 'Chương trình', 'Tên chương trình đầy đủ', 'Hình thức đào tạo',
      'Ngày bắt đầu', 'Ngày kết thúc', 'Cán bộ quản lý', 'Tổng số phiếu',
      'Điểm TC1 (Hoạt động học tập)', 'Tỷ lệ tích cực TC1 (%)',
      'Điểm TC2 (Hình thức đào tạo)', 'Tỷ lệ tích cực TC2 (%)',
      'Điểm trung bình (4.0)', 'Tỷ lệ tích cực chung (%)'
    ];

    const rows = [headers.join(',')];

    filteredPphtdtItems.forEach((r, idx) => {
      const row = [
        idx + 1,
        '"' + (r.ma_lop || '').replace(/"/g, '""') + '"',
        '"' + (r.chuong_trinh || '').replace(/"/g, '""') + '"',
        '"' + (r.ten_ct_full || '').replace(/"/g, '""') + '"',
        '"' + (r.hinh_thuc_hoc || '').replace(/"/g, '""') + '"',
        r.ngay_bd || '',
        r.ngay_kt || '',
        '"' + (r.cbql || '').replace(/"/g, '""') + '"',
        r.tong_phieu || 0,
        r.c1_score.toFixed(2),
        r.c1_pos.toFixed(1),
        r.c2_score.toFixed(2),
        r.c2_pos.toFixed(1),
        r.diem_tb.toFixed(2),
        r.ty_le_tich_cuc.toFixed(1)
      ];
      rows.push(row.join(','));
    });

    const csvContent = '\uFEFF' + rows.join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const ext = isExcel ? 'csv' : 'csv';
    link.setAttribute('href', url);
    link.setAttribute('download', 'Bao_cao_Danh_gia_Phuong_phap_Hinh_thuc_Dao_tao_' + new Date().toISOString().slice(0, 10) + '.' + ext);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Đã xuất thành công báo cáo Phương pháp & Hình thức đào tạo (' + filteredPphtdtItems.length + ' lớp)', 'success');
  }

  async function syncPphtdtGoogleSheetData(sheetUrl, options = {}) {
    if (isPphtdtSyncing) return;
    isPphtdtSyncing = true;
    const isSilent = Boolean(options.silent);
    try {
      const targetUrl = sheetUrl || getDefaultPphtdtUrl();
      if (!targetUrl) return;

      let csvUrl = getGoogleSheetCsvExportUrl(targetUrl);
      if (csvUrl.includes('script.google.com') || csvUrl.includes('macros/s/')) {
        if (!csvUrl.includes('gid=') && !csvUrl.includes('sheet=')) {
          csvUrl += (csvUrl.includes('?') ? '&' : '?') + 'gid=1487920193';
        }
      }
      const fetchUrl = csvUrl + (csvUrl.includes('?') ? '&' : '?') + '_t=' + Date.now();

      const res = await fetch(fetchUrl, { cache: 'no-store', redirect: 'follow' });
      if (!res.ok) throw new Error('HTTP error ' + res.status);
      const csvText = await res.text();
      const parsed = parseCsvToPphtdtItems(csvText);

      if (parsed && parsed.length > 0) {
        allPphtdtItems = parsed;
        normalizeAllModuleData();
        window.allPphtdtItems = allPphtdtItems;
        try {
          localStorage.setItem(STORAGE_KEY_PPHTDT_DATA, JSON.stringify(allPphtdtItems));
        } catch (stErr) {
          console.warn('Could not save PPHTDT to localStorage:', stErr);
        }
        populatePphtdtFilterDropdowns();
        if (activeView === 'pphtdt') applyPphtdtFilters();
        refreshActiveReportViews();

        const countPp = new Set(allPphtdtItems.map(c => (c.ma_lop || '').trim().toLowerCase()).filter(Boolean)).size;
        if (!isSilent) {
          showToast('Đã đồng bộ ' + countPp + ' lớp đánh giá Phương pháp & Hình thức từ Google Sheet!', 'success');
        }
      }
    } catch (e) {
      console.warn('PPHTDT sheet sync error:', e);
    } finally {
      isPphtdtSyncing = false;
    }
  }

  function parseCsvToPphtdtItems(csvText) {
    if (!csvText || csvText.trim().startsWith('<')) return [];
    const lines = csvText.split(/\r?\n/).filter(l => l.trim().length > 0);
    if (lines.length <= 1) return [];

    const rawMap = new Map();
    if (typeof allClasses !== 'undefined' && Array.isArray(allClasses)) {
      allClasses.forEach(c => {
        if (c.ma_lop) rawMap.set(c.ma_lop.trim().toLowerCase(), c);
      });
    }

    const parseLine = (text) => {
      const p = [];
      let cur = '';
      let inQuotes = false;
      for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (c === '"') {
          if (inQuotes && text[i + 1] === '"') { cur += '"'; i++; }
          else { inQuotes = !inQuotes; }
        } else if (c === ',' && !inQuotes) {
          p.push(cur.trim());
          cur = '';
        } else {
          cur += c;
        }
      }
      p.push(cur.trim());
      return p;
    };

    const parseFlexibleDate = (dStr) => {
      if (!dStr) return '';
      dStr = dStr.trim();
      const parts = dStr.split('/');
      if (parts.length === 3) {
        const day = parts[0].padStart(2, '0');
        const month = parts[1].padStart(2, '0');
        const year = parts[2];
        return year + '-' + month + '-' + day;
      }
      const clean = dStr.replace(/\s*\([^)]*\)$/, '');
      const d = new Date(clean);
      if (!isNaN(d.getTime())) {
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return year + '-' + month + '-' + day;
      }
      return dStr;
    };

    const headerCols = parseLine(lines[0]);
    const headers = headerCols.map(h => h.trim().toLowerCase());

    if (headers[0] && headers[0].includes('địa điểm')) return [];
    let idxProg = headers.findIndex(h => h.includes('chương trình'));
    let idxMaLop = headers.findIndex(h => h.includes('mã lớp'));
    if (idxProg < 0 || idxMaLop < 0) return [];

    let idxFmt = headers.findIndex(h => h.includes('hình thức'));
    let idxNgayBd = headers.findIndex(h => h.includes('bắt đầu'));
    let idxNgayKt = headers.findIndex(h => h.includes('kết thúc'));
    let idxCbql = headers.findIndex(h => h.includes('cbql') || h.includes('cán bộ'));

    if (idxFmt < 0) idxFmt = 2;
    if (idxNgayBd < 0) idxNgayBd = 3;
    if (idxNgayKt < 0) idxNgayKt = 4;

    const c4Indices = [];
    headers.forEach((h, idx) => {
      if (h.startsWith('4 -') || h.startsWith('4-')) {
        c4Indices.push(idx);
      }
    });
    // Strict schema check: PPHTDT has exactly 2 4-point criteria (unlike NDDT which has 3)
    if (c4Indices.length !== 2) return [];

    const c1_start = c4Indices.length > 0 ? c4Indices[0] : 5;
    const c2_start = c4Indices.length > 1 ? c4Indices[1] : 9;

    const items = [];
    for (let i = 1; i < lines.length; i++) {
      const cols = parseLine(lines[i]);
      const ct = cols[idxProg] || '';
      const maLop = cols[idxMaLop] || '';
      const fmt = cols[idxFmt] || '';
      const ngayBd = cols[idxNgayBd] || '';
      const ngayKt = cols[idxNgayKt] || '';

      if (!ct && !maLop) continue;

      const c1_4 = Number(cols[c1_start]) || 0;
      const c1_3 = Number(cols[c1_start + 1]) || 0;
      const c1_2 = Number(cols[c1_start + 2]) || 0;
      const c1_1 = Number(cols[c1_start + 3]) || 0;
      const c1_n = c1_4 + c1_3 + c1_2 + c1_1;
      const c1_score = c1_n > 0 ? (4 * c1_4 + 3 * c1_3 + 2 * c1_2 + 1 * c1_1) / c1_n : 0;
      const c1_pos = c1_n > 0 ? (c1_4 + c1_3) / c1_n * 100 : 0;

      const c2_4 = Number(cols[c2_start]) || 0;
      const c2_3 = Number(cols[c2_start + 1]) || 0;
      const c2_2 = Number(cols[c2_start + 2]) || 0;
      const c2_1 = Number(cols[c2_start + 3]) || 0;
      const c2_n = c2_4 + c2_3 + c2_2 + c2_1;
      const c2_score = c2_n > 0 ? (4 * c2_4 + 3 * c2_3 + 2 * c2_2 + 1 * c2_1) / c2_n : 0;
      const c2_pos = c2_n > 0 ? (c2_4 + c2_3) / c2_n * 100 : 0;

      const cbql = idxCbql >= 0 ? (cols[idxCbql] || '') : (cols[13] || '');
      const chk1 = Number(cols[14]) || 0;
      const chk2 = Number(cols[15]) || 0;
      const thang = cols[16] || '';

      const validScores = [];
      if (c1_n > 0) validScores.push(c1_score);
      if (c2_n > 0) validScores.push(c2_score);
      const avgScore = validScores.length > 0 ? (validScores.reduce((a, b) => a + b, 0) / validScores.length) : 0;

      const totalVotes = Math.max(c1_n, c2_n, chk1, chk2);
      const totalPos = (c1_n > 0 || c2_n > 0)
        ? ((c1_4 + c1_3 + c2_4 + c2_3) / ((c1_n + c2_n) || 1) * 100)
        : 0;

      let tenCtFull = '';
      if (rawMap.has(maLop.toLowerCase())) {
        tenCtFull = rawMap.get(maLop.toLowerCase()).ten_ct || '';
      }

      items.push({
        id: items.length + 1,
        chuong_trinh: ct,
        ma_lop: maLop,
        ten_ct_full: tenCtFull,
        hinh_thuc_hoc: fmt,
        ngay_bd_raw: ngayBd,
        ngay_kt_raw: ngayKt,
        ngay_bd: parseFlexibleDate(ngayBd),
        ngay_kt: parseFlexibleDate(ngayKt),
        c1_4, c1_3, c1_2, c1_1, c1_n, c1_score, c1_pos,
        c2_4, c2_3, c2_2, c2_1, c2_n, c2_score, c2_pos,
        diem_tb: avgScore,
        ty_le_tich_cuc: totalPos,
        tong_phieu: totalVotes,
        cbql,
        thang
      });
    }
    return items;
  }


  // ==========================================================================
  // PHÂN HỆ: ĐÁNH GIÁ VỀ CÔNG TÁC TỔ CHỨC, CƠ SỞ VẬT CHẤT (CSVC)
  // ==========================================================================

  // Expose global modal functions immediately
  window.openCsvcModalById = function (id) {
    const list = window.allCsvcItems || allCsvcItems;
    if (!list || list.length === 0) return;
    const item = list.find(x => x.id === Number(id));
    if (!item) return;

    const modal = document.getElementById('csvcDetailModal');
    if (!modal) return;

    // Header
    const elemCode = document.getElementById('modalCsvcClassCode');
    const elemName = document.getElementById('modalCsvcClassName');
    if (elemCode) elemCode.textContent = item.ma_lop || item.chuong_trinh || 'Chi tiết lớp học';
    if (elemName) elemName.textContent = item.ten_ct_full || item.chuong_trinh || 'Chi tiết lớp học';

    // Meta Grid
    const infoGrid = document.getElementById('modalCsvcInfoGrid');
    const fmtBadge = getFormatBadge(item);
    const timeStr = (item.ngay_bd_raw || item.ngay_bd || 'Chưa rõ') + ' — ' + (item.ngay_kt_raw || item.ngay_kt || 'Chưa rõ');

    if (infoGrid) {
      infoGrid.innerHTML = `
        <div class="modal-item">
          <label><i class="fa-solid fa-barcode"></i> Mã Lớp</label>
          <span style="color: var(--brand-primary); font-weight: 800;">${item.ma_lop}</span>
        </div>
        <div class="modal-item">
          <label><i class="fa-solid fa-shapes"></i> Hình Thức</label>
          <span>${fmtBadge}</span>
        </div>
        <div class="modal-item">
          <label><i class="fa-solid fa-location-dot"></i> Địa Điểm</label>
          <span style="font-weight: 700; color: #0F5132;">${item.dia_diem || 'Chưa cập nhật'}</span>
        </div>
        <div class="modal-item">
          <label><i class="fa-solid fa-calendar-days"></i> Thời Gian</label>
          <span>${timeStr}</span>
        </div>
        <div class="modal-item">
          <label><i class="fa-solid fa-user-tie"></i> Cán Bộ Quản Lý</label>
          <span style="font-weight: 700;">${item.cbql || 'CBQL'}</span>
        </div>
        <div class="modal-item">
          <label><i class="fa-solid fa-clipboard-check"></i> Tổng Số Phiếu</label>
          <span style="font-weight: 800; color: var(--brand-primary);">${item.so_phieu} phiếu</span>
        </div>
      `;
    }

    // 3 Criteria Breakdown Boxes
    const critContainer = document.getElementById('modalCsvcCriteriaContent');
    if (critContainer) {
      function renderCritBox(title, sub, score, tot, n4, n3, n2, n1, isApplicable = true) {
        if (!isApplicable || tot === 0) {
          return `
            <div style="background: #F8FAFC; border: 1px dashed #CBD5E1; border-radius: 8px; padding: 0.85rem 1rem;">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                  <h4 style="margin: 0; font-size: 0.95rem; font-weight: 800; color: #64748B;">${title}</h4>
                  <p style="margin: 0.15rem 0 0 0; font-size: 0.78rem; color: #94A3B8;">${sub}</p>
                </div>
                <span class="badge" style="background: #E2E8F0; color: #475569; font-weight: 700; padding: 0.3rem 0.6rem;">
                  <i class="fa-solid fa-ban"></i> Không áp dụng cho hình thức này
                </span>
              </div>
            </div>
          `;
        }

        const p4 = tot ? ((n4 / tot) * 100) : 0;
        const p3 = tot ? ((n3 / tot) * 100) : 0;
        const p2 = tot ? ((n2 / tot) * 100) : 0;
        const p1 = tot ? ((n1 / tot) * 100) : 0;
        const posRate = p4 + p3;
        const scoreVal = typeof score === 'number' ? score.toFixed(2) : (score || '0.00');

        return `
          <div style="background: #F8FAFC; border: 1px solid var(--border-color); border-radius: 8px; padding: 0.85rem 1rem;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.65rem; flex-wrap: wrap; gap: 0.5rem;">
              <div>
                <h4 style="margin: 0; font-size: 0.95rem; font-weight: 800; color: var(--brand-primary);">${title}</h4>
                <p style="margin: 0.15rem 0 0 0; font-size: 0.78rem; color: var(--text-muted);">${sub}</p>
              </div>
              <div style="display: flex; align-items: baseline; gap: 0.5rem;">
                <span style="font-size: 0.78rem; color: var(--text-muted);">Điểm TB:</span>
                <strong style="font-size: 1.25rem; font-weight: 800; color: var(--brand-primary);">${scoreVal}</strong>
                <span style="font-size: 0.85rem; color: var(--text-muted); font-weight: 700;">/ 4.0</span>
                <span style="display: inline-block; margin-left: 0.5rem; padding: 0.15rem 0.5rem; background: #ECFDF5; color: #0F5132; font-size: 0.75rem; font-weight: 700; border-radius: 4px;">
                  Tích cực: ${posRate.toFixed(1)}% (${n4 + n3} phiếu)
                </span>
              </div>
            </div>

            <!-- 4-segment distribution bar -->
            <div style="display: flex; height: 16px; border-radius: 8px; overflow: hidden; background: #E2E8F0; margin-bottom: 0.65rem;">
              <div style="width: ${p4}%; background: #1E5E47;" title="Tốt: ${n4} (${p4.toFixed(1)}%)"></div>
              <div style="width: ${p3}%; background: #48A97C;" title="Khá: ${n3} (${p3.toFixed(1)}%)"></div>
              <div style="width: ${p2}%; background: #D68B35;" title="Bình thường: ${n2} (${p2.toFixed(1)}%)"></div>
              <div style="width: ${p1}%; background: #C84646;" title="Hạn chế: ${n1} (${p1.toFixed(1)}%)"></div>
            </div>

            <!-- Breakdown table / pills -->
            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.5rem; font-size: 0.75rem;">
              <div style="background: white; border: 1px solid #E2E8F0; padding: 0.35rem 0.5rem; border-radius: 4px; text-align: center;">
                <span style="color: #1E5E47; font-weight: 700;">● Tốt (4đ):</span> <strong>${n4}</strong> (${p4.toFixed(1)}%)
              </div>
              <div style="background: white; border: 1px solid #E2E8F0; padding: 0.35rem 0.5rem; border-radius: 4px; text-align: center;">
                <span style="color: #48A97C; font-weight: 700;">● Khá (3đ):</span> <strong>${n3}</strong> (${p3.toFixed(1)}%)
              </div>
              <div style="background: white; border: 1px solid #E2E8F0; padding: 0.35rem 0.5rem; border-radius: 4px; text-align: center;">
                <span style="color: #D68B35; font-weight: 700;">● Bình thường (2đ):</span> <strong>${n2}</strong> (${p2.toFixed(1)}%)
              </div>
              <div style="background: white; border: 1px solid #E2E8F0; padding: 0.35rem 0.5rem; border-radius: 4px; text-align: center;">
                <span style="color: #C84646; font-weight: 700;">● Hạn chế (1đ):</span> <strong>${n1}</strong> (${p1.toFixed(1)}%)
              </div>
            </div>
          </div>
        `;
      }

      const hasHc = item.hc_tot > 0;
      const htmlC1 = renderCritBox('1. Công tác tổ chức lớp học (CTTC)', 'Đón tiếp, hướng dẫn, điều phối và tổ chức lớp', item.cttc_score, item.cttc_tot, item.cttc_4, item.cttc_3, item.cttc_2, item.cttc_1);
      const htmlC2 = renderCritBox('2. Cơ sở vật chất & Thiết bị (CSVC)', 'Phòng học, âm thanh, máy chiếu, ánh sáng, máy lạnh, đường truyền mạng', item.csvc_score, item.csvc_tot, item.csvc_4, item.csvc_3, item.csvc_2, item.csvc_1);
      const htmlC3 = renderCritBox('3. Công tác hậu cần (HC)', 'Phục vụ ăn, nghỉ, nước uống giữa giờ cho học viên', item.hc_score, item.hc_tot, item.hc_4, item.hc_3, item.hc_2, item.hc_1, hasHc);

      // Observation summary
      const scores = [];
      if (item.cttc_score) scores.push({ name: 'Công tác tổ chức', score: item.cttc_score });
      if (item.csvc_score) scores.push({ name: 'Cơ sở vật chất', score: item.csvc_score });
      if (item.hc_score && hasHc) scores.push({ name: 'Hậu cần', score: item.hc_score });
      scores.sort((a, b) => b.score - a.score);

      let obsNote = '';
      if (scores.length >= 2) {
        const top = scores[0];
        const low = scores[scores.length - 1];
        if (top.score === low.score) {
          obsNote = 'Các tiêu chí đều được đánh giá đồng đều ở mức ' + top.score.toFixed(2) + ' / 4.0 điểm.';
        } else {
          obsNote = 'Tiêu chí "' + top.name + '" đạt điểm trung bình cao nhất (' + top.score.toFixed(2) + ' / 4.0); tiêu chí "' + low.name + '" đạt ' + low.score.toFixed(2) + ' / 4.0 điểm.';
        }
      }

      critContainer.innerHTML = htmlC1 + htmlC2 + htmlC3 + `
        <div style="background: #EFF6FF; border: 1px solid #BFDBFE; border-radius: 6px; padding: 0.75rem 1rem; font-size: 0.82rem; color: #1E40AF; display: flex; align-items: center; gap: 0.5rem; margin-top: 0.25rem;">
          <i class="fa-solid fa-circle-info" style="font-size: 1rem; flex-shrink: 0;"></i>
          <span><strong>Nhận xét tự động:</strong> ${obsNote}</span>
        </div>
      `;
    }

    modal.classList.add('active');
  };

  window.closeCsvcModal = function (e) {
    if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
    const modal = document.getElementById('csvcDetailModal');
    if (modal) modal.classList.remove('active');
  };

  window.closeCsvcModalOnOverlay = function (e) {
    if (e.target && e.target.id === 'csvcDetailModal') {
      window.closeCsvcModal(e);
    }
  };

  function setupCsvcModule() {
    populateCsvcFilterDropdowns();
    attachCsvcEventListeners();
    applyCsvcFilters();
  }

  function populateCsvcFilterDropdowns() {
    const progSelect = document.getElementById('filterCsvcProgram');
    const locSelect = document.getElementById('filterCsvcLocation');
    const fmtSelect = document.getElementById('filterCsvcFormat');
    const cbqlSelect = document.getElementById('filterCsvcCbql');

    if (!progSelect || !locSelect || !fmtSelect || !cbqlSelect) return;

    const programs = [...new Set(allCsvcItems.map(c => c.chuong_trinh).filter(Boolean))].sort();
    const locations = [...new Set(allCsvcItems.map(c => c.dia_diem).filter(Boolean))].sort();
    const formats = [...new Set(allCsvcItems.map(c => c.hinh_thuc_hoc).filter(Boolean))].sort();
    const cbqls = [...new Set(allCsvcItems.map(c => c.cbql).filter(Boolean))].sort();

    progSelect.innerHTML = '<option value="">-- Tất cả Chương trình (' + programs.length + ') --</option>' +
      programs.map(p => '<option value="' + p + '">' + p + '</option>').join('');

    locSelect.innerHTML = '<option value="">-- Tất cả Địa điểm (' + locations.length + ') --</option>' +
      locations.map(l => '<option value="' + l + '">' + l + '</option>').join('');

    fmtSelect.innerHTML = '<option value="">-- Tất cả Hình thức (' + formats.length + ') --</option>' +
      formats.map(f => '<option value="' + f + '">' + f + '</option>').join('');

    cbqlSelect.innerHTML = '<option value="">-- Tất cả Cán bộ QL (' + cbqls.length + ') --</option>' +
      cbqls.map(q => '<option value="' + q + '">' + q + '</option>').join('');
  }

  function attachCsvcEventListeners() {
    // 1. Preset Time Pills & Date Range Filter (unified End Date rule)
    const csvcDateCfg = {
      stateObj: csvcState,
      startInputId: 'csvcStartDate',
      endInputId: 'csvcEndDate',
      applyBtnId: 'btnApplyCsvcDate',
      clearBtnId: 'btnClearCsvcDate',
      pillSelector: '#csvcPresetPills .pill',
      pillAttr: 'preset',
      allIsYear: false,
      onApply: applyCsvcFilters
    };
    bindScreenDateRangeControls(csvcDateCfg);

    // 2. Dropdown Filters
    const progSelect = document.getElementById('filterCsvcProgram');
    if (progSelect) {
      progSelect.addEventListener('change', (e) => {
        csvcState.program = e.target.value;
        applyCsvcFilters();
      });
    }

    const locSelect = document.getElementById('filterCsvcLocation');
    if (locSelect) {
      locSelect.addEventListener('change', (e) => {
        csvcState.location = e.target.value;
        applyCsvcFilters();
      });
    }

    const fmtSelect = document.getElementById('filterCsvcFormat');
    if (fmtSelect) {
      fmtSelect.addEventListener('change', (e) => {
        csvcState.format = e.target.value;
        applyCsvcFilters();
      });
    }

    const cbqlSelect = document.getElementById('filterCsvcCbql');
    if (cbqlSelect) {
      cbqlSelect.addEventListener('change', (e) => {
        csvcState.cbql = e.target.value;
        applyCsvcFilters();
      });
    }

    const ratingSelect = document.getElementById('filterCsvcRatingLevel');
    if (ratingSelect) {
      ratingSelect.addEventListener('change', (e) => {
        csvcState.ratingLevel = e.target.value;
        applyCsvcFilters();
      });
    }

    // 3. Search input
    const searchInp = document.getElementById('searchCsvcInput');
    if (searchInp) {
      searchInp.addEventListener('input', (e) => {
        csvcState.searchQuery = (e.target.value || '').trim().toLowerCase();
        applyCsvcFilters();
      });
    }

    // 4. Reset Filters
    const btnReset = document.getElementById('btnResetCsvcFilters');
    if (btnReset) {
      btnReset.addEventListener('click', () => {
        resetScreenDateRangeUi(csvcDateCfg);
        csvcState.program = '';
        csvcState.location = '';
        csvcState.format = '';
        csvcState.cbql = '';
        csvcState.ratingLevel = '';
        csvcState.searchQuery = '';

        if (progSelect) progSelect.value = '';
        if (locSelect) locSelect.value = '';
        if (fmtSelect) fmtSelect.value = '';
        if (cbqlSelect) cbqlSelect.value = '';
        if (ratingSelect) ratingSelect.value = '';
        if (searchInp) searchInp.value = '';

        applyCsvcFilters();
      });
    }

    // 5. Export buttons
    const btnExportCsv = document.getElementById('btnExportCsvcCsv');
    if (btnExportCsv) {
      btnExportCsv.addEventListener('click', () => exportCsvcToCsv());
    }
    const btnExportExcel = document.getElementById('btnExportCsvcExcel');
    if (btnExportExcel) {
      btnExportExcel.addEventListener('click', () => exportCsvcToCsv());
    }

    // 6. Compare mode toggle (Theo Địa điểm vs Theo Chương trình)
    const btnToggleLoc = document.getElementById('btnCsvcToggleLoc');
    const btnToggleProg = document.getElementById('btnCsvcToggleProg');
    if (btnToggleLoc && btnToggleProg) {
      btnToggleLoc.addEventListener('click', () => {
        if (csvcCompareMode === 'location') return;
        csvcCompareMode = 'location';
        btnToggleLoc.classList.add('active');
        btnToggleLoc.style.background = 'var(--brand-primary)';
        btnToggleLoc.style.color = 'white';
        btnToggleProg.classList.remove('active');
        btnToggleProg.style.background = 'transparent';
        btnToggleProg.style.color = '#475569';
        renderCsvcComparisonChart();
      });
      btnToggleProg.addEventListener('click', () => {
        if (csvcCompareMode === 'program') return;
        csvcCompareMode = 'program';
        btnToggleProg.classList.add('active');
        btnToggleProg.style.background = 'var(--brand-primary)';
        btnToggleProg.style.color = 'white';
        btnToggleLoc.classList.remove('active');
        btnToggleLoc.style.background = 'transparent';
        btnToggleLoc.style.color = '#475569';
        renderCsvcComparisonChart();
      });
    }

    // 6b. Compare rank metric & Top limit (Top Điểm GPA / Số lớp / Số phiếu)
    const csvcRankButtons = [
      { id: 'btnCsvcRankGpa', key: 'gpa', activeBg: 'var(--brand-primary)' },
      { id: 'btnCsvcRankClasses', key: 'classes', activeBg: '#0284C7' },
      { id: 'btnCsvcRankVotes', key: 'votes', activeBg: '#059669' }
    ];
    csvcRankButtons.forEach(cfg => {
      const btn = document.getElementById(cfg.id);
      if (!btn) return;
      btn.addEventListener('click', () => {
        if (csvcRankMetric === cfg.key) return;
        csvcRankMetric = cfg.key;
        csvcRankButtons.forEach(other => {
          const ob = document.getElementById(other.id);
          if (!ob) return;
          const isAct = other.key === csvcRankMetric;
          ob.classList.toggle('active', isAct);
          ob.style.background = isAct ? other.activeBg : 'transparent';
          ob.style.color = isAct ? 'white' : '#475569';
        });
        renderCsvcComparisonChart();
      });
    });

    const selCsvcLimit = document.getElementById('selectCsvcTopLimit');
    if (selCsvcLimit) {
      selCsvcLimit.addEventListener('change', () => {
        csvcTopLimit = selCsvcLimit.value || 'all';
        renderCsvcComparisonChart();
      });
    }

    // 7. Table Header Sorting
    document.querySelectorAll('#csvcClassesTable th[data-csvc-sort]').forEach(th => {
      th.style.cursor = 'pointer';
      th.addEventListener('click', () => {
        const col = th.dataset.csvcSort;
        if (csvcCurrentSort.column === col) {
          csvcCurrentSort.dir = csvcCurrentSort.dir === 'asc' ? 'desc' : 'asc';
        } else {
          csvcCurrentSort.column = col;
          csvcCurrentSort.dir = 'desc';
        }
        renderCsvcTable();
      });
    });
  }

  function applyCsvcFilters() {
    filteredCsvcItems = allCsvcItems.filter(item => {
      // 1. Unified Time / Date Range Filter (Ngày kết thúc lớp)
      if (!matchesItemTimeFilter(item, csvcState, TODAY_STR)) return false;

      // 2. Program Filter
      if (csvcState.program && item.chuong_trinh !== csvcState.program) return false;

      // 3. Location Filter
      if (csvcState.location && item.dia_diem !== csvcState.location) return false;

      // 4. Format Filter
      if (csvcState.format && item.hinh_thuc_hoc !== csvcState.format) return false;

      // 5. CBQL Filter
      if (csvcState.cbql && item.cbql !== csvcState.cbql) return false;

      // 6. Rating Level Filter
      if (csvcState.ratingLevel) {
        const score = item.diem_tb || 0;
        if (csvcState.ratingLevel === 'high' && score < 3.8) return false;
        if (csvcState.ratingLevel === 'medium' && (score < 3.5 || score >= 3.8)) return false;
        if (csvcState.ratingLevel === 'low' && score >= 3.5) return false;
      }

      // 7. Search Query Filter
      if (csvcState.searchQuery) {
        const q = csvcState.searchQuery;
        const matchCode = (item.ma_lop || '').toLowerCase().includes(q);
        const matchProg = (item.ten_ct_full || item.chuong_trinh || '').toLowerCase().includes(q);
        const matchLoc = (item.dia_diem || '').toLowerCase().includes(q);
        const matchCbql = (item.cbql || '').toLowerCase().includes(q);
        if (!matchCode && !matchProg && !matchLoc && !matchCbql) return false;
      }

      return true;
    });
    window.filteredCsvcItems = filteredCsvcItems;

    updateCsvcKPIs();
    renderCsvcCharts();
    renderCsvcTable();
  }

  function updateCsvcKPIs() {
    const elemClassCount = document.getElementById('kpiCsvcClassCount');
    const elemLocationCount = document.getElementById('kpiCsvcLocationCount');
    const elemTotalVotes = document.getElementById('kpiCsvcTotalVotes');
    const elemAvgScore = document.getElementById('kpiCsvcAvgScore');
    const elemPosRate = document.getElementById('kpiCsvcPosRate');
    const elemBadge = document.getElementById('kpiCsvcScoreRatingBadge');
    const elemC1 = document.getElementById('kpiCsvcCrit1Score');
    const elemC2 = document.getElementById('kpiCsvcCrit2Score');
    const elemC3 = document.getElementById('kpiCsvcCrit3Score');

    if (!elemClassCount) return;

    if (filteredCsvcItems.length === 0) {
      elemClassCount.textContent = '0';
      if (elemLocationCount) elemLocationCount.textContent = '0';
      elemTotalVotes.textContent = '0';
      elemAvgScore.textContent = '-';
      elemPosRate.textContent = '0.0';
      if (elemC1) elemC1.textContent = '-';
      if (elemC2) elemC2.textContent = '-';
      if (elemC3) elemC3.textContent = '-';
      if (elemBadge) {
        elemBadge.textContent = 'Chưa có dữ liệu đánh giá';
        elemBadge.style.color = 'var(--text-muted)';
      }
      ['kpiCsvcClassSpark', 'kpiCsvcLocSpark', 'kpiCsvcVotesSpark'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.innerHTML = '';
      });
      ['kpiCsvcScoreBar', 'kpiCsvcCrit1Bar', 'kpiCsvcCrit2Bar', 'kpiCsvcCrit3Bar'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.width = '0%';
      });
      const donutEl = document.getElementById('kpiCsvcPosDonut');
      if (donutEl) donutEl.innerHTML = renderBentoDonutRingHtml(0, '#94A3B8', '#E2E8F0', '0%');
      return;
    }

    // Distinct Class Count (by ma_lop)
    const distinctClasses = new Set(
      filteredCsvcItems.map(c => (c.ma_lop || '').trim().toLowerCase()).filter(Boolean)
    ).size;
    elemClassCount.textContent = distinctClasses.toLocaleString();

    // Distinct Location Count (by dia_diem)
    const distinctLocations = new Set(
      filteredCsvcItems.map(c => (c.dia_diem || '').trim()).filter(Boolean)
    ).size;
    if (elemLocationCount) elemLocationCount.textContent = distinctLocations.toLocaleString();

    // Aggregate Criteria & Overall Votes
    let totalSurveyVotes = 0;
    let sumTotalPoints = 0;
    let sumTotalCritVotes = 0;
    let sumTotalPosVotes = 0;

    let c1_votes = 0, c1_pts = 0;
    let c2_votes = 0, c2_pts = 0;
    let c3_votes = 0, c3_pts = 0;

    filteredCsvcItems.forEach(item => {
      totalSurveyVotes += (item.so_phieu || 0);

      const n4_1 = item.cttc_4 || 0, n3_1 = item.cttc_3 || 0, n2_1 = item.cttc_2 || 0, n1_1 = item.cttc_1 || 0;
      const t1 = n4_1 + n3_1 + n2_1 + n1_1;
      const pts1 = 4 * n4_1 + 3 * n3_1 + 2 * n2_1 + 1 * n1_1;
      c1_votes += t1;
      c1_pts += pts1;

      const n4_2 = item.csvc_4 || 0, n3_2 = item.csvc_3 || 0, n2_2 = item.csvc_2 || 0, n1_2 = item.csvc_1 || 0;
      const t2 = n4_2 + n3_2 + n2_2 + n1_2;
      const pts2 = 4 * n4_2 + 3 * n3_2 + 2 * n2_2 + 1 * n1_2;
      c2_votes += t2;
      c2_pts += pts2;

      const n4_3 = item.hc_4 || 0, n3_3 = item.hc_3 || 0, n2_3 = item.hc_2 || 0, n1_3 = item.hc_1 || 0;
      const t3 = n4_3 + n3_3 + n2_3 + n1_3;
      const pts3 = 4 * n4_3 + 3 * n3_3 + 2 * n2_3 + 1 * n1_3;
      c3_votes += t3;
      c3_pts += pts3;

      sumTotalPoints += (pts1 + pts2 + pts3);
      sumTotalCritVotes += (t1 + t2 + t3);
      sumTotalPosVotes += (n4_1 + n3_1 + n4_2 + n3_2 + n4_3 + n3_3);
    });

    elemTotalVotes.textContent = totalSurveyVotes.toLocaleString();

    const overallScore = sumTotalCritVotes > 0 ? (sumTotalPoints / sumTotalCritVotes) : 0;
    elemAvgScore.textContent = overallScore.toFixed(2);

    const posRate = sumTotalCritVotes > 0 ? ((sumTotalPosVotes / sumTotalCritVotes) * 100) : 0;
    elemPosRate.textContent = posRate.toFixed(1);

    const c1Score = c1_votes > 0 ? (c1_pts / c1_votes) : 0;
    const c2Score = c2_votes > 0 ? (c2_pts / c2_votes) : 0;
    const c3Score = c3_votes > 0 ? (c3_pts / c3_votes) : 0;

    if (elemC1) elemC1.textContent = c1Score.toFixed(2);
    if (elemC2) elemC2.textContent = c2Score.toFixed(2);
    if (elemC3) elemC3.textContent = c3_votes > 0 ? c3Score.toFixed(2) : '-';

    if (elemBadge) {
      if (overallScore >= 3.8) {
        elemBadge.textContent = 'Đánh giá chung: Xuất sắc';
        elemBadge.style.color = '#0F5132';
      } else if (overallScore >= 3.5) {
        elemBadge.textContent = 'Đánh giá chung: Rất tốt';
        elemBadge.style.color = '#1D4ED8';
      } else if (overallScore >= 3.0) {
        elemBadge.textContent = 'Đánh giá chung: Tốt';
        elemBadge.style.color = '#D97706';
      } else {
        elemBadge.textContent = 'Đánh giá chung: Cần cải tiến';
        elemBadge.style.color = '#B91C1C';
      }
    }

    // Option 1 Bento mini-visuals (real data from filteredCsvcItems)
    const clsSeries = buildBentoMonthlySeries(filteredCsvcItems, arr => new Set(arr.map(c => (c.ma_lop || '').trim().toLowerCase()).filter(Boolean)).size);
    const locSeries = buildBentoMonthlySeries(filteredCsvcItems, arr => new Set(arr.map(c => (c.dia_diem || '').trim()).filter(Boolean)).size);
    const voteSeries = buildBentoMonthlySeries(filteredCsvcItems, arr => arr.reduce((sum, item) => sum + (item.so_phieu || 0), 0));

    const clsSparkEl = document.getElementById('kpiCsvcClassSpark');
    if (clsSparkEl) clsSparkEl.innerHTML = renderBentoAreaSparklineSvg(clsSeries, '#AE1C3F', 's4ClassGrad', 68, 28);
    const locSparkEl = document.getElementById('kpiCsvcLocSpark');
    if (locSparkEl) locSparkEl.innerHTML = renderBentoBarSparklineSvg(locSeries, '#16A34A', ['#BBF7D0', '#86EFAC', '#4ADE80'], 62, 28);
    const votesSparkEl = document.getElementById('kpiCsvcVotesSpark');
    if (votesSparkEl) votesSparkEl.innerHTML = renderBentoAreaSparklineSvg(voteSeries, '#0284C7', 's4VoteGrad', 68, 28);

    const scoreBarEl = document.getElementById('kpiCsvcScoreBar');
    if (scoreBarEl) scoreBarEl.style.width = overallScore > 0 ? Math.min(100, (overallScore / 4) * 100).toFixed(1) + '%' : '0%';
    const posDonutEl = document.getElementById('kpiCsvcPosDonut');
    if (posDonutEl) {
      const ringClr = posRate >= 80 ? '#059669' : (posRate >= 50 ? '#D97706' : '#EF4444');
      posDonutEl.innerHTML = renderBentoDonutRingHtml(posRate, ringClr, '#D1FAE5', Math.round(posRate) + '%');
    }
    const c1Bar = document.getElementById('kpiCsvcCrit1Bar');
    if (c1Bar) c1Bar.style.width = c1Score > 0 ? Math.min(100, (c1Score / 4) * 100).toFixed(1) + '%' : '0%';
    const c2Bar = document.getElementById('kpiCsvcCrit2Bar');
    if (c2Bar) c2Bar.style.width = c2Score > 0 ? Math.min(100, (c2Score / 4) * 100).toFixed(1) + '%' : '0%';
    const c3Bar = document.getElementById('kpiCsvcCrit3Bar');
    if (c3Bar) c3Bar.style.width = (c3_votes > 0 && c3Score > 0) ? Math.min(100, (c3Score / 4) * 100).toFixed(1) + '%' : '0%';
  }

  function renderCsvcCharts() {
    renderCsvcStackedBarChart();
    renderCsvcComparisonChart();
  }

  function renderCsvcStackedBarChart() {
    const canvas = document.getElementById('csvcStackedBarChart');
    if (!canvas) return;

    if (csvcCharts.stackedBar) {
      csvcCharts.stackedBar.destroy();
      csvcCharts.stackedBar = null;
    }

    if (filteredCsvcItems.length === 0) return;

    let c1 = { 4: 0, 3: 0, 2: 0, 1: 0, tot: 0 };
    let c2 = { 4: 0, 3: 0, 2: 0, 1: 0, tot: 0 };
    let c3 = { 4: 0, 3: 0, 2: 0, 1: 0, tot: 0 };

    filteredCsvcItems.forEach(item => {
      c1[4] += item.cttc_4 || 0; c1[3] += item.cttc_3 || 0; c1[2] += item.cttc_2 || 0; c1[1] += item.cttc_1 || 0; c1.tot += (item.cttc_tot || 0);
      c2[4] += item.csvc_4 || 0; c2[3] += item.csvc_3 || 0; c2[2] += item.csvc_2 || 0; c2[1] += item.csvc_1 || 0; c2.tot += (item.csvc_tot || 0);
      c3[4] += item.hc_4 || 0; c3[3] += item.hc_3 || 0; c3[2] += item.hc_2 || 0; c3[1] += item.hc_1 || 0; c3.tot += (item.hc_tot || 0);
    });

    const p1_4 = c1.tot ? ((c1[4] / c1.tot) * 100) : 0;
    const p1_3 = c1.tot ? ((c1[3] / c1.tot) * 100) : 0;
    const p1_2 = c1.tot ? ((c1[2] / c1.tot) * 100) : 0;
    const p1_1 = c1.tot ? ((c1[1] / c1.tot) * 100) : 0;

    const p2_4 = c2.tot ? ((c2[4] / c2.tot) * 100) : 0;
    const p2_3 = c2.tot ? ((c2[3] / c2.tot) * 100) : 0;
    const p2_2 = c2.tot ? ((c2[2] / c2.tot) * 100) : 0;
    const p2_1 = c2.tot ? ((c2[1] / c2.tot) * 100) : 0;

    const p3_4 = c3.tot ? ((c3[4] / c3.tot) * 100) : 0;
    const p3_3 = c3.tot ? ((c3[3] / c3.tot) * 100) : 0;
    const p3_2 = c3.tot ? ((c3[2] / c3.tot) * 100) : 0;
    const p3_1 = c3.tot ? ((c3[1] / c3.tot) * 100) : 0;

    const labels = [
      '1. Tổ chức (CTTC)',
      '2. CSVC & Thiết bị',
      '3. Hậu cần (HC)'
    ];

    const ctx = canvas.getContext('2d');
    csvcCharts.stackedBar = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Tốt (4đ)',
            data: [p1_4, p2_4, p3_4],
            backgroundColor: '#0F5132',
            rawCounts: [c1[4], c2[4], c3[4]],
            totalVotes: [c1.tot, c2.tot, c3.tot],
            barThickness: 26,
            maxBarThickness: 30,
            borderRadius: 3
          },
          {
            label: 'Khá (3đ)',
            data: [p1_3, p2_3, p3_3],
            backgroundColor: '#2563EB',
            rawCounts: [c1[3], c2[3], c3[3]],
            totalVotes: [c1.tot, c2.tot, c3.tot],
            barThickness: 26,
            maxBarThickness: 30,
            borderRadius: 3
          },
          {
            label: 'Bình thường (2đ)',
            data: [p1_2, p2_2, p3_2],
            backgroundColor: '#D97706',
            rawCounts: [c1[2], c2[2], c3[2]],
            totalVotes: [c1.tot, c2.tot, c3.tot],
            barThickness: 26,
            maxBarThickness: 30,
            borderRadius: 3
          },
          {
            label: 'Hạn chế (1đ)',
            data: [p1_1, p2_1, p3_1],
            backgroundColor: '#DC2626',
            rawCounts: [c1[1], c2[1], c3[1]],
            totalVotes: [c1.tot, c2.tot, c3.tot],
            barThickness: 26,
            maxBarThickness: 30,
            borderRadius: 3
          }
        ]
      },
      options: {
        devicePixelRatio: getAgChartDpr(),
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        layout: {
          padding: { top: 8, bottom: 8, left: 0, right: 8 }
        },
        scales: {
          x: {
            stacked: true,
            max: 100,
            border: { display: false },
            ticks: {
              stepSize: 20,
              callback: (v) => v + '%',
              font: { family: 'Plus Jakarta Sans', weight: '700', size: 10 },
              color: '#334155'
            },
            grid: { color: '#F1F5F9' }
          },
          y: {
            stacked: true,
            border: { display: false },
            ticks: {
              font: { family: 'Plus Jakarta Sans', weight: '700', size: 10.5 },
              color: '#1E293B'
            },
            grid: { display: false }
          }
        },
        plugins: {
          legend: {
            position: 'top',
            labels: {
              boxWidth: 9,
              boxHeight: 9,
              usePointStyle: true,
              font: { family: 'Plus Jakarta Sans', weight: '700', size: 10.5 },
              color: '#1E293B',
              padding: 8
            }
          },
          tooltip: {
            backgroundColor: 'rgba(15, 23, 42, 0.95)',
            titleFont: { family: 'Plus Jakarta Sans', weight: '800', size: 12.5 },
            bodyFont: { family: 'Plus Jakarta Sans', weight: '600', size: 11.5 },
            borderColor: '#475569',
            borderWidth: 1,
            padding: 10,
            cornerRadius: 8,
            callbacks: {
              label: function (context) {
                const dataset = context.dataset;
                const idx = context.dataIndex;
                const pct = context.parsed.x.toFixed(1);
                const count = dataset.rawCounts ? dataset.rawCounts[idx] : 0;
                const tot = dataset.totalVotes ? dataset.totalVotes[idx] : 0;
                return dataset.label + ': ' + count.toLocaleString() + ' phiếu (' + pct + '% / ' + tot.toLocaleString() + ' phiếu)';
              }
            }
          }
        }
      }
    });
  }

  function renderCsvcComparisonChart() {
    const canvas = document.getElementById('csvcComparisonChart');
    const scrollInner = document.getElementById('csvcComparisonScrollInner');
    const scrollOuter = document.getElementById('csvcComparisonScrollOuter');
    const countHint = document.getElementById('csvcScrollCountHint');

    if (!canvas) return;

    if (csvcCharts.comparison) {
      csvcCharts.comparison.destroy();
      csvcCharts.comparison = null;
    }

    if (filteredCsvcItems.length === 0) return;

    const isByLoc = (csvcCompareMode === 'location');
    const groupKey = isByLoc ? 'dia_diem' : 'chuong_trinh';

    // Group items by Location or Program
    const groups = {};
    filteredCsvcItems.forEach(item => {
      const k = item[groupKey] || (isByLoc ? 'Chưa xác định' : 'Khác');
      if (!groups[k]) {
        groups[k] = {
          name: k,
          full_name: isByLoc ? k : (item.ten_ct_full || k),
          classes: new Set(),
          votes: 0,
          c1_pts: 0, c1_votes: 0,
          c2_pts: 0, c2_votes: 0,
          c3_pts: 0, c3_votes: 0
        };
      }
      groups[k].classes.add(item.ma_lop);
      groups[k].votes += (item.so_phieu || 0);

      const n4_1 = item.cttc_4 || 0, n3_1 = item.cttc_3 || 0, n2_1 = item.cttc_2 || 0, n1_1 = item.cttc_1 || 0;
      const t1 = n4_1 + n3_1 + n2_1 + n1_1;
      groups[k].c1_votes += t1;
      groups[k].c1_pts += (4 * n4_1 + 3 * n3_1 + 2 * n2_1 + 1 * n1_1);

      const n4_2 = item.csvc_4 || 0, n3_2 = item.csvc_3 || 0, n2_2 = item.csvc_2 || 0, n1_2 = item.csvc_1 || 0;
      const t2 = n4_2 + n3_2 + n2_2 + n1_2;
      groups[k].c2_votes += t2;
      groups[k].c2_pts += (4 * n4_2 + 3 * n3_2 + 2 * n2_2 + 1 * n1_2);

      const n4_3 = item.hc_4 || 0, n3_3 = item.hc_3 || 0, n2_3 = item.hc_2 || 0, n1_3 = item.hc_1 || 0;
      const t3 = n4_3 + n3_3 + n2_3 + n1_3;
      groups[k].c3_votes += t3;
      groups[k].c3_pts += (4 * n4_3 + 3 * n3_3 + 2 * n2_3 + 1 * n1_3);
    });

    const itemList = Object.values(groups).map(g => {
      const s1 = g.c1_votes > 0 ? (g.c1_pts / g.c1_votes) : null;
      const s2 = g.c2_votes > 0 ? (g.c2_pts / g.c2_votes) : null;
      const s3 = g.c3_votes > 0 ? (g.c3_pts / g.c3_votes) : null;
      const totPts = g.c1_pts + g.c2_pts + g.c3_pts;
      const totVotes = g.c1_votes + g.c2_votes + g.c3_votes;
      const sOverall = totVotes > 0 ? (totPts / totVotes) : null;

      return {
        name: g.name,
        full_name: g.full_name,
        classes: g.classes.size,
        votes: g.votes,
        score1: s1,
        score2: s2,
        score3: s3,
        scoreOverall: sOverall
      };
    });

    // Sort & limit by selected rank metric (gpa | classes | votes)
    itemList.sort((a, b) => {
      if (csvcRankMetric === 'gpa') {
        const gA = a.scoreOverall !== null ? a.scoreOverall : -1;
        const gB = b.scoreOverall !== null ? b.scoreOverall : -1;
        if (Math.abs(gB - gA) > 0.0001) return gB - gA;
        if (b.votes !== a.votes) return b.votes - a.votes;
        return b.classes - a.classes;
      }
      if (csvcRankMetric === 'classes') {
        if (b.classes !== a.classes) return b.classes - a.classes;
        const gA = a.scoreOverall !== null ? a.scoreOverall : -1;
        const gB = b.scoreOverall !== null ? b.scoreOverall : -1;
        if (Math.abs(gB - gA) > 0.0001) return gB - gA;
        return b.votes - a.votes;
      }
      if (b.votes !== a.votes) return b.votes - a.votes;
      return b.classes - a.classes;
    });

    const limitNum = (csvcTopLimit && csvcTopLimit !== 'all') ? parseInt(csvcTopLimit, 10) : 0;
    const displayList = (limitNum > 0 && itemList.length > limitNum) ? itemList.slice(0, limitNum) : itemList;

    const hintTextEl = document.getElementById('csvcScrollHintText');
    if (hintTextEl) {
      if (limitNum > 0 && itemList.length > displayList.length) {
        hintTextEl.innerHTML = 'Top <strong id="csvcScrollCountHint">' + displayList.length + ' / ' + itemList.length + '</strong> mục';
      } else {
        hintTextEl.innerHTML = 'Kéo ngang xem tất cả <strong id="csvcScrollCountHint">' + displayList.length + '</strong> mục';
      }
    } else if (countHint) {
      countHint.textContent = displayList.length;
    }

    // Set dynamic width for horizontal scroll
    if (scrollInner) {
      const containerWidth = scrollOuter ? (scrollOuter.clientWidth || 880) : 880;
      const minRequiredWidth = displayList.length * 64;
      if (displayList.length <= 12 || minRequiredWidth <= containerWidth) {
        scrollInner.style.width = '100%';
      } else {
        scrollInner.style.width = minRequiredWidth + 'px';
      }
    }

    // Multi-line labels: Name + Number of classes directly on axis
    const labels = displayList.map(it => [it.name, '(' + it.classes + ' lớp)']);
    const dataClasses = displayList.map(it => it.classes);
    const dataC1 = displayList.map(it => it.score1 !== null ? Number(it.score1.toFixed(2)) : null);
    const dataC2 = displayList.map(it => it.score2 !== null ? Number(it.score2.toFixed(2)) : null);
    const dataC3 = displayList.map(it => it.score3 !== null ? Number(it.score3.toFixed(2)) : null);

    const validScores = [...dataC1, ...dataC2, ...dataC3].filter(s => s !== null && s > 0);
    const minVal = validScores.length ? Math.min(...validScores) : 3.0;
    let yMin = Math.floor((minVal - 0.15) / 0.2) * 0.2;
    if (yMin < 2.0) yMin = 2.0;
    yMin = Number(yMin.toFixed(1));

    const maxClassVal = dataClasses.length ? Math.max(...dataClasses) : 5;
    let yClassStep = maxClassVal <= 4 ? 1 : (maxClassVal > 15 ? 5 : 2);
    const yClassMax = Math.ceil(Math.max(4, maxClassVal * 1.35) / yClassStep) * yClassStep;

    const ctx = canvas.getContext('2d');
    csvcCharts.comparison = new Chart(ctx, {
      data: {
        labels: labels,
        datasets: [
          {
            type: 'bar',
            label: 'Số lớp tổ chức',
            data: dataClasses,
            yAxisID: 'yClasses',
            backgroundColor: makeAgChartGradient('rgba(140, 29, 64, 0.34)', 'rgba(140, 29, 64, 0.08)'),
            hoverBackgroundColor: 'rgba(140, 29, 64, 0.45)',
            borderColor: 'rgba(140, 29, 64, 0.55)',
            borderWidth: 1,
            borderRadius: { topLeft: 6, topRight: 6 },
            barPercentage: 0.56,
            categoryPercentage: 0.78,
            maxBarThickness: 34,
            order: 10
          },
          {
            type: 'line',
            label: '1. Công tác tổ chức (CTTC)',
            data: dataC1,
            yAxisID: 'y',
            borderColor: '#0F5132',
            backgroundColor: '#0F5132',
            borderWidth: 2.8,
            pointRadius: 5,
            pointHoverRadius: 7.5,
            pointStyle: 'circle',
            pointBackgroundColor: '#FFFFFF',
            pointBorderColor: '#0F5132',
            pointBorderWidth: 2.4,
            tension: 0.25,
            spanGaps: true,
            order: 1,
            clip: false
          },
          {
            type: 'line',
            label: '2. Cơ sở vật chất (CSVC)',
            data: dataC2,
            yAxisID: 'y',
            borderColor: '#8C1D40',
            backgroundColor: '#8C1D40',
            borderWidth: 2.8,
            pointRadius: 5,
            pointHoverRadius: 7.5,
            pointStyle: 'rectRot',
            pointBackgroundColor: '#FFFFFF',
            pointBorderColor: '#8C1D40',
            pointBorderWidth: 2.4,
            tension: 0.25,
            spanGaps: true,
            order: 2,
            clip: false
          },
          {
            type: 'line',
            label: '3. Công tác hậu cần (HC)',
            data: dataC3,
            yAxisID: 'y',
            borderColor: '#D97706',
            backgroundColor: '#D97706',
            borderWidth: 2.8,
            pointRadius: 5,
            pointHoverRadius: 7.5,
            pointStyle: 'triangle',
            pointBackgroundColor: '#FFFFFF',
            pointBorderColor: '#D97706',
            pointBorderWidth: 2.4,
            borderDash: [5, 4],
            tension: 0.25,
            spanGaps: true,
            order: 3,
            clip: false
          }
        ]
      },
      options: {
        devicePixelRatio: getAgChartDpr(),
        responsive: true,
        maintainAspectRatio: false,
        layout: {
          padding: {
            top: 18,
            right: 18,
            left: 6,
            bottom: 6
          }
        },
        interaction: {
          mode: 'index',
          intersect: false
        },
        scales: {
          y: {
            type: 'linear',
            position: 'left',
            min: yMin,
            max: 4.15,
            border: { display: false, dash: [4, 4] },
            title: {
              display: true,
              text: 'Điểm đánh giá (thang 4.0)',
              font: { family: 'Plus Jakarta Sans', weight: '800', size: 11 },
              color: '#1E293B'
            },
            ticks: {
              stepSize: 0.2,
              callback: function (v) {
                if (v > 4.05) return '';
                return v.toFixed(1).replace('.', ',');
              },
              font: { family: 'Plus Jakarta Sans', weight: '700', size: 11 },
              color: '#334155'
            },
            grid: {
              color: function (context) {
                if (context.tick && context.tick.value > 4.05) return 'transparent';
                return 'rgba(203, 213, 225, 0.55)';
              },
              lineWidth: 1
            }
          },
          yClasses: {
            type: 'linear',
            position: 'right',
            min: 0,
            max: yClassMax,
            border: { display: false },
            title: {
              display: true,
              text: 'Số lớp tổ chức',
              font: { family: 'Plus Jakarta Sans', weight: '800', size: 11 },
              color: '#8C1D40'
            },
            ticks: {
              stepSize: yClassStep,
              callback: (v) => v + ' lớp',
              font: { family: 'Plus Jakarta Sans', weight: '700', size: 10.5 },
              color: '#8C1D40'
            },
            grid: { display: false }
          },
          x: {
            border: { display: false },
            ticks: {
              autoSkip: false,
              maxRotation: 45,
              minRotation: 45,
              font: { family: 'Plus Jakarta Sans', weight: '700', size: 10.5 },
              color: '#1E293B',
              padding: 6
            },
            grid: { display: false }
          }
        },
        plugins: {
          legend: {
            position: 'top',
            align: 'start',
            labels: {
              boxWidth: 10,
              boxHeight: 10,
              usePointStyle: true,
              font: { family: 'Plus Jakarta Sans', weight: '700', size: 11 },
              color: '#1E293B',
              padding: 12
            }
          },
          agBenchmark: {
            value: 3.5,
            label: 'Ngưỡng Đạt chuẩn (3.50)',
            color: 'rgba(5, 150, 105, 0.65)',
            pillBg: 'rgba(236, 253, 245, 0.94)',
            textColor: '#0F5132',
            scaleId: 'y'
          },
          tooltip: getAgExecutiveTooltipBase({
            callbacks: {
              title: function (items) {
                if (!items || items.length === 0) return '';
                const idx = items[0].dataIndex;
                const it = displayList[idx];
                if (!it) return '';
                const prefix = isByLoc ? 'Địa điểm: ' : 'Chương trình: ';
                const gpaStr = it.scoreOverall !== null ? (' • GPA: ' + it.scoreOverall.toFixed(2) + '/4.0') : '';
                return prefix + it.full_name + ' (' + it.classes + ' lớp – ' + it.votes + ' phiếu' + gpaStr + ')';
              },
              label: function (context) {
                const label = context.dataset.label || '';
                const val = context.parsed.y;
                if (context.dataset.yAxisID === 'yClasses') {
                  return 'Số lớp tổ chức: ' + val + ' lớp';
                }
                if (val === null || typeof val === 'undefined') {
                  return label + ': Không áp dụng';
                }
                return label + ': ' + val.toFixed(2) + ' / 4.0';
              }
            }
          })
        }
      },
      plugins: [agChartCrosshairPlugin, agChartBenchmarkPlugin]
    });

    // Drag-to-scroll
    if (scrollOuter && !scrollOuter._hasDragScroll) {
      scrollOuter._hasDragScroll = true;
      let isDown = false;
      let startX = 0;
      let scrollLeft = 0;

      scrollOuter.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - scrollOuter.offsetLeft;
        scrollLeft = scrollOuter.scrollLeft;
      });
      scrollOuter.addEventListener('mouseleave', () => { isDown = false; });
      scrollOuter.addEventListener('mouseup', () => { isDown = false; });
      scrollOuter.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - scrollOuter.offsetLeft;
        const walk = (x - startX) * 1.5;
        scrollOuter.scrollLeft = scrollLeft - walk;
      });
    }
  }

  function renderCsvcTable() {
    const tbody = document.getElementById('csvcTableBody');
    const filteredCountElem = document.getElementById('csvcTableFilteredCount');
    const totalCountElem = document.getElementById('csvcTableTotalCount');
    const statusCountElem = document.getElementById('csvcTableStatusCount');

    const distinctFiltered = new Set(filteredCsvcItems.map(c => (c.ma_lop || '').trim().toLowerCase()).filter(Boolean)).size;
    const distinctTotal = new Set(allCsvcItems.map(c => (c.ma_lop || '').trim().toLowerCase()).filter(Boolean)).size;

    if (totalCountElem) totalCountElem.textContent = distinctTotal.toLocaleString();
    if (filteredCountElem) filteredCountElem.textContent = distinctFiltered.toLocaleString();
    if (statusCountElem) statusCountElem.textContent = distinctFiltered.toLocaleString();

    if (!tbody) return;

    if (filteredCsvcItems.length === 0) {
      tbody.innerHTML = '<tr><td colspan="11" style="text-align: center; padding: 2.5rem; color: var(--text-muted);"><i class="fa-solid fa-inbox" style="font-size: 2rem; margin-bottom: 0.5rem; display: block;"></i> Không có lớp học nào thỏa mãn điều kiện lọc. Hãy chọn lại bộ lọc.</td></tr>';
      return;
    }

    const sorted = [...filteredCsvcItems].sort((a, b) => {
      let va = a[csvcCurrentSort.column];
      let vb = b[csvcCurrentSort.column];
      if (typeof va === 'string') {
        return csvcCurrentSort.dir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va);
      }
      return csvcCurrentSort.dir === 'asc' ? ((va || 0) - (vb || 0)) : ((vb || 0) - (va || 0));
    });

    tbody.innerHTML = sorted.map((row, idx) => {
      const fmtBadge = getFormatBadge(row);
      const scoreColor = (row.diem_tb || 0) >= 3.8 ? '#0F5132' : ((row.diem_tb || 0) >= 3.5 ? '#1D4ED8' : '#B91C1C');
      const scoreBg = (row.diem_tb || 0) >= 3.8 ? '#ECFDF5' : ((row.diem_tb || 0) >= 3.5 ? '#EFF6FF' : '#FEF2F2');
      const timeStr = (row.ngay_bd_raw || row.ngay_bd || '') + ' - ' + (row.ngay_kt_raw || row.ngay_kt || '');

      const c1Str = row.cttc_score !== null ? row.cttc_score.toFixed(2) : '-';
      const c2Str = row.csvc_score !== null ? row.csvc_score.toFixed(2) : '-';
      const c3Str = (row.hc_tot > 0 && row.hc_score !== null)
        ? `<span style="font-weight: 700; color: #D97706;">${row.hc_score.toFixed(2)}</span>`
        : `<span style="color: var(--text-muted); font-size: 0.75rem;" title="Không áp dụng cho hình thức trực tuyến">—</span>`;

      const scoreDisplay = row.diem_tb !== null ? row.diem_tb.toFixed(2) : '-';

      return `
        <tr onclick="window.openCsvcModalById(${row.id})" style="cursor: pointer;">
          <td style="text-align: center; font-weight: 700; color: var(--text-muted);">${idx + 1}</td>
          <td>
            <div style="font-weight: 800; color: var(--brand-primary); font-size: 0.85rem;">${row.ma_lop}</div>
            <div style="font-size: 0.75rem; color: var(--text-secondary); line-height: 1.25; margin-top: 0.15rem;" title="${row.ten_ct_full}">${row.ten_ct_full || row.chuong_trinh}</div>
          </td>
          <td>
            <span style="font-weight: 700; color: #0F5132; font-size: 0.8rem;"><i class="fa-solid fa-location-dot" style="margin-right: 3px;"></i> ${row.dia_diem || 'Chưa rõ'}</span>
          </td>
          <td style="text-align: center;">${fmtBadge}</td>
          <td>
            <div style="font-size: 0.78rem; font-weight: 600; color: #1E293B;">${timeStr}</div>
            <div style="font-size: 0.72rem; color: var(--text-muted); margin-top: 0.1rem;"><i class="fa-solid fa-user-tie"></i> ${row.cbql || 'CBQL'}</div>
          </td>
          <td style="text-align: center; font-weight: 800; color: #1E293B;">${row.so_phieu}</td>
          <td style="text-align: center; font-weight: 700; color: #0F5132;">${c1Str}</td>
          <td style="text-align: center; font-weight: 700; color: var(--brand-primary);">${c2Str}</td>
          <td style="text-align: center;">${c3Str}</td>
          <td style="text-align: center;">
            <span style="display: inline-block; padding: 0.2rem 0.5rem; font-weight: 800; font-size: 0.85rem; border-radius: 4px; background: ${scoreBg}; color: ${scoreColor};">
              ${scoreDisplay}
            </span>
          </td>
          <td style="text-align: center;" onclick="event.stopPropagation(); window.openCsvcModalById(${row.id});">
            <button type="button" class="btn" style="padding: 0.25rem 0.55rem; font-size: 0.72rem; background: #F8FAFC; border: 1px solid var(--border-color); color: var(--brand-primary); font-weight: 700; border-radius: 4px;">
              <i class="fa-solid fa-eye"></i> Chi tiết
            </button>
          </td>
        </tr>
      `;
    }).join('');
  }

  function exportCsvcToCsv() {
    if (!filteredCsvcItems || filteredCsvcItems.length === 0) {
      showToast('Không có dữ liệu phù hợp để xuất.', 'warning');
      return;
    }

    const headers = [
      'STT',
      'Mã Lớp',
      'Chương Trình',
      'Địa Điểm Tổ Chức',
      'Hình Thức Học',
      'Ngày Bắt Đầu',
      'Ngày Kết Thúc',
      'Cán Bộ Quản Lý',
      'Số Phiếu Đánh Giá',
      'Điểm TC1 Tổ Chức (CTTC)',
      'Điểm TC2 Cơ Sở Vật Chất (CSVC)',
      'Điểm TC3 Hậu Cần (HC)',
      'Điểm TB Chung'
    ];

    const rows = filteredCsvcItems.map((item, idx) => {
      const c1 = item.cttc_score !== null ? item.cttc_score.toFixed(2) : '';
      const c2 = item.csvc_score !== null ? item.csvc_score.toFixed(2) : '';
      const c3 = (item.hc_tot > 0 && item.hc_score !== null) ? item.hc_score.toFixed(2) : '';
      const avg = item.diem_tb !== null ? item.diem_tb.toFixed(2) : '';

      return [
        idx + 1,
        '"' + (item.ma_lop || '').replace(/"/g, '""') + '"',
        '"' + (item.ten_ct_full || item.chuong_trinh || '').replace(/"/g, '""') + '"',
        '"' + (item.dia_diem || '').replace(/"/g, '""') + '"',
        '"' + (getDisplayFormat(item) || item.hinh_thuc_hoc || '').replace(/"/g, '""') + '"',
        '"' + (item.ngay_bd_raw || item.ngay_bd || '') + '"',
        '"' + (item.ngay_kt_raw || item.ngay_kt || '') + '"',
        '"' + (item.cbql || '').replace(/"/g, '""') + '"',
        item.so_phieu || 0,
        c1,
        c2,
        c3,
        avg
      ].join(',');
    });

    const csvContent = '﻿' + headers.join(',') + '\n' + rows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    const dateStr = new Date().toISOString().slice(0, 10);
    link.setAttribute('download', 'Bao_cao_Danh_gia_To_chuc_CSVC_' + dateStr + '.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Đã xuất file CSV thành công!', 'success');
  }

  async function syncCsvcGoogleSheetData(url, options = {}) {
    if (!url) return;
    if (isCsvcSyncing) return;
    isCsvcSyncing = true;
    try {
      const res = await fetch(url, { cache: 'no-store', redirect: 'follow' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const csvText = await res.text();
      if (!csvText || csvText.length < 50) return;

      const parsedItems = parseCsvToCsvcItems(csvText);
      if (parsedItems && parsedItems.length > 0) {
        allCsvcItems = parsedItems;
        normalizeAllModuleData();
        window.allCsvcItems = allCsvcItems;
        try {
          localStorage.setItem(STORAGE_KEY_CSVC_DATA, JSON.stringify(allCsvcItems));
        } catch (e) { }
        populateCsvcFilterDropdowns();
        if (activeView === 'csvc' && typeof applyCsvcFilters === 'function') {
          applyCsvcFilters();
        }
        refreshActiveReportViews();
        if (!options.silent) {
          showToast('Đồng bộ dữ liệu Tổ chức & CSVC thành công!', 'success');
        }
      }
    } catch (e) {
      console.warn('Lỗi đồng bộ dữ liệu CSVC:', e.message);
      if (!options.silent) {
        showToast('Không thể kết nối Google Sheet CSVC, đang dùng dữ liệu dự phòng.', 'warning');
      }
    } finally {
      isCsvcSyncing = false;
    }
  }

  function parseCsvToCsvcItems(csvText) {
    if (!csvText || csvText.trim().startsWith('<')) return [];
    const lines = csvText.split(/\r?\n/).filter(l => l.trim().length > 0);
    if (lines.length < 2) return [];

    // Simple CSV parser
    function parseCSVLine(text) {
      const result = [];
      let cur = '';
      let inQuotes = false;
      for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (c === '"') {
          if (inQuotes && text[i + 1] === '"') { cur += '"'; i++; }
          else inQuotes = !inQuotes;
        } else if (c === ',' && !inQuotes) {
          result.push(cur); cur = '';
        } else { cur += c; }
      }
      result.push(cur);
      return result;
    }

    const headerRow = parseCSVLine(lines[0]).map(s => s.trim().toLowerCase());
    if (!headerRow[0] || !headerRow[0].includes('địa điểm') || !headerRow[2] || !headerRow[2].includes('mã lớp')) {
      return [];
    }

    const items = [];
    for (let i = 1; i < lines.length; i++) {
      const c = parseCSVLine(lines[i]).map(s => s.trim());
      if (!c[2] || c[2] === '') continue;

      const diaDiem = c[0];
      const chuongTrinh = c[1];
      const maLop = c[2];
      let hinhThuc = c[3];
      if (hinhThuc.toLowerCase() === 'polycom') hinhThuc = 'Trực tuyến';

      const ngayBd = c[4];
      const ngayKt = c[5];

      const cttc_4 = Number(c[6]) || 0;
      const cttc_3 = Number(c[7]) || 0;
      const cttc_2 = Number(c[8]) || 0;
      const cttc_1 = Number(c[9]) || 0;
      const cttc_tot = cttc_4 + cttc_3 + cttc_2 + cttc_1;
      const cttc_score = cttc_tot ? (4 * cttc_4 + 3 * cttc_3 + 2 * cttc_2 + 1 * cttc_1) / cttc_tot : null;

      const csvc_4 = Number(c[10]) || 0;
      const csvc_3 = Number(c[11]) || 0;
      const csvc_2 = Number(c[12]) || 0;
      const csvc_1 = Number(c[13]) || 0;
      const csvc_tot = csvc_4 + csvc_3 + csvc_2 + csvc_1;
      const csvc_score = csvc_tot ? (4 * csvc_4 + 3 * csvc_3 + 2 * csvc_2 + 1 * csvc_1) / csvc_tot : null;

      const hc_4 = Number(c[14]) || 0;
      const hc_3 = Number(c[15]) || 0;
      const hc_2 = Number(c[16]) || 0;
      const hc_1 = Number(c[17]) || 0;
      const hc_tot = hc_4 + hc_3 + hc_2 + hc_1;
      const hc_score = hc_tot ? (4 * hc_4 + 3 * hc_3 + 2 * hc_2 + 1 * hc_1) / hc_tot : null;

      const cbql = c[18];
      const rowVotes = Math.max(cttc_tot, csvc_tot, hc_tot);

      const totalPoints = (4 * cttc_4 + 3 * cttc_3 + 2 * cttc_2 + 1 * cttc_1) +
        (4 * csvc_4 + 3 * csvc_3 + 2 * csvc_2 + 1 * csvc_1) +
        (4 * hc_4 + 3 * hc_3 + 2 * hc_2 + 1 * hc_1);
      const totalCritVotes = cttc_tot + csvc_tot + hc_tot;
      const rowAvgScore = totalCritVotes ? (totalPoints / totalCritVotes) : null;

      // Find full name from existing catalog
      let fullProgName = chuongTrinh;
      if (typeof allNddtItems !== 'undefined') {
        const found = allNddtItems.find(x => x.chuong_trinh === chuongTrinh);
        if (found && found.ten_ct_full) fullProgName = found.ten_ct_full;
      }
      if (fullProgName === chuongTrinh && typeof allPphtdtItems !== 'undefined') {
        const found = allPphtdtItems.find(x => x.chuong_trinh === chuongTrinh);
        if (found && found.ten_ct_full) fullProgName = found.ten_ct_full;
      }

      items.push({
        id: items.length + 1,
        dia_diem: diaDiem,
        chuong_trinh: chuongTrinh,
        ma_lop: maLop,
        ten_ct_full: fullProgName,
        hinh_thuc_hoc: c[3],
        ngay_bd_raw: ngayBd,
        ngay_kt_raw: ngayKt,
        cbql: cbql,
        cttc_4, cttc_3, cttc_2, cttc_1, cttc_tot, cttc_score,
        csvc_4, csvc_3, csvc_2, csvc_1, csvc_tot, csvc_score,
        hc_4, hc_3, hc_2, hc_1, hc_tot, hc_score,
        so_phieu: rowVotes,
        total_crit_votes: totalCritVotes,
        total_points: totalPoints,
        diem_tb: rowAvgScore
      });
    }

    return deduplicateCsvcItems(items);
  }


  // ==========================================
  // GV (ĐÁNH GIÁ GIẢNG VIÊN) MODULE LOGIC
  // ==========================================

  function setupGvModule() {
    populateGvFilterDropdowns();
    attachGvEventListeners();
    applyGvFilters();
  }

  function populateGvFilterDropdowns() {
    const progSelect = document.getElementById('filterGvProgram');
    const nguonSelect = document.getElementById('filterGvNguon');
    const donViSelect = document.getElementById('filterGvDonVi');
    const fmtSelect = document.getElementById('filterGvFormat');
    const nameSelect = document.getElementById('filterGvName');

    if (!progSelect || !donViSelect || !fmtSelect || !nameSelect) return;

    // Distinct lists
    const progMap = new Map();
    allGvItems.forEach(item => {
      const code = item.chuong_trinh || '';
      const full = item.ten_ct_full || code;
      if (code && !progMap.has(code)) progMap.set(code, full);
    });
    const sortedProgs = Array.from(progMap.entries()).sort((a, b) => a[0].localeCompare(b[0]));

    const donVis = [...new Set(allGvItems.map(c => c.don_vi).filter(Boolean))].sort((a, b) => a.localeCompare(b));
    const formats = [...new Set(allGvItems.map(c => c.hinh_thuc_hoc).filter(Boolean))].sort((a, b) => a.localeCompare(b));
    const lecturers = [...new Set(allGvItems.map(c => c.ten_gv).filter(Boolean))].sort((a, b) => a.localeCompare(b));

    progSelect.innerHTML = '<option value="">-- Tất cả Chương trình (' + sortedProgs.length + ') --</option>' +
      sortedProgs.map(([code, full]) => '<option value="' + code + '">' + code + ' - ' + (full.length > 45 ? full.slice(0, 42) + '...' : full) + '</option>').join('');

    donViSelect.innerHTML = '<option value="">-- Tất cả Đơn vị / Đối tác (' + donVis.length + ') --</option>' +
      donVis.map(d => '<option value="' + d + '">' + d + '</option>').join('');

    fmtSelect.innerHTML = '<option value="">-- Tất cả Hình thức (' + formats.length + ') --</option>' +
      formats.map(f => '<option value="' + f + '">' + f + '</option>').join('');

    nameSelect.innerHTML = '<option value="">-- Tất cả Giảng viên (' + lecturers.length + ') --</option>' +
      lecturers.map(g => '<option value="' + g + '">' + g + '</option>').join('');
  }

  function attachGvEventListeners() {
    // 1. Preset Buttons & Date Range Filter (unified End Date rule)
    const gvDateCfg = {
      stateObj: gvState,
      startInputId: 'gvStartDate',
      endInputId: 'gvEndDate',
      applyBtnId: 'btnApplyGvDate',
      clearBtnId: 'btnClearGvDate',
      pillSelector: '.gv-preset-btn',
      pillAttr: 'gvPreset',
      allIsYear: false,
      onApply: applyGvFilters
    };
    bindScreenDateRangeControls(gvDateCfg);

    // 2. Dropdown Filters
    const progSelect = document.getElementById('filterGvProgram');
    if (progSelect) {
      progSelect.addEventListener('change', (e) => {
        gvState.program = e.target.value;
        applyGvFilters();
      });
    }

    const nguonSelect = document.getElementById('filterGvNguon');
    if (nguonSelect) {
      nguonSelect.addEventListener('change', (e) => {
        gvState.nguon = e.target.value;
        applyGvFilters();
      });
    }

    const donViSelect = document.getElementById('filterGvDonVi');
    if (donViSelect) {
      donViSelect.addEventListener('change', (e) => {
        gvState.donVi = e.target.value;
        applyGvFilters();
      });
    }

    const fmtSelect = document.getElementById('filterGvFormat');
    if (fmtSelect) {
      fmtSelect.addEventListener('change', (e) => {
        gvState.format = e.target.value;
        applyGvFilters();
      });
    }

    const nameSelect = document.getElementById('filterGvName');
    if (nameSelect) {
      nameSelect.addEventListener('change', (e) => {
        gvState.lecturer = e.target.value;
        applyGvFilters();
      });
    }

    const ratingSelect = document.getElementById('filterGvRatingLevel');
    if (ratingSelect) {
      ratingSelect.addEventListener('change', (e) => {
        gvState.ratingLevel = e.target.value;
        applyGvFilters();
      });
    }

    // 3. Search Box with Debouncing
    const searchInput = document.getElementById('filterGvSearch');
    let searchDebounceTimer = null;
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        clearTimeout(searchDebounceTimer);
        searchDebounceTimer = setTimeout(() => {
          gvState.searchQuery = (e.target.value || '').trim();
          applyGvFilters();
        }, 250);
      });
    }

    // 4. Reset Button
    const btnReset = document.getElementById('btnResetGvFilter');
    if (btnReset) {
      btnReset.addEventListener('click', () => {
        Object.assign(gvState, {
          preset: 'all',
          startDate: '',
          endDate: '',
          program: '',
          nguon: '',
          donVi: '',
          format: '',
          lecturer: '',
          ratingLevel: '',
          searchQuery: ''
        });
        // Reset inputs
        syncScreenDateRangeUi(gvDateCfg);

        if (progSelect) progSelect.value = '';
        if (nguonSelect) nguonSelect.value = '';
        if (donViSelect) donViSelect.value = '';
        if (fmtSelect) fmtSelect.value = '';
        if (nameSelect) nameSelect.value = '';
        if (ratingSelect) ratingSelect.value = '';
        if (searchInput) searchInput.value = '';

        gvRankMetric = 'gpa';
        gvTopLimit = '15';
        if (selectGvTopLimit) selectGvTopLimit.value = '15';
        updateGvRankButtons();

        applyGvFilters();
        if (typeof showToast === 'function') {
          showToast('Đã đặt lại toàn bộ bộ lọc Đánh giá Giảng viên', 'info');
        }
      });
    }

    // 5. Comparison Chart Toggles & Slicers
    const btnToggleLecturer = document.getElementById('btnGvToggleLecturer');
    const btnToggleUnit = document.getElementById('btnGvToggleUnit');
    if (btnToggleLecturer && btnToggleUnit) {
      btnToggleLecturer.addEventListener('click', () => {
        gvCompareMode = 'lecturer';
        btnToggleLecturer.classList.add('active');
        btnToggleLecturer.style.background = 'var(--brand-primary)';
        btnToggleLecturer.style.color = 'white';
        btnToggleUnit.classList.remove('active');
        btnToggleUnit.style.background = 'transparent';
        btnToggleUnit.style.color = '#475569';
        renderGvComparisonChart();
      });

      btnToggleUnit.addEventListener('click', () => {
        gvCompareMode = 'unit';
        btnToggleUnit.classList.add('active');
        btnToggleUnit.style.background = 'var(--brand-primary)';
        btnToggleUnit.style.color = 'white';
        btnToggleLecturer.classList.remove('active');
        btnToggleLecturer.style.background = 'transparent';
        btnToggleLecturer.style.color = '#475569';
        renderGvComparisonChart();
      });
    }

    // Rank metric sub-slicers (Top GPA, Top Số lớp, Top Số tiết)
    const btnGvRankGpa = document.getElementById('btnGvRankGpa');
    const btnGvRankClasses = document.getElementById('btnGvRankClasses');
    const btnGvRankHours = document.getElementById('btnGvRankHours');
    const selectGvTopLimit = document.getElementById('selectGvTopLimit');

    function updateGvRankButtons() {
      const gpa = document.getElementById('btnGvRankGpa');
      const cls = document.getElementById('btnGvRankClasses');
      const hrs = document.getElementById('btnGvRankHours');
      if (!gpa || !cls || !hrs) return;

      [gpa, cls, hrs].forEach(b => {
        b.classList.remove('active');
        b.style.background = 'transparent';
        b.style.color = '#475569';
      });

      if (gvRankMetric === 'gpa') {
        gpa.classList.add('active');
        gpa.style.background = '#8C1D40';
        gpa.style.color = 'white';
      } else if (gvRankMetric === 'classes') {
        cls.classList.add('active');
        cls.style.background = '#0284C7';
        cls.style.color = 'white';
      } else if (gvRankMetric === 'hours') {
        hrs.classList.add('active');
        hrs.style.background = '#059669';
        hrs.style.color = 'white';
      }
    }

    if (btnGvRankGpa) {
      btnGvRankGpa.addEventListener('click', () => {
        gvRankMetric = 'gpa';
        updateGvRankButtons();
        renderGvComparisonChart();
      });
    }

    if (btnGvRankClasses) {
      btnGvRankClasses.addEventListener('click', () => {
        gvRankMetric = 'classes';
        updateGvRankButtons();
        renderGvComparisonChart();
      });
    }

    if (btnGvRankHours) {
      btnGvRankHours.addEventListener('click', () => {
        gvRankMetric = 'hours';
        updateGvRankButtons();
        renderGvComparisonChart();
      });
    }

    if (selectGvTopLimit) {
      selectGvTopLimit.addEventListener('change', (e) => {
        gvTopLimit = e.target.value;
        renderGvComparisonChart();
      });
    }

    // 6. Table Sorting
    document.querySelectorAll('#gvClassesTable th[data-gv-sort]').forEach(th => {
      th.addEventListener('click', () => {
        const col = th.dataset.gvSort;
        if (gvCurrentSort.column === col) {
          gvCurrentSort.dir = gvCurrentSort.dir === 'asc' ? 'desc' : 'asc';
        } else {
          gvCurrentSort.column = col;
          gvCurrentSort.dir = 'desc';
        }
        applyGvFilters();
      });
    });

    // 7. Export Buttons
    const btnExportCsv = document.getElementById('btnExportGvCsv');
    if (btnExportCsv) {
      btnExportCsv.addEventListener('click', exportGvToCsv);
    }

    const btnExportExcel = document.getElementById('btnExportGvExcel');
    if (btnExportExcel) {
      btnExportExcel.addEventListener('click', exportGvToExcel);
    }
  }

  function applyGvFilters() {
    let filtered = [...allGvItems];

    // 1. Unified Time / Date Range Filter (Ngày kết thúc lớp)
    filtered = filtered.filter(item => matchesItemTimeFilter(item, gvState, TODAY_STR));

    // 2. Program Filter
    if (gvState.program) {
      filtered = filtered.filter(item => item.chuong_trinh === gvState.program || item.ten_ct_full === gvState.program);
    }

    // 3. Nguồn GV Filter
    if (gvState.nguon) {
      filtered = filtered.filter(item => item.nguon_gv === gvState.nguon);
    }

    // 4. Đơn vị Filter
    if (gvState.donVi) {
      filtered = filtered.filter(item => item.don_vi === gvState.donVi);
    }

    // 5. Format Filter
    if (gvState.format) {
      filtered = filtered.filter(item => item.hinh_thuc_hoc === gvState.format);
    }

    // 6. Lecturer Filter
    if (gvState.lecturer) {
      filtered = filtered.filter(item => item.ten_gv === gvState.lecturer);
    }

    // 7. Rating Level Filter
    if (gvState.ratingLevel) {
      filtered = filtered.filter(item => {
        const score = item.diem_tb || 0;
        if (gvState.ratingLevel === 'excellent') return score >= 4.5;
        if (gvState.ratingLevel === 'good') return score >= 4.0 && score < 4.5;
        if (gvState.ratingLevel === 'fair') return score >= 3.0 && score < 4.0;
        if (gvState.ratingLevel === 'warning') return score < 3.0;
        return true;
      });
    }

    // 8. Search Query Filter
    if (gvState.searchQuery) {
      const q = gvState.searchQuery.toLowerCase();
      filtered = filtered.filter(item => {
        return (item.ten_gv && item.ten_gv.toLowerCase().includes(q)) ||
          (item.ma_lop && item.ma_lop.toLowerCase().includes(q)) ||
          (item.chuong_trinh && item.chuong_trinh.toLowerCase().includes(q)) ||
          (item.ten_ct_full && item.ten_ct_full.toLowerCase().includes(q)) ||
          (item.don_vi && item.don_vi.toLowerCase().includes(q)) ||
          (item.noi_dung_giang && item.noi_dung_giang.toLowerCase().includes(q)) ||
          (item.cbql && item.cbql.toLowerCase().includes(q));
      });
    }

    // 9. Sort
    const col = gvCurrentSort.column;
    const dir = gvCurrentSort.dir === 'asc' ? 1 : -1;
    filtered.sort((a, b) => {
      let valA = col === 'ngay_bd' ? (a.ngay_bd_iso || a.ngay_bd) : a[col];
      let valB = col === 'ngay_bd' ? (b.ngay_bd_iso || b.ngay_bd) : b[col];

      if (valA === undefined || valA === null) valA = '';
      if (valB === undefined || valB === null) valB = '';

      if (typeof valA === 'number' && typeof valB === 'number') {
        return (valA - valB) * dir;
      }
      return String(valA).localeCompare(String(valB), 'vi', { numeric: true }) * dir;
    });

    filteredGvItems = filtered;
    window.filteredGvItems = filteredGvItems;

    // Update UI components
    updateGvKPIs();
    renderGvCharts();
    renderGvTable();
    updateGvSortHeaders();
  }

  function updateGvSortHeaders() {
    document.querySelectorAll('#gvClassesTable th[data-gv-sort]').forEach(th => {
      const col = th.dataset.gvSort;
      const icon = th.querySelector('i');
      if (!icon) return;
      if (gvCurrentSort.column === col) {
        th.style.color = 'var(--brand-primary)';
        icon.className = gvCurrentSort.dir === 'asc' ? 'fa-solid fa-sort-up' : 'fa-solid fa-sort-down';
      } else {
        th.style.color = '';
        icon.className = 'fa-solid fa-sort';
      }
    });
  }

  function updateGvKPIs() {
    const totalLecturersElem = document.getElementById('kpiGvTotalLecturers');
    const totalClassesElem = document.getElementById('kpiGvTotalClasses');
    const totalVotesElem = document.getElementById('kpiGvTotalVotes');
    const avgScoreElem = document.getElementById('kpiGvAvgScore');
    const badgeElem = document.getElementById('kpiGvScoreRatingBadge');
    const posRateElem = document.getElementById('kpiGvPosRate');
    const crit1Elem = document.getElementById('kpiGvCrit1Score');
    const crit2Elem = document.getElementById('kpiGvCrit2Score');
    const crit3Elem = document.getElementById('kpiGvCrit3Score');

    if (!totalLecturersElem) return;

    if (filteredGvItems.length === 0) {
      totalLecturersElem.textContent = '0';
      totalClassesElem.textContent = '0';
      totalVotesElem.textContent = '0';
      avgScoreElem.textContent = '0.00';
      if (badgeElem) {
        badgeElem.textContent = 'Chưa có dữ liệu';
        badgeElem.style.color = 'var(--text-muted)';
      }
      posRateElem.textContent = '0.0';
      crit1Elem.textContent = '0.00';
      crit2Elem.textContent = '0.00';
      crit3Elem.textContent = '0.00';
      ['kpiGvLecturersSpark', 'kpiGvClassSpark', 'kpiGvVotesSpark'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.innerHTML = '';
      });
      ['kpiGvScoreBar', 'kpiGvCrit1Bar', 'kpiGvCrit2Bar', 'kpiGvCrit3Bar'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.width = '0%';
      });
      const donutEl = document.getElementById('kpiGvPosDonut');
      if (donutEl) donutEl.innerHTML = renderBentoDonutRingHtml(0, '#94A3B8', '#E2E8F0', '0%');
      return;
    }

    // 1. Distinct Lecturers & Classes (using unified canonical keys)
    const distinctLecturers = new Set(filteredGvItems.map(x => normalizeLecturerKey(x.ten_gv)).filter(Boolean)).size;
    const distinctClasses = new Set(filteredGvItems.map(x => normalizeReportClassKey(x.ma_lop)).filter(Boolean)).size;

    // 2. Votes aggregation
    let totKTCM = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    let totKNSP = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    let totTDTP = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    let totalVotes = 0;

    filteredGvItems.forEach(item => {
      totKTCM[5] += item.c5_ktcm || 0;
      totKTCM[4] += item.c4_ktcm || 0;
      totKTCM[3] += item.c3_ktcm || 0;
      totKTCM[2] += item.c2_ktcm || 0;
      totKTCM[1] += item.c1_ktcm || 0;

      totKNSP[5] += item.c5_knsp || 0;
      totKNSP[4] += item.c4_knsp || 0;
      totKNSP[3] += item.c3_knsp || 0;
      totKNSP[2] += item.c2_knsp || 0;
      totKNSP[1] += item.c1_knsp || 0;

      totTDTP[5] += item.c5_tdtp || 0;
      totTDTP[4] += item.c4_tdtp || 0;
      totTDTP[3] += item.c3_tdtp || 0;
      totTDTP[2] += item.c2_tdtp || 0;
      totTDTP[1] += item.c1_tdtp || 0;

      totalVotes += item.tong_phieu || 0;
    });

    const sumVotes1 = totKTCM[5] + totKTCM[4] + totKTCM[3] + totKTCM[2] + totKTCM[1];
    const score1 = sumVotes1 > 0 ? (5 * totKTCM[5] + 4 * totKTCM[4] + 3 * totKTCM[3] + 2 * totKTCM[2] + 1 * totKTCM[1]) / sumVotes1 : 0;

    const sumVotes2 = totKNSP[5] + totKNSP[4] + totKNSP[3] + totKNSP[2] + totKNSP[1];
    const score2 = sumVotes2 > 0 ? (5 * totKNSP[5] + 4 * totKNSP[4] + 3 * totKNSP[3] + 2 * totKNSP[2] + 1 * totKNSP[1]) / sumVotes2 : 0;

    const sumVotes3 = totTDTP[5] + totTDTP[4] + totTDTP[3] + totTDTP[2] + totTDTP[1];
    const score3 = sumVotes3 > 0 ? (5 * totTDTP[5] + 4 * totTDTP[4] + 3 * totTDTP[3] + 2 * totTDTP[2] + 1 * totTDTP[1]) / sumVotes3 : 0;

    let validCritCount = 0;
    let sumScores = 0;
    if (sumVotes1 > 0) { sumScores += score1; validCritCount++; }
    if (sumVotes2 > 0) { sumScores += score2; validCritCount++; }
    if (sumVotes3 > 0) { sumScores += score3; validCritCount++; }
    const overallScore = validCritCount > 0 ? (sumScores / validCritCount) : 0;

    const totalAllVotes = sumVotes1 + sumVotes2 + sumVotes3;
    const positiveVotes = (totKTCM[5] + totKTCM[4]) + (totKNSP[5] + totKNSP[4]) + (totTDTP[5] + totTDTP[4]);
    const overallPosRate = totalAllVotes > 0 ? (positiveVotes / totalAllVotes) * 100 : 0;

    // Display formatted
    totalLecturersElem.textContent = distinctLecturers.toLocaleString('vi-VN');
    totalClassesElem.textContent = distinctClasses.toLocaleString('vi-VN');
    totalVotesElem.textContent = totalVotes.toLocaleString('vi-VN');
    avgScoreElem.textContent = overallScore.toFixed(2);
    posRateElem.textContent = overallPosRate.toFixed(1);

    crit1Elem.textContent = score1.toFixed(2);
    crit2Elem.textContent = score2.toFixed(2);
    crit3Elem.textContent = score3.toFixed(2);

    if (badgeElem) {
      if (overallScore >= 4.5) {
        badgeElem.textContent = 'Đánh giá chung: Xuất sắc';
        badgeElem.style.color = '#0F5132';
      } else if (overallScore >= 4.0) {
        badgeElem.textContent = 'Đánh giá chung: Tốt';
        badgeElem.style.color = '#22C55E';
      } else if (overallScore >= 3.0) {
        badgeElem.textContent = 'Đánh giá chung: Khá';
        badgeElem.style.color = '#D97706';
      } else {
        badgeElem.textContent = 'Đánh giá chung: Cần cải thiện';
        badgeElem.style.color = '#DC2626';
      }
    }

    // Option 1 Bento mini-visuals (real data from filteredGvItems)
    const lecSeries = buildBentoMonthlySeries(filteredGvItems, arr => new Set(arr.map(x => normalizeLecturerKey(x.ten_gv)).filter(Boolean)).size);
    const clsSeries = buildBentoMonthlySeries(filteredGvItems, arr => new Set(arr.map(x => normalizeReportClassKey(x.ma_lop)).filter(Boolean)).size);
    const voteSeries = buildBentoMonthlySeries(filteredGvItems, arr => arr.reduce((sum, item) => sum + (item.tong_phieu || 0), 0));

    const lecSparkEl = document.getElementById('kpiGvLecturersSpark');
    if (lecSparkEl) lecSparkEl.innerHTML = renderBentoBarSparklineSvg(lecSeries, '#BE185D', ['#FBCFE8', '#F472B6', '#EC4899'], 62, 28);
    const clsSparkEl = document.getElementById('kpiGvClassSpark');
    if (clsSparkEl) clsSparkEl.innerHTML = renderBentoAreaSparklineSvg(clsSeries, '#AE1C3F', 's5ClassGrad', 68, 28);
    const votesSparkEl = document.getElementById('kpiGvVotesSpark');
    if (votesSparkEl) votesSparkEl.innerHTML = renderBentoAreaSparklineSvg(voteSeries, '#0284C7', 's5VoteGrad', 68, 28);

    const scoreBarEl = document.getElementById('kpiGvScoreBar');
    if (scoreBarEl) scoreBarEl.style.width = overallScore > 0 ? Math.min(100, (overallScore / 5) * 100).toFixed(1) + '%' : '0%';
    const posDonutEl = document.getElementById('kpiGvPosDonut');
    if (posDonutEl) {
      const ringClr = overallPosRate >= 80 ? '#059669' : (overallPosRate >= 50 ? '#D97706' : '#EF4444');
      posDonutEl.innerHTML = renderBentoDonutRingHtml(overallPosRate, ringClr, '#D1FAE5', Math.round(overallPosRate) + '%');
    }
    const c1Bar = document.getElementById('kpiGvCrit1Bar');
    if (c1Bar) c1Bar.style.width = score1 > 0 ? Math.min(100, (score1 / 5) * 100).toFixed(1) + '%' : '0%';
    const c2Bar = document.getElementById('kpiGvCrit2Bar');
    if (c2Bar) c2Bar.style.width = score2 > 0 ? Math.min(100, (score2 / 5) * 100).toFixed(1) + '%' : '0%';
    const c3Bar = document.getElementById('kpiGvCrit3Bar');
    if (c3Bar) c3Bar.style.width = score3 > 0 ? Math.min(100, (score3 / 5) * 100).toFixed(1) + '%' : '0%';
  }

  function renderGvCharts() {
    renderGvStackedBarChart();
    renderGvComparisonChart();
  }

  function renderGvStackedBarChart() {
    const canvas = document.getElementById('gvStackedBarChart');
    if (!canvas) return;

    if (gvCharts.stackedBar) {
      gvCharts.stackedBar.destroy();
      gvCharts.stackedBar = null;
    }

    if (filteredGvItems.length === 0) return;

    // Aggregate counts for the 3 criteria
    let c1 = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    let c2 = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    let c3 = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };

    filteredGvItems.forEach(item => {
      c1[5] += item.c5_ktcm || 0; c1[4] += item.c4_ktcm || 0; c1[3] += item.c3_ktcm || 0; c1[2] += item.c2_ktcm || 0; c1[1] += item.c1_ktcm || 0;
      c2[5] += item.c5_knsp || 0; c2[4] += item.c4_knsp || 0; c2[3] += item.c3_knsp || 0; c2[2] += item.c2_knsp || 0; c2[1] += item.c1_knsp || 0;
      c3[5] += item.c5_tdtp || 0; c3[4] += item.c4_tdtp || 0; c3[3] += item.c3_tdtp || 0; c3[2] += item.c2_tdtp || 0; c3[1] += item.c1_tdtp || 0;
    });

    const tot1 = c1[5] + c1[4] + c1[3] + c1[2] + c1[1];
    const tot2 = c2[5] + c2[4] + c2[3] + c2[2] + c2[1];
    const tot3 = c3[5] + c3[4] + c3[3] + c3[2] + c3[1];

    const p5 = [
      tot1 ? (c1[5] / tot1) * 100 : 0,
      tot2 ? (c2[5] / tot2) * 100 : 0,
      tot3 ? (c3[5] / tot3) * 100 : 0
    ];
    const p4 = [
      tot1 ? (c1[4] / tot1) * 100 : 0,
      tot2 ? (c2[4] / tot2) * 100 : 0,
      tot3 ? (c3[4] / tot3) * 100 : 0
    ];
    const p3 = [
      tot1 ? (c1[3] / tot1) * 100 : 0,
      tot2 ? (c2[3] / tot2) * 100 : 0,
      tot3 ? (c3[3] / tot3) * 100 : 0
    ];
    const p2 = [
      tot1 ? (c1[2] / tot1) * 100 : 0,
      tot2 ? (c2[2] / tot2) * 100 : 0,
      tot3 ? (c3[2] / tot3) * 100 : 0
    ];
    const p1 = [
      tot1 ? (c1[1] / tot1) * 100 : 0,
      tot2 ? (c2[1] / tot2) * 100 : 0,
      tot3 ? (c3[1] / tot3) * 100 : 0
    ];

    const ctx = canvas.getContext('2d');
    gvCharts.stackedBar = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: [
          '1. Chuyên môn (KTCM)',
          '2. Sư phạm (KNSP)',
          '3. Tác phong (TDTP)'
        ],
        datasets: [
          {
            label: 'Mức 5: Xuất sắc',
            data: p5.map(v => Number(v.toFixed(1))),
            backgroundColor: '#0F5132', // ESG Green
            rawVotes: [c1[5], c2[5], c3[5]],
            barThickness: 32
          },
          {
            label: 'Mức 4: Tốt',
            data: p4.map(v => Number(v.toFixed(1))),
            backgroundColor: '#22C55E', // Green
            rawVotes: [c1[4], c2[4], c3[4]],
            barThickness: 32
          },
          {
            label: 'Mức 3: Khá',
            data: p3.map(v => Number(v.toFixed(1))),
            backgroundColor: '#EAB308', // Amber
            rawVotes: [c1[3], c2[3], c3[3]],
            barThickness: 32
          },
          {
            label: 'Mức 2: Bình thường',
            data: p2.map(v => Number(v.toFixed(1))),
            backgroundColor: '#F97316', // Orange
            rawVotes: [c1[2], c2[2], c3[2]],
            barThickness: 32
          },
          {
            label: 'Mức 1: Hạn chế',
            data: p1.map(v => Number(v.toFixed(1))),
            backgroundColor: '#EF4444', // Red
            rawVotes: [c1[1], c2[1], c3[1]],
            barThickness: 32
          }
        ]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: {
              boxWidth: 12,
              padding: 10,
              font: { size: 10.5, weight: '700' }
            }
          },
          tooltip: {
            callbacks: {
              label: function (context) {
                const ds = context.dataset;
                const vote = ds.rawVotes ? ds.rawVotes[context.dataIndex] : 0;
                return ds.label + ': ' + context.parsed.x + '% (' + vote.toLocaleString('vi-VN') + ' phiếu)';
              }
            }
          }
        },
        scales: {
          x: {
            stacked: true,
            max: 100,
            ticks: {
              callback: function (v) { return v + '%'; },
              font: { size: 10 }
            },
            grid: { color: '#F1F5F9' }
          },
          y: {
            stacked: true,
            ticks: {
              font: { size: 11, weight: '700' },
              color: '#334155'
            },
            grid: { display: false }
          }
        }
      }
    });
  }

  function renderGvComparisonChart() {
    const canvas = document.getElementById('gvComparisonChart');
    const scrollInner = document.getElementById('gvComparisonScrollInner');
    const scrollOuter = document.getElementById('gvComparisonScrollOuter');
    const hintElem = document.getElementById('gvScrollCountHint');
    const hintTextElem = document.getElementById('gvScrollHintText');
    if (!canvas || !scrollInner) return;

    if (gvCharts.comparison) {
      gvCharts.comparison.destroy();
      gvCharts.comparison = null;
    }

    if (filteredGvItems.length === 0) {
      if (hintElem) hintElem.textContent = '0';
      if (hintTextElem) hintTextElem.innerHTML = 'Không có dữ liệu';
      return;
    }

    let fullList = [];

    if (gvCompareMode === 'lecturer') {
      const agg = aggregateLecturerList(filteredGvItems, true);
      fullList = agg.lecturers.map(g => ({
        key: g.name,
        displayName: g.name,
        unit: g.don_vi || '',
        sc1: g.diem_ktcm,
        sc2: g.diem_knsp,
        sc3: g.diem_tdtp,
        scAll: g.diem_tb,
        classCount: g.classesCount,
        hours: g.totalHours
      }));

      // Sort by gvRankMetric
      if (gvRankMetric === 'classes') {
        fullList.sort((a, b) => b.classCount - a.classCount || b.hours - a.hours || b.scAll - a.scAll);
      } else if (gvRankMetric === 'hours') {
        fullList.sort((a, b) => b.hours - a.hours || b.classCount - a.classCount || b.scAll - a.scAll);
      } else {
        fullList.sort((a, b) => b.scAll - a.scAll || b.classCount - a.classCount || b.hours - a.hours);
      }
    } else {
      const unitList = aggregateGvUnitList(filteredGvItems);
      fullList = unitList.map(u => ({
        key: u.unit || u.name,
        displayName: u.name,
        unit: u.unit || u.name,
        sc1: u.diem_ktcm,
        sc2: u.diem_knsp,
        sc3: u.diem_tdtp,
        scAll: u.diem_tb,
        gvCount: u.gvCount,
        classCount: u.classesCount,
        hours: u.totalHours
      }));

      // Sort by gvRankMetric
      if (gvRankMetric === 'classes') {
        fullList.sort((a, b) => b.classCount - a.classCount || b.hours - a.hours || b.scAll - a.scAll);
      } else if (gvRankMetric === 'hours') {
        fullList.sort((a, b) => b.hours - a.hours || b.classCount - a.classCount || b.scAll - a.scAll);
      } else {
        fullList.sort((a, b) => b.scAll - a.scAll || b.classCount - a.classCount || b.hours - a.hours);
      }
    }

    // Apply Top Limit
    const totalCount = fullList.length;
    let displayList = fullList;
    let isLimited = false;
    if (gvTopLimit && gvTopLimit !== 'all') {
      const limit = parseInt(gvTopLimit, 10);
      if (!isNaN(limit) && limit > 0 && limit < totalCount) {
        displayList = fullList.slice(0, limit);
        isLimited = true;
      }
    }

    // Update hints
    if (hintElem) {
      hintElem.textContent = isLimited ? `${displayList.length} / ${totalCount}` : `${totalCount}`;
    }
    if (hintTextElem) {
      if (isLimited) {
        hintTextElem.innerHTML = `Top <strong>${displayList.length}</strong> / ${totalCount} mục`;
      } else {
        hintTextElem.innerHTML = `Xem tất cả <strong>${totalCount}</strong> mục`;
      }
    }

    // Dynamic width sizing:
    // If <= 15 items, 100% width fits cleanly in 8-column container
    // If > 15 items, horizontal scroll with 75px per item
    if (displayList.length <= 15) {
      scrollInner.style.width = '100%';
    } else {
      const containerWidth = scrollOuter ? scrollOuter.clientWidth : 850;
      const dynWidth = Math.max(containerWidth, displayList.length * 75);
      scrollInner.style.width = dynWidth + 'px';
    }

    // Only display full name (hide class count and hour text from axis)
    const labels = displayList.map(item => item.displayName);

    const keys = displayList.map(x => x.key);
    const ktcmData = displayList.map(x => x.sc1);
    const knspData = displayList.map(x => x.sc2);
    const tdtpData = displayList.map(x => x.sc3);
    const overallData = displayList.map(x => x.scAll);
    const hoursData = displayList.map(x => x.hours);
    const classCountData = displayList.map(x => x.classCount);

    const maxHours = Math.max(...hoursData, 10);
    const suggestedMaxHours = Math.max(Math.ceil(maxHours * 1.25), 20);

    const ctx = canvas.getContext('2d');
    gvCharts.comparison = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [
          {
            type: 'line',
            label: '1. Chuyên môn (KTCM)',
            data: ktcmData,
            borderColor: '#8C1D40',
            backgroundColor: '#8C1D40',
            borderWidth: 2.8,
            pointRadius: 5,
            pointHoverRadius: 7.5,
            pointStyle: 'circle',
            pointBackgroundColor: '#FFFFFF',
            pointBorderColor: '#8C1D40',
            pointBorderWidth: 2.4,
            tension: 0.26,
            yAxisID: 'yScores',
            order: 1,
            clip: false
          },
          {
            type: 'line',
            label: '2. Sư phạm (KNSP)',
            data: knspData,
            borderColor: '#0284C7',
            backgroundColor: '#0284C7',
            borderWidth: 2.8,
            pointRadius: 5,
            pointHoverRadius: 7.5,
            pointStyle: 'rectRot',
            pointBackgroundColor: '#FFFFFF',
            pointBorderColor: '#0284C7',
            pointBorderWidth: 2.4,
            tension: 0.26,
            yAxisID: 'yScores',
            order: 1,
            clip: false
          },
          {
            type: 'line',
            label: '3. Tác phong (TDTP)',
            data: tdtpData,
            borderColor: '#059669',
            backgroundColor: '#059669',
            borderWidth: 2.8,
            pointRadius: 5,
            pointHoverRadius: 7.5,
            pointStyle: 'triangle',
            pointBackgroundColor: '#FFFFFF',
            pointBorderColor: '#059669',
            pointBorderWidth: 2.4,
            tension: 0.26,
            yAxisID: 'yScores',
            order: 1,
            clip: false
          },
          {
            type: 'bar',
            label: 'Tổng số tiết',
            data: hoursData,
            backgroundColor: makeAgChartGradient('rgba(100, 116, 139, 0.34)', 'rgba(148, 163, 184, 0.08)'),
            borderColor: 'rgba(100, 116, 139, 0.45)',
            borderWidth: 1,
            borderRadius: { topLeft: 6, topRight: 6 },
            barPercentage: 0.58,
            categoryPercentage: 0.7,
            yAxisID: 'yVolume',
            order: 10
          },
          {
            type: 'bar',
            label: 'Tổng số lớp',
            data: classCountData,
            backgroundColor: makeAgChartGradient('rgba(217, 119, 6, 0.32)', 'rgba(251, 191, 36, 0.08)'),
            borderColor: 'rgba(217, 119, 6, 0.45)',
            borderWidth: 1,
            borderRadius: { topLeft: 6, topRight: 6 },
            barPercentage: 0.58,
            categoryPercentage: 0.7,
            yAxisID: 'yVolume',
            order: 10
          }
        ]
      },
      options: {
        devicePixelRatio: getAgChartDpr(),
        responsive: true,
        maintainAspectRatio: false,
        layout: { padding: { top: 14, right: 10, left: 4 } },
        interaction: { mode: 'index', intersect: false },
        onClick: (evt, elements) => {
          if (!elements || elements.length === 0) return;
          const idx = elements[0].index;
          const clickedKey = keys[idx];
          if (!clickedKey) return;

          if (gvCompareMode === 'lecturer') {
            const nameSelect = document.getElementById('filterGvName');
            if (nameSelect) {
              nameSelect.value = clickedKey;
              gvState.lecturer = clickedKey;
              applyGvFilters();
              if (typeof showToast === 'function') {
                showToast('Đang lọc kết quả cho Giảng viên: ' + clickedKey, 'info');
              }
            }
          } else {
            const donViSelect = document.getElementById('filterGvDonVi');
            if (donViSelect) {
              donViSelect.value = clickedKey;
              gvState.donVi = clickedKey;
              applyGvFilters();
              if (typeof showToast === 'function') {
                showToast('Đang lọc kết quả cho Đơn vị: ' + clickedKey, 'info');
              }
            }
          }
        },
        plugins: {
          legend: {
            position: 'top',
            labels: {
              boxWidth: 12,
              padding: 10,
              font: { family: 'Plus Jakarta Sans', size: 10.5, weight: '700' },
              usePointStyle: true
            }
          },
          agBenchmark: {
            value: 4.5,
            label: 'Ngưỡng Xuất sắc (4.50)',
            color: 'rgba(140, 29, 64, 0.55)',
            pillBg: 'rgba(255, 241, 242, 0.94)',
            textColor: '#8C1D40',
            scaleId: 'yScores'
          },
          tooltip: getAgExecutiveTooltipBase({
            mode: 'index',
            intersect: false,
            callbacks: {
              title: function (items) {
                if (!items || items.length === 0) return '';
                const idx = items[0].dataIndex;
                const it = displayList[idx];
                if (!it) return '';
                if (gvCompareMode === 'lecturer') {
                  return it.key + (it.unit ? ' (' + it.unit + ')' : '');
                } else {
                  return it.key + ' (' + it.gvCount + ' GV)';
                }
              },
              beforeBody: function (items) {
                if (!items || items.length === 0) return [];
                const idx = items[0].dataIndex;
                const it = displayList[idx];
                if (!it) return [];
                return [
                  '📚 Số lớp giảng dạy: ' + it.classCount + ' lớp',
                  '⏱️ Số tiết giảng dạy: ' + it.hours + ' tiết',
                  '⭐ Điểm TB chung: ' + it.scAll.toFixed(2) + ' / 5.0',
                  '--------------------------------'
                ];
              },
              label: function (context) {
                const ds = context.dataset;
                const val = context.parsed.y;
                if (val === null || val === undefined) return '';
                if (ds.yAxisID === 'yVolume') {
                  if (ds.label.includes('lớp')) {
                    return ds.label + ': ' + val + ' lớp';
                  }
                  return ds.label + ': ' + val + ' tiết';
                }
                return ds.label + ': ' + Number(val).toFixed(2) + ' / 5.0';
              }
            }
          })
        },
        scales: {
          yScores: {
            type: 'linear',
            position: 'left',
            min: 3.5,
            max: 5.05,
            border: { display: false, dash: [4, 4] },
            ticks: {
              stepSize: 0.25,
              callback: function (v) { return v > 5.01 ? '' : Number(v).toFixed(2); },
              font: { family: 'Plus Jakarta Sans', size: 10.5, weight: '700' },
              color: '#8C1D40'
            },
            title: {
              display: true,
              text: 'Điểm đánh giá (1.0 - 5.0)',
              font: { family: 'Plus Jakarta Sans', size: 10.5, weight: '700' },
              color: '#8C1D40'
            },
            grid: { color: 'rgba(203, 213, 225, 0.55)' }
          },
          yVolume: {
            type: 'linear',
            position: 'right',
            beginAtZero: true,
            suggestedMax: suggestedMaxHours,
            border: { display: false },
            ticks: {
              font: { family: 'Plus Jakarta Sans', size: 10, weight: '600' },
              color: '#475569',
              callback: function (v) { return Number.isInteger(v) ? v : ''; }
            },
            title: {
              display: true,
              text: 'Số tiết / Số lớp',
              font: { family: 'Plus Jakarta Sans', size: 10.5, weight: '700' },
              color: '#475569'
            },
            grid: { display: false }
          },
          x: {
            border: { display: false },
            ticks: {
              font: { family: 'Plus Jakarta Sans', size: 10.5, weight: '600' },
              color: '#1E293B',
              maxRotation: 45,
              minRotation: 30,
              autoSkip: false
            },
            grid: { display: false }
          }
        }
      },
      plugins: [agChartCrosshairPlugin, agChartBenchmarkPlugin]
    });

    // Enable drag-to-scroll on horizontal container
    if (scrollOuter && !scrollOuter._hasDragScroll) {
      scrollOuter._hasDragScroll = true;
      let isDown = false;
      let startX = 0;
      let scrollLeft = 0;

      scrollOuter.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - scrollOuter.offsetLeft;
        scrollLeft = scrollOuter.scrollLeft;
      });
      scrollOuter.addEventListener('mouseleave', () => { isDown = false; });
      scrollOuter.addEventListener('mouseup', () => { isDown = false; });
      scrollOuter.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - scrollOuter.offsetLeft;
        const walk = (x - startX) * 1.5;
        scrollOuter.scrollLeft = scrollLeft - walk;
      });
    }
  }

  function renderGvTable() {
    const tbody = document.getElementById('gvClassesTableBody');
    const filteredCountElem = document.getElementById('gvTableFilteredCount');
    const totalCountElem = document.getElementById('gvTableTotalCount');

    if (totalCountElem) totalCountElem.textContent = allGvItems.length.toLocaleString('vi-VN');
    if (filteredCountElem) filteredCountElem.textContent = filteredGvItems.length.toLocaleString('vi-VN');

    if (!tbody) return;

    if (filteredGvItems.length === 0) {
      tbody.innerHTML = '<tr><td colspan="13" style="text-align: center; padding: 2.5rem; color: var(--text-muted); font-style: italic;">Không tìm thấy bản ghi giảng viên nào phù hợp với điều kiện lọc hiện tại.</td></tr>';
      return;
    }

    const html = filteredGvItems.map((item, idx) => {
      // Format Badge
      let fmtBadgeClass = 'badge-format-direct';
      if (item.hinh_thuc_hoc === 'Trực tuyến') fmtBadgeClass = 'badge-format-online';
      else if (item.hinh_thuc_hoc === 'Trực tiếp kết hợp Trực tuyến') fmtBadgeClass = 'badge-format-hybrid';

      // Score Badges
      const scoreBadge = (score) => {
        if (!score && score !== 0) return '<span style="color: #94A3B8;">—</span>';
        let color = '#0F5132';
        let bg = '#ECFDF5';
        if (score >= 4.5) { color = '#0F5132'; bg = '#ECFDF5'; }
        else if (score >= 4.0) { color = '#0284C7'; bg = '#E0F2FE'; }
        else if (score >= 3.0) { color = '#D97706'; bg = '#FEF3C7'; }
        else { color = '#DC2626'; bg = '#FEE2E2'; }
        return '<span class="score-badge" style="background: ' + bg + '; color: ' + color + '; font-weight: 800; padding: 0.15rem 0.45rem; border-radius: 4px; font-size: 0.8rem;">' + score.toFixed(2) + '</span>';
      };

      const titleDegree = item.hoc_ham_hoc_vi ? '<span style="font-size: 0.72rem; color: #64748B; font-weight: 600; margin-right: 0.25rem;">(' + item.hoc_ham_hoc_vi + ')</span>' : '';
      const nguonTag = item.nguon_gv === 'Agribank' ?
        '<span style="background: #FEE2E2; color: var(--brand-crimson); font-size: 0.68rem; font-weight: 700; padding: 1px 5px; border-radius: 3px;">Agribank</span>' :
        '<span style="background: #E0F2FE; color: #0369A1; font-size: 0.68rem; font-weight: 700; padding: 1px 5px; border-radius: 3px;">Mời ngoài</span>';

      const fullProg = String(item.ten_ct_full || item.chuong_trinh || '');
      const fmtBadge = getFormatBadge(item);

      return '<tr onclick="window.openGvModalById(' + item.id + ')" style="cursor: pointer;">' +
        '<td style="text-align: center; color: var(--text-muted); font-weight: 600;">' + (idx + 1) + '</td>' +
        '<td>' +
        '<div style="font-weight: 800; color: #1E293B;">' + titleDegree + (item.ten_gv || '') + '</div>' +
        (item.chuc_danh ? '<div style="font-size: 0.72rem; color: #64748B;">' + item.chuc_danh + '</div>' : '') +
        '</td>' +
        '<td>' +
        '<div style="display: flex; align-items: center; gap: 0.35rem; margin-bottom: 0.15rem;">' + nguonTag + '</div>' +
        '<div style="font-size: 0.75rem; color: #334155; font-weight: 600;">' + (item.don_vi || 'Chưa cập nhật') + '</div>' +
        '</td>' +
        '<td>' +
        '<div style="font-weight: 800; color: var(--brand-primary);">' + (item.ma_lop || '') + '</div>' +
        '<div style="font-size: 0.73rem; color: #64748B; line-height: 1.25;" title="' + fullProg + '">' +
        (fullProg.length > 55 ? fullProg.slice(0, 52) + '...' : fullProg) +
        '</div>' +
        '</td>' +
        '<td style="text-align: center;">' +
        fmtBadge +
        '</td>' +
        '<td style="text-align: center; font-size: 0.74rem;">' +
        '<div>' + (item.ngay_bd || '—') + '</div>' +
        (item.cbql ? '<div style="font-size: 0.7rem; color: #64748B;">QL: ' + item.cbql + '</div>' : '') +
        '</td>' +
        '<td style="text-align: center; font-weight: 700;">' + (item.so_tiet || '—') + '</td>' +
        '<td style="text-align: center; font-weight: 700; color: #475569;">' + (item.tong_phieu || 0) + '</td>' +
        '<td style="text-align: center;">' + scoreBadge(item.diem_ktcm) + '</td>' +
        '<td style="text-align: center;">' + scoreBadge(item.diem_knsp) + '</td>' +
        '<td style="text-align: center;">' + scoreBadge(item.diem_tdtp) + '</td>' +
        '<td style="text-align: center;">' + scoreBadge(item.diem_tb) + '</td>' +
        '<td style="text-align: center;" onclick="event.stopPropagation(); window.openGvModalById(' + item.id + ');">' +
        '<button type="button" class="btn btn-sm btn-outline-primary" style="padding: 0.2rem 0.55rem; font-size: 0.75rem; font-weight: 700; border-radius: 4px; cursor: pointer;">' +
        '<i class="fa-solid fa-eye"></i> Xem' +
        '</button>' +
        '</td>' +
        '</tr>';
    }).join('');

    tbody.innerHTML = html;
  }

  // Detail Modal Handlers
  window.openGvModalById = function (id) {
    if (!id) return;
    const item = allGvItems.find(x => x.id === Number(id));
    if (!item) return;

    const modal = document.getElementById('gvDetailModal');
    if (!modal) return;

    // Set Header
    const elemCode = document.getElementById('modalGvClassCode');
    const elemName = document.getElementById('modalGvLecturerName');
    if (elemCode) elemCode.textContent = item.ma_lop;
    if (elemName) {
      const degree = item.hoc_ham_hoc_vi ? '(' + item.hoc_ham_hoc_vi + ') ' : '';
      elemName.textContent = degree + item.ten_gv;
    }

    // Set Info Grid
    const infoGrid = document.getElementById('modalGvInfoGrid');
    if (infoGrid) {
      infoGrid.innerHTML =
        '<div class="modal-item">' +
        '<label><i class="fa-solid fa-user-tie"></i> Giảng viên</label>' +
        '<span style="font-weight: 800; color: #1E293B;">' + item.ten_gv + '</span>' +
        '</div>' +
        '<div class="modal-item">' +
        '<label><i class="fa-solid fa-building-columns"></i> Đơn vị công tác / Đối tác</label>' +
        '<span>' + (item.don_vi || 'Chưa cập nhật') + ' (' + item.nguon_gv + ')</span>' +
        '</div>' +
        '<div class="modal-item full-width">' +
        '<label><i class="fa-solid fa-book-open"></i> Chương trình đào tạo</label>' +
        '<span style="font-weight: 700; color: var(--brand-primary);">' + item.ten_ct_full + '</span>' +
        '</div>' +
        '<div class="modal-item">' +
        '<label><i class="fa-solid fa-shapes"></i> Hình thức đào tạo</label>' +
        '<span>' + item.hinh_thuc_hoc + '</span>' +
        '</div>' +
        '<div class="modal-item">' +
        '<label><i class="fa-regular fa-calendar-days"></i> Thời gian tổ chức</label>' +
        '<span>' + item.ngay_bd + (item.ngay_kt ? ' — ' + item.ngay_kt : '') + '</span>' +
        '</div>' +
        '<div class="modal-item">' +
        '<label><i class="fa-solid fa-clock"></i> Số tiết giảng dạy</label>' +
        '<span style="font-weight: 800; color: #0284C7;">' + (item.so_tiet || 0) + ' tiết</span>' +
        '</div>' +
        '<div class="modal-item">' +
        '<label><i class="fa-solid fa-square-poll-vertical"></i> Tổng phiếu khảo sát</label>' +
        '<span style="font-weight: 800; color: #0F5132;">' + (item.tong_phieu || 0) + ' phiếu hợp lệ</span>' +
        '</div>' +
        (item.cbql ?
          '<div class="modal-item">' +
          '<label><i class="fa-solid fa-user-shield"></i> Cán bộ quản lý</label>' +
          '<span>' + item.cbql + '</span>' +
          '</div>' : '') +
        (item.noi_dung_giang ?
          '<div class="modal-item full-width">' +
          '<label><i class="fa-solid fa-graduation-cap"></i> Nội dung / Chuyên đề giảng dạy</label>' +
          '<span style="white-space: pre-line; font-size: 0.82rem; line-height: 1.5; color: #334155;">' + item.noi_dung_giang + '</span>' +
          '</div>' : '');
    }

    // Set Criteria Breakdown
    const critContent = document.getElementById('modalGvCriteriaContent');
    if (critContent) {
      const renderCritBox = (title, icon, color, c5, c4, c3, c2, c1, score, posRate, totVotes) => {
        const p5 = totVotes ? ((c5 / totVotes) * 100).toFixed(1) : '0.0';
        const p4 = totVotes ? ((c4 / totVotes) * 100).toFixed(1) : '0.0';
        const p3 = totVotes ? ((c3 / totVotes) * 100).toFixed(1) : '0.0';
        const p2 = totVotes ? ((c2 / totVotes) * 100).toFixed(1) : '0.0';
        const p1 = totVotes ? ((c1 / totVotes) * 100).toFixed(1) : '0.0';

        return '<div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 1rem;">' +
          '<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem; flex-wrap: wrap; gap: 0.5rem;">' +
          '<div style="display: flex; align-items: center; gap: 0.5rem;">' +
          '<i class="' + icon + '" style="color: ' + color + '; font-size: 1.1rem;"></i>' +
          '<strong style="font-size: 0.95rem; color: #1E293B;">' + title + '</strong>' +
          '</div>' +
          '<div style="display: flex; align-items: center; gap: 0.75rem;">' +
          '<span style="font-size: 0.8rem; font-weight: 700; color: #0F5132; background: #ECFDF5; padding: 2px 8px; border-radius: 4px;">Tích cực: ' + posRate + '%</span>' +
          '<span style="font-size: 1.1rem; font-weight: 800; color: ' + color + ';">' + (score ? score.toFixed(2) : '0.00') + ' <span style="font-size: 0.75rem; font-weight: 600; color: #64748B;">/ 5.0</span></span>' +
          '</div>' +
          '</div>' +
          // 5-level stacked bar visual
          '<div style="height: 14px; display: flex; border-radius: 4px; overflow: hidden; background: #E2E8F0; margin-bottom: 0.75rem;">' +
          '<div style="width: ' + p5 + '%; background: #0F5132;" title="Xuất sắc: ' + c5 + ' (' + p5 + '%)"></div>' +
          '<div style="width: ' + p4 + '%; background: #22C55E;" title="Tốt: ' + c4 + ' (' + p4 + '%)"></div>' +
          '<div style="width: ' + p3 + '%; background: #EAB308;" title="Khá: ' + c3 + ' (' + p3 + '%)"></div>' +
          '<div style="width: ' + p2 + '%; background: #F97316;" title="Bình thường: ' + c2 + ' (' + p2 + '%)"></div>' +
          '<div style="width: ' + p1 + '%; background: #EF4444;" title="Hạn chế: ' + c1 + ' (' + p1 + '%)"></div>' +
          '</div>' +
          // 5 stats pill row
          '<div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 0.5rem; text-align: center; font-size: 0.75rem;">' +
          '<div style="background: white; border: 1px solid #E2E8F0; padding: 4px; border-radius: 4px;">' +
          '<div style="color: #0F5132; font-weight: 700;">5 - Xuất sắc</div>' +
          '<div style="font-weight: 800;">' + c5 + ' <span style="font-size: 0.68rem; font-weight: 600; color: #64748B;">(' + p5 + '%)</span></div>' +
          '</div>' +
          '<div style="background: white; border: 1px solid #E2E8F0; padding: 4px; border-radius: 4px;">' +
          '<div style="color: #22C55E; font-weight: 700;">4 - Tốt</div>' +
          '<div style="font-weight: 800;">' + c4 + ' <span style="font-size: 0.68rem; font-weight: 600; color: #64748B;">(' + p4 + '%)</span></div>' +
          '</div>' +
          '<div style="background: white; border: 1px solid #E2E8F0; padding: 4px; border-radius: 4px;">' +
          '<div style="color: #EAB308; font-weight: 700;">3 - Khá</div>' +
          '<div style="font-weight: 800;">' + c3 + ' <span style="font-size: 0.68rem; font-weight: 600; color: #64748B;">(' + p3 + '%)</span></div>' +
          '</div>' +
          '<div style="background: white; border: 1px solid #E2E8F0; padding: 4px; border-radius: 4px;">' +
          '<div style="color: #F97316; font-weight: 700;">2 - Bình thường</div>' +
          '<div style="font-weight: 800;">' + c2 + ' <span style="font-size: 0.68rem; font-weight: 600; color: #64748B;">(' + p2 + '%)</span></div>' +
          '</div>' +
          '<div style="background: white; border: 1px solid #E2E8F0; padding: 4px; border-radius: 4px;">' +
          '<div style="color: #EF4444; font-weight: 700;">1 - Hạn chế</div>' +
          '<div style="font-weight: 800;">' + c1 + ' <span style="font-size: 0.68rem; font-weight: 600; color: #64748B;">(' + p1 + '%)</span></div>' +
          '</div>' +
          '</div>' +
          '</div>';
      };

      critContent.innerHTML =
        renderCritBox('Tiêu chí 1: Kiến thức chuyên môn', 'fa-solid fa-graduation-cap', '#0F5132', item.c5_ktcm, item.c4_ktcm, item.c3_ktcm, item.c2_ktcm, item.c1_ktcm, item.diem_ktcm, item.ty_le_tich_cuc_ktcm, item.tong_phieu_ktcm) +
        renderCritBox('Tiêu chí 2: Kỹ năng sư phạm / Phương pháp giảng dạy', 'fa-solid fa-chalkboard-user', '#0284C7', item.c5_knsp, item.c4_knsp, item.c3_knsp, item.c2_knsp, item.c1_knsp, item.diem_knsp, item.ty_le_tich_cuc_knsp, item.tong_phieu_knsp) +
        renderCritBox('Tiêu chí 3: Thái độ và tác phong chuyên nghiệp', 'fa-solid fa-user-check', '#D97706', item.c5_tdtp, item.c4_tdtp, item.c3_tdtp, item.c2_tdtp, item.c1_tdtp, item.diem_tdtp, item.ty_le_tich_cuc_tdtp, item.tong_phieu_tdtp);
    }

    modal.classList.add('active');
  };

  window.closeGvModal = function (e) {
    if (e && e.preventDefault) e.preventDefault();
    const modal = document.getElementById('gvDetailModal');
    if (modal) modal.classList.remove('active');
  };

  window.closeGvModalOnOverlay = function (e) {
    if (e.target && e.target.id === 'gvDetailModal') {
      window.closeGvModal(e);
    }
  };

  // Export functions
  function exportGvToCsv() {
    if (!filteredGvItems || filteredGvItems.length === 0) {
      if (typeof showToast === 'function') showToast('Không có dữ liệu giảng viên để xuất CSV', 'warning');
      return;
    }

    const headers = [
      'STT', 'Mã lớp', 'Chương trình đào tạo', 'Hình thức học', 'Ngày bắt đầu', 'Ngày kết thúc',
      'Giảng viên', 'Học hàm học vị', 'Nguồn GV', 'Đơn vị công tác', 'Chức danh', 'Số tiết',
      'Tổng phiếu', 'Điểm KTCM', 'Điểm KNSP', 'Điểm TDTP', 'Điểm TB', 'Tỷ lệ tích cực (%)', 'Cán bộ QL'
    ];

    const rows = filteredGvItems.map((item, idx) => [
      idx + 1,
      '"' + (item.ma_lop || '').replace(/"/g, '""') + '"',
      '"' + (item.ten_ct_full || item.chuong_trinh || '').replace(/"/g, '""') + '"',
      '"' + (item.hinh_thuc_hoc || '').replace(/"/g, '""') + '"',
      '"' + (item.ngay_bd || '') + '"',
      '"' + (item.ngay_kt || '') + '"',
      '"' + (item.ten_gv || '').replace(/"/g, '""') + '"',
      '"' + (item.hoc_ham_hoc_vi || '').replace(/"/g, '""') + '"',
      '"' + (item.nguon_gv || '').replace(/"/g, '""') + '"',
      '"' + (item.don_vi || '').replace(/"/g, '""') + '"',
      '"' + (item.chuc_danh || '').replace(/"/g, '""') + '"',
      item.so_tiet || 0,
      item.tong_phieu || 0,
      item.diem_ktcm ? item.diem_ktcm.toFixed(2) : '',
      item.diem_knsp ? item.diem_knsp.toFixed(2) : '',
      item.diem_tdtp ? item.diem_tdtp.toFixed(2) : '',
      item.diem_tb ? item.diem_tb.toFixed(2) : '',
      item.ty_le_tich_cuc_tb ? item.ty_le_tich_cuc_tb.toFixed(1) : '',
      '"' + (item.cbql || '').replace(/"/g, '""') + '"'
    ]);

    const csvContent = '\\uFEFF' + [headers.join(','), ...rows.map(r => r.join(','))].join('\\r\\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Danh_sach_danh_gia_giang_vien_2026.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    if (typeof showToast === 'function') {
      showToast('Đã xuất thành công ' + filteredGvItems.length + ' bản ghi ra file CSV!', 'success');
    }
  }

  function exportGvToExcel() {
    if (!filteredGvItems || filteredGvItems.length === 0) {
      if (typeof showToast === 'function') showToast('Không có dữ liệu giảng viên để xuất Excel', 'warning');
      return;
    }

    let tableHtml = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">';
    tableHtml += '<head><meta charset="utf-8"/><style>table{border-collapse:collapse;width:100%;font-family:Arial,sans-serif;font-size:12px;} th,td{border:1px solid #CBD5E1;padding:6px;text-align:left;} th{background:#8C1D40;color:#ffffff;font-weight:bold;text-align:center;} .center{text-align:center;} .num{text-align:right;} .badge{font-weight:bold;color:#0F5132;}</style></head><body>';
    tableHtml += '<h2 style="color:#8C1D40;text-align:center;">BÁO CÁO KẾT QUẢ ĐÁNH GIÁ CHẤT LƯỢNG GIẢNG VIÊN</h2>';
    tableHtml += '<p style="text-align:center;font-style:italic;color:#64748B;">Hệ thống Quản lý Đào tạo Agribank 2026 — Xuất ngày: ' + new Date().toLocaleDateString('vi-VN') + '</p>';
    tableHtml += '<table><thead><tr>';
    tableHtml += '<th>STT</th><th>Mã lớp</th><th>Chương trình đào tạo</th><th>Hình thức</th><th>Ngày BD</th><th>Giảng viên</th><th>Học vị</th><th>Nguồn</th><th>Đơn vị</th><th>Số tiết</th><th>Phiếu</th><th>KTCM</th><th>KNSP</th><th>TDTP</th><th>Điểm TB</th><th>Cán bộ QL</th>';
    tableHtml += '</tr></thead><tbody>';

    filteredGvItems.forEach((item, idx) => {
      tableHtml += '<tr>' +
        '<td class="center">' + (idx + 1) + '</td>' +
        '<td>' + (item.ma_lop || '') + '</td>' +
        '<td>' + (item.ten_ct_full || item.chuong_trinh || '') + '</td>' +
        '<td class="center">' + (item.hinh_thuc_hoc || '') + '</td>' +
        '<td class="center">' + (item.ngay_bd || '') + '</td>' +
        '<td><b>' + (item.ten_gv || '') + '</b></td>' +
        '<td class="center">' + (item.hoc_ham_hoc_vi || '') + '</td>' +
        '<td class="center">' + (item.nguon_gv || '') + '</td>' +
        '<td>' + (item.don_vi || '') + '</td>' +
        '<td class="center">' + (item.so_tiet || 0) + '</td>' +
        '<td class="center">' + (item.tong_phieu || 0) + '</td>' +
        '<td class="center">' + (item.diem_ktcm ? item.diem_ktcm.toFixed(2) : '') + '</td>' +
        '<td class="center">' + (item.diem_knsp ? item.diem_knsp.toFixed(2) : '') + '</td>' +
        '<td class="center">' + (item.diem_tdtp ? item.diem_tdtp.toFixed(2) : '') + '</td>' +
        '<td class="center badge">' + (item.diem_tb ? item.diem_tb.toFixed(2) : '') + '</td>' +
        '<td>' + (item.cbql || '') + '</td>' +
        '</tr>';
    });

    tableHtml += '</tbody></table></body></html>';

    const blob = new Blob([tableHtml], { type: 'application/vnd.ms-excel;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Bao_cao_danh_gia_giang_vien_2026.xls';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    if (typeof showToast === 'function') {
      showToast('Đã xuất thành công báo cáo Excel Đánh giá Giảng viên!', 'success');
    }
  }

  // Live Sync for GV
  async function syncGvGoogleSheetData(url, options = {}) {
    if (!url) return;
    if (isGvSyncing) return;
    isGvSyncing = true;
    try {
      const response = await fetch(url, { cache: 'no-store', redirect: 'follow' });
      if (!response.ok) return;
      const csvText = await response.text();
      if (!csvText || csvText.length < 50) return;

      const parsedItems = parseGvCsvContent(csvText);
      if (Array.isArray(parsedItems) && parsedItems.length > 0) {
        allGvItems = parsedItems;
        normalizeAllModuleData();
        window.allGvItems = allGvItems;
        try {
          localStorage.setItem(STORAGE_KEY_GV_DATA, JSON.stringify(allGvItems));
        } catch (e) { }

        populateGvFilterDropdowns();
        if (activeView === 'gv') applyGvFilters();
        refreshActiveReportViews();

        if (!options.silent && typeof showToast === 'function') {
          showToast('Đã đồng bộ ' + allGvItems.length + ' bản ghi Đánh giá Giảng viên từ Google Sheets!', 'success');
        }
      }
    } catch (e) {
      console.warn('Sync GV Sheet error:', e);
    } finally {
      isGvSyncing = false;
    }
  }

  function parseGvCsvContent(csvText) {
    if (!csvText || csvText.trim().startsWith('<')) return null;
    const rows = parseCsvToRows(csvText);
    if (!rows || rows.length < 2) return null;

    const headerRow = rows[0].map(h => (h || '').trim().toLowerCase());
    if (!headerRow.some(h => h.includes('giảng viên')) || !headerRow.some(h => h.includes('mã lớp'))) {
      return null;
    }

    const validRows = rows.slice(1).filter(r => r[1] && r[1].trim().length > 0 && r[12] && r[12].trim().length > 0);
    if (validRows.length === 0) return null;

    // Check class formats
    const classFormats = new Map();
    validRows.forEach(r => {
      const ml = (r[1] || '').trim();
      const fmt = (r[2] || '').trim();
      if (!classFormats.has(ml)) classFormats.set(ml, new Set());
      if (fmt) classFormats.get(ml).add(fmt);
    });

    const items = [];
    validRows.forEach((r, idx) => {
      const chuongTrinh = (r[0] || '').trim();
      const maLop = (r[1] || '').trim();
      let hinhThucHoc = (r[2] || '').trim();
      const ngayBd = (r[3] || '').trim();
      const ngayKt = (r[4] || '').trim();
      const maGv = (r[5] || '').trim();
      const nguonGv = (r[6] || '').trim() || 'Mời ngoài';
      const doiTuongGv = (r[7] || '').trim();
      const donVi = (r[8] || '').trim();
      const chucDanh = (r[9] || '').trim();
      const phongBan = (r[10] || '').trim();
      const hocHamHocVi = (r[11] || '').trim();
      const tenGv = (r[12] || '').trim();
      const noiDungGiang = (r[13] || '').trim();
      const soTiet = Number(r[14]) || 0;

      const formatsForClass = classFormats.get(maLop);
      if (formatsForClass && formatsForClass.has('Trực tiếp') && formatsForClass.has('Trực tuyến') && hinhThucHoc === 'Trực tuyến') {
        hinhThucHoc = 'Trực tiếp kết hợp Trực tuyến';
      }

      // KTCM
      const c5_ktcm = Number(r[15]) || 0;
      const c4_ktcm = Number(r[16]) || 0;
      const c3_ktcm = Number(r[17]) || 0;
      const c2_ktcm = Number(r[18]) || 0;
      const c1_ktcm = Number(r[19]) || 0;
      const tong_phieu_ktcm = c5_ktcm + c4_ktcm + c3_ktcm + c2_ktcm + c1_ktcm;
      const diem_ktcm = tong_phieu_ktcm > 0 ? (5 * c5_ktcm + 4 * c4_ktcm + 3 * c3_ktcm + 2 * c2_ktcm + 1 * c1_ktcm) / tong_phieu_ktcm : 0;
      const ty_le_tich_cuc_ktcm = tong_phieu_ktcm > 0 ? ((c5_ktcm + c4_ktcm) / tong_phieu_ktcm) * 100 : 0;

      // KNSP
      const c5_knsp = Number(r[20]) || 0;
      const c4_knsp = Number(r[21]) || 0;
      const c3_knsp = Number(r[22]) || 0;
      const c2_knsp = Number(r[23]) || 0;
      const c1_knsp = Number(r[24]) || 0;
      const tong_phieu_knsp = c5_knsp + c4_knsp + c3_knsp + c2_knsp + c1_knsp;
      const diem_knsp = tong_phieu_knsp > 0 ? (5 * c5_knsp + 4 * c4_knsp + 3 * c3_knsp + 2 * c2_knsp + 1 * c1_knsp) / tong_phieu_knsp : 0;
      const ty_le_tich_cuc_knsp = tong_phieu_knsp > 0 ? ((c5_knsp + c4_knsp) / tong_phieu_knsp) * 100 : 0;

      // TDTP
      const c5_tdtp = Number(r[25]) || 0;
      const c4_tdtp = Number(r[26]) || 0;
      const c3_tdtp = Number(r[27]) || 0;
      const c2_tdtp = Number(r[28]) || 0;
      const c1_tdtp = Number(r[29]) || 0;
      const tong_phieu_tdtp = c5_tdtp + c4_tdtp + c3_tdtp + c2_tdtp + c1_tdtp;
      const diem_tdtp = tong_phieu_tdtp > 0 ? (5 * c5_tdtp + 4 * c4_tdtp + 3 * c3_tdtp + 2 * c2_tdtp + 1 * c1_tdtp) / tong_phieu_tdtp : 0;
      const ty_le_tich_cuc_tdtp = tong_phieu_tdtp > 0 ? ((c5_tdtp + c4_tdtp) / tong_phieu_tdtp) * 100 : 0;

      const cbql = (r[30] || '').trim();

      const tong_phieu = Math.max(tong_phieu_ktcm, tong_phieu_knsp, tong_phieu_tdtp);
      let diem_tb = 0;
      let validCritCount = 0;
      if (tong_phieu_ktcm > 0) { diem_tb += diem_ktcm; validCritCount++; }
      if (tong_phieu_knsp > 0) { diem_tb += diem_knsp; validCritCount++; }
      if (tong_phieu_tdtp > 0) { diem_tb += diem_tdtp; validCritCount++; }
      diem_tb = validCritCount > 0 ? diem_tb / validCritCount : 0;

      let ty_le_tich_cuc_tb = validCritCount > 0 ? (ty_le_tich_cuc_ktcm + ty_le_tich_cuc_knsp + ty_le_tich_cuc_tdtp) / validCritCount : 0;

      let tenCtFull = chuongTrinh;
      if (typeof allNddtItems !== 'undefined') {
        const f = allNddtItems.find(x => x.ma_lop === maLop || x.chuong_trinh === chuongTrinh);
        if (f && f.ten_ct_full && f.ten_ct_full !== f.chuong_trinh) tenCtFull = f.ten_ct_full;
      }
      if (tenCtFull === chuongTrinh && typeof allPphtdtItems !== 'undefined') {
        const f = allPphtdtItems.find(x => x.ma_lop === maLop || x.chuong_trinh === chuongTrinh);
        if (f && f.ten_ct_full && f.ten_ct_full !== f.chuong_trinh) tenCtFull = f.ten_ct_full;
      }
      if (tenCtFull === chuongTrinh && typeof RAW_GV_DATA !== 'undefined') {
        const f = RAW_GV_DATA.find(x => x.ma_lop === maLop || x.chuong_trinh === chuongTrinh);
        if (f && f.ten_ct_full && f.ten_ct_full !== f.chuong_trinh) tenCtFull = f.ten_ct_full;
      }

      items.push({
        id: idx + 1,
        chuong_trinh: chuongTrinh,
        ten_ct_full: tenCtFull,
        ma_lop: maLop,
        hinh_thuc_hoc: hinhThucHoc,
        ngay_bd: ngayBd,
        ngay_kt: ngayKt,
        ma_gv: maGv,
        nguon_gv: nguonGv,
        doi_tuong_gv: doiTuongGv,
        don_vi: donVi,
        chuc_danh: chucDanh,
        phong_ban: phongBan,
        hoc_ham_hoc_vi: hocHamHocVi,
        ten_gv: tenGv,
        noi_dung_giang: noiDungGiang,
        so_tiet: soTiet,
        c5_ktcm, c4_ktcm, c3_ktcm, c2_ktcm, c1_ktcm, tong_phieu_ktcm,
        diem_ktcm: Number(diem_ktcm.toFixed(2)),
        ty_le_tich_cuc_ktcm: Number(ty_le_tich_cuc_ktcm.toFixed(1)),
        c5_knsp, c4_knsp, c3_knsp, c2_knsp, c1_knsp, tong_phieu_knsp,
        diem_knsp: Number(diem_knsp.toFixed(2)),
        ty_le_tich_cuc_knsp: Number(ty_le_tich_cuc_knsp.toFixed(1)),
        c5_tdtp, c4_tdtp, c3_tdtp, c2_tdtp, c1_tdtp, tong_phieu_tdtp,
        diem_tdtp: Number(diem_tdtp.toFixed(2)),
        ty_le_tich_cuc_tdtp: Number(ty_le_tich_cuc_tdtp.toFixed(1)),
        tong_phieu,
        diem_tb: Number(diem_tb.toFixed(2)),
        ty_le_tich_cuc_tb: Number(ty_le_tich_cuc_tb.toFixed(1)),
        cbql
      });
    });

    return items;
  }
  // End of GV Module


  // ==========================================
  // DGC (ĐÁNH GIÁ CHUNG - CUỐI KHÓA) MODULE LOGIC
  // ==========================================

  function setupDgcModule() {
    populateDgcFilterDropdowns();
    attachDgcEventListeners();
    applyDgcFilters();
  }

  function populateDgcFilterDropdowns() {
    const progSelect = document.getElementById('filterDgcProgram');
    const fmtSelect = document.getElementById('filterDgcFormat');
    const cbqlSelect = document.getElementById('filterDgcCbql');

    if (!progSelect || !fmtSelect || !cbqlSelect) return;

    // Distinct Program list
    const progMap = new Map();
    allDgcItems.forEach(item => {
      const code = item.chuong_trinh || '';
      const full = item.ten_ct_full || code;
      if (code && !progMap.has(code)) progMap.set(code, full);
    });
    const sortedProgs = Array.from(progMap.entries()).sort((a, b) => a[0].localeCompare(b[0]));

    // Distinct Formats
    const formats = [...new Set(allDgcItems.map(c => c.hinh_thuc_hoc).filter(Boolean))].sort((a, b) => a.localeCompare(b));

    // Distinct CBQL
    const cbqls = [...new Set(allDgcItems.map(c => c.cbql).filter(Boolean))].sort((a, b) => a.localeCompare(b));

    progSelect.innerHTML = '<option value="">-- Tất cả Chương trình (' + sortedProgs.length + ') --</option>' +
      sortedProgs.map(([code, full]) => '<option value="' + code + '">' + code + ' - ' + (full.length > 45 ? full.slice(0, 42) + '...' : full) + '</option>').join('');

    fmtSelect.innerHTML = '<option value="">-- Tất cả Hình thức (' + formats.length + ') --</option>' +
      formats.map(f => '<option value="' + f + '">' + f + '</option>').join('');

    cbqlSelect.innerHTML = '<option value="">-- Tất cả Cán bộ QL (' + cbqls.length + ') --</option>' +
      cbqls.map(q => '<option value="' + q + '">' + q + '</option>').join('');
  }

  function attachDgcEventListeners() {
    // 1. Preset Buttons & Date Range Filter (unified End Date rule)
    const dgcDateCfg = {
      stateObj: dgcState,
      startInputId: 'dgcStartDate',
      endInputId: 'dgcEndDate',
      applyBtnId: 'btnApplyDgcDate',
      clearBtnId: 'btnClearDgcDate',
      pillSelector: '.dgc-preset-btn',
      pillAttr: 'dgcPreset',
      allIsYear: false,
      onApply: applyDgcFilters
    };
    bindScreenDateRangeControls(dgcDateCfg);

    // 2. Dropdown Filters
    const progSelect = document.getElementById('filterDgcProgram');
    if (progSelect) {
      progSelect.addEventListener('change', (e) => {
        dgcState.program = e.target.value;
        applyDgcFilters();
      });
    }

    const fmtSelect = document.getElementById('filterDgcFormat');
    if (fmtSelect) {
      fmtSelect.addEventListener('change', (e) => {
        dgcState.format = e.target.value;
        applyDgcFilters();
      });
    }

    const cbqlSelect = document.getElementById('filterDgcCbql');
    if (cbqlSelect) {
      cbqlSelect.addEventListener('change', (e) => {
        dgcState.cbql = e.target.value;
        applyDgcFilters();
      });
    }

    const ratingSelect = document.getElementById('filterDgcRatingLevel');
    if (ratingSelect) {
      ratingSelect.addEventListener('change', (e) => {
        dgcState.ratingLevel = e.target.value;
        applyDgcFilters();
      });
    }

    // 3. Search Query
    const searchInput = document.getElementById('filterDgcSearch');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        dgcState.searchQuery = e.target.value;
        applyDgcFilters();
      });
    }

    // 4. Reset Filter
    const btnReset = document.getElementById('btnResetDgcFilter');
    if (btnReset) {
      btnReset.addEventListener('click', () => {
        Object.assign(dgcState, {
          preset: 'all',
          startDate: '',
          endDate: '',
          program: '',
          format: '',
          cbql: '',
          ratingLevel: '',
          searchQuery: ''
        });
        // Reset button states & date inputs
        syncScreenDateRangeUi(dgcDateCfg);

        if (progSelect) progSelect.value = '';
        if (fmtSelect) fmtSelect.value = '';
        if (cbqlSelect) cbqlSelect.value = '';
        if (ratingSelect) ratingSelect.value = '';
        if (searchInput) searchInput.value = '';

        dgcCompareMode = 'class';
        dgcRankMetric = 'avg';
        dgcTopLimit = '15';
        const selectDgcTopLimit = document.getElementById('selectDgcTopLimit');
        if (selectDgcTopLimit) selectDgcTopLimit.value = '15';
        updateDgcCompareButtons();
        updateDgcRankButtons();

        applyDgcFilters();
        if (typeof showToast === 'function') {
          showToast('Đã đặt lại toàn bộ bộ lọc Đánh giá chung', 'info');
        }
      });
    }

    // 5. Comparison Chart Toggles & Slicers
    const btnToggleClass = document.getElementById('btnDgcToggleClass');
    const btnToggleProgram = document.getElementById('btnDgcToggleProgram');
    if (btnToggleClass && btnToggleProgram) {
      btnToggleClass.addEventListener('click', () => {
        dgcCompareMode = 'class';
        updateDgcCompareButtons();
        renderDgcComparisonChart();
      });

      btnToggleProgram.addEventListener('click', () => {
        dgcCompareMode = 'program';
        updateDgcCompareButtons();
        renderDgcComparisonChart();
      });
    }

    // Rank metric sub-slicers (Top Điểm TB, Top Điểm KT, Top Điểm KN, Top Số phiếu)
    const btnDgcRankAvg = document.getElementById('btnDgcRankAvg');
    const btnDgcRankKt = document.getElementById('btnDgcRankKt');
    const btnDgcRankKn = document.getElementById('btnDgcRankKn');
    const btnDgcRankVotes = document.getElementById('btnDgcRankVotes');
    const selectDgcTopLimit = document.getElementById('selectDgcTopLimit');

    if (btnDgcRankAvg) {
      btnDgcRankAvg.addEventListener('click', () => {
        dgcRankMetric = 'avg';
        updateDgcRankButtons();
        renderDgcComparisonChart();
      });
    }
    if (btnDgcRankKt) {
      btnDgcRankKt.addEventListener('click', () => {
        dgcRankMetric = 'kt';
        updateDgcRankButtons();
        renderDgcComparisonChart();
      });
    }
    if (btnDgcRankKn) {
      btnDgcRankKn.addEventListener('click', () => {
        dgcRankMetric = 'kn';
        updateDgcRankButtons();
        renderDgcComparisonChart();
      });
    }
    if (btnDgcRankVotes) {
      btnDgcRankVotes.addEventListener('click', () => {
        dgcRankMetric = 'votes';
        updateDgcRankButtons();
        renderDgcComparisonChart();
      });
    }

    if (selectDgcTopLimit) {
      selectDgcTopLimit.addEventListener('change', (e) => {
        dgcTopLimit = e.target.value;
        renderDgcComparisonChart();
      });
    }

    // 6. Table Sorting
    document.querySelectorAll('#dgcClassesTable th[data-dgc-sort]').forEach(th => {
      th.addEventListener('click', () => {
        const col = th.dataset.dgcSort;
        if (dgcCurrentSort.column === col) {
          dgcCurrentSort.dir = dgcCurrentSort.dir === 'asc' ? 'desc' : 'asc';
        } else {
          dgcCurrentSort.column = col;
          dgcCurrentSort.dir = 'desc';
        }
        applyDgcFilters();
      });
    });

    // 7. Export Buttons
    const btnExportCsv = document.getElementById('btnExportDgcCsv');
    if (btnExportCsv) {
      btnExportCsv.addEventListener('click', exportDgcToCsv);
    }

    const btnExportExcel = document.getElementById('btnExportDgcExcel');
    if (btnExportExcel) {
      btnExportExcel.addEventListener('click', exportDgcToExcel);
    }

    // 8. Google Sheet Sync Button
    const btnSyncDgc = document.getElementById('btnSyncDgcGoogleSheet');
    if (btnSyncDgc) {
      btnSyncDgc.addEventListener('click', () => {
        syncDgcGoogleSheetData(getDefaultDgcUrl());
      });
    }
  }

  function updateDgcCompareButtons() {
    const btnClass = document.getElementById('btnDgcToggleClass');
    const btnProg = document.getElementById('btnDgcToggleProgram');
    if (!btnClass || !btnProg) return;

    if (dgcCompareMode === 'class') {
      btnClass.classList.add('active');
      btnClass.style.background = 'var(--brand-primary)';
      btnClass.style.color = 'white';
      btnProg.classList.remove('active');
      btnProg.style.background = 'transparent';
      btnProg.style.color = '#475569';
    } else {
      btnProg.classList.add('active');
      btnProg.style.background = 'var(--brand-primary)';
      btnProg.style.color = 'white';
      btnClass.classList.remove('active');
      btnClass.style.background = 'transparent';
      btnClass.style.color = '#475569';
    }
  }

  function updateDgcRankButtons() {
    const btns = [
      { id: 'btnDgcRankAvg', val: 'avg' },
      { id: 'btnDgcRankKt', val: 'kt' },
      { id: 'btnDgcRankKn', val: 'kn' },
      { id: 'btnDgcRankVotes', val: 'votes' }
    ];
    btns.forEach(b => {
      const elem = document.getElementById(b.id);
      if (elem) {
        if (dgcRankMetric === b.val) {
          elem.classList.add('active');
          elem.style.background = 'var(--brand-primary)';
          elem.style.color = 'white';
        } else {
          elem.classList.remove('active');
          elem.style.background = 'transparent';
          elem.style.color = '#475569';
        }
      }
    });
  }

  function applyDgcFilters() {
    let filtered = [...allDgcItems];

    // 1. Unified Time / Date Range Filter (Ngày kết thúc lớp)
    filtered = filtered.filter(item => matchesItemTimeFilter(item, dgcState, TODAY_STR));

    // 2. Program Filter
    if (dgcState.program) {
      filtered = filtered.filter(item => item.chuong_trinh === dgcState.program || item.ten_ct_full === dgcState.program);
    }

    // 3. Format Filter
    if (dgcState.format) {
      filtered = filtered.filter(item => item.hinh_thuc_hoc === dgcState.format);
    }

    // 4. CBQL Filter
    if (dgcState.cbql) {
      filtered = filtered.filter(item => item.cbql === dgcState.cbql);
    }

    // 5. Rating Level Filter (on diem_tb)
    if (dgcState.ratingLevel) {
      filtered = filtered.filter(item => {
        const s = item.diem_tb || 0;
        if (dgcState.ratingLevel === 'high') return s >= 4.5;
        if (dgcState.ratingLevel === 'good') return s >= 4.0 && s < 4.5;
        if (dgcState.ratingLevel === 'fair') return s >= 3.0 && s < 4.0;
        if (dgcState.ratingLevel === 'warning') return s < 3.0;
        return true;
      });
    }

    // 6. Search Query Filter
    if (dgcState.searchQuery && dgcState.searchQuery.trim()) {
      const q = dgcState.searchQuery.trim().toLowerCase();
      filtered = filtered.filter(item => {
        return (item.ma_lop && item.ma_lop.toLowerCase().includes(q)) ||
          (item.chuong_trinh && item.chuong_trinh.toLowerCase().includes(q)) ||
          (item.ten_ct_full && item.ten_ct_full.toLowerCase().includes(q)) ||
          (item.cbql && item.cbql.toLowerCase().includes(q)) ||
          (item.dia_diem && item.dia_diem.toLowerCase().includes(q));
      });
    }

    // 7. Sort
    if (dgcCurrentSort.column) {
      const col = dgcCurrentSort.column;
      const isAsc = dgcCurrentSort.dir === 'asc';
      filtered.sort((a, b) => {
        let valA = a[col];
        let valB = b[col];

        if (typeof valA === 'string') valA = valA.toLowerCase();
        if (typeof valB === 'string') valB = valB.toLowerCase();

        if (valA === undefined || valA === null) valA = '';
        if (valB === undefined || valB === null) valB = '';

        if (valA < valB) return isAsc ? -1 : 1;
        if (valA > valB) return isAsc ? 1 : -1;
        return 0;
      });
    }

    filteredDgcItems = filtered;
    window.filteredDgcItems = filteredDgcItems;

    // Update Header Sort Icons
    document.querySelectorAll('#dgcClassesTable th[data-dgc-sort]').forEach(th => {
      const col = th.dataset.dgcSort;
      const icon = th.querySelector('i');
      if (icon) {
        if (dgcCurrentSort.column === col) {
          icon.className = dgcCurrentSort.dir === 'asc' ? 'fa-solid fa-sort-up' : 'fa-solid fa-sort-down';
          th.style.color = 'var(--brand-primary)';
        } else {
          icon.className = 'fa-solid fa-sort';
          th.style.color = '';
        }
      }
    });

    // Update UI components
    updateDgcKPIs();
    renderDgcCharts();
    renderDgcTable();
    updateDgcFormatStats();

    // Summary counters
    const countSummary = document.getElementById('dgcFilterCountSummary');
    if (countSummary) {
      countSummary.textContent = 'Hiển thị: ' + filteredDgcItems.length + '/' + allDgcItems.length + ' lớp';
    }
    const tableBadge = document.getElementById('dgcTableCountBadge');
    if (tableBadge) {
      tableBadge.textContent = filteredDgcItems.length + ' lớp';
    }
  }

  function updateDgcKPIs() {
    const totalClassesElem = document.getElementById('kpiDgcTotalClasses');
    const totalVotesElem = document.getElementById('kpiDgcTotalVotes');
    const partRateElem = document.getElementById('kpiDgcParticipationRate');
    const partSubtextElem = document.getElementById('kpiDgcParticipationSubtext');
    const scoreKtElem = document.getElementById('kpiDgcScoreKt');
    const posRateKtBadge = document.getElementById('kpiDgcPosRateKtBadge');
    const scoreKnElem = document.getElementById('kpiDgcScoreKn');
    const posRateKnBadge = document.getElementById('kpiDgcPosRateKnBadge');
    const avgScoreElem = document.getElementById('kpiDgcAvgScore');
    const ratingBadge = document.getElementById('kpiDgcRatingBadge');

    if (!totalClassesElem) return;

    if (filteredDgcItems.length === 0) {
      totalClassesElem.textContent = '0';
      if (totalVotesElem) totalVotesElem.textContent = '0';
      if (partRateElem) partRateElem.textContent = '0.0';
      if (partSubtextElem) partSubtextElem.textContent = '0 phiếu / 0 HV thực tế';
      if (scoreKtElem) scoreKtElem.textContent = '0.00';
      if (posRateKtBadge) posRateKtBadge.textContent = 'Tích cực (Mức 4-5): 0.0%';
      if (scoreKnElem) scoreKnElem.textContent = '0.00';
      if (posRateKnBadge) posRateKnBadge.textContent = 'Tích cực (Mức 4-5): 0.0%';
      if (avgScoreElem) avgScoreElem.textContent = '0.00';
      if (ratingBadge) {
        ratingBadge.textContent = 'Chưa có dữ liệu';
        ratingBadge.style.color = '#64748B';
      }
      ['kpiDgcClassSpark', 'kpiDgcVotesSpark'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.innerHTML = '';
      });
      ['kpiDgcKtBar', 'kpiDgcKnBar', 'kpiDgcAvgBar'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.width = '0%';
      });
      const partDonutEl = document.getElementById('kpiDgcParticipationDonut');
      if (partDonutEl) partDonutEl.innerHTML = renderBentoDonutRingHtml(0, '#94A3B8', '#E2E8F0', '0%');
      return;
    }

    // 1. Total Distinct Classes
    const distinctClasses = new Set(filteredDgcItems.map(i => i.ma_lop)).size;
    totalClassesElem.textContent = distinctClasses.toLocaleString('vi-VN');

    // 2. Total Votes
    const totalVotes = filteredDgcItems.reduce((acc, cur) => acc + (cur.tong_phieu || 0), 0);
    if (totalVotesElem) totalVotesElem.textContent = totalVotes.toLocaleString('vi-VN');

    // 3. Participation Rate vs HV thực tế
    const totalHv = filteredDgcItems.reduce((acc, cur) => acc + (cur.hv_thuc_te || 0), 0);
    let participationRateNum = 0;
    if (partRateElem) {
      if (totalHv > 0) {
        participationRateNum = (totalVotes / totalHv) * 100;
        partRateElem.textContent = participationRateNum.toFixed(1);
        if (partSubtextElem) {
          partSubtextElem.textContent = totalVotes.toLocaleString('vi-VN') + ' phiếu / ' + totalHv.toLocaleString('vi-VN') + ' HV thực tế';
        }
      } else {
        participationRateNum = 100.0;
        partRateElem.textContent = '100.0';
        if (partSubtextElem) {
          partSubtextElem.textContent = totalVotes.toLocaleString('vi-VN') + ' phiếu khảo sát';
        }
      }
    }

    // 4. Score KT (Knowledge improvement)
    let sumScoreKt = 0;
    let sumVotesKt = 0;
    let sumPosKt = 0;
    filteredDgcItems.forEach(item => {
      const v = item.tong_phieu_kt || item.tong_phieu || 0;
      if (v > 0) {
        sumScoreKt += (item.diem_kt || 0) * v;
        sumVotesKt += v;
        sumPosKt += (item.c5_kt || 0) + (item.c4_kt || 0);
      }
    });
    const avgScoreKt = sumVotesKt > 0 ? (sumScoreKt / sumVotesKt) : 0;
    const posRateKt = sumVotesKt > 0 ? (sumPosKt / sumVotesKt) * 100 : 0;
    if (scoreKtElem) scoreKtElem.textContent = avgScoreKt.toFixed(2);
    if (posRateKtBadge) posRateKtBadge.textContent = 'Tích cực (Mức 4-5): ' + posRateKt.toFixed(1) + '%';

    // 5. Score KN (Skill improvement)
    let sumScoreKn = 0;
    let sumVotesKn = 0;
    let sumPosKn = 0;
    filteredDgcItems.forEach(item => {
      const v = item.tong_phieu_kn || item.tong_phieu || 0;
      if (v > 0) {
        sumScoreKn += (item.diem_kn || 0) * v;
        sumVotesKn += v;
        sumPosKn += (item.c5_kn || 0) + (item.c4_kn || 0);
      }
    });
    const avgScoreKn = sumVotesKn > 0 ? (sumScoreKn / sumVotesKn) : 0;
    const posRateKn = sumVotesKn > 0 ? (sumPosKn / sumVotesKn) * 100 : 0;
    if (scoreKnElem) scoreKnElem.textContent = avgScoreKn.toFixed(2);
    if (posRateKnBadge) posRateKnBadge.textContent = 'Tích cực (Mức 4-5): ' + posRateKn.toFixed(1) + '%';

    // 6. Overall Score (Average of KT and KN)
    const overallScore = (avgScoreKt + avgScoreKn) / 2;
    if (avgScoreElem) avgScoreElem.textContent = overallScore.toFixed(2);
    if (ratingBadge) {
      if (overallScore >= 4.5) {
        ratingBadge.textContent = 'Xếp loại: Xuất sắc (Rất rõ rệt)';
        ratingBadge.style.color = '#0F5132';
      } else if (overallScore >= 4.0) {
        ratingBadge.textContent = 'Xếp loại: Tốt (Rõ rệt)';
        ratingBadge.style.color = '#059669';
      } else if (overallScore >= 3.5) {
        ratingBadge.textContent = 'Xếp loại: Khá (Đáng kể)';
        ratingBadge.style.color = '#D97706';
      } else if (overallScore >= 3.0) {
        ratingBadge.textContent = 'Xếp loại: Trung bình';
        ratingBadge.style.color = '#D97706';
      } else {
        ratingBadge.textContent = 'Xếp loại: Cần cải thiện';
        ratingBadge.style.color = '#DC2626';
      }
    }

    // Option 1 Bento mini-visuals (real data from filteredDgcItems)
    const clsSeries = buildBentoMonthlySeries(filteredDgcItems, arr => new Set(arr.map(i => i.ma_lop).filter(Boolean)).size);
    const voteSeries = buildBentoMonthlySeries(filteredDgcItems, arr => arr.reduce((sum, cur) => sum + (cur.tong_phieu || 0), 0));

    const clsSparkEl = document.getElementById('kpiDgcClassSpark');
    if (clsSparkEl) clsSparkEl.innerHTML = renderBentoAreaSparklineSvg(clsSeries, '#0284C7', 's6ClassGrad', 68, 28);
    const votesSparkEl = document.getElementById('kpiDgcVotesSpark');
    if (votesSparkEl) votesSparkEl.innerHTML = renderBentoAreaSparklineSvg(voteSeries, '#AE1C3F', 's6VoteGrad', 68, 28);

    const partDonutEl = document.getElementById('kpiDgcParticipationDonut');
    if (partDonutEl) {
      const partClr = participationRateNum >= 80 ? '#059669' : (participationRateNum >= 50 ? '#D97706' : '#EF4444');
      partDonutEl.innerHTML = renderBentoDonutRingHtml(participationRateNum, partClr, '#D1FAE5', Math.round(Math.min(100, participationRateNum)) + '%');
    }
    const ktBar = document.getElementById('kpiDgcKtBar');
    if (ktBar) ktBar.style.width = avgScoreKt > 0 ? Math.min(100, (avgScoreKt / 5) * 100).toFixed(1) + '%' : '0%';
    const knBar = document.getElementById('kpiDgcKnBar');
    if (knBar) knBar.style.width = avgScoreKn > 0 ? Math.min(100, (avgScoreKn / 5) * 100).toFixed(1) + '%' : '0%';
    const avgBar = document.getElementById('kpiDgcAvgBar');
    if (avgBar) avgBar.style.width = overallScore > 0 ? Math.min(100, (overallScore / 5) * 100).toFixed(1) + '%' : '0%';
  }

  function renderDgcCharts() {
    renderDgcStackedBarChart();
    renderDgcComparisonChart();
  }

  function renderDgcStackedBarChart() {
    const canvas = document.getElementById('dgcStackedBarChart');
    if (!canvas) return;

    if (dgcCharts.stackedBar) {
      dgcCharts.stackedBar.destroy();
      dgcCharts.stackedBar = null;
    }

    if (filteredDgcItems.length === 0) return;

    // Aggregate counts for the 2 criteria
    let cKt = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    let cKn = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };

    filteredDgcItems.forEach(item => {
      cKt[5] += item.c5_kt || 0; cKt[4] += item.c4_kt || 0; cKt[3] += item.c3_kt || 0; cKt[2] += item.c2_kt || 0; cKt[1] += item.c1_kt || 0;
      cKn[5] += item.c5_kn || 0; cKn[4] += item.c4_kn || 0; cKn[3] += item.c3_kn || 0; cKn[2] += item.c2_kn || 0; cKn[1] += item.c1_kn || 0;
    });

    const totKt = cKt[5] + cKt[4] + cKt[3] + cKt[2] + cKt[1];
    const totKn = cKn[5] + cKn[4] + cKn[3] + cKn[2] + cKn[1];

    const p5 = [
      totKt ? (cKt[5] / totKt) * 100 : 0,
      totKn ? (cKn[5] / totKn) * 100 : 0
    ];
    const p4 = [
      totKt ? (cKt[4] / totKt) * 100 : 0,
      totKn ? (cKn[4] / totKn) * 100 : 0
    ];
    const p3 = [
      totKt ? (cKt[3] / totKt) * 100 : 0,
      totKn ? (cKn[3] / totKn) * 100 : 0
    ];
    const p2 = [
      totKt ? (cKt[2] / totKt) * 100 : 0,
      totKn ? (cKn[2] / totKn) * 100 : 0
    ];
    const p1 = [
      totKt ? (cKt[1] / totKt) * 100 : 0,
      totKn ? (cKn[1] / totKn) * 100 : 0
    ];

    const ctx = canvas.getContext('2d');
    dgcCharts.stackedBar = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: [
          '1. Cải thiện Kiến thức',
          '2. Cải thiện Kỹ năng'
        ],
        datasets: [
          {
            label: 'Mức 5: Rất rõ rệt',
            data: p5.map(v => Number(v.toFixed(1))),
            backgroundColor: '#0F5132',
            rawVotes: [cKt[5], cKn[5]],
            barThickness: 34
          },
          {
            label: 'Mức 4: Rõ rệt',
            data: p4.map(v => Number(v.toFixed(1))),
            backgroundColor: '#22C55E',
            rawVotes: [cKt[4], cKn[4]],
            barThickness: 34
          },
          {
            label: 'Mức 3: Khá',
            data: p3.map(v => Number(v.toFixed(1))),
            backgroundColor: '#EAB308',
            rawVotes: [cKt[3], cKn[3]],
            barThickness: 34
          },
          {
            label: 'Mức 2: Ít',
            data: p2.map(v => Number(v.toFixed(1))),
            backgroundColor: '#F97316',
            rawVotes: [cKt[2], cKn[2]],
            barThickness: 34
          },
          {
            label: 'Mức 1: Rất ít',
            data: p1.map(v => Number(v.toFixed(1))),
            backgroundColor: '#EF4444',
            rawVotes: [cKt[1], cKn[1]],
            barThickness: 34
          }
        ]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: {
              boxWidth: 12,
              padding: 10,
              font: { size: 10.5, weight: '700' }
            }
          },
          tooltip: {
            callbacks: {
              label: function (context) {
                const ds = context.dataset;
                const vote = ds.rawVotes ? ds.rawVotes[context.dataIndex] : 0;
                return ds.label + ': ' + context.parsed.x + '% (' + vote.toLocaleString('vi-VN') + ' phiếu)';
              }
            }
          }
        },
        scales: {
          x: {
            stacked: true,
            max: 100,
            ticks: {
              callback: function (v) { return v + '%'; },
              font: { size: 10 }
            },
            grid: { color: '#F1F5F9' }
          },
          y: {
            stacked: true,
            ticks: {
              font: { size: 11, weight: '700' },
              color: '#334155'
            },
            grid: { display: false }
          }
        }
      }
    });
  }

  function renderDgcComparisonChart() {
    const canvas = document.getElementById('dgcComparisonChart');
    if (!canvas) return;

    if (dgcCharts.comparison) {
      dgcCharts.comparison.destroy();
      dgcCharts.comparison = null;
    }

    const badgeElem = document.getElementById('dgcChartDataCountBadge');
    if (filteredDgcItems.length === 0) {
      if (badgeElem) badgeElem.textContent = 'Top 0 / 0 mục';
      return;
    }

    let fullList = [];

    if (dgcCompareMode === 'class') {
      // Each class as an item
      fullList = filteredDgcItems.map(item => {
        return {
          key: item.ma_lop,
          label: item.ma_lop,
          subLabel: item.ten_ct_full || item.chuong_trinh,
          diem_kt: item.diem_kt || 0,
          diem_kn: item.diem_kn || 0,
          diem_tb: item.diem_tb || 0,
          tong_phieu: item.tong_phieu || 0
        };
      });
    } else {
      // Group by Program
      const map = new Map();
      filteredDgcItems.forEach(item => {
        const prog = item.chuong_trinh || 'Chưa rõ';
        if (!map.has(prog)) {
          map.set(prog, {
            key: prog,
            label: prog,
            subLabel: item.ten_ct_full || prog,
            sumKt: 0,
            votesKt: 0,
            sumKn: 0,
            votesKn: 0,
            tong_phieu: 0,
            classCount: 0
          });
        }
        const g = map.get(prog);
        const vKt = item.tong_phieu_kt || item.tong_phieu || 0;
        const vKn = item.tong_phieu_kn || item.tong_phieu || 0;
        g.sumKt += (item.diem_kt || 0) * vKt;
        g.votesKt += vKt;
        g.sumKn += (item.diem_kn || 0) * vKn;
        g.votesKn += vKn;
        g.tong_phieu += item.tong_phieu || 0;
        g.classCount += 1;
      });

      fullList = Array.from(map.values()).map(g => {
        const dKt = g.votesKt > 0 ? g.sumKt / g.votesKt : 0;
        const dKn = g.votesKn > 0 ? g.sumKn / g.votesKn : 0;
        const dTb = (dKt + dKn) / 2;
        return {
          key: g.key,
          label: g.label + ' (' + g.classCount + ' lớp)',
          subLabel: g.subLabel,
          diem_kt: Number(dKt.toFixed(2)),
          diem_kn: Number(dKn.toFixed(2)),
          diem_tb: Number(dTb.toFixed(2)),
          tong_phieu: g.tong_phieu
        };
      });
    }

    // Sort by dgcRankMetric
    if (dgcRankMetric === 'avg') {
      fullList.sort((a, b) => b.diem_tb - a.diem_tb || b.tong_phieu - a.tong_phieu);
    } else if (dgcRankMetric === 'kt') {
      fullList.sort((a, b) => b.diem_kt - a.diem_kt || b.diem_tb - a.diem_tb);
    } else if (dgcRankMetric === 'kn') {
      fullList.sort((a, b) => b.diem_kn - a.diem_kn || b.diem_tb - a.diem_tb);
    } else if (dgcRankMetric === 'votes') {
      fullList.sort((a, b) => b.tong_phieu - a.tong_phieu || b.diem_tb - a.diem_tb);
    }

    const totalCount = fullList.length;
    let limit = totalCount;
    if (dgcTopLimit !== 'all') {
      const parsedLim = parseInt(dgcTopLimit, 10);
      if (!isNaN(parsedLim) && parsedLim > 0) limit = parsedLim;
    }
    const displayList = fullList.slice(0, limit);

    if (badgeElem) {
      badgeElem.textContent = 'Top ' + displayList.length + ' / ' + totalCount + ' mục';
    }

    const labels = displayList.map(item => item.label);
    const dataKt = displayList.map(item => item.diem_kt);
    const dataKn = displayList.map(item => item.diem_kn);
    const dataAvg = displayList.map(item => item.diem_tb);
    const dataVotes = displayList.map(item => item.tong_phieu);

    const ctx = canvas.getContext('2d');
    dgcCharts.comparison = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [
          {
            type: 'line',
            label: '1. Cải thiện Kiến thức',
            data: dataKt,
            borderColor: '#0284C7',
            backgroundColor: '#0284C7',
            borderWidth: 2.8,
            pointRadius: 4.5,
            pointHoverRadius: 7,
            pointBackgroundColor: '#FFFFFF',
            pointBorderColor: '#0284C7',
            pointBorderWidth: 2.3,
            pointStyle: 'circle',
            tension: 0.28,
            yAxisID: 'y',
            order: 1,
            clip: false
          },
          {
            type: 'line',
            label: '2. Cải thiện Kỹ năng',
            data: dataKn,
            borderColor: '#059669',
            backgroundColor: '#059669',
            borderWidth: 2.8,
            pointRadius: 4.8,
            pointHoverRadius: 7,
            pointBackgroundColor: '#FFFFFF',
            pointBorderColor: '#059669',
            pointBorderWidth: 2.3,
            pointStyle: 'triangle',
            tension: 0.28,
            yAxisID: 'y',
            order: 2,
            clip: false
          },
          {
            type: 'line',
            label: 'Điểm ĐGC TB',
            data: dataAvg,
            borderColor: '#8C1D40',
            backgroundColor: '#8C1D40',
            borderWidth: 2.4,
            borderDash: [5, 4],
            pointRadius: 4.5,
            pointHoverRadius: 7,
            pointBackgroundColor: '#FFFFFF',
            pointBorderColor: '#8C1D40',
            pointBorderWidth: 2.2,
            pointStyle: 'rectRot',
            tension: 0.28,
            yAxisID: 'y',
            order: 3,
            clip: false
          },
          {
            type: 'bar',
            label: 'Số phiếu khảo sát',
            data: dataVotes,
            backgroundColor: makeAgChartGradient('rgba(2, 132, 199, 0.34)', 'rgba(2, 132, 199, 0.08)'),
            borderColor: 'rgba(2, 132, 199, 0.55)',
            borderWidth: 1,
            borderRadius: { topLeft: 6, topRight: 6 },
            maxBarThickness: 28,
            yAxisID: 'y1',
            order: 10
          }
        ]
      },
      options: {
        devicePixelRatio: getAgChartDpr(),
        responsive: true,
        maintainAspectRatio: false,
        layout: { padding: { top: 14, right: 10, left: 4 } },
        interaction: {
          mode: 'index',
          intersect: false
        },
        plugins: {
          legend: {
            position: 'top',
            labels: {
              usePointStyle: true,
              boxWidth: 12,
              padding: 10,
              font: { family: 'Plus Jakarta Sans', size: 10.5, weight: '700' }
            }
          },
          agBenchmark: {
            value: 4.5,
            label: 'Ngưỡng Xuất sắc (4.50)',
            color: 'rgba(140, 29, 64, 0.55)',
            pillBg: 'rgba(255, 241, 242, 0.94)',
            textColor: '#8C1D40',
            scaleId: 'y'
          },
          tooltip: getAgExecutiveTooltipBase({
            callbacks: {
              title: function (items) {
                if (!items || items.length === 0) return '';
                const idx = items[0].dataIndex;
                const it = displayList[idx];
                return it ? (it.label + (it.subLabel ? ' - ' + it.subLabel : '')) : '';
              },
              label: function (context) {
                if (context.dataset.yAxisID === 'y1') {
                  return context.dataset.label + ': ' + context.parsed.y.toLocaleString('vi-VN') + ' phiếu';
                }
                return context.dataset.label + ': ' + context.parsed.y.toFixed(2) + ' / 5.0';
              }
            }
          })
        },
        scales: {
          x: {
            border: { display: false },
            ticks: {
              maxRotation: 45,
              minRotation: 30,
              font: { family: 'Plus Jakarta Sans', size: 9.5, weight: '600' },
              color: '#334155'
            },
            grid: { display: false }
          },
          y: {
            type: 'linear',
            position: 'left',
            min: 3.0,
            max: 5.05,
            border: { display: false, dash: [4, 4] },
            ticks: {
              stepSize: 0.25,
              font: { family: 'Plus Jakarta Sans', size: 10, weight: '600' },
              color: '#334155',
              callback: function (v) { return v > 5.01 ? '' : v.toFixed(2); }
            },
            title: {
              display: true,
              text: 'Điểm đánh giá (1.0 - 5.0)',
              font: { family: 'Plus Jakarta Sans', size: 10.5, weight: '700' },
              color: '#64748B'
            },
            grid: { color: 'rgba(203, 213, 225, 0.55)' }
          },
          y1: {
            type: 'linear',
            position: 'right',
            min: 0,
            border: { display: false },
            grid: { display: false },
            ticks: {
              font: { family: 'Plus Jakarta Sans', size: 10, weight: '600' },
              color: '#0284C7',
              callback: function (v) { return v.toLocaleString('vi-VN'); }
            },
            title: {
              display: true,
              text: 'Số phiếu khảo sát',
              font: { family: 'Plus Jakarta Sans', size: 10.5, weight: '700' },
              color: '#0284C7'
            }
          }
        }
      },
      plugins: [agChartCrosshairPlugin, agChartBenchmarkPlugin]
    });
  }

  function updateDgcFormatStats() {
    const container = document.getElementById('dgcFormatBreakdownStats');
    if (!container) return;

    const stats = {
      'Trực tiếp': { classes: 0, votes: 0 },
      'Trực tuyến': { classes: 0, votes: 0 },
      'Trực tiếp kết hợp Trực tuyến': { classes: 0, votes: 0 }
    };

    filteredDgcItems.forEach(item => {
      const f = item.hinh_thuc_hoc || 'Trực tiếp';
      if (!stats[f]) stats[f] = { classes: 0, votes: 0 };
      stats[f].classes += 1;
      stats[f].votes += (item.tong_phieu || 0);
    });

    const totVotes = filteredDgcItems.reduce((acc, c) => acc + (c.tong_phieu || 0), 0);

    const keys = ['Trực tiếp', 'Trực tuyến', 'Trực tiếp kết hợp Trực tuyến'];
    let html = '';
    keys.forEach(k => {
      const d = stats[k] || { classes: 0, votes: 0 };
      const pct = totVotes > 0 ? ((d.votes / totVotes) * 100).toFixed(1) : '0.0';
      html += '<div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px dashed #E2E8F0; padding-bottom: 2px;">' +
        '<span style="color: #475569; font-weight: 600;">' + k + ':</span>' +
        '<span style="font-weight: 700; color: #1E293B;">' + d.votes.toLocaleString('vi-VN') + ' phiếu <span style="font-size: 0.72rem; color: #64748B;">(' + pct + '% - ' + d.classes + ' lớp)</span></span>' +
        '</div>';
    });
    container.innerHTML = html;
  }

  function renderDgcTable() {
    const tbody = document.getElementById('dgcClassesTableBody');
    if (!tbody) return;

    if (filteredDgcItems.length === 0) {
      tbody.innerHTML = '<tr><td colspan="11" style="text-align: center; padding: 2rem; color: var(--text-muted); font-style: italic;">Không tìm thấy lớp học nào phù hợp với bộ lọc hiện tại.</td></tr>';
      return;
    }

    let rowsHtml = '';
    filteredDgcItems.forEach((item, idx) => {
      const dKt = item.diem_kt ? item.diem_kt.toFixed(2) : '0.00';
      const dKn = item.diem_kn ? item.diem_kn.toFixed(2) : '0.00';
      const dTb = item.diem_tb ? item.diem_tb.toFixed(2) : '0.00';
      const posRate = item.ty_le_tich_cuc_tb !== undefined ? item.ty_le_tich_cuc_tb.toFixed(1) : (item.ty_le_tich_cuc ? item.ty_le_tich_cuc.toFixed(1) : '0.0');

      let fmtBadgeClass = 'badge-success';
      if (item.hinh_thuc_hoc === 'Trực tuyến') fmtBadgeClass = 'badge-info';
      if (item.hinh_thuc_hoc === 'Trực tiếp kết hợp Trực tuyến') fmtBadgeClass = 'badge-warning';

      const dateStr = (item.ngay_bd_raw || item.ngay_bd || '') + (item.ngay_kt_raw ? ' - ' + item.ngay_kt_raw : '');

      rowsHtml += '<tr>' +
        '<td style="text-align: center; font-weight: 600; color: var(--text-muted);">' + (idx + 1) + '</td>' +
        '<td>' +
        '<strong style="color: var(--brand-primary); font-size: 0.85rem;">' + (item.ma_lop || '') + '</strong>' +
        '<div style="font-size: 0.75rem; color: #64748B; margin-top: 2px;">' + (item.ten_ct_full || item.chuong_trinh || '') + '</div>' +
        '</td>' +
        '<td style="text-align: center;"><span class="badge ' + fmtBadgeClass + '" style="font-size: 0.72rem; display: inline-block; line-height: 1.25; text-align: center;">' + (item.hinh_thuc_hoc === 'Trực tiếp kết hợp Trực tuyến' ? 'Trực tiếp<br>kết hợp Trực tuyến' : (item.hinh_thuc_hoc || 'Trực tiếp')) + '</span></td>' +
        '<td style="text-align: center; font-size: 0.78rem; color: #475569;">' + dateStr + '</td>' +
        '<td style="font-size: 0.8rem; color: #334155;">' + (item.cbql || '—') + '</td>' +
        '<td style="text-align: center; font-weight: 700;">' + (item.tong_phieu || 0).toLocaleString('vi-VN') + '</td>' +
        '<td style="text-align: center; font-weight: 700; color: #0284C7;">' + dKt + '</td>' +
        '<td style="text-align: center; font-weight: 700; color: #059669;">' + dKn + '</td>' +
        '<td style="text-align: center; font-weight: 800; color: var(--brand-primary);">' + dTb + '</td>' +
        '<td style="text-align: center;"><span style="color: #0F5132; font-weight: 700; background: #ECFDF5; padding: 2px 6px; border-radius: 4px; font-size: 0.75rem;">' + posRate + '%</span></td>' +
        '<td style="text-align: center;">' +
        '<button type="button" class="btn btn-sm" onclick="window.openDgcClassModal(' + item.id + ')" style="padding: 2px 8px; font-size: 0.75rem; background: #F1F5F9; color: var(--brand-primary); border: 1px solid #CBD5E1; border-radius: 4px; font-weight: 700; cursor: pointer;" title="Xem chi tiết phân bố tự đánh giá">' +
        '<i class="fa-solid fa-eye"></i> Xem' +
        '</button>' +
        '</td>' +
        '</tr>';
    });

    tbody.innerHTML = rowsHtml;
  }

  // --- DGC DETAIL MODAL ---
  window.openDgcClassModal = function (id) {
    const item = allDgcItems.find(c => c.id === id);
    if (!item) return;

    const modal = document.getElementById('dgcDetailModal');
    if (!modal) return;

    const classCodeElem = document.getElementById('modalDgcClassCode');
    const classNameElem = document.getElementById('modalDgcClassName');
    if (classCodeElem) classCodeElem.textContent = item.ma_lop || 'Chưa rõ';
    if (classNameElem) classNameElem.textContent = item.ten_ct_full || item.chuong_trinh || 'Chương trình đào tạo';

    // Populate Info Grid
    const infoGrid = document.getElementById('modalDgcInfoGrid');
    if (infoGrid) {
      const partRate = (item.hv_thuc_te > 0 && item.tong_phieu > 0)
        ? ((item.tong_phieu / item.hv_thuc_te) * 100).toFixed(1) + '%'
        : '100.0%';

      infoGrid.innerHTML = `
        <div class="modal-info-item">
          <span class="modal-info-label">Chương trình đào tạo:</span>
          <span class="modal-info-val"><strong>${item.chuong_trinh || '—'}</strong> (${item.ten_ct_full || ''})</span>
        </div>
        <div class="modal-info-item">
          <span class="modal-info-label">Hình thức học:</span>
          <span class="modal-info-val">${(typeof getReportFormatBadge === 'function') ? getReportFormatBadge(item.hinh_thuc_hoc || 'Trực tiếp') : ('<span class="badge badge-info">' + (item.hinh_thuc_hoc || 'Trực tiếp') + '</span>')}</span>
        </div>
        <div class="modal-info-item">
          <span class="modal-info-label">Thời gian tổ chức:</span>
          <span class="modal-info-val">${(item.ngay_bd_raw || item.ngay_bd || '—')} đến ${(item.ngay_kt_raw || item.ngay_kt || '—')}</span>
        </div>
        <div class="modal-info-item">
          <span class="modal-info-label">Cán bộ quản lý lớp:</span>
          <span class="modal-info-val"><strong>${item.cbql || '—'}</strong></span>
        </div>
        <div class="modal-info-item">
          <span class="modal-info-label">Địa điểm tổ chức:</span>
          <span class="modal-info-val">${item.dia_diem || 'Trường ĐTCB Agribank'}</span>
        </div>
        <div class="modal-info-item">
          <span class="modal-info-label">Học viên thực tế:</span>
          <span class="modal-info-val">${item.hv_thuc_te ? item.hv_thuc_te.toLocaleString('vi-VN') + ' học viên' : '—'}</span>
        </div>
        <div class="modal-info-item">
          <span class="modal-info-label">Số phiếu phản hồi:</span>
          <span class="modal-info-val"><strong style="color: var(--brand-primary);">${(item.tong_phieu || 0).toLocaleString('vi-VN')}</strong> phiếu</span>
        </div>
        <div class="modal-info-item">
          <span class="modal-info-label">Tỷ lệ tham gia khảo sát:</span>
          <span class="modal-info-val"><span class="badge badge-success">${partRate}</span></span>
        </div>
      `;
    }

    // Populate Criteria Breakdown Content
    const critContent = document.getElementById('modalDgcCriteriaContent');
    if (critContent) {
      const renderCritBox = (title, icon, color, c5, c4, c3, c2, c1, score, posRate, totVotes) => {
        const p5 = totVotes ? ((c5 / totVotes) * 100).toFixed(1) : '0.0';
        const p4 = totVotes ? ((c4 / totVotes) * 100).toFixed(1) : '0.0';
        const p3 = totVotes ? ((c3 / totVotes) * 100).toFixed(1) : '0.0';
        const p2 = totVotes ? ((c2 / totVotes) * 100).toFixed(1) : '0.0';
        const p1 = totVotes ? ((c1 / totVotes) * 100).toFixed(1) : '0.0';

        return '<div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 1rem;">' +
          '<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem; flex-wrap: wrap; gap: 0.5rem;">' +
          '<div style="display: flex; align-items: center; gap: 0.5rem;">' +
          '<i class="' + icon + '" style="color: ' + color + '; font-size: 1.1rem;"></i>' +
          '<strong style="font-size: 0.95rem; color: #1E293B;">' + title + '</strong>' +
          '</div>' +
          '<div style="display: flex; align-items: center; gap: 0.75rem;">' +
          '<span style="font-size: 0.8rem; font-weight: 700; color: #0F5132; background: #ECFDF5; padding: 2px 8px; border-radius: 4px;">Tích cực: ' + posRate + '%</span>' +
          '<span style="font-size: 1.1rem; font-weight: 800; color: ' + color + ';">' + (score ? score.toFixed(2) : '0.00') + ' <span style="font-size: 0.75rem; font-weight: 600; color: #64748B;">/ 5.0</span></span>' +
          '</div>' +
          '</div>' +
          // 5-level stacked bar visual
          '<div style="height: 14px; display: flex; border-radius: 4px; overflow: hidden; background: #E2E8F0; margin-bottom: 0.75rem;">' +
          '<div style="width: ' + p5 + '%; background: #0F5132;" title="Rất rõ rệt: ' + c5 + ' (' + p5 + '%)"></div>' +
          '<div style="width: ' + p4 + '%; background: #22C55E;" title="Rõ rệt: ' + c4 + ' (' + p4 + '%)"></div>' +
          '<div style="width: ' + p3 + '%; background: #EAB308;" title="Khá: ' + c3 + ' (' + p3 + '%)"></div>' +
          '<div style="width: ' + p2 + '%; background: #F97316;" title="Ít: ' + c2 + ' (' + p2 + '%)"></div>' +
          '<div style="width: ' + p1 + '%; background: #EF4444;" title="Rất ít: ' + c1 + ' (' + p1 + '%)"></div>' +
          '</div>' +
          // 5 stats pill row
          '<div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 0.5rem; text-align: center; font-size: 0.75rem;">' +
          '<div style="background: white; border: 1px solid #E2E8F0; padding: 4px; border-radius: 4px;">' +
          '<div style="color: #0F5132; font-weight: 700;">5 - Rất rõ rệt</div>' +
          '<div style="font-weight: 800;">' + c5 + ' <span style="font-size: 0.68rem; font-weight: 600; color: #64748B;">(' + p5 + '%)</span></div>' +
          '</div>' +
          '<div style="background: white; border: 1px solid #E2E8F0; padding: 4px; border-radius: 4px;">' +
          '<div style="color: #22C55E; font-weight: 700;">4 - Rõ rệt</div>' +
          '<div style="font-weight: 800;">' + c4 + ' <span style="font-size: 0.68rem; font-weight: 600; color: #64748B;">(' + p4 + '%)</span></div>' +
          '</div>' +
          '<div style="background: white; border: 1px solid #E2E8F0; padding: 4px; border-radius: 4px;">' +
          '<div style="color: #EAB308; font-weight: 700;">3 - Khá</div>' +
          '<div style="font-weight: 800;">' + c3 + ' <span style="font-size: 0.68rem; font-weight: 600; color: #64748B;">(' + p3 + '%)</span></div>' +
          '</div>' +
          '<div style="background: white; border: 1px solid #E2E8F0; padding: 4px; border-radius: 4px;">' +
          '<div style="color: #F97316; font-weight: 700;">2 - Ít</div>' +
          '<div style="font-weight: 800;">' + c2 + ' <span style="font-size: 0.68rem; font-weight: 600; color: #64748B;">(' + p2 + '%)</span></div>' +
          '</div>' +
          '<div style="background: white; border: 1px solid #E2E8F0; padding: 4px; border-radius: 4px;">' +
          '<div style="color: #EF4444; font-weight: 700;">1 - Rất ít</div>' +
          '<div style="font-weight: 800;">' + c1 + ' <span style="font-size: 0.68rem; font-weight: 600; color: #64748B;">(' + p1 + '%)</span></div>' +
          '</div>' +
          '</div>' +
          '</div>';
      };

      critContent.innerHTML =
        renderCritBox('Tiêu chí 1: Mức độ cải thiện kiến thức chuyên môn', 'fa-solid fa-brain', '#0284C7', item.c5_kt, item.c4_kt, item.c3_kt, item.c2_kt, item.c1_kt, item.diem_kt, item.ty_le_tich_cuc_kt, item.tong_phieu_kt) +
        renderCritBox('Tiêu chí 2: Mức độ cải thiện kỹ năng làm việc', 'fa-solid fa-screwdriver-wrench', '#059669', item.c5_kn, item.c4_kn, item.c3_kn, item.c2_kn, item.c1_kn, item.diem_kn, item.ty_le_tich_cuc_kn, item.tong_phieu_kn);
    }

    modal.classList.add('active');
  };

  window.closeDgcModal = function (e) {
    if (e && e.preventDefault) e.preventDefault();
    const modal = document.getElementById('dgcDetailModal');
    if (modal) modal.classList.remove('active');
  };

  window.closeDgcModalOnOverlay = function (e) {
    if (e.target && e.target.id === 'dgcDetailModal') {
      window.closeDgcModal(e);
    }
  };

  // Export functions
  function exportDgcToCsv() {
    if (!filteredDgcItems || filteredDgcItems.length === 0) {
      if (typeof showToast === 'function') showToast('Không có dữ liệu để xuất CSV', 'warning');
      return;
    }

    const headers = [
      'STT',
      'Mã Lớp',
      'Mã Chương Trình',
      'Tên Chương Trình',
      'Hình Thức',
      'Ngày Bắt Đầu',
      'Ngày Kết Thúc',
      'Cán Bộ Quản Lý',
      'Địa Điểm',
      'Học Viên Thực Tế',
      'Tổng Phiếu Khảo Sát',
      'Điểm Cải Thiện Kiến Thức (5.0)',
      'Tỷ Lệ Tích Cực KT (%)',
      'Điểm Cải Thiện Kỹ Năng (5.0)',
      'Tỷ Lệ Tích Cực KN (%)',
      'Điểm Đánh Giá Chung TB (5.0)',
      'Tỷ Lệ Tích Cực Chung (%)',
      'KT Mức 5', 'KT Mức 4', 'KT Mức 3', 'KT Mức 2', 'KT Mức 1',
      'KN Mức 5', 'KN Mức 4', 'KN Mức 3', 'KN Mức 2', 'KN Mức 1'
    ];

    const escapeCsv = (str) => {
      const val = str === null || str === undefined ? '' : String(str);
      if (val.includes(',') || val.includes('"') || val.includes('\n')) {
        return '"' + val.replace(/"/g, '""') + '"';
      }
      return val;
    };

    const rows = filteredDgcItems.map((item, idx) => [
      idx + 1,
      escapeCsv(item.ma_lop),
      escapeCsv(item.chuong_trinh),
      escapeCsv(item.ten_ct_full),
      escapeCsv(item.hinh_thuc_hoc),
      escapeCsv(item.ngay_bd_raw || item.ngay_bd),
      escapeCsv(item.ngay_kt_raw || item.ngay_kt),
      escapeCsv(item.cbql),
      escapeCsv(item.dia_diem),
      item.hv_thuc_te || 0,
      item.tong_phieu || 0,
      item.diem_kt || 0,
      item.ty_le_tich_cuc_kt || 0,
      item.diem_kn || 0,
      item.ty_le_tich_cuc_kn || 0,
      item.diem_tb || 0,
      item.ty_le_tich_cuc_tb || 0,
      item.c5_kt || 0, item.c4_kt || 0, item.c3_kt || 0, item.c2_kt || 0, item.c1_kt || 0,
      item.c5_kn || 0, item.c4_kn || 0, item.c3_kn || 0, item.c2_kn || 0, item.c1_kn || 0
    ]);

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(r => r.join(','))].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Danh_sach_Danh_gia_chung_Agribank_${getTodayGMT7Str()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    if (typeof showToast === 'function') {
      showToast('Đã xuất thành công file CSV Danh sách Đánh giá chung (' + filteredDgcItems.length + ' lớp)', 'success');
    }
  }

  function exportDgcToExcel() {
    if (!filteredDgcItems || filteredDgcItems.length === 0) {
      if (typeof showToast === 'function') showToast('Không có dữ liệu để xuất Excel', 'warning');
      return;
    }

    if (typeof XLSX !== 'undefined') {
      try {
        const dataForSheet = filteredDgcItems.map((item, idx) => ({
          'STT': idx + 1,
          'Mã Lớp': item.ma_lop,
          'Mã Chương Trình': item.chuong_trinh,
          'Tên Chương Trình': item.ten_ct_full,
          'Hình Thức Học': item.hinh_thuc_hoc,
          'Ngày Bắt Đầu': item.ngay_bd_raw || item.ngay_bd,
          'Ngày Kết Thúc': item.ngay_kt_raw || item.ngay_kt,
          'Cán Bộ Quản Lý': item.cbql,
          'Địa Điểm': item.dia_diem,
          'Học Viên Thực Tế': item.hv_thuc_te || 0,
          'Tổng Phiếu Khảo Sát': item.tong_phieu || 0,
          'Điểm Cải Thiện Kiến Thức': item.diem_kt || 0,
          'Tỷ Lệ Tích Cực KT (%)': item.ty_le_tich_cuc_kt || 0,
          'Điểm Cải Thiện Kỹ Năng': item.diem_kn || 0,
          'Tỷ Lệ Tích Cực KN (%)': item.ty_le_tich_cuc_kn || 0,
          'Điểm Đánh Giá Chung TB': item.diem_tb || 0,
          'Tỷ Lệ Tích Cực Chung (%)': item.ty_le_tich_cuc_tb || 0,
          'KT Mức 5': item.c5_kt || 0,
          'KT Mức 4': item.c4_kt || 0,
          'KT Mức 3': item.c3_kt || 0,
          'KT Mức 2': item.c2_kt || 0,
          'KT Mức 1': item.c1_kt || 0,
          'KN Mức 5': item.c5_kn || 0,
          'KN Mức 4': item.c4_kn || 0,
          'KN Mức 3': item.c3_kn || 0,
          'KN Mức 2': item.c2_kn || 0,
          'KN Mức 1': item.c1_kn || 0
        }));

        const ws = XLSX.utils.json_to_sheet(dataForSheet);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "DanhGiaChung");
        XLSX.writeFile(wb, `Bao_cao_Danh_gia_chung_Agribank_${getTodayGMT7Str()}.xlsx`);

        if (typeof showToast === 'function') {
          showToast('Đã xuất thành công báo cáo Excel Đánh giá chung (' + filteredDgcItems.length + ' lớp)', 'success');
        }
        return;
      } catch (err) {
        console.warn("SheetJS export failed, falling back to CSV:", err);
      }
    }
    exportDgcToCsv();
  }

  // Google Sheet Sync for DGC
  async function syncDgcGoogleSheetData(sheetUrl, options = {}) {
    if (isDgcSyncing) return;
    isDgcSyncing = true;
    const isSilent = Boolean(options.silent);

    const btnSync = document.getElementById('btnSyncDgcGoogleSheet');
    if (btnSync) {
      btnSync.disabled = true;
      btnSync.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Đang đồng bộ...';
    }

    try {
      const targetUrl = sheetUrl || getDefaultDgcUrl();
      const csvUrl = getGoogleSheetCsvExportUrl(targetUrl);
      const fetchUrl = `${csvUrl}${csvUrl.includes('?') ? '&' : '?'}_t=${Date.now()}`;

      const res = await fetch(fetchUrl, { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const csvText = await res.text();
      const parsedData = parseDgcCsvToObjects(csvText);

      if (parsedData && parsedData.length > 0) {
        allDgcItems = parsedData;
        window.allDgcItems = allDgcItems;
        normalizeAllModuleData();
        try {
          localStorage.setItem(STORAGE_KEY_DGC_DATA, JSON.stringify(parsedData));
        } catch (stErr) {
          console.warn("Could not save DGC to localStorage:", stErr);
        }

        populateDgcFilterDropdowns();
        applyDgcFilters();
        refreshActiveReportViews();

        if (!isSilent && typeof showToast === 'function') {
          showToast(`Đồng bộ thành công ${allDgcItems.length} lớp học từ Sheet ĐGC!`, 'success');
        }
      } else {
        throw new Error('Dữ liệu trả về rỗng hoặc không đúng định dạng');
      }
    } catch (err) {
      console.error("DGC Google Sheet Sync Error:", err);
      if (!isSilent && typeof showToast === 'function') {
        showToast('Không thể đồng bộ Google Sheet ĐGC: ' + (err.message || 'Lỗi mạng'), 'error');
      }
    } finally {
      isDgcSyncing = false;
      if (btnSync) {
        btnSync.disabled = false;
        btnSync.innerHTML = '<i class="fa-solid fa-cloud-arrow-down"></i> Đồng bộ GG Sheet';
      }
    }
  }

  function parseDgcCsvToObjects(csvText) {
    const rawRows = parseCsvToRows(csvText);
    if (!rawRows || rawRows.length < 2) return [];

    let headerIdx = -1;
    for (let i = 0; i < Math.min(rawRows.length, 5); i++) {
      const r = rawRows[i].map(c => (c || '').toLowerCase());
      if (r.some(c => c.includes('chương trình') || c.includes('mã lớp'))) {
        headerIdx = i;
        break;
      }
    }
    if (headerIdx === -1) headerIdx = 0;

    const dataRows = rawRows.slice(headerIdx + 1);
    const items = [];

    dataRows.forEach((row, idx) => {
      const chuongTrinh = (row[0] || '').trim();
      let maLop = (row[1] || '').trim();
      if (!chuongTrinh && !maLop) return;

      // Clean single space typo e.g. "MHHM/ 26-01" -> "MHHM/26-01"
      maLop = maLop.replace(/\/ +/g, '/');

      const hinhThucHoc = (row[2] || 'Trực tiếp').trim();
      const ngayBdRaw = (row[3] || '').trim();
      const ngayKtRaw = (row[4] || '').trim();

      const c5_kt = parseInt(row[5], 10) || 0;
      const c4_kt = parseInt(row[6], 10) || 0;
      const c3_kt = parseInt(row[7], 10) || 0;
      const c2_kt = parseInt(row[8], 10) || 0;
      const c1_kt = parseInt(row[9], 10) || 0;

      const c5_kn = parseInt(row[10], 10) || 0;
      const c4_kn = parseInt(row[11], 10) || 0;
      const c3_kn = parseInt(row[12], 10) || 0;
      const c2_kn = parseInt(row[13], 10) || 0;
      const c1_kn = parseInt(row[14], 10) || 0;

      const tong_phieu_kt = parseInt(row[15], 10) || (c5_kt + c4_kt + c3_kt + c2_kt + c1_kt);
      const tong_phieu_kn = parseInt(row[16], 10) || (c5_kn + c4_kn + c3_kn + c2_kn + c1_kn);

      if (tong_phieu_kt === 0 && tong_phieu_kn === 0) return;

      const diem_kt = tong_phieu_kt > 0 ? (5 * c5_kt + 4 * c4_kt + 3 * c3_kt + 2 * c2_kt + 1 * c1_kt) / tong_phieu_kt : 0;
      const ty_le_tich_cuc_kt = tong_phieu_kt > 0 ? ((c5_kt + c4_kt) / tong_phieu_kt) * 100 : 0;

      const diem_kn = tong_phieu_kn > 0 ? (5 * c5_kn + 4 * c4_kn + 3 * c3_kn + 2 * c2_kn + 1 * c1_kn) / tong_phieu_kn : 0;
      const ty_le_tich_cuc_kn = tong_phieu_kn > 0 ? ((c5_kn + c4_kn) / tong_phieu_kn) * 100 : 0;

      const tong_phieu = Math.max(tong_phieu_kt, tong_phieu_kn);
      const diem_tb = (diem_kt + diem_kn) / 2;
      const ty_le_tich_cuc_tb = (ty_le_tich_cuc_kt + ty_le_tich_cuc_kn) / 2;

      let tenCtFull = chuongTrinh;
      let cbql = '';
      let diaDiem = '';
      let hvThucTe = 0;

      if (typeof allClasses !== 'undefined' && Array.isArray(allClasses)) {
        const f = allClasses.find(x => x.ma_lop === maLop);
        if (f) {
          if (f.ten_ct) tenCtFull = f.ten_ct;
          if (f.can_bo_ql || f.cbql) cbql = f.can_bo_ql || f.cbql;
          if (f.dia_diem) diaDiem = f.dia_diem;
          if (f.hv_thuc_te) hvThucTe = Number(f.hv_thuc_te) || 0;
        }
      }

      items.push({
        id: idx + 1,
        chuong_trinh: chuongTrinh,
        ma_lop: maLop,
        ten_ct_full: tenCtFull,
        hinh_thuc_hoc: hinhThucHoc,
        ngay_bd_raw: ngayBdRaw,
        ngay_kt_raw: ngayKtRaw,
        ngay_bd: parseDateStrISO(ngayBdRaw),
        ngay_kt: parseDateStrISO(ngayKtRaw),
        c5_kt, c4_kt, c3_kt, c2_kt, c1_kt,
        tong_phieu_kt,
        diem_kt: Number(diem_kt.toFixed(2)),
        ty_le_tich_cuc_kt: Number(ty_le_tich_cuc_kt.toFixed(1)),
        c5_kn, c4_kn, c3_kn, c2_kn, c1_kn,
        tong_phieu_kn,
        diem_kn: Number(diem_kn.toFixed(2)),
        ty_le_tich_cuc_kn: Number(ty_le_tich_cuc_kn.toFixed(1)),
        tong_phieu,
        diem_tb: Number(diem_tb.toFixed(2)),
        ty_le_tich_cuc_tb: Number(ty_le_tich_cuc_tb.toFixed(1)),
        cbql,
        dia_diem: diaDiem,
        hv_thuc_te: hvThucTe
      });
    });

    return items;
  }
  // End of DGC Module

  // ==========================================
  // ==========================================
  // GENERAL REPORT (BAO CAO CHUNG) MODULE LOGIC
  // Smart Training Management Dashboard System - Agribank
  // ==========================================

  window.reportState = window.reportState || {
    mode: 'class', // 'class' | 'program' | 'time'
    selectedClass: '',
    selectedProgram: '',
    previousProgram: '', // Stores program code when drilling down to a class
    classSearch: '',
    classFormat: '',
    classCbql: '',
    programSearch: '',
    programTime: '',
    programFormat: '',
    compareMetric: 'all',
    currentClassData: null,
    currentProgramData: null,
    currentTimeData: null,
    timeGranularity: 'quarter', // 'month' | 'quarter' | 'year'
    timeYear: '2026',
    timePeriod: 'all',
    timeDateFrom: '',
    timeDateTo: '',
    timeProgram: '',
    timeFormat: '',
    timeLocation: '',
    timeUnit: '',
    timeQualityMode: 'raw', // 'raw' | 'norm'
    timeRatingDistModule: 'all', // 'all' | 'nddt' | 'ppht' | 'csvc'
    timeGvCompareMode: 'lecturer', // 'lecturer' | 'unit'
    timeGvRankMetric: 'gpa', // 'gpa' | 'classes' | 'hours'
    timeGvTopLimit: '15', // '10' | '15' | '20' | '30' | 'all'
    timeLocCompareMode: 'location', // 'location' | 'program'
    timeDrilldownPeriod: null,
    pphtFormatFilter: 'all', // 'all' | 'direct' | 'hybrid'
    nddtFormatFilter: 'all'
  };
  var reportState = window.reportState;

  window.reportCharts = window.reportCharts || {
    programComparison: null,
    classAttendanceGauge: null,
    programAttendanceGauge: null,
    nddtStacked: null,
    pphtStacked: null,
    csvcLocation: null,
    gvComparison: null,
    dgcKtChart: null,
    dgcKnChart: null,
    timeVolumeTrend: null,
    timeFormatComposition: null,
    timeQualityTrend: null,
    timeRatingDistribution: null,
    timeFormatComparison: null,
    timeGvAnalytics: null,
    timeLocation: null
  };
  var reportCharts = window.reportCharts;

  // Safe data getters with fallbacks
  function getRepClasses() {
    if (typeof state !== 'undefined' && Array.isArray(state.classes) && state.classes.length > 0) return state.classes;
    if (typeof allClasses !== 'undefined' && Array.isArray(allClasses) && allClasses.length > 0) return allClasses;
    if (typeof RAW_CLASSES_DATA !== 'undefined' && Array.isArray(RAW_CLASSES_DATA)) return RAW_CLASSES_DATA;
    if (typeof RAW_DATA !== 'undefined' && Array.isArray(RAW_DATA)) return RAW_DATA;
    return [];
  }

  function getRepNddt() {
    let listNew = [];
    if (typeof nddtNewItems !== 'undefined' && Array.isArray(nddtNewItems) && nddtNewItems.length > 0) {
      listNew = nddtNewItems;
    } else if (typeof RAW_NDDT_DATA !== 'undefined' && Array.isArray(RAW_NDDT_DATA)) {
      listNew = RAW_NDDT_DATA;
    }

    let listOld = [];
    if (typeof nddtOldItems !== 'undefined' && Array.isArray(nddtOldItems) && nddtOldItems.length > 0) {
      listOld = nddtOldItems;
    } else if (typeof RAW_NDDT_OLD_DATA !== 'undefined' && Array.isArray(RAW_NDDT_OLD_DATA)) {
      listOld = RAW_NDDT_OLD_DATA;
    }

    const taggedNew = listNew.map(x => ({ ...x, _template: 'new' }));
    const taggedOld = listOld.map(x => ({ ...x, _template: 'old' }));

    return [...taggedNew, ...taggedOld];
  }

  function getRepPphtdt() {
    if (typeof allPphtdtItems !== 'undefined' && Array.isArray(allPphtdtItems) && allPphtdtItems.length > 0) return allPphtdtItems;
    if (typeof state !== 'undefined' && Array.isArray(state.pphtdtData) && state.pphtdtData.length > 0) return state.pphtdtData;
    if (typeof RAW_PPHTDT_DATA !== 'undefined' && Array.isArray(RAW_PPHTDT_DATA)) return RAW_PPHTDT_DATA;
    return [];
  }

  function getRepCsvc() {
    if (typeof allCsvcItems !== 'undefined' && Array.isArray(allCsvcItems) && allCsvcItems.length > 0) return allCsvcItems;
    if (typeof state !== 'undefined' && Array.isArray(state.csvcData) && state.csvcData.length > 0) return state.csvcData;
    if (typeof RAW_CSVC_DATA !== 'undefined' && Array.isArray(RAW_CSVC_DATA)) return RAW_CSVC_DATA;
    return [];
  }

  function getRepGv() {
    if (typeof allGvItems !== 'undefined' && Array.isArray(allGvItems) && allGvItems.length > 0) return allGvItems;
    if (typeof state !== 'undefined' && Array.isArray(state.gvData) && state.gvData.length > 0) return state.gvData;
    if (typeof RAW_GV_DATA !== 'undefined' && Array.isArray(RAW_GV_DATA)) return RAW_GV_DATA;
    return [];
  }

  function getRepDgc() {
    if (typeof allDgcItems !== 'undefined' && Array.isArray(allDgcItems) && allDgcItems.length > 0) return allDgcItems;
    if (typeof state !== 'undefined' && Array.isArray(state.dgcData) && state.dgcData.length > 0) return state.dgcData;
    if (typeof RAW_DGC_DATA !== 'undefined' && Array.isArray(RAW_DGC_DATA)) return RAW_DGC_DATA;
    return [];
  }

  // Normalization Helpers (normalizeReportClassKey is defined above before initApp)

  function normalizeReportProgramKey(str) {
    if (!str) return '';
    return str.replace(/[\s\-_/.,]/g, '').toUpperCase();
  }

  function normalizeContentKey(str) {
    if (!str) return '';
    return str.toLowerCase().replace(/[\r\n\t\s]+/g, ' ').trim();
  }

  // Date Formatting Helper: dd/mm/yyyy
  function formatVnDate(dateVal) {
    if (!dateVal) return '';
    const str = String(dateVal).trim();
    if (!str) return '';
    if (/^\d{2}\/\d{2}\/\d{4}$/.test(str)) {
      return str;
    }
    const isoMatch = str.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
    if (isoMatch) {
      const y = isoMatch[1];
      const m = isoMatch[2].padStart(2, '0');
      const d = isoMatch[3].padStart(2, '0');
      return `${d}/${m}/${y}`;
    }
    const parsed = new Date(str);
    if (!isNaN(parsed.getTime())) {
      const d = String(parsed.getDate()).padStart(2, '0');
      const m = String(parsed.getMonth() + 1).padStart(2, '0');
      const y = parsed.getFullYear();
      return `${d}/${m}/${y}`;
    }
    return str;
  }
  window.formatVnDate = formatVnDate;

  // Date Range Helper: Ngày bắt đầu - Ngày kết thúc (dd/mm/yyyy - dd/mm/yyyy)
  function formatReportDateRange(startVal, endVal, fallback) {
    const s = formatVnDate(startVal);
    const e = formatVnDate(endVal);
    if (s && e) {
      return s + ' - ' + e;
    }
    if (s) {
      return s + ' - ' + s;
    }
    if (e) {
      return e + ' - ' + e;
    }
    return fallback !== undefined ? fallback : '—';
  }
  window.formatReportDateRange = formatReportDateRange;

  function getCohortType(fmt) {
    const f = (fmt || '').toLowerCase().trim();
    if (f.includes('tuyến') || f.includes('online') || f.includes('kết hợp') || f.includes('zoom') || f.includes('polycom') || f.includes('hybrid')) {
      return 'online';
    }
    return 'direct';
  }
  window.getCohortType = getCohortType;

  // Format Helper per Project Rules:
  // "Hiển thị theo dữ liệu gốc tại bảng dữ liệu data (hinh_thuc_hoc / hinh_thuc_dt);
  // riêng trường hợp lớp học có cả phần trực tuyến và trực tiếp cùng mã lớp thì dòng trực tuyến
  // được tự động suy diễn gộp tên thành 'Trực tiếp kết hợp Trực tuyến'."
  function getDisplayFormat(item, siblingList) {
    if (!item) return 'Trực tiếp';
    const rawFmt = (item.hinh_thuc_hoc || item.hinh_thuc_dt || item.format || 'Trực tiếp').trim();
    const isOnline = rawFmt.toLowerCase().includes('tuyến') || rawFmt.toLowerCase().includes('online') || rawFmt.toLowerCase().includes('polycom');
    if (!isOnline) {
      if (rawFmt.toLowerCase().includes('kết hợp')) return 'Trực tiếp kết hợp Trực tuyến';
      return rawFmt || 'Trực tiếp';
    }
    // Check if there is a direct sibling with same class code
    const normCode = normalizeReportClassKey(item.ma_lop);
    const pool = siblingList || getRepClasses();
    const hasDirectSibling = Array.isArray(pool) && pool.some(c => {
      if (normalizeReportClassKey(c.ma_lop) !== normCode) return false;
      const f = (c.hinh_thuc_hoc || c.hinh_thuc_dt || '').toLowerCase();
      return f.includes('tiếp') && !f.includes('tuyến') && !f.includes('kết hợp');
    });
    if (hasDirectSibling) {
      return 'Trực tiếp kết hợp Trực tuyến';
    }
    return rawFmt;
  }

  function getReportFormatBadge(formatOrObj) {
    let text = '';
    if (typeof formatOrObj === 'string') {
      text = formatOrObj;
    } else if (formatOrObj) {
      text = getDisplayFormat(formatOrObj);
    }
    text = (text || 'Trực tiếp').trim();
    const lower = text.toLowerCase();
    if (lower.includes('kết hợp') || (lower.includes('tiếp') && lower.includes('tuyến')) || lower.includes('hybrid')) {
      return '<span class="badge-format-hybrid"><i class="fa-solid fa-shapes"></i> TRỰC TIẾP<br>KẾT HỢP TRỰC TUYẾN</span>';
    } else if (lower.includes('tuyến') || lower.includes('online') || lower.includes('polycom') || lower.includes('zoom')) {
      return '<span class="badge-format-online"><i class="fa-solid fa-desktop"></i> TRỰC TUYẾN</span>';
    } else {
      return '<span class="badge-format-direct"><i class="fa-solid fa-user-group"></i> TRỰC TIẾP</span>';
    }
  }
  window.getReportFormatBadge = getReportFormatBadge;

  // Lecturer Teaching Hours Deduplication Helper:
  // Key: Class Code + Lecturer Name + Content Key
  function getLecturerDeduplicatedHours(gvList) {
    if (!Array.isArray(gvList) || gvList.length === 0) return 0;
    const seen = new Map();
    gvList.forEach(g => {
      if (!g) return;
      const ml = (g.ma_lop || '').trim().toUpperCase();
      const gv = (g.ma_gv || g.ten_gv || g.name || '').trim().toLowerCase();
      const content = normalizeContentKey(g.noi_dung_giang || g.mon || '');
      const key = ml + '__' + gv + '__' + (content || 'default');
      const hours = Number(g.so_tiet || g.hours) || 0;
      if (!seen.has(key)) {
        seen.set(key, hours);
      }
    });
    let total = 0;
    seen.forEach(h => total += h);
    return total;
  }

  // Get distinct classes list for dropdown (Merged by class code, no duplicates)
  function getAllReportClassList() {
    const primary = getRepClasses();
    const map = new Map();

    const registerClass = (item) => {
      if (!item || !item.ma_lop) return;
      const ml = item.ma_lop.trim();
      const normKey = normalizeReportClassKey(ml);
      if (!normKey) return;

      const rawFmt = (item.hinh_thuc_hoc || item.hinh_thuc_dt || 'Trực tiếp').trim();
      const cType = getCohortType(rawFmt);
      const hvKh = Number(item.so_hv_kh || item.hv_kh) || 0;
      const hvTt = Number(item.hv_thuc_te) || 0;

      if (!map.has(normKey)) {
        map.set(normKey, {
          uniqueKey: ml,
          ma_lop: ml,
          ma_ct: item.ma_ct || ml.split('/')[0] || '',
          ten_ct: item.ten_ct || item.ten_lop || ml,
          rawFormat: rawFmt,
          hinh_thuc_hoc: rawFmt,
          hasDirect: cType === 'direct',
          hasOnline: cType === 'online',
          cbql: item.cbql || item.can_bo_ql || '',
          ngay_bd: item.ngay_bd || '',
          ngay_kt: item.ngay_kt || '',
          dia_diem: item.dia_diem || '',
          so_hv_kh: hvKh,
          hv_thuc_te: hvTt
        });
      } else {
        const ex = map.get(normKey);
        if (cType === 'direct') ex.hasDirect = true;
        if (cType === 'online') ex.hasOnline = true;
        ex.so_hv_kh += hvKh;
        ex.hv_thuc_te += hvTt;
        if (item.dia_diem && !ex.dia_diem.includes(item.dia_diem)) {
          ex.dia_diem = ex.dia_diem ? (ex.dia_diem + ' • ' + item.dia_diem) : item.dia_diem;
        }
        if (!ex.cbql && (item.cbql || item.can_bo_ql)) {
          ex.cbql = item.cbql || item.can_bo_ql;
        }
        if (!ex.ten_ct && (item.ten_ct || item.ten_lop)) {
          ex.ten_ct = item.ten_ct || item.ten_lop;
        }
      }
    };

    if (Array.isArray(primary)) {
      primary.forEach(c => {
        if (c.is_class !== false && c.ma_lop) registerClass(c);
      });
    }

    // Also scan evaluation sheets for classes that might be missing in class sheet
    const scanEval = (list) => {
      if (!Array.isArray(list)) return;
      list.forEach(i => {
        if (i && i.ma_lop && i.ma_lop.trim()) {
          const norm = normalizeReportClassKey(i.ma_lop);
          if (!norm) return;
          if (!map.has(norm)) {
            registerClass({
              ma_lop: i.ma_lop,
              ma_ct: i.chuong_trinh || i.ma_ct || i.ma_lop.split('/')[0],
              ten_ct: i.ten_ct_full || i.ten_ct || i.ma_lop,
              hinh_thuc_hoc: i.hinh_thuc_hoc || 'Trực tiếp',
              cbql: i.cbql || '',
              ngay_bd: i.ngay_bd || i.ngay_bd_raw || '',
              ngay_kt: i.ngay_kt || i.ngay_kt_raw || '',
              dia_diem: i.dia_diem || '',
              hv_thuc_te: Number(i.tong_phieu || i.so_phieu) || 0
            });
          } else {
            const ex = map.get(norm);
            const rawFmt = (i.hinh_thuc_hoc || '').trim();
            const cType = getCohortType(rawFmt);
            if (cType === 'direct') ex.hasDirect = true;
            if (cType === 'online') ex.hasOnline = true;
            if (!ex.ngay_bd && (i.ngay_bd || i.ngay_bd_raw)) ex.ngay_bd = i.ngay_bd || i.ngay_bd_raw;
            if (!ex.ngay_kt && (i.ngay_kt || i.ngay_kt_raw)) ex.ngay_kt = i.ngay_kt || i.ngay_kt_raw;
            if (!ex.dia_diem && i.dia_diem) ex.dia_diem = i.dia_diem;
            if (!ex.cbql && i.cbql) ex.cbql = i.cbql;
            if ((!ex.ten_ct || ex.ten_ct === ex.ma_lop) && i.ten_ct_full) ex.ten_ct = i.ten_ct_full;
          }
        }
      });
    };
    scanEval(getRepPphtdt());
    scanEval(getRepNddt());
    if (typeof RAW_NDDT_OLD_DATA !== 'undefined' && Array.isArray(RAW_NDDT_OLD_DATA)) scanEval(RAW_NDDT_OLD_DATA);
    scanEval(getRepCsvc());
    scanEval(getRepGv());
    scanEval(getRepDgc());

    // Resolve unified format according to project rule:
    // If a class has both direct and online cohorts, format is 'Trực tiếp kết hợp Trực tuyến'
    const allItems = Array.from(map.values());
    allItems.forEach(item => {
      if (item.hasDirect && item.hasOnline) {
        item.hinh_thuc_hoc = 'Trực tiếp kết hợp Trực tuyến';
      } else if (item.hasOnline) {
        item.hinh_thuc_hoc = 'Trực tuyến';
      } else {
        item.hinh_thuc_hoc = 'Trực tiếp';
      }
    });

    return allItems.sort((a, b) => a.ma_lop.localeCompare(b.ma_lop));
  }

  // Get distinct programs list for dropdown
  function getAllReportProgramList() {
    const progMap = new Map();

    const register = (code, full) => {
      const c = (code || '').trim();
      const f = (full || '').trim();
      if (!c) return;
      const normKey = normalizeReportProgramKey(c);
      if (!progMap.has(normKey)) {
        progMap.set(normKey, { code: c, name: f || c });
      } else {
        const ex = progMap.get(normKey);
        if (f && f !== ex.name && (!ex.name || ex.name === ex.code)) {
          ex.name = f;
        }
      }
    };

    const clsList = getRepClasses();
    if (Array.isArray(clsList)) {
      clsList.forEach(c => {
        const code = c.ma_ct || c.chuong_trinh;
        const name = c.ten_ct;
        if (code) register(code, name);
      });
    }

    const checkList = (list) => {
      if (!Array.isArray(list)) return;
      list.forEach(i => {
        if (i && (i.chuong_trinh || i.ma_ct)) {
          register(i.chuong_trinh || i.ma_ct, i.ten_ct_full || i.ten_ct);
        }
      });
    };
    checkList(getRepNddt());
    if (typeof RAW_NDDT_OLD_DATA !== 'undefined' && Array.isArray(RAW_NDDT_OLD_DATA)) checkList(RAW_NDDT_OLD_DATA);
    checkList(getRepPphtdt());
    checkList(getRepCsvc());
    checkList(getRepGv());
    checkList(getRepDgc());

    return Array.from(progMap.values()).sort((a, b) => a.code.localeCompare(b.code));
  }

  // Helper to normalize class code spacing (e.g. 'QHTĐV/26-03 HP1' -> 'QHTĐV/26-03-HP1')
  function normalizeClassCode(c) {
    if (!c) return '';
    return c.toString().trim().replace(/\s*-\s*/g, '-').replace(/\s+/g, '-');
  }

  // Helper to normalize lecturer key for strict deduplication
  function normalizeLecturerKey(name) {
    if (!name) return '';
    let clean = name.toString().trim().toLowerCase();
    // Strip common academic/honorific titles (TS., ThS., PGS.TS., GS., etc.)
    clean = clean.replace(/^(pgs\.?\s*ts\.?|gs\.?\s*ts\.?|ths\.?|ts\.?|pgs\.?|gs\.?)\s+/i, '');
    return clean.replace(/\s+/g, ' ').trim();
  }

  // Helper to find all classes belonging to a program
  function findClassesForProgram(programCode) {
    const norm = normalizeReportProgramKey(programCode);
    const classMap = new Map();

    // 1. From class sheet (primary truth)
    const rawClasses = getRepClasses();
    const officialClassMap = new Map();
    const officialCanonicalMap = new Map();
    if (Array.isArray(rawClasses)) {
      rawClasses.forEach(c => {
        if (!c.ma_lop) return;
        const normClass = normalizeReportClassKey(c.ma_lop);
        const progKey = normalizeReportProgramKey(c.ma_ct || c.ma_chuong_trinh || c.ma_lop.split('/')[0]);
        officialClassMap.set(normClass, progKey);
        officialCanonicalMap.set(normClass, c.ma_lop.trim());

        if (progKey === norm && c.ma_lop.trim()) {
          const ml = c.ma_lop.trim();
          const rawFmt = (c.hinh_thuc_hoc || c.hinh_thuc_dt || 'Trực tiếp').trim();
          const cType = getCohortType(rawFmt);
          const k = normClass + '__' + cType;
          if (!classMap.has(k)) {
            classMap.set(k, {
              ma_lop: ml,
              ma_ct: c.ma_ct || programCode,
              ten_ct: c.ten_ct || '',
              hinh_thuc_hoc: rawFmt,
              ngay_bd: c.ngay_bd || '',
              ngay_kt: c.ngay_kt || '',
              dia_diem: c.dia_diem || '',
              cbql: c.cbql || c.can_bo_ql || '',
              hv_kh: Number(c.so_hv_kh || c.hv_kh) || 0,
              hv_thuc_te: Number(c.hv_thuc_te) || 0
            });
          }
        }
      });
    }

    // 2. From evaluation sheets (PPHT, NDDT, CSVC, DGC)
    const scanEval = (list) => {
      if (!Array.isArray(list)) return;
      list.forEach(i => {
        if (!i || !i.ma_lop || !i.ma_lop.trim()) return;
        const normClass = normalizeReportClassKey(i.ma_lop);
        let assignedProg = officialClassMap.get(normClass);
        if (!assignedProg) {
          assignedProg = normalizeReportProgramKey(i.chuong_trinh || i.ma_ct || i.ma_lop.split('/')[0]);
        }
        // ONLY include if assignedProg strictly matches this program
        if (assignedProg === norm) {
          const canonicalCode = officialCanonicalMap.get(normClass) || i.ma_lop.trim();
          const rawFmt = (i.hinh_thuc_hoc || 'Trực tiếp').trim();
          const cType = getCohortType(rawFmt);
          const k = normClass + '__' + cType;
          if (!classMap.has(k)) {
            classMap.set(k, {
              ma_lop: canonicalCode,
              ma_ct: programCode,
              ten_ct: i.ten_ct_full || i.ten_ct || '',
              hinh_thuc_hoc: rawFmt,
              ngay_bd: i.ngay_bd || i.ngay_bd_raw || '',
              ngay_kt: i.ngay_kt || i.ngay_kt_raw || '',
              dia_diem: i.dia_diem || '',
              cbql: i.cbql || '',
              hv_kh: 0,
              hv_thuc_te: Number(i.tong_phieu || i.so_phieu) || 0
            });
          } else {
            const ex = classMap.get(k);
            if (!ex.cbql && i.cbql) ex.cbql = i.cbql;
            if (!ex.dia_diem && i.dia_diem) ex.dia_diem = i.dia_diem;
            if (!ex.ngay_bd && (i.ngay_bd || i.ngay_bd_raw)) ex.ngay_bd = i.ngay_bd || i.ngay_bd_raw;
            if (!ex.ngay_kt && (i.ngay_kt || i.ngay_kt_raw)) ex.ngay_kt = i.ngay_kt || i.ngay_kt_raw;
          }
        }
      });
    };
    scanEval(getRepPphtdt());
    scanEval(getRepNddt());
    if (typeof RAW_NDDT_OLD_DATA !== 'undefined' && Array.isArray(RAW_NDDT_OLD_DATA)) scanEval(RAW_NDDT_OLD_DATA);
    scanEval(getRepCsvc());
    scanEval(getRepDgc());

    return Array.from(classMap.values());
  }



  // --- HELPER TO AGGREGATE NDDT ITEMS ---
  function aggregateNddtList(items, label) {
    if (!Array.isArray(items) || items.length === 0) return null;
    let c1_4 = 0, c1_3 = 0, c1_2 = 0, c1_1 = 0, c1_n = 0;
    let c2_4 = 0, c2_3 = 0, c2_2 = 0, c2_1 = 0, c2_n = 0;
    let c3_4 = 0, c3_3 = 0, c3_2 = 0, c3_1 = 0, c3_n = 0;
    let totalVotes = 0;
    let oldCount = 0;
    let newCount = 0;

    items.forEach(n => {
      const v = Number(n.tong_phieu || n.so_phieu) || 0;
      totalVotes += v;
      if (n._template === 'old') {
        oldCount += (v || 1);
      } else {
        newCount += (v || 1);
      }

      const n4_1 = Number(n.c1_4) || 0, n3_1 = Number(n.c1_3) || 0, n2_1 = Number(n.c1_2) || 0, n1_1 = Number(n.c1_1) || 0;
      c1_4 += n4_1; c1_3 += n3_1; c1_2 += n2_1; c1_1 += n1_1;
      c1_n += Number(n.c1_n) || (n4_1 + n3_1 + n2_1 + n1_1);

      const n4_2 = Number(n.c2_4) || 0, n3_2 = Number(n.c2_3) || 0, n2_2 = Number(n.c2_2) || 0, n1_2 = Number(n.c2_1) || 0;
      c2_4 += n4_2; c2_3 += n3_2; c2_2 += n2_2; c2_1 += n1_2;
      c2_n += Number(n.c2_n) || (n4_2 + n3_2 + n2_2 + n1_2);

      const n4_3 = Number(n.c3_4) || 0, n3_3 = Number(n.c3_3) || 0, n2_3 = Number(n.c3_2) || 0, n1_3 = Number(n.c3_1) || 0;
      c3_4 += n4_3; c3_3 += n3_3; c3_2 += n2_3; c3_1 += n1_3;
      c3_n += Number(n.c3_n) || (n4_3 + n3_3 + n2_3 + n1_3);
    });

    const isOld = oldCount > newCount;
    const c1Name = isOld ? '1. Đáp ứng mong muốn' : '1. Phù hợp vị trí CV';
    const c2Name = isOld ? '2. Liên quan công việc' : '2. Thực tiễn';
    const c3Name = isOld ? '3. Ứng dụng thực tế' : '3. Áp dụng kiến thức';

    const c1_score = c1_n > 0 ? Number(((c1_4 * 4 + c1_3 * 3 + c1_2 * 2 + c1_1) / c1_n).toFixed(2)) : 0;
    const c1_pos = c1_n > 0 ? Number((((c1_4 + c1_3) / c1_n) * 100).toFixed(1)) : 0;
    const c2_score = c2_n > 0 ? Number(((c2_4 * 4 + c2_3 * 3 + c2_2 * 2 + c2_1) / c2_n).toFixed(2)) : 0;
    const c2_pos = c2_n > 0 ? Number((((c2_4 + c2_3) / c2_n) * 100).toFixed(1)) : 0;
    const c3_score = c3_n > 0 ? Number(((c3_4 * 4 + c3_3 * 3 + c3_2 * 2 + c3_1) / c3_n).toFixed(2)) : 0;
    const c3_pos = c3_n > 0 ? Number((((c3_4 + c3_3) / c3_n) * 100).toFixed(1)) : 0;

    const totCriteria = c1_n + c2_n + c3_n;
    const sumN4 = c1_4 + c2_4 + c3_4;
    const sumN3 = c1_3 + c2_3 + c3_3;
    const sumN2 = c1_2 + c2_2 + c3_2;
    const sumN1 = c1_1 + c2_1 + c3_1;

    const overallScore = totCriteria > 0 ? Number(((sumN4 * 4 + sumN3 * 3 + sumN2 * 2 + sumN1) / totCriteria).toFixed(2)) : 0;
    const overallPos = totCriteria > 0 ? Number((((sumN4 + sumN3) / totCriteria) * 100).toFixed(1)) : 0;
    const maxVotes = totalVotes || Math.max(c1_n, c2_n, c3_n);

    return {
      label: label || '',
      template: isOld ? 'old' : 'new',
      isOldTemplate: isOld,
      votes: maxVotes,
      score: overallScore,
      posRate: overallPos,
      c1: { name: c1Name, rawName: isOld ? 'Đáp ứng mong muốn' : 'Phù hợp vị trí CV', score: c1_score, posRate: c1_pos, n4: c1_4, n3: c1_3, n2: c1_2, n1: c1_1, total: c1_n },
      c2: { name: c2Name, rawName: isOld ? 'Liên quan công việc' : 'Thực tiễn', score: c2_score, posRate: c2_pos, n4: c2_4, n3: c2_3, n2: c2_2, n1: c2_1, total: c2_n },
      c3: { name: c3Name, rawName: isOld ? 'Ứng dụng thực tế' : 'Áp dụng kiến thức', score: c3_score, posRate: c3_pos, n4: c3_4, n3: c3_3, n2: c3_2, n1: c3_1, total: c3_n },
      subtotal: {
        n4: sumN4, n3: sumN3, n2: sumN2, n1: sumN1, total: totCriteria, score: overallScore, posRate: overallPos
      }
    };
  }

  // --- HELPER TO AGGREGATE LECTURER ITEMS WITH COHORT SPLIT & STRICT DEDUPLICATION ---
  function aggregateLecturerList(matches, isProgram) {
    if (!Array.isArray(matches) || matches.length === 0) {
      return {
        lecturers: [],
        totalHours: 0,
        totalVotes: 0,
        avgKtcm: 0,
        avgKnsp: 0,
        avgTdtp: 0,
        avgTb: 0
      };
    }

    const gvDedupMap = new Map();
    matches.forEach(g => {
      if (!g) return;
      const rawName = (g.ten_gv || g.name || 'Chưa rõ').trim();
      const gvKey = (typeof normalizeLecturerKey === 'function')
        ? normalizeLecturerKey(rawName)
        : rawName.toLowerCase().replace(/^(pgs\.?\s*ts\.?|gs\.?\s*ts\.?|ths\.?|ts\.?|pgs\.?|gs\.?)\s+/i, '').replace(/\s+/g, ' ').trim();
      if (!gvKey) return;

      const normMl = normalizeReportClassKey(g.ma_lop || '');
      const normContent = normalizeContentKey(g.noi_dung_giang || g.mon || '');
      const unitKey = isProgram ? (normMl + '__' + (normContent || 'chung')) : (normContent || 'chung');
      const hours = Number(g.so_tiet) || 0;
      const vKtcm = Number(g.tong_phieu_ktcm) || Number(g.tong_phieu) || 0;
      const vKnsp = Number(g.tong_phieu_knsp) || Number(g.tong_phieu) || 0;
      const vTdtp = Number(g.tong_phieu_tdtp) || Number(g.tong_phieu) || 0;
      const vTb = Number(g.tong_phieu) || Math.max(vKtcm, vKnsp, vTdtp);
      const hasRawKtcm = g.c5_ktcm !== undefined && (Number(g.c5_ktcm) || Number(g.c4_ktcm) || Number(g.c3_ktcm) || Number(g.c2_ktcm) || Number(g.c1_ktcm));
      const ptsKtcm = hasRawKtcm
        ? (5 * (Number(g.c5_ktcm) || 0) + 4 * (Number(g.c4_ktcm) || 0) + 3 * (Number(g.c3_ktcm) || 0) + 2 * (Number(g.c2_ktcm) || 0) + 1 * (Number(g.c1_ktcm) || 0))
        : ((Number(g.diem_ktcm) || 0) * vKtcm);
      const hasRawKnsp = g.c5_knsp !== undefined && (Number(g.c5_knsp) || Number(g.c4_knsp) || Number(g.c3_knsp) || Number(g.c2_knsp) || Number(g.c1_knsp));
      const ptsKnsp = hasRawKnsp
        ? (5 * (Number(g.c5_knsp) || 0) + 4 * (Number(g.c4_knsp) || 0) + 3 * (Number(g.c3_knsp) || 0) + 2 * (Number(g.c2_knsp) || 0) + 1 * (Number(g.c1_knsp) || 0))
        : ((Number(g.diem_knsp) || 0) * vKnsp);
      const hasRawTdtp = g.c5_tdtp !== undefined && (Number(g.c5_tdtp) || Number(g.c4_tdtp) || Number(g.c3_tdtp) || Number(g.c2_tdtp) || Number(g.c1_tdtp));
      const ptsTdtp = hasRawTdtp
        ? (5 * (Number(g.c5_tdtp) || 0) + 4 * (Number(g.c4_tdtp) || 0) + 3 * (Number(g.c3_tdtp) || 0) + 2 * (Number(g.c2_tdtp) || 0) + 1 * (Number(g.c1_tdtp) || 0))
        : ((Number(g.diem_tdtp) || 0) * vTdtp);

      if (!gvDedupMap.has(gvKey)) {
        const teachingUnits = new Map();
        if (hours > 0 || unitKey) teachingUnits.set(unitKey, hours);

        const classes = new Set();
        if (g.ma_lop) classes.add(normalizeReportClassKey(g.ma_lop));

        const contents = new Set();
        if (g.noi_dung_giang && g.noi_dung_giang.trim()) contents.add(g.noi_dung_giang.trim());
        else if (g.mon && g.mon.trim()) contents.add(g.mon.trim());

        const formats = new Set();
        if (g.hinh_thuc_hoc) formats.add(g.hinh_thuc_hoc);

        gvDedupMap.set(gvKey, {
          name: rawName,
          ten_gv: rawName,
          donVi: (g.don_vi || g.donVi || '').trim(),
          don_vi: (g.don_vi || g.donVi || '').trim(),
          teachingUnits: teachingUnits,
          classes: classes,
          contents: contents,
          formats: formats,
          votesKtcm: vKtcm,
          votesKnsp: vKnsp,
          votesTdtp: vTdtp,
          totalVotes: vTb,
          weightedKtcm: ptsKtcm,
          weightedKnsp: ptsKnsp,
          weightedTdtp: ptsTdtp,
          weightedTb: (Number(g.diem_tb) || 0) * vTb
        });
      } else {
        const ex = gvDedupMap.get(gvKey);
        if (rawName.length > ex.name.length || (!ex.name.includes('.') && rawName.includes('.'))) {
          ex.name = rawName;
          ex.ten_gv = rawName;
        }
        const curUnit = (g.don_vi || g.donVi || '').trim();
        if (curUnit && (!ex.donVi || ex.donVi === 'Chưa rõ' || (ex.donVi === 'Trường ĐTCB' && curUnit !== 'Trường ĐTCB'))) {
          ex.donVi = curUnit;
          ex.don_vi = curUnit;
        }
        if (g.ma_lop) ex.classes.add(normalizeReportClassKey(g.ma_lop));
        if (g.noi_dung_giang && g.noi_dung_giang.trim()) ex.contents.add(g.noi_dung_giang.trim());
        else if (g.mon && g.mon.trim()) ex.contents.add(g.mon.trim());
        if (g.hinh_thuc_hoc) ex.formats.add(g.hinh_thuc_hoc);

        if (!ex.teachingUnits.has(unitKey)) {
          ex.teachingUnits.set(unitKey, hours);
        } else {
          const curH = ex.teachingUnits.get(unitKey);
          if (hours > curH) ex.teachingUnits.set(unitKey, hours);
        }

        ex.votesKtcm += vKtcm;
        ex.votesKnsp += vKnsp;
        ex.votesTdtp += vTdtp;
        ex.totalVotes += vTb;
        ex.weightedKtcm += ptsKtcm;
        ex.weightedKnsp += ptsKnsp;
        ex.weightedTdtp += ptsTdtp;
        ex.weightedTb += (Number(g.diem_tb) || 0) * vTb;
      }
    });

    const lecturers = Array.from(gvDedupMap.values()).map(g => {
      let totHours = 0;
      g.teachingUnits.forEach(h => { totHours += h; });

      const rawKtcm = g.votesKtcm > 0 ? g.weightedKtcm / g.votesKtcm : 0;
      const rawKnsp = g.votesKnsp > 0 ? g.weightedKnsp / g.votesKnsp : 0;
      const rawTdtp = g.votesTdtp > 0 ? g.weightedTdtp / g.votesTdtp : 0;
      const sKtcm = g.votesKtcm > 0 ? Number(rawKtcm.toFixed(2)) : 0;
      const sKnsp = g.votesKnsp > 0 ? Number(rawKnsp.toFixed(2)) : 0;
      const sTdtp = g.votesTdtp > 0 ? Number(rawTdtp.toFixed(2)) : 0;
      let sTb = 0;
      let validC = 0, sumRaw = 0;
      if (rawKtcm > 0) { sumRaw += rawKtcm; validC++; }
      if (rawKnsp > 0) { sumRaw += rawKnsp; validC++; }
      if (rawTdtp > 0) { sumRaw += rawTdtp; validC++; }
      if (validC > 0) {
        sTb = Number((sumRaw / validC).toFixed(2));
      } else if (g.totalVotes > 0) {
        sTb = Number((g.weightedTb / g.totalVotes).toFixed(2));
      }

      const hasDirect = g.formats.has('Trực tiếp') || g.formats.has('trực tiếp');
      const hasOnline = g.formats.has('Trực tuyến') || g.formats.has('Trực tiếp kết hợp Trực tuyến') || g.formats.has('polycom');
      const format = (hasDirect && hasOnline) ? 'Trực tiếp kết hợp Trực tuyến' : (Array.from(g.formats)[0] || 'Trực tiếp');

      return {
        name: g.name,
        ten_gv: g.name,
        donVi: g.donVi || 'Trường ĐTCB',
        don_vi: g.donVi || 'Trường ĐTCB',
        noi_dung_giang: Array.from(g.contents).join('; ') || 'Toàn khóa',
        totalHours: totHours,
        so_tiet: totHours,
        classesCount: g.classes.size || 1,
        totalVotes: g.totalVotes,
        tong_phieu: g.totalVotes,
        diem_ktcm: sKtcm,
        diem_knsp: sKnsp,
        diem_tdtp: sTdtp,
        diem_tb: sTb,
        format: format
      };
    }).sort((a, b) => (b.diem_tb - a.diem_tb) || (b.totalVotes - a.totalVotes) || (b.totalHours - a.totalHours));

    let totCohortHours = 0;
    const cohortTeachingUnits = new Map();
    matches.forEach(g => {
      const rawName = (g.ten_gv || g.name || 'Chưa rõ').trim();
      const gvKey = (typeof normalizeLecturerKey === 'function') ? normalizeLecturerKey(rawName) : rawName.toLowerCase();
      const normMl = normalizeReportClassKey(g.ma_lop || '');
      const normContent = normalizeContentKey(g.noi_dung_giang || g.mon || '');
      const unitKey = gvKey + '__' + (isProgram ? (normMl + '__' + normContent) : normContent);
      const hours = Number(g.so_tiet) || 0;
      if (!cohortTeachingUnits.has(unitKey)) {
        cohortTeachingUnits.set(unitKey, hours);
      } else {
        cohortTeachingUnits.set(unitKey, Math.max(cohortTeachingUnits.get(unitKey), hours));
      }
    });
    cohortTeachingUnits.forEach(h => { totCohortHours += h; });

    const totCohortVotes = lecturers.reduce((sum, g) => sum + g.totalVotes, 0);
    const sumWeightedKtcm = lecturers.reduce((sum, g) => sum + g.diem_ktcm * g.totalVotes, 0);
    const sumWeightedKnsp = lecturers.reduce((sum, g) => sum + g.diem_knsp * g.totalVotes, 0);
    const sumWeightedTdtp = lecturers.reduce((sum, g) => sum + g.diem_tdtp * g.totalVotes, 0);

    const avgKtcm = totCohortVotes > 0 ? Number((sumWeightedKtcm / totCohortVotes).toFixed(2)) : 0;
    const avgKnsp = totCohortVotes > 0 ? Number((sumWeightedKnsp / totCohortVotes).toFixed(2)) : 0;
    const avgTdtp = totCohortVotes > 0 ? Number((sumWeightedTdtp / totCohortVotes).toFixed(2)) : 0;
    let avgTb = 0;
    if (avgKtcm > 0 && avgKnsp > 0 && avgTdtp > 0) {
      avgTb = Number(((avgKtcm + avgKnsp + avgTdtp) / 3).toFixed(2));
    } else if (totCohortVotes > 0) {
      const sumWeightedTb = lecturers.reduce((sum, g) => sum + g.diem_tb * g.totalVotes, 0);
      avgTb = Number((sumWeightedTb / totCohortVotes).toFixed(2));
    }

    return {
      lecturers: lecturers,
      totalHours: totCohortHours,
      totalVotes: totCohortVotes,
      avgKtcm: avgKtcm,
      avgKnsp: avgKnsp,
      avgTdtp: avgTdtp,
      avgTb: avgTb
    };
  }

  /**
   * Aggregate GV evaluation records by Unit / Partner with strict hour deduplication.
   */
  function aggregateGvUnitList(matches) {
    if (!Array.isArray(matches) || matches.length === 0) return [];
    const unitMap = new Map();

    matches.forEach(g => {
      if (!g) return;
      const unitName = (g.don_vi || g.donVi || 'Khác / Chưa rõ').trim() || 'Khác / Chưa rõ';
      const rawName = (g.ten_gv || g.name || 'Chưa rõ').trim();
      const gvKey = (typeof normalizeLecturerKey === 'function')
        ? normalizeLecturerKey(rawName)
        : rawName.toLowerCase();
      const normMl = normalizeReportClassKey(g.ma_lop || '');
      const normContent = normalizeContentKey(g.noi_dung_giang || g.mon || '');
      const unitHourKey = gvKey + '__' + normMl + '__' + (normContent || 'chung');
      const hours = Number(g.so_tiet) || 0;

      if (!unitMap.has(unitName)) {
        unitMap.set(unitName, {
          unit: unitName,
          teachingUnits: new Map(),
          lecturers: new Set(),
          classes: new Set(),
          v1: 0, s1: 0,
          v2: 0, s2: 0,
          v3: 0, s3: 0,
          vTb: 0, sTb: 0
        });
      }

      const u = unitMap.get(unitName);
      if (gvKey) u.lecturers.add(gvKey);
      if (normMl) u.classes.add(normMl);

      if (!u.teachingUnits.has(unitHourKey) || u.teachingUnits.get(unitHourKey) < hours) {
        u.teachingUnits.set(unitHourKey, hours);
      }

      const v1 = Number(g.tong_phieu_ktcm) || 0;
      const v2 = Number(g.tong_phieu_knsp) || 0;
      const v3 = Number(g.tong_phieu_tdtp) || 0;
      const vTb = Number(g.tong_phieu) || Math.max(v1, v2, v3);
      const hasRaw1 = g.c5_ktcm !== undefined && (Number(g.c5_ktcm) || Number(g.c4_ktcm) || Number(g.c3_ktcm) || Number(g.c2_ktcm) || Number(g.c1_ktcm));
      const hasRaw2 = g.c5_knsp !== undefined && (Number(g.c5_knsp) || Number(g.c4_knsp) || Number(g.c3_knsp) || Number(g.c2_knsp) || Number(g.c1_knsp));
      const hasRaw3 = g.c5_tdtp !== undefined && (Number(g.c5_tdtp) || Number(g.c4_tdtp) || Number(g.c3_tdtp) || Number(g.c2_tdtp) || Number(g.c1_tdtp));
      if (v1 > 0 && (hasRaw1 || Number(g.diem_ktcm) > 0)) {
        u.v1 += v1;
        u.s1 += hasRaw1 ? (5*(Number(g.c5_ktcm)||0) + 4*(Number(g.c4_ktcm)||0) + 3*(Number(g.c3_ktcm)||0) + 2*(Number(g.c2_ktcm)||0) + 1*(Number(g.c1_ktcm)||0)) : (Number(g.diem_ktcm) * v1);
      }
      if (v2 > 0 && (hasRaw2 || Number(g.diem_knsp) > 0)) {
        u.v2 += v2;
        u.s2 += hasRaw2 ? (5*(Number(g.c5_knsp)||0) + 4*(Number(g.c4_knsp)||0) + 3*(Number(g.c3_knsp)||0) + 2*(Number(g.c2_knsp)||0) + 1*(Number(g.c1_knsp)||0)) : (Number(g.diem_knsp) * v2);
      }
      if (v3 > 0 && (hasRaw3 || Number(g.diem_tdtp) > 0)) {
        u.v3 += v3;
        u.s3 += hasRaw3 ? (5*(Number(g.c5_tdtp)||0) + 4*(Number(g.c4_tdtp)||0) + 3*(Number(g.c3_tdtp)||0) + 2*(Number(g.c2_tdtp)||0) + 1*(Number(g.c1_tdtp)||0)) : (Number(g.diem_tdtp) * v3);
      }
      if (vTb > 0 && Number(g.diem_tb) > 0) { u.vTb += vTb; u.sTb += Number(g.diem_tb) * vTb; }
    });

    return Array.from(unitMap.values()).map(u => {
      let totHours = 0;
      u.teachingUnits.forEach(h => { totHours += h; });
      const rawSc1 = u.v1 > 0 ? u.s1 / u.v1 : 0;
      const rawSc2 = u.v2 > 0 ? u.s2 / u.v2 : 0;
      const rawSc3 = u.v3 > 0 ? u.s3 / u.v3 : 0;
      const sc1 = u.v1 > 0 ? Number(rawSc1.toFixed(2)) : 0;
      const sc2 = u.v2 > 0 ? Number(rawSc2.toFixed(2)) : 0;
      const sc3 = u.v3 > 0 ? Number(rawSc3.toFixed(2)) : 0;
      let cSum = 0; let cCount = 0;
      if (rawSc1 > 0) { cSum += rawSc1; cCount++; }
      if (rawSc2 > 0) { cSum += rawSc2; cCount++; }
      if (rawSc3 > 0) { cSum += rawSc3; cCount++; }
      const scAll = cCount > 0 ? Number((cSum / cCount).toFixed(2)) : (u.vTb > 0 ? Number((u.sTb / u.vTb).toFixed(2)) : 0);

      return {
        name: u.unit,
        ten_gv: u.unit,
        donVi: u.unit,
        don_vi: u.unit,
        gvCount: u.lecturers.size,
        classesCount: u.classes.size || 1,
        totalHours: totHours,
        so_tiet: totHours,
        totalVotes: Math.max(u.v1, u.v2, u.v3, u.vTb),
        diem_ktcm: sc1,
        diem_knsp: sc2,
        diem_tdtp: sc3,
        diem_tb: scAll
      };
    });
  }

  /**
   * Sort and limit aggregated lecturer/unit evaluation records by active ranking metric.
   */
  function sortAndLimitGvEvaluationList(list, rankMetric, topLimit) {
    const items = Array.isArray(list) ? list.slice() : [];
    if (rankMetric === 'classes') {
      items.sort((a, b) => (b.classesCount - a.classesCount) || (b.totalHours - a.totalHours) || (b.diem_tb - a.diem_tb));
    } else if (rankMetric === 'hours') {
      items.sort((a, b) => (b.totalHours - a.totalHours) || (b.classesCount - a.classesCount) || (b.diem_tb - a.diem_tb));
    } else {
      items.sort((a, b) => (b.diem_tb - a.diem_tb) || (b.classesCount - a.classesCount) || (b.totalHours - a.totalHours));
    }

    const totalCount = items.length;
    let displayList = items;
    let isLimited = false;
    if (topLimit && topLimit !== 'all') {
      const limit = parseInt(topLimit, 10);
      if (!isNaN(limit) && limit > 0 && limit < totalCount) {
        displayList = items.slice(0, limit);
        isLimited = true;
      }
    }
    return { displayList, totalCount, isLimited };
  }

  /**
   * Attach idempotent horizontal mouse-drag scrolling to wide chart containers.
   */
  function enableHorizontalDragScroll(scrollOuter) {
    if (!scrollOuter || scrollOuter._hasDragScroll || typeof scrollOuter.addEventListener !== 'function') return;
    scrollOuter._hasDragScroll = true;
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    scrollOuter.addEventListener('mousedown', (e) => {
      isDown = true;
      startX = e.pageX - (scrollOuter.offsetLeft || 0);
      scrollLeft = scrollOuter.scrollLeft || 0;
    });
    scrollOuter.addEventListener('mouseleave', () => { isDown = false; });
    scrollOuter.addEventListener('mouseup', () => { isDown = false; });
    scrollOuter.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      if (typeof e.preventDefault === 'function') e.preventDefault();
      const x = e.pageX - (scrollOuter.offsetLeft || 0);
      scrollOuter.scrollLeft = scrollLeft - (x - startX) * 1.5;
    });
  }

  /**
   * Build the Chart.js configuration matching the Đánh giá giảng viên screen visual.
   */
  function buildGvEvaluationComboChartConfig(displayList, compareMode) {
    const labels = displayList.map(it => it.name || it.ten_gv || 'Chưa rõ');
    const ktcmData = displayList.map(it => (it.diem_ktcm > 0 ? Number(Number(it.diem_ktcm).toFixed(2)) : null));
    const knspData = displayList.map(it => (it.diem_knsp > 0 ? Number(Number(it.diem_knsp).toFixed(2)) : null));
    const tdtpData = displayList.map(it => (it.diem_tdtp > 0 ? Number(Number(it.diem_tdtp).toFixed(2)) : null));
    const hoursData = displayList.map(it => Number(it.totalHours || it.hours || 0));
    const classCountData = displayList.map(it => Number(it.classesCount || 0));

    const maxHours = Math.max(...hoursData, 10);
    const suggestedMaxHours = Math.max(Math.ceil(maxHours * 1.25), 20);
    const allScores = [...ktcmData, ...knspData, ...tdtpData].filter(v => v !== null && v > 0);
    const minScore = allScores.length > 0 && Math.min(...allScores) < 3.5
      ? Math.max(1.0, Math.floor((Math.min(...allScores) - 0.25) * 4) / 4)
      : 3.5;

    return {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [
          {
            type: 'line',
            label: '1. Chuyên môn (KTCM)',
            data: ktcmData,
            borderColor: '#8C1D40',
            backgroundColor: '#8C1D40',
            borderWidth: 2.8,
            pointRadius: 5,
            pointHoverRadius: 7.5,
            pointStyle: 'circle',
            pointBackgroundColor: '#FFFFFF',
            pointBorderColor: '#8C1D40',
            pointBorderWidth: 2.4,
            tension: 0.26,
            spanGaps: true,
            yAxisID: 'yScores',
            order: 1,
            clip: false
          },
          {
            type: 'line',
            label: '2. Sư phạm (KNSP)',
            data: knspData,
            borderColor: '#0284C7',
            backgroundColor: '#0284C7',
            borderWidth: 2.8,
            pointRadius: 5,
            pointHoverRadius: 7.5,
            pointStyle: 'rectRot',
            pointBackgroundColor: '#FFFFFF',
            pointBorderColor: '#0284C7',
            pointBorderWidth: 2.4,
            tension: 0.26,
            spanGaps: true,
            yAxisID: 'yScores',
            order: 1,
            clip: false
          },
          {
            type: 'line',
            label: '3. Tác phong (TDTP)',
            data: tdtpData,
            borderColor: '#059669',
            backgroundColor: '#059669',
            borderWidth: 2.8,
            pointRadius: 5,
            pointHoverRadius: 7.5,
            pointStyle: 'triangle',
            pointBackgroundColor: '#FFFFFF',
            pointBorderColor: '#059669',
            pointBorderWidth: 2.4,
            tension: 0.26,
            spanGaps: true,
            yAxisID: 'yScores',
            order: 1,
            clip: false
          },
          {
            type: 'bar',
            label: 'Tổng số tiết',
            data: hoursData,
            backgroundColor: makeAgChartGradient('rgba(100, 116, 139, 0.34)', 'rgba(148, 163, 184, 0.08)'),
            borderColor: 'rgba(100, 116, 139, 0.45)',
            borderWidth: 1,
            borderRadius: { topLeft: 6, topRight: 6 },
            barPercentage: 0.58,
            categoryPercentage: 0.7,
            yAxisID: 'yVolume',
            order: 10
          },
          {
            type: 'bar',
            label: 'Tổng số lớp',
            data: classCountData,
            backgroundColor: makeAgChartGradient('rgba(217, 119, 6, 0.32)', 'rgba(251, 191, 36, 0.08)'),
            borderColor: 'rgba(217, 119, 6, 0.45)',
            borderWidth: 1,
            borderRadius: { topLeft: 6, topRight: 6 },
            barPercentage: 0.58,
            categoryPercentage: 0.7,
            yAxisID: 'yVolume',
            order: 10
          }
        ]
      },
      options: {
        devicePixelRatio: getAgChartDpr(),
        responsive: true,
        maintainAspectRatio: false,
        layout: { padding: { top: 14, right: 10, left: 4 } },
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: {
            position: 'top',
            labels: {
              boxWidth: 12,
              padding: 10,
              font: { family: 'Plus Jakarta Sans', size: 10.5, weight: '700' },
              usePointStyle: true
            }
          },
          agBenchmark: {
            value: 4.5,
            label: 'Ngưỡng Xuất sắc (4.50)',
            color: 'rgba(140, 29, 64, 0.55)',
            pillBg: 'rgba(255, 241, 242, 0.94)',
            textColor: '#8C1D40',
            scaleId: 'yScores'
          },
          tooltip: getAgExecutiveTooltipBase({
            mode: 'index',
            intersect: false,
            callbacks: {
              title: function (items) {
                if (!items || items.length === 0) return '';
                const it = displayList[items[0].dataIndex];
                if (!it) return '';
                if (compareMode === 'unit') {
                  return (it.name || '') + ' (' + (it.gvCount || 0) + ' GV)';
                }
                return (it.name || '') + (it.donVi ? ' (' + it.donVi + ')' : '');
              },
              beforeBody: function (items) {
                if (!items || items.length === 0) return [];
                const it = displayList[items[0].dataIndex];
                if (!it) return [];
                return [
                  '📚 Số lớp giảng dạy: ' + (it.classesCount || 0) + ' lớp',
                  '⏱️ Số tiết giảng dạy: ' + (it.totalHours || 0) + ' tiết',
                  '⭐ Điểm TB chung: ' + (it.diem_tb > 0 ? Number(it.diem_tb).toFixed(2) + ' / 5.0' : 'Chưa có phiếu'),
                  '--------------------------------'
                ];
              },
              label: function (context) {
                const ds = context.dataset;
                const val = context.parsed.y;
                if (val === null || val === undefined) return '';
                if (ds.yAxisID === 'yVolume') {
                  if (ds.label.includes('lớp')) return ds.label + ': ' + val + ' lớp';
                  return ds.label + ': ' + val + ' tiết';
                }
                return ds.label + ': ' + Number(val).toFixed(2) + ' / 5.0';
              }
            }
          })
        },
        scales: {
          yScores: {
            type: 'linear',
            position: 'left',
            min: minScore,
            max: 5.05,
            border: { display: false, dash: [4, 4] },
            ticks: {
              stepSize: 0.25,
              callback: function (v) { return v > 5.01 ? '' : Number(v).toFixed(2); },
              font: { family: 'Plus Jakarta Sans', size: 10.5, weight: '700' },
              color: '#8C1D40'
            },
            title: {
              display: true,
              text: 'Điểm đánh giá (1.0 - 5.0)',
              font: { family: 'Plus Jakarta Sans', size: 10.5, weight: '700' },
              color: '#8C1D40'
            },
            grid: { color: 'rgba(203, 213, 225, 0.55)' }
          },
          yVolume: {
            type: 'linear',
            position: 'right',
            beginAtZero: true,
            suggestedMax: suggestedMaxHours,
            border: { display: false },
            ticks: {
              font: { family: 'Plus Jakarta Sans', size: 10, weight: '600' },
              color: '#475569',
              callback: function (v) { return Number.isInteger(v) ? v : ''; }
            },
            title: {
              display: true,
              text: 'Số tiết / Số lớp',
              font: { family: 'Plus Jakarta Sans', size: 10.5, weight: '700' },
              color: '#475569'
            },
            grid: { display: false }
          },
          x: {
            border: { display: false },
            ticks: {
              font: { family: 'Plus Jakarta Sans', size: 10.5, weight: '600' },
              color: '#1E293B',
              maxRotation: 45,
              minRotation: 30,
              autoSkip: false
            },
            grid: { display: false }
          }
        }
      },
      plugins: [agChartCrosshairPlugin, agChartBenchmarkPlugin]
    };
  }

  /**
   * Resolve true survey ballot count for a class across evaluation modules (never fall back to hv_thuc_te).
   */
  function resolveSurveyVotesCount(pphtVotes, nddtVotes, csvcVotes, dgcVotes, gvMaxVotes) {
    const candidates = [pphtVotes, nddtVotes, csvcVotes, dgcVotes, gvMaxVotes];
    for (let i = 0; i < candidates.length; i++) {
      const val = Number(candidates[i]) || 0;
      if (val > 0) return val;
    }
    return 0;
  }

  /**
   * Compute survey response rate strictly across classes with valid responses:
   * totalVotes / surveyedHvThucTe * 100 (classes without responses are excluded from denominator).
   */
  function computeSurveyResponseRate(totalVotes, surveyedHvThucTe, capAt100) {
    const votes = Number(totalVotes) || 0;
    const hv = Number(surveyedHvThucTe) || 0;
    if (votes <= 0 || hv <= 0) return 0;
    const pct = Number(((votes / hv) * 100).toFixed(1));
    return capAt100 ? Math.min(100, pct) : pct;
  }

  /**
   * Render survey ballot count table cell, showing muted placeholder when no evaluations exist.
   */
  function renderVotesCountCell(votes, emptySymbol) {
    const v = Number(votes) || 0;
    if (v > 0) {
      return '<td style="text-align: center; font-weight: 700; color: #1E293B;">' + v.toLocaleString('vi-VN') + '</td>';
    }
    return '<td style="text-align: center; font-weight: 700; color: #94A3B8;" title="Không có phiếu đánh giá">' + (emptySymbol || '-') + '</td>';
  }

  // --- CORE AGGREGATOR 1: DETAILED CLASS REPORT ---
  function getDetailedClassReport(keyOrCode) {
    if (!keyOrCode) return null;
    const primaryList = getRepClasses();

    let rawCode = keyOrCode;
    if (keyOrCode.includes('::')) {
      rawCode = keyOrCode.split('::')[0];
    }
    const normKey = normalizeReportClassKey(rawCode);

    const matchingPrimary = (Array.isArray(primaryList) ? primaryList : []).filter(c => normalizeReportClassKey(c.ma_lop) === normKey);
    const baseClass = matchingPrimary[0] || {};
    const canonicalCode = baseClass.ma_lop || rawCode.trim();

    const repPpht = getRepPphtdt();
    const repNddt = getRepNddt();
    const repCsvc = getRepCsvc();
    const repGv = getRepGv();
    const repDgc = getRepDgc();

    const pphtMatches = (Array.isArray(repPpht) ? repPpht : []).filter(p => p && normalizeReportClassKey(p.ma_lop) === normKey);
    const rawNddtList = Array.isArray(repNddt) ? repNddt : [];
    const classNddtRaw = rawNddtList.filter(n => n && normalizeReportClassKey(n.ma_lop) === normKey);
    const seenCohortNddt = new Set();
    const nddtMatches = [];
    classNddtRaw.filter(n => n._template === 'new').forEach(n => {
      const cType = (typeof getCohortType === 'function') ? getCohortType(n.hinh_thuc_hoc) : (n.hinh_thuc_hoc || '');
      const k = normalizeReportClassKey(n.ma_lop) + '__' + cType;
      if (!seenCohortNddt.has(k)) {
        seenCohortNddt.add(k);
        nddtMatches.push(n);
      }
    });
    classNddtRaw.filter(n => n._template === 'old').forEach(n => {
      const cType = (typeof getCohortType === 'function') ? getCohortType(n.hinh_thuc_hoc) : (n.hinh_thuc_hoc || '');
      const k = normalizeReportClassKey(n.ma_lop) + '__' + cType;
      if (!seenCohortNddt.has(k)) {
        seenCohortNddt.add(k);
        nddtMatches.push(n);
      }
    });
    const csvcMatches = (Array.isArray(repCsvc) ? repCsvc : []).filter(c => c && normalizeReportClassKey(c.ma_lop) === normKey);
    const gvMatches = (Array.isArray(repGv) ? repGv : []).filter(g => g && normalizeReportClassKey(g.ma_lop) === normKey);
    const dgcMatches = (Array.isArray(repDgc) ? repDgc : []).filter(d => d && normalizeReportClassKey(d.ma_lop) === normKey);

    // Formats detection
    const formatsFound = new Set();
    matchingPrimary.forEach(c => c.hinh_thuc_hoc && formatsFound.add(c.hinh_thuc_hoc));
    pphtMatches.forEach(p => p.hinh_thuc_hoc && formatsFound.add(p.hinh_thuc_hoc));
    nddtMatches.forEach(n => n.hinh_thuc_hoc && formatsFound.add(n.hinh_thuc_hoc));
    csvcMatches.forEach(c => c.hinh_thuc_hoc && formatsFound.add(c.hinh_thuc_hoc));
    gvMatches.forEach(g => g.hinh_thuc_hoc && formatsFound.add(g.hinh_thuc_hoc));
    dgcMatches.forEach(d => d.hinh_thuc_hoc && formatsFound.add(d.hinh_thuc_hoc));

    const hasDirect = Array.from(formatsFound).some(f => getCohortType(f) === 'direct');
    const hasOnline = Array.from(formatsFound).some(f => getCohortType(f) === 'online');
    const isMultiFormat = hasDirect && hasOnline;

    let finalFormat = 'Trực tiếp';
    if (isMultiFormat) {
      finalFormat = 'Trực tiếp kết hợp Trực tuyến';
    } else if (hasOnline) {
      finalFormat = 'Trực tuyến';
    }

    // Student counts and locations by cohort
    let directHvKh = 0, onlineHvKh = 0;
    let directHvTt = 0, onlineHvTt = 0;
    let directLocation = '', onlineLocation = '';
    const seenClsKeys = new Set();

    matchingPrimary.forEach(c => {
      const fKey = (c.hinh_thuc_hoc || c.hinh_thuc_dt || '').trim();
      const cType = getCohortType(fKey);
      const k = c.ma_lop + '__' + cType;
      if (!seenClsKeys.has(k)) {
        seenClsKeys.add(k);
        const kh = Number(c.so_hv_kh || c.hv_kh) || 0;
        const tt = Number(c.hv_thuc_te) || 0;
        if (cType === 'direct') {
          directHvKh += kh;
          directHvTt += tt;
          if (c.dia_diem) directLocation = c.dia_diem;
        } else {
          onlineHvKh += kh;
          onlineHvTt += tt;
          if (c.dia_diem) onlineLocation = c.dia_diem;
        }
      }
    });

    let hvKhTotal = directHvKh + onlineHvKh;
    let hvThucTeTotal = directHvTt + onlineHvTt;
    if (hvThucTeTotal === 0 && baseClass.hv_thuc_te) hvThucTeTotal = Number(baseClass.hv_thuc_te) || 0;
    if (hvKhTotal === 0 && baseClass.hv_kh) hvKhTotal = Number(baseClass.hv_kh) || 0;

    let combinedLocation = '';
    if (directLocation && onlineLocation && directLocation !== onlineLocation) {
      combinedLocation = directLocation + ' • ' + onlineLocation;
    } else {
      combinedLocation = directLocation || onlineLocation || baseClass.dia_diem || 'Trường ĐT&BDNV';
    }

    // 1. NDDT Handling
    let nddtData = null;
    const directNddtItems = nddtMatches.filter(n => getCohortType(n.hinh_thuc_hoc) === 'direct');
    const onlineNddtItems = nddtMatches.filter(n => getCohortType(n.hinh_thuc_hoc) === 'online');
    const nddtDirect = aggregateNddtList(directNddtItems, 'Trực tiếp');
    const nddtOnline = aggregateNddtList(onlineNddtItems, 'Trực tiếp kết hợp Trực tuyến');
    const nddtOverall = aggregateNddtList(nddtMatches, 'Toàn lớp');

    if (nddtOverall) {
      if (isMultiFormat && nddtDirect && nddtOnline) {
        nddtData = {
          ...nddtOverall,
          isMultiFormat: true,
          direct: nddtDirect,
          online: nddtOnline,
          overall: nddtOverall
        };
      } else {
        nddtData = {
          ...(nddtDirect || nddtOnline || nddtOverall),
          isMultiFormat: false
        };
      }
    }

    // 2. PPHTDT Handling
    let pphtData = null;
    if (pphtMatches.length > 0) {
      function buildPphtCohort(p) {
        if (!p) return null;
        const v = p.tong_phieu || 0;
        const n4_1 = p.c1_4 || 0, n3_1 = p.c1_3 || 0, n2_1 = p.c1_2 || 0, n1_1 = p.c1_1 || 0;
        const n4_2 = p.c2_4 || 0, n3_2 = p.c2_3 || 0, n2_2 = p.c2_2 || 0, n1_2 = p.c2_1 || 0;
        return {
          score: p.diem_tb || 0,
          votes: v,
          posRate: p.ty_le_tich_cuc || 0,
          c1: { score: p.c1_score || 0, posRate: p.c1_pos || 0, n4: n4_1, n3: n3_1, n2: n2_1, n1: n1_1, total: p.c1_n || v },
          c2: { score: p.c2_score || 0, posRate: p.c2_pos || 0, n4: n4_2, n3: n3_2, n2: n2_2, n1: n1_2, total: p.c2_n || v },
          subtotal: {
            score: p.diem_tb || 0,
            posRate: p.ty_le_tich_cuc || 0,
            total: (p.c1_n || v) + (p.c2_n || v),
            n4: n4_1 + n4_2, n3: n3_1 + n3_2, n2: n2_1 + n2_2, n1: n1_1 + n1_2
          }
        };
      }

      const directPphtItems = pphtMatches.filter(p => getCohortType(p.hinh_thuc_hoc) === 'direct');
      const onlinePphtItems = pphtMatches.filter(p => getCohortType(p.hinh_thuc_hoc) === 'online');

      const pDirect = directPphtItems[0] ? buildPphtCohort(directPphtItems[0]) : null;
      const pHybrid = onlinePphtItems[0] ? buildPphtCohort(onlinePphtItems[0]) : null;

      if (isMultiFormat && pDirect && pHybrid) {
        const totalVotes = pDirect.votes + pHybrid.votes;
        const weightedScore = totalVotes > 0 ? Number(((pDirect.score * pDirect.votes + pHybrid.score * pHybrid.votes) / totalVotes).toFixed(2)) : 0;
        const weightedPos = totalVotes > 0 ? Number(((pDirect.posRate * pDirect.votes + pHybrid.posRate * pHybrid.votes) / totalVotes).toFixed(1)) : 0;

        pphtData = {
          votes: totalVotes,
          score: weightedScore,
          posRate: weightedPos,
          isMultiFormat: true,
          formats: {
            'Trực tiếp': pDirect,
            'Trực tiếp kết hợp Trực tuyến': pHybrid
          }
        };
      } else if (pDirect) {
        pphtData = { ...pDirect, isMultiFormat: false, formats: { 'Trực tiếp': pDirect } };
      } else if (pHybrid) {
        pphtData = { ...pHybrid, isMultiFormat: false, formats: { 'Trực tiếp kết hợp Trực tuyến': pHybrid } };
      } else {
        const singleP = buildPphtCohort(pphtMatches[0]);
        const fmtKey = getCohortType(pphtMatches[0].hinh_thuc_hoc) === 'online' ? 'Trực tiếp kết hợp Trực tuyến' : 'Trực tiếp';
        pphtData = { ...singleP, isMultiFormat: false, formats: { [fmtKey]: singleP } };
      }
    }

    // 3. CSVC Handling
    let csvcData = null;
    if (csvcMatches.length > 0) {
      function buildCsvcCohort(c) {
        if (!c) return null;
        const n4_1 = Number(c.cttc_4 ?? c.c1_4 ?? (c.c1 && c.c1.n4)) || 0;
        const n3_1 = Number(c.cttc_3 ?? c.c1_3 ?? (c.c1 && c.c1.n3)) || 0;
        const n2_1 = Number(c.cttc_2 ?? c.c1_2 ?? (c.c1 && c.c1.n2)) || 0;
        const n1_1 = Number(c.cttc_1 ?? c.c1_1 ?? (c.c1 && c.c1.n1)) || 0;
        const t1 = n4_1 + n3_1 + n2_1 + n1_1;
        const c1_n = Number(c.cttc_tot ?? c.c1_n ?? (c.c1 && c.c1.total)) || t1;

        const n4_2 = Number(c.csvc_4 ?? c.c2_4 ?? (c.c2 && c.c2.n4)) || 0;
        const n3_2 = Number(c.csvc_3 ?? c.c2_3 ?? (c.c2 && c.c2.n3)) || 0;
        const n2_2 = Number(c.csvc_2 ?? c.c2_2 ?? (c.c2 && c.c2.n2)) || 0;
        const n1_2 = Number(c.csvc_1 ?? c.c2_1 ?? (c.c2 && c.c2.n1)) || 0;
        const t2 = n4_2 + n3_2 + n2_2 + n1_2;
        const c2_n = Number(c.csvc_tot ?? c.c2_n ?? (c.c2 && c.c2.total)) || t2;

        const n4_3 = Number(c.hc_4 ?? c.c3_4 ?? (c.c3 && c.c3.n4)) || 0;
        const n3_3 = Number(c.hc_3 ?? c.c3_3 ?? (c.c3 && c.c3.n3)) || 0;
        const n2_3 = Number(c.hc_2 ?? c.c3_2 ?? (c.c3 && c.c3.n2)) || 0;
        const n1_3 = Number(c.hc_1 ?? c.c3_1 ?? (c.c3 && c.c3.n1)) || 0;
        const t3 = n4_3 + n3_3 + n2_3 + n1_3;
        const c3_n = Number(c.hc_tot ?? c.c3_n ?? (c.c3 && c.c3.total)) || t3;

        const c1_score = c1_n > 0 ? Number(((n4_1 * 4 + n3_1 * 3 + n2_1 * 2 + n1_1) / c1_n).toFixed(2)) : (Number(c.cttc_score ?? c.c1_score ?? (c.c1 && c.c1.score)) || 0);
        const c1_pos = c1_n > 0 ? Number((((n4_1 + n3_1) / c1_n) * 100).toFixed(1)) : (Number(c.cttc_pos ?? c.c1_pos ?? (c.c1 && c.c1.posRate)) || 0);
        const c2_score = c2_n > 0 ? Number(((n4_2 * 4 + n3_2 * 3 + n2_2 * 2 + n1_2) / c2_n).toFixed(2)) : (Number(c.csvc_score ?? c.c2_score ?? (c.c2 && c.c2.score)) || 0);
        const c2_pos = c2_n > 0 ? Number((((n4_2 + n3_2) / c2_n) * 100).toFixed(1)) : (Number(c.csvc_pos ?? c.c2_pos ?? (c.c2 && c.c2.posRate)) || 0);
        const c3_score = c3_n > 0 ? Number(((n4_3 * 4 + n3_3 * 3 + n2_3 * 2 + n1_3) / c3_n).toFixed(2)) : (Number(c.hc_score ?? c.c3_score ?? (c.c3 && c.c3.score)) || 0);
        const c3_pos = c3_n > 0 ? Number((((n4_3 + n3_3) / c3_n) * 100).toFixed(1)) : (Number(c.hc_pos ?? c.c3_pos ?? (c.c3 && c.c3.posRate)) || 0);

        const totCriteria = c1_n + c2_n + c3_n;
        const overallScore = totCriteria > 0 ? Number((((n4_1 * 4 + n3_1 * 3 + n2_1 * 2 + n1_1) + (n4_2 * 4 + n3_2 * 3 + n2_2 * 2 + n1_2) + (n4_3 * 4 + n3_3 * 3 + n2_3 * 2 + n1_3)) / totCriteria).toFixed(2)) : (c.diem_tb || 0);
        const overallPos = totCriteria > 0 ? Number((((n4_1 + n3_1 + n4_2 + n3_2 + n4_3 + n3_3) / totCriteria) * 100).toFixed(1)) : (c.ty_le_tich_cuc || 0);
        const votes = Number(c.so_phieu || c.tong_phieu) || Math.max(c1_n, c2_n, c3_n);

        return {
          votes: votes,
          score: overallScore,
          posRate: overallPos,
          dia_diem: c.dia_diem || '',
          c1: { name: '1. Công tác tổ chức lớp học', score: c1_score, posRate: c1_pos, n4: n4_1, n3: n3_1, n2: n2_1, n1: n1_1, total: c1_n },
          c2: { name: '2. Cơ sở vật chất & thiết bị phòng học', score: c2_score, posRate: c2_pos, n4: n4_2, n3: n3_2, n2: n2_2, n1: n1_2, total: c2_n },
          c3: { name: '3. Công tác hậu cần (phục vụ ăn, nghỉ, nước uống)', score: c3_score, posRate: c3_pos, n4: n4_3, n3: n3_3, n2: n2_3, n1: n1_3, total: c3_n }
        };
      }

      const directCsvcItems = csvcMatches.filter(c => getCohortType(c.hinh_thuc_hoc) === 'direct');
      const onlineCsvcItems = csvcMatches.filter(c => getCohortType(c.hinh_thuc_hoc) === 'online');

      const csvcDirect = directCsvcItems[0] ? buildCsvcCohort(directCsvcItems[0]) : null;
      const csvcOnline = onlineCsvcItems[0] ? buildCsvcCohort(onlineCsvcItems[0]) : null;

      if (isMultiFormat && csvcDirect && csvcOnline) {
        const totVotes = csvcDirect.votes + csvcOnline.votes;
        const wScore = totVotes > 0 ? Number(((csvcDirect.score * csvcDirect.votes + csvcOnline.score * csvcOnline.votes) / totVotes).toFixed(2)) : 0;
        const wPos = totVotes > 0 ? Number(((csvcDirect.posRate * csvcDirect.votes + csvcOnline.posRate * csvcOnline.votes) / totVotes).toFixed(1)) : 0;

        const mergeCrit = (crit1, crit2) => {
          const n4 = crit1.n4 + crit2.n4;
          const n3 = crit1.n3 + crit2.n3;
          const n2 = crit1.n2 + crit2.n2;
          const n1 = crit1.n1 + crit2.n1;
          const tot = crit1.total + crit2.total;
          return {
            name: crit1.name,
            n4, n3, n2, n1, total: tot,
            score: tot > 0 ? Number(((n4 * 4 + n3 * 3 + n2 * 2 + n1) / tot).toFixed(2)) : 0,
            posRate: tot > 0 ? Number((((n4 + n3) / tot) * 100).toFixed(1)) : 0
          };
        };

        const overallCsvc = {
          votes: totVotes,
          score: wScore,
          posRate: wPos,
          dia_diem: combinedLocation,
          c1: mergeCrit(csvcDirect.c1, csvcOnline.c1),
          c2: mergeCrit(csvcDirect.c2, csvcOnline.c2),
          c3: mergeCrit(csvcDirect.c3, csvcOnline.c3)
        };

        csvcData = {
          ...overallCsvc,
          isMultiFormat: true,
          direct: csvcDirect,
          online: csvcOnline,
          overall: overallCsvc
        };
      } else if (csvcDirect) {
        csvcData = { ...csvcDirect, isMultiFormat: false };
      } else if (csvcOnline) {
        csvcData = { ...csvcOnline, isMultiFormat: false };
      } else {
        csvcData = buildCsvcCohort(csvcMatches[0]);
      }
    }

    // 4. GV Handling with Cohort Breakdown (Direct, Hybrid, Overall)
    const directGvMatches = gvMatches.filter(g => (typeof getCohortType === 'function' ? getCohortType(g.hinh_thuc_hoc) : 'direct') === 'direct');
    const hybridGvMatches = gvMatches.filter(g => (typeof getCohortType === 'function' ? getCohortType(g.hinh_thuc_hoc) : 'direct') === 'online');

    const directCohort = aggregateLecturerList(directGvMatches, false);
    const hybridCohort = aggregateLecturerList(hybridGvMatches, false);
    const overallCohort = aggregateLecturerList(gvMatches, false);

    const gvData = {
      hasDirect: directCohort.lecturers.length > 0,
      hasHybrid: hybridCohort.lecturers.length > 0,
      isMultiFormat: directCohort.lecturers.length > 0 && hybridCohort.lecturers.length > 0,
      direct: directCohort,
      hybrid: hybridCohort,
      overall: overallCohort,
      lecturers: overallCohort.lecturers
    };
    const gvList = overallCohort.lecturers;

    // 5. DGC Handling
    let dgcData = null;
    if (dgcMatches.length > 0) {
      let kt_5 = 0, kt_4 = 0, kt_3 = 0, kt_2 = 0, kt_1 = 0, kt_n = 0;
      let kn_5 = 0, kn_4 = 0, kn_3 = 0, kn_2 = 0, kn_1 = 0, kn_n = 0;
      let totalDgcVotes = 0;
      let allComments = [];

      dgcMatches.forEach(d => {
        const n5_kt = Number(d.c5_kt ?? d.kt_5) || 0;
        const n4_kt = Number(d.c4_kt ?? d.kt_4) || 0;
        const n3_kt = Number(d.c3_kt ?? d.kt_3) || 0;
        const n2_kt = Number(d.c2_kt ?? d.kt_2) || 0;
        const n1_kt = Number(d.c1_kt ?? d.kt_1) || 0;
        kt_5 += n5_kt; kt_4 += n4_kt; kt_3 += n3_kt; kt_2 += n2_kt; kt_1 += n1_kt;
        kt_n += Number(d.tong_phieu_kt ?? d.kt_n) || (n5_kt + n4_kt + n3_kt + n2_kt + n1_kt);

        const n5_kn = Number(d.c5_kn ?? d.kn_5) || 0;
        const n4_kn = Number(d.c4_kn ?? d.kn_4) || 0;
        const n3_kn = Number(d.c3_kn ?? d.kn_3) || 0;
        const n2_kn = Number(d.c2_kn ?? d.kn_2) || 0;
        const n1_kn = Number(d.c1_kn ?? d.kn_1) || 0;
        kn_5 += n5_kn; kn_4 += n4_kn; kn_3 += n3_kn; kn_2 += n2_kn; kn_1 += n1_kn;
        kn_n += Number(d.tong_phieu_kn ?? d.kn_n) || (n5_kn + n4_kn + n3_kn + n2_kn + n1_kn);

        totalDgcVotes += Number(d.tong_phieu || d.so_phieu) || Math.max(kt_n, kn_n);

        if (Array.isArray(d.comments)) {
          allComments = allComments.concat(d.comments);
        } else if (d.y_kien_dong_gop || d.comments) {
          allComments.push(d.y_kien_dong_gop || d.comments);
        }
      });

      const kt_score = kt_n > 0 ? Number(((kt_5 * 5 + kt_4 * 4 + kt_3 * 3 + kt_2 * 2 + kt_1) / kt_n).toFixed(2)) : 0;
      const kt_pos = kt_n > 0 ? Number((((kt_5 + kt_4) / kt_n) * 100).toFixed(1)) : 0;
      const kn_score = kn_n > 0 ? Number(((kn_5 * 5 + kn_4 * 4 + kn_3 * 3 + kn_2 * 2 + kn_1) / kn_n).toFixed(2)) : 0;
      const kn_pos = kn_n > 0 ? Number((((kn_5 + kn_4) / kn_n) * 100).toFixed(1)) : 0;

      const totN = kt_n + kn_n;
      const overallScore = totN > 0 ? Number((((kt_5 * 5 + kt_4 * 4 + kt_3 * 3 + kt_2 * 2 + kt_1) + (kn_5 * 5 + kn_4 * 4 + kn_3 * 3 + kn_2 * 2 + kn_1)) / totN).toFixed(2)) : 0;
      const overallPos = totN > 0 ? Number((((kt_5 + kt_4 + kn_5 + kn_4) / totN) * 100).toFixed(1)) : 0;

      dgcData = {
        votes: totalDgcVotes || Math.max(kt_n, kn_n),
        score: overallScore,
        posRate: overallPos,
        kt: { name: 'Khả năng áp dụng kiến thức vào thực tế công việc', score: kt_score, posRate: kt_pos, n5: kt_5, n4: kt_4, n3: kt_3, n2: kt_2, n1: kt_1, total: kt_n },
        kn: { name: 'Khả năng vận dụng kỹ năng nghiệp vụ được đào tạo', score: kn_score, posRate: kn_pos, n5: kn_5, n4: kn_4, n3: kn_3, n2: kn_2, n1: kn_1, total: kn_n },
        comments: allComments
      };
    }

    // Total survey votes for this class (strictly from actual survey modules, never hv_thuc_te)
    const votesFromPpht = pphtData ? (pphtData.votes || pphtData.tong_phieu || 0) : 0;
    const votesFromNddt = nddtData ? (nddtData.votes || nddtData.tong_phieu || 0) : 0;
    const votesFromCsvc = csvcData ? (csvcData.votes || csvcData.so_phieu || csvcData.tong_phieu || 0) : 0;
    const votesFromDgc = dgcData ? (dgcData.votes || dgcData.tong_phieu || 0) : 0;
    const votesFromGvMax = (Array.isArray(gvList) && gvList.length > 0)
      ? Math.max(0, ...gvList.map(g => Number(g.totalVotes || g.tong_phieu) || 0))
      : 0;
    const votes = resolveSurveyVotesCount(votesFromPpht, votesFromNddt, votesFromCsvc, votesFromDgc, votesFromGvMax);
    const responseRate = hvThucTeTotal > 0 ? Math.min(100, Number(((votes / hvThucTeTotal) * 100).toFixed(1))) : 0;

    const evalAll = [...pphtMatches, ...nddtMatches, ...csvcMatches, ...dgcMatches, ...gvMatches];
    const evalWithDate = evalAll.find(x => x && (x.ngay_bd || x.ngay_bd_raw || x.ngay_kt || x.ngay_kt_raw)) || {};
    const evalWithMeta = evalAll.find(x => x && (x.ten_ct_full || x.ten_ct || x.chuong_trinh)) || evalWithDate;
    const resolvedStartDate = baseClass.ngay_bd || baseClass.ngay_bd_raw || (matchingPrimary[0] ? matchingPrimary[0].ngay_bd : '') || evalWithDate.ngay_bd || evalWithDate.ngay_bd_raw || '';
    const resolvedEndDate = baseClass.ngay_kt || baseClass.ngay_kt_raw || (matchingPrimary[0] ? matchingPrimary[0].ngay_kt : '') || evalWithDate.ngay_kt || evalWithDate.ngay_kt_raw || resolvedStartDate || '';
    const resolvedLoc = (combinedLocation === 'Trường ĐT&BDNV' && evalWithMeta.dia_diem) ? evalWithMeta.dia_diem : combinedLocation;

    return {
      classCode: canonicalCode,
      programCode: baseClass.ma_ct || evalWithMeta.chuong_trinh || canonicalCode.split('/')[0] || '',
      className: baseClass.ten_ct || baseClass.ten_lop || evalWithMeta.ten_ct_full || evalWithMeta.ten_ct || canonicalCode,
      format: finalFormat,
      isMultiFormat: isMultiFormat,
      startDate: resolvedStartDate,
      endDate: resolvedEndDate,
      location: resolvedLoc,
      directLocation: directLocation,
      onlineLocation: onlineLocation,
      cbql: baseClass.cbql || baseClass.can_bo_ql || (matchingPrimary[0] ? matchingPrimary[0].can_bo_ql : '') || evalWithMeta.cbql || '',
      hvKh: hvKhTotal,
      directHvKh: directHvKh,
      onlineHvKh: onlineHvKh,
      hvThucTe: hvThucTeTotal,
      directHvTt: directHvTt,
      onlineHvTt: onlineHvTt,
      votes: votes,
      responseRate: responseRate,
      nddt: nddtData,
      ppht: pphtData,
      csvc: csvcData,
      gv: gvData,
      gvList: gvList,
      dgc: dgcData
    };
  }

  // --- CORE AGGREGATOR 2: DETAILED PROGRAM REPORT ---
  function getDetailedProgramReport(programCode) {
    if (!programCode) return null;
    const normProg = normalizeReportProgramKey(programCode);

    const programClassesRaw = findClassesForProgram(programCode);
    if (programClassesRaw.length === 0) return null;

    const canonicalCode = programClassesRaw[0].ma_ct || programCode.trim();
    const programName = programClassesRaw[0].ten_ct || canonicalCode;

    // Distinct count of classes by ma_lop
    const distinctClassCodes = Array.from(new Set(programClassesRaw.map(c => (c.ma_lop || '').trim().toUpperCase()))).filter(Boolean);
    const totalClassesCount = distinctClassCodes.length;

    // Student counts
    let totalHvKh = 0;
    let totalHvThucTe = 0;
    const processedClsKeys = new Set();
    programClassesRaw.forEach(c => {
      const normMl = normalizeReportClassKey(c.ma_lop);
      const cType = (typeof getCohortType === 'function') ? getCohortType(c.hinh_thuc_hoc || c.hinh_thuc_dt) : (c.hinh_thuc_hoc || '');
      const k = normMl + '__' + cType;
      if (!processedClsKeys.has(k)) {
        processedClsKeys.add(k);
        totalHvKh += Number(c.hv_kh) || 0;
        totalHvThucTe += Number(c.hv_thuc_te) || 0;
      }
    });

    const normClassSet = new Set(distinctClassCodes.map(c => normalizeReportClassKey(c)));

    const pphtMatches = getRepPphtdt().filter(p => normClassSet.has(normalizeReportClassKey(p.ma_lop)));

    // Deduplicate NDDT items between new and old format sheets (prefer new)
    const seenNddtKeys = new Set();
    const nddtMatches = [];
    const repNddtAll = getRepNddt();
    repNddtAll.filter(n => n && n._template === 'new' && normClassSet.has(normalizeReportClassKey(n.ma_lop))).forEach(n => {
      const cType = (typeof getCohortType === 'function') ? getCohortType(n.hinh_thuc_hoc) : (n.hinh_thuc_hoc || '');
      const k = normalizeReportClassKey(n.ma_lop) + '__' + cType;
      if (!seenNddtKeys.has(k)) {
        seenNddtKeys.add(k);
        nddtMatches.push(n);
      }
    });
    repNddtAll.filter(n => n && n._template === 'old' && normClassSet.has(normalizeReportClassKey(n.ma_lop))).forEach(n => {
      const cType = (typeof getCohortType === 'function') ? getCohortType(n.hinh_thuc_hoc) : (n.hinh_thuc_hoc || '');
      const k = normalizeReportClassKey(n.ma_lop) + '__' + cType;
      if (!seenNddtKeys.has(k)) {
        seenNddtKeys.add(k);
        nddtMatches.push(n);
      }
    });
    const csvcMatches = getRepCsvc().filter(c => normClassSet.has(normalizeReportClassKey(c.ma_lop)));
    const gvMatches = getRepGv().filter(g => normClassSet.has(normalizeReportClassKey(g.ma_lop)));
    const dgcMatches = getRepDgc().filter(d => normClassSet.has(normalizeReportClassKey(d.ma_lop)));

    // Total votes & response rate (only classes with survey responses contribute to responseRate denominator)
    let totalVotes = 0;
    let surveyedHvThucTe = 0;
    distinctClassCodes.forEach(clsCode => {
      const nMl = normalizeReportClassKey(clsCode);
      const clsPpht = pphtMatches.filter(p => normalizeReportClassKey(p.ma_lop) === nMl).reduce((s, p) => s + (Number(p.tong_phieu) || 0), 0);
      const clsNddt = nddtMatches.filter(n => normalizeReportClassKey(n.ma_lop) === nMl).reduce((s, n) => s + (Number(n.tong_phieu) || 0), 0);
      const clsCsvc = csvcMatches.filter(cs => normalizeReportClassKey(cs.ma_lop) === nMl).reduce((s, cs) => s + (Number(cs.tong_phieu || cs.so_phieu) || 0), 0);
      const clsDgc = dgcMatches.filter(d => normalizeReportClassKey(d.ma_lop) === nMl).reduce((s, d) => s + (Number(d.tong_phieu || d.so_phieu) || 0), 0);
      const clsGvList = gvMatches.filter(g => normalizeReportClassKey(g.ma_lop) === nMl);
      const clsGvMax = clsGvList.length > 0 ? Math.max(0, ...clsGvList.map(g => Number(g.tong_phieu) || 0)) : 0;
      const clsVotes = resolveSurveyVotesCount(clsPpht, clsNddt, clsCsvc, clsDgc, clsGvMax);
      totalVotes += clsVotes;
      if (clsVotes > 0) {
        const clsHvSeen = new Set();
        programClassesRaw.filter(c => normalizeReportClassKey(c.ma_lop) === nMl).forEach(c => {
          const cType = (typeof getCohortType === 'function') ? getCohortType(c.hinh_thuc_hoc || c.hinh_thuc_dt) : (c.hinh_thuc_hoc || '');
          if (!clsHvSeen.has(cType)) {
            clsHvSeen.add(cType);
            surveyedHvThucTe += Number(c.hv_thuc_te) || 0;
          }
        });
      }
    });
    const responseRate = computeSurveyResponseRate(totalVotes, surveyedHvThucTe, true);

    // Build classes list for Table 1 and Table 2 (guaranteeing exactly 1 row per cohort)
    const classItems = [];
    const seenCohortKeys = new Set();

    programClassesRaw.forEach(c => {
      const ml = (c.ma_lop || '').trim();
      const normMl = normalizeReportClassKey(ml);
      const rawFmt = (c.hinh_thuc_hoc || 'Trực tiếp').trim();
      const cType = (typeof getCohortType === 'function') ? getCohortType(rawFmt) : (rawFmt.includes('tuyến') ? 'online' : 'direct');
      const isDirect = cType === 'direct';
      const isOnline = cType === 'online';

      const cohortKey = normMl + '__' + cType;
      if (seenCohortKeys.has(cohortKey)) return;
      seenCohortKeys.add(cohortKey);

      // Rule: if class has both direct and online sibling, online row gets labeled "Trực tiếp kết hợp Trực tuyến"
      const siblings = programClassesRaw.filter(x => normalizeReportClassKey(x.ma_lop) === normMl);
      const hasDirectSibling = siblings.some(x => {
        const ct = (typeof getCohortType === 'function') ? getCohortType(x.hinh_thuc_hoc) : 'direct';
        return ct === 'direct';
      });
      let displayFmt = rawFmt;
      if (isOnline && hasDirectSibling) {
        displayFmt = 'Trực tiếp kết hợp Trực tuyến';
      }

      // Match evaluation items for this specific cohort/format
      const classPpht = pphtMatches.filter(p => normalizeReportClassKey(p.ma_lop) === normMl).find(p => {
        return (typeof getCohortType === 'function') ? getCohortType(p.hinh_thuc_hoc) === cType : true;
      });

      const classNddt = nddtMatches.filter(n => normalizeReportClassKey(n.ma_lop) === normMl).find(n => {
        return (typeof getCohortType === 'function') ? getCohortType(n.hinh_thuc_hoc) === cType : true;
      }) || nddtMatches.find(n => normalizeReportClassKey(n.ma_lop) === normMl);

      const classCsvc = csvcMatches.filter(cs => normalizeReportClassKey(cs.ma_lop) === normMl).find(cs => {
        return (typeof getCohortType === 'function') ? getCohortType(cs.hinh_thuc_hoc) === cType : true;
      }) || csvcMatches.find(cs => normalizeReportClassKey(cs.ma_lop) === normMl);

      const classGv = gvMatches.filter(g => {
        if (normalizeReportClassKey(g.ma_lop) !== normMl) return false;
        return (typeof getCohortType === 'function') ? getCohortType(g.hinh_thuc_hoc) === cType : true;
      });

      const classDgc = dgcMatches.find(d => normalizeReportClassKey(d.ma_lop) === normMl);

      const gvMax = classGv.length > 0 ? Math.max(0, ...classGv.map(g => Number(g.tong_phieu) || 0)) : 0;
      const v = resolveSurveyVotesCount(
        classPpht && classPpht.tong_phieu,
        classNddt && classNddt.tong_phieu,
        classCsvc && (classCsvc.tong_phieu || classCsvc.so_phieu),
        classDgc && (classDgc.tong_phieu || classDgc.so_phieu),
        gvMax
      );
      const hvTt = Number(c.hv_thuc_te) || 0;
      const rRate = hvTt > 0 ? Number(((v / hvTt) * 100).toFixed(1)) : (v > 0 ? 100 : 0);

      classItems.push({
        classCode: ml,
        uniqueKey: ml + '::' + rawFmt,
        format: displayFmt,
        rawFormat: rawFmt,
        startDate: c.ngay_bd || '',
        endDate: c.ngay_kt || '',
        location: c.dia_diem || '',
        cbql: c.cbql || '',
        hvKh: Number(c.hv_kh) || 0,
        hvThucTe: hvTt,
        votes: v,
        responseRate: rRate,
        nddt: classNddt,
        ppht: classPpht,
        csvc: classCsvc,
        gvList: classGv,
        dgc: classDgc
      });
    });

    // Sort classes: numerically by class code, direct first then online
    classItems.sort((a, b) => {
      const cmp = a.classCode.localeCompare(b.classCode, undefined, { numeric: true, sensitivity: 'base' });
      if (cmp !== 0) return cmp;
      const aType = (typeof getCohortType === 'function') ? getCohortType(a.rawFormat) : 'direct';
      const bType = (typeof getCohortType === 'function') ? getCohortType(b.rawFormat) : 'direct';
      if (aType === 'direct' && bType !== 'direct') return -1;
      if (aType !== 'direct' && bType === 'direct') return 1;
      return 0;
    });

    // 1. Section I (NDDT) Aggregation for Program (Multi-format supported)
    let nddtProgram = null;
    if (nddtMatches.length > 0) {
      const directNddtRows = nddtMatches.filter(n => getCohortType(n.hinh_thuc_hoc) === 'direct');
      const onlineNddtRows = nddtMatches.filter(n => getCohortType(n.hinh_thuc_hoc) === 'online');

      const directNddt = aggregateNddtList(directNddtRows, 'Trực tiếp');
      const onlineNddt = aggregateNddtList(onlineNddtRows, 'Trực tiếp kết hợp Trực tuyến');
      const overallNddt = aggregateNddtList(nddtMatches, 'Toàn chương trình');

      if (directNddt && onlineNddt) {
        nddtProgram = {
          ...overallNddt,
          isMultiFormat: true,
          direct: directNddt,
          online: onlineNddt,
          overall: overallNddt
        };
      } else {
        nddtProgram = {
          ...(directNddt || onlineNddt || overallNddt),
          isMultiFormat: false
        };
      }
    }

    // 2. Section II (PPHTDT) Multi-format Aggregation for Program
    const directPphtRows = pphtMatches.filter(p => getCohortType(p.hinh_thuc_hoc) === 'direct');
    const hybridPphtRows = pphtMatches.filter(p => getCohortType(p.hinh_thuc_hoc) === 'online');

    function aggregatePphtList(list) {
      if (!list || list.length === 0) return null;
      let c1_4 = 0, c1_3 = 0, c1_2 = 0, c1_1 = 0, c1_n = 0;
      let c2_4 = 0, c2_3 = 0, c2_2 = 0, c2_1 = 0, c2_n = 0;

      list.forEach(item => {
        c1_4 += Number(item.c1_4) || 0;
        c1_3 += Number(item.c1_3) || 0;
        c1_2 += Number(item.c1_2) || 0;
        c1_1 += Number(item.c1_1) || 0;
        c1_n += Number(item.c1_n) || (Number(item.c1_4) || 0) + (Number(item.c1_3) || 0) + (Number(item.c1_2) || 0) + (Number(item.c1_1) || 0);

        c2_4 += Number(item.c2_4) || 0;
        c2_3 += Number(item.c2_3) || 0;
        c2_2 += Number(item.c2_2) || 0;
        c2_1 += Number(item.c2_1) || 0;
        c2_n += Number(item.c2_n) || (Number(item.c2_4) || 0) + (Number(item.c2_3) || 0) + (Number(item.c2_2) || 0) + (Number(item.c2_1) || 0);
      });

      const c1_score = c1_n > 0 ? Number(((c1_4 * 4 + c1_3 * 3 + c1_2 * 2 + c1_1 * 1) / c1_n).toFixed(2)) : 0;
      const c1_pos = c1_n > 0 ? Number((((c1_4 + c1_3) / c1_n) * 100).toFixed(1)) : 0;

      const c2_score = c2_n > 0 ? Number(((c2_4 * 4 + c2_3 * 3 + c2_2 * 2 + c2_1 * 1) / c2_n).toFixed(2)) : 0;
      const c2_pos = c2_n > 0 ? Number((((c2_4 + c2_3) / c2_n) * 100).toFixed(1)) : 0;

      const totalVotes = c1_n + c2_n;
      const subtotalScore = totalVotes > 0 ? Number((((c1_4 * 4 + c1_3 * 3 + c1_2 * 2 + c1_1 * 1) + (c2_4 * 4 + c2_3 * 3 + c2_2 * 2 + c2_1 * 1)) / totalVotes).toFixed(2)) : 0;
      const subtotalPos = totalVotes > 0 ? Number((((c1_4 + c1_3 + c2_4 + c2_3) / totalVotes) * 100).toFixed(1)) : 0;

      return {
        c1: { score: c1_score, posRate: c1_pos, n4: c1_4, n3: c1_3, n2: c1_2, n1: c1_1, total: c1_n },
        c2: { score: c2_score, posRate: c2_pos, n4: c2_4, n3: c2_3, n2: c2_2, n1: c2_1, total: c2_n },
        subtotal: { score: subtotalScore, posRate: subtotalPos, total: totalVotes, n4: c1_4 + c2_4, n3: c1_3 + c2_3, n2: c1_2 + c2_2, n1: c1_1 + c2_1 }
      };
    }

    const directAgg = aggregatePphtList(directPphtRows);
    const hybridAgg = aggregatePphtList(hybridPphtRows);

    let overallPpht = null;
    if (directAgg || hybridAgg) {
      const allRows = [...directPphtRows, ...hybridPphtRows];
      overallPpht = aggregatePphtList(allRows);
    }

    // 3. Section III (CSVC) Aggregation & Location Analysis for Program
    let csvcProgram = null;
    const locationMap = new Map();

    if (csvcMatches.length > 0) {
      let c1_4 = 0, c1_3 = 0, c1_2 = 0, c1_1 = 0, c1_n = 0;
      let c2_4 = 0, c2_3 = 0, c2_2 = 0, c2_1 = 0, c2_n = 0;
      let c3_4 = 0, c3_3 = 0, c3_2 = 0, c3_1 = 0, c3_n = 0;
      let totVotes = 0;

      csvcMatches.forEach(c => {
        const n4_1 = Number(c.cttc_4 ?? c.c1_4 ?? (c.c1 && c.c1.n4)) || 0;
        const n3_1 = Number(c.cttc_3 ?? c.c1_3 ?? (c.c1 && c.c1.n3)) || 0;
        const n2_1 = Number(c.cttc_2 ?? c.c1_2 ?? (c.c1 && c.c1.n2)) || 0;
        const n1_1 = Number(c.cttc_1 ?? c.c1_1 ?? (c.c1 && c.c1.n1)) || 0;
        const t1 = n4_1 + n3_1 + n2_1 + n1_1;
        const pts1 = 4 * n4_1 + 3 * n3_1 + 2 * n2_1 + 1 * n1_1;
        const rowC1Tot = Number(c.cttc_tot ?? c.c1_n ?? (c.c1 && c.c1.total)) || t1;
        const rowC1Score = typeof c.cttc_score === 'number' ? c.cttc_score : (typeof c.c1_score === 'number' ? c.c1_score : (c.c1 && typeof c.c1.score === 'number' ? c.c1.score : null));

        c1_4 += n4_1; c1_3 += n3_1; c1_2 += n2_1; c1_1 += n1_1;
        c1_n += rowC1Tot;

        const n4_2 = Number(c.csvc_4 ?? c.c2_4 ?? (c.c2 && c.c2.n4)) || 0;
        const n3_2 = Number(c.csvc_3 ?? c.c2_3 ?? (c.c2 && c.c2.n3)) || 0;
        const n2_2 = Number(c.csvc_2 ?? c.c2_2 ?? (c.c2 && c.c2.n2)) || 0;
        const n1_2 = Number(c.csvc_1 ?? c.c2_1 ?? (c.c2 && c.c2.n1)) || 0;
        const t2 = n4_2 + n3_2 + n2_2 + n1_2;
        const pts2 = 4 * n4_2 + 3 * n3_2 + 2 * n2_2 + 1 * n1_2;
        const rowC2Tot = Number(c.csvc_tot ?? c.c2_n ?? (c.c2 && c.c2.total)) || t2;
        const rowC2Score = typeof c.csvc_score === 'number' ? c.csvc_score : (typeof c.c2_score === 'number' ? c.c2_score : (c.c2 && typeof c.c2.score === 'number' ? c.c2.score : null));

        c2_4 += n4_2; c2_3 += n3_2; c2_2 += n2_2; c2_1 += n1_2;
        c2_n += rowC2Tot;

        const n4_3 = Number(c.hc_4 ?? c.c3_4 ?? (c.c3 && c.c3.n4)) || 0;
        const n3_3 = Number(c.hc_3 ?? c.c3_3 ?? (c.c3 && c.c3.n3)) || 0;
        const n2_3 = Number(c.hc_2 ?? c.c3_2 ?? (c.c3 && c.c3.n2)) || 0;
        const n1_3 = Number(c.hc_1 ?? c.c3_1 ?? (c.c3 && c.c3.n1)) || 0;
        const t3 = n4_3 + n3_3 + n2_3 + n1_3;
        const pts3 = 4 * n4_3 + 3 * n3_3 + 2 * n2_3 + 1 * n1_3;
        const rowC3Tot = Number(c.hc_tot ?? c.c3_n ?? (c.c3 && c.c3.total)) || t3;
        const rowC3Score = typeof c.hc_score === 'number' ? c.hc_score : (typeof c.c3_score === 'number' ? c.c3_score : (c.c3 && typeof c.c3.score === 'number' ? c.c3.score : null));

        c3_4 += n4_3; c3_3 += n3_3; c3_2 += n2_3; c3_1 += n1_3;
        c3_n += rowC3Tot;

        const v = Number(c.so_phieu || c.tong_phieu) || Math.max(rowC1Tot, rowC2Tot, rowC3Tot);
        totVotes += v;

        // Group by location for multi-axis location chart
        const loc = (c.dia_diem || 'Chưa rõ').trim();
        if (!locationMap.has(loc)) {
          locationMap.set(loc, {
            name: loc,
            full_name: loc,
            classes: new Set(),
            classesCount: 0,
            formats: new Set(),
            votes: 0,
            weightedScore: 0,
            c1_pts: 0, c1_votes: 0,
            c2_pts: 0, c2_votes: 0,
            c3_pts: 0, c3_votes: 0
          });
        }
        const locObj = locationMap.get(loc);
        locObj.classes.add(c.ma_lop);
        locObj.classesCount = locObj.classes.size;
        locObj.votes += v;

        const rowFmt = (c.hinh_thuc_hoc || c.hinh_thuc_dt || c.format || '').trim();
        if (rowFmt) {
          locObj.formats.add(rowFmt);
        } else {
          const normMl = normalizeReportClassKey(c.ma_lop);
          const prim = matchingPrimary.find(p => normalizeReportClassKey(p.ma_lop) === normMl);
          if (prim) {
            const pFmt = (prim.hinh_thuc_hoc || prim.hinh_thuc_dt || '').trim();
            if (pFmt) locObj.formats.add(pFmt);
          }
        }

        if (t1 > 0) {
          locObj.c1_votes += t1;
          locObj.c1_pts += pts1;
        } else if (rowC1Score !== null && v > 0) {
          locObj.c1_votes += v;
          locObj.c1_pts += rowC1Score * v;
        }

        if (t2 > 0) {
          locObj.c2_votes += t2;
          locObj.c2_pts += pts2;
        } else if (rowC2Score !== null && v > 0) {
          locObj.c2_votes += v;
          locObj.c2_pts += rowC2Score * v;
        }

        if (t3 > 0) {
          locObj.c3_votes += t3;
          locObj.c3_pts += pts3;
        } else if (rowC3Score !== null && v > 0) {
          locObj.c3_votes += v;
          locObj.c3_pts += rowC3Score * v;
        }

        const rowScore = Number(c.diem_tb) || (v > 0 && (pts1 + pts2 + pts3) > 0 ? ((pts1 + pts2 + pts3) / (t1 + t2 + t3 || 1)) : 3.8);
        locObj.weightedScore += rowScore * v;
      });

      const c1_score = c1_n > 0 ? Number(((c1_4 * 4 + c1_3 * 3 + c1_2 * 2 + c1_1) / c1_n).toFixed(2)) : 0;
      const c1_pos = c1_n > 0 ? Number((((c1_4 + c1_3) / c1_n) * 100).toFixed(1)) : 0;
      const c2_score = c2_n > 0 ? Number(((c2_4 * 4 + c2_3 * 3 + c2_2 * 2 + c2_1) / c2_n).toFixed(2)) : 0;
      const c2_pos = c2_n > 0 ? Number((((c2_4 + c2_3) / c2_n) * 100).toFixed(1)) : 0;
      const c3_score = c3_n > 0 ? Number(((c3_4 * 4 + c3_3 * 3 + c3_2 * 2 + c3_1) / c3_n).toFixed(2)) : 0;
      const c3_pos = c3_n > 0 ? Number((((c3_4 + c3_3) / c3_n) * 100).toFixed(1)) : 0;

      const totCriteria = c1_n + c2_n + c3_n;
      const overallScore = totCriteria > 0 ? Number((((c1_4 * 4 + c1_3 * 3 + c1_2 * 2 + c1_1) + (c2_4 * 4 + c2_3 * 3 + c2_2 * 2 + c2_1) + (c3_4 * 4 + c3_3 * 3 + c3_2 * 2 + c3_1)) / totCriteria).toFixed(2)) : 0;
      const overallPos = totCriteria > 0 ? Number((((c1_4 + c1_3 + c2_4 + c2_3 + c3_4 + c3_3) / totCriteria) * 100).toFixed(1)) : 0;

      const locList = Array.from(locationMap.values()).map(l => {
        const s1 = l.c1_votes > 0 ? Number((l.c1_pts / l.c1_votes).toFixed(2)) : null;
        const s2 = l.c2_votes > 0 ? Number((l.c2_pts / l.c2_votes).toFixed(2)) : null;
        const s3 = l.c3_votes > 0 ? Number((l.c3_pts / l.c3_votes).toFixed(2)) : null;
        const totPts = l.c1_pts + l.c2_pts + l.c3_pts;
        const totV = l.c1_votes + l.c2_votes + l.c3_votes;
        const sOverall = totV > 0 ? Number((totPts / totV).toFixed(2)) : (l.votes > 0 ? Number((l.weightedScore / l.votes).toFixed(2)) : 0);

        let locFormat = 'Trực tiếp';
        if (l.formats && l.formats.size > 0) {
          const fArr = Array.from(l.formats);
          const hasDirect = fArr.some(fmt => {
            const low = fmt.toLowerCase();
            return low.includes('tiếp') && !low.includes('tuyến') && !low.includes('kết hợp');
          });
          const hasHybrid = fArr.some(fmt => {
            const low = fmt.toLowerCase();
            return low.includes('kết hợp') || (low.includes('tiếp') && low.includes('tuyến')) || low.includes('hybrid');
          });
          const hasOnline = fArr.some(fmt => {
            const low = fmt.toLowerCase();
            return (low.includes('tuyến') || low.includes('online') || low.includes('polycom') || low.includes('zoom')) && !hasHybrid;
          });

          if (hasHybrid || (hasDirect && hasOnline)) {
            locFormat = 'Trực tiếp kết hợp Trực tuyến';
          } else if (hasOnline) {
            locFormat = 'Trực tuyến';
          } else {
            locFormat = 'Trực tiếp';
          }
        }

        return {
          name: l.name,
          full_name: l.full_name || l.name,
          classes: l.classes.size,
          classesCount: l.classes.size,
          format: locFormat,
          votes: l.votes,
          score: sOverall,
          scoreOverall: sOverall,
          score1: s1,
          score2: s2,
          score3: s3
        };
      }).sort((a, b) => (b.votes - a.votes) || (b.score - a.score));

      csvcProgram = {
        votes: totVotes || Math.max(c1_n, c2_n, c3_n),
        score: overallScore,
        posRate: overallPos,
        locations: locList,
        c1: { name: '1. Công tác tổ chức lớp học', score: c1_score, posRate: c1_pos, n4: c1_4, n3: c1_3, n2: c1_2, n1: c1_1, total: c1_n },
        c2: { name: '2. Cơ sở vật chất & thiết bị phòng học', score: c2_score, posRate: c2_pos, n4: c2_4, n3: c2_3, n2: c2_2, n1: c2_1, total: c2_n },
        c3: { name: '3. Công tác hậu cần (phục vụ ăn, nghỉ, nước uống)', score: c3_score, posRate: c3_pos, n4: c3_4, n3: c3_3, n2: c3_2, n1: c3_1, total: c3_n }
      };
    }

    // 4. Section IV (GV) Lecturer Aggregation with Cohort Breakdown (Direct, Hybrid, Overall)
    const directGvMatches = gvMatches.filter(g => (typeof getCohortType === 'function' ? getCohortType(g.hinh_thuc_hoc) : 'direct') === 'direct');
    const hybridGvMatches = gvMatches.filter(g => (typeof getCohortType === 'function' ? getCohortType(g.hinh_thuc_hoc) : 'direct') === 'online');

    const directCohort = aggregateLecturerList(directGvMatches, true);
    const hybridCohort = aggregateLecturerList(hybridGvMatches, true);
    const overallCohort = aggregateLecturerList(gvMatches, true);

    const gvProgramData = {
      hasDirect: directCohort.lecturers.length > 0,
      hasHybrid: hybridCohort.lecturers.length > 0,
      isMultiFormat: directCohort.lecturers.length > 0 && hybridCohort.lecturers.length > 0,
      direct: directCohort,
      hybrid: hybridCohort,
      overall: overallCohort,
      lecturers: overallCohort.lecturers
    };
    const lecturers = overallCohort.lecturers;

    // 5. Section V (DGC) Overall Evaluation & Comments Aggregation for Program
    let dgcProgram = null;
    if (dgcMatches.length > 0) {
      let kt_5 = 0, kt_4 = 0, kt_3 = 0, kt_2 = 0, kt_1 = 0, kt_n = 0;
      let kn_5 = 0, kn_4 = 0, kn_3 = 0, kn_2 = 0, kn_1 = 0, kn_n = 0;
      let totalDgcVotes = 0;
      let allComments = [];

      dgcMatches.forEach(d => {
        const n5_kt = Number(d.c5_kt ?? d.kt_5) || 0;
        const n4_kt = Number(d.c4_kt ?? d.kt_4) || 0;
        const n3_kt = Number(d.c3_kt ?? d.kt_3) || 0;
        const n2_kt = Number(d.c2_kt ?? d.kt_2) || 0;
        const n1_kt = Number(d.c1_kt ?? d.kt_1) || 0;
        kt_5 += n5_kt; kt_4 += n4_kt; kt_3 += n3_kt; kt_2 += n2_kt; kt_1 += n1_kt;
        kt_n += Number(d.tong_phieu_kt ?? d.kt_n) || (n5_kt + n4_kt + n3_kt + n2_kt + n1_kt);

        const n5_kn = Number(d.c5_kn ?? d.kn_5) || 0;
        const n4_kn = Number(d.c4_kn ?? d.kn_4) || 0;
        const n3_kn = Number(d.c3_kn ?? d.kn_3) || 0;
        const n2_kn = Number(d.c2_kn ?? d.kn_2) || 0;
        const n1_kn = Number(d.c1_kn ?? d.kn_1) || 0;
        kn_5 += n5_kn; kn_4 += n4_kn; kn_3 += n3_kn; kn_2 += n2_kn; kn_1 += n1_kn;
        kn_n += Number(d.tong_phieu_kn ?? d.kn_n) || (n5_kn + n4_kn + n3_kn + n2_kn + n1_kn);

        totalDgcVotes += Number(d.tong_phieu || d.so_phieu) || Math.max(kt_n, kn_n);

        if (Array.isArray(d.comments)) {
          allComments = allComments.concat(d.comments);
        } else if (d.y_kien_dong_gop || d.comments) {
          allComments.push(d.y_kien_dong_gop || d.comments);
        }
      });

      const kt_score = kt_n > 0 ? Number(((kt_5 * 5 + kt_4 * 4 + kt_3 * 3 + kt_2 * 2 + kt_1) / kt_n).toFixed(2)) : 0;
      const kt_pos = kt_n > 0 ? Number((((kt_5 + kt_4) / kt_n) * 100).toFixed(1)) : 0;
      const kn_score = kn_n > 0 ? Number(((kn_5 * 5 + kn_4 * 4 + kn_3 * 3 + kn_2 * 2 + kn_1) / kn_n).toFixed(2)) : 0;
      const kn_pos = kn_n > 0 ? Number((((kn_5 + kn_4) / kn_n) * 100).toFixed(1)) : 0;

      const totN = kt_n + kn_n;
      const overallScore = totN > 0 ? Number((((kt_5 * 5 + kt_4 * 4 + kt_3 * 3 + kt_2 * 2 + kt_1) + (kn_5 * 5 + kn_4 * 4 + kn_3 * 3 + kn_2 * 2 + kn_1)) / totN).toFixed(2)) : 0;
      const overallPos = totN > 0 ? Number((((kt_5 + kt_4 + kn_5 + kn_4) / totN) * 100).toFixed(1)) : 0;

      dgcProgram = {
        votes: totalDgcVotes || Math.max(kt_n, kn_n),
        score: overallScore,
        posRate: overallPos,
        kt: { name: 'Khả năng áp dụng kiến thức vào thực tế công việc', score: kt_score, posRate: kt_pos, n5: kt_5, n4: kt_4, n3: kt_3, n2: kt_2, n1: kt_1, total: kt_n },
        kn: { name: 'Khả năng vận dụng kỹ năng nghiệp vụ được đào tạo', score: kn_score, posRate: kn_pos, n5: kn_5, n4: kn_4, n3: kn_3, n2: kn_2, n1: kn_1, total: kn_n },
        comments: allComments
      };
    }

    return {
      programCode: canonicalCode,
      programName: programName,
      classesCount: totalClassesCount,
      classes: classItems,
      hvKh: totalHvKh,
      hvThucTe: totalHvThucTe,
      surveyedHvThucTe: surveyedHvThucTe,
      votes: totalVotes,
      responseRate: responseRate,
      nddt: nddtProgram,
      pphtDirect: directAgg,
      pphtHybrid: hybridAgg,
      pphtOverall: overallPpht,
      csvc: csvcProgram,
      gv: gvProgramData,
      lecturers: lecturers,
      dgc: dgcProgram
    };
  }



  // --- UI RENDERER 1: EXECUTIVE OVERVIEW & KPI GRID ---
  function renderExecutiveOverview(containerElem, data, isProgram) {
    if (!containerElem || !data) return;

    const badgeElem = document.getElementById('reportTargetTypeBadge');
    const titleElem = document.getElementById('reportTargetTitle');
    const pillsElem = document.getElementById('reportActionPills');
    const metaElem = document.getElementById('reportMetadataGrid');
    const kpiElem = document.getElementById('reportKpiGrid');

    if (badgeElem) {
      badgeElem.innerHTML = isProgram
        ? '<i class="fa-solid fa-graduation-cap"></i> BÁO CÁO CHƯƠNG TRÌNH ĐÀO TẠO'
        : '<i class="fa-solid fa-chalkboard-user"></i> BÁO CÁO LỚP HỌC';
    }

    if (titleElem) {
      const codeStr = isProgram ? data.programCode : data.classCode;
      const nameStr = isProgram ? data.programName : data.className;
      titleElem.innerHTML = '<span style="color: var(--brand-primary); font-weight: 800;">' + codeStr + '</span> — ' + (nameStr || codeStr);
    }

    // Action pills & Return button
    if (pillsElem) {
      let pillsHtml = '';
      if (!isProgram && reportState.previousProgram) {
        pillsHtml += '<button type="button" id="btnBackToProgramReport" class="btn btn-sm" onclick="returnToProgramReport()" style="background: var(--brand-primary); color: white; font-weight: 700; border-radius: 6px; padding: 0.4rem 0.85rem; display: inline-flex; align-items: center; gap: 0.4rem; cursor: pointer; border: none; box-shadow: 0 2px 4px rgba(140,29,64,0.2);">' +
          '<i class="fa-solid fa-arrow-left"></i> Quay lại Báo cáo Chương trình [' + reportState.previousProgram + ']' +
          '</button>';
      }
      pillsElem.innerHTML = pillsHtml;
    }

    // Metadata Grid
    if (metaElem) {
      let metaHtml = '';
      if (isProgram) {
        metaHtml =
          '<div class="meta-item">' +
          '<span class="meta-label">Tên chương trình đào tạo: </span>' +
          '<span class="meta-val" style="font-weight: 700; color: #1E293B;">' + (data.programName || data.programCode) + '</span>' +
          '</div>' +
          '<div class="meta-item">' +
          '<span class="meta-label">Mã chương trình: </span>' +
          '<span class="meta-val" style="font-weight: 800; color: var(--brand-primary);">' + data.programCode + '</span>' +
          '</div>' +
          '<div class="meta-item">' +
          '<span class="meta-label">Quy mô tổ chức: </span>' +
          '<span class="meta-val" style="font-weight: 600;">' + data.classesCount + ' lớp học (' + data.classes.filter(c => c.votes > 0).length + ' lớp có khảo sát)</span>' +
          '</div>' +
          '<div class="meta-item">' +
          '<span class="meta-label">Thời gian tổng hợp: </span>' +
          '<span class="meta-val">Năm kế hoạch 2026</span>' +
          '</div>';
      } else {
        const fmtBadge = getReportFormatBadge(data.format);
        metaHtml =
          '<div class="meta-item">' +
          '<span class="meta-label">Lớp học: </span>' +
          '<span class="meta-val" style="font-weight: 800; color: var(--brand-primary);">' + data.classCode + '</span>' +
          '</div>' +
          '<div class="meta-item">' +
          '<span class="meta-label">Chương trình: </span>' +
          '<span class="meta-val" style="font-weight: 700;">' + (data.className || data.programCode) + '</span>' +
          '</div>' +
          '<div class="meta-item">' +
          '<span class="meta-label">Hình thức đào tạo: </span>' +
          '<span class="meta-val">' + fmtBadge + '</span>' +
          '</div>' +
          '<div class="meta-item">' +
          '<span class="meta-label">Thời gian tổ chức: </span>' +
          '<span class="meta-val">' + (typeof formatReportDateRange === 'function' ? formatReportDateRange(data.startDate, data.endDate, 'Theo kế hoạch 2026') : (data.startDate ? (data.startDate + (data.endDate ? ' - ' + data.endDate : '')) : 'Theo kế hoạch 2026')) + '</span>' +
          '</div>' +
          '<div class="meta-item">' +
          '<span class="meta-label">Địa điểm: </span>' +
          '<span class="meta-val">' + (data.location || 'Trường ĐT&BDNV') + '</span>' +
          '</div>' +
          '<div class="meta-item">' +
          '<span class="meta-label">Cán bộ quản lý: </span>' +
          '<span class="meta-val">' + (data.cbql || 'Ban Quản lý Đào tạo') + '</span>' +
          '</div>';
      }
      metaElem.innerHTML = metaHtml;
    }

    // KPI Grid (5 Executive Bento KPI Cards — Option 1)
    if (kpiElem) {
      let kpiHtml = '';
      const formatNumber = (num) => {
        if (!num && num !== 0) return '0';
        return Number(num).toLocaleString('vi-VN');
      };

      const renderGaugeKpiHtml = (percentVal, displayStr, theme) => {
        const pNum = typeof percentVal === 'number' ? percentVal : parseFloat(percentVal) || 0;
        const clamped = Math.min(100, Math.max(0, pNum));
        const arcLen = 144.51;
        const dashOffset = (arcLen * (1 - clamped / 100)).toFixed(1);
        let strokeColor = '#059669';
        if (theme === 'purple') {
          strokeColor = clamped >= 80 ? '#7E22CE' : (clamped >= 50 ? '#A855F7' : '#EF4444');
        } else {
          strokeColor = pNum >= 100 ? '#059669' : (pNum >= 80 ? '#059669' : (pNum >= 50 ? '#F59E0B' : '#EF4444'));
        }

        return '<div style="display: flex; justify-content: center; margin: 0.1rem 0;">' +
          '<svg width="112" height="58" viewBox="0 0 116 62">' +
          '<path d="M 12 54 A 46 46 0 0 1 104 54" fill="none" stroke="#E2E8F0" stroke-width="9.5" stroke-linecap="round"/>' +
          '<path d="M 12 54 A 46 46 0 0 1 104 54" fill="none" stroke="' + strokeColor + '" stroke-width="9.5" stroke-linecap="round" stroke-dasharray="' + arcLen + '" stroke-dashoffset="' + dashOffset + '"/>' +
          '<text x="58" y="49" text-anchor="middle" font-family="\'Plus Jakarta Sans\', sans-serif" font-size="16" font-weight="800" fill="#0F172A">' + displayStr + '</text>' +
          '</svg>' +
          '</div>';
      };

      if (isProgram) {
        // Program KPIs (5 Cards)
        const distinctClasses = data.classesCount;
        const surveyedClassesCnt = data.classes.filter(c => c.votes > 0).length;
        const hvKh = data.hvKh || 0;
        const hvTt = data.hvThucTe || 0;
        const attRateNum = hvKh > 0 ? ((hvTt / hvKh) * 100) : (hvTt > 0 ? 100 : 0);
        const attRate = attRateNum.toFixed(1);
        const respRateNum = Number(data.responseRate || 0);
        const respRate = respRateNum.toFixed(1);
        const respRingColor = respRateNum >= 80 ? '#7E22CE' : (respRateNum >= 50 ? '#A855F7' : '#EF4444');

        const progClassSeries = buildBentoMonthlySeries(data.classes, arr => arr.length);
        const progHvKhSeries = buildBentoMonthlySeries(data.classes, arr => arr.reduce((s, c) => s + (c.hvKh || 0), 0));

        kpiHtml =
          '<div class="report-kpi-grid" style="display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 0.85rem;">' +
          // KPI 1: TỔNG SỐ LỚP HỌC
          '<div class="time-kpi-bento-card" style="--kpi-accent:#AE1C3F; --kpi-icon-bg:#FFF1F2;">' +
          '<div class="time-kpi-bento-top">' +
          '<span class="time-kpi-bento-label">Tổng số lớp học</span>' +
          '<div class="time-kpi-bento-icon"><i class="fa-solid fa-chalkboard"></i></div>' +
          '</div>' +
          '<div class="time-kpi-bento-mid">' +
          '<div class="time-kpi-bento-val">' + distinctClasses + '</div>' +
          renderBentoAreaSparklineSvg(progClassSeries, '#AE1C3F', 'repProgClassGrad', 68, 28) +
          '</div>' +
          '<div class="time-kpi-bento-sub">' +
          '<span>Lớp thuộc chương trình</span>' +
          '<span class="time-kpi-bento-pill" style="background:#ECFDF5;color:#0F5132;"><i class="fa-solid fa-check"></i> ' + surveyedClassesCnt + ' KS</span>' +
          '</div>' +
          '</div>' +

          // KPI 2: HỌC VIÊN KẾ HOẠCH
          '<div class="time-kpi-bento-card" style="--kpi-accent:#8C1D40; --kpi-icon-bg:#FFF1F2;">' +
          '<div class="time-kpi-bento-top">' +
          '<span class="time-kpi-bento-label">Học viên kế hoạch</span>' +
          '<div class="time-kpi-bento-icon"><i class="fa-solid fa-users"></i></div>' +
          '</div>' +
          '<div class="time-kpi-bento-mid">' +
          '<div class="time-kpi-bento-val" style="color:#8C1D40;">' + formatNumber(hvKh) + '</div>' +
          renderBentoBarSparklineSvg(progHvKhSeries, '#8C1D40', ['#FECDD3', '#FDA4AF', '#FB7185'], 58, 26) +
          '</div>' +
          '<div>' +
          '<div class="time-kpi-bento-sub"><span>Chỉ tiêu toàn CT</span><strong>' + (hvKh > 0 ? '100% mục tiêu' : '0 chỉ tiêu') + '</strong></div>' +
          '<div class="time-kpi-bento-bar-track"><div class="time-kpi-bento-bar-fill" style="width:' + (hvKh > 0 ? '100' : '0') + '%; background:#8C1D40;"></div></div>' +
          '</div>' +
          '</div>' +

          // KPI 3: HỌC VIÊN THỰC TẾ
          '<div class="time-kpi-bento-card" style="--kpi-accent:#0284C7; --kpi-icon-bg:#E0F2FE;">' +
          '<div class="time-kpi-bento-top">' +
          '<span class="time-kpi-bento-label">Học viên thực tế</span>' +
          '<div class="time-kpi-bento-icon"><i class="fa-solid fa-user-check"></i></div>' +
          '</div>' +
          '<div class="time-kpi-bento-mid">' +
          '<div class="time-kpi-bento-val" style="color:#0284C7;">' + formatNumber(hvTt) + '</div>' +
          '<span class="time-kpi-bento-pill" style="background:#E0F2FE;color:#0284C7;">' + attRate + '% KH</span>' +
          '</div>' +
          '<div>' +
          '<div class="time-kpi-bento-sub"><span>' + (data.isMultiFormat ? ('TT: ' + formatNumber(data.directHvTt) + ' • OL: ' + formatNumber(data.onlineHvTt)) : ('Tham dự / ' + formatNumber(hvKh) + ' KH')) + '</span><strong>' + formatNumber(hvTt) + ' HV</strong></div>' +
          '<div class="time-kpi-bento-bar-track"><div class="time-kpi-bento-bar-fill" style="width:' + Math.min(100, Math.max(0, attRateNum)).toFixed(1) + '%; background:linear-gradient(90deg,#0284C7,#38BDF8);"></div></div>' +
          '</div>' +
          '</div>' +

          // KPI 4: TỶ LỆ THAM DỰ THEO KẾ HOẠCH (Gauge)
          '<div class="time-kpi-bento-card" style="--kpi-accent:#059669; --kpi-icon-bg:#ECFDF5;">' +
          '<div class="time-kpi-bento-top">' +
          '<span class="time-kpi-bento-label">Tỷ lệ tham dự theo KH</span>' +
          '<div class="time-kpi-bento-icon"><i class="fa-solid fa-gauge-high"></i></div>' +
          '</div>' +
          renderGaugeKpiHtml(attRateNum, attRate + '%', 'green') +
          '<div class="time-kpi-bento-sub" style="justify-content:center;"><span>Thực tế / Kế hoạch</span></div>' +
          '</div>' +

          // KPI 5: TỶ LỆ PHẢN HỒI (Donut Ring)
          '<div class="time-kpi-bento-card" style="--kpi-accent:#7E22CE; --kpi-icon-bg:#F3E8FF;">' +
          '<div class="time-kpi-bento-top">' +
          '<span class="time-kpi-bento-label">Tỷ lệ phản hồi</span>' +
          '<div class="time-kpi-bento-icon"><i class="fa-solid fa-square-poll-vertical"></i></div>' +
          '</div>' +
          '<div class="time-kpi-bento-mid" style="align-items:center;">' +
          '<div class="time-kpi-bento-val" style="color:#7E22CE;">' + respRate + '<span style="font-size:0.9rem;">%</span></div>' +
          renderBentoDonutRingHtml(respRateNum, respRingColor, '#EDE9FE', Math.round(respRateNum) + '%') +
          '</div>' +
          '<div class="time-kpi-bento-sub"><span>' + formatNumber(data.votes) + ' phiếu khảo sát hợp lệ</span></div>' +
          '</div>' +
          '</div>';

      } else {
        // Class KPIs (5 Cards)
        const hvKh = data.hvKh || 0;
        const hvTt = data.hvThucTe || 0;
        const attRateNum = hvKh > 0 ? ((hvTt / hvKh) * 100) : (hvTt > 0 ? 100 : 0);
        const attRate = attRateNum.toFixed(1);
        const respRateNum = Number(data.responseRate || 0);
        const respRate = respRateNum.toFixed(1);
        const respRingColor = respRateNum >= 80 ? '#7E22CE' : (respRateNum >= 50 ? '#A855F7' : '#EF4444');

        kpiHtml =
          '<div class="report-kpi-grid" style="display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 0.85rem;">' +
          // KPI 1: HÌNH THỨC ĐÀO TẠO
          '<div class="time-kpi-bento-card" style="--kpi-accent:#AE1C3F; --kpi-icon-bg:#FFF1F2;">' +
          '<div class="time-kpi-bento-top">' +
          '<span class="time-kpi-bento-label">Hình thức đào tạo</span>' +
          '<div class="time-kpi-bento-icon"><i class="fa-solid fa-chalkboard-user"></i></div>' +
          '</div>' +
          '<div class="time-kpi-bento-mid" style="align-items:center;">' + getReportFormatBadge(data.format) + '</div>' +
          '<div class="time-kpi-bento-sub"><span>Quy cách lớp học</span><span class="time-kpi-bento-pill" style="background:#FFF1F2;color:#AE1C3F;">' + escapeKpiSvgText(data.classCode || '') + '</span></div>' +
          '</div>' +

          // KPI 2: HỌC VIÊN KẾ HOẠCH
          '<div class="time-kpi-bento-card" style="--kpi-accent:#8C1D40; --kpi-icon-bg:#FFF1F2;">' +
          '<div class="time-kpi-bento-top">' +
          '<span class="time-kpi-bento-label">Học viên kế hoạch</span>' +
          '<div class="time-kpi-bento-icon"><i class="fa-solid fa-users"></i></div>' +
          '</div>' +
          '<div class="time-kpi-bento-mid">' +
          '<div class="time-kpi-bento-val" style="color:#8C1D40;">' + formatNumber(hvKh) + '</div>' +
          '<span class="time-kpi-bento-pill" style="background:#FFF1F2;color:#8C1D40;">Chỉ tiêu</span>' +
          '</div>' +
          '<div>' +
          '<div class="time-kpi-bento-sub"><span>' + (data.isMultiFormat ? ('TT: ' + formatNumber(data.directHvKh) + ' • OL: ' + formatNumber(data.onlineHvKh)) : 'Chỉ tiêu giao') + '</span><strong>' + (hvKh > 0 ? '100%' : '0%') + '</strong></div>' +
          '<div class="time-kpi-bento-bar-track"><div class="time-kpi-bento-bar-fill" style="width:' + (hvKh > 0 ? '100' : '0') + '%; background:#8C1D40;"></div></div>' +
          '</div>' +
          '</div>' +

          // KPI 3: HỌC VIÊN THỰC TẾ
          '<div class="time-kpi-bento-card" style="--kpi-accent:#0284C7; --kpi-icon-bg:#E0F2FE;">' +
          '<div class="time-kpi-bento-top">' +
          '<span class="time-kpi-bento-label">Học viên thực tế</span>' +
          '<div class="time-kpi-bento-icon"><i class="fa-solid fa-user-check"></i></div>' +
          '</div>' +
          '<div class="time-kpi-bento-mid">' +
          '<div class="time-kpi-bento-val" style="color:#0284C7;">' + formatNumber(hvTt) + '</div>' +
          '<span class="time-kpi-bento-pill" style="background:#E0F2FE;color:#0284C7;">' + attRate + '% KH</span>' +
          '</div>' +
          '<div>' +
          '<div class="time-kpi-bento-sub"><span>Tham dự / ' + formatNumber(hvKh) + ' KH</span><strong>' + formatNumber(hvTt) + ' HV</strong></div>' +
          '<div class="time-kpi-bento-bar-track"><div class="time-kpi-bento-bar-fill" style="width:' + Math.min(100, Math.max(0, attRateNum)).toFixed(1) + '%; background:linear-gradient(90deg,#0284C7,#38BDF8);"></div></div>' +
          '</div>' +
          '</div>' +

          // KPI 4: TỶ LỆ THAM DỰ (Gauge)
          '<div class="time-kpi-bento-card" style="--kpi-accent:#059669; --kpi-icon-bg:#ECFDF5;">' +
          '<div class="time-kpi-bento-top">' +
          '<span class="time-kpi-bento-label">Tỷ lệ tham dự</span>' +
          '<div class="time-kpi-bento-icon"><i class="fa-solid fa-gauge-high"></i></div>' +
          '</div>' +
          renderGaugeKpiHtml(attRateNum, attRate + '%', 'green') +
          '<div class="time-kpi-bento-sub" style="justify-content:center;"><span>Thực tế / Kế hoạch</span></div>' +
          '</div>' +

          // KPI 5: TỶ LỆ PHẢN HỒI (Donut Ring)
          '<div class="time-kpi-bento-card" style="--kpi-accent:#7E22CE; --kpi-icon-bg:#F3E8FF;">' +
          '<div class="time-kpi-bento-top">' +
          '<span class="time-kpi-bento-label">Tỷ lệ phản hồi</span>' +
          '<div class="time-kpi-bento-icon"><i class="fa-solid fa-square-poll-vertical"></i></div>' +
          '</div>' +
          '<div class="time-kpi-bento-mid" style="align-items:center;">' +
          '<div class="time-kpi-bento-val" style="color:#7E22CE;">' + respRate + '<span style="font-size:0.9rem;">%</span></div>' +
          renderBentoDonutRingHtml(respRateNum, respRingColor, '#EDE9FE', Math.round(respRateNum) + '%') +
          '</div>' +
          '<div class="time-kpi-bento-sub"><span>' + formatNumber(data.votes) + ' phiếu khảo sát hợp lệ</span></div>' +
          '</div>' +
          '</div>';
      }
      kpiElem.innerHTML = kpiHtml;
    }
  }

  // --- UI RENDERER 2: PROGRAM COMPARISON SECTION (TABLE 1 & TABLE 2) ---
  function renderProgramComparisonSection(sectionElem, programData) {
    if (!sectionElem) return;
    if (reportState.mode !== 'program' || !programData) {
      sectionElem.style.display = 'none';
      return;
    }
    sectionElem.style.display = 'block';

    const t1Body = document.getElementById('reportProgramComparisonTableBody');
    const t2Body = document.getElementById('reportProgramClassesTableBody');

    // Helper to render score cell with Gradient Fill bar
    function renderGradientScoreCell(scoreStr, ceiling, gradColors, textColor) {
      if (scoreStr === '—' || !scoreStr) {
        return '<td style="text-align: center; color: #94A3B8; font-style: italic; font-size: 0.8rem;">—</td>';
      }
      const sNum = parseFloat(scoreStr);
      if (isNaN(sNum) || sNum <= 0) {
        return '<td style="text-align: center; color: #94A3B8; font-style: italic; font-size: 0.8rem;">—</td>';
      }
      const pct = Math.min(100, Math.max(0, (sNum / ceiling) * 100)).toFixed(1);
      return '<td style="padding: 0.45rem 0.65rem; min-width: 95px;">' +
        '<div style="display: flex; justify-content: space-between; align-items: baseline; font-size: 0.8rem; margin-bottom: 0.25rem;">' +
        '<strong style="color: ' + textColor + ';">' + sNum.toFixed(2) + '</strong>' +
        '<span style="font-size: 0.68rem; color: #64748B;">/' + ceiling.toFixed(1) + '</span>' +
        '</div>' +
        '<div style="height: 6px; background: #E2E8F0; border-radius: 3px; overflow: hidden;" title="' + sNum.toFixed(2) + ' / ' + ceiling.toFixed(1) + ' (' + pct + '%)">' +
        '<div style="width: ' + pct + '%; height: 100%; border-radius: 3px; background: ' + gradColors + '; transition: width 0.3s;"></div>' +
        '</div>' +
        '</td>';
    }

    // Helper to render mini gauge for Table 2 (Zero overlap, perfectly visible)
    function renderMiniGaugeCell(attNum, attDisplay) {
      const clamped = Math.min(100, Math.max(0, attNum));
      const dashOffset = (81.68 * (1 - clamped / 100)).toFixed(1);
      const color = attNum >= 100 ? '#059669' : (attNum >= 80 ? '#10B981' : (attNum >= 50 ? '#F59E0B' : '#EF4444'));
      return '<td style="text-align: center; padding: 0.35rem 0.4rem; min-width: 75px;">' +
        '<div style="display: inline-flex; align-items: center; justify-content: center;">' +
        '<svg viewBox="0 0 68 36" style="width: 64px; height: 34px; overflow: visible;">' +
        '<path d="M 8 32 A 26 26 0 0 1 60 32" fill="none" stroke="#E2E8F0" stroke-width="4.2" stroke-linecap="round" />' +
        '<path d="M 8 32 A 26 26 0 0 1 60 32" fill="none" stroke="' + color + '" stroke-width="4.2" stroke-linecap="round" stroke-dasharray="81.68" stroke-dashoffset="' + dashOffset + '" />' +
        '<text x="34" y="30" text-anchor="middle" font-family=\"\'Plus Jakarta Sans\', sans-serif\" font-size=\"9.5\" font-weight=\"800\" fill=\"#1E293B\">' + attDisplay + '</text>' +
        '</svg>' +
        '</div>' +
        '</td>';
    }

    // Table 1: Cross-Class 5-Module Score Comparison with Gradient Fill Bars
    if (t1Body) {
      if (!programData.classes || programData.classes.length === 0) {
        t1Body.innerHTML = '<tr><td colspan="10" style="text-align: center; color: var(--text-muted); font-style: italic; padding: 1.5rem;">Không có dữ liệu lớp học</td></tr>';
      } else {
        let t1Html = '';
        programData.classes.forEach((c, idx) => {
          const nddtScore = c.nddt ? (Number(c.nddt.score || c.nddt.diem_tb || 0).toFixed(2)) : '—';
          const pphtScore = c.ppht ? (Number(c.ppht.score || c.ppht.diem_tb || 0).toFixed(2)) : '—';
          const csvcScore = c.csvc ? (Number(c.csvc.score || c.csvc.diem_tb || 0).toFixed(2)) : '—';
          const gvScore = (c.gvList && c.gvList.length > 0)
            ? (c.gvList.reduce((acc, g) => acc + (g.diem_tb || 0), 0) / c.gvList.length).toFixed(2)
            : '—';
          const dgcScore = c.dgc ? (Number(c.dgc.score || c.dgc.diem_tb || 0).toFixed(2)) : '—';

          const timeRangeStr = (typeof formatReportDateRange === 'function')
            ? formatReportDateRange(c.startDate, c.endDate)
            : (c.startDate || '—');

          t1Html +=
            '<tr>' +
            '<td style="text-align: center; color: #64748B;">' + (idx + 1) + '</td>' +
            '<td style="font-weight: 700; color: var(--brand-primary);">' + c.classCode + '</td>' +
            '<td style="text-align: center;">' + getReportFormatBadge(c.format) + '</td>' +
            '<td style="text-align: center; font-size: 0.8rem; color: #475569; white-space: nowrap;">' + timeRangeStr + '</td>' +
            renderVotesCountCell(c.votes, '—') +
            renderGradientScoreCell(nddtScore, 4.0, 'linear-gradient(90deg, #059669, #10B981)', '#0F5132') +
            renderGradientScoreCell(pphtScore, 4.0, 'linear-gradient(90deg, #0284C7, #38BDF8)', '#0369A1') +
            renderGradientScoreCell(csvcScore, 4.0, 'linear-gradient(90deg, #D97706, #F59E0B)', '#B45309') +
            renderGradientScoreCell(gvScore, 5.0, 'linear-gradient(90deg, #8C1D40, #BE123C)', '#8C1D40') +
            renderGradientScoreCell(dgcScore, 5.0, 'linear-gradient(90deg, #7E22CE, #A855F7)', '#6B21A8') +
            '</tr>';
        });
        t1Body.innerHTML = t1Html;
      }
    }

    // Table 2: Detailed Class List with Visual Gauge for TỶ LỆ THAM DỰ and Drill-down Button
    if (t2Body) {
      if (!programData.classes || programData.classes.length === 0) {
        t2Body.innerHTML = '<tr><td colspan="11" style="text-align: center; color: var(--text-muted); font-style: italic; padding: 1.5rem;">Không có dữ liệu lớp học</td></tr>';
      } else {
        let t2Html = '';
        programData.classes.forEach((c, idx) => {
          const rRate = c.responseRate > 0 ? (c.responseRate.toFixed(1) + '%') : '0.0%';
          const timeRangeStr = (typeof formatReportDateRange === 'function')
            ? formatReportDateRange(c.startDate, c.endDate, 'Năm 2026')
            : (c.startDate ? (c.startDate + (c.endDate ? ' - ' + c.endDate : '')) : 'Năm 2026');
          const attNum = c.hvKh > 0 ? ((c.hvThucTe / c.hvKh) * 100) : (c.hvThucTe > 0 ? 100 : 0);
          const attDisplay = attNum.toFixed(1) + '%';

          t2Html +=
            '<tr>' +
            '<td style="text-align: center; color: #64748B;">' + (idx + 1) + '</td>' +
            '<td style="font-weight: 800; color: #1E293B;">' + c.classCode + '</td>' +
            '<td style="text-align: center;">' + getReportFormatBadge(c.format) + '</td>' +
            '<td style="text-align: center; font-size: 0.8rem; color: #475569; white-space: nowrap;">' + timeRangeStr + '</td>' +
            '<td>' + (c.location || 'Trường ĐT&BDNV') + '</td>' +
            '<td>' + (c.cbql || '—') + '</td>' +
            '<td style="text-align: center; font-weight: 700; color: #64748B;">' + (c.hvKh || 0) + '</td>' +
            '<td style="text-align: center; font-weight: 700; color: #0284C7;">' + (c.hvThucTe || 0) + '</td>' +
            renderMiniGaugeCell(attNum, attDisplay) +
            '<td style="text-align: center; font-weight: 700; color: #059669;">' + rRate + '</td>' +
            '<td style="text-align: center;" class="no-print">' +
            '<button type="button" class="btn btn-sm" onclick="reportDrillDownToClass(\'' + c.classCode + '\', \'' + (c.rawFormat || c.format) + '\')" style="background: #FFF1F2; color: var(--brand-primary); border: 1px solid #FECDD3; font-weight: 700; border-radius: 4px; padding: 0.25rem 0.6rem; cursor: pointer; transition: all 0.2s;">' +
            '<i class="fa-solid fa-arrow-right"></i> Xem lớp' +
            '</button>' +
            '</td>' +
            '</tr>';
        });
        t2Body.innerHTML = t2Html;
      }
    }
  }
  window.renderProgramComparisonSection = renderProgramComparisonSection;

  // Drill-down and Return Navigation Handlers
  function reportDrillDownToClass(classCode, format) {
    if (!classCode) return;
    reportState.previousProgram = reportState.selectedProgram;
    reportState.mode = 'class';
    reportState.selectedClass = classCode;

    // Switch buttons UI
    if (typeof syncReportModeUI === 'function') {
      syncReportModeUI('class');
    } else {
      const btnClass = document.getElementById('btnReportModeClass');
      const btnProgram = document.getElementById('btnReportModeProgram');
      if (btnClass && btnProgram) {
        btnClass.classList.add('active');
        btnProgram.classList.remove('active');
      }
      const selClass = (document.getElementById('reportClassSelectorArea') || document.getElementById('selectorReportClass'));
      const selProgram = (document.getElementById('reportProgramSelectorArea') || document.getElementById('selectorReportProgram'));
      if (selClass) selClass.style.display = 'block';
      if (selProgram) selProgram.style.display = 'none';
    }

    // Update select dropdown
    const classSelect = document.getElementById('selectReportClass');
    if (classSelect) {
      const matchOpt = Array.from(classSelect.options).find(o => o.value === classCode || o.value.startsWith(classCode));
      if (matchOpt) classSelect.value = matchOpt.value;
    }

    loadClassReport(classCode);
  }
  window.reportDrillDownToClass = reportDrillDownToClass;

  function returnToProgramReport() {
    if (!reportState.previousProgram) return;
    const progCode = reportState.previousProgram;
    reportState.previousProgram = '';
    reportState.mode = 'program';
    reportState.selectedProgram = progCode;

    // Switch buttons UI
    if (typeof syncReportModeUI === 'function') {
      syncReportModeUI('program');
    } else {
      const btnClass = document.getElementById('btnReportModeClass');
      const btnProgram = document.getElementById('btnReportModeProgram');
      if (btnClass && btnProgram) {
        btnProgram.classList.add('active');
        btnClass.classList.remove('active');
      }
      const selClass = (document.getElementById('reportClassSelectorArea') || document.getElementById('selectorReportClass'));
      const selProgram = (document.getElementById('reportProgramSelectorArea') || document.getElementById('selectorReportProgram'));
      if (selClass) selClass.style.display = 'none';
      if (selProgram) selProgram.style.display = 'block';
    }

    const progSelect = document.getElementById('selectReportProgram');
    if (progSelect) {
      progSelect.value = progCode;
    }

    loadProgramReport(progCode);
  }
  window.returnToProgramReport = returnToProgramReport;



  // --- UI RENDERER 3: SECTION I - EXECUTIVE NDDT (NỘI DUNG ĐÀO TẠO) ---
  function renderExecutiveNddtSection(containerElem, nddtData, options) {
    if (!containerElem) return;
    const isProgram = options && options.isProgram;
    const title = (options && options.title) || (isProgram ? 'I. TỔNG HỢP ĐÁNH GIÁ NỘI DUNG ĐÀO TẠO (TOÀN CHƯƠNG TRÌNH)' : 'I. TỔNG HỢP ĐÁNH GIÁ NỘI DUNG ĐÀO TẠO');

    const hasData = nddtData && ((isProgram && (nddtData.votes || 0) > 0) || (!isProgram && ((nddtData.votes || nddtData.tong_phieu || 0) > 0)));

    if (!hasData) {
      containerElem.innerHTML =
        '<div class="report-print-visual">' +
        '<div style="border-bottom: 1px solid #E2E8F0; padding-bottom: 0.65rem; margin-bottom: 0.85rem;">' +
        '<h3 style="margin: 0; font-size: 1.05rem; font-weight: 800; color: var(--brand-primary); display: flex; align-items: center; gap: 0.5rem;">' +
        '<i class="fa-solid fa-book-open"></i> ' + title +
        '</h3>' +
        '</div>' +
        '<div style="padding: 1.5rem; background: #F8FAFC; border: 1px dashed #CBD5E1; border-radius: 8px; text-align: center; color: var(--text-muted); font-style: italic;">' +
        '<i class="fa-solid fa-circle-exclamation" style="margin-right: 0.4rem; color: #94A3B8;"></i> ' +
        'Chưa có dữ liệu đánh giá nội dung đào tạo' +
        '</div>' +
        '</div>';
      return;
    }

    containerElem._nddtData = nddtData;
    const isMulti = !!nddtData.isMultiFormat;

    // Normalizing criteria data
    const activeItem = nddtData.overall || nddtData;
    let overallScore = Number(activeItem.score || activeItem.diem_tb || 0);
    let posRate = Number(activeItem.posRate || activeItem.ty_le_tich_cuc || 0);
    let totalVotes = Number(activeItem.votes || activeItem.tong_phieu || 0);

    const isOld = activeItem.template === 'old' || activeItem.isOldTemplate || nddtData.template === 'old';
    const c1DefName = isOld ? '1. Đáp ứng mong muốn' : '1. Phù hợp vị trí CV';
    const c2DefName = isOld ? '2. Liên quan công việc' : '2. Thực tiễn';
    const c3DefName = isOld ? '3. Ứng dụng thực tế' : '3. Áp dụng kiến thức';

    const c1 = activeItem.c1 ? { ...activeItem.c1, name: activeItem.c1.name || c1DefName } : { name: c1DefName, score: 0, posRate: 0, n4: 0, n3: 0, n2: 0, n1: 0, total: totalVotes };
    const c2 = activeItem.c2 ? { ...activeItem.c2, name: activeItem.c2.name || c2DefName } : { name: c2DefName, score: 0, posRate: 0, n4: 0, n3: 0, n2: 0, n1: 0, total: totalVotes };
    const c3 = activeItem.c3 ? { ...activeItem.c3, name: activeItem.c3.name || c3DefName } : { name: c3DefName, score: 0, posRate: 0, n4: 0, n3: 0, n2: 0, n1: 0, total: totalVotes };

    c1.name = activeItem.c1 && activeItem.c1.name ? activeItem.c1.name : c1DefName;
    c2.name = activeItem.c2 && activeItem.c2.name ? activeItem.c2.name : c2DefName;
    c3.name = activeItem.c3 && activeItem.c3.name ? activeItem.c3.name : c3DefName;

    const criteriaList = [c1, c2, c3];

    // Find best and attention criteria
    let highestCrit = criteriaList[0];
    let lowestCrit = criteriaList[0];
    criteriaList.forEach(c => {
      if (c.score > highestCrit.score) highestCrit = c;
      if (c.score < lowestCrit.score) lowestCrit = c;
    });

    let ratingText = 'Đánh giá Xuất sắc';
    if (overallScore < 3.0) ratingText = 'Đánh giá Cần cải thiện';
    else if (overallScore < 3.5) ratingText = 'Đánh giá Đạt yêu cầu';
    else if (overallScore < 3.7) ratingText = 'Đánh giá Tốt';

    // Header with Slicer Filter (if multi-format)
    let headerSlicerHtml = '';
    if (isMulti) {
      headerSlicerHtml =
        '<div class="report-slicer-group" style="display: flex; gap: 0.35rem; align-items: center; background: #F8FAFC; padding: 0.2rem 0.4rem; border-radius: 6px; border: 1px solid #E2E8F0;">' +
        '<span style="font-size: 0.72rem; font-weight: 700; color: #64748B; margin-right: 0.2rem;"><i class="fa-solid fa-filter"></i> Lọc hình thức:</span>' +
        '<button type="button" class="btn-slicer active" data-filter="all" onclick="filterReportNddtFormat(this, \'all\')">Tất cả</button>' +
        '<button type="button" class="btn-slicer" data-filter="direct" onclick="filterReportNddtFormat(this, \'direct\')">Trực tiếp</button>' +
        '<button type="button" class="btn-slicer" data-filter="online" onclick="filterReportNddtFormat(this, \'online\')">Trực tiếp kết hợp Trực tuyến</button>' +
        '</div>';
    }

    // Build Executive Layout: Tầng 1 (KPI) + Tầng 2 (Stacked Chart) + Tầng 3 (Collapsible Table)
    let sectionHtml =
      '<div class="report-print-visual">' +
      '<div class="report-print-heading" style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #E2E8F0; padding-bottom: 0.65rem; margin-bottom: 1rem; flex-wrap: wrap; gap: 0.5rem;">' +
      '<div>' +
      '<h3 style="margin: 0; font-size: 1.05rem; font-weight: 800; color: var(--brand-primary); display: flex; align-items: center; gap: 0.5rem;">' +
      '<i class="fa-solid fa-book-open"></i> ' + title +
      '</h3>' +
      '<div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 0.15rem; display: flex; align-items: center; gap: 0.4rem; flex-wrap: wrap;">' +
      'Đánh giá đa chiều 3 tiêu chí cốt lõi • Thang điểm chuẩn hóa 4.00' +
      (isOld
        ? '<span style="font-size: 0.68rem; font-weight: 700; color: #9A3412; background: #FFEDD5; border: 1px solid #FED7AA; border-radius: 4px; padding: 0.05rem 0.45rem;">Mẫu cũ</span>'
        : '<span style="font-size: 0.68rem; font-weight: 700; color: #166534; background: #DCFCE7; border: 1px solid #BBF7D0; border-radius: 4px; padding: 0.05rem 0.45rem;">Mẫu mới</span>') +
      '</div>' +
      '</div>' +
      '<div style="display: flex; align-items: center; gap: 0.6rem;">' +
      headerSlicerHtml +
      '<div style="font-size: 0.8rem; font-weight: 700; color: #64748B; background: #F1F5F9; padding: 0.25rem 0.65rem; border-radius: 6px;">' +
      'Thang điểm: 4.00' +
      '</div>' +
      '</div>' +
      '</div>' +

      // TẦNG 1: EXECUTIVE KPI SUMMARY & STORYTELLING CALLOUT
      '<div style="margin-bottom: 1.15rem;">' +
      '<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 0.85rem; margin-bottom: 0.85rem;">' +
      // KPI 1: Điểm trung bình chung
      '<div style="background: white; border: 1px solid #E2E8F0; border-left: 4px solid var(--brand-primary); border-radius: 8px; padding: 0.85rem 1rem;">' +
      '<div style="display: flex; justify-content: space-between; align-items: center;">' +
      '<span style="font-size: 0.72rem; font-weight: 700; color: #64748B; text-transform: uppercase;">ĐIỂM TRUNG BÌNH CHUNG</span>' +
      '<div style="width: 26px; height: 26px; border-radius: 50%; background: #FFF1F2; display: flex; align-items: center; justify-content: center; color: var(--brand-primary);"><i class="fa-solid fa-award"></i></div>' +
      '</div>' +
      '<div id="nddtKpiScore" style="font-size: 1.7rem; font-weight: 800; color: var(--brand-primary); line-height: 1.2; margin-top: 0.25rem;">' +
      overallScore.toFixed(2) + ' <span style="font-size: 0.85rem; font-weight: 600; color: #64748B;">/ 4.00</span>' +
      '</div>' +
      '<div id="nddtKpiRating" style="font-size: 0.75rem; font-weight: 600; color: #15803D; margin-top: 0.25rem; display: flex; align-items: center; gap: 0.3rem;">' +
      '<i class="fa-solid fa-circle-check"></i> ' + ratingText +
      '</div>' +
      '</div>' +

      // KPI 2: Tỷ lệ đánh giá tích cực
      '<div style="background: white; border: 1px solid #E2E8F0; border-left: 4px solid #15803D; border-radius: 8px; padding: 0.85rem 1rem;">' +
      '<div style="display: flex; justify-content: space-between; align-items: center;">' +
      '<span style="font-size: 0.72rem; font-weight: 700; color: #64748B; text-transform: uppercase;">TỶ LỆ TÍCH CỰC (TỐT + KHÁ)</span>' +
      '<div style="width: 26px; height: 26px; border-radius: 50%; background: #DCFCE7; display: flex; align-items: center; justify-content: center; color: #15803D;"><i class="fa-solid fa-thumbs-up"></i></div>' +
      '</div>' +
      '<div id="nddtKpiPosRate" style="font-size: 1.7rem; font-weight: 800; color: #15803D; line-height: 1.2; margin-top: 0.25rem;">' +
      posRate.toFixed(1) + '%' +
      '</div>' +
      '<div id="nddtKpiPosDetail" style="font-size: 0.75rem; color: #64748B; margin-top: 0.25rem;">' +
      (c1.n4 + c1.n3 + c2.n4 + c2.n3 + c3.n4 + c3.n3) + ' / ' + (c1.total + c2.total + c3.total) + ' lượt đánh giá tích cực' +
      '</div>' +
      '</div>' +

      // KPI 3: Tổng lượt đánh giá hợp lệ
      '<div style="background: white; border: 1px solid #E2E8F0; border-left: 4px solid #0284C7; border-radius: 8px; padding: 0.85rem 1rem;">' +
      '<div style="display: flex; justify-content: space-between; align-items: center;">' +
      '<span style="font-size: 0.72rem; font-weight: 700; color: #64748B; text-transform: uppercase;">TỔNG LƯỢT ĐÁNH GIÁ HỢP LỆ</span>' +
      '<div style="width: 26px; height: 26px; border-radius: 50%; background: #E0F2FE; display: flex; align-items: center; justify-content: center; color: #0284C7;"><i class="fa-solid fa-square-poll-horizontal"></i></div>' +
      '</div>' +
      '<div id="nddtKpiVotes" style="font-size: 1.7rem; font-weight: 800; color: #0284C7; line-height: 1.2; margin-top: 0.25rem;">' +
      totalVotes.toLocaleString('vi-VN') + ' <span style="font-size: 0.85rem; font-weight: 600; color: #64748B;">phiếu</span>' +
      '</div>' +
      '<div id="nddtKpiVotesDetail" style="font-size: 0.75rem; color: #64748B; margin-top: 0.25rem;">' +
      (isProgram ? (options.evaluatedClassesCount || '') + ' lớp tham gia đánh giá' : '100% phản hồi được kiểm định') +
      '</div>' +
      '</div>' +
      '</div>' +

      // Storytelling callout pill
      '<div id="nddtStorytellingCallout" style="display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: center; background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 0.6rem 0.9rem; font-size: 0.8rem;">' +
      '<div style="display: flex; align-items: center; gap: 0.4rem; color: #15803D; font-weight: 700;">' +
      '<i class="fa-solid fa-arrow-trend-up"></i> Tiêu chí cao nhất: ' +
      '<span style="color: #1E293B; font-weight: 600;">' + highestCrit.name + ' (' + highestCrit.score.toFixed(2) + '/4.00)</span>' +
      '</div>' +
      '<div style="width: 1px; height: 16px; background: #CBD5E1;" class="no-mobile"></div>' +
      '<div style="display: flex; align-items: center; gap: 0.4rem; color: #B45309; font-weight: 700;">' +
      '<i class="fa-solid fa-triangle-exclamation"></i> Cần quan tâm: ' +
      '<span style="color: #1E293B; font-weight: 600;">' + lowestCrit.name + ' (' + lowestCrit.score.toFixed(2) + '/4.00)</span>' +
      '</div>' +
      '<div class="report-interactive-hint" style="margin-left: auto; font-size: 0.75rem; color: #64748B; font-style: italic;">' +
      '<i class="fa-solid fa-hand-pointer"></i> Di chuột hoặc nhấp vào biểu đồ/chú giải để tương tác phân tích' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>' +

      // TẦNG 2: 100% HORIZONTAL STACKED BAR CHART
      '<div class="report-print-visual" style="background: white; border: 1px solid #E2E8F0; border-radius: 8px; padding: 1.15rem; margin-bottom: 1.15rem;">' +
      '<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.85rem; flex-wrap: wrap; gap: 0.5rem;">' +
      '<div style="font-size: 0.88rem; font-weight: 800; color: #1E293B; display: flex; align-items: center; gap: 0.4rem;">' +
      '<i class="fa-solid fa-chart-column" style="color: var(--brand-primary);"></i> PHÂN BỐ TỶ LỆ 4 MỨC ĐÁNH GIÁ THEO TIÊU CHÍ (100%)' +
      '</div>' +
      '<div style="display: flex; gap: 0.75rem; align-items: center; font-size: 0.75rem; font-weight: 700;">' +
      '<span style="display: inline-flex; align-items: center; gap: 0.3rem;"><span style="width: 12px; height: 12px; border-radius: 3px; background: #137333;"></span> Tốt</span>' +
      '<span style="display: inline-flex; align-items: center; gap: 0.3rem;"><span style="width: 12px; height: 12px; border-radius: 3px; background: #34A853;"></span> Khá</span>' +
      '<span style="display: inline-flex; align-items: center; gap: 0.3rem;"><span style="width: 12px; height: 12px; border-radius: 3px; background: #F59E0B;"></span> Bình thường</span>' +
      '<span style="display: inline-flex; align-items: center; gap: 0.3rem;"><span style="width: 12px; height: 12px; border-radius: 3px; background: #EF4444;"></span> Hạn chế</span>' +
      '</div>' +
      '</div>' +
      '<div style="height: 220px; position: relative;">' +
      '<canvas id="reportNddtStackedBarChart"></canvas>' +
      '</div>' +
      '</div>' +

      // TẦNG 3: BẢNG CHI TIẾT TỔNG HỢP
      '<div class="report-print-visual" style="background: white; border: 1px solid #E2E8F0; border-radius: 8px; overflow: hidden;">' +
      '<div class="report-print-heading" style="padding: 0.75rem 1rem; background: #F8FAFC; display: flex; justify-content: space-between; align-items: center; cursor: pointer; border-bottom: 1px solid #E2E8F0;" onclick="toggleNddtTableDetails()">' +
      '<div style="font-size: 0.85rem; font-weight: 800; color: #1E293B; display: flex; align-items: center; gap: 0.4rem;">' +
      '<i class="fa-solid fa-table-list" style="color: var(--brand-primary);"></i> BẢNG DỮ LIỆU CHI TIẾT SỐ LƯỢNG VÀ TỶ LỆ ĐÁNH GIÁ NỘI DUNG' +
      '</div>' +
      '<div style="font-size: 0.78rem; font-weight: 700; color: var(--brand-primary); display: flex; align-items: center; gap: 0.3rem;" id="nddtTableToggleText">' +
      '<i class="fa-solid fa-chevron-up" id="nddtTableToggleIcon"></i> Thu gọn' +
      '</div>' +
      '</div>' +
      '<div id="reportNddtTableContainer" class="table-container" style="padding: 0; margin: 0; display: block;">' +
      '<table class="data-table" style="margin: 0; font-size: 0.82rem;">' +
      '<thead>' +
      '<tr>' +
      '<th style="width: 5%; text-align: center;">STT</th>' +
      '<th style="width: 32%; text-align: left;">TIÊU CHÍ ĐÁNH GIÁ</th>' +
      '<th style="width: 11%; text-align: center;" style="color: #137333;">TỐT (4)</th>' +
      '<th style="width: 11%; text-align: center;" style="color: #34A853;">KHÁ (3)</th>' +
      '<th style="width: 11%; text-align: center;" style="color: #F59E0B;">BÌNH THƯỜNG (2)</th>' +
      '<th style="width: 11%; text-align: center;" style="color: #EF4444;">HẠN CHẾ (1)</th>' +
      '<th style="width: 9%; text-align: center;">TỔNG SỐ</th>' +
      '<th style="width: 10%; text-align: center;">ĐIỂM TB (4.0)</th>' +
      '</tr>' +
      '</thead>' +
      '<tbody>';

    let tableRowsHtml = '';

    // Helper to generate 3 criteria rows for a cohort
    function buildCohortCriteriaRows(cohort, colorTheme) {
      if (!cohort) return '';
      const cohortIsOld = cohort.template === 'old' || cohort.isOldTemplate || isOld;
      const c1N = cohort.c1 && cohort.c1.name ? cohort.c1.name : (cohortIsOld ? '1. Đáp ứng mong muốn' : '1. Phù hợp vị trí CV');
      const c2N = cohort.c2 && cohort.c2.name ? cohort.c2.name : (cohortIsOld ? '2. Liên quan công việc' : '2. Thực tiễn');
      const c3N = cohort.c3 && cohort.c3.name ? cohort.c3.name : (cohortIsOld ? '3. Ứng dụng thực tế' : '3. Áp dụng kiến thức');
      const list = [
        { ...(cohort.c1 || {}), name: c1N },
        { ...(cohort.c2 || {}), name: c2N },
        { ...(cohort.c3 || {}), name: c3N }
      ];
      return list.map((c, i) => {
        const tot = c.total || (c.n4 + c.n3 + c.n2 + c.n1) || 1;
        const r4 = ((c.n4 / tot) * 100).toFixed(1);
        const r3 = ((c.n3 / tot) * 100).toFixed(1);
        const r2 = ((c.n2 / tot) * 100).toFixed(1);
        const r1 = ((c.n1 / tot) * 100).toFixed(1);

        return '<tr>' +
          '<td style="text-align: center; color: #64748B;">' + (i + 1) + '</td>' +
          '<td style="font-weight: 600; color: #1E293B;">' + c.name + '</td>' +
          '<td style="text-align: center;"><strong style="color: #137333;">' + r4 + '%</strong> <span style="font-size: 0.75rem; color: #64748B;">(' + (c.n4 || 0) + ')</span></td>' +
          '<td style="text-align: center;"><strong style="color: #34A853;">' + r3 + '%</strong> <span style="font-size: 0.75rem; color: #64748B;">(' + (c.n3 || 0) + ')</span></td>' +
          '<td style="text-align: center;"><strong style="color: #F59E0B;">' + r2 + '%</strong> <span style="font-size: 0.75rem; color: #64748B;">(' + (c.n2 || 0) + ')</span></td>' +
          '<td style="text-align: center;"><strong style="color: #EF4444;">' + r1 + '%</strong> <span style="font-size: 0.75rem; color: #64748B;">(' + (c.n1 || 0) + ')</span></td>' +
          '<td style="text-align: center; font-weight: 700;">' + tot + '</td>' +
          '<td style="text-align: center; font-weight: 800; color: ' + colorTheme + ';">' + Number(c.score || 0).toFixed(2) + '</td>' +
          '</tr>';
      }).join('');
    }

    if (isMulti && nddtData.direct && nddtData.online) {
      // MULTI-FORMAT MODE: SECTION A + SECTION B + GRAND AVERAGE
      const dir = nddtData.direct;
      const onl = nddtData.online;
      const ovr = nddtData.overall || activeItem;
      const subDir = dir.subtotal || { n4: dir.c1.n4 + dir.c2.n4 + dir.c3.n4, n3: dir.c1.n3 + dir.c2.n3 + dir.c3.n3, n2: dir.c1.n2 + dir.c2.n2 + dir.c3.n2, n1: dir.c1.n1 + dir.c2.n1 + dir.c3.n1, total: dir.c1.total + dir.c2.total + dir.c3.total, score: dir.score };
      const subOnl = onl.subtotal || { n4: onl.c1.n4 + onl.c2.n4 + onl.c3.n4, n3: onl.c1.n3 + onl.c2.n3 + onl.c3.n3, n2: onl.c1.n2 + onl.c2.n2 + onl.c3.n2, n1: onl.c1.n1 + onl.c2.n1 + onl.c3.n1, total: onl.c1.total + onl.c2.total + onl.c3.total, score: onl.score };
      const subOvr = ovr.subtotal || { n4: subDir.n4 + subOnl.n4, n3: subDir.n3 + subOnl.n3, n2: subDir.n2 + subOnl.n2, n1: subDir.n1 + subOnl.n1, total: subDir.total + subOnl.total, score: ovr.score };

      tableRowsHtml +=
        // Group Header A
        '<tr style="background: #F1F5F9; font-weight: 800; color: #1E293B;">' +
        '<td colspan="8" style="padding: 0.55rem 0.85rem;"><i class="fa-solid fa-user-group" style="color: #137333; margin-right: 0.35rem;"></i> A. HÌNH THỨC TRỰC TIẾP</td>' +
        '</tr>' +
        buildCohortCriteriaRows(dir, '#137333') +
        // Subtotal Direct Row
        '<tr style="background: #F8FAFC; font-weight: 800; border-top: 1px solid #CBD5E1; border-bottom: 2px solid #CBD5E1;">' +
        '<td></td>' +
        '<td style="color: #137333;">Cộng hình thức Trực tiếp</td>' +
        '<td style="text-align: center; color: #137333;"><strong>' + (subDir.total > 0 ? (((subDir.n4) / subDir.total) * 100).toFixed(1) + '%' : '—') + '</strong>' + (subDir.total > 0 ? ' <span style="font-size: 0.75rem; color: #64748B;">(' + subDir.n4 + ')</span>' : '') + '</td>' +
        '<td style="text-align: center; color: #34A853;"><strong>' + (subDir.total > 0 ? (((subDir.n3) / subDir.total) * 100).toFixed(1) + '%' : '—') + '</strong>' + (subDir.total > 0 ? ' <span style="font-size: 0.75rem; color: #64748B;">(' + subDir.n3 + ')</span>' : '') + '</td>' +
        '<td style="text-align: center; color: #F59E0B;"><strong>' + (subDir.total > 0 ? (((subDir.n2) / subDir.total) * 100).toFixed(1) + '%' : '—') + '</strong>' + (subDir.total > 0 ? ' <span style="font-size: 0.75rem; color: #64748B;">(' + subDir.n2 + ')</span>' : '') + '</td>' +
        '<td style="text-align: center; color: #EF4444;"><strong>' + (subDir.total > 0 ? (((subDir.n1) / subDir.total) * 100).toFixed(1) + '%' : '—') + '</strong>' + (subDir.total > 0 ? ' <span style="font-size: 0.75rem; color: #64748B;">(' + subDir.n1 + ')</span>' : '') + '</td>' +
        '<td style="text-align: center; font-weight: 800;">' + subDir.total + '</td>' +
        '<td style="text-align: center; font-weight: 800; color: #137333; font-size: 0.95rem;">' + subDir.score.toFixed(2) + '</td>' +
        '</tr>' +

        // Group Header B
        '<tr style="background: #F1F5F9; font-weight: 800; color: #1E293B;">' +
        '<td colspan="8" style="padding: 0.55rem 0.85rem;"><i class="fa-solid fa-shapes" style="color: #7E22CE; margin-right: 0.35rem;"></i> B. HÌNH THỨC TRỰC TIẾP KẾT HỢP TRỰC TUYẾN</td>' +
        '</tr>' +
        buildCohortCriteriaRows(onl, '#7E22CE') +
        // Subtotal Online Row
        '<tr style="background: #F8FAFC; font-weight: 800; border-top: 1px solid #CBD5E1; border-bottom: 2px solid #CBD5E1;">' +
        '<td></td>' +
        '<td style="color: #7E22CE;">Cộng hình thức Trực tiếp kết hợp Trực tuyến</td>' +
        '<td style="text-align: center; color: #137333;"><strong>' + (subOnl.total > 0 ? (((subOnl.n4) / subOnl.total) * 100).toFixed(1) + '%' : '—') + '</strong>' + (subOnl.total > 0 ? ' <span style="font-size: 0.75rem; color: #64748B;">(' + subOnl.n4 + ')</span>' : '') + '</td>' +
        '<td style="text-align: center; color: #34A853;"><strong>' + (subOnl.total > 0 ? (((subOnl.n3) / subOnl.total) * 100).toFixed(1) + '%' : '—') + '</strong>' + (subOnl.total > 0 ? ' <span style="font-size: 0.75rem; color: #64748B;">(' + subOnl.n3 + ')</span>' : '') + '</td>' +
        '<td style="text-align: center; color: #F59E0B;"><strong>' + (subOnl.total > 0 ? (((subOnl.n2) / subOnl.total) * 100).toFixed(1) + '%' : '—') + '</strong>' + (subOnl.total > 0 ? ' <span style="font-size: 0.75rem; color: #64748B;">(' + subOnl.n2 + ')</span>' : '') + '</td>' +
        '<td style="text-align: center; color: #EF4444;"><strong>' + (subOnl.total > 0 ? (((subOnl.n1) / subOnl.total) * 100).toFixed(1) + '%' : '—') + '</strong>' + (subOnl.total > 0 ? ' <span style="font-size: 0.75rem; color: #64748B;">(' + subOnl.n1 + ')</span>' : '') + '</td>' +
        '<td style="text-align: center; font-weight: 800;">' + subOnl.total + '</td>' +
        '<td style="text-align: center; font-weight: 800; color: #7E22CE; font-size: 0.95rem;">' + subOnl.score.toFixed(2) + '</td>' +
        '</tr>' +

        // GRAND AVERAGE ROW
        '<tr style="background: #FFF1F2; font-weight: 800; border-top: 2px solid var(--brand-primary);">' +
        '<td></td>' +
        '<td style="color: var(--brand-primary); text-transform: uppercase;">ĐIỂM TRUNG BÌNH CHUNG NỘI DUNG ĐÀO TẠO</td>' +
        '<td style="text-align: center; color: #137333;"><strong>' + (subOvr.total > 0 ? (((subOvr.n4) / subOvr.total) * 100).toFixed(1) + '%' : '—') + '</strong>' + (subOvr.total > 0 ? ' <span style="font-size: 0.75rem; color: #64748B;">(' + subOvr.n4 + ')</span>' : '') + '</td>' +
        '<td style="text-align: center; color: #34A853;"><strong>' + (subOvr.total > 0 ? (((subOvr.n3) / subOvr.total) * 100).toFixed(1) + '%' : '—') + '</strong>' + (subOvr.total > 0 ? ' <span style="font-size: 0.75rem; color: #64748B;">(' + subOvr.n3 + ')</span>' : '') + '</td>' +
        '<td style="text-align: center; color: #F59E0B;"><strong>' + (subOvr.total > 0 ? (((subOvr.n2) / subOvr.total) * 100).toFixed(1) + '%' : '—') + '</strong>' + (subOvr.total > 0 ? ' <span style="font-size: 0.75rem; color: #64748B;">(' + subOvr.n2 + ')</span>' : '') + '</td>' +
        '<td style="text-align: center; color: #EF4444;"><strong>' + (subOvr.total > 0 ? (((subOvr.n1) / subOvr.total) * 100).toFixed(1) + '%' : '—') + '</strong>' + (subOvr.total > 0 ? ' <span style="font-size: 0.75rem; color: #64748B;">(' + subOvr.n1 + ')</span>' : '') + '</td>' +
        '<td style="text-align: center; font-weight: 800; color: var(--brand-primary);">' + subOvr.total + '</td>' +
        '<td style="text-align: center; font-weight: 800; color: var(--brand-primary); font-size: 1.05rem;">' + subOvr.score.toFixed(2) + '</td>' +
        '</tr>';
    } else {
      // SINGLE-FORMAT MODE
      tableRowsHtml +=
        buildCohortCriteriaRows(activeItem, 'var(--brand-primary)') +
        '<tr style="background: #FFF1F2; font-weight: 800; border-top: 2px solid var(--brand-primary);">' +
        '<td></td>' +
        '<td style="color: var(--brand-primary); text-transform: uppercase;">ĐIỂM TRUNG BÌNH CHUNG NỘI DUNG ĐÀO TẠO</td>' +
        '<td style="text-align: center; color: #137333;"><strong>' + (((c1.n4 + c2.n4 + c3.n4) / (c1.total + c2.total + c3.total || 1)) * 100).toFixed(1) + '%</strong> <span style="font-size: 0.75rem; color: #64748B;">(' + (c1.n4 + c2.n4 + c3.n4) + ')</span></td>' +
        '<td style="text-align: center; color: #34A853;"><strong>' + (((c1.n3 + c2.n3 + c3.n3) / (c1.total + c2.total + c3.total || 1)) * 100).toFixed(1) + '%</strong> <span style="font-size: 0.75rem; color: #64748B;">(' + (c1.n3 + c2.n3 + c3.n3) + ')</span></td>' +
        '<td style="text-align: center; color: #F59E0B;"><strong>' + (((c1.n2 + c2.n2 + c3.n2) / (c1.total + c2.total + c3.total || 1)) * 100).toFixed(1) + '%</strong> <span style="font-size: 0.75rem; color: #64748B;">(' + (c1.n2 + c2.n2 + c3.n2) + ')</span></td>' +
        '<td style="text-align: center; color: #EF4444;"><strong>' + (((c1.n1 + c2.n1 + c3.n1) / (c1.total + c2.total + c3.total || 1)) * 100).toFixed(1) + '%</strong> <span style="font-size: 0.75rem; color: #64748B;">(' + (c1.n1 + c2.n1 + c3.n1) + ')</span></td>' +
        '<td style="text-align: center; font-weight: 800; color: var(--brand-primary);">' + (c1.total + c2.total + c3.total) + '</td>' +
        '<td style="text-align: center; font-weight: 800; color: var(--brand-primary); font-size: 1.05rem;">' + overallScore.toFixed(2) + '</td>' +
        '</tr>';
    }

    containerElem.innerHTML = sectionHtml + tableRowsHtml + '</tbody></table></div></div>';

    // Render 100% Horizontal Stacked Bar Chart with Chart.js
    renderNddtChartByFilter(containerElem, 'all');
  }

  function renderNddtChartByFilter(containerElem, filter) {
    const ctx = document.getElementById('reportNddtStackedBarChart');
    if (!ctx || typeof Chart === 'undefined') return;

    if (reportCharts.nddtStacked) {
      try { reportCharts.nddtStacked.destroy(); } catch (e) { }
    }

    const nddtData = containerElem._nddtData;
    if (!nddtData) return;

    let targetItem = nddtData.overall || nddtData;
    if (filter === 'direct' && nddtData.direct) targetItem = nddtData.direct;
    else if (filter === 'online' && nddtData.online) targetItem = nddtData.online;

    const isOld = targetItem.template === 'old' || targetItem.isOldTemplate || nddtData.template === 'old';
    const c1DefName = isOld ? '1. Đáp ứng mong muốn' : '1. Phù hợp vị trí CV';
    const c2DefName = isOld ? '2. Liên quan công việc' : '2. Thực tiễn';
    const c3DefName = isOld ? '3. Ứng dụng thực tế' : '3. Áp dụng kiến thức';

    const c1 = targetItem.c1 || { n4: 0, n3: 0, n2: 0, n1: 0, total: 1, score: 0 };
    const c2 = targetItem.c2 || { n4: 0, n3: 0, n2: 0, n1: 0, total: 1, score: 0 };
    const c3 = targetItem.c3 || { n4: 0, n3: 0, n2: 0, n1: 0, total: 1, score: 0 };

    const cList = [
      { name: (targetItem.c1 && targetItem.c1.name) ? targetItem.c1.name : c1DefName, ...c1 },
      { name: (targetItem.c2 && targetItem.c2.name) ? targetItem.c2.name : c2DefName, ...c2 },
      { name: (targetItem.c3 && targetItem.c3.name) ? targetItem.c3.name : c3DefName, ...c3 }
    ];

    const labels = cList.map(c => c.name);
    const dataGood = [];
    const dataFair = [];
    const dataNorm = [];
    const dataLimit = [];

    cList.forEach(c => {
      const tot = c.total || (c.n4 + c.n3 + c.n2 + c.n1) || 1;
      dataGood.push(Number(((c.n4 / tot) * 100).toFixed(1)));
      dataFair.push(Number(((c.n3 / tot) * 100).toFixed(1)));
      dataNorm.push(Number(((c.n2 / tot) * 100).toFixed(1)));
      dataLimit.push(Number(((c.n1 / tot) * 100).toFixed(1)));
    });

    reportCharts.nddtStacked = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [
          { label: 'Tốt', data: dataGood, backgroundColor: '#137333', barThickness: 24 },
          { label: 'Khá', data: dataFair, backgroundColor: '#34A853', barThickness: 24 },
          { label: 'Bình thường', data: dataNorm, backgroundColor: '#F59E0B', barThickness: 24 },
          { label: 'Hạn chế', data: dataLimit, backgroundColor: '#EF4444', barThickness: 24 }
        ]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              title: (items) => items[0].label,
              label: (item) => {
                const idx = item.dataIndex;
                const c = cList[idx];
                let count = 0;
                if (item.datasetIndex === 0) count = c.n4;
                else if (item.datasetIndex === 1) count = c.n3;
                else if (item.datasetIndex === 2) count = c.n2;
                else count = c.n1;
                return item.dataset.label + ': ' + item.raw + '% (' + count + ' lượt)';
              },
              afterBody: (items) => {
                const idx = items[0].dataIndex;
                return ['--------------------', 'Điểm trung bình: ' + cList[idx].score.toFixed(2) + ' / 4.00'];
              }
            }
          }
        },
        scales: {
          x: {
            stacked: true,
            min: 0,
            max: 100,
            ticks: { callback: v => v + '%' },
            grid: { color: '#F1F5F9' }
          },
          y: {
            stacked: true,
            ticks: { font: { weight: '700', size: 11 }, color: '#1E293B' },
            grid: { display: false }
          }
        }
      }
    });

    // Update KPI cards in Section I if filter changes
    const kpiScoreElem = document.getElementById('nddtKpiScore');
    const kpiRatingElem = document.getElementById('nddtKpiRating');
    const kpiPosElem = document.getElementById('nddtKpiPosRate');
    const kpiPosDetailElem = document.getElementById('nddtKpiPosDetail');
    const kpiVotesElem = document.getElementById('nddtKpiVotes');
    const kpiVotesDetailElem = document.getElementById('nddtKpiVotesDetail');

    if (kpiScoreElem) {
      const score = Number(targetItem.score || targetItem.diem_tb || 0);
      kpiScoreElem.innerHTML = score.toFixed(2) + ' <span style="font-size: 0.85rem; font-weight: 600; color: #64748B;">/ 4.00</span>';
      let rText = 'Đánh giá Xuất sắc';
      if (score < 3.0) rText = 'Đánh giá Cần cải thiện';
      else if (score < 3.5) rText = 'Đánh giá Đạt yêu cầu';
      else if (score < 3.7) rText = 'Đánh giá Tốt';
      if (kpiRatingElem) kpiRatingElem.innerHTML = '<i class="fa-solid fa-circle-check"></i> ' + rText;
    }
    if (kpiPosElem) {
      const pos = Number(targetItem.posRate || targetItem.ty_le_tich_cuc || 0);
      kpiPosElem.textContent = pos.toFixed(1) + '%';
      if (kpiPosDetailElem) {
        kpiPosDetailElem.textContent = (c1.n4 + c1.n3 + c2.n4 + c2.n3 + c3.n4 + c3.n3) + ' / ' + (c1.total + c2.total + c3.total) + ' lượt đánh giá tích cực';
      }
    }
    if (kpiVotesElem) {
      const v = Number(targetItem.votes || targetItem.tong_phieu || 0);
      kpiVotesElem.innerHTML = v.toLocaleString('vi-VN') + ' <span style="font-size: 0.85rem; font-weight: 600; color: #64748B;">phiếu</span>';
      if (kpiVotesDetailElem) {
        kpiVotesDetailElem.textContent = filter === 'direct' ? 'Hình thức Trực tiếp' : (filter === 'online' ? 'Hình thức Trực tiếp kết hợp Trực tuyến' : '100% phản hồi được kiểm định');
      }
    }

    const calloutElem = document.getElementById('nddtStorytellingCallout');
    if (calloutElem) {
      let highestCrit = cList[0];
      let lowestCrit = cList[0];
      cList.forEach(c => {
        if (Number(c.score || 0) > Number(highestCrit.score || 0)) highestCrit = c;
        if (Number(c.score || 0) < Number(lowestCrit.score || 0)) lowestCrit = c;
      });
      calloutElem.innerHTML =
        '<div style="display: flex; align-items: center; gap: 0.4rem; color: #15803D; font-weight: 700;">' +
        '<i class="fa-solid fa-arrow-trend-up"></i> Tiêu chí cao nhất: ' +
        '<span style="color: #1E293B; font-weight: 600;">' + highestCrit.name + ' (' + Number(highestCrit.score || 0).toFixed(2) + '/4.00)</span>' +
        '</div>' +
        '<div style="width: 1px; height: 16px; background: #CBD5E1;" class="no-mobile"></div>' +
        '<div style="display: flex; align-items: center; gap: 0.4rem; color: #B45309; font-weight: 700;">' +
        '<i class="fa-solid fa-triangle-exclamation"></i> Cần quan tâm: ' +
        '<span style="color: #1E293B; font-weight: 600;">' + lowestCrit.name + ' (' + Number(lowestCrit.score || 0).toFixed(2) + '/4.00)</span>' +
        '</div>' +
        '<div style="margin-left: auto; font-size: 0.75rem; color: #64748B; font-style: italic;">' +
        '<i class="fa-solid fa-hand-pointer"></i> Di chuột hoặc nhấp vào biểu đồ/chú giải để tương tác phân tích' +
        '</div>';
    }
  }

  function filterReportNddtFormat(btn, filter) {
    if (!btn) return;
    const parent = btn.parentElement;
    if (parent) {
      parent.querySelectorAll('.btn-slicer').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }
    const container = document.getElementById('reportNddtSection');
    if (container) {
      renderNddtChartByFilter(container, filter);
    }
  }
  window.filterReportNddtFormat = filterReportNddtFormat;

  function toggleNddtTableDetails() {
    const tableContainer = document.getElementById('reportNddtTableContainer');
    const toggleText = document.getElementById('nddtTableToggleText');
    if (!tableContainer || !toggleText) return;

    if (tableContainer.style.display === 'none') {
      tableContainer.style.display = 'block';
      toggleText.innerHTML = '<i class="fa-solid fa-chevron-up"></i> Thu gọn';
    } else {
      tableContainer.style.display = 'none';
      toggleText.innerHTML = '<i class="fa-solid fa-chevron-down"></i> Xem chi tiết';
    }
  }
  window.toggleNddtTableDetails = toggleNddtTableDetails;



  // --- UI RENDERER 4: SECTION II - EXECUTIVE PPHT (PHƯƠNG PHÁP & HÌNH THỨC ĐÀO TẠO) ---
  function renderExecutivePphtSection(containerElem, pphtData, options) {
    if (!containerElem) return;
    const isProgram = options && options.isProgram;
    const title = (options && options.title) || (isProgram ? 'II. TỔNG HỢP ĐÁNH GIÁ PHƯƠNG PHÁP & HÌNH THỨC ĐÀO TẠO (TOÀN CHƯƠNG TRÌNH)' : 'II. ĐÁNH GIÁ VỀ PHƯƠNG PHÁP & HÌNH THỨC ĐÀO TẠO');

    let directItem = null;
    let hybridItem = null;
    let overallItem = null;

    if (isProgram) {
      directItem = pphtData ? pphtData.pphtDirect : null;
      hybridItem = pphtData ? pphtData.pphtHybrid : null;
      overallItem = pphtData ? pphtData.pphtOverall : null;
    } else {
      if (pphtData && pphtData.formats) {
        directItem = pphtData.formats['Trực tiếp'] || null;
        hybridItem = pphtData.formats['Trực tiếp kết hợp Trực tuyến'] || pphtData.formats['Trực tuyến'] || null;
        if (directItem || hybridItem) {
          overallItem = {
            score: pphtData.score || 0,
            posRate: pphtData.posRate || 0,
            total: pphtData.votes || 0
          };
        }
      } else if (pphtData) {
        const isHyb = (pphtData.hinh_thuc_hoc || '').toLowerCase().includes('tuyến') || (pphtData.hinh_thuc_hoc || '').toLowerCase().includes('kết hợp');
        const it = {
          c1: { score: pphtData.c1_score || 0, posRate: pphtData.c1_pos || 0, n4: pphtData.c1_4 || 0, n3: pphtData.c1_3 || 0, n2: pphtData.c1_2 || 0, n1: pphtData.c1_1 || 0, total: pphtData.c1_n || pphtData.tong_phieu || 0 },
          c2: { score: pphtData.c2_score || 0, posRate: pphtData.c2_pos || 0, n4: pphtData.c2_4 || 0, n3: pphtData.c2_3 || 0, n2: pphtData.c2_2 || 0, n1: pphtData.c2_1 || 0, total: pphtData.c2_n || pphtData.tong_phieu || 0 },
          subtotal: { score: pphtData.diem_tb || 0, posRate: pphtData.ty_le_tich_cuc || 0, total: (pphtData.tong_phieu || 0) * 2 }
        };
        if (isHyb) hybridItem = it;
        else directItem = it;
        overallItem = { score: pphtData.diem_tb || 0, posRate: pphtData.ty_le_tich_cuc || 0, total: (pphtData.tong_phieu || 0) * 2 };
      }
    }

    const hasData = directItem || hybridItem || overallItem;
    if (!hasData) {
      containerElem.innerHTML =
        '<div class="report-print-visual">' +
        '<div style="border-bottom: 1px solid #E2E8F0; padding-bottom: 0.65rem; margin-bottom: 0.85rem;">' +
        '<h3 style="margin: 0; font-size: 1.05rem; font-weight: 800; color: var(--brand-primary); display: flex; align-items: center; gap: 0.5rem;">' +
        '<i class="fa-solid fa-chalkboard-user"></i> ' + title +
        '</h3>' +
        '</div>' +
        '<div style="padding: 1.5rem; background: #F8FAFC; border: 1px dashed #CBD5E1; border-radius: 8px; text-align: center; color: var(--text-muted); font-style: italic;">' +
        '<i class="fa-solid fa-circle-exclamation" style="margin-right: 0.4rem; color: #94A3B8;"></i> ' +
        'Chưa có dữ liệu đánh giá phương pháp & hình thức' +
        '</div>' +
        '</div>';
      return;
    }

    // Extract summary metrics
    const overallScore = overallItem ? (overallItem.subtotal ? overallItem.subtotal.score : overallItem.score) : ((directItem ? directItem.subtotal.score : (hybridItem ? hybridItem.subtotal.score : 0)));
    const posRate = overallItem ? (overallItem.subtotal ? overallItem.subtotal.posRate : overallItem.posRate) : ((directItem ? directItem.subtotal.posRate : (hybridItem ? hybridItem.subtotal.posRate : 0)));
    const totalVotes = (directItem ? directItem.c1.total : 0) + (hybridItem ? hybridItem.c1.total : 0);

    const curFilter = reportState.pphtFormatFilter || 'all';

    // Store references on container for slicer filtering
    containerElem._directItem = directItem;
    containerElem._hybridItem = hybridItem;
    containerElem._overallItem = overallItem;

    const sectionHtml =
      '<div class="report-print-visual">' +
      '<div class="report-print-heading" style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #E2E8F0; padding-bottom: 0.65rem; margin-bottom: 1rem; flex-wrap: wrap; gap: 0.5rem;">' +
      '<div>' +
      '<h3 style="margin: 0; font-size: 1.05rem; font-weight: 800; color: var(--brand-primary); display: flex; align-items: center; gap: 0.5rem;">' +
      '<i class="fa-solid fa-chalkboard-user"></i> ' + title +
      '</h3>' +
      '<div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 0.15rem;">Đánh giá 2 tiêu chí cốt lõi: Hoạt động học tập & Hình thức đào tạo • Thang điểm chuẩn hóa 4.00</div>' +
      '</div>' +
      '<div style="font-size: 0.8rem; font-weight: 700; color: #64748B; background: #F1F5F9; padding: 0.25rem 0.65rem; border-radius: 6px;">' +
      'Thang điểm: 4.00' +
      '</div>' +
      '</div>' +

      // TẦNG 1: EXECUTIVE KPI SUMMARY
      '<div style="margin-bottom: 1.15rem;">' +
      '<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 0.85rem; margin-bottom: 0.85rem;">' +
      // KPI 1: Điểm trung bình chung
      '<div style="background: white; border: 1px solid #E2E8F0; border-left: 4px solid var(--brand-primary); border-radius: 8px; padding: 0.85rem 1rem;">' +
      '<div style="display: flex; justify-content: space-between; align-items: center;">' +
      '<span style="font-size: 0.72rem; font-weight: 700; color: #64748B; text-transform: uppercase;">ĐIỂM TRUNG BÌNH CHUNG</span>' +
      '<div style="width: 26px; height: 26px; border-radius: 50%; background: #FFF1F2; display: flex; align-items: center; justify-content: center; color: var(--brand-primary);"><i class="fa-solid fa-award"></i></div>' +
      '</div>' +
      '<div style="font-size: 1.7rem; font-weight: 800; color: var(--brand-primary); line-height: 1.2; margin-top: 0.25rem;">' +
      Number(overallScore).toFixed(2) + ' <span style="font-size: 0.85rem; font-weight: 600; color: #64748B;">/ 4.00</span>' +
      '</div>' +
      '<div style="font-size: 0.75rem; font-weight: 600; color: #15803D; margin-top: 0.25rem; display: flex; align-items: center; gap: 0.3rem;">' +
      '<i class="fa-solid fa-circle-check"></i> Đánh giá Xuất sắc' +
      '</div>' +
      '</div>' +

      // KPI 2: Tỷ lệ đánh giá tích cực
      '<div style="background: white; border: 1px solid #E2E8F0; border-left: 4px solid #15803D; border-radius: 8px; padding: 0.85rem 1rem;">' +
      '<div style="display: flex; justify-content: space-between; align-items: center;">' +
      '<span style="font-size: 0.72rem; font-weight: 700; color: #64748B; text-transform: uppercase;">TỶ LỆ TÍCH CỰC (TỐT + KHÁ)</span>' +
      '<div style="width: 26px; height: 26px; border-radius: 50%; background: #DCFCE7; display: flex; align-items: center; justify-content: center; color: #15803D;"><i class="fa-solid fa-thumbs-up"></i></div>' +
      '</div>' +
      '<div style="font-size: 1.7rem; font-weight: 800; color: #15803D; line-height: 1.2; margin-top: 0.25rem;">' +
      Number(posRate).toFixed(1) + '%' +
      '</div>' +
      '<div style="font-size: 0.75rem; color: #64748B; margin-top: 0.25rem;">' +
      'Tỷ lệ đồng thuận cao trên toàn bộ các hình thức' +
      '</div>' +
      '</div>' +

      // KPI 3: Tổng số phiếu khảo sát
      '<div style="background: white; border: 1px solid #E2E8F0; border-left: 4px solid #0284C7; border-radius: 8px; padding: 0.85rem 1rem;">' +
      '<div style="display: flex; justify-content: space-between; align-items: center;">' +
      '<span style="font-size: 0.72rem; font-weight: 700; color: #64748B; text-transform: uppercase;">TỔNG LƯỢT ĐÁNH GIÁ HỢP LỆ</span>' +
      '<div style="width: 26px; height: 26px; border-radius: 50%; background: #E0F2FE; display: flex; align-items: center; justify-content: center; color: #0284C7;"><i class="fa-solid fa-square-poll-horizontal"></i></div>' +
      '</div>' +
      '<div style="font-size: 1.7rem; font-weight: 800; color: #0284C7; line-height: 1.2; margin-top: 0.25rem;">' +
      totalVotes.toLocaleString('vi-VN') + ' <span style="font-size: 0.85rem; font-weight: 600; color: #64748B;">phiếu</span>' +
      '</div>' +
      '<div style="font-size: 0.75rem; color: #64748B; margin-top: 0.25rem;">' +
      (directItem && hybridItem ? 'Gồm cả Trực tiếp và Trực tiếp kết hợp Trực tuyến' : 'Dữ liệu khảo sát chuẩn hóa') +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>' +

      // TẦNG 2: FORMAT SLICERS & 100% HORIZONTAL STACKED BAR CHART
      '<div class="report-print-visual" style="background: white; border: 1px solid #E2E8F0; border-radius: 8px; padding: 1.15rem; margin-bottom: 1.15rem;">' +
      '<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.85rem; flex-wrap: wrap; gap: 0.5rem;">' +
      '<div style="font-size: 0.88rem; font-weight: 800; color: #1E293B; display: flex; align-items: center; gap: 0.4rem;">' +
      '<i class="fa-solid fa-chart-column" style="color: var(--brand-primary);"></i> PHÂN BỐ TỶ LỆ 4 MỨC ĐÁNH GIÁ THEO TIÊU CHÍ (100%)' +
      '</div>' +

      // Slicers: Tất cả, Trực tiếp, Trực tiếp kết hợp Trực tuyến
      '<div style="display: inline-flex; gap: 0.4rem; align-items: center;" id="pphtFormatSlicersGroup">' +
      '<button type="button" class="btn btn-sm ' + (curFilter === 'all' ? 'active' : '') + '" onclick="setReportPphtFormatFilter(\'all\')" style="padding: 0.25rem 0.65rem; font-size: 0.75rem; font-weight: 700; border-radius: 4px; ' + (curFilter === 'all' ? 'background: #1E293B; color: white;' : 'background: #F1F5F9; color: #475569;') + '">' +
      'Tất cả hình thức' +
      '</button>' +
      (directItem ?
        '<button type="button" class="btn btn-sm ' + (curFilter === 'direct' ? 'active' : '') + '" onclick="setReportPphtFormatFilter(\'direct\')" style="padding: 0.25rem 0.65rem; font-size: 0.75rem; font-weight: 700; border-radius: 4px; ' + (curFilter === 'direct' ? 'background: #137333; color: white;' : 'background: #E6F4EA; color: #137333;') + '">' +
        '<i class="fa-solid fa-user-group"></i> Trực tiếp' +
        '</button>' : '') +
      (hybridItem ?
        '<button type="button" class="btn btn-sm ' + (curFilter === 'hybrid' ? 'active' : '') + '" onclick="setReportPphtFormatFilter(\'hybrid\')" style="padding: 0.25rem 0.65rem; font-size: 0.75rem; font-weight: 700; border-radius: 4px; ' + (curFilter === 'hybrid' ? 'background: #7E22CE; color: white;' : 'background: #F3E8FF; color: #7E22CE;') + '">' +
        '<i class="fa-solid fa-shapes"></i> Trực tiếp kết hợp Trực tuyến' +
        '</button>' : '') +
      '</div>' +
      '</div>' +

      '</div>' +
      '</div>' +

      // TẦNG 3: BẢNG CHI TIẾT TỔNG HỢP (IDENTICAL TO PART IV REFERENCE TABLE)
      '<div class="report-print-visual" style="background: white; border: 1px solid #E2E8F0; border-radius: 8px; overflow: hidden;">' +
      '<div class="report-print-heading" style="padding: 0.75rem 1rem; background: #F8FAFC; border-bottom: 1px solid #E2E8F0; font-size: 0.85rem; font-weight: 800; color: #1E293B; display: flex; align-items: center; gap: 0.4rem;">' +
      '<i class="fa-solid fa-table-list" style="color: var(--brand-primary);"></i> BẢNG TỔNG HỢP ĐÁNH GIÁ PHƯƠNG PHÁP & HÌNH THỨC ĐÀO TẠO' +
      '</div>' +
      '<div class="table-container" style="padding: 0; margin: 0;">' +
      '<table class="data-table" style="margin: 0; font-size: 0.82rem;">' +
      '<thead>' +
      '<tr>' +
      '<th style="width: 5%; text-align: center;">STT</th>' +
      '<th style="width: 32%;">TIÊU CHÍ ĐÁNH GIÁ</th>' +
      '<th style="width: 11%; text-align: center;" style="color: #137333;">TỐT (4)</th>' +
      '<th style="width: 11%; text-align: center;" style="color: #34A853;">KHÁ (3)</th>' +
      '<th style="width: 11%; text-align: center;" style="color: #F59E0B;">BÌNH THƯỜNG (2)</th>' +
      '<th style="width: 11%; text-align: center;" style="color: #EF4444;">HẠN CHẾ (1)</th>' +
      '<th style="width: 9%; text-align: center;">TỔNG SỐ</th>' +
      '<th style="width: 10%; text-align: center;">ĐIỂM TB (4.0)</th>' +
      '</tr>' +
      '</thead>' +
      '<tbody>';

    let tableRowsHtml = '';

    // SECTION A: DIRECT FORMAT
    if (directItem) {
      const c1 = directItem.c1;
      const c2 = directItem.c2;
      const sub = directItem.subtotal || { score: directItem.score || 0, posRate: directItem.posRate || 0, total: ((directItem.c1 ? directItem.c1.total : 0) + (directItem.c2 ? directItem.c2.total : 0)) || directItem.votes || 0 };

      tableRowsHtml +=
        // Group Header A
        '<tr style="background: #F1F5F9; font-weight: 800; color: #1E293B;">' +
        '<td colspan="8" style="padding: 0.55rem 0.85rem;"><i class="fa-solid fa-user-group" style="color: #137333; margin-right: 0.35rem;"></i> A. HÌNH THỨC TRỰC TIẾP</td>' +
        '</tr>' +

        // Criterion 1
        '<tr>' +
        '<td style="text-align: center; color: #64748B;">1</td>' +
        '<td style="font-weight: 600;">Hoạt động học tập</td>' +
        '<td style="text-align: center;"><strong style="color: #137333;">' + ((c1.n4 / c1.total) * 100).toFixed(1) + '%</strong> <span style="font-size: 0.75rem; color: #64748B;">(' + c1.n4 + ')</span></td>' +
        '<td style="text-align: center;"><strong style="color: #34A853;">' + ((c1.n3 / c1.total) * 100).toFixed(1) + '%</strong> <span style="font-size: 0.75rem; color: #64748B;">(' + c1.n3 + ')</span></td>' +
        '<td style="text-align: center;"><strong style="color: #F59E0B;">' + ((c1.n2 / c1.total) * 100).toFixed(1) + '%</strong> <span style="font-size: 0.75rem; color: #64748B;">(' + c1.n2 + ')</span></td>' +
        '<td style="text-align: center;"><strong style="color: #EF4444;">' + ((c1.n1 / c1.total) * 100).toFixed(1) + '%</strong> <span style="font-size: 0.75rem; color: #64748B;">(' + c1.n1 + ')</span></td>' +
        '<td style="text-align: center; font-weight: 700;">' + c1.total + '</td>' +
        '<td style="text-align: center; font-weight: 800; color: #137333;">' + c1.score.toFixed(2) + '</td>' +
        '</tr>' +

        // Criterion 2
        '<tr>' +
        '<td style="text-align: center; color: #64748B;">2</td>' +
        '<td style="font-weight: 600;">Hình thức đào tạo</td>' +
        '<td style="text-align: center;"><strong style="color: #137333;">' + ((c2.n4 / c2.total) * 100).toFixed(1) + '%</strong> <span style="font-size: 0.75rem; color: #64748B;">(' + c2.n4 + ')</span></td>' +
        '<td style="text-align: center;"><strong style="color: #34A853;">' + ((c2.n3 / c2.total) * 100).toFixed(1) + '%</strong> <span style="font-size: 0.75rem; color: #64748B;">(' + c2.n3 + ')</span></td>' +
        '<td style="text-align: center;"><strong style="color: #F59E0B;">' + ((c2.n2 / c2.total) * 100).toFixed(1) + '%</strong> <span style="font-size: 0.75rem; color: #64748B;">(' + c2.n2 + ')</span></td>' +
        '<td style="text-align: center;"><strong style="color: #EF4444;">' + ((c2.n1 / c2.total) * 100).toFixed(1) + '%</strong> <span style="font-size: 0.75rem; color: #64748B;">(' + c2.n1 + ')</span></td>' +
        '<td style="text-align: center; font-weight: 700;">' + c2.total + '</td>' +
        '<td style="text-align: center; font-weight: 800; color: #137333;">' + c2.score.toFixed(2) + '</td>' +
        '</tr>' +

        // Subtotal Direct Row
        '<tr style="background: #F8FAFC; font-weight: 800; border-top: 1px solid #CBD5E1; border-bottom: 2px solid #CBD5E1;">' +
        '<td></td>' +
        '<td style="color: #137333;">Cộng hình thức Trực tiếp</td>' +
        '<td style="text-align: center; color: #137333;"><strong>' + (sub.total > 0 ? (((c1.n4 + c2.n4) / sub.total) * 100).toFixed(1) + '%' : '—') + '</strong>' + (sub.total > 0 ? ' <span style="font-size: 0.75rem; color: #64748B;">(' + (c1.n4 + c2.n4) + ')</span>' : '') + '</td>' +
        '<td style="text-align: center; color: #34A853;"><strong>' + (sub.total > 0 ? (((c1.n3 + c2.n3) / sub.total) * 100).toFixed(1) + '%' : '—') + '</strong>' + (sub.total > 0 ? ' <span style="font-size: 0.75rem; color: #64748B;">(' + (c1.n3 + c2.n3) + ')</span>' : '') + '</td>' +
        '<td style="text-align: center; color: #F59E0B;"><strong>' + (sub.total > 0 ? (((c1.n2 + c2.n2) / sub.total) * 100).toFixed(1) + '%' : '—') + '</strong>' + (sub.total > 0 ? ' <span style="font-size: 0.75rem; color: #64748B;">(' + (c1.n2 + c2.n2) + ')</span>' : '') + '</td>' +
        '<td style="text-align: center; color: #EF4444;"><strong>' + (sub.total > 0 ? (((c1.n1 + c2.n1) / sub.total) * 100).toFixed(1) + '%' : '—') + '</strong>' + (sub.total > 0 ? ' <span style="font-size: 0.75rem; color: #64748B;">(' + (c1.n1 + c2.n1) + ')</span>' : '') + '</td>' +
        '<td style="text-align: center; font-weight: 800;">' + sub.total + '</td>' +
        '<td style="text-align: center; font-weight: 800; color: #137333; font-size: 0.95rem;">' + sub.score.toFixed(2) + '</td>' +
        '</tr>';
    }

    // SECTION B: HYBRID FORMAT
    if (hybridItem) {
      const c1 = hybridItem.c1;
      const c2 = hybridItem.c2;
      const sub = hybridItem.subtotal || { score: hybridItem.score || 0, posRate: hybridItem.posRate || 0, total: ((hybridItem.c1 ? hybridItem.c1.total : 0) + (hybridItem.c2 ? hybridItem.c2.total : 0)) || hybridItem.votes || 0 };

      tableRowsHtml +=
        // Group Header B
        '<tr style="background: #F1F5F9; font-weight: 800; color: #1E293B;">' +
        '<td colspan="8" style="padding: 0.55rem 0.85rem;"><i class="fa-solid fa-shapes" style="color: #7E22CE; margin-right: 0.35rem;"></i> B. HÌNH THỨC TRỰC TIẾP KẾT HỢP TRỰC TUYẾN</td>' +
        '</tr>' +

        // Criterion 1
        '<tr>' +
        '<td style="text-align: center; color: #64748B;">1</td>' +
        '<td style="font-weight: 600;">Hoạt động học tập</td>' +
        '<td style="text-align: center;"><strong style="color: #137333;">' + ((c1.n4 / c1.total) * 100).toFixed(1) + '%</strong> <span style="font-size: 0.75rem; color: #64748B;">(' + c1.n4 + ')</span></td>' +
        '<td style="text-align: center;"><strong style="color: #34A853;">' + ((c1.n3 / c1.total) * 100).toFixed(1) + '%</strong> <span style="font-size: 0.75rem; color: #64748B;">(' + c1.n3 + ')</span></td>' +
        '<td style="text-align: center;"><strong style="color: #F59E0B;">' + ((c1.n2 / c1.total) * 100).toFixed(1) + '%</strong> <span style="font-size: 0.75rem; color: #64748B;">(' + c1.n2 + ')</span></td>' +
        '<td style="text-align: center;"><strong style="color: #EF4444;">' + ((c1.n1 / c1.total) * 100).toFixed(1) + '%</strong> <span style="font-size: 0.75rem; color: #64748B;">(' + c1.n1 + ')</span></td>' +
        '<td style="text-align: center; font-weight: 700;">' + c1.total + '</td>' +
        '<td style="text-align: center; font-weight: 800; color: #7E22CE;">' + c1.score.toFixed(2) + '</td>' +
        '</tr>' +

        // Criterion 2
        '<tr>' +
        '<td style="text-align: center; color: #64748B;">2</td>' +
        '<td style="font-weight: 600;">Hình thức đào tạo</td>' +
        '<td style="text-align: center;"><strong style="color: #137333;">' + ((c2.n4 / c2.total) * 100).toFixed(1) + '%</strong> <span style="font-size: 0.75rem; color: #64748B;">(' + c2.n4 + ')</span></td>' +
        '<td style="text-align: center;"><strong style="color: #34A853;">' + ((c2.n3 / c2.total) * 100).toFixed(1) + '%</strong> <span style="font-size: 0.75rem; color: #64748B;">(' + c2.n3 + ')</span></td>' +
        '<td style="text-align: center;"><strong style="color: #F59E0B;">' + ((c2.n2 / c2.total) * 100).toFixed(1) + '%</strong> <span style="font-size: 0.75rem; color: #64748B;">(' + c2.n2 + ')</span></td>' +
        '<td style="text-align: center;"><strong style="color: #EF4444;">' + ((c2.n1 / c2.total) * 100).toFixed(1) + '%</strong> <span style="font-size: 0.75rem; color: #64748B;">(' + c2.n1 + ')</span></td>' +
        '<td style="text-align: center; font-weight: 700;">' + c2.total + '</td>' +
        '<td style="text-align: center; font-weight: 800; color: #7E22CE;">' + c2.score.toFixed(2) + '</td>' +
        '</tr>' +

        // Subtotal Hybrid Row
        '<tr style="background: #F8FAFC; font-weight: 800; border-top: 1px solid #CBD5E1; border-bottom: 2px solid #CBD5E1;">' +
        '<td></td>' +
        '<td style="color: #7E22CE;">Cộng hình thức Trực tiếp kết hợp Trực tuyến</td>' +
        '<td style="text-align: center; color: #137333;"><strong>' + (sub.total > 0 ? (((c1.n4 + c2.n4) / sub.total) * 100).toFixed(1) + '%' : '—') + '</strong>' + (sub.total > 0 ? ' <span style="font-size: 0.75rem; color: #64748B;">(' + (c1.n4 + c2.n4) + ')</span>' : '') + '</td>' +
        '<td style="text-align: center; color: #34A853;"><strong>' + (sub.total > 0 ? (((c1.n3 + c2.n3) / sub.total) * 100).toFixed(1) + '%' : '—') + '</strong>' + (sub.total > 0 ? ' <span style="font-size: 0.75rem; color: #64748B;">(' + (c1.n3 + c2.n3) + ')</span>' : '') + '</td>' +
        '<td style="text-align: center; color: #F59E0B;"><strong>' + (sub.total > 0 ? (((c1.n2 + c2.n2) / sub.total) * 100).toFixed(1) + '%' : '—') + '</strong>' + (sub.total > 0 ? ' <span style="font-size: 0.75rem; color: #64748B;">(' + (c1.n2 + c2.n2) + ')</span>' : '') + '</td>' +
        '<td style="text-align: center; color: #EF4444;"><strong>' + (sub.total > 0 ? (((c1.n1 + c2.n1) / sub.total) * 100).toFixed(1) + '%' : '—') + '</strong>' + (sub.total > 0 ? ' <span style="font-size: 0.75rem; color: #64748B;">(' + (c1.n1 + c2.n1) + ')</span>' : '') + '</td>' +
        '<td style="text-align: center; font-weight: 800;">' + sub.total + '</td>' +
        '<td style="text-align: center; font-weight: 800; color: #7E22CE; font-size: 0.95rem;">' + sub.score.toFixed(2) + '</td>' +
        '</tr>';
    }

    // OVERALL AVERAGE ROW
    const grandScore = Number(overallScore).toFixed(2);
    let grandN4 = 0, grandN3 = 0, grandN2 = 0, grandN1 = 0, grandTotal = 0;
    if (directItem) {
      grandN4 += directItem.c1.n4 + directItem.c2.n4;
      grandN3 += directItem.c1.n3 + directItem.c2.n3;
      grandN2 += directItem.c1.n2 + directItem.c2.n2;
      grandN1 += directItem.c1.n1 + directItem.c2.n1;
      grandTotal += directItem.subtotal ? directItem.subtotal.total : (directItem.total || directItem.votes || ((directItem.c1 ? directItem.c1.total : 0) + (directItem.c2 ? directItem.c2.total : 0)));
    }
    if (hybridItem) {
      grandN4 += hybridItem.c1.n4 + hybridItem.c2.n4;
      grandN3 += hybridItem.c1.n3 + hybridItem.c2.n3;
      grandN2 += hybridItem.c1.n2 + hybridItem.c2.n2;
      grandN1 += hybridItem.c1.n1 + hybridItem.c2.n1;
      grandTotal += hybridItem.subtotal ? hybridItem.subtotal.total : (hybridItem.total || hybridItem.votes || ((hybridItem.c1 ? hybridItem.c1.total : 0) + (hybridItem.c2 ? hybridItem.c2.total : 0)));
    }

    tableRowsHtml +=
      '<tr style="background: #FFF1F2; font-weight: 800; border-top: 2px solid var(--brand-primary);">' +
      '<td></td>' +
      '<td style="color: var(--brand-primary); text-transform: uppercase;">ĐIỂM TRUNG BÌNH CHUNG PHƯƠNG PHÁP & HÌNH THỨC ĐÀO TẠO</td>' +
      '<td style="text-align: center; color: #137333;"><strong>' + (grandTotal > 0 ? ((grandN4 / grandTotal) * 100).toFixed(1) + '%' : '—') + '</strong>' + (grandTotal > 0 ? ' <span style="font-size: 0.75rem; color: #64748B;">(' + grandN4 + ')</span>' : '') + '</td>' +
      '<td style="text-align: center; color: #34A853;"><strong>' + (grandTotal > 0 ? ((grandN3 / grandTotal) * 100).toFixed(1) + '%' : '—') + '</strong>' + (grandTotal > 0 ? ' <span style="font-size: 0.75rem; color: #64748B;">(' + grandN3 + ')</span>' : '') + '</td>' +
      '<td style="text-align: center; color: #F59E0B;"><strong>' + (grandTotal > 0 ? ((grandN2 / grandTotal) * 100).toFixed(1) + '%' : '—') + '</strong>' + (grandTotal > 0 ? ' <span style="font-size: 0.75rem; color: #64748B;">(' + grandN2 + ')</span>' : '') + '</td>' +
      '<td style="text-align: center; color: #EF4444;"><strong>' + (grandTotal > 0 ? ((grandN1 / grandTotal) * 100).toFixed(1) + '%' : '—') + '</strong>' + (grandTotal > 0 ? ' <span style="font-size: 0.75rem; color: #64748B;">(' + grandN1 + ')</span>' : '') + '</td>' +
      '<td style="text-align: center; font-weight: 800; color: var(--brand-primary);">' + grandTotal + '</td>' +
      '<td style="text-align: center; font-weight: 800; color: var(--brand-primary); font-size: 1.05rem;">' + grandScore + '</td>' +
      '</tr>';

    containerElem.innerHTML = sectionHtml + tableRowsHtml + '</tbody></table></div></div>';

    // Render the 100% Horizontal Stacked Bar Chart based on current slicer filter
    renderPphtChartByFilter(containerElem, curFilter);
  }

  function renderPphtChartByFilter(containerElem, filter) {
    const ctx = document.getElementById('reportPphtStackedBarChart');
    if (!ctx || typeof Chart === 'undefined') return;

    if (reportCharts.pphtStacked) {
      try { reportCharts.pphtStacked.destroy(); } catch (e) { }
    }

    const directItem = containerElem._directItem;
    const hybridItem = containerElem._hybridItem;

    const displayCriteria = [];

    if ((filter === 'all' || filter === 'direct') && directItem) {
      const prefix = (filter === 'all' && hybridItem) ? 'Trực tiếp - ' : '';
      displayCriteria.push({
        name: prefix + 'Hoạt động học tập',
        score: directItem.c1.score,
        n4: directItem.c1.n4, n3: directItem.c1.n3, n2: directItem.c1.n2, n1: directItem.c1.n1, total: directItem.c1.total
      });
      displayCriteria.push({
        name: prefix + 'Hình thức đào tạo',
        score: directItem.c2.score,
        n4: directItem.c2.n4, n3: directItem.c2.n3, n2: directItem.c2.n2, n1: directItem.c2.n1, total: directItem.c2.total
      });
    }

    if ((filter === 'all' || filter === 'hybrid') && hybridItem) {
      const prefix = (filter === 'all' && directItem) ? 'Trực tiếp kết hợp Trực tuyến - ' : '';
      displayCriteria.push({
        name: prefix + 'Hoạt động học tập',
        score: hybridItem.c1.score,
        n4: hybridItem.c1.n4, n3: hybridItem.c1.n3, n2: hybridItem.c1.n2, n1: hybridItem.c1.n1, total: hybridItem.c1.total
      });
      displayCriteria.push({
        name: prefix + 'Hình thức đào tạo',
        score: hybridItem.c2.score,
        n4: hybridItem.c2.n4, n3: hybridItem.c2.n3, n2: hybridItem.c2.n2, n1: hybridItem.c2.n1, total: hybridItem.c2.total
      });
    }

    if (displayCriteria.length === 0) return;

    const labels = displayCriteria.map(c => c.name);
    const dataGood = [];
    const dataFair = [];
    const dataNorm = [];
    const dataLimit = [];

    displayCriteria.forEach(c => {
      const tot = c.total || 1;
      dataGood.push(Number(((c.n4 / tot) * 100).toFixed(1)));
      dataFair.push(Number(((c.n3 / tot) * 100).toFixed(1)));
      dataNorm.push(Number(((c.n2 / tot) * 100).toFixed(1)));
      dataLimit.push(Number(((c.n1 / tot) * 100).toFixed(1)));
    });

    reportCharts.pphtStacked = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [
          { label: 'Tốt', data: dataGood, backgroundColor: '#137333', barThickness: 22 },
          { label: 'Khá', data: dataFair, backgroundColor: '#34A853', barThickness: 22 },
          { label: 'Bình thường', data: dataNorm, backgroundColor: '#F59E0B', barThickness: 22 },
          { label: 'Hạn chế', data: dataLimit, backgroundColor: '#EF4444', barThickness: 22 }
        ]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              title: (items) => items[0].label,
              label: (item) => {
                const idx = item.dataIndex;
                const c = displayCriteria[idx];
                let count = 0;
                if (item.datasetIndex === 0) count = c.n4;
                else if (item.datasetIndex === 1) count = c.n3;
                else if (item.datasetIndex === 2) count = c.n2;
                else count = c.n1;
                return item.dataset.label + ': ' + count + ' lượt (' + item.raw + '%)';
              },
              afterBody: (items) => {
                const idx = items[0].dataIndex;
                return ['--------------------', 'Điểm trung bình: ' + displayCriteria[idx].score.toFixed(2) + ' / 4.00'];
              }
            }
          }
        },
        scales: {
          x: {
            stacked: true,
            min: 0,
            max: 100,
            ticks: { callback: v => v + '%' },
            grid: { color: '#F1F5F9' }
          },
          y: {
            stacked: true,
            ticks: { font: { weight: '700', size: 10.5 }, color: '#1E293B' },
            grid: { display: false }
          }
        }
      }
    });
  }

  function setReportPphtFormatFilter(filter) {
    reportState.pphtFormatFilter = filter;
    const container = document.getElementById('reportPphtSection');
    if (!container) return;

    // Update button styles
    const group = document.getElementById('pphtFormatSlicersGroup');
    if (group) {
      const btns = group.querySelectorAll('button');
      btns.forEach(b => {
        const txt = b.textContent.toLowerCase();
        b.classList.remove('active');
        if (filter === 'all' && txt.includes('tất cả')) {
          b.classList.add('active');
          b.style.background = '#1E293B';
          b.style.color = 'white';
        } else if (filter === 'direct' && txt.includes('trực tiếp') && !txt.includes('kết hợp')) {
          b.classList.add('active');
          b.style.background = '#137333';
          b.style.color = 'white';
        } else if (filter === 'hybrid' && txt.includes('kết hợp')) {
          b.classList.add('active');
          b.style.background = '#7E22CE';
          b.style.color = 'white';
        } else {
          b.style.background = '';
          b.style.color = '';
        }
      });
    }

    renderPphtChartByFilter(container, filter);
  }
  window.setReportPphtFormatFilter = setReportPphtFormatFilter;


  // --- UI RENDERER 5: SECTION III - CSVC (CÔNG TÁC TỔ CHỨC & CƠ SỞ VẬT CHẤT) ---
  function renderReportCsvcSection(containerElem, csvcData, options) {
    if (!containerElem) return;
    const isProgram = options && options.isProgram;
    const title = (options && options.title) || (isProgram ? 'III. TỔNG HỢP ĐÁNH GIÁ CÔNG TÁC TỔ CHỨC & CƠ SỞ VẬT CHẤT' : 'III. ĐÁNH GIÁ CÔNG TÁC TỔ CHỨC & CƠ SỞ VẬT CHẤT');

    const hasData = csvcData && ((isProgram && (csvcData.votes || 0) > 0) || (!isProgram && ((csvcData.votes || csvcData.tong_phieu || csvcData.so_phieu || 0) > 0)));

    if (!hasData) {
      containerElem.innerHTML =
        '<div class="report-print-visual">' +
        '<div style="border-bottom: 1px solid #E2E8F0; padding-bottom: 0.65rem; margin-bottom: 0.85rem;">' +
        '<h3 style="margin: 0; font-size: 1.05rem; font-weight: 800; color: var(--brand-primary); display: flex; align-items: center; gap: 0.5rem;">' +
        '<i class="fa-solid fa-hotel"></i> ' + title +
        '</h3>' +
        '</div>' +
        '<div style="padding: 1.5rem; background: #F8FAFC; border: 1px dashed #CBD5E1; border-radius: 8px; text-align: center; color: var(--text-muted); font-style: italic;">' +
        '<i class="fa-solid fa-circle-exclamation" style="margin-right: 0.4rem; color: #94A3B8;"></i> ' +
        'Chưa có dữ liệu đánh giá CSVC' +
        '</div>' +
        '</div>';
      return;
    }

    containerElem._csvcData = csvcData;
    const isMulti = !isProgram && !!csvcData.isMultiFormat;

    // Active item (support multi-format for class report)
    const activeItem = csvcData.overall || csvcData;

    const overallScore = Number(activeItem.score || activeItem.diem_tb || 0);
    const posRate = Number(activeItem.posRate || activeItem.ty_le_tich_cuc || 0);
    const totalVotes = Number(activeItem.votes || activeItem.so_phieu || activeItem.tong_phieu || 0);

    const c1 = activeItem.c1 || {
      name: '1. Công tác tổ chức lớp học',
      score: activeItem.cttc_score || activeItem.c1_score || 0,
      posRate: activeItem.c1_pos || 0,
      n4: activeItem.cttc_4 || activeItem.c1_4 || 0, n3: activeItem.cttc_3 || activeItem.c1_3 || 0, n2: activeItem.cttc_2 || activeItem.c1_2 || 0, n1: activeItem.cttc_1 || activeItem.c1_1 || 0,
      total: activeItem.cttc_tot || activeItem.c1_n || 0
    };
    const c2 = activeItem.c2 || {
      name: '2. Cơ sở vật chất & thiết bị phòng học',
      score: activeItem.csvc_score || activeItem.c2_score || 0,
      posRate: activeItem.c2_pos || 0,
      n4: activeItem.csvc_4 || activeItem.c2_4 || 0, n3: activeItem.csvc_3 || activeItem.c2_3 || 0, n2: activeItem.csvc_2 || activeItem.c2_2 || 0, n1: activeItem.csvc_1 || activeItem.c2_1 || 0,
      total: activeItem.csvc_tot || activeItem.c2_n || 0
    };
    const c3 = activeItem.c3 || {
      name: '3. Công tác hậu cần (phục vụ ăn, nghỉ, nước uống)',
      score: activeItem.hc_score || activeItem.c3_score || 0,
      posRate: activeItem.c3_pos || 0,
      n4: activeItem.hc_4 || activeItem.c3_4 || 0, n3: activeItem.hc_3 || activeItem.c3_3 || 0, n2: activeItem.hc_2 || activeItem.c3_2 || 0, n1: activeItem.hc_1 || activeItem.c3_1 || 0,
      total: activeItem.hc_tot || activeItem.c3_n || 0
    };

    c1.name = '1. Công tác tổ chức lớp học';
    c2.name = '2. Cơ sở vật chất & thiết bị phòng học';
    c3.name = '3. Công tác hậu cần (phục vụ ăn, nghỉ, nước uống)';

    const criteriaList = [c1, c2, c3];

    // Multi-format slicer header if applicable
    let headerSlicerHtml = '';
    if (isMulti) {
      headerSlicerHtml =
        '<div class="report-slicer-group" style="display: flex; gap: 0.35rem; align-items: center; background: #F8FAFC; padding: 0.2rem 0.4rem; border-radius: 6px; border: 1px solid #E2E8F0;">' +
        '<span style="font-size: 0.72rem; font-weight: 700; color: #64748B; margin-right: 0.2rem;"><i class="fa-solid fa-filter"></i> Lọc hình thức:</span>' +
        '<button type="button" class="btn-slicer active" data-filter="all" onclick="filterReportCsvcFormat(this, \'all\')">Tất cả</button>' +
        '<button type="button" class="btn-slicer" data-filter="direct" onclick="filterReportCsvcFormat(this, \'direct\')">Trực tiếp</button>' +
        '<button type="button" class="btn-slicer" data-filter="online" onclick="filterReportCsvcFormat(this, \'online\')">Trực tiếp kết hợp Trực tuyến</button>' +
        '</div>';
    }

    let sectionHtml =
      '<div class="report-print-visual">' +
      '<div class="report-print-heading" style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #E2E8F0; padding-bottom: 0.65rem; margin-bottom: 1rem; flex-wrap: wrap; gap: 0.5rem;">' +
      '<div>' +
      '<h3 style="margin: 0; font-size: 1.05rem; font-weight: 800; color: var(--brand-primary); display: flex; align-items: center; gap: 0.5rem;">' +
      '<i class="fa-solid fa-hotel"></i> ' + title +
      '</h3>' +
      '<div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 0.15rem;">Đánh giá cơ sở vật chất, hậu cần và tổ chức lớp • Thang điểm chuẩn hóa 4.00</div>' +
      '</div>' +
      '<div style="display: flex; align-items: center; gap: 0.6rem;">' +
      headerSlicerHtml +
      '<span style="font-size: 0.82rem; font-weight: 700; color: #1E293B;">' + totalVotes + ' phiếu</span>' +
      '<span style="font-size: 0.95rem; font-weight: 800; color: var(--brand-primary);">' + overallScore.toFixed(2) + ' <span style="font-size: 0.75rem; color: #64748B;">/ 4.0</span></span>' +
      '</div>' +
      '</div>' +

      // 3 CRITERIA CARDS
      '<div id="reportCsvcCardsContainer" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 0.85rem; margin-bottom: 1.15rem;">' +
      criteriaList.map((c, idx) => {
        const icon = idx === 0 ? 'fa-clipboard-check' : (idx === 1 ? 'fa-building' : 'fa-utensils');
        const color = idx === 0 ? '#137333' : (idx === 1 ? '#0284C7' : '#B45309');
        const hasSurveyData = (c.total > 0 && c.score > 0);
        const scoreStr = hasSurveyData
          ? (c.score.toFixed(2) + ' <span style="font-size: 0.8rem; font-weight: 600; color: #64748B;">/ 4.0</span>')
          : '<span style="font-size: 1.15rem; font-weight: 700; color: #94A3B8;">Không khảo sát</span>';
        const subText = hasSurveyData
          ? ('Tích cực: ' + c.posRate.toFixed(1) + '% (' + (c.n4 + c.n3) + ' phiếu)')
          : '<span style="font-style: italic; color: #94A3B8;">Không có câu hỏi trong phiếu</span>';

        return '<div style="background: white; border: 1px solid #E2E8F0; border-radius: 8px; padding: 0.85rem 1rem;">' +
          '<div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.4rem;">' +
          '<span style="font-size: 0.82rem; font-weight: 700; color: #1E293B;">' + c.name + '</span>' +
          '<i class="fa-solid ' + icon + '" style="color: ' + (hasSurveyData ? color : '#94A3B8') + '; font-size: 1rem;"></i>' +
          '</div>' +
          '<div style="font-size: 1.6rem; font-weight: 800; color: ' + (hasSurveyData ? color : '#94A3B8') + '; line-height: 1.2;">' + scoreStr + '</div>' +
          '<div style="font-size: 0.75rem; color: #64748B; margin-top: 0.25rem;">' + subText + '</div>' +
          '</div>';
      }).join('') +
      '</div>' +
      '</div>';

    // IF PROGRAM MODE: LOCATION MULTI-AXIS COMBINATION CHART & DETAILED DATA TABLE (MATCHING "TỔ CHỨC & CSVC" SCREEN)
    if (isProgram && csvcData.locations && csvcData.locations.length > 0) {
      const locCount = csvcData.locations.length;

      let totLocClasses = 0;
      csvcData.locations.forEach(l => {
        totLocClasses += (l.classes || l.classesCount || 1);
      });

      const progFmt = (csvcData.format || (activeItem && activeItem.format) || 'Trực tiếp');
      const c1ScoreVal = (csvcData.c1 && typeof csvcData.c1.score === 'number' && csvcData.c1.score > 0)
        ? csvcData.c1.score.toFixed(2)
        : '—';
      const c2ScoreVal = (csvcData.c2 && typeof csvcData.c2.score === 'number' && csvcData.c2.score > 0)
        ? csvcData.c2.score.toFixed(2)
        : '—';
      const c3ScoreVal = (csvcData.c3 && typeof csvcData.c3.score === 'number' && csvcData.c3.score > 0)
        ? csvcData.c3.score.toFixed(2)
        : '—';

      // Build Table Rows
      let tableRowsHtml = '';
      csvcData.locations.forEach((loc, idx) => {
        const s1 = (typeof loc.score1 === 'number' && loc.score1 > 0) ? loc.score1.toFixed(2) : '—';
        const s2 = (typeof loc.score2 === 'number' && loc.score2 > 0) ? loc.score2.toFixed(2) : '—';
        const s3 = (typeof loc.score3 === 'number' && loc.score3 > 0) ? loc.score3.toFixed(2) : '—';
        const clsCnt = loc.classes || loc.classesCount || 1;
        const fmtBadge = getReportFormatBadge(loc.format || 'Trực tiếp');

        tableRowsHtml +=
          '<tr style="border-bottom: 1px solid #F1F5F9; transition: background 0.15s;" onmouseover="this.style.background=\'#F8FAFC\'" onmouseout="this.style.background=\'transparent\'">' +
          '<td style="padding: 0.45rem 0.55rem; font-weight: 700; color: #1E293B; font-size: 0.78rem; white-space: nowrap;">' +
          (loc.full_name || loc.name) +
          '</td>' +
          '<td style="padding: 0.45rem 0.35rem; text-align: center; font-weight: 700; color: #64748B; font-size: 0.78rem; white-space: nowrap;">' +
          clsCnt + ' lớp' +
          '</td>' +
          '<td style="padding: 0.45rem 0.4rem; text-align: center; white-space: nowrap;">' +
          fmtBadge +
          '</td>' +
          '<td style="padding: 0.45rem 0.35rem; text-align: center; font-size: 0.8rem; white-space: nowrap;">' +
          (s1 !== '—' ? '<strong style="color: #0F5132;">' + s1 + '</strong>' : '<span style="color: #94A3B8; font-style: italic;">—</span>') +
          '</td>' +
          '<td style="padding: 0.45rem 0.35rem; text-align: center; font-size: 0.8rem; white-space: nowrap;">' +
          (s2 !== '—' ? '<strong style="color: #8C1D40;">' + s2 + '</strong>' : '<span style="color: #94A3B8; font-style: italic;">—</span>') +
          '</td>' +
          '<td style="padding: 0.45rem 0.35rem; text-align: center; font-size: 0.8rem; white-space: nowrap;">' +
          (s3 !== '—' ? '<strong style="color: #D97706;">' + s3 + '</strong>' : '<span style="color: #94A3B8; font-style: italic;">—</span>') +
          '</td>' +
          '</tr>';
      });

      sectionHtml +=
        '<div class="' + (locCount <= 12 ? 'report-print-visual' : '') + '" style="background: white; border: 1px solid #E2E8F0; border-radius: 8px; padding: 1.15rem; margin-bottom: 1.15rem;">' +
        '<div class="report-print-heading" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.85rem; flex-wrap: wrap; gap: 0.5rem;">' +
        '<div>' +
        '<div style="font-size: 0.88rem; font-weight: 800; color: #1E293B; display: flex; align-items: center; gap: 0.4rem;">' +
        '<i class="fa-solid fa-map-location-dot" style="color: var(--brand-primary);"></i> SO SÁNH ĐIỂM ĐÁNH GIÁ THEO ĐỊA ĐIỂM' +
        '</div>' +
        '<div style="font-size: 0.75rem; color: #64748B; margin-top: 0.15rem;">' +
        'Phân tích chất lượng tổ chức & cơ sở vật chất theo từng địa bàn tổ chức' +
        '</div>' +
        '</div>' +
        '<div style="display: flex; align-items: center; gap: 0.5rem;">' +
        '<span style="font-size: 0.72rem; background: #F1F5F9; color: #475569; padding: 0.2rem 0.5rem; border-radius: 4px; font-weight: 600;">' +
        '<i class="fa-solid fa-layer-group"></i> ' + locCount + ' địa bàn' +
        '</span>' +
        (locCount > 3 ? '<span class="report-interactive-hint" style="font-size: 0.72rem; background: #FFF1F2; color: var(--brand-primary); padding: 0.2rem 0.5rem; border-radius: 4px; font-weight: 600;"><i class="fa-solid fa-arrows-left-right"></i> Kéo ngang biểu đồ</span>' : '') +
        '</div>' +
        '</div>' +

        '<div class="report-csvc-location-grid" style="display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1.05fr); gap: 1rem; align-items: start;">' +
        // LEFT COLUMN: Combination Chart
        '<div style="min-width: 0; background: #FAFBFD; border: 1px solid #E2E8F0; border-radius: 8px; padding: 0.65rem;">' +
        '<div id="reportCsvcScrollOuter" style="width: 100%; overflow-x: auto; cursor: grab;">' +
        '<div id="reportCsvcScrollInner" style="min-width: 100%; height: 365px; position: relative;">' +
        '<canvas id="reportCsvcLocationChart"></canvas>' +
        '</div>' +
        '</div>' +
        '</div>' +

        // RIGHT COLUMN: Matching Data Table
        '<div style="min-width: 0; background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 8px; overflow: hidden; display: flex; flex-direction: column;">' +
        '<div style="padding: 0.55rem 0.85rem; background: #F8FAFC; border-bottom: 1px solid #E2E8F0; display: flex; justify-content: space-between; align-items: center;">' +
        '<div style="font-size: 0.8rem; font-weight: 800; color: #1E293B; display: flex; align-items: center; gap: 0.35rem;">' +
        '<i class="fa-solid fa-table-list" style="color: var(--brand-primary);"></i> CHI TIẾT ĐIỂM THEO ĐỊA ĐIỂM' +
        '</div>' +
        '<span style="font-size: 0.72rem; color: #64748B; font-weight: 600;">' + locCount + ' địa điểm</span>' +
        '</div>' +
        '<div style="' + (isProgram ? 'overflow-x: auto;' : 'max-height: 365px; overflow-y: auto; overflow-x: auto;') + '" class="table-container">' +
        '<table class="data-table" id="reportCsvcLocationTable" style="width: 100%; border-collapse: collapse; margin: 0;">' +
        '<thead style="position: sticky; top: 0; background: #F8FAFC; z-index: 2; border-bottom: 2px solid #E2E8F0;">' +
        '<tr>' +
        '<th style="padding: 0.5rem 0.55rem; text-align: left; font-size: 0.74rem; color: #475569; white-space: nowrap;">ĐỊA ĐIỂM</th>' +
        '<th style="padding: 0.5rem 0.35rem; text-align: center; font-size: 0.74rem; color: #475569; white-space: nowrap;">SỐ LỚP</th>' +
        '<th style="padding: 0.5rem 0.4rem; text-align: center; font-size: 0.74rem; color: #475569; white-space: nowrap;">HÌNH THỨC</th>' +
        '<th style="padding: 0.5rem 0.35rem; text-align: center; font-size: 0.74rem; color: #0F5132; white-space: nowrap;" title="1. Công tác tổ chức lớp học (Thang 4.0)">CTTC (4.0)</th>' +
        '<th style="padding: 0.5rem 0.35rem; text-align: center; font-size: 0.74rem; color: #8C1D40; white-space: nowrap;" title="2. Cơ sở vật chất & thiết bị phòng học (Thang 4.0)">CSVC (4.0)</th>' +
        '<th style="padding: 0.5rem 0.35rem; text-align: center; font-size: 0.74rem; color: #D97706; white-space: nowrap;" title="3. Công tác hậu cần ăn nghỉ nước uống (Thang 4.0)">HẬU CẦN (4.0)</th>' +
        '</tr>' +
        '</thead>' +
        '<tbody>' +
        tableRowsHtml +
        '</tbody>' +
        '<tfoot style="position: sticky; bottom: 0; background: #FFF1F2; font-weight: 700; border-top: 2px solid #FECDD3; z-index: 2;">' +
        '<tr>' +
        '<td style="padding: 0.45rem 0.55rem; font-weight: 800; color: var(--brand-primary); font-size: 0.75rem; white-space: nowrap;">BÌNH QUÂN CHUNG</td>' +
        '<td style="padding: 0.45rem 0.35rem; text-align: center; font-weight: 800; color: #1E293B; font-size: 0.76rem; white-space: nowrap;">' + totLocClasses + ' lớp</td>' +
        '<td style="padding: 0.45rem 0.4rem; text-align: center; white-space: nowrap;">' + getReportFormatBadge(progFmt) + '</td>' +
        '<td style="padding: 0.45rem 0.35rem; text-align: center; font-weight: 800; color: #0F5132; font-size: 0.78rem; white-space: nowrap;">' + c1ScoreVal + '</td>' +
        '<td style="padding: 0.45rem 0.35rem; text-align: center; font-weight: 800; color: #8C1D40; font-size: 0.78rem; white-space: nowrap;">' + c2ScoreVal + '</td>' +
        '<td style="padding: 0.45rem 0.35rem; text-align: center; font-weight: 800; color: #D97706; font-size: 0.78rem; white-space: nowrap;">' + c3ScoreVal + '</td>' +
        '</tr>' +
        '</tfoot>' +
        '</table>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '</div>';
    }

    // DETAILED PROGRESS BARS FOR CRITERIA
    sectionHtml +=
      '<div id="reportCsvcCriteriaBars" style="display: flex; flex-direction: column; gap: 0.75rem; margin-bottom: 1.15rem;">' +
      criteriaList.map((c, idx) => {
        const tot = c.total || (c.n4 + c.n3 + c.n2 + c.n1) || 0;
        if (tot === 0) {
          return '<div class="report-print-visual" style="background: white; border: 1px solid #E2E8F0; border-radius: 8px; padding: 0.85rem 1rem;">' +
            '<div style="display: flex; justify-content: space-between; align-items: center;">' +
            '<span style="font-size: 0.82rem; font-weight: 700; color: #64748B;">' + c.name + '</span>' +
            '<span style="font-size: 0.78rem; font-weight: 600; color: #94A3B8; font-style: italic;"><i class="fa-solid fa-circle-info" style="margin-right: 0.3rem;"></i> Không khảo sát tiêu chí này</span>' +
            '</div>' +
            '</div>';
        }
        const r4 = ((c.n4 / tot) * 100).toFixed(1);
        const r3 = ((c.n3 / tot) * 100).toFixed(1);
        const r2 = ((c.n2 / tot) * 100).toFixed(1);
        const r1 = ((c.n1 / tot) * 100).toFixed(1);

        return '<div class="report-print-visual" style="background: white; border: 1px solid #E2E8F0; border-radius: 8px; padding: 0.85rem 1rem;">' +
          '<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.45rem;">' +
          '<span style="font-size: 0.82rem; font-weight: 700; color: #1E293B;">' + c.name + '</span>' +
          '<span style="font-size: 0.82rem; font-weight: 700; color: #15803D;">Tích cực: ' + c.posRate.toFixed(1) + '% &nbsp;•&nbsp; <strong style="font-size: 0.95rem; color: var(--brand-primary);">' + c.score.toFixed(2) + '</strong>/4.0</span>' +
          '</div>' +
          '<div style="display: flex; height: 10px; border-radius: 5px; overflow: hidden; background: #E2E8F0; margin-bottom: 0.65rem;">' +
          '<div style="width: ' + r4 + '%; background: #137333;" title="Tốt: ' + r4 + '%"></div>' +
          '<div style="width: ' + r3 + '%; background: #34A853;" title="Khá: ' + r3 + '%"></div>' +
          '<div style="width: ' + r2 + '%; background: #F59E0B;" title="Bình thường: ' + r2 + '%"></div>' +
          '<div style="width: ' + r1 + '%; background: #EF4444;" title="Hạn chế: ' + r1 + '%"></div>' +
          '</div>' +
          '<div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.5rem; text-align: center; font-size: 0.75rem; background: #F8FAFC; padding: 0.5rem; border-radius: 6px;">' +
          '<div><span style="color: #64748B;">Tốt (4):</span> <strong style="color: #137333;">' + r4 + '%</strong> (' + c.n4 + ')</div>' +
          '<div><span style="color: #64748B;">Khá (3):</span> <strong style="color: #34A853;">' + r3 + '%</strong> (' + c.n3 + ')</div>' +
          '<div><span style="color: #64748B;">Bình thường (2):</span> <strong style="color: #F59E0B;">' + r2 + '%</strong> (' + c.n2 + ')</div>' +
          '<div><span style="color: #64748B;">Hạn chế (1):</span> <strong style="color: #EF4444;">' + r1 + '%</strong> (' + c.n1 + ')</div>' +
          '</div>' +
          '</div>';
      }).join('') +
      '</div>';

    containerElem.innerHTML = sectionHtml;

    // Render Location Combination Chart if in program mode (Exact Visual Matching "Tổ chức & CSVC")
    if (isProgram && csvcData.locations && csvcData.locations.length > 0) {
      const locCanvas = document.getElementById('reportCsvcLocationChart');
      const scrollInner = document.getElementById('reportCsvcScrollInner');
      const scrollOuter = document.getElementById('reportCsvcScrollOuter');

      if (locCanvas && typeof Chart !== 'undefined') {
        if (reportCharts.csvcLocation) {
          try { reportCharts.csvcLocation.destroy(); } catch (e) { }
          reportCharts.csvcLocation = null;
        }

        const itemList = csvcData.locations;

        // Dynamic width for scroll if locations exceed container width
        if (scrollInner) {
          const containerWidth = scrollOuter ? (scrollOuter.clientWidth || 620) : 620;
          const minRequiredWidth = itemList.length * 76;
          if (itemList.length <= 6 || minRequiredWidth <= containerWidth) {
            scrollInner.style.width = '100%';
          } else {
            scrollInner.style.width = minRequiredWidth + 'px';
          }
        }

        // Multi-line labels: Name + (X lớp) directly on axis
        const labels = itemList.map(it => [it.name, '(' + (it.classes || it.classesCount || 1) + ' lớp)']);
        const dataClasses = itemList.map(it => it.classes || it.classesCount || 1);
        const dataC1 = itemList.map(it => (typeof it.score1 === 'number' && !isNaN(it.score1)) ? Number(it.score1.toFixed(2)) : null);
        const dataC2 = itemList.map(it => (typeof it.score2 === 'number' && !isNaN(it.score2)) ? Number(it.score2.toFixed(2)) : null);
        const dataC3 = itemList.map(it => (typeof it.score3 === 'number' && !isNaN(it.score3)) ? Number(it.score3.toFixed(2)) : null);

        const validScores = [...dataC1, ...dataC2, ...dataC3].filter(s => typeof s === 'number' && s > 0);
        const minVal = validScores.length ? Math.min(...validScores) : 3.0;
        let yMin = Math.floor((minVal - 0.15) / 0.2) * 0.2;
        if (yMin < 2.0) yMin = 2.0;
        yMin = Number(yMin.toFixed(1));

        const maxClassVal = dataClasses.length ? Math.max(...dataClasses) : 4;
        let yClassStep = maxClassVal <= 4 ? 1 : (maxClassVal > 15 ? 5 : 2);
        const yClassMax = Math.ceil(Math.max(4, maxClassVal * 1.35) / yClassStep) * yClassStep;

        const ctx = locCanvas.getContext('2d');
        reportCharts.csvcLocation = new Chart(ctx, {
          data: {
            labels: labels,
            datasets: [
              {
                type: 'bar',
                label: 'Số lớp tổ chức (cột nền)',
                data: dataClasses,
                yAxisID: 'yClasses',
                backgroundColor: makeAgChartGradient('rgba(140, 29, 64, 0.34)', 'rgba(140, 29, 64, 0.08)'),
                hoverBackgroundColor: 'rgba(140, 29, 64, 0.45)',
                borderColor: 'rgba(140, 29, 64, 0.55)',
                borderWidth: 1,
                borderRadius: { topLeft: 6, topRight: 6 },
                barPercentage: 0.56,
                categoryPercentage: 0.78,
                maxBarThickness: 34,
                order: 10
              },
              {
                type: 'line',
                label: '1. Công tác tổ chức (CTTC)',
                data: dataC1,
                yAxisID: 'y',
                borderColor: '#0F5132',
                backgroundColor: '#0F5132',
                borderWidth: 2.8,
                pointRadius: 5,
                pointHoverRadius: 7.5,
                pointStyle: 'circle',
                pointBackgroundColor: '#FFFFFF',
                pointBorderColor: '#0F5132',
                pointBorderWidth: 2.4,
                tension: 0.25,
                spanGaps: true,
                order: 1,
                clip: false
              },
              {
                type: 'line',
                label: '2. Cơ sở vật chất (CSVC)',
                data: dataC2,
                yAxisID: 'y',
                borderColor: '#8C1D40',
                backgroundColor: '#8C1D40',
                borderWidth: 2.8,
                pointRadius: 5,
                pointHoverRadius: 7.5,
                pointStyle: 'rectRot',
                pointBackgroundColor: '#FFFFFF',
                pointBorderColor: '#8C1D40',
                pointBorderWidth: 2.4,
                tension: 0.25,
                spanGaps: true,
                order: 2,
                clip: false
              },
              {
                type: 'line',
                label: '3. Công tác hậu cần (HC)',
                data: dataC3,
                yAxisID: 'y',
                borderColor: '#D97706',
                backgroundColor: '#D97706',
                borderWidth: 2.8,
                borderDash: [5, 4],
                pointRadius: 5,
                pointHoverRadius: 7.5,
                pointStyle: 'triangle',
                pointBackgroundColor: '#FFFFFF',
                pointBorderColor: '#D97706',
                pointBorderWidth: 2.4,
                tension: 0.25,
                spanGaps: true,
                order: 3,
                clip: false
              }
            ]
          },
          options: {
            devicePixelRatio: getAgChartDpr(),
            responsive: true,
            maintainAspectRatio: false,
            layout: {
              padding: {
                top: 18,
                right: 18,
                left: 6,
                bottom: 6
              }
            },
            interaction: {
              mode: 'index',
              intersect: false
            },
            scales: {
              y: {
                type: 'linear',
                position: 'left',
                min: yMin,
                max: 4.15,
                border: { display: false, dash: [4, 4] },
                title: {
                  display: true,
                  text: 'Điểm đánh giá (thang 4.0)',
                  font: { family: 'Plus Jakarta Sans', weight: '800', size: 11 },
                  color: '#1E293B'
                },
                ticks: {
                  stepSize: 0.2,
                  callback: function (v) {
                    if (v > 4.05) return '';
                    return v.toFixed(1).replace('.', ',');
                  },
                  font: { family: 'Plus Jakarta Sans', weight: '700', size: 11 },
                  color: '#334155'
                },
                grid: {
                  color: function (context) {
                    if (context.tick && context.tick.value > 4.05) return 'transparent';
                    return 'rgba(203, 213, 225, 0.55)';
                  },
                  lineWidth: 1
                }
              },
              yClasses: {
                type: 'linear',
                position: 'right',
                min: 0,
                max: yClassMax,
                border: { display: false },
                title: {
                  display: true,
                  text: 'Số lớp tổ chức',
                  font: { family: 'Plus Jakarta Sans', weight: '800', size: 11 },
                  color: '#8C1D40'
                },
                ticks: {
                  stepSize: yClassStep,
                  callback: (v) => v + ' lớp',
                  font: { family: 'Plus Jakarta Sans', weight: '700', size: 10.5 },
                  color: '#8C1D40'
                },
                grid: { display: false }
              },
              x: {
                border: { display: false },
                ticks: {
                  autoSkip: false,
                  maxRotation: 45,
                  minRotation: 45,
                  font: { family: 'Plus Jakarta Sans', weight: '700', size: 10.5 },
                  color: '#1E293B',
                  padding: 6
                },
                grid: { display: false }
              }
            },
            plugins: {
              legend: {
                position: 'top',
                labels: {
                  boxWidth: 10,
                  boxHeight: 10,
                  usePointStyle: true,
                  font: { family: 'Plus Jakarta Sans', weight: '700', size: 11.5 },
                  color: '#1E293B',
                  padding: 12
                }
              },
              agBenchmark: {
                value: 3.5,
                label: 'Ngưỡng Đạt chuẩn (3.50)',
                color: 'rgba(5, 150, 105, 0.65)',
                pillBg: 'rgba(236, 253, 245, 0.94)',
                textColor: '#0F5132',
                scaleId: 'y'
              },
              tooltip: getAgExecutiveTooltipBase({
                callbacks: {
                  title: function (items) {
                    if (!items || items.length === 0) return '';
                    const idx = items[0].dataIndex;
                    const it = itemList[idx];
                    if (!it) return '';
                    const numCls = it.classes || it.classesCount || 1;
                    return 'Địa điểm: ' + (it.full_name || it.name) + ' (' + numCls + ' lớp – ' + it.votes + ' phiếu)';
                  },
                  label: function (context) {
                    const label = context.dataset.label || '';
                    const val = context.parsed.y;
                    if (context.dataset.yAxisID === 'yClasses') {
                      return 'Số lớp tổ chức: ' + val + ' lớp';
                    }
                    if (val === null || typeof val === 'undefined') {
                      return label + ': Không khảo sát';
                    }
                    return label + ': ' + val.toFixed(2) + ' / 4.0';
                  }
                }
              })
            }
          },
          plugins: [agChartCrosshairPlugin, agChartBenchmarkPlugin]
        });

        // Drag-to-scroll support for horizontal panning
        if (scrollOuter && !scrollOuter._hasDragScroll) {
          scrollOuter._hasDragScroll = true;
          let isDown = false;
          let startX = 0;
          let scrollLeft = 0;

          scrollOuter.addEventListener('mousedown', (e) => {
            isDown = true;
            scrollOuter.style.cursor = 'grabbing';
            startX = e.pageX - scrollOuter.offsetLeft;
            scrollLeft = scrollOuter.scrollLeft;
          });
          scrollOuter.addEventListener('mouseleave', () => {
            isDown = false;
            scrollOuter.style.cursor = 'grab';
          });
          scrollOuter.addEventListener('mouseup', () => {
            isDown = false;
            scrollOuter.style.cursor = 'grab';
          });
          scrollOuter.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - scrollOuter.offsetLeft;
            const walk = (x - startX) * 1.5;
            scrollOuter.scrollLeft = scrollLeft - walk;
          });
        }
      }
    }
  }

  // Multi-format filter handler for CSVC in class mode
  function filterReportCsvcFormat(btn, formatKey) {
    if (!btn) return;
    const group = btn.closest('.report-slicer-group');
    if (group) {
      group.querySelectorAll('.btn-slicer').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }
    const container = document.getElementById('reportCsvcSection');
    if (!container || !container._csvcData) return;
    const fullData = container._csvcData;
    let targetData = fullData.overall || fullData;
    if (formatKey === 'direct' && fullData.direct) {
      targetData = fullData.direct;
    } else if (formatKey === 'online' && fullData.online) {
      targetData = fullData.online;
    }
    renderReportCsvcSection(container, { ...targetData, isMultiFormat: fullData.isMultiFormat, direct: fullData.direct, online: fullData.online, overall: fullData.overall }, { isProgram: false });
  }
  window.filterReportCsvcFormat = filterReportCsvcFormat;



  // --- UI RENDERER 6: SECTION IV - GV (ĐÁNH GIÁ ĐỘI NGŨ GIẢNG VIÊN) ---
  function renderReportGvSection(containerElem, gvData, options) {
    if (!containerElem) return;
    const isProgram = options && options.isProgram;
    const title = (options && options.title) || (isProgram ? 'IV. ĐÁNH GIÁ ĐỘI NGŨ GIẢNG VIÊN THAM GIA GIẢNG DẠY' : 'IV. ĐÁNH GIÁ GIẢNG VIÊN GIẢNG DẠY');

    const gvObj = (gvData && gvData.gv) ? gvData.gv : gvData;
    const directCohort = gvObj && gvObj.direct ? gvObj.direct : null;
    const hybridCohort = gvObj && gvObj.hybrid ? gvObj.hybrid : null;
    const overallCohort = gvObj && gvObj.overall ? gvObj.overall : null;

    const overallLecturers = (overallCohort && overallCohort.lecturers)
      || (isProgram ? (gvData && gvData.lecturers) : (gvData && gvData.gvList))
      || [];
    const directLecturers = (directCohort && directCohort.lecturers) || [];
    const hybridLecturers = (hybridCohort && hybridCohort.lecturers) || [];

    const hasData = Array.isArray(overallLecturers) && overallLecturers.length > 0;

    if (!hasData) {
      containerElem.innerHTML =
        '<div class="report-print-visual">' +
        '<div style="border-bottom: 1px solid #E2E8F0; padding-bottom: 0.65rem; margin-bottom: 0.85rem;">' +
        '<h3 style="margin: 0; font-size: 1.05rem; font-weight: 800; color: var(--brand-primary); display: flex; align-items: center; gap: 0.5rem;">' +
        '<i class="fa-solid fa-chalkboard-user"></i> ' + title +
        '</h3>' +
        '</div>' +
        '<div style="padding: 1.5rem; background: #F8FAFC; border: 1px dashed #CBD5E1; border-radius: 8px; text-align: center; color: var(--text-muted); font-style: italic;">' +
        '<i class="fa-solid fa-circle-exclamation" style="margin-right: 0.4rem; color: #94A3B8;"></i> ' +
        'Chưa có dữ liệu đánh giá giảng viên' +
        '</div>' +
        '</div>';
      return;
    }

    const hasDirect = directLecturers.length > 0;
    const hasHybrid = hybridLecturers.length > 0;
    const isMultiFormat = hasDirect && hasHybrid;

    let sectionHtml =
      '<div class="report-print-visual">' +
      '<div class="report-print-heading" style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #E2E8F0; padding-bottom: 0.65rem; margin-bottom: 1rem; flex-wrap: wrap; gap: 0.5rem;">' +
      '<div>' +
      '<h3 style="margin: 0; font-size: 1.05rem; font-weight: 800; color: var(--brand-primary); display: flex; align-items: center; gap: 0.5rem;">' +
      '<i class="fa-solid fa-chalkboard-user"></i> ' + title +
      '</h3>' +
      '<div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 0.15rem;">Đánh giá 3 tiêu chí: Chuyên môn, Sư phạm, Tác phong • Thang điểm chuẩn hóa 5.00</div>' +
      '</div>';

    if (isMultiFormat) {
      sectionHtml +=
        '<div style="display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap;">' +
        '<span style="font-size: 0.78rem; font-weight: 700; color: #15803D; background: #DCFCE7; padding: 0.25rem 0.6rem; border-radius: 6px;">' +
        '<i class="fa-solid fa-user-group"></i> Trực tiếp: ' + directCohort.totalVotes + ' phiếu • ' + directCohort.avgTb.toFixed(2) + '/5.0' +
        '</span>' +
        '<span style="font-size: 0.78rem; font-weight: 700; color: #7E22CE; background: #F3E8FF; padding: 0.25rem 0.6rem; border-radius: 6px;">' +
        '<i class="fa-solid fa-shapes"></i> Trực tiếp kết hợp Trực tuyến: ' + hybridCohort.totalVotes + ' phiếu • ' + hybridCohort.avgTb.toFixed(2) + '/5.0' +
        '</span>' +
        '<span style="font-size: 0.82rem; font-weight: 800; color: #8C1D40; background: #FFE4E6; padding: 0.25rem 0.6rem; border-radius: 6px;">' +
        '<i class="fa-solid fa-star"></i> Bình quân chung: ' + overallCohort.totalVotes + ' phiếu • ' + overallCohort.avgTb.toFixed(2) + '/5.0' +
        '</span>' +
        '</div>' +
        '</div>';
    } else {
      const totVotes = overallCohort ? overallCohort.totalVotes : overallLecturers.reduce((acc, g) => acc + (g.totalVotes || 0), 0);
      const totHours = overallCohort ? overallCohort.totalHours : overallLecturers.reduce((acc, g) => acc + (g.totalHours || 0), 0);
      const avgScore = overallCohort ? overallCohort.avgTb.toFixed(2) : (overallLecturers.length > 0 ? (overallLecturers.reduce((acc, g) => acc + g.diem_tb, 0) / overallLecturers.length).toFixed(2) : '0.00');

      sectionHtml +=
        '<div style="display: flex; align-items: center; gap: 0.6rem;">' +
        '<span style="font-size: 0.8rem; font-weight: 700; color: #64748B; background: #F1F5F9; padding: 0.25rem 0.65rem; border-radius: 6px;">' +
        overallLecturers.length + ' Giảng viên &nbsp;•&nbsp; ' + totHours + ' Tiết' +
        '</span>' +
        '<span style="font-size: 0.95rem; font-weight: 800; color: #8C1D40;">' + avgScore + ' <span style="font-size: 0.75rem; color: #64748B;">/ 5.0</span></span>' +
        '</div>' +
        '</div>';
    }

    // MULTI-AXIS CHART FOR LECTURER RANKING & COMPARISON
    sectionHtml +=
      '<div style="background: white; border: 1px solid #E2E8F0; border-radius: 8px; padding: 1.15rem; margin-bottom: 1.15rem;">' +
      '<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.85rem; flex-wrap: wrap; gap: 0.5rem;">' +
      '<div style="font-size: 0.88rem; font-weight: 800; color: #1E293B; display: flex; align-items: center; gap: 0.4rem;">' +
      '<i class="fa-solid fa-chart-line" style="color: var(--brand-primary);"></i> SO SÁNH & XẾP HẠNG ĐÁNH GIÁ GIẢNG VIÊN' +
      '</div>' +
      '<div style="display: flex; gap: 0.85rem; align-items: center; font-size: 0.75rem; font-weight: 700;">' +
      '<span style="display: inline-flex; align-items: center; gap: 0.3rem;"><span style="width: 10px; height: 10px; border-radius: 50%; background: #8C1D40;"></span> 1. Chuyên môn (KTCM)</span>' +
      '<span style="display: inline-flex; align-items: center; gap: 0.3rem;"><span style="width: 10px; height: 10px; border-radius: 50%; background: #0284C7;"></span> 2. Sư phạm (KNSP)</span>' +
      '<span style="display: inline-flex; align-items: center; gap: 0.3rem;"><span style="width: 10px; height: 10px; border-radius: 50%; background: #059669;"></span> 3. Tác phong (TDTP)</span>' +
      '<span style="display: inline-flex; align-items: center; gap: 0.3rem;"><span style="width: 12px; height: 8px; background: rgba(148, 163, 184, 0.4); border-radius: 2px;"></span> Tổng số tiết</span>' +
      (isProgram ? '<span style="display: inline-flex; align-items: center; gap: 0.3rem;"><span style="width: 12px; height: 8px; background: rgba(217, 119, 6, 0.35); border-radius: 2px;"></span> Tổng số lớp</span>' : '') +
      '</div>' +
      '</div>' +
      '<div style="height: 340px; position: relative;">' +
      '<canvas id="reportGvComparisonChart"></canvas>' +
      '</div>' +
      '</div>' +
      '</div>';

    // DETAILED LECTURER TABLE
    sectionHtml +=
      '<div style="background: white; border: 1px solid #E2E8F0; border-radius: 8px; overflow: hidden;">' +
      '<div class="report-print-heading" style="padding: 0.75rem 1rem; background: #F8FAFC; border-bottom: 1px solid #E2E8F0; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem;">' +
      '<div style="font-size: 0.85rem; font-weight: 800; color: #1E293B; display: flex; align-items: center; gap: 0.4rem;">' +
      '<i class="fa-solid fa-list-check" style="color: var(--brand-primary);"></i> DANH SÁCH CHI TIẾT ĐÁNH GIÁ TỪNG GIẢNG VIÊN' +
      '</div>' +
      '<div style="display: flex; align-items: center; gap: 0.6rem; flex-wrap: wrap;">';

    if (isMultiFormat) {
      sectionHtml +=
        '<div style="display: inline-flex; gap: 0.25rem; background: #E2E8F0; padding: 2px; border-radius: 6px;">' +
        '<button type="button" class="report-gv-tab-btn active" data-tab="all" onclick="switchReportGvTab(\'all\')" style="font-size: 0.72rem; font-weight: 700; padding: 0.25rem 0.55rem; border: none; border-radius: 4px; cursor: pointer; background: var(--brand-primary); color: #fff;">Tất cả</button>' +
        '<button type="button" class="report-gv-tab-btn" data-tab="direct" onclick="switchReportGvTab(\'direct\')" style="font-size: 0.72rem; font-weight: 700; padding: 0.25rem 0.55rem; border: none; border-radius: 4px; cursor: pointer; background: transparent; color: #475569;">Trực tiếp</button>' +
        '<button type="button" class="report-gv-tab-btn" data-tab="hybrid" onclick="switchReportGvTab(\'hybrid\')" style="font-size: 0.72rem; font-weight: 700; padding: 0.25rem 0.55rem; border: none; border-radius: 4px; cursor: pointer; background: transparent; color: #475569;">Trực tiếp kết hợp Trực tuyến</button>' +
        '<button type="button" class="report-gv-tab-btn" data-tab="overall" onclick="switchReportGvTab(\'overall\')" style="font-size: 0.72rem; font-weight: 700; padding: 0.25rem 0.55rem; border: none; border-radius: 4px; cursor: pointer; background: transparent; color: #475569;">Bình quân chung</button>' +
        '</div>';
    }

    sectionHtml +=
      '<input type="text" id="reportGvTableSearch" placeholder="Tìm theo tên giảng viên..." onkeyup="filterReportGvTable()" style="font-size: 0.78rem; padding: 0.3rem 0.65rem; border: 1px solid #CBD5E1; border-radius: 4px; width: 200px;">' +
      '</div>' +
      '</div>' +
      '<div class="table-container" style="' + (isProgram ? 'margin: 0; padding: 0;' : 'max-height: 500px; overflow-y: auto; margin: 0; padding: 0;') + '">' +
      '<table class="data-table" id="reportGvDataTable" style="margin: 0; font-size: 0.82rem;">' +
      '<thead>' +
      '<tr>' +
      '<th style="width: 4%; text-align: center;">STT</th>' +
      '<th style="width: 20%;">HỌ VÀ TÊN GIẢNG VIÊN</th>' +
      '<th style="width: 18%;">ĐƠN VỊ CÔNG TÁC</th>' +
      (isProgram ? '<th style="width: 8%; text-align: center;">SỐ LỚP DẠY</th>' : '<th style="width: 14%;">NỘI DUNG GIẢNG</th>') +
      '<th style="width: 8%; text-align: center;">SỐ TIẾT</th>' +
      '<th style="width: 8%; text-align: center;">SỐ PHIẾU</th>' +
      '<th style="width: 9%; text-align: center;">KTCM (5.0)</th>' +
      '<th style="width: 9%; text-align: center;">KNSP (5.0)</th>' +
      '<th style="width: 9%; text-align: center;">TDTP (5.0)</th>' +
      '<th style="width: 10%; text-align: center;">ĐIỂM TB (5.0)</th>' +
      '<th style="width: 9%; text-align: center;">XẾP LOẠI</th>' +
      '</tr>' +
      '</thead>' +
      '<tbody id="reportGvDataTableBody">';

    function buildGvRowHtml(g, idx, rowClass, isProg) {
      const gvName = g.name || g.ten_gv || 'Giảng viên';
      const donVi = g.donVi || g.don_vi || 'Trường ĐTCB';
      const hours = Number(g.totalHours || g.so_tiet) || 0;
      const votes = Number(g.totalVotes || g.tong_phieu) || 0;
      const ktcm = Number(g.diem_ktcm || 0).toFixed(2);
      const knsp = Number(g.diem_knsp || 0).toFixed(2);
      const tdtp = Number(g.diem_tdtp || 0).toFixed(2);
      const diemTb = Number(g.diem_tb || 0).toFixed(2);

      let xepLoai = '<span class="badge" style="background: #DCFCE7; color: #15803D; font-size: 0.72rem;">Xuất sắc</span>';
      if (g.diem_tb < 4.0) xepLoai = '<span class="badge" style="background: #FEE2E2; color: #B91C1C; font-size: 0.72rem;">Hạn chế</span>';
      else if (g.diem_tb < 4.5) xepLoai = '<span class="badge" style="background: #FEF3C7; color: #B45309; font-size: 0.72rem;">Khá</span>';
      else if (g.diem_tb < 4.8) xepLoai = '<span class="badge" style="background: #E0F2FE; color: #0284C7; font-size: 0.72rem;">Tốt</span>';

      return '<tr class="gv-data-row ' + rowClass + '" data-gv-name="' + gvName.toLowerCase() + '">' +
        '<td style="text-align: center; color: #64748B;">' + (idx + 1) + '</td>' +
        '<td style="font-weight: 700; color: #1E293B;">' + gvName + '</td>' +
        '<td style="color: #475569;">' + donVi + '</td>' +
        (isProg ? '<td style="text-align: center; font-weight: 700; color: #D97706;">' + (g.classesCount || 1) + ' lớp</td>' : '<td style="font-size: 0.78rem;">' + (g.noi_dung_giang || 'Toàn khóa') + '</td>') +
        '<td style="text-align: center; font-weight: 800; color: #1E293B;">' + hours + '</td>' +
        '<td style="text-align: center; color: #64748B;">' + votes + '</td>' +
        '<td style="text-align: center; font-weight: 700; color: #8C1D40;">' + ktcm + '</td>' +
        '<td style="text-align: center; font-weight: 700; color: #0284C7;">' + knsp + '</td>' +
        '<td style="text-align: center; font-weight: 700; color: #059669;">' + tdtp + '</td>' +
        '<td style="text-align: center; font-weight: 800; color: var(--brand-primary); font-size: 0.95rem;">' + diemTb + '</td>' +
        '<td style="text-align: center;">' + xepLoai + '</td>' +
        '</tr>';
    }

    function buildGvSubtotalHtml(label, color, cohort, isFinal, isProg) {
      if (!cohort || cohort.totalVotes === 0) return '';
      let xepLoai = '<span class="badge" style="background: #DCFCE7; color: #15803D; font-size: 0.72rem;">Xuất sắc</span>';
      if (cohort.avgTb < 4.0) xepLoai = '<span class="badge" style="background: #FEE2E2; color: #B91C1C; font-size: 0.72rem;">Hạn chế</span>';
      else if (cohort.avgTb < 4.5) xepLoai = '<span class="badge" style="background: #FEF3C7; color: #B45309; font-size: 0.72rem;">Khá</span>';
      else if (cohort.avgTb < 4.8) xepLoai = '<span class="badge" style="background: #E0F2FE; color: #0284C7; font-size: 0.72rem;">Tốt</span>';

      const bg = isFinal ? '#FFF1F2' : '#F8FAFC';
      const borderTop = isFinal ? 'border-top: 2px solid #8C1D40;' : 'border-top: 1px solid #CBD5E1;';
      const borderBottom = isFinal ? '' : 'border-bottom: 2px solid #E2E8F0;';
      const fontSize = isFinal ? 'font-size: 1.02rem;' : 'font-size: 0.95rem;';
      const rowClass = isFinal ? 'gv-row-overall' : (color === '#15803D' ? 'gv-row-direct' : 'gv-row-hybrid');

      return '<tr class="gv-subtotal-row ' + rowClass + '" style="background: ' + bg + '; font-weight: 800; ' + borderTop + ' ' + borderBottom + '">' +
        '<td colspan="4" style="text-align: right; color: ' + color + '; font-weight: 800; padding: 0.6rem 0.85rem;">' + label + '</td>' +
        '<td style="text-align: center; color: #1E293B;">' + cohort.totalHours + '</td>' +
        '<td style="text-align: center; color: #64748B;">' + cohort.totalVotes + '</td>' +
        '<td style="text-align: center; color: #8C1D40;">' + cohort.avgKtcm.toFixed(2) + '</td>' +
        '<td style="text-align: center; color: #0284C7;">' + cohort.avgKnsp.toFixed(2) + '</td>' +
        '<td style="text-align: center; color: #059669;">' + cohort.avgTdtp.toFixed(2) + '</td>' +
        '<td style="text-align: center; color: var(--brand-primary); ' + fontSize + '">' + cohort.avgTb.toFixed(2) + '</td>' +
        '<td style="text-align: center;">' + xepLoai + '</td>' +
        '</tr>';
    }

    if (isMultiFormat) {
      // 1. SECTION A: DIRECT
      sectionHtml +=
        '<tr class="gv-section-row gv-sec-direct" style="background: #F0FDF4; font-weight: 800; color: #15803D; border-top: 1px solid #BBF7D0;">' +
        '<td colspan="11" style="padding: 0.6rem 0.85rem; font-size: 0.85rem;"><i class="fa-solid fa-user-group" style="margin-right: 0.4rem;"></i> A. HÌNH THỨC TRỰC TIẾP (' + directCohort.lecturers.length + ' Giảng viên)</td>' +
        '</tr>';
      directCohort.lecturers.forEach((g, idx) => {
        sectionHtml += buildGvRowHtml(g, idx, 'gv-row-direct', isProgram);
      });
      sectionHtml += buildGvSubtotalHtml('Cộng hình thức Trực tiếp:', '#15803D', directCohort, false, isProgram);

      // 2. SECTION B: HYBRID / ONLINE
      sectionHtml +=
        '<tr class="gv-section-row gv-sec-hybrid" style="background: #FAF5FF; font-weight: 800; color: #7E22CE; border-top: 2px solid #E9D5FF;">' +
        '<td colspan="11" style="padding: 0.6rem 0.85rem; font-size: 0.85rem;"><i class="fa-solid fa-shapes" style="margin-right: 0.4rem;"></i> B. HÌNH THỨC TRỰC TIẾP KẾT HỢP TRỰC TUYẾN (' + hybridCohort.lecturers.length + ' Giảng viên)</td>' +
        '</tr>';
      hybridCohort.lecturers.forEach((g, idx) => {
        sectionHtml += buildGvRowHtml(g, idx, 'gv-row-hybrid', isProgram);
      });
      sectionHtml += buildGvSubtotalHtml('Cộng hình thức Trực tiếp kết hợp Trực tuyến:', '#7E22CE', hybridCohort, false, isProgram);

      // 3. SECTION C: OVERALL
      sectionHtml +=
        '<tr class="gv-section-row gv-sec-overall" style="background: #FFF1F2; font-weight: 800; color: #8C1D40; border-top: 2px solid #FECDD3;">' +
        '<td colspan="11" style="padding: 0.6rem 0.85rem; font-size: 0.85rem;"><i class="fa-solid fa-star" style="margin-right: 0.4rem;"></i> C. TỔNG HỢP BÌNH QUÂN ĐÁNH GIÁ CHUNG GIẢNG VIÊN (' + overallCohort.lecturers.length + ' Giảng viên)</td>' +
        '</tr>';
      overallCohort.lecturers.forEach((g, idx) => {
        sectionHtml += buildGvRowHtml(g, idx, 'gv-row-overall', isProgram);
      });
      sectionHtml += buildGvSubtotalHtml('ĐIỂM TRUNG BÌNH CHUNG TOÀN BỘ GIẢNG VIÊN:', '#8C1D40', overallCohort, true, isProgram);
    } else if (hasDirect) {
      directCohort.lecturers.forEach((g, idx) => {
        sectionHtml += buildGvRowHtml(g, idx, 'gv-row-direct', isProgram);
      });
      sectionHtml += buildGvSubtotalHtml('ĐIỂM TRUNG BÌNH HÌNH THỨC TRỰC TIẾP:', '#15803D', directCohort, true, isProgram);
    } else if (hasHybrid) {
      hybridCohort.lecturers.forEach((g, idx) => {
        sectionHtml += buildGvRowHtml(g, idx, 'gv-row-hybrid', isProgram);
      });
      sectionHtml += buildGvSubtotalHtml('ĐIỂM TRUNG BÌNH HÌNH THỨC TRỰC TIẾP KẾT HỢP TRỰC TUYẾN:', '#7E22CE', hybridCohort, true, isProgram);
    } else {
      overallLecturers.forEach((g, idx) => {
        sectionHtml += buildGvRowHtml(g, idx, 'gv-row-overall', isProgram);
      });
    }

    sectionHtml += '</tbody></table></div></div>';
    containerElem.innerHTML = sectionHtml;

    // Render Multi-Axis Chart with Chart.js
    const ctx = document.getElementById('reportGvComparisonChart');
    if (ctx && typeof Chart !== 'undefined') {
      if (reportCharts.gvComparison) {
        try { reportCharts.gvComparison.destroy(); } catch (e) { }
      }

      const displayList = overallLecturers.slice(0, 15);
      const labels = displayList.map(g => g.name || g.ten_gv);
      const ktcmData = displayList.map(g => Number(g.diem_ktcm || 0));
      const knspData = displayList.map(g => Number(g.diem_knsp || 0));
      const tdtpData = displayList.map(g => Number(g.diem_tdtp || 0));
      const hoursData = displayList.map(g => Number(g.totalHours || g.so_tiet || 0));
      const classCountData = displayList.map(g => Number(g.classesCount || 1));

      const maxHours = Math.max(...hoursData, 1);
      const suggestedMaxHours = Math.ceil(maxHours * 1.25);

      const datasets = [
        // LINE 1: 1. Chuyên môn (KTCM)
        {
          type: 'line',
          label: '1. Chuyên môn (KTCM)',
          data: ktcmData,
          borderColor: '#8C1D40',
          backgroundColor: '#8C1D40',
          borderWidth: 2.8,
          pointRadius: 5,
          pointHoverRadius: 7.5,
          pointStyle: 'circle',
          pointBackgroundColor: '#FFFFFF',
          pointBorderColor: '#8C1D40',
          pointBorderWidth: 2.4,
          tension: 0.26,
          yAxisID: 'yScores',
          order: 1,
          clip: false
        },
        // LINE 2: 2. Sư phạm (KNSP)
        {
          type: 'line',
          label: '2. Sư phạm (KNSP)',
          data: knspData,
          borderColor: '#0284C7',
          backgroundColor: '#0284C7',
          borderWidth: 2.8,
          pointRadius: 5,
          pointHoverRadius: 7.5,
          pointStyle: 'rectRot',
          pointBackgroundColor: '#FFFFFF',
          pointBorderColor: '#0284C7',
          pointBorderWidth: 2.4,
          tension: 0.26,
          yAxisID: 'yScores',
          order: 1,
          clip: false
        },
        // LINE 3: 3. Tác phong (TDTP)
        {
          type: 'line',
          label: '3. Tác phong (TDTP)',
          data: tdtpData,
          borderColor: '#059669',
          backgroundColor: '#059669',
          borderWidth: 2.8,
          pointRadius: 5,
          pointHoverRadius: 7.5,
          pointStyle: 'triangle',
          pointBackgroundColor: '#FFFFFF',
          pointBorderColor: '#059669',
          pointBorderWidth: 2.4,
          tension: 0.26,
          yAxisID: 'yScores',
          order: 1,
          clip: false
        },
        // BAR 1: Tổng số tiết (Deduplicated)
        {
          type: 'bar',
          label: 'Tổng số tiết',
          data: hoursData,
          backgroundColor: makeAgChartGradient('rgba(100, 116, 139, 0.34)', 'rgba(148, 163, 184, 0.08)'),
          borderColor: 'rgba(100, 116, 139, 0.45)',
          borderWidth: 1,
          borderRadius: { topLeft: 6, topRight: 6 },
          barPercentage: 0.58,
          categoryPercentage: 0.7,
          yAxisID: 'yVolume',
          order: 10
        }
      ];

      if (isProgram) {
        datasets.push({
          type: 'bar',
          label: 'Tổng số lớp',
          data: classCountData,
          backgroundColor: makeAgChartGradient('rgba(217, 119, 6, 0.32)', 'rgba(251, 191, 36, 0.08)'),
          borderColor: 'rgba(217, 119, 6, 0.45)',
          borderWidth: 1,
          borderRadius: { topLeft: 6, topRight: 6 },
          barPercentage: 0.58,
          categoryPercentage: 0.7,
          yAxisID: 'yVolume',
          order: 10
        });
      }

      reportCharts.gvComparison = new Chart(ctx, {
        data: {
          labels: labels,
          datasets: datasets
        },
        options: {
          devicePixelRatio: getAgChartDpr(),
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { top: 14, right: 10, left: 4 } },
          interaction: { mode: 'index', intersect: false },
          plugins: {
            legend: {
              position: 'top',
              labels: {
                boxWidth: 12,
                font: { family: 'Plus Jakarta Sans', size: 10.5, weight: '700' },
                usePointStyle: true
              }
            },
            agBenchmark: {
              value: 4.5,
              label: 'Ngưỡng Xuất sắc (4.50)',
              color: 'rgba(140, 29, 64, 0.55)',
              pillBg: 'rgba(255, 241, 242, 0.94)',
              textColor: '#8C1D40',
              scaleId: 'yScores'
            },
            tooltip: getAgExecutiveTooltipBase({
              mode: 'index',
              intersect: false,
              callbacks: {
                title: function (items) {
                  const idx = items[0].dataIndex;
                  const g = displayList[idx];
                  return g.name || g.ten_gv;
                },
                beforeBody: function (items) {
                  const idx = items[0].dataIndex;
                  const g = displayList[idx];
                  return [
                    '🏛️ Đơn vị: ' + (g.donVi || g.don_vi || 'Nội bộ Agribank'),
                    '⏳ Tổng số tiết: ' + (g.totalHours || g.so_tiet) + ' tiết',
                    (isProgram ? '📚 Số lớp giảng dạy: ' + (g.classesCount || 1) + ' lớp' : ''),
                    '⭐ Điểm TB chung: ' + Number(g.diem_tb || 0).toFixed(2) + ' / 5.0',
                    '--------------------------------'
                  ].filter(Boolean);
                },
                label: function (context) {
                  const ds = context.dataset;
                  const val = context.parsed.y;
                  if (ds.yAxisID === 'yVolume') {
                    return ds.label + ': ' + val;
                  }
                  return ds.label + ': ' + Number(val).toFixed(2) + ' / 5.0';
                }
              }
            })
          },
          scales: {
            yScores: {
              type: 'linear',
              position: 'left',
              min: 3.5,
              max: 5.05,
              border: { display: false, dash: [4, 4] },
              ticks: {
                stepSize: 0.25,
                callback: v => v > 5.01 ? '' : Number(v).toFixed(2),
                font: { family: 'Plus Jakarta Sans', size: 10, weight: '700' },
                color: '#8C1D40'
              },
              title: {
                display: true,
                text: 'Điểm đánh giá (1.0 - 5.0)',
                font: { family: 'Plus Jakarta Sans', size: 10.5, weight: '700' },
                color: '#8C1D40'
              },
              grid: { color: 'rgba(203, 213, 225, 0.55)' }
            },
            yVolume: {
              type: 'linear',
              position: 'right',
              beginAtZero: true,
              suggestedMax: suggestedMaxHours,
              border: { display: false },
              ticks: {
                font: { family: 'Plus Jakarta Sans', size: 10, weight: '600' },
                color: '#475569'
              },
              title: {
                display: true,
                text: 'Số tiết / Số lớp',
                font: { family: 'Plus Jakarta Sans', size: 10.5, weight: '700' },
                color: '#475569'
              },
              grid: { display: false }
            },
            x: {
              border: { display: false },
              ticks: {
                font: { family: 'Plus Jakarta Sans', size: 10, weight: '700' },
                maxRotation: 30,
                minRotation: 0,
                autoSkip: false
              },
              grid: { display: false }
            }
          }
        },
        plugins: [agChartCrosshairPlugin, agChartBenchmarkPlugin]
      });
    }
  }

  function switchReportGvTab(mode) {
    const table = document.getElementById('reportGvDataTable');
    if (!table) return;

    document.querySelectorAll('.report-gv-tab-btn').forEach(btn => {
      const isAct = btn.getAttribute('data-tab') === mode;
      btn.classList.toggle('active', isAct);
      btn.style.background = isAct ? 'var(--brand-primary)' : 'transparent';
      btn.style.color = isAct ? '#fff' : '#475569';
    });

    const rows = table.querySelectorAll('tbody tr');
    rows.forEach(tr => {
      if (mode === 'all') {
        tr.style.display = '';
      } else if (mode === 'direct') {
        const isDir = tr.classList.contains('gv-sec-direct') || tr.classList.contains('gv-row-direct');
        tr.style.display = isDir ? '' : 'none';
      } else if (mode === 'hybrid') {
        const isHyb = tr.classList.contains('gv-sec-hybrid') || tr.classList.contains('gv-row-hybrid');
        tr.style.display = isHyb ? '' : 'none';
      } else if (mode === 'overall') {
        const isOvr = tr.classList.contains('gv-sec-overall') || tr.classList.contains('gv-row-overall');
        tr.style.display = isOvr ? '' : 'none';
      }
    });
  }
  window.switchReportGvTab = switchReportGvTab;

  function filterReportGvTable() {
    const input = document.getElementById('reportGvTableSearch');
    const filter = (input ? input.value : '').toLowerCase().trim();
    const table = document.getElementById('reportGvDataTable');
    if (!table) return;

    const dataRows = table.querySelectorAll('tbody tr.gv-data-row');
    dataRows.forEach(tr => {
      const name = tr.getAttribute('data-gv-name') || '';
      tr.style.display = (!filter || name.includes(filter)) ? '' : 'none';
    });
  }
  window.filterReportGvTable = filterReportGvTable;



  // --- UI RENDERER 7: SECTION V - DGC (ĐÁNH GIÁ CHUNG VÀ Ý KIẾN ĐÓNG GÓP) ---
  function renderReportDgcSection(containerElem, dgcData, options) {
    if (!containerElem) return;
    const isProgram = options && options.isProgram;
    const title = (options && options.title) || (isProgram ? 'V. ĐÁNH GIÁ CHUNG TOÀN KHÓA VÀ Ý KIẾN ĐÓNG GÓP' : 'V. ĐÁNH GIÁ CHUNG VÀ Ý KIẾN ĐÓNG GÓP');

    const hasData = dgcData && ((isProgram && (dgcData.votes || 0) > 0) || (!isProgram && ((dgcData.votes || dgcData.tong_phieu || 0) > 0)));

    if (!hasData) {
      containerElem.innerHTML =
        '<div class="report-print-visual">' +
        '<div style="border-bottom: 1px solid #E2E8F0; padding-bottom: 0.65rem; margin-bottom: 0.85rem;">' +
        '<h3 style="margin: 0; font-size: 1.05rem; font-weight: 800; color: var(--brand-primary); display: flex; align-items: center; gap: 0.5rem;">' +
        '<i class="fa-solid fa-comments"></i> ' + title +
        '</h3>' +
        '</div>' +
        '<div style="padding: 1.5rem; background: #F8FAFC; border: 1px dashed #CBD5E1; border-radius: 8px; text-align: center; color: var(--text-muted); font-style: italic;">' +
        '<i class="fa-solid fa-circle-exclamation" style="margin-right: 0.4rem; color: #94A3B8;"></i> ' +
        'Chưa có dữ liệu đánh giá chung' +
        '</div>' +
        '</div>';
      return;
    }

    const overallScore = Number(dgcData.score || dgcData.diem_tb || 0);
    const totalVotes = Number(dgcData.votes || dgcData.tong_phieu || 0);

    const kt = dgcData.kt || {
      name: 'Khả năng áp dụng kiến thức vào thực tế công việc',
      score: Number(dgcData.diem_kt ?? dgcData.kt_score ?? 0),
      posRate: Number(dgcData.ty_le_tich_cuc_kt ?? dgcData.kt_pos ?? 0),
      n5: Number(dgcData.c5_kt ?? dgcData.kt_5 ?? 0),
      n4: Number(dgcData.c4_kt ?? dgcData.kt_4 ?? 0),
      n3: Number(dgcData.c3_kt ?? dgcData.kt_3 ?? 0),
      n2: Number(dgcData.c2_kt ?? dgcData.kt_2 ?? 0),
      n1: Number(dgcData.c1_kt ?? dgcData.kt_1 ?? 0),
      total: Number(dgcData.tong_phieu_kt ?? dgcData.kt_n ?? totalVotes)
    };
    const kn = dgcData.kn || {
      name: 'Khả năng vận dụng kỹ năng nghiệp vụ được đào tạo',
      score: Number(dgcData.diem_kn ?? dgcData.kn_score ?? 0),
      posRate: Number(dgcData.ty_le_tich_cuc_kn ?? dgcData.kn_pos ?? 0),
      n5: Number(dgcData.c5_kn ?? dgcData.kn_5 ?? 0),
      n4: Number(dgcData.c4_kn ?? dgcData.kn_4 ?? 0),
      n3: Number(dgcData.c3_kn ?? dgcData.kn_3 ?? 0),
      n2: Number(dgcData.c2_kn ?? dgcData.kn_2 ?? 0),
      n1: Number(dgcData.c1_kn ?? dgcData.kn_1 ?? 0),
      total: Number(dgcData.tong_phieu_kn ?? dgcData.kn_n ?? totalVotes)
    };

    kt.name = 'Khả năng áp dụng kiến thức vào thực tế công việc';
    kn.name = 'Khả năng vận dụng kỹ năng nghiệp vụ được đào tạo';

    const commentsList = (dgcData.comments && Array.isArray(dgcData.comments)) ? dgcData.comments : [];

    let sectionHtml =
      '<div class="report-print-visual">' +
      '<div class="report-print-heading" style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #E2E8F0; padding-bottom: 0.65rem; margin-bottom: 1rem; flex-wrap: wrap; gap: 0.5rem;">' +
      '<div>' +
      '<h3 style="margin: 0; font-size: 1.05rem; font-weight: 800; color: var(--brand-primary); display: flex; align-items: center; gap: 0.5rem;">' +
      '<i class="fa-solid fa-comments"></i> ' + title +
      '</h3>' +
      '<div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 0.15rem;">Đánh giá mức độ tiếp thu và khả năng ứng dụng thực tế • Thang điểm chuẩn hóa 5.00</div>' +
      '</div>' +
      '<div style="display: flex; align-items: center; gap: 0.6rem;">' +
      '<span style="font-size: 0.82rem; font-weight: 700; color: #1E293B;">' + totalVotes + ' phiếu</span>' +
      '<span style="font-size: 0.95rem; font-weight: 800; color: #059669;">' + overallScore.toFixed(2) + ' <span style="font-size: 0.75rem; color: #64748B;">/ 5.0</span></span>' +
      '</div>' +
      '</div>' +

      // 2 DISTRIBUTION CARDS (KIẾN THỨC & KỸ NĂNG)
      '<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 1rem; margin-bottom: 1.15rem;">' +
      [kt, kn].map((item, idx) => {
        const tot = item.total || (item.n5 + item.n4 + item.n3 + item.n2 + item.n1) || 1;
        const r5 = ((item.n5 / tot) * 100).toFixed(1);
        const r4 = ((item.n4 / tot) * 100).toFixed(1);
        const r3 = ((item.n3 / tot) * 100).toFixed(1);
        const r2 = ((item.n2 / tot) * 100).toFixed(1);
        const r1 = ((item.n1 / tot) * 100).toFixed(1);

        return '<div style="background: white; border: 1px solid #E2E8F0; border-radius: 8px; padding: 1rem;">' +
          '<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.6rem;">' +
          '<span style="font-size: 0.85rem; font-weight: 700; color: #1E293B;">' + item.name + '</span>' +
          '<strong style="font-size: 1.05rem; color: #059669;">' + item.score.toFixed(2) + ' <span style="font-size: 0.75rem; color: #64748B;">/ 5.0</span></strong>' +
          '</div>' +
          '<div style="display: flex; height: 10px; border-radius: 5px; overflow: hidden; background: #E2E8F0; margin-bottom: 0.75rem;">' +
          '<div style="width: ' + r5 + '%; background: #059669;" title="Rất rõ rệt (5): ' + r5 + '%"></div>' +
          '<div style="width: ' + r4 + '%; background: #10B981;" title="Rõ rệt (4): ' + r4 + '%"></div>' +
          '<div style="width: ' + r3 + '%; background: #F59E0B;" title="Khá (3): ' + r3 + '%"></div>' +
          '<div style="width: ' + r2 + '%; background: #F97316;" title="Ít (2): ' + r2 + '%"></div>' +
          '<div style="width: ' + r1 + '%; background: #EF4444;" title="Rất ít (1): ' + r1 + '%"></div>' +
          '</div>' +
          '<div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 0.35rem; text-align: center; font-size: 0.72rem; background: #F8FAFC; padding: 0.5rem; border-radius: 6px;">' +
          '<div><span style="color: #64748B;">Rất rõ (5):</span> <strong style="color: #059669;">' + r5 + '%</strong> (' + item.n5 + ')</div>' +
          '<div><span style="color: #64748B;">Rõ (4):</span> <strong style="color: #10B981;">' + r4 + '%</strong> (' + item.n4 + ')</div>' +
          '<div><span style="color: #64748B;">Khá (3):</span> <strong style="color: #F59E0B;">' + r3 + '%</strong> (' + item.n3 + ')</div>' +
          '<div><span style="color: #64748B;">Ít (2):</span> <strong style="color: #F97316;">' + r2 + '%</strong> (' + item.n2 + ')</div>' +
          '<div><span style="color: #64748B;">Rất ít (1):</span> <strong style="color: #EF4444;">' + r1 + '%</strong> (' + item.n1 + ')</div>' +
          '</div>' +
          '</div>';
      }).join('') +
      '</div>' +
      '</div>';

    // STUDENT COMMENTS SECTION
    if (commentsList.length > 0) {
      sectionHtml +=
        '<div style="background: white; border: 1px solid #E2E8F0; border-radius: 8px; overflow: hidden;">' +
        '<div class="report-print-heading" style="padding: 0.75rem 1rem; background: #F8FAFC; border-bottom: 1px solid #E2E8F0; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem;">' +
        '<div style="font-size: 0.85rem; font-weight: 800; color: #1E293B; display: flex; align-items: center; gap: 0.4rem;">' +
        '<i class="fa-regular fa-comment-dots" style="color: var(--brand-primary);"></i> TỔNG HỢP Ý KIẾN ĐÓNG GÓP CỦA HỌC VIÊN (' + commentsList.length + ' ý kiến)' +
        '</div>' +
        '<div>' +
        '<input type="text" id="reportDgcCommentSearch" placeholder="Tìm kiếm ý kiến..." onkeyup="filterReportDgcComments()" style="font-size: 0.78rem; padding: 0.3rem 0.65rem; border: 1px solid #CBD5E1; border-radius: 4px; width: 220px;">' +
        '</div>' +
        '</div>' +
        '<div style="max-height: 280px; overflow-y: auto; padding: 0.85rem;" id="reportDgcCommentsContainer">';

      commentsList.forEach((cmt, idx) => {
        const text = typeof cmt === 'string' ? cmt : (cmt.noi_dung || cmt.content || JSON.stringify(cmt));
        sectionHtml +=
          '<div class="report-comment-item" style="padding: 0.65rem 0.85rem; background: #F8FAFC; border-left: 3px solid var(--brand-primary); border-radius: 4px; margin-bottom: 0.5rem; font-size: 0.82rem; color: #334155; line-height: 1.5;">' +
          '<div style="font-weight: 700; color: var(--brand-primary); font-size: 0.75rem; margin-bottom: 0.2rem;">Ý kiến #' + (idx + 1) + '</div>' +
          text +
          '</div>';
      });

      sectionHtml += '</div></div>';
    }

    containerElem.innerHTML = sectionHtml;
  }

  function filterReportDgcComments() {
    const input = document.getElementById('reportDgcCommentSearch');
    const filter = (input ? input.value : '').toLowerCase().trim();
    const container = document.getElementById('reportDgcCommentsContainer');
    if (!container) return;
    const items = container.getElementsByClassName('report-comment-item');

    for (let i = 0; i < items.length; i++) {
      const txt = items[i].textContent || items[i].innerText;
      items[i].style.display = txt.toLowerCase().indexOf(filter) > -1 ? '' : 'none';
    }
  }
  window.filterReportDgcComments = filterReportDgcComments;

  // --- CONTROLLER & DROPDOWNS SETUP ---
  function populateReportDropdowns() {
    const classSelect = document.getElementById('selectReportClass');
    const classFmtSelect = document.getElementById('filterReportClassFormat');
    const classCbqlSelect = document.getElementById('filterReportClassCbql');
    const classBadge = document.getElementById('reportClassAvailableBadge');

    const progSelect = document.getElementById('selectReportProgram');
    const progFmtSelect = document.getElementById('filterReportProgramFormat');
    const progBadge = document.getElementById('reportProgramAvailableBadge');

    if (!classSelect || !progSelect) return;

    // 1. Classes dropdown
    const classList = getAllReportClassList();
    const distinctClassCount = new Set(classList.map(c => normalizeReportClassKey(c.ma_lop)).filter(Boolean)).size;
    if (classBadge) classBadge.textContent = distinctClassCount + ' lớp';

    let classOptHtml = '<option value="">-- Vui lòng chọn lớp học (' + distinctClassCount + ' lớp) --</option>';
    classList.forEach(c => {
      const progShort = c.ten_ct.length > 38 ? c.ten_ct.slice(0, 36) + '...' : c.ten_ct;
      classOptHtml += '<option value="' + (c.uniqueKey || c.ma_lop) + '">' + c.ma_lop + ' (' + c.hinh_thuc_hoc + ') - ' + progShort + '</option>';
    });
    classSelect.innerHTML = classOptHtml;

    // CBQL Filter
    if (classCbqlSelect) {
      const cbqls = Array.from(new Set(classList.map(c => (c.cbql || '').trim()).filter(Boolean))).sort();
      let cbqlHtml = '<option value="">Tất cả cán bộ (' + cbqls.length + ')</option>';
      cbqls.forEach(cb => {
        cbqlHtml += '<option value="' + cb + '">' + cb + '</option>';
      });
      classCbqlSelect.innerHTML = cbqlHtml;
    }

    // Class Format Filter
    if (classFmtSelect) {
      classFmtSelect.innerHTML =
        '<option value="">Tất cả hình thức</option>' +
        '<option value="Trực tiếp">Trực tiếp</option>' +
        '<option value="Trực tiếp kết hợp Trực tuyến">Trực tiếp kết hợp Trực tuyến</option>' +
        '<option value="Trực tuyến">Trực tuyến</option>';
    }

    // 2. Programs dropdown
    const progList = getAllReportProgramList();
    if (progBadge) progBadge.textContent = progList.length + ' CT';

    let progOptHtml = '<option value="">-- Vui lòng chọn chương trình (' + progList.length + ' CT) --</option>';
    progList.forEach(p => {
      const nameShort = p.name.length > 45 ? p.name.slice(0, 43) + '...' : p.name;
      progOptHtml += '<option value="' + p.code + '">' + p.code + ' — ' + nameShort + '</option>';
    });
    progSelect.innerHTML = progOptHtml;

    // Program Format Filter
    if (progFmtSelect) {
      progFmtSelect.innerHTML =
        '<option value="">Tất cả hình thức</option>' +
        '<option value="Trực tiếp">Trực tiếp</option>' +
        '<option value="Trực tiếp kết hợp Trực tuyến">Trực tiếp kết hợp Trực tuyến</option>' +
        '<option value="Trực tuyến">Trực tuyến</option>';
    }
  }

  // --- LOADER 1: LOAD CLASS REPORT ---
  function loadClassReport(keyOrCode) {
    if (!keyOrCode) return;
    reportState.mode = 'class';
    reportState.selectedClass = keyOrCode;

    const data = getDetailedClassReport(keyOrCode);
    if (!data) return;
    reportState.currentClassData = data;

    const emptyState = document.getElementById('reportEmptyState');
    const contentArea = document.getElementById('reportContentArea');
    if (emptyState) emptyState.style.display = 'none';
    if (contentArea) {
      contentArea.classList.remove('program-report-mode');
      contentArea.style.display = 'block';
    }

    // Hide program comparison section in class mode
    const progSection = document.getElementById('reportProgramComparisonSection');
    if (progSection) progSection.style.display = 'none';

    // Render Overview & KPIs
    const overviewCard = document.getElementById('reportOverviewCard');
    renderExecutiveOverview(overviewCard, data, false);

    // Render Section I (NDĐT)
    const nddtSec = document.getElementById('reportNddtSection');
    renderExecutiveNddtSection(nddtSec, data.nddt, { isProgram: false });

    // Render Section II (PPHTĐT)
    const pphtSec = document.getElementById('reportPphtSection');
    renderExecutivePphtSection(pphtSec, data.ppht, { isProgram: false });

    // Render Section III (CSVC)
    const csvcSec = document.getElementById('reportCsvcSection');
    renderReportCsvcSection(csvcSec, data.csvc, { isProgram: false });

    // Render Section IV (GV)
    const gvSec = document.getElementById('reportGvSection');
    renderReportGvSection(gvSec, data, { isProgram: false });

    // Render Section V (DGC)
    const dgcSec = document.getElementById('reportDgcSection');
    renderReportDgcSection(dgcSec, data.dgc, { isProgram: false });
  }

  // --- LOADER 2: LOAD PROGRAM REPORT ---
  function loadProgramReport(programCode) {
    if (!programCode) return;
    reportState.mode = 'program';
    reportState.selectedProgram = programCode;

    const data = getDetailedProgramReport(programCode);
    if (!data) return;
    reportState.currentProgramData = data;

    const emptyState = document.getElementById('reportEmptyState');
    const contentArea = document.getElementById('reportContentArea');
    if (emptyState) emptyState.style.display = 'none';
    if (contentArea) {
      contentArea.classList.add('program-report-mode');
      contentArea.style.display = 'block';
    }

    // Render Overview & KPIs
    const overviewCard = document.getElementById('reportOverviewCard');
    renderExecutiveOverview(overviewCard, data, true);

    // Render Program Comparison Tables (Table 1 & Table 2)
    const progSection = document.getElementById('reportProgramComparisonSection');
    renderProgramComparisonSection(progSection, data);

    // Render Section I (NDĐT)
    const nddtSec = document.getElementById('reportNddtSection');
    renderExecutiveNddtSection(nddtSec, data.nddt, {
      isProgram: true,
      evaluatedClassesCount: data.classes.filter(c => c.votes > 0).length
    });

    // Render Section II (PPHTĐT)
    const pphtSec = document.getElementById('reportPphtSection');
    renderExecutivePphtSection(pphtSec, data, {
      isProgram: true,
      evaluatedClassesCount: data.classes.filter(c => c.votes > 0).length
    });

    // Render Section III (CSVC)
    const csvcSec = document.getElementById('reportCsvcSection');
    renderReportCsvcSection(csvcSec, data.csvc, { isProgram: true });

    // Render Section IV (GV)
    const gvSec = document.getElementById('reportGvSection');
    renderReportGvSection(gvSec, data, { isProgram: true });

    // Render Section V (DGC)
    const dgcSec = document.getElementById('reportDgcSection');
    renderReportDgcSection(dgcSec, data.dgc, { isProgram: true });
  }

  // =========================================================================
  // --- SUB-MODULE 3: TIME-BASED TRAINING ANALYTICS (BÁO CÁO THEO THỜI GIAN) ---
  // =========================================================================

  function formatPeriodDisplay(granularity, periodKey, year) {
    if (!periodKey || periodKey === 'all') {
      if (granularity === 'month') return 'Tất cả các tháng năm ' + year;
      if (granularity === 'quarter') return 'Cả 4 Quý năm ' + year;
      return 'Toàn bộ năm ' + year;
    }
    if (granularity === 'month') {
      const parts = periodKey.split('-');
      return 'Tháng ' + (parts[1] || periodKey) + '/' + (parts[0] || year);
    }
    if (granularity === 'quarter') {
      const parts = periodKey.split('-Q');
      const qNum = parts[1] || '1';
      const roman = qNum === '1' ? 'I' : (qNum === '2' ? 'II' : (qNum === '3' ? 'III' : 'IV'));
      return 'Quý ' + roman + '/' + (parts[0] || year);
    }
    return 'Năm ' + periodKey;
  }

  function populateTimeReportDropdowns() {
    const selYear = document.getElementById('selectTimeYear');
    const selProg = document.getElementById('filterTimeProgram');
    const selLoc = document.getElementById('filterTimeLocation');
    const selUnit = document.getElementById('filterTimeUnit');

    const allClasses = typeof getAllReportClassList === 'function' ? getAllReportClassList() : [];

    // 1. Years (by End Date matching unified time rule)
    if (selYear) {
      const years = new Set();
      allClasses.forEach(c => {
        const endIso = resolveItemDateBounds(c).endIso;
        if (endIso && endIso.length >= 4) {
          years.add(endIso.slice(0, 4));
        }
      });
      const sortedYears = Array.from(years).sort().reverse();
      if (sortedYears.length === 0) sortedYears.push('2026');
      let yrHtml = '';
      sortedYears.forEach(y => {
        yrHtml += '<option value="' + y + '"' + (y === (reportState.timeYear || '2026') ? ' selected' : '') + '>Năm ' + y + '</option>';
      });
      selYear.innerHTML = yrHtml;
    }

    // 2. Programs
    if (selProg) {
      const progList = typeof getAllReportProgramList === 'function' ? getAllReportProgramList() : [];
      let progHtml = '<option value="">Tất cả chương trình (' + progList.length + ' CT)</option>';
      progList.forEach(p => {
        progHtml += '<option value="' + p.code + '">' + p.code + ' — ' + (p.name || p.code) + '</option>';
      });
      selProg.innerHTML = progHtml;
      if (reportState.timeProgram) selProg.value = reportState.timeProgram;
    }

    // 3. Locations
    if (selLoc) {
      const locs = new Set();
      allClasses.forEach(c => {
        if (c.dia_diem) {
          c.dia_diem.split('•').forEach(l => {
            const trimmed = l.trim();
            if (trimmed) locs.add(trimmed);
          });
        }
      });
      const sortedLocs = Array.from(locs).sort();
      let locHtml = '<option value="">Tất cả địa điểm (' + sortedLocs.length + ' địa điểm)</option>';
      sortedLocs.forEach(l => {
        locHtml += '<option value="' + l + '">' + l + '</option>';
      });
      selLoc.innerHTML = locHtml;
      if (reportState.timeLocation) selLoc.value = reportState.timeLocation;
    }

    // 4. Units / Partners (Đơn vị / Đối tác giảng viên)
    if (selUnit) {
      const gvSrc = typeof allGvItems !== 'undefined' && Array.isArray(allGvItems) ? allGvItems : [];
      const donVis = [...new Set(gvSrc.map(item => (item && (item.don_vi || item.donVi || '')).trim()).filter(Boolean))]
        .sort((a, b) => a.localeCompare(b, 'vi'));
      let unitHtml = '<option value="">Tất cả đơn vị / đối tác (' + donVis.length + ')</option>';
      donVis.forEach(d => {
        const safeVal = d.replace(/"/g, '&quot;');
        unitHtml += '<option value="' + safeVal + '">' + d + '</option>';
      });
      selUnit.innerHTML = unitHtml;
      if (reportState.timeUnit) selUnit.value = reportState.timeUnit;
    }

    updateTimePeriodOptions();
  }

  function updateTimePeriodOptions() {
    const selPeriod = document.getElementById('selectTimePeriod');
    if (!selPeriod) return;

    const gran = reportState.timeGranularity || 'quarter';
    const year = reportState.timeYear || '2026';
    let html = '';

    if (gran === 'month') {
      html += '<option value="all">Tất cả các tháng trong năm ' + year + '</option>';
      for (let m = 1; m <= 12; m++) {
        const mm = m < 10 ? '0' + m : '' + m;
        const val = year + '-' + mm;
        html += '<option value="' + val + '">Tháng ' + mm + '/' + year + '</option>';
      }
    } else if (gran === 'quarter') {
      html += '<option value="all">Cả 4 Quý trong năm ' + year + '</option>';
      html += '<option value="' + year + '-Q1">Quý I / ' + year + ' (Tháng 1 - 3)</option>';
      html += '<option value="' + year + '-Q2">Quý II / ' + year + ' (Tháng 4 - 6)</option>';
      html += '<option value="' + year + '-Q3">Quý III / ' + year + ' (Tháng 7 - 9)</option>';
      html += '<option value="' + year + '-Q4">Quý IV / ' + year + ' (Tháng 10 - 12)</option>';
    } else {
      html += '<option value="all">Toàn bộ các năm</option>';
      html += '<option value="' + year + '">Năm ' + year + '</option>';
    }

    selPeriod.innerHTML = html;
    if (reportState.timePeriod) {
      selPeriod.value = reportState.timePeriod;
    }
  }

  function aggregatePeriodClassMetrics(classesList, gvItemsRef, useFilteredGvOnly) {
    const totalClasses = classesList.length;
    const distinctPrograms = new Set();
    let totalHvKh = 0;
    let totalHvTt = 0;
    let surveyedHvTt = 0;
    let totalVotes = 0;
    let surveyedClasses = 0;

    let nddtWeightedScore = 0, nddtVotes = 0, nddtWeightedPos = 0;
    let pphtWeightedScore = 0, pphtVotes = 0, pphtWeightedPos = 0;
    let csvcWeightedScore = 0, csvcVotes = 0, csvcWeightedPos = 0;
    let gvWeightedScore = 0, gvVotes = 0;
    let dgcWeightedScore = 0, dgcVotes = 0, dgcWeightedPos = 0;

    let directClassesCount = 0, hybridClassesCount = 0;
    let directHvTt = 0, hybridHvTt = 0;
    let directNddtScore = 0, directNddtVotes = 0;
    let hybridNddtScore = 0, hybridNddtVotes = 0;
    let directPphtScore = 0, directPphtVotes = 0;
    let hybridPphtScore = 0, hybridPphtVotes = 0;
    let directCsvcScore = 0, directCsvcVotes = 0;
    let hybridCsvcScore = 0, hybridCsvcVotes = 0;
    let directGvScore = 0, directGvVotes = 0;
    let hybridGvScore = 0, hybridGvVotes = 0;
    let directDgcScore = 0, directDgcVotes = 0;
    let hybridDgcScore = 0, hybridDgcVotes = 0;

    const ratingDist = {
      all: { n4: 0, n3: 0, n2: 0, n1: 0, total: 0 },
      nddt: { n4: 0, n3: 0, n2: 0, n1: 0, total: 0 },
      ppht: { n4: 0, n3: 0, n2: 0, n1: 0, total: 0 },
      csvc: { n4: 0, n3: 0, n2: 0, n1: 0, total: 0 }
    };

    const addDist = (distObj, n4, n3, n2, n1) => {
      distObj.n4 += (n4 || 0); distObj.n3 += (n3 || 0); distObj.n2 += (n2 || 0); distObj.n1 += (n1 || 0);
      distObj.total += ((n4 || 0) + (n3 || 0) + (n2 || 0) + (n1 || 0));
    };

    const classFormatByNormCode = new Map();
    classesList.forEach(c => {
      const rawProg = c.programCode || (c.classCode ? c.classCode.split('/')[0] : '');
      const normProgKey = normalizeReportProgramKey(rawProg);
      if (normProgKey) distinctPrograms.add(normProgKey);

      const hvTt = c.hvThucTe || 0;
      totalHvKh += c.hvKh || 0;
      totalHvTt += hvTt;
      const v = c.votes || 0;
      totalVotes += v;
      if (v > 0) {
        surveyedClasses++;
        surveyedHvTt += hvTt;
      }

      const isHybrid = c.format.includes('kết hợp') || c.format.includes('Trực tuyến') || c.format.includes('Online');
      if (c.classCode) {
        classFormatByNormCode.set(normalizeReportClassKey(c.classCode), isHybrid);
      }
      if (isHybrid) {
        hybridClassesCount++;
        hybridHvTt += c.hvThucTe || 0;
      } else {
        directClassesCount++;
        directHvTt += c.hvThucTe || 0;
      }

      // NDDT
      if (c.nddt && c.nddt.score > 0) {
        const nv = c.nddt.votes || v || 1;
        nddtWeightedScore += c.nddt.score * nv;
        nddtWeightedPos += (c.nddt.posRate || 0) * nv;
        nddtVotes += nv;

        if (isHybrid) {
          hybridNddtScore += c.nddt.score * nv;
          hybridNddtVotes += nv;
        } else {
          directNddtScore += c.nddt.score * nv;
          directNddtVotes += nv;
        }

        ['c1', 'c2', 'c3'].forEach(ck => {
          if (c.nddt[ck]) {
            addDist(ratingDist.nddt, c.nddt[ck].n4, c.nddt[ck].n3, c.nddt[ck].n2, c.nddt[ck].n1);
            addDist(ratingDist.all, c.nddt[ck].n4, c.nddt[ck].n3, c.nddt[ck].n2, c.nddt[ck].n1);
          }
        });
      }

      // PPHT
      if (c.ppht && c.ppht.score > 0) {
        const pv = c.ppht.votes || v || 1;
        pphtWeightedScore += c.ppht.score * pv;
        pphtWeightedPos += (c.ppht.posRate || 0) * pv;
        pphtVotes += pv;

        if (isHybrid) {
          hybridPphtScore += c.ppht.score * pv;
          hybridPphtVotes += pv;
        } else {
          directPphtScore += c.ppht.score * pv;
          directPphtVotes += pv;
        }

        if (c.ppht.direct && Array.isArray(c.ppht.direct.criteria)) {
          c.ppht.direct.criteria.forEach(cr => {
            addDist(ratingDist.ppht, cr.n4, cr.n3, cr.n2, cr.n1);
            addDist(ratingDist.all, cr.n4, cr.n3, cr.n2, cr.n1);
          });
        }
        if (c.ppht.online && Array.isArray(c.ppht.online.criteria)) {
          c.ppht.online.criteria.forEach(cr => {
            addDist(ratingDist.ppht, cr.n4, cr.n3, cr.n2, cr.n1);
            addDist(ratingDist.all, cr.n4, cr.n3, cr.n2, cr.n1);
          });
        }
      }

      // CSVC
      if (c.csvc && c.csvc.score > 0) {
        const cv = c.csvc.votes || v || 1;
        csvcWeightedScore += c.csvc.score * cv;
        csvcWeightedPos += (c.csvc.posRate || 0) * cv;
        csvcVotes += cv;

        if (isHybrid) {
          hybridCsvcScore += c.csvc.score * cv;
          hybridCsvcVotes += cv;
        } else {
          directCsvcScore += c.csvc.score * cv;
          directCsvcVotes += cv;
        }

        ['c1', 'c2', 'c3'].forEach(ck => {
          if (c.csvc[ck]) {
            addDist(ratingDist.csvc, c.csvc[ck].n4, c.csvc[ck].n3, c.csvc[ck].n2, c.csvc[ck].n1);
            addDist(ratingDist.all, c.csvc[ck].n4, c.csvc[ck].n3, c.csvc[ck].n2, c.csvc[ck].n1);
          }
        });
      }

      // GV
      if (c.gv && c.gv.overall && c.gv.overall.avgTb > 0) {
        const gvV = c.gv.overall.totalVotes || v || 1;
        gvWeightedScore += c.gv.overall.avgTb * gvV;
        gvVotes += gvV;

        if (isHybrid) {
          hybridGvScore += c.gv.overall.avgTb * gvV;
          hybridGvVotes += gvV;
        } else {
          directGvScore += c.gv.overall.avgTb * gvV;
          directGvVotes += gvV;
        }
      }

      // DGC
      if (c.dgc && c.dgc.score > 0) {
        const dv = c.dgc.votes || v || 1;
        dgcWeightedScore += c.dgc.score * dv;
        dgcWeightedPos += (c.dgc.posRate || 0) * dv;
        dgcVotes += dv;

        if (isHybrid) {
          hybridDgcScore += c.dgc.score * dv;
          hybridDgcVotes += dv;
        } else {
          directDgcScore += c.dgc.score * dv;
          directDgcVotes += dv;
        }
      }
    });

    // De-duplicate Lecturer Hours & Aggregate Positive Rate (Mức 4-5)
    const classCodesSet = new Set(classesList.map(c => normalizeReportClassKey(c.classCode)));
    const hoursMap = new Map();
    const activeGvs = new Set();
    const matchedGvItems = [];
    let gvCritTotalVotes = 0;
    let gvCritPosVotes = 0;
    let gvFallbackWeightedPos = 0;
    let gvFallbackVotes = 0;

    const gvDataList = Array.isArray(gvItemsRef) ? gvItemsRef : (typeof allGvItems !== 'undefined' ? allGvItems : []);
    gvDataList.forEach(g => {
      if (!g.ma_lop || !g.ten_gv) return;
      const normCls = normalizeReportClassKey(g.ma_lop);
      if (classCodesSet.has(normCls)) {
        matchedGvItems.push(g);
        const gName = g.ten_gv.trim();
        const content = (g.noi_dung_giang || g.noi_dung || '').trim();
        const dedupKey = normCls + '___' + gName + '___' + content;
        const st = Number(g.so_tiet) || 0;
        if (!hoursMap.has(dedupKey) || hoursMap.get(dedupKey) < st) {
          hoursMap.set(dedupKey, st);
        }
        activeGvs.add(gName);

        const sum1 = (Number(g.c5_ktcm) || 0) + (Number(g.c4_ktcm) || 0) + (Number(g.c3_ktcm) || 0) + (Number(g.c2_ktcm) || 0) + (Number(g.c1_ktcm) || 0);
        const pos1 = (Number(g.c5_ktcm) || 0) + (Number(g.c4_ktcm) || 0);
        const sum2 = (Number(g.c5_knsp) || 0) + (Number(g.c4_knsp) || 0) + (Number(g.c3_knsp) || 0) + (Number(g.c2_knsp) || 0) + (Number(g.c1_knsp) || 0);
        const pos2 = (Number(g.c5_knsp) || 0) + (Number(g.c4_knsp) || 0);
        const sum3 = (Number(g.c5_tdtp) || 0) + (Number(g.c4_tdtp) || 0) + (Number(g.c3_tdtp) || 0) + (Number(g.c2_tdtp) || 0) + (Number(g.c1_tdtp) || 0);
        const pos3 = (Number(g.c5_tdtp) || 0) + (Number(g.c4_tdtp) || 0);
        const critSum = sum1 + sum2 + sum3;
        if (critSum > 0) {
          gvCritTotalVotes += critSum;
          gvCritPosVotes += (pos1 + pos2 + pos3);
        } else if (g.ty_le_tich_cuc_tb > 0) {
          const gvRowVotes = Number(g.tong_phieu) || 1;
          gvFallbackWeightedPos += Number(g.ty_le_tich_cuc_tb) * gvRowVotes;
          gvFallbackVotes += gvRowVotes;
        }
      }
    });

    const gvPosRate = gvCritTotalVotes > 0
      ? Number(((gvCritPosVotes / gvCritTotalVotes) * 100).toFixed(1))
      : (gvFallbackVotes > 0 ? Number((gvFallbackWeightedPos / gvFallbackVotes).toFixed(1)) : 0);

    let totalTeachingHours = 0;
    hoursMap.forEach(h => totalTeachingHours += h);

    const lecAgg = aggregateLecturerList(matchedGvItems, true);
    const unitAggList = aggregateGvUnitList(matchedGvItems);

    if (useFilteredGvOnly) {
      const unitEntry = unitAggList && unitAggList.length > 0 ? unitAggList[0] : null;
      const scopedGvVotes = matchedGvItems.reduce((acc, g) => acc + (Number(g.tong_phieu) || 0), 0);
      if (unitEntry && unitEntry.diem_tb > 0) {
        gvWeightedScore = unitEntry.diem_tb * (scopedGvVotes || 1);
        gvVotes = scopedGvVotes || 1;
      } else {
        gvWeightedScore = 0;
        gvVotes = 0;
      }
      const directMatched = [];
      const hybridMatched = [];
      matchedGvItems.forEach(g => {
        const normCls = normalizeReportClassKey(g.ma_lop);
        if (classFormatByNormCode.get(normCls)) hybridMatched.push(g);
        else directMatched.push(g);
      });
      const dUnit = aggregateGvUnitList(directMatched);
      const hUnit = aggregateGvUnitList(hybridMatched);
      directGvVotes = dUnit.length > 0 && dUnit[0].diem_tb > 0 ? 1 : 0;
      directGvScore = dUnit.length > 0 ? dUnit[0].diem_tb : 0;
      hybridGvVotes = hUnit.length > 0 && hUnit[0].diem_tb > 0 ? 1 : 0;
      hybridGvScore = hUnit.length > 0 ? hUnit[0].diem_tb : 0;
    }

    const topLecturers = lecAgg.lecturers
      .map(l => ({
        name: l.name,
        hours: l.totalHours,
        classesCount: l.classesCount,
        avgScore: l.diem_tb
      }))
      .sort((a, b) => b.hours - a.hours)
      .slice(0, 10);

    return {
      programsCount: distinctPrograms.size,
      classesCount: totalClasses,
      hvKh: totalHvKh,
      hvThucTe: totalHvTt,
      surveyedHvThucTe: surveyedHvTt,
      completionRate: totalHvKh > 0 ? Number(((totalHvTt / totalHvKh) * 100).toFixed(1)) : (totalHvTt > 0 ? 100 : 0),
      votes: totalVotes,
      responseRate: computeSurveyResponseRate(totalVotes, surveyedHvTt, false),
      surveyedClassesCount: surveyedClasses,
      surveyedClassesRate: totalClasses > 0 ? Number(((surveyedClasses / totalClasses) * 100).toFixed(1)) : 0,
      teachingHours: totalTeachingHours,
      activeLecturersCount: activeGvs.size,
      topLecturers: topLecturers,
      gvEvaluation: {
        lecturers: lecAgg.lecturers,
        units: unitAggList
      },
      nddt: {
        score: nddtVotes > 0 ? Number((nddtWeightedScore / nddtVotes).toFixed(2)) : 0,
        posRate: nddtVotes > 0 ? Number((nddtWeightedPos / nddtVotes).toFixed(1)) : 0,
        votes: nddtVotes
      },
      ppht: {
        score: pphtVotes > 0 ? Number((pphtWeightedScore / pphtVotes).toFixed(2)) : 0,
        posRate: pphtVotes > 0 ? Number((pphtWeightedPos / pphtVotes).toFixed(1)) : 0,
        votes: pphtVotes
      },
      csvc: {
        score: csvcVotes > 0 ? Number((csvcWeightedScore / csvcVotes).toFixed(2)) : 0,
        posRate: csvcVotes > 0 ? Number((csvcWeightedPos / csvcVotes).toFixed(1)) : 0,
        votes: csvcVotes
      },
      gv: {
        score: gvVotes > 0 ? Number((gvWeightedScore / gvVotes).toFixed(2)) : 0,
        posRate: gvPosRate,
        votes: gvVotes
      },
      dgc: {
        score: dgcVotes > 0 ? Number((dgcWeightedScore / dgcVotes).toFixed(2)) : 0,
        posRate: dgcVotes > 0 ? Number((dgcWeightedPos / dgcVotes).toFixed(1)) : 0,
        votes: dgcVotes
      },
      formatComparison: {
        direct: {
          classesCount: directClassesCount,
          hvThucTe: directHvTt,
          nddt: directNddtVotes > 0 ? Number((directNddtScore / directNddtVotes).toFixed(2)) : 0,
          ppht: directPphtVotes > 0 ? Number((directPphtScore / directPphtVotes).toFixed(2)) : 0,
          csvc: directCsvcVotes > 0 ? Number((directCsvcScore / directCsvcVotes).toFixed(2)) : 0,
          gv: directGvVotes > 0 ? Number((directGvScore / directGvVotes).toFixed(2)) : 0,
          dgc: directDgcVotes > 0 ? Number((directDgcScore / directDgcVotes).toFixed(2)) : 0
        },
        hybrid: {
          classesCount: hybridClassesCount,
          hvThucTe: hybridHvTt,
          nddt: hybridNddtVotes > 0 ? Number((hybridNddtScore / hybridNddtVotes).toFixed(2)) : 0,
          ppht: hybridPphtVotes > 0 ? Number((hybridPphtScore / hybridPphtVotes).toFixed(2)) : 0,
          csvc: hybridCsvcVotes > 0 ? Number((hybridCsvcScore / hybridCsvcVotes).toFixed(2)) : 0,
          gv: hybridGvVotes > 0 ? Number((hybridGvScore / hybridGvVotes).toFixed(2)) : 0,
          dgc: hybridDgcVotes > 0 ? Number((hybridDgcScore / hybridDgcVotes).toFixed(2)) : 0
        }
      },
      ratingDist: ratingDist
    };
  }

  /**
   * Format display label for custom date range [fromIso, toIso].
   */
  function formatCustomDateRangeLabel(fromIso, toIso) {
    if (fromIso && toIso) return formatVnDate(fromIso) + ' – ' + formatVnDate(toIso);
    if (fromIso) return 'Từ ' + formatVnDate(fromIso);
    if (toIso) return 'Đến ' + formatVnDate(toIso);
    return '';
  }

  /**
   * Generate continuous period buckets matching granularity across a custom date span [boundFrom, boundTo].
   */
  function buildCustomRangeTrendBuckets(gran, scopedClasses, boundFrom, boundTo, gvData, getClassPeriodKey, useFilteredGvOnly) {
    const startYear = parseInt(boundFrom.slice(0, 4), 10);
    const startMonth = parseInt(boundFrom.slice(5, 7), 10);
    const endYear = parseInt(boundTo.slice(0, 4), 10);
    const endMonth = parseInt(boundTo.slice(5, 7), 10);
    const multiYear = startYear !== endYear;
    const buckets = [];

    if (gran === 'month') {
      let y = startYear;
      let m = startMonth;
      let guard = 0;
      while ((y < endYear || (y === endYear && m <= endMonth)) && guard < 48) {
        const mm = m < 10 ? '0' + m : '' + m;
        const mKey = y + '-' + mm;
        const subClasses = scopedClasses.filter(c => getClassPeriodKey(c) === mKey);
        buckets.push({
          periodKey: mKey,
          label: 'Tháng ' + mm + '/' + y,
          shortLabel: multiYear ? ('T' + m + '/' + String(y).slice(2)) : ('T' + m),
          classes: subClasses,
          metrics: aggregatePeriodClassMetrics(subClasses, gvData, useFilteredGvOnly)
        });
        m++;
        if (m > 12) { m = 1; y++; }
        guard++;
      }
    } else if (gran === 'quarter') {
      let y = startYear;
      let q = Math.ceil(startMonth / 3);
      const endQ = Math.ceil(endMonth / 3);
      let guard = 0;
      while ((y < endYear || (y === endYear && q <= endQ)) && guard < 20) {
        const qKey = y + '-Q' + q;
        const roman = q === 1 ? 'I' : (q === 2 ? 'II' : (q === 3 ? 'III' : 'IV'));
        const subClasses = scopedClasses.filter(c => getClassPeriodKey(c) === qKey);
        buckets.push({
          periodKey: qKey,
          label: 'Quý ' + roman + '/' + y,
          shortLabel: multiYear ? ('Q' + q + '/' + String(y).slice(2)) : ('Quý ' + roman),
          classes: subClasses,
          metrics: aggregatePeriodClassMetrics(subClasses, gvData, useFilteredGvOnly)
        });
        q++;
        if (q > 4) { q = 1; y++; }
        guard++;
      }
    } else {
      let y = startYear;
      let guard = 0;
      while (y <= endYear && guard < 15) {
        const yKey = '' + y;
        const subClasses = scopedClasses.filter(c => getClassPeriodKey(c) === yKey);
        buckets.push({
          periodKey: yKey,
          label: 'Năm ' + yKey,
          shortLabel: yKey,
          classes: subClasses,
          metrics: aggregatePeriodClassMetrics(subClasses, gvData, useFilteredGvOnly)
        });
        y++;
        guard++;
      }
    }
    return buckets;
  }

  function getTimeBasedAnalytics(options) {
    const opts = options || {};
    const gran = opts.granularity || reportState.timeGranularity || 'quarter';
    const year = opts.year || reportState.timeYear || '2026';
    const period = opts.period !== undefined ? opts.period : (reportState.timePeriod || 'all');
    const progFilter = (opts.programFilter !== undefined ? opts.programFilter : (reportState.timeProgram || '')).trim();
    const fmtFilter = (opts.formatFilter !== undefined ? opts.formatFilter : (reportState.timeFormat || '')).trim();
    const locFilter = (opts.locationFilter !== undefined ? opts.locationFilter : (reportState.timeLocation || '')).trim();
    const unitFilter = (opts.unitFilter !== undefined ? opts.unitFilter : (reportState.timeUnit || '')).trim();

    let dateFrom = toIsoDateKey(opts.dateFrom !== undefined ? opts.dateFrom : reportState.timeDateFrom);
    let dateTo = toIsoDateKey(opts.dateTo !== undefined ? opts.dateTo : reportState.timeDateTo);
    if (dateFrom && dateTo && dateFrom > dateTo) {
      const tmp = dateFrom;
      dateFrom = dateTo;
      dateTo = tmp;
    }
    const isCustomRange = !!(dateFrom || dateTo);

    const allClasses = typeof getAllReportClassList === 'function' ? getAllReportClassList() : [];
    const allDetailed = allClasses.map(c => typeof getDetailedClassReport === 'function' ? getDetailedClassReport(c.uniqueKey || c.ma_lop) : c).filter(Boolean);

    const rawGvData = typeof allGvItems !== 'undefined' ? allGvItems : [];
    const gvData = unitFilter
      ? rawGvData.filter(g => g && (g.don_vi || g.donVi || '').trim() === unitFilter)
      : rawGvData;
    const unitClassCodesSet = unitFilter
      ? new Set(gvData.map(g => normalizeReportClassKey(g.ma_lop)).filter(Boolean))
      : null;

    const matchesGeneralFilters = (c) => {
      if (progFilter) {
        const normFilter = normalizeReportProgramKey(progFilter);
        const pKey = normalizeReportProgramKey(c.programCode || c.className || '');
        if (pKey !== normFilter && !c.className.toLowerCase().includes(progFilter.toLowerCase())) return false;
      }
      if (fmtFilter) {
        const isHybrid = c.format.includes('kết hợp') || c.format.includes('Trực tuyến') || c.format.includes('Online');
        if (fmtFilter === 'direct' && isHybrid) return false;
        if (fmtFilter === 'hybrid' && !isHybrid) return false;
      }
      if (locFilter) {
        if (!c.location || !c.location.toLowerCase().includes(locFilter.toLowerCase())) return false;
      }
      if (unitFilter) {
        const normCls = normalizeReportClassKey(c.classCode || c.ma_lop || '');
        const hasUnitInGvList = Array.isArray(c.gvList) && c.gvList.some(g => (g.don_vi || g.donVi || '').trim() === unitFilter);
        if ((!unitClassCodesSet || !unitClassCodesSet.has(normCls)) && !hasUnitInGvList) return false;
      }
      return true;
    };

    const getClassDateIso = (c) => resolveItemDateBounds(c).endIso;

    const getClassPeriodKey = (c) => {
      const isoDate = getClassDateIso(c);
      if (!isoDate || isoDate.length < 7) return '';
      const yr = isoDate.slice(0, 4);
      const mo = isoDate.slice(5, 7);
      if (gran === 'month') return yr + '-' + mo;
      if (gran === 'quarter') {
        const qNum = Math.ceil(parseInt(mo, 10) / 3);
        return yr + '-Q' + qNum;
      }
      return yr;
    };

    const useUnitGvScope = Boolean(unitFilter);
    let currentClasses = [];
    let prevPeriodKey = null;
    let prevClasses = [];
    let prevPeriodLabel = '';
    let periodsTrend = [];
    let effectivePeriod = period;
    let periodLabel = '';

    if (isCustomRange) {
      effectivePeriod = 'all';
      periodLabel = formatCustomDateRangeLabel(dateFrom, dateTo);
      currentClasses = allDetailed.filter(c => {
        const isoDate = getClassDateIso(c);
        if (!isoDate) return false;
        if (dateFrom && isoDate < dateFrom) return false;
        if (dateTo && isoDate > dateTo) return false;
        return matchesGeneralFilters(c);
      });

      if (dateFrom && dateTo) {
        const fParts = dateFrom.split('-').map(Number);
        const tParts = dateTo.split('-').map(Number);
        const spanDays = Math.round((Date.UTC(tParts[0], tParts[1] - 1, tParts[2]) - Date.UTC(fParts[0], fParts[1] - 1, fParts[2])) / 86400000);
        const prevTo = shiftIsoDateDays(dateFrom, -1);
        const prevFrom = shiftIsoDateDays(prevTo, -spanDays);
        if (prevFrom && prevTo) {
          prevPeriodLabel = formatVnDate(prevFrom) + ' – ' + formatVnDate(prevTo);
          prevClasses = allDetailed.filter(c => {
            const isoDate = getClassDateIso(c);
            return isoDate && isoDate >= prevFrom && isoDate <= prevTo && matchesGeneralFilters(c);
          });
        }
      }

      const allSortedDates = allDetailed.map(c => getClassDateIso(c)).filter(Boolean).sort();
      const boundFrom = dateFrom || allSortedDates[0] || (year + '-01-01');
      let boundTo = dateTo || allSortedDates[allSortedDates.length - 1] || (year + '-12-31');
      if (boundTo < boundFrom) boundTo = boundFrom;
      periodsTrend = buildCustomRangeTrendBuckets(gran, currentClasses, boundFrom, boundTo, gvData, getClassPeriodKey, useUnitGvScope);
    } else {
      periodLabel = formatPeriodDisplay(gran, period, year);
      const yearClasses = allDetailed.filter(c => {
        const isoDate = getClassDateIso(c);
        if (!isoDate || isoDate.length < 4) return false;
        const yr = isoDate.slice(0, 4);
        if (year && yr !== year) return false;
        return matchesGeneralFilters(c);
      });

      if (period && period !== 'all') {
        currentClasses = yearClasses.filter(c => getClassPeriodKey(c) === period);
      } else {
        currentClasses = yearClasses;
      }

      if (period && period !== 'all') {
        if (gran === 'quarter') {
          const parts = period.split('-Q');
          const qNum = parseInt(parts[1], 10);
          const yr = parseInt(parts[0], 10);
          if (qNum > 1) {
            prevPeriodKey = yr + '-Q' + (qNum - 1);
            prevPeriodLabel = 'Quý ' + (qNum === 2 ? 'I' : (qNum === 3 ? 'II' : 'III')) + '/' + yr;
          } else {
            prevPeriodKey = (yr - 1) + '-Q4';
            prevPeriodLabel = 'Quý IV/' + (yr - 1);
          }
        } else if (gran === 'month') {
          const parts = period.split('-');
          const moNum = parseInt(parts[1], 10);
          const yr = parseInt(parts[0], 10);
          if (moNum > 1) {
            const prevMo = (moNum - 1) < 10 ? '0' + (moNum - 1) : '' + (moNum - 1);
            prevPeriodKey = yr + '-' + prevMo;
            prevPeriodLabel = 'Tháng ' + prevMo + '/' + yr;
          } else {
            prevPeriodKey = (yr - 1) + '-12';
            prevPeriodLabel = 'Tháng 12/' + (yr - 1);
          }
        } else if (gran === 'year') {
          const yr = parseInt(period, 10);
          prevPeriodKey = '' + (yr - 1);
          prevPeriodLabel = 'Năm ' + (yr - 1);
        }
      }

      if (prevPeriodKey) {
        prevClasses = allDetailed.filter(c => {
          const isoDate = getClassDateIso(c);
          if (!isoDate || isoDate.length < 4) return false;
          return getClassPeriodKey(c) === prevPeriodKey && matchesGeneralFilters(c);
        });
      }

      if (gran === 'quarter') {
        for (let q = 1; q <= 4; q++) {
          const qKey = year + '-Q' + q;
          const roman = q === 1 ? 'I' : (q === 2 ? 'II' : (q === 3 ? 'III' : 'IV'));
          const subClasses = yearClasses.filter(c => getClassPeriodKey(c) === qKey);
          const m = aggregatePeriodClassMetrics(subClasses, gvData, useUnitGvScope);
          periodsTrend.push({
            periodKey: qKey,
            label: 'Quý ' + roman + '/' + year,
            shortLabel: 'Quý ' + roman,
            classes: subClasses,
            metrics: m
          });
        }
      } else if (gran === 'month') {
        for (let mo = 1; mo <= 12; mo++) {
          const mm = mo < 10 ? '0' + mo : '' + mo;
          const mKey = year + '-' + mm;
          const subClasses = yearClasses.filter(c => getClassPeriodKey(c) === mKey);
          const m = aggregatePeriodClassMetrics(subClasses, gvData, useUnitGvScope);
          periodsTrend.push({
            periodKey: mKey,
            label: 'Tháng ' + mm + '/' + year,
            shortLabel: 'T' + mo,
            classes: subClasses,
            metrics: m
          });
        }
      } else {
        const yearSet = new Set();
        allDetailed.forEach(c => {
          const isoDate = getClassDateIso(c);
          if (isoDate && isoDate.length >= 4) yearSet.add(isoDate.slice(0, 4));
        });
        const sortedYrs = Array.from(yearSet).sort();
        sortedYrs.forEach(y => {
          const subClasses = allDetailed.filter(c => {
            const isoDate = getClassDateIso(c);
            return isoDate && isoDate.slice(0, 4) === y && matchesGeneralFilters(c);
          });
          const m = aggregatePeriodClassMetrics(subClasses, gvData, useUnitGvScope);
          periodsTrend.push({
            periodKey: y,
            label: 'Năm ' + y,
            shortLabel: '' + y,
            classes: subClasses,
            metrics: m
          });
        });
      }
    }

    const currentMetrics = aggregatePeriodClassMetrics(currentClasses, gvData, useUnitGvScope);
    const prevMetrics = prevClasses.length > 0 ? aggregatePeriodClassMetrics(prevClasses, gvData, useUnitGvScope) : null;

    return {
      granularity: gran,
      year: year,
      period: effectivePeriod,
      periodLabel: periodLabel,
      isCustomRange: isCustomRange,
      dateFrom: dateFrom,
      dateTo: dateTo,
      programFilter: progFilter,
      formatFilter: fmtFilter,
      locationFilter: locFilter,
      unitFilter: unitFilter,
      currentClasses: currentClasses,
      metrics: currentMetrics,
      prevPeriodKey: prevPeriodKey,
      prevPeriodLabel: prevPeriodLabel,
      prevMetrics: prevMetrics,
      periodsTrend: periodsTrend
    };
  }

  function generateTimeInsights(data) {
    const m = data.metrics;
    const bullets = [];

    // Bullet 1: Scale & Attendance
    let scaleText = '<strong>Quy mô đào tạo:</strong> Tổ chức tổng cộng <strong>' + m.classesCount + ' lớp học</strong> với <strong>' + m.hvThucTe.toLocaleString('vi-VN') + ' lượt học viên</strong> tham dự thực tế, đạt tỷ lệ hoàn thành kế hoạch <strong>' + m.completionRate.toFixed(1) + '%</strong>.';
    if (data.prevMetrics && data.prevMetrics.classesCount > 0) {
      const deltaCls = (((m.classesCount - data.prevMetrics.classesCount) / data.prevMetrics.classesCount) * 100).toFixed(1);
      const sign = Number(deltaCls) >= 0 ? '+' : '';
      scaleText += ' (Quy mô lớp ' + sign + deltaCls + '% so với ' + data.prevPeriodLabel + ').';
    }
    bullets.push({ icon: 'fa-graduation-cap', color: 'var(--brand-primary)', text: scaleText });

    // Bullet 2: Survey & Response
    let surveyText = '<strong>Mức độ tham gia đánh giá:</strong> Thu nhận <strong>' + m.votes.toLocaleString('vi-VN') + ' phiếu khảo sát hợp lệ</strong>, đạt tỷ lệ phản hồi trung bình <strong>' + m.responseRate.toFixed(1) + '%</strong> trên tổng số học viên các lớp có phản hồi.';
    bullets.push({ icon: 'fa-clipboard-check', color: '#0284C7', text: surveyText });

    // Bullet 3: Quality Performance
    const scores = [
      { name: 'Giảng viên', score: m.gv.score, scale: 5.0, norm: (m.gv.score / 5.0) * 100 },
      { name: 'Phương pháp & Hình thức', score: m.ppht.score, scale: 4.0, norm: (m.ppht.score / 4.0) * 100 },
      { name: 'Cơ sở vật chất', score: m.csvc.score, scale: 4.0, norm: (m.csvc.score / 4.0) * 100 },
      { name: 'Nội dung đào tạo', score: m.nddt.score, scale: 4.0, norm: (m.nddt.score / 4.0) * 100 },
      { name: 'Đánh giá chung', score: m.dgc.score, scale: 5.0, norm: (m.dgc.score / 5.0) * 100 }
    ].filter(s => s.score > 0).sort((a, b) => b.norm - a.norm);

    if (scores.length > 0) {
      const top = scores[0];
      const lowest = scores[scores.length - 1];
      let qualText = '<strong>Chất lượng đào tạo nổi bật:</strong> Phân hệ đạt đánh giá cao nhất là <strong>' + top.name + ' (' + top.score.toFixed(2) + '/' + top.scale.toFixed(1) + ')</strong>.';
      if (scores.length > 1 && lowest.name !== top.name) {
        qualText += ' Phân hệ cần quan tâm cải thiện là <strong>' + lowest.name + ' (' + lowest.score.toFixed(2) + '/' + lowest.scale.toFixed(1) + ')</strong>.';
      }
      bullets.push({ icon: 'fa-star', color: '#D97706', text: qualText });
    }

    // Bullet 4: Delivery Formats
    const hybCount = m.formatComparison.hybrid.classesCount;
    const totCount = m.classesCount;
    const hybRate = totCount > 0 ? ((hybCount / totCount) * 100).toFixed(1) : 0;
    let fmtText = '<strong>Cơ cấu hình thức đào tạo:</strong> Lớp Trực tiếp kết hợp Trực tuyến chiếm <strong>' + hybRate + '%</strong> (' + hybCount + '/' + totCount + ' lớp).';
    bullets.push({ icon: 'fa-network-wired', color: '#7E22CE', text: fmtText });

    // Bullet 5: Teaching Hours
    if (m.teachingHours > 0) {
      let gvText = '<strong>Đội ngũ Giảng viên:</strong> Toàn hệ thống huy động <strong>' + m.activeLecturersCount + ' giảng viên</strong> tham gia với <strong>' + m.teachingHours.toLocaleString('vi-VN') + ' tiết giảng dạy</strong> (đã loại trùng theo quy tắc nghiệp vụ).';
      bullets.push({ icon: 'fa-person-chalkboard', color: '#059669', text: gvText });
    }

    return bullets;
  }

  function renderTimeExecutiveOverview(data) {
    const targetTitle = document.getElementById('reportTimeTargetTitle');
    const badgeType = document.getElementById('reportTimeTargetTypeBadge');
    const scopeBadge = document.getElementById('reportTimeScopeBadge');

    if (targetTitle) {
      targetTitle.textContent = 'BÁO CÁO PHÂN TÍCH ĐÀO TẠO — ' + data.periodLabel.toUpperCase();
    }
    if (scopeBadge) {
      scopeBadge.textContent = data.periodLabel;
    }
    if (badgeType) {
      badgeType.textContent = 'BÁO CÁO ' + (data.granularity === 'month' ? 'THEO THÁNG' : (data.granularity === 'quarter' ? 'THEO QUÝ' : 'THEO NĂM'));
    }

    // Metadata Grid
    const metaElem = document.getElementById('reportTimeMetadataGrid');
    if (metaElem) {
      let filterDesc = 'Tất cả chương trình';
      if (data.programFilter) filterDesc = 'Chương trình: ' + data.programFilter;
      let fmtDesc = 'Tất cả hình thức';
      if (data.formatFilter === 'direct') fmtDesc = 'Trực tiếp';
      if (data.formatFilter === 'hybrid') fmtDesc = 'Trực tiếp kết hợp Trực tuyến';

      metaElem.innerHTML =
        '<div class="meta-item">' +
        '<span class="meta-label">Kỳ báo cáo: </span>' +
        '<span class="meta-val" style="font-weight: 800; color: var(--brand-primary);">' + data.periodLabel + '</span>' +
        '</div>' +
        '<div class="meta-item">' +
        '<span class="meta-label">Cấp độ phân tích: </span>' +
        '<span class="meta-val" style="font-weight: 700;">' +
        (data.granularity === 'month' ? 'Theo Tháng' : (data.granularity === 'quarter' ? 'Theo Quý' : 'Theo Năm')) +
        (data.isCustomRange ? ' • Khoảng tùy chỉnh' : '') +
        '</span>' +
        '</div>' +
        '<div class="meta-item">' +
        '<span class="meta-label">Phạm vi hình thức: </span>' +
        '<span class="meta-val">' + fmtDesc + '</span>' +
        '</div>' +
        '<div class="meta-item">' +
        '<span class="meta-label">Phạm vi chương trình: </span>' +
        '<span class="meta-val">' + filterDesc + '</span>' +
        '</div>' +
        '<div class="meta-item">' +
        '<span class="meta-label">Quy mô thời kỳ: </span>' +
        '<span class="meta-val" style="font-weight: 700;">' + data.metrics.classesCount + ' lớp học (' + data.metrics.surveyedClassesCount + ' lớp có khảo sát)</span>' +
        '</div>' +
        '<div class="meta-item">' +
        '<span class="meta-label">Địa điểm tổ chức: </span>' +
        '<span class="meta-val">' + (data.locationFilter || 'Toàn hệ thống Agribank') + '</span>' +
        '</div>' +
        '<div class="meta-item">' +
        '<span class="meta-label">Đơn vị / Đối tác GV: </span>' +
        '<span class="meta-val" style="font-weight: 700; color: ' + (data.unitFilter ? 'var(--brand-primary)' : 'inherit') + ';">' + (data.unitFilter || 'Tất cả đơn vị / đối tác') + '</span>' +
        '</div>';
    }

    // Storytelling Insights Card
    const insightsCard = document.getElementById('reportTimeInsightsCard');
    if (insightsCard) {
      const bullets = generateTimeInsights(data);
      let insHtml =
        '<div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.65rem; border-bottom: 1px dashed #FECDD3; padding-bottom: 0.4rem;">' +
        '<div style="font-size: 0.95rem; font-weight: 800; color: var(--brand-primary); display: flex; align-items: center; gap: 0.5rem;">' +
        '<i class="fa-solid fa-wand-magic-sparkles"></i> ĐIỂM NHẤN HOẠT ĐỘNG & CHẤT LƯỢNG ĐÀO TẠO TRONG KỲ' +
        '</div>' +
        '<span style="font-size: 0.72rem; color: #64748B; font-weight: 600;">Executive Insights</span>' +
        '</div>' +
        '<div style="display: flex; flex-direction: column; gap: 0.55rem;">';

      bullets.forEach(b => {
        insHtml +=
          '<div style="display: flex; align-items: flex-start; gap: 0.65rem; font-size: 0.84rem; line-height: 1.5; color: #1E293B;">' +
          '<div style="min-width: 20px; height: 20px; border-radius: 50%; background: #FFFFFF; display: flex; align-items: center; justify-content: center; color: ' + b.color + '; box-shadow: 0 1px 2px rgba(0,0,0,0.06); margin-top: 1px;"><i class="fa-solid ' + b.icon + '" style="font-size: 0.65rem;"></i></div>' +
          '<div>' + b.text + '</div>' +
          '</div>';
      });
      insHtml += '</div>';
      insightsCard.innerHTML = insHtml;
    }

    renderTimeKpis(data);
  }

  function renderTimeKpis(data) {
    const kpiElem = document.getElementById('reportTimeKpiGrid');
    if (!kpiElem) return;

    const m = data.metrics;
    const prev = data.prevMetrics;
    const trend = Array.isArray(data.periodsTrend) ? data.periodsTrend : [];
    const escapeHtml = (s) => String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

    // Zigzag lightning-bolt trend arrow icon (Up when positive, Down when negative)
    const getTrendBoltIcon = (direction) => {
      if (direction === 'up') {
        return '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;">' +
          '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>' +
          '<polyline points="16 7 22 7 22 13"></polyline>' +
          '</svg>';
      }
      if (direction === 'down') {
        return '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;">' +
          '<polyline points="22 17 13.5 8.5 8.5 13.5 2 7"></polyline>' +
          '<polyline points="16 17 22 17 22 11"></polyline>' +
          '</svg>';
      }
      return '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;">' +
        '<line x1="5" y1="12" x2="19" y2="12"></line>' +
        '</svg>';
    };

    const renderComparisonBadge = (currentVal, prevVal, isPercent, compact) => {
      if (!prev || prevVal === undefined || prevVal === null || prevVal === 0) return '';
      const diff = currentVal - prevVal;
      const pctChange = isPercent ? diff : (diff / prevVal) * 100;
      const rounded = Number(pctChange.toFixed(1));
      const direction = rounded > 0 ? 'up' : (rounded < 0 ? 'down' : 'flat');
      const color = direction === 'up' ? '#059669' : (direction === 'down' ? '#DC2626' : '#475569');
      const bgColor = direction === 'up' ? '#ECFDF5' : (direction === 'down' ? '#FEF2F2' : '#F1F5F9');
      const signStr = rounded > 0 ? '+' : (rounded < 0 ? '-' : '');
      const suffix = isPercent ? '% pt' : '%';
      const fontSize = compact ? '0.67rem' : '0.7rem';
      const pad = compact ? '1px 5px' : '2px 7px';
      return '<span style="font-size: ' + fontSize + '; font-weight: 700; color: ' + color + '; background: ' + bgColor + '; padding: ' + pad + '; border-radius: 999px; display: inline-flex; align-items: center; gap: 0.2rem; line-height: 1.25; white-space: nowrap;" title="So với ' + escapeHtml(data.prevPeriodLabel || 'kỳ trước') + '">' +
        getTrendBoltIcon(direction) + signStr + Math.abs(rounded).toFixed(1) + suffix + '</span>';
    };

    // Real-data Mini SVG Bar Sparkline from periodsTrend
    const renderMiniBarSparkline = (extractor, accentColor, tintColors, width, height) => {
      const w = width || 62;
      const h = height || 28;
      if (!trend.length) return '';
      const series = trend.map(p => ({
        label: p.shortLabel || p.label || '',
        val: Number(extractor(p)) || 0
      }));
      const maxVal = Math.max(...series.map(s => s.val), 0);
      const count = series.length;
      const gap = count > 8 ? 2 : (count > 5 ? 2.5 : 4);
      const barW = Math.max(3, Math.min(12, (w - gap * Math.max(0, count - 1)) / count));
      const totalUsedW = count * barW + Math.max(0, count - 1) * gap;
      const startX = Math.max(0, w - totalUsedW);
      let rects = '';
      series.forEach((pt, idx) => {
        const x = (startX + idx * (barW + gap)).toFixed(1);
        let barH = 2.5;
        let fill = '#E2E8F0';
        if (maxVal > 0 && pt.val > 0) {
          barH = Math.max(4, Math.round((pt.val / maxVal) * (h - 3)));
          const shadeIdx = Math.min(tintColors.length - 1, Math.floor((idx / Math.max(1, count - 1)) * (tintColors.length - 1)));
          fill = (idx === count - 1) ? accentColor : tintColors[shadeIdx];
        }
        const y = (h - barH).toFixed(1);
        const rx = barW >= 6 ? 2 : 1;
        rects += '<rect x="' + x + '" y="' + y + '" width="' + barW.toFixed(1) + '" height="' + barH + '" rx="' + rx + '" fill="' + fill + '"><title>' + escapeHtml(pt.label) + ': ' + pt.val.toLocaleString('vi-VN') + '</title></rect>';
      });
      return '<svg class="time-kpi-sparkline" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true">' + rects + '</svg>';
    };

    // Real-data Mini SVG Area Sparkline from periodsTrend
    const renderMiniAreaSparkline = (extractor, strokeColor, gradId, width, height) => {
      const w = width || 68;
      const h = height || 28;
      if (!trend.length) return '';
      const series = trend.map(p => ({
        label: p.shortLabel || p.label || '',
        val: Number(extractor(p)) || 0
      }));
      const maxVal = Math.max(...series.map(s => s.val), 0);
      if (maxVal <= 0) {
        return '<svg class="time-kpi-sparkline" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true">' +
          '<line x1="2" y1="' + (h - 3) + '" x2="' + (w - 2) + '" y2="' + (h - 3) + '" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="3 3" />' +
          '</svg>';
      }
      const padX = 3;
      const padTop = 4;
      const padBot = 3;
      const usableW = Math.max(1, w - padX * 2);
      const usableH = Math.max(1, h - padTop - padBot);
      const coords = series.map((pt, idx) => {
        const x = series.length === 1 ? (w / 2) : (padX + (idx / (series.length - 1)) * usableW);
        const y = (h - padBot) - ((pt.val / maxVal) * usableH);
        return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)), pt };
      });
      if (coords.length === 1) {
        const c = coords[0];
        return '<svg class="time-kpi-sparkline" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true">' +
          '<line x1="4" y1="' + c.y + '" x2="' + (w - 4) + '" y2="' + c.y + '" stroke="' + strokeColor + '" stroke-width="2" stroke-linecap="round" />' +
          '<circle cx="' + c.x + '" cy="' + c.y + '" r="3.2" fill="' + strokeColor + '"><title>' + escapeHtml(c.pt.label) + ': ' + c.pt.val.toLocaleString('vi-VN') + '</title></circle>' +
          '</svg>';
      }
      const linePath = coords.map((c, i) => (i === 0 ? 'M ' : 'L ') + c.x + ' ' + c.y).join(' ');
      const areaPath = linePath + ' L ' + coords[coords.length - 1].x + ' ' + h + ' L ' + coords[0].x + ' ' + h + ' Z';
      const last = coords[coords.length - 1];
      const dots = coords.map(c => '<circle cx="' + c.x + '" cy="' + c.y + '" r="2.2" fill="' + strokeColor + '" fill-opacity="0"><title>' + escapeHtml(c.pt.label) + ': ' + c.pt.val.toLocaleString('vi-VN') + '</title></circle>').join('');
      return '<svg class="time-kpi-sparkline" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true">' +
        '<defs><linearGradient id="' + gradId + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + strokeColor + '" stop-opacity="0.28"/><stop offset="100%" stop-color="' + strokeColor + '" stop-opacity="0.02"/></linearGradient></defs>' +
        '<path d="' + areaPath + '" fill="url(#' + gradId + ')"/>' +
        '<path d="' + linePath + '" fill="none" stroke="' + strokeColor + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="' + last.x + '" cy="' + last.y + '" r="3.2" fill="' + strokeColor + '"/>' +
        dots +
        '</svg>';
    };

    // Semi-circular Gauge SVG for Attendance Rate
    const renderTimeGaugeHtml = (percentVal, displayStr, theme) => {
      const pNum = typeof percentVal === 'number' ? percentVal : parseFloat(percentVal) || 0;
      const clamped = Math.min(100, Math.max(0, pNum));
      const arcLen = 144.51; // PI * 46
      const dashOffset = (arcLen * (1 - clamped / 100)).toFixed(1);
      let strokeColor = '#059669';
      if (theme === 'purple') {
        strokeColor = clamped >= 80 ? '#7E22CE' : (clamped >= 50 ? '#A855F7' : '#EF4444');
      } else if (theme === 'emerald') {
        strokeColor = clamped >= 95 ? '#059669' : (clamped >= 70 ? '#10B981' : '#EF4444');
      } else {
        strokeColor = pNum >= 100 ? '#059669' : (pNum >= 80 ? '#059669' : (pNum >= 50 ? '#F59E0B' : '#EF4444'));
      }

      return '<div style="display: flex; justify-content: center; margin: 0.15rem 0;">' +
        '<svg width="116" height="62" viewBox="0 0 116 62">' +
        '<path d="M 12 54 A 46 46 0 0 1 104 54" fill="none" stroke="#E2E8F0" stroke-width="9.5" stroke-linecap="round"/>' +
        '<path d="M 12 54 A 46 46 0 0 1 104 54" fill="none" stroke="' + strokeColor + '" stroke-width="9.5" stroke-linecap="round" stroke-dasharray="' + arcLen + '" stroke-dashoffset="' + dashOffset + '"/>' +
        '<text x="58" y="49" text-anchor="middle" font-family="\'Plus Jakarta Sans\', sans-serif" font-size="16" font-weight="800" fill="#0F172A">' + displayStr + '</text>' +
        '</svg>' +
        '</div>';
    };

    // Circular Donut Ring SVG for Domain 2 percentages
    const renderMiniDonutRing = (percentVal, strokeColor, trackColor, innerHtml) => {
      const pNum = Math.min(100, Math.max(0, Number(percentVal) || 0));
      const circ = 131.95; // 2 * PI * 21
      const offset = (circ * (1 - pNum / 100)).toFixed(1);
      return '<div class="time-kpi-ring-wrap">' +
        '<svg width="54" height="54" viewBox="0 0 54 54" aria-hidden="true">' +
        '<circle cx="27" cy="27" r="21" fill="none" stroke="' + trackColor + '" stroke-width="6"/>' +
        '<circle cx="27" cy="27" r="21" fill="none" stroke="' + strokeColor + '" stroke-width="6" stroke-linecap="round" stroke-dasharray="' + circ + '" stroke-dashoffset="' + offset + '" transform="rotate(-90 27 27)"/>' +
        '</svg>' +
        '<span class="time-kpi-ring-text" style="color: ' + strokeColor + ';">' + innerHtml + '</span>' +
        '</div>';
    };

    const granUnitWord = data.granularity === 'month' ? 'tháng' : (data.granularity === 'quarter' ? 'quý' : 'năm');
    const activeProgPeriods = trend.filter(p => p.metrics && p.metrics.programsCount > 0).length;

    // ================= DOMAIN 1: QUY MÔ ĐÀO TẠO & HOÀN THÀNH KẾ HOẠCH (6 CARDS) =================
    const cardProgramsComp = (prev && prev.programsCount > 0) ? renderComparisonBadge(m.programsCount, prev.programsCount, false, true) : '';
    const cardProgramsRight = cardProgramsComp || (trend.length > 0
      ? '<span class="time-kpi-bento-pill" style="background:#F3E8FF;color:#7E22CE;">' + activeProgPeriods + '/' + trend.length + ' ' + granUnitWord + '</span>'
      : '');
    const cardProgramsHtml = '<div class="time-kpi-bento-card" style="--kpi-accent:#7E22CE; --kpi-icon-bg:#F3E8FF;">' +
      '<div class="time-kpi-bento-top">' +
      '<span class="time-kpi-bento-label">Tổng số chương trình</span>' +
      '<div class="time-kpi-bento-icon"><i class="fa-solid fa-graduation-cap"></i></div>' +
      '</div>' +
      '<div class="time-kpi-bento-mid">' +
      '<div class="time-kpi-bento-val" style="color:#7E22CE;">' + (m.programsCount || 0).toLocaleString('vi-VN') + '</div>' +
      renderMiniBarSparkline(p => p.metrics ? p.metrics.programsCount : 0, '#7E22CE', ['#E9D5FF', '#C084FC', '#A855F7'], 64, 28) +
      '</div>' +
      '<div class="time-kpi-bento-sub"><span>Chương trình đào tạo</span>' + cardProgramsRight + '</div>' +
      '</div>';

    const cardClassesComp = prev ? renderComparisonBadge(m.classesCount, prev.classesCount, false, true) : '';
    const allSurveyed = m.classesCount > 0 && m.surveyedClassesCount >= m.classesCount;
    const ksPillBg = allSurveyed ? '#ECFDF5' : (m.surveyedClassesCount > 0 ? '#FEF3C7' : '#F1F5F9');
    const ksPillClr = allSurveyed ? '#0F5132' : (m.surveyedClassesCount > 0 ? '#B45309' : '#64748B');
    const cardClassesRight = cardClassesComp || ('<span class="time-kpi-bento-pill" style="background:' + ksPillBg + ';color:' + ksPillClr + ';"><i class="fa-solid fa-check"></i> ' + m.surveyedClassesCount + ' KS</span>');
    const cardClassesHtml = '<div class="time-kpi-bento-card" style="--kpi-accent:#AE1C3F; --kpi-icon-bg:#FFF1F2;">' +
      '<div class="time-kpi-bento-top">' +
      '<span class="time-kpi-bento-label">Tổng số lớp học</span>' +
      '<div class="time-kpi-bento-icon"><i class="fa-solid fa-chalkboard-user"></i></div>' +
      '</div>' +
      '<div class="time-kpi-bento-mid">' +
      '<div class="time-kpi-bento-val">' + m.classesCount.toLocaleString('vi-VN') + '</div>' +
      renderMiniAreaSparkline(p => p.metrics ? p.metrics.classesCount : 0, '#AE1C3F', 'timeKpiGradClasses', 68, 28) +
      '</div>' +
      '<div class="time-kpi-bento-sub"><span>Lớp độc bản tổ chức</span>' + cardClassesRight + '</div>' +
      '</div>';

    const cardHvKhComp = prev ? renderComparisonBadge(m.hvKh, prev.hvKh, false, true) : '';
    const cardHvKhRight = cardHvKhComp || ('<strong>' + (m.hvKh > 0 ? '100% mục tiêu' : '0 chỉ tiêu') + '</strong>');
    const cardHvKhHtml = '<div class="time-kpi-bento-card" style="--kpi-accent:#8C1D40; --kpi-icon-bg:#FFF1F2;">' +
      '<div class="time-kpi-bento-top">' +
      '<span class="time-kpi-bento-label">Học viên kế hoạch</span>' +
      '<div class="time-kpi-bento-icon"><i class="fa-solid fa-user-group"></i></div>' +
      '</div>' +
      '<div class="time-kpi-bento-mid">' +
      '<div class="time-kpi-bento-val" style="color:#8C1D40;">' + m.hvKh.toLocaleString('vi-VN') + '</div>' +
      renderMiniBarSparkline(p => p.metrics ? p.metrics.hvKh : 0, '#8C1D40', ['#FECDD3', '#FDA4AF', '#FB7185'], 58, 26) +
      '</div>' +
      '<div>' +
      '<div class="time-kpi-bento-sub"><span>Chỉ tiêu kế hoạch</span>' + cardHvKhRight + '</div>' +
      '<div class="time-kpi-bento-bar-track"><div class="time-kpi-bento-bar-fill" style="width:' + (m.hvKh > 0 ? '100' : '0') + '%; background:#8C1D40;"></div></div>' +
      '</div>' +
      '</div>';

    const cardHvTtComp = prev ? renderComparisonBadge(m.hvThucTe, prev.hvThucTe, false, true) : '';
    const hvTtBarPct = Math.min(100, Math.max(0, m.completionRate || 0)).toFixed(1);
    const cardHvTtRight = cardHvTtComp || ('<strong>' + m.hvThucTe.toLocaleString('vi-VN') + ' HV</strong>');
    const cardHvTtHtml = '<div class="time-kpi-bento-card" style="--kpi-accent:#0284C7; --kpi-icon-bg:#E0F2FE;">' +
      '<div class="time-kpi-bento-top">' +
      '<span class="time-kpi-bento-label">Lượt học viên thực tế</span>' +
      '<div class="time-kpi-bento-icon"><i class="fa-solid fa-users"></i></div>' +
      '</div>' +
      '<div class="time-kpi-bento-mid">' +
      '<div class="time-kpi-bento-val">' + m.hvThucTe.toLocaleString('vi-VN') + '</div>' +
      '<span class="time-kpi-bento-pill" style="background:#E0F2FE;color:#0284C7;">' + m.completionRate.toFixed(1) + '% KH</span>' +
      '</div>' +
      '<div>' +
      '<div class="time-kpi-bento-sub"><span>Tham dự / ' + m.hvKh.toLocaleString('vi-VN') + ' KH</span>' + cardHvTtRight + '</div>' +
      '<div class="time-kpi-bento-bar-track"><div class="time-kpi-bento-bar-fill" style="width:' + hvTtBarPct + '%; background:linear-gradient(90deg,#0284C7,#38BDF8);"></div></div>' +
      '</div>' +
      '</div>';

    const cardRateComp = prev ? renderComparisonBadge(m.completionRate, prev.completionRate, true, true) : '';
    const cardRateHtml = '<div class="time-kpi-bento-card" style="--kpi-accent:#059669; --kpi-icon-bg:#ECFDF5;">' +
      '<div class="time-kpi-bento-top">' +
      '<span class="time-kpi-bento-label">Tỷ lệ học viên tham dự</span>' +
      '<div class="time-kpi-bento-icon"><i class="fa-solid fa-gauge-high"></i></div>' +
      '</div>' +
      renderTimeGaugeHtml(m.completionRate, m.completionRate.toFixed(1) + '%', 'green') +
      '<div class="time-kpi-bento-sub" style="justify-content:center;"><span>Thực tế / Kế hoạch</span>' + cardRateComp + '</div>' +
      '</div>';

    // Card 6: Split Top (Giảng viên) & Bottom (Tổng số tiết)
    const renderLecturerSplitCard = () => {
      const gvCountBadge = (prev && prev.activeLecturersCount > 0) ? renderComparisonBadge(m.activeLecturersCount, prev.activeLecturersCount, false, true) : '';
      const hoursBadge = (prev && prev.teachingHours > 0) ? renderComparisonBadge(m.teachingHours, prev.teachingHours, false, true) : '';
      const avgHoursPerGv = m.activeLecturersCount > 0 ? (m.teachingHours / m.activeLecturersCount).toFixed(1) : '0.0';
      const gvRightBadge = gvCountBadge || ('<span class="time-kpi-bento-pill" style="background:#FDF2F8;color:#BE185D;">' + avgHoursPerGv + ' tiết/GV</span>');

      return '<div class="time-kpi-bento-card" style="--kpi-accent:#BE185D; --kpi-icon-bg:#FDF2F8;">' +
        '<div class="time-kpi-split-top">' +
        '<div style="display:flex; justify-content:space-between; align-items:center; gap:0.25rem;">' +
        '<span class="time-kpi-bento-label">Giảng viên</span>' +
        '<div class="time-kpi-bento-icon is-sm"><i class="fa-solid fa-person-chalkboard"></i></div>' +
        '</div>' +
        '<div style="display:flex; align-items:center; justify-content:space-between; gap:0.3rem; margin-top:0.15rem;">' +
        '<span style="font-size:1.3rem; font-weight:800; color:#0F172A; line-height:1.1; font-variant-numeric:tabular-nums;">' + m.activeLecturersCount.toLocaleString('vi-VN') + '</span>' +
        gvRightBadge +
        '</div>' +
        '</div>' +
        '<div class="time-kpi-split-bottom">' +
        '<div style="display:flex; justify-content:space-between; align-items:center; gap:0.25rem;">' +
        '<span class="time-kpi-bento-label">Tổng số tiết</span>' +
        (hoursBadge || '<span style="font-size:0.68rem; color:#64748B; font-weight:600;"><i class="fa-solid fa-clock" style="color:#BE185D;"></i> Chuẩn hóa</span>') +
        '</div>' +
        '<div style="display:flex; align-items:center; justify-content:space-between; gap:0.3rem; margin-top:0.2rem;">' +
        '<span style="font-size:1.3rem; font-weight:800; color:#BE185D; line-height:1.1; font-variant-numeric:tabular-nums;">' + m.teachingHours.toLocaleString('vi-VN') + '</span>' +
        renderMiniBarSparkline(p => p.metrics ? p.metrics.teachingHours : 0, '#BE185D', ['#FBCFE8', '#F472B6', '#EC4899'], 56, 16) +
        '</div>' +
        '</div>' +
        '</div>';
    };

    // ================= DOMAIN 2: MỨC ĐỘ THAM GIA ĐÁNH GIÁ & KHẢO SÁT (3 CARDS) =================
    const votesComp = prev ? renderComparisonBadge(m.votes, prev.votes, false, true) : '';
    const respComp = prev ? renderComparisonBadge(m.responseRate, prev.responseRate, true, true) : '';
    const survComp = prev ? renderComparisonBadge(m.surveyedClassesRate, prev.surveyedClassesRate, true, true) : '';
    const respRingColor = m.responseRate >= 80 ? '#7E22CE' : (m.responseRate >= 50 ? '#A855F7' : '#EF4444');
    const survRingColor = m.surveyedClassesRate >= 95 ? '#10B981' : (m.surveyedClassesRate >= 70 ? '#F59E0B' : '#EF4444');
    const survInner = m.surveyedClassesRate >= 100
      ? '<i class="fa-solid fa-check"></i>'
      : (Math.round(m.surveyedClassesRate) + '%');

    const domain2Html = [
      '<div class="time-kpi-bento-card is-domain2" style="--kpi-accent:#0284C7; --kpi-icon-bg:#E0F2FE;">' +
      '<div class="time-kpi-bento-top">' +
      '<span class="time-kpi-bento-label">Lượt đánh giá hợp lệ</span>' +
      '<div class="time-kpi-bento-icon"><i class="fa-solid fa-file-lines"></i></div>' +
      '</div>' +
      '<div class="time-kpi-bento-mid" style="align-items:center; margin-bottom:0;">' +
      '<div>' +
      '<div class="time-kpi-bento-val">' + m.votes.toLocaleString('vi-VN') + '</div>' +
      '<div class="time-kpi-bento-sub" style="margin-top:0.25rem; justify-content:flex-start;"><span>Phiếu khảo sát kiểm định</span>' + votesComp + '</div>' +
      '</div>' +
      renderMiniAreaSparkline(p => p.metrics ? p.metrics.votes : 0, '#0284C7', 'timeKpiGradVotes', 108, 42) +
      '</div>' +
      '</div>',

      '<div class="time-kpi-bento-card is-domain2" style="--kpi-accent:#7E22CE; --kpi-icon-bg:#F3E8FF;">' +
      '<div class="time-kpi-bento-top">' +
      '<span class="time-kpi-bento-label">Tỷ lệ phản hồi trung bình</span>' +
      '<div class="time-kpi-bento-icon"><i class="fa-solid fa-chart-pie"></i></div>' +
      '</div>' +
      '<div class="time-kpi-bento-mid" style="align-items:center; margin-bottom:0;">' +
      '<div>' +
      '<div class="time-kpi-bento-val" style="color:#7E22CE;">' + m.responseRate.toFixed(1) + '<span style="font-size:0.95rem;">%</span></div>' +
      '<div class="time-kpi-bento-sub" style="margin-top:0.25rem; justify-content:flex-start;"><span>' + m.votes.toLocaleString('vi-VN') + ' phiếu / ' + (m.surveyedHvThucTe || 0).toLocaleString('vi-VN') + ' HV</span>' + respComp + '</div>' +
      '</div>' +
      renderMiniDonutRing(m.responseRate, respRingColor, '#EDE9FE', Math.round(m.responseRate) + '%') +
      '</div>' +
      '</div>',

      '<div class="time-kpi-bento-card is-domain2" style="--kpi-accent:#10B981; --kpi-icon-bg:#D1FAE5;">' +
      '<div class="time-kpi-bento-top">' +
      '<span class="time-kpi-bento-label">Tỷ lệ lớp có khảo sát</span>' +
      '<div class="time-kpi-bento-icon"><i class="fa-solid fa-circle-check"></i></div>' +
      '</div>' +
      '<div class="time-kpi-bento-mid" style="align-items:center; margin-bottom:0;">' +
      '<div>' +
      '<div class="time-kpi-bento-val" style="color:#0F5132;">' + m.surveyedClassesRate.toFixed(1) + '<span style="font-size:0.95rem;">%</span></div>' +
      '<div class="time-kpi-bento-sub" style="margin-top:0.25rem; justify-content:flex-start;"><span><strong>' + m.surveyedClassesCount + ' / ' + m.classesCount + '</strong> lớp có dữ liệu khảo sát</span>' + survComp + '</div>' +
      '</div>' +
      renderMiniDonutRing(m.surveyedClassesRate, survRingColor, '#D1FAE5', survInner) +
      '</div>' +
      '</div>'
    ].join('');

    // ================= DOMAIN 3: CHẤT LƯỢNG ĐÀO TẠO 5 PHÂN HỆ (5 CARDS RIÊNG BIỆT) =================
    const domain3Configs = [
      {
        title: 'NỘI DUNG ĐÀO TẠO',
        scale: '4.0',
        color: '#0284C7',
        badgeColor: '#0284C7',
        bg: '#E0F2FE',
        barGrad: 'linear-gradient(90deg, #0284C7, #38BDF8)',
        icon: 'fa-book-open',
        metric: m.nddt,
        prevMetric: prev ? prev.nddt : null,
        posBadgeSuffix: 'tích cực',
        posLabelText: 'Tốt + Khá'
      },
      {
        title: 'PHƯƠNG PHÁP & HT',
        scale: '4.0',
        color: '#D97706',
        badgeColor: '#B45309',
        bg: '#FEF3C7',
        barGrad: 'linear-gradient(90deg, #D97706, #FBBF24)',
        icon: 'fa-chalkboard-user',
        metric: m.ppht,
        prevMetric: prev ? prev.ppht : null,
        posBadgeSuffix: 'tích cực',
        posLabelText: 'Tốt + Khá'
      },
      {
        title: 'TỔ CHỨC & CSVC',
        scale: '4.0',
        color: '#059669',
        badgeColor: '#059669',
        bg: '#ECFDF5',
        barGrad: 'linear-gradient(90deg, #059669, #34D399)',
        icon: 'fa-building-circle-check',
        metric: m.csvc,
        prevMetric: prev ? prev.csvc : null,
        posBadgeSuffix: 'tích cực',
        posLabelText: 'Tốt + Khá'
      },
      {
        title: 'ĐÁNH GIÁ GIẢNG VIÊN',
        scale: '5.0',
        color: '#AE1C3F',
        badgeColor: '#AE1C3F',
        bg: '#FFF1F2',
        barGrad: 'linear-gradient(90deg, #AE1C3F, #FB7185)',
        icon: 'fa-user-tie',
        metric: m.gv,
        prevMetric: prev ? prev.gv : null,
        posBadgeSuffix: 'mức 4-5',
        posLabelText: 'Xuất sắc & Tốt'
      },
      {
        title: 'ĐÁNH GIÁ CHUNG',
        scale: '5.0',
        color: '#6366F1',
        badgeColor: '#4F46E5',
        bg: '#EEF2FF',
        barGrad: 'linear-gradient(90deg, #6366F1, #A5B4FC)',
        icon: 'fa-clipboard-check',
        metric: m.dgc,
        prevMetric: prev ? prev.dgc : null,
        posBadgeSuffix: 'mức 4-5',
        posLabelText: 'Rất rõ rệt & Rõ rệt'
      }
    ];

    const domain3Html = domain3Configs.map(cfg => {
      const hasScore = cfg.metric && cfg.metric.score > 0;
      const scaleNum = parseFloat(cfg.scale) || 4.0;
      const scorePct = hasScore ? Math.min(100, Math.max(0, (cfg.metric.score / scaleNum) * 100)).toFixed(1) : '0';
      const posRateStr = (cfg.metric && cfg.metric.posRate ? cfg.metric.posRate : 0).toFixed(1);
      const compHtml = (hasScore && cfg.prevMetric && cfg.prevMetric.score > 0)
        ? renderComparisonBadge(cfg.metric.score, cfg.prevMetric.score, false, true)
        : '';

      const valHtml = hasScore
        ? '<div class="time-kpi-bento-val" style="color:' + cfg.color + ';">' + cfg.metric.score.toFixed(2) + '<span style="font-size:0.85rem;color:#64748B;font-weight:600;">/' + cfg.scale + '</span></div>'
        : '<div class="time-kpi-bento-val" style="font-size:1.35rem;color:#94A3B8;">—</div>';

      const midPillHtml = hasScore
        ? '<span class="time-kpi-bento-pill" style="background:#ECFDF5;color:#0F5132;">' + posRateStr + '% ' + cfg.posBadgeSuffix + '</span>'
        : '';

      const bottomHtml = hasScore
        ? ('<div class="time-kpi-bento-bar-track"><div class="time-kpi-bento-bar-fill" style="width:' + scorePct + '%; background:' + cfg.barGrad + ';"></div></div>' +
          '<div class="time-kpi-bento-sub" style="margin-top:0.28rem;"><span>' + cfg.posLabelText + '</span>' + (compHtml || ('<strong>' + posRateStr + '%</strong>')) + '</div>')
        : ('<div class="time-kpi-bento-bar-track"><div class="time-kpi-bento-bar-fill" style="width:0%;"></div></div>' +
          '<div class="time-kpi-bento-sub" style="margin-top:0.28rem;"><span>Chưa có dữ liệu kỳ này</span></div>');

      return '<div class="time-kpi-bento-card is-domain3" style="--kpi-accent:' + cfg.color + '; --kpi-icon-bg:' + cfg.bg + ';">' +
        '<div class="time-kpi-bento-top">' +
        '<div>' +
        '<div class="time-kpi-bento-label">' + cfg.title + '</div>' +
        '<div style="margin-top:0.2rem;"><span class="time-kpi-bento-pill" style="background:' + cfg.bg + ';color:' + cfg.badgeColor + ';">Thang ' + cfg.scale + '</span></div>' +
        '</div>' +
        '<div class="time-kpi-bento-icon"><i class="fa-solid ' + cfg.icon + '"></i></div>' +
        '</div>' +
        '<div class="time-kpi-bento-mid" style="align-items:center;">' +
        valHtml +
        midPillHtml +
        '</div>' +
        '<div>' + bottomHtml + '</div>' +
        '</div>';
    }).join('');

    let html = '';

    html += '<div class="report-print-visual" style="margin-bottom: 1.05rem;">' +
      '<div style="font-size: 0.82rem; font-weight: 800; color: var(--brand-primary); margin-bottom: 0.6rem; text-transform: uppercase; letter-spacing: 0.02em; display: flex; align-items: center; gap: 0.4rem;">' +
      '<i class="fa-solid fa-shapes"></i> I. QUY MÔ ĐÀO TẠO & HOÀN THÀNH KẾ HOẠCH' +
      '</div>' +
      '<div class="report-kpi-grid-6">' +
      cardProgramsHtml +
      cardClassesHtml +
      cardHvKhHtml +
      cardHvTtHtml +
      cardRateHtml +
      renderLecturerSplitCard() +
      '</div></div>';

    html += '<div class="report-print-visual" style="margin-bottom: 1.05rem;">' +
      '<div style="font-size: 0.82rem; font-weight: 800; color: #0284C7; margin-bottom: 0.6rem; text-transform: uppercase; letter-spacing: 0.02em; display: flex; align-items: center; gap: 0.4rem;">' +
      '<i class="fa-solid fa-comments"></i> II. MỨC ĐỘ THAM GIA ĐÁNH GIÁ & KHẢO SÁT' +
      '</div>' +
      '<div class="report-kpi-grid-3">' +
      domain2Html +
      '</div></div>';

    html += '<div class="report-print-visual">' +
      '<div style="font-size: 0.82rem; font-weight: 800; color: #059669; margin-bottom: 0.6rem; text-transform: uppercase; letter-spacing: 0.02em; display: flex; align-items: center; gap: 0.4rem;">' +
      '<i class="fa-solid fa-award"></i> III. CHẤT LƯỢNG ĐÀO TẠO 5 PHÂN HỆ' +
      '</div>' +
      '<div class="report-kpi-grid">' +
      domain3Html +
      '</div></div>';

    kpiElem.innerHTML = html;
  }

  function renderTimeReportCharts(data) {
    if (typeof Chart === 'undefined') return;

    // Visual 1: Training Volume & Attendance Trend (Combo Bar + Line)
    if (reportCharts.timeVolumeTrend) {
      reportCharts.timeVolumeTrend.destroy();
      reportCharts.timeVolumeTrend = null;
    }
    const ctx1 = document.getElementById('timeVolumeTrendChart');
    if (ctx1) {
      reportCharts.timeVolumeTrend = new Chart(ctx1, {
        data: {
          labels: data.periodsTrend.map(p => p.shortLabel || p.label),
          datasets: [
            {
              type: 'line',
              label: 'Lượt học viên thực tế (Người)',
              data: data.periodsTrend.map(p => p.metrics.hvThucTe),
              borderColor: '#059669',
              backgroundColor: makeAgChartGradient('rgba(5, 150, 105, 0.16)', 'rgba(5, 150, 105, 0.0)'),
              fill: true,
              borderWidth: 3.2,
              pointRadius: 5.2,
              pointHoverRadius: 7.5,
              pointBackgroundColor: '#FFFFFF',
              pointBorderColor: '#059669',
              pointBorderWidth: 2.5,
              tension: 0.32,
              yAxisID: 'yStudents',
              order: 1,
              clip: false
            },
            {
              type: 'bar',
              label: 'Số lớp học (Lớp)',
              data: data.periodsTrend.map(p => p.metrics.classesCount),
              backgroundColor: makeAgChartGradient('rgba(174, 28, 63, 0.86)', 'rgba(174, 28, 63, 0.36)'),
              hoverBackgroundColor: '#8C1D40',
              borderRadius: { topLeft: 7, topRight: 7 },
              maxBarThickness: 44,
              yAxisID: 'yClasses',
              order: 10
            }
          ]
        },
        options: {
          devicePixelRatio: getAgChartDpr(),
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { top: 12, right: 8, left: 4 } },
          interaction: { mode: 'index', intersect: false },
          plugins: {
            legend: {
              position: 'top',
              labels: { usePointStyle: true, boxWidth: 10, font: { family: 'Plus Jakarta Sans', weight: '700', size: 11 } }
            },
            tooltip: getAgExecutiveTooltipBase({
              callbacks: {
                afterBody: function (items) {
                  const idx = items[0].dataIndex;
                  const p = data.periodsTrend[idx];
                  return [
                    'Tỉ lệ HV tham dự: ' + p.metrics.completionRate.toFixed(1) + '%',
                    'Số phiếu khảo sát: ' + p.metrics.votes.toLocaleString('vi-VN')
                  ];
                }
              }
            })
          },
          scales: {
            x: {
              border: { display: false },
              grid: { display: false },
              ticks: { font: { family: 'Plus Jakarta Sans', weight: '700', size: 11 }, color: '#334155' }
            },
            yClasses: {
              type: 'linear',
              position: 'left',
              beginAtZero: true,
              border: { display: false, dash: [4, 4] },
              title: { display: true, text: 'Số lớp học', font: { family: 'Plus Jakarta Sans', weight: '700', size: 11 }, color: '#64748B' },
              ticks: { font: { family: 'Plus Jakarta Sans', weight: '600', size: 10.5 }, color: '#475569' },
              grid: { color: 'rgba(203, 213, 225, 0.55)' }
            },
            yStudents: {
              type: 'linear',
              position: 'right',
              beginAtZero: true,
              border: { display: false },
              title: { display: true, text: 'Lượt học viên', font: { family: 'Plus Jakarta Sans', weight: '700', size: 11 }, color: '#059669' },
              ticks: { font: { family: 'Plus Jakarta Sans', weight: '600', size: 10.5 }, color: '#059669' },
              grid: { drawOnChartArea: false }
            }
          }
        },
        plugins: [agChartCrosshairPlugin]
      });
    }

    // Visual 2: Training Delivery Modes Breakdown (100% Stacked Bar)
    if (reportCharts.timeFormatComposition) {
      reportCharts.timeFormatComposition.destroy();
      reportCharts.timeFormatComposition = null;
    }
    const ctx2 = document.getElementById('timeFormatCompositionChart');
    if (ctx2) {
      const directCounts = data.periodsTrend.map(p => p.metrics.formatComparison.direct.classesCount);
      const hybridCounts = data.periodsTrend.map(p => p.metrics.formatComparison.hybrid.classesCount);
      const directPcts = data.periodsTrend.map((p, i) => {
        const tot = directCounts[i] + hybridCounts[i];
        return tot > 0 ? Number(((directCounts[i] / tot) * 100).toFixed(1)) : 0;
      });
      const hybridPcts = data.periodsTrend.map((p, i) => {
        const tot = directCounts[i] + hybridCounts[i];
        return tot > 0 ? Number(((hybridCounts[i] / tot) * 100).toFixed(1)) : 0;
      });

      reportCharts.timeFormatComposition = new Chart(ctx2, {
        type: 'bar',
        data: {
          labels: data.periodsTrend.map(p => p.shortLabel || p.label),
          datasets: [
            {
              label: 'Trực tiếp (%)',
              data: directPcts,
              backgroundColor: '#059669',
              borderRadius: { topLeft: 4, bottomLeft: 4 }
            },
            {
              label: 'Trực tiếp kết hợp Trực tuyến (%)',
              data: hybridPcts,
              backgroundColor: '#7E22CE',
              borderRadius: { topRight: 4, bottomRight: 4 }
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'top', labels: { boxWidth: 12, font: { weight: 600 } } },
            tooltip: {
              callbacks: {
                afterLabel: function (item) {
                  const idx = item.dataIndex;
                  const isDir = item.datasetIndex === 0;
                  const cnt = isDir ? directCounts[idx] : hybridCounts[idx];
                  const tot = directCounts[idx] + hybridCounts[idx];
                  return 'Số lượng: ' + cnt + ' / ' + tot + ' lớp';
                }
              }
            }
          },
          scales: {
            x: { stacked: true },
            y: { stacked: true, max: 100, title: { display: true, text: 'Tỷ trọng hình thức (%)' }, grid: { color: '#F1F5F9' } }
          }
        }
      });
    }

    // Visual 3: Quality Trend Across 5 Modules
    if (reportCharts.timeQualityTrend) {
      reportCharts.timeQualityTrend.destroy();
      reportCharts.timeQualityTrend = null;
    }
    const ctx3 = document.getElementById('timeQualityTrendChart');
    if (ctx3) {
      const isNorm = (reportState.timeQualityMode === 'norm');
      const scaleFactor = (score, maxScale) => {
        if (!score || score <= 0) return null;
        return isNorm ? Number(((score / maxScale) * 100).toFixed(1)) : score;
      };

      reportCharts.timeQualityTrend = new Chart(ctx3, {
        type: 'line',
        data: {
          labels: data.periodsTrend.map(p => p.shortLabel || p.label),
          datasets: [
            {
              label: isNorm ? 'NDĐT (% Chuẩn)' : 'NDĐT (Thang 4.0)',
              data: data.periodsTrend.map(p => scaleFactor(p.metrics.nddt.score, 4.0)),
              borderColor: '#0284C7',
              backgroundColor: makeAgChartGradient('rgba(2, 132, 199, 0.12)', 'rgba(2, 132, 199, 0.0)'),
              fill: true,
              borderWidth: 2.6,
              pointStyle: 'circle',
              pointRadius: 4.8,
              pointHoverRadius: 7,
              pointBackgroundColor: '#FFFFFF',
              pointBorderColor: '#0284C7',
              pointBorderWidth: 2.2,
              tension: 0.28,
              spanGaps: true,
              clip: false
            },
            {
              label: isNorm ? 'PPHT (% Chuẩn)' : 'PPHT (Thang 4.0)',
              data: data.periodsTrend.map(p => scaleFactor(p.metrics.ppht.score, 4.0)),
              borderColor: '#D97706',
              backgroundColor: '#D97706',
              borderWidth: 2.6,
              pointStyle: 'rectRot',
              pointRadius: 4.8,
              pointHoverRadius: 7,
              pointBackgroundColor: '#FFFFFF',
              pointBorderColor: '#D97706',
              pointBorderWidth: 2.2,
              tension: 0.28,
              spanGaps: true,
              clip: false
            },
            {
              label: isNorm ? 'CSVC (% Chuẩn)' : 'CSVC (Thang 4.0)',
              data: data.periodsTrend.map(p => scaleFactor(p.metrics.csvc.score, 4.0)),
              borderColor: '#059669',
              backgroundColor: '#059669',
              borderWidth: 2.6,
              pointStyle: 'triangle',
              pointRadius: 4.8,
              pointHoverRadius: 7,
              pointBackgroundColor: '#FFFFFF',
              pointBorderColor: '#059669',
              pointBorderWidth: 2.2,
              tension: 0.28,
              spanGaps: true,
              clip: false
            },
            {
              label: isNorm ? 'GV (% Chuẩn)' : 'GV (Thang 5.0)',
              data: data.periodsTrend.map(p => scaleFactor(p.metrics.gv.score, 5.0)),
              borderColor: '#AE1C3F',
              backgroundColor: '#AE1C3F',
              borderWidth: 2.8,
              pointStyle: 'rect',
              pointRadius: 4.8,
              pointHoverRadius: 7,
              pointBackgroundColor: '#FFFFFF',
              pointBorderColor: '#AE1C3F',
              pointBorderWidth: 2.2,
              tension: 0.28,
              spanGaps: true,
              clip: false
            },
            {
              label: isNorm ? 'ĐGC (% Chuẩn)' : 'ĐGC (Thang 5.0)',
              data: data.periodsTrend.map(p => scaleFactor(p.metrics.dgc.score, 5.0)),
              borderColor: '#6366F1',
              backgroundColor: '#6366F1',
              borderWidth: 2.4,
              borderDash: [5, 4],
              pointStyle: 'circle',
              pointRadius: 4.5,
              pointHoverRadius: 7,
              pointBackgroundColor: '#FFFFFF',
              pointBorderColor: '#6366F1',
              pointBorderWidth: 2.2,
              tension: 0.28,
              spanGaps: true,
              clip: false
            }
          ]
        },
        options: {
          devicePixelRatio: getAgChartDpr(),
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { top: 14, right: 10, left: 4 } },
          interaction: { mode: 'index', intersect: false },
          plugins: {
            legend: {
              position: 'top',
              labels: { usePointStyle: true, boxWidth: 10, font: { family: 'Plus Jakarta Sans', weight: '700', size: 11 } }
            },
            agBenchmark: isNorm ? {
              value: 90,
              label: 'Mức Xuất sắc (90%)',
              color: 'rgba(5, 150, 105, 0.7)',
              pillBg: 'rgba(236, 253, 245, 0.94)',
              textColor: '#0F5132',
              scaleId: 'y'
            } : null,
            tooltip: getAgExecutiveTooltipBase()
          },
          scales: {
            x: {
              border: { display: false },
              grid: { display: false },
              ticks: { font: { family: 'Plus Jakarta Sans', weight: '700', size: 11 }, color: '#334155' }
            },
            y: {
              min: isNorm ? 60 : 3.0,
              max: isNorm ? 100 : 5.05,
              border: { display: false, dash: [4, 4] },
              title: { display: true, text: isNorm ? 'Điểm chuẩn hóa (%)' : 'Điểm trung bình (Gốc)', font: { family: 'Plus Jakarta Sans', weight: '700', size: 11 }, color: '#64748B' },
              ticks: {
                callback: v => isNorm ? (v + '%') : (v > 5.01 ? '' : Number(v).toFixed(1)),
                font: { family: 'Plus Jakarta Sans', weight: '600', size: 10.5 },
                color: '#475569'
              },
              grid: { color: 'rgba(203, 213, 225, 0.55)' }
            }
          }
        },
        plugins: [agChartCrosshairPlugin, agChartBenchmarkPlugin]
      });
    }

    // Visual 4: Rating Distribution Over Time
    if (reportCharts.timeRatingDistribution) {
      reportCharts.timeRatingDistribution.destroy();
      reportCharts.timeRatingDistribution = null;
    }
    const ctx4 = document.getElementById('timeRatingDistributionChart');
    if (ctx4) {
      const modKey = reportState.timeRatingDistModule || 'all';
      const distData = data.periodsTrend.map(p => {
        const d = (p.metrics.ratingDist && p.metrics.ratingDist[modKey]) ? p.metrics.ratingDist[modKey] : { n4: 0, n3: 0, n2: 0, n1: 0, total: 0 };
        const tot = d.total > 0 ? d.total : 1;
        return {
          totScore: d.total,
          p4: Number(((d.n4 / tot) * 100).toFixed(1)),
          p3: Number(((d.n3 / tot) * 100).toFixed(1)),
          p2: Number(((d.n2 / tot) * 100).toFixed(1)),
          p1: Number(((d.n1 / tot) * 100).toFixed(1))
        };
      });

      reportCharts.timeRatingDistribution = new Chart(ctx4, {
        type: 'bar',
        data: {
          labels: data.periodsTrend.map(p => p.shortLabel || p.label),
          datasets: [
            { label: 'Tốt (Mức 4)', data: distData.map(d => d.p4), backgroundColor: '#15803D' },
            { label: 'Khá (Mức 3)', data: distData.map(d => d.p3), backgroundColor: '#22C55E' },
            { label: 'Bình thường (Mức 2)', data: distData.map(d => d.p2), backgroundColor: '#F59E0B' },
            { label: 'Hạn chế (Mức 1)', data: distData.map(d => d.p1), backgroundColor: '#EF4444' }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'top', labels: { boxWidth: 12, font: { weight: 600 } } },
            tooltip: {
              callbacks: {
                afterBody: function (items) {
                  const idx = items[0].dataIndex;
                  return 'Tổng lượt đánh giá: ' + distData[idx].totScore.toLocaleString('vi-VN');
                }
              }
            }
          },
          scales: {
            x: { stacked: true },
            y: { stacked: true, max: 100, title: { display: true, text: 'Tỷ lệ đánh giá (%)' }, grid: { color: '#F1F5F9' } }
          }
        }
      });
    }

    // Visual 5: Direct vs Hybrid Quality Comparison (Grouped Bar)
    if (reportCharts.timeFormatComparison) {
      reportCharts.timeFormatComparison.destroy();
      reportCharts.timeFormatComparison = null;
    }
    const ctx5 = document.getElementById('timeFormatComparisonChart');
    if (ctx5) {
      const dir = data.metrics.formatComparison.direct;
      const hyb = data.metrics.formatComparison.hybrid;
      reportCharts.timeFormatComparison = new Chart(ctx5, {
        type: 'bar',
        data: {
          labels: ['NDĐT (4.0)', 'PPHT (4.0)', 'CSVC (4.0)', 'GV (5.0)', 'ĐGC (5.0)'],
          datasets: [
            {
              label: 'Trực tiếp',
              data: [dir.nddt, dir.ppht, dir.csvc, dir.gv, dir.dgc],
              backgroundColor: '#059669',
              borderRadius: 6
            },
            {
              label: 'Trực tiếp kết hợp Trực tuyến',
              data: [hyb.nddt, hyb.ppht, hyb.csvc, hyb.gv, hyb.dgc],
              backgroundColor: '#7E22CE',
              borderRadius: 6
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'top', labels: { boxWidth: 12, font: { weight: 600 } } }
          },
          scales: {
            y: { min: 2.5, max: 5.0, title: { display: true, text: 'Điểm trung bình' }, grid: { color: '#F1F5F9' } }
          }
        }
      });
    }

    // Visual 6: Lecturer Evaluation (matching Đánh giá giảng viên screen)
    renderTimeGvEvaluationChart(data);

    // Visual 7: Location & Logistics Evaluation (matching Cơ sở vật chất screen)
    renderTimeLocationChart(data);
  }

  /**
   * Sync UI active styles for Time Analytics Visual 6 (Đánh giá giảng viên) slicers.
   */
  function syncTimeGvSlicerUi() {
    const mode = reportState.timeGvCompareMode || 'lecturer';
    const metric = reportState.timeGvRankMetric || 'gpa';
    const limit = reportState.timeGvTopLimit || '15';

    const btnLec = document.getElementById('btnTimeGvToggleLecturer');
    const btnUnit = document.getElementById('btnTimeGvToggleUnit');
    if (btnLec && btnUnit) {
      const isLec = mode !== 'unit';
      btnLec.classList.toggle('active', isLec);
      btnLec.style.background = isLec ? 'var(--brand-primary)' : 'transparent';
      btnLec.style.color = isLec ? 'white' : '#475569';
      btnUnit.classList.toggle('active', !isLec);
      btnUnit.style.background = !isLec ? 'var(--brand-primary)' : 'transparent';
      btnUnit.style.color = !isLec ? 'white' : '#475569';
    }

    const rankBtns = [
      { id: 'btnTimeGvRankGpa', key: 'gpa', color: '#8C1D40' },
      { id: 'btnTimeGvRankClasses', key: 'classes', color: '#0284C7' },
      { id: 'btnTimeGvRankHours', key: 'hours', color: '#059669' }
    ];
    rankBtns.forEach(item => {
      const btn = document.getElementById(item.id);
      if (!btn) return;
      const isActive = metric === item.key;
      btn.classList.toggle('active', isActive);
      btn.style.background = isActive ? item.color : 'transparent';
      btn.style.color = isActive ? 'white' : '#475569';
    });

    const selLimit = document.getElementById('selectTimeGvTopLimit');
    if (selLimit && selLimit.value !== limit) {
      selLimit.value = limit;
    }
  }

  /**
   * Render Visual 6 (Đánh giá giảng viên) in Time-Based Training Analytics.
   */
  function renderTimeGvEvaluationChart(data) {
    if (reportCharts.timeGvAnalytics) {
      try { reportCharts.timeGvAnalytics.destroy(); } catch (e) { }
      reportCharts.timeGvAnalytics = null;
    }

    const canvas = document.getElementById('timeGvAnalyticsChart');
    const scrollInner = document.getElementById('timeGvComparisonScrollInner');
    const scrollOuter = document.getElementById('timeGvComparisonScrollOuter');
    const hintTextElem = document.getElementById('timeGvScrollHintText');
    const emptyState = document.getElementById('timeGvEmptyState');
    if (!canvas || !scrollInner) return;

    syncTimeGvSlicerUi();

    const compareMode = reportState.timeGvCompareMode || 'lecturer';
    const rankMetric = reportState.timeGvRankMetric || 'gpa';
    const topLimit = reportState.timeGvTopLimit || '15';
    const gvEval = (data && data.metrics && data.metrics.gvEvaluation) ? data.metrics.gvEvaluation : { lecturers: [], units: [] };
    const sourceList = compareMode === 'unit' ? (gvEval.units || []) : (gvEval.lecturers || []);
    const { displayList, totalCount, isLimited } = sortAndLimitGvEvaluationList(sourceList, rankMetric, topLimit);

    if (displayList.length === 0) {
      if (hintTextElem) hintTextElem.innerHTML = 'Không có dữ liệu (<strong id="timeGvScrollCountHint">0</strong> mục)';
      if (scrollOuter) scrollOuter.style.display = 'none';
      if (emptyState) emptyState.style.display = 'flex';
      return;
    }

    if (emptyState) emptyState.style.display = 'none';
    if (scrollOuter) scrollOuter.style.display = 'block';

    if (hintTextElem) {
      if (isLimited) {
        hintTextElem.innerHTML = 'Top <strong id="timeGvScrollCountHint">' + displayList.length + ' / ' + totalCount + '</strong> mục';
      } else {
        hintTextElem.innerHTML = 'Xem tất cả <strong id="timeGvScrollCountHint">' + totalCount + '</strong> mục';
      }
    }

    if (displayList.length <= 15) {
      scrollInner.style.width = '100%';
    } else {
      const containerWidth = scrollOuter ? (scrollOuter.clientWidth || 850) : 850;
      scrollInner.style.width = Math.max(containerWidth, displayList.length * 75) + 'px';
    }

    const ctx6 = canvas.getContext('2d');
    reportCharts.timeGvAnalytics = new Chart(ctx6, buildGvEvaluationComboChartConfig(displayList, compareMode));
    enableHorizontalDragScroll(scrollOuter);
  }

  /**
   * Render Visual 7: Location & Logistics Evaluation in Time-Based Training Analytics.
   * Matches the multi-axis combo chart design from Screen 4 (Cơ sở vật chất).
   */
  function renderTimeLocationChart(data) {
    if (reportCharts.timeLocation) {
      try { reportCharts.timeLocation.destroy(); } catch (e) { }
      reportCharts.timeLocation = null;
    }

    const canvas = document.getElementById('timeLocationChart');
    const scrollInner = document.getElementById('timeLocationScrollInner');
    const scrollOuter = document.getElementById('timeLocationScrollOuter');
    const hintTextElem = document.getElementById('timeLocScrollHintText');
    const emptyState = document.getElementById('timeLocationEmptyState');
    if (!canvas || !scrollInner) return;

    const isByLoc = (reportState.timeLocCompareMode || 'location') === 'location';
    const btnLoc = document.getElementById('btnTimeLocToggleLoc');
    const btnProg = document.getElementById('btnTimeLocToggleProg');
    if (btnLoc && btnProg) {
      if (isByLoc) {
        btnLoc.classList.add('active');
        btnLoc.style.background = 'var(--brand-primary)';
        btnLoc.style.color = 'white';
        btnProg.classList.remove('active');
        btnProg.style.background = 'transparent';
        btnProg.style.color = '#475569';
      } else {
        btnProg.classList.add('active');
        btnProg.style.background = 'var(--brand-primary)';
        btnProg.style.color = 'white';
        btnLoc.classList.remove('active');
        btnLoc.style.background = 'transparent';
        btnLoc.style.color = '#475569';
      }
    }

    const currentClasses = (data && Array.isArray(data.currentClasses)) ? data.currentClasses : [];
    const classCodesSet = new Set(currentClasses.map(c => normalizeReportClassKey(c.classCode || c.ma_lop)));

    const csvcSource = Array.isArray(window.allCsvcItems) && window.allCsvcItems.length > 0
      ? window.allCsvcItems
      : (typeof allCsvcItems !== 'undefined' && Array.isArray(allCsvcItems) && allCsvcItems.length > 0
        ? allCsvcItems
        : (typeof RAW_CSVC_DATA !== 'undefined' ? RAW_CSVC_DATA : []));

    const groupKey = isByLoc ? 'dia_diem' : 'chuong_trinh';
    const groups = {};

    // Group items from CSVC records matching classes in current time period
    csvcSource.forEach(item => {
      if (!item.ma_lop) return;
      const norm = normalizeReportClassKey(item.ma_lop);
      if (!classCodesSet.has(norm)) return;

      const rawK = item[groupKey] || (isByLoc ? 'Chưa xác định' : 'Khác');
      const k = String(rawK).trim();
      if (!groups[k]) {
        groups[k] = {
          name: k,
          full_name: isByLoc ? k : (item.ten_ct_full || k),
          classes: new Set(),
          votes: 0,
          c1_pts: 0, c1_votes: 0,
          c2_pts: 0, c2_votes: 0,
          c3_pts: 0, c3_votes: 0
        };
      }
      groups[k].classes.add(norm);
      groups[k].votes += (Number(item.so_phieu) || 0);

      const n4_1 = Number(item.cttc_4) || 0, n3_1 = Number(item.cttc_3) || 0, n2_1 = Number(item.cttc_2) || 0, n1_1 = Number(item.cttc_1) || 0;
      const t1 = n4_1 + n3_1 + n2_1 + n1_1;
      const pts1 = 4 * n4_1 + 3 * n3_1 + 2 * n2_1 + 1 * n1_1;
      if (t1 > 0) {
        groups[k].c1_votes += t1;
        groups[k].c1_pts += pts1;
      } else if (typeof item.cttc_score === 'number' && item.cttc_score > 0) {
        const v = Number(item.so_phieu) || 1;
        groups[k].c1_votes += v;
        groups[k].c1_pts += item.cttc_score * v;
      }

      const n4_2 = Number(item.csvc_4) || 0, n3_2 = Number(item.csvc_3) || 0, n2_2 = Number(item.csvc_2) || 0, n1_2 = Number(item.csvc_1) || 0;
      const t2 = n4_2 + n3_2 + n2_2 + n1_2;
      const pts2 = 4 * n4_2 + 3 * n3_2 + 2 * n2_2 + 1 * n1_2;
      if (t2 > 0) {
        groups[k].c2_votes += t2;
        groups[k].c2_pts += pts2;
      } else if (typeof item.csvc_score === 'number' && item.csvc_score > 0) {
        const v = Number(item.so_phieu) || 1;
        groups[k].c2_votes += v;
        groups[k].c2_pts += item.csvc_score * v;
      }

      const n4_3 = Number(item.hc_4) || 0, n3_3 = Number(item.hc_3) || 0, n2_3 = Number(item.hc_2) || 0, n1_3 = Number(item.hc_1) || 0;
      const t3 = n4_3 + n3_3 + n2_3 + n1_3;
      const pts3 = 4 * n4_3 + 3 * n3_3 + 2 * n2_3 + 1 * n1_3;
      if (t3 > 0) {
        groups[k].c3_votes += t3;
        groups[k].c3_pts += pts3;
      } else if (typeof item.hc_score === 'number' && item.hc_score > 0) {
        const v = Number(item.so_phieu) || 1;
        groups[k].c3_votes += v;
        groups[k].c3_pts += item.hc_score * v;
      }
    });

    // Fallback: incorporate surveyed classes present in currentClasses that might not be in csvcSource
    currentClasses.forEach(c => {
      const norm = normalizeReportClassKey(c.classCode || c.ma_lop);
      if (!norm) return;
      let counted = false;
      for (const g of Object.values(groups)) {
        if (g.classes.has(norm)) { counted = true; break; }
      }
      if (!counted && c.csvc && c.csvc.score > 0) {
        const rawK = isByLoc ? (c.location || 'Chưa xác định') : (c.programCode || 'Khác');
        const k = String(rawK).trim();
        if (!groups[k]) {
          groups[k] = {
            name: k,
            full_name: isByLoc ? k : (c.className || k),
            classes: new Set(),
            votes: 0,
            c1_pts: 0, c1_votes: 0,
            c2_pts: 0, c2_votes: 0,
            c3_pts: 0, c3_votes: 0
          };
        }
        groups[k].classes.add(norm);
        const cv = c.csvc.votes || c.votes || 0;
        groups[k].votes += cv;
        if (c.csvc.c1 && c.csvc.c1.score > 0) {
          const v1 = c.csvc.c1.total || cv;
          groups[k].c1_votes += v1;
          groups[k].c1_pts += c.csvc.c1.score * v1;
        }
        if (c.csvc.c2 && c.csvc.c2.score > 0) {
          const v2 = c.csvc.c2.total || cv;
          groups[k].c2_votes += v2;
          groups[k].c2_pts += c.csvc.c2.score * v2;
        }
        if (c.csvc.c3 && c.csvc.c3.score > 0) {
          const v3 = c.csvc.c3.total || cv;
          groups[k].c3_votes += v3;
          groups[k].c3_pts += c.csvc.c3.score * v3;
        }
      }
    });

    const itemList = Object.values(groups).map(g => {
      const s1 = g.c1_votes > 0 ? (g.c1_pts / g.c1_votes) : null;
      const s2 = g.c2_votes > 0 ? (g.c2_pts / g.c2_votes) : null;
      const s3 = g.c3_votes > 0 ? (g.c3_pts / g.c3_votes) : null;
      const totPts = g.c1_pts + g.c2_pts + g.c3_pts;
      const totVotes = g.c1_votes + g.c2_votes + g.c3_votes;
      const sOverall = totVotes > 0 ? (totPts / totVotes) : null;

      return {
        name: g.name,
        full_name: g.full_name,
        classes: g.classes.size,
        votes: g.votes,
        score1: s1,
        score2: s2,
        score3: s3,
        scoreOverall: sOverall
      };
    });

    itemList.sort((a, b) => (b.votes - a.votes) || (b.classes - a.classes));

    const unitLabel = isByLoc ? 'địa điểm' : 'chương trình';
    if (itemList.length === 0) {
      if (hintTextElem) hintTextElem.innerHTML = 'Kéo ngang xem tất cả <strong id="timeLocScrollCountHint">0</strong> ' + unitLabel;
      if (scrollOuter) scrollOuter.style.display = 'none';
      if (emptyState) {
        emptyState.style.display = 'flex';
        const span = emptyState.querySelector('span');
        if (span) span.textContent = 'Không có dữ liệu đánh giá ' + unitLabel + ' trong kỳ báo cáo đã chọn';
      }
      return;
    }

    if (emptyState) emptyState.style.display = 'none';
    if (scrollOuter) scrollOuter.style.display = 'block';

    const containerWidth = scrollOuter ? (scrollOuter.clientWidth || 1050) : 1050;
    const minRequiredWidth = itemList.length * 72;
    const needsScroll = itemList.length > 10 && minRequiredWidth > containerWidth;

    if (hintTextElem) {
      if (needsScroll) {
        hintTextElem.innerHTML = 'Kéo ngang xem tất cả <strong id="timeLocScrollCountHint">' + itemList.length + '</strong> ' + unitLabel;
      } else {
        hintTextElem.innerHTML = 'Hiển thị <strong id="timeLocScrollCountHint">' + itemList.length + '</strong> ' + unitLabel;
      }
    }

    if (scrollInner) {
      scrollInner.style.width = needsScroll ? (minRequiredWidth + 'px') : '100%';
    }

    const labels = itemList.map(it => [it.name, '(' + it.classes + ' lớp)']);
    const dataClasses = itemList.map(it => it.classes);
    const dataC1 = itemList.map(it => (it.score1 !== null && !isNaN(it.score1)) ? Number(it.score1.toFixed(2)) : null);
    const dataC2 = itemList.map(it => (it.score2 !== null && !isNaN(it.score2)) ? Number(it.score2.toFixed(2)) : null);
    const dataC3 = itemList.map(it => (it.score3 !== null && !isNaN(it.score3)) ? Number(it.score3.toFixed(2)) : null);

    const validScores = [...dataC1, ...dataC2, ...dataC3].filter(s => s !== null && s > 0);
    const minVal = validScores.length ? Math.min(...validScores) : 3.0;
    let yMin = Math.floor((minVal - 0.15) / 0.2) * 0.2;
    if (yMin < 2.0) yMin = 2.0;
    yMin = Number(yMin.toFixed(1));

    const maxClassVal = dataClasses.length ? Math.max(...dataClasses) : 4;
    let yClassStep = maxClassVal <= 4 ? 1 : (maxClassVal > 15 ? 5 : 2);
    const yClassMax = Math.ceil(Math.max(4, maxClassVal * 1.35) / yClassStep) * yClassStep;

    const ctx = canvas.getContext('2d');
    reportCharts.timeLocation = new Chart(ctx, {
      data: {
        labels: labels,
        datasets: [
          {
            type: 'bar',
            label: 'Số lớp tổ chức',
            data: dataClasses,
            yAxisID: 'yClasses',
            backgroundColor: makeAgChartGradient('rgba(140, 29, 64, 0.34)', 'rgba(140, 29, 64, 0.08)'),
            hoverBackgroundColor: 'rgba(140, 29, 64, 0.45)',
            borderColor: 'rgba(140, 29, 64, 0.55)',
            borderWidth: 1,
            borderRadius: { topLeft: 6, topRight: 6 },
            barPercentage: 0.56,
            categoryPercentage: 0.78,
            maxBarThickness: 34,
            order: 10
          },
          {
            type: 'line',
            label: '1. Công tác tổ chức (CTTC)',
            data: dataC1,
            yAxisID: 'y',
            borderColor: '#0F5132',
            backgroundColor: '#0F5132',
            borderWidth: 2.8,
            pointRadius: 5,
            pointHoverRadius: 7.5,
            pointStyle: 'circle',
            pointBackgroundColor: '#FFFFFF',
            pointBorderColor: '#0F5132',
            pointBorderWidth: 2.4,
            tension: 0.25,
            spanGaps: true,
            order: 1,
            clip: false
          },
          {
            type: 'line',
            label: '2. Cơ sở vật chất (CSVC)',
            data: dataC2,
            yAxisID: 'y',
            borderColor: '#8C1D40',
            backgroundColor: '#8C1D40',
            borderWidth: 2.8,
            pointRadius: 5,
            pointHoverRadius: 7.5,
            pointStyle: 'rectRot',
            pointBackgroundColor: '#FFFFFF',
            pointBorderColor: '#8C1D40',
            pointBorderWidth: 2.4,
            tension: 0.25,
            spanGaps: true,
            order: 2,
            clip: false
          },
          {
            type: 'line',
            label: '3. Công tác hậu cần (HC)',
            data: dataC3,
            yAxisID: 'y',
            borderColor: '#D97706',
            backgroundColor: '#D97706',
            borderWidth: 2.8,
            borderDash: [5, 4],
            pointRadius: 5,
            pointHoverRadius: 7.5,
            pointStyle: 'triangle',
            pointBackgroundColor: '#FFFFFF',
            pointBorderColor: '#D97706',
            pointBorderWidth: 2.4,
            tension: 0.25,
            spanGaps: true,
            order: 3,
            clip: false
          }
        ]
      },
      options: {
        devicePixelRatio: getAgChartDpr(),
        responsive: true,
        maintainAspectRatio: false,
        layout: {
          padding: {
            top: 18,
            right: 18,
            left: 6,
            bottom: 6
          }
        },
        interaction: {
          mode: 'index',
          intersect: false
        },
        scales: {
          y: {
            type: 'linear',
            position: 'left',
            min: yMin,
            max: 4.15,
            border: { display: false, dash: [4, 4] },
            title: {
              display: true,
              text: 'Điểm đánh giá (thang 4.0)',
              font: { family: 'Plus Jakarta Sans', weight: '800', size: 11 },
              color: '#1E293B'
            },
            ticks: {
              stepSize: 0.2,
              callback: function (v) {
                if (v > 4.05) return '';
                return v.toFixed(1).replace('.', ',');
              },
              font: { family: 'Plus Jakarta Sans', weight: '700', size: 11 },
              color: '#334155'
            },
            grid: {
              color: function (context) {
                if (context.tick && context.tick.value > 4.05) return 'transparent';
                return 'rgba(203, 213, 225, 0.55)';
              }
            }
          },
          yClasses: {
            type: 'linear',
            position: 'right',
            min: 0,
            max: yClassMax,
            border: { display: false },
            title: {
              display: true,
              text: 'Số lớp tổ chức',
              font: { family: 'Plus Jakarta Sans', weight: '800', size: 11 },
              color: '#8C1D40'
            },
            ticks: {
              stepSize: yClassStep,
              callback: (v) => v + ' lớp',
              font: { family: 'Plus Jakarta Sans', weight: '700', size: 10.5 },
              color: '#8C1D40'
            },
            grid: { display: false }
          },
          x: {
            border: { display: false },
            ticks: {
              autoSkip: false,
              maxRotation: 45,
              minRotation: 45,
              font: { family: 'Plus Jakarta Sans', weight: '700', size: 10 },
              color: '#1E293B'
            },
            grid: { display: false }
          }
        },
        plugins: {
          legend: {
            position: 'top',
            labels: {
              boxWidth: 12,
              usePointStyle: true,
              font: { family: 'Plus Jakarta Sans', weight: '700', size: 11 },
              color: '#1E293B',
              padding: 14
            }
          },
          agBenchmark: {
            value: 3.5,
            label: 'Ngưỡng Đạt chuẩn (3.50)',
            color: 'rgba(5, 150, 105, 0.65)',
            pillBg: 'rgba(236, 253, 245, 0.94)',
            textColor: '#0F5132',
            scaleId: 'y'
          },
          tooltip: getAgExecutiveTooltipBase({
            callbacks: {
              title: function (items) {
                if (!items || items.length === 0) return '';
                const idx = items[0].dataIndex;
                const it = displayList[idx];
                if (!it) return '';
                const prefix = isByLoc ? 'Địa điểm: ' : 'Chương trình: ';
                const gpaStr = it.scoreOverall !== null ? (' • GPA: ' + it.scoreOverall.toFixed(2) + '/4.0') : '';
                return prefix + it.full_name + ' (' + it.classes + ' lớp – ' + it.votes + ' phiếu' + gpaStr + ')';
              },
              label: function (context) {
                const label = context.dataset.label || '';
                const val = context.parsed.y;
                if (context.dataset.yAxisID === 'yClasses') {
                  return 'Số lớp tổ chức: ' + val + ' lớp';
                }
                if (val === null || typeof val === 'undefined') {
                  return label + ': Không áp dụng';
                }
                return label + ': ' + val.toFixed(2) + ' / 4.0';
              }
            }
          })
        }
      },
      plugins: [agChartCrosshairPlugin, agChartBenchmarkPlugin]
    });

    enableHorizontalDragScroll(scrollOuter);
  }

  /**
   * Render compact semi-circular SVG mini-gauge for Tỉ lệ tham dự table cells.
   */
  function renderTimeMiniGaugeHtml(rateVal, hasData) {
    if (hasData === false) {
      return '<span style="color: #94A3B8;">-</span>';
    }
    const safeRate = Number(rateVal) || 0;
    const clamped = Math.min(100, Math.max(0, safeRate));
    const dashOffset = (81.68 * (1 - clamped / 100)).toFixed(1);
    const color = safeRate >= 95 ? '#059669' : (safeRate >= 80 ? '#D97706' : '#DC2626');
    const textFill = safeRate > 0 ? '#1E293B' : '#94A3B8';
    const labelStr = safeRate.toFixed(1) + '%';
    return '<div style="display: inline-flex; align-items: center; justify-content: center;" title="Tỉ lệ tham dự: ' + labelStr + '">' +
      '<svg viewBox="0 0 68 36" style="width: 62px; height: 34px; overflow: visible;">' +
      '<path d="M 8 32 A 26 26 0 0 1 60 32" fill="none" stroke="#E2E8F0" stroke-width="4.4" stroke-linecap="round" />' +
      (clamped > 0
        ? '<path d="M 8 32 A 26 26 0 0 1 60 32" fill="none" stroke="' + color + '" stroke-width="4.4" stroke-linecap="round" stroke-dasharray="81.68" stroke-dashoffset="' + dashOffset + '" />'
        : '') +
      '<text x="34" y="30" text-anchor="middle" font-family="\'Plus Jakarta Sans\', sans-serif" font-size="9.2" font-weight="800" fill="' + textFill + '">' + labelStr + '</text>' +
      '</svg>' +
      '</div>';
  }

  function renderTimeSummaryTable(data) {
    const tbody = document.getElementById('reportTimeSummaryTableBody');
    if (!tbody) return;

    if (!data.periodsTrend || data.periodsTrend.length === 0) {
      tbody.innerHTML = '<tr><td colspan="14" style="text-align: center; padding: 2rem; color: #64748B;">Không có dữ liệu trong kỳ được chọn</td></tr>';
      return;
    }

    const renderGradientScoreCell = (score, maxScale, colorHex) => {
      if (!score || score <= 0) return '<span style="color: #94A3B8;">-</span>';
      const pct = Math.min(100, Math.max(0, (score / maxScale) * 100));
      return '<div style="position: relative; width: 100%; height: 26px; display: flex; align-items: center; justify-content: center; background: #F1F5F9; border-radius: 4px; overflow: hidden;">' +
        '<div style="position: absolute; left: 0; top: 0; bottom: 0; width: ' + pct + '%; background: ' + colorHex + '; opacity: 0.22; border-radius: 4px;"></div>' +
        '<span style="position: relative; z-index: 1; font-weight: 800; font-size: 0.85rem; color: #1E293B;">' + score.toFixed(2) + '</span>' +
        '</div>';
    };

    let html = '';
    data.periodsTrend.forEach((p, idx) => {
      const m = p.metrics;
      const isSelected = (p.periodKey === data.period);

      html += '<tr style="cursor: pointer;' + (isSelected ? ' background: #FFF1F2;' : '') + '" onclick="drilldownToTimePeriod(\'' + p.periodKey + '\')">';
      html += '<td style="text-align: center; font-weight: 700;">' + (idx + 1) + '</td>';
      html += '<td><div style="display: flex; flex-direction: column; align-items: flex-start; gap: 3px;">' +
        '<strong style="color: var(--brand-primary); font-size: 0.88rem; white-space: nowrap;">' + p.label + '</strong>' +
        (isSelected ? '<span class="badge" style="background: var(--brand-primary); color: white; font-size: 0.65rem; padding: 2px 6px; white-space: nowrap; display: inline-block; line-height: 1.2;">Đang xem</span>' : '') +
        '</div></td>';
      html += '<td style="text-align: center; font-weight: 800; color: #7C3AED;">' + (m.programsCount || 0) + '</td>';
      html += '<td style="text-align: center; font-weight: 800;">' + m.classesCount + '</td>';
      html += '<td style="text-align: center; font-weight: 700;">' + m.hvThucTe.toLocaleString('vi-VN') + '</td>';

      // Completion Rate Mini-Gauge Visual
      html += '<td style="text-align: center; padding: 0.35rem 0.4rem;">' + renderTimeMiniGaugeHtml(m.completionRate, true) + '</td>';

      html += '<td style="text-align: center; font-weight: 700;' + (m.votes > 0 ? '' : ' color: #94A3B8;') + '">' + m.votes.toLocaleString('vi-VN') + '</td>';
      html += '<td style="text-align: center; font-weight: 700; color: ' + (m.responseRate >= 80 ? '#059669' : (m.responseRate >= 60 ? '#D97706' : '#DC2626')) + ';">' + m.responseRate.toFixed(1) + '%</td>';

      // 5 Modules Score Cells
      html += '<td style="text-align: center; padding: 4px 6px;">' + renderGradientScoreCell(m.nddt.score, 4.0, '#0284C7') + '</td>';
      html += '<td style="text-align: center; padding: 4px 6px;">' + renderGradientScoreCell(m.ppht.score, 4.0, '#D97706') + '</td>';
      html += '<td style="text-align: center; padding: 4px 6px;">' + renderGradientScoreCell(m.csvc.score, 4.0, '#059669') + '</td>';
      html += '<td style="text-align: center; padding: 4px 6px;">' + renderGradientScoreCell(m.gv.score, 5.0, '#8C1D40') + '</td>';
      html += '<td style="text-align: center; padding: 4px 6px;">' + renderGradientScoreCell(m.dgc.score, 5.0, '#6366F1') + '</td>';

      // Action Cell
      html += '<td style="text-align: center;" class="no-print">' +
        '<button type="button" class="btn btn-sm" onclick="event.stopPropagation(); drilldownToTimePeriod(\'' + p.periodKey + '\');" style="background: #F1F5F9; color: var(--brand-primary); font-weight: 700; border: 1px solid #CBD5E1; padding: 0.25rem 0.55rem; border-radius: 4px; font-size: 0.75rem;">' +
        '<i class="fa-solid fa-list-ul"></i> Xem lớp' +
        '</button>' +
        '</td>';
      html += '</tr>';
    });

    tbody.innerHTML = html;
  }

  function buildTimePeriodProgramsList(targetClasses) {
    if (!Array.isArray(targetClasses) || targetClasses.length === 0) return [];

    const officialProgMap = new Map();
    if (typeof getAllReportProgramList === 'function') {
      getAllReportProgramList().forEach(p => {
        if (p && p.code) {
          officialProgMap.set(normalizeReportProgramKey(p.code), p);
        }
      });
    }

    const progGroups = new Map();
    targetClasses.forEach(c => {
      const rawCode = (c.programCode || (c.classCode ? c.classCode.split('/')[0] : '')).trim();
      const normKey = normalizeReportProgramKey(rawCode);
      if (!normKey) return;

      if (!progGroups.has(normKey)) {
        const official = officialProgMap.get(normKey);
        progGroups.set(normKey, {
          normKey: normKey,
          programCode: (official && official.code) || rawCode,
          programName: (official && official.name) || c.className || rawCode,
          classes: []
        });
      }
      const grp = progGroups.get(normKey);
      grp.classes.push(c);
      if ((!grp.programName || grp.programName === grp.programCode) && c.className && c.className !== c.classCode) {
        grp.programName = c.className;
      }
    });

    const activeUnitFilter = (reportState.timeUnit || '').trim();
    const rawGvData = typeof allGvItems !== 'undefined' ? allGvItems : [];
    const gvData = activeUnitFilter
      ? rawGvData.filter(g => g && (g.don_vi || g.donVi || '').trim() === activeUnitFilter)
      : rawGvData;
    const results = [];

    progGroups.forEach(grp => {
      const metrics = aggregatePeriodClassMetrics(grp.classes, gvData, Boolean(activeUnitFilter));
      let hasDirect = false;
      let hasOnlineOrHybrid = false;
      grp.classes.forEach(cls => {
        const fmt = (cls.format || '').toLowerCase();
        if (fmt.includes('kết hợp')) {
          hasDirect = true;
          hasOnlineOrHybrid = true;
        } else if (fmt.includes('trực tuyến') || fmt.includes('online')) {
          hasOnlineOrHybrid = true;
        } else {
          hasDirect = true;
        }
      });

      let progFormat = 'Trực tiếp';
      if (hasDirect && hasOnlineOrHybrid) {
        progFormat = 'Trực tiếp kết hợp Trực tuyến';
      } else if (hasOnlineOrHybrid) {
        progFormat = 'Trực tuyến';
      }

      results.push({
        programCode: grp.programCode,
        programName: grp.programName,
        classesCount: grp.classes.length,
        format: progFormat,
        hvKh: metrics.hvKh,
        hvThucTe: metrics.hvThucTe,
        completionRate: metrics.completionRate,
        votes: metrics.votes,
        nddtScore: metrics.nddt.score,
        pphtScore: metrics.ppht.score,
        csvcScore: metrics.csvc.score,
        gvScore: metrics.gv.score,
        dgcScore: metrics.dgc.score
      });
    });

    return results.sort((a, b) => (b.classesCount - a.classesCount) || (b.hvThucTe - a.hvThucTe) || a.programCode.localeCompare(b.programCode));
  }

  function drilldownToTimePeriod(periodKey) {
    reportState.timeDrilldownPeriod = periodKey;
    renderTimeClassDrilldown(periodKey, { shouldScroll: true });
  }
  window.drilldownToTimePeriod = drilldownToTimePeriod;

  function renderTimeClassDrilldown(periodKey, options) {
    const opts = options || {};
    const shouldScroll = opts.shouldScroll === true;

    const drilldownSec = document.getElementById('reportTimeClassDrilldownSection');
    const titleElem = document.getElementById('reportTimeDrilldownTitle');
    const subTitleElem = document.getElementById('reportTimeDrilldownSubtitle');
    const progTbody = document.getElementById('reportTimeProgramsTableBody');
    const progCountBadge = document.getElementById('reportTimeProgramsCountBadge');
    const tbody = document.getElementById('reportTimeClassesTableBody');
    const clsCountBadge = document.getElementById('reportTimeClassesCountBadge');

    if (!drilldownSec || !tbody) return;

    const data = reportState.currentTimeData;
    if (!data) return;

    let targetClasses = [];
    let pLabel = '';

    if (periodKey && periodKey !== 'all') {
      const targetTrend = data.periodsTrend.find(p => p.periodKey === periodKey);
      if (targetTrend) {
        targetClasses = targetTrend.classes;
        pLabel = targetTrend.label;
      }
    } else {
      targetClasses = data.currentClasses;
      pLabel = data.periodLabel;
    }

    const programsList = buildTimePeriodProgramsList(targetClasses);
    reportState.currentTimePrograms = programsList;

    if (titleElem) titleElem.textContent = 'CHI TIẾT CHƯƠNG TRÌNH & LỚP HỌC TRONG KỲ — ' + pLabel.toUpperCase();
    if (subTitleElem) subTitleElem.textContent = 'Tổng hợp ' + programsList.length + ' chương trình với ' + targetClasses.length + ' lớp học được tổ chức trong ' + pLabel;
    if (progCountBadge) progCountBadge.textContent = programsList.length + ' chương trình';
    if (clsCountBadge) clsCountBadge.textContent = targetClasses.length + ' lớp học';

    const escapeAttr = (str) => String(str || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;');

    // Render Table 1: Programs List
    if (progTbody) {
      if (programsList.length === 0) {
        progTbody.innerHTML = '<tr><td colspan="15" style="text-align: center; padding: 2rem; color: #64748B;">Không có chương trình nào trong kỳ này</td></tr>';
      } else {
        let pHtml = '';
        programsList.forEach((p, idx) => {
          const hasAtt = p.hvKh > 0 || p.hvThucTe > 0;

          pHtml += '<tr>';
          pHtml += '<td style="text-align: center; font-weight: 700;">' + (idx + 1) + '</td>';
          pHtml += '<td><strong style="color: #7C3AED; font-size: 0.79rem;">' + p.programCode + '</strong></td>';
          pHtml += '<td><div style="font-weight: 600; font-size: 0.78rem; width: 100%; line-height: 1.35; overflow-wrap: break-word;">' + p.programName + '</div></td>';
          pHtml += '<td style="text-align: center; font-weight: 800;">' + p.classesCount + '</td>';
          pHtml += '<td style="text-align: center;">' + getReportFormatBadge(p.format) + '</td>';
          pHtml += '<td style="text-align: center; font-weight: 600;">' + p.hvKh.toLocaleString('vi-VN') + '</td>';
          pHtml += '<td style="text-align: center; font-weight: 700;">' + p.hvThucTe.toLocaleString('vi-VN') + '</td>';
          pHtml += '<td style="text-align: center; padding: 0.35rem 0.25rem;">' + renderTimeMiniGaugeHtml(p.completionRate, hasAtt) + '</td>';
          pHtml += renderVotesCountCell(p.votes, '-');
          pHtml += '<td style="text-align: center; font-weight: 700; color: #0284C7;">' + (p.nddtScore > 0 ? p.nddtScore.toFixed(2) : '-') + '</td>';
          pHtml += '<td style="text-align: center; font-weight: 700; color: #D97706;">' + (p.pphtScore > 0 ? p.pphtScore.toFixed(2) : '-') + '</td>';
          pHtml += '<td style="text-align: center; font-weight: 700; color: #059669;">' + (p.csvcScore > 0 ? p.csvcScore.toFixed(2) : '-') + '</td>';
          pHtml += '<td style="text-align: center; font-weight: 700; color: var(--brand-primary);">' + (p.gvScore > 0 ? p.gvScore.toFixed(2) : '-') + '</td>';
          pHtml += '<td style="text-align: center; font-weight: 700; color: #6366F1;">' + (p.dgcScore > 0 ? p.dgcScore.toFixed(2) : '-') + '</td>';
          pHtml += '<td style="text-align: center;" class="no-print">' +
            '<button type="button" class="btn btn-sm btn-view-program" onclick="jumpToProgramReport(\'' + escapeAttr(p.programCode) + '\')" style="background: #7C3AED; color: white; font-weight: 700; padding: 0.28rem 0.38rem; border-radius: 4px; font-size: 0.7rem; border: none; cursor: pointer; white-space: normal; line-height: 1.2;" title="Xem báo cáo tổng hợp chương trình này">' +
            '<i class="fa-solid fa-arrow-right"></i> <span>Xem chương trình</span>' +
            '</button>' +
            '</td>';
          pHtml += '</tr>';
        });
        progTbody.innerHTML = pHtml;
      }
    }

    // Render Table 2: Classes List
    if (targetClasses.length === 0) {
      tbody.innerHTML = '<tr><td colspan="14" style="text-align: center; padding: 2rem; color: #64748B;">Không có lớp học nào trong kỳ này</td></tr>';
      drilldownSec.style.display = 'block';
      if (shouldScroll) drilldownSec.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    let html = '';
    const activeUnitFilter = (reportState.timeUnit || '').trim();
    targetClasses.forEach((c, idx) => {
      const gvTb = getScopedClassGvScore(c, activeUnitFilter);

      html += '<tr>';
      html += '<td style="text-align: center; font-weight: 700;">' + (idx + 1) + '</td>';
      html += '<td><strong style="color: var(--brand-primary); font-size: 0.82rem;">' + c.classCode + '</strong></td>';
      html += '<td><div style="font-weight: 600; font-size: 0.8rem; max-width: 260px; line-height: 1.3;">' + (c.className || c.programCode) + '</div></td>';
      html += '<td style="text-align: center;">' + getReportFormatBadge(c.format) + '</td>';
      html += '<td style="text-align: center; font-size: 0.78rem; white-space: nowrap;">' + (typeof formatReportDateRange === 'function' ? formatReportDateRange(c.startDate, c.endDate, '2026') : (c.startDate || '2026')) + '</td>';
      html += '<td style="font-size: 0.78rem;">' + (c.location || 'Trường ĐT&BDNV') + '</td>';
      html += '<td style="text-align: center; font-weight: 700;">' + c.hvThucTe.toLocaleString('vi-VN') + '</td>';
      html += renderVotesCountCell(c.votes, '-');
      html += '<td style="text-align: center; font-weight: 700; color: #0284C7;">' + (c.nddt && c.nddt.score > 0 ? c.nddt.score.toFixed(2) : '-') + '</td>';
      html += '<td style="text-align: center; font-weight: 700; color: #D97706;">' + (c.ppht && c.ppht.score > 0 ? c.ppht.score.toFixed(2) : '-') + '</td>';
      html += '<td style="text-align: center; font-weight: 700; color: #059669;">' + (c.csvc && c.csvc.score > 0 ? c.csvc.score.toFixed(2) : '-') + '</td>';
      html += '<td style="text-align: center; font-weight: 700; color: var(--brand-primary);">' + (gvTb > 0 ? gvTb.toFixed(2) : '-') + '</td>';
      html += '<td style="text-align: center; font-weight: 700; color: #6366F1;">' + (c.dgc && c.dgc.score > 0 ? c.dgc.score.toFixed(2) : '-') + '</td>';
      html += '<td style="text-align: center;" class="no-print">' +
        '<button type="button" class="btn btn-sm" onclick="jumpToClassReport(\'' + escapeAttr(c.classCode) + '\')" style="background: var(--brand-primary); color: white; font-weight: 700; padding: 0.25rem 0.55rem; border-radius: 4px; font-size: 0.75rem; border: none; cursor: pointer;" title="Xem báo cáo chi tiết lớp học này">' +
        '<i class="fa-solid fa-arrow-right"></i> Xem lớp' +
        '</button>' +
        '</td>';
      html += '</tr>';
    });

    tbody.innerHTML = html;
    drilldownSec.style.display = 'block';
    if (shouldScroll) drilldownSec.scrollIntoView({ behavior: 'smooth' });
  }

  function syncReportModeUI(mode) {
    const modes = [
      { key: 'class', btnId: 'btnReportModeClass', selId: 'reportClassSelectorArea' },
      { key: 'program', btnId: 'btnReportModeProgram', selId: 'reportProgramSelectorArea' },
      { key: 'time', btnId: 'btnReportModeTime', selId: 'reportTimeSelectorArea' }
    ];
    modes.forEach(item => {
      const btn = document.getElementById(item.btnId);
      const sel = document.getElementById(item.selId);
      const isActive = item.key === mode;
      if (btn) {
        btn.classList.toggle('active', isActive);
        btn.style.background = isActive ? 'var(--brand-primary)' : 'transparent';
        btn.style.color = isActive ? 'white' : '#475569';
      }
      if (sel) sel.style.display = isActive ? 'block' : 'none';
    });

    const contentClassProg = document.getElementById('reportContentArea');
    const contentTime = document.getElementById('reportTimeContentArea');
    const emptyState = document.getElementById('reportEmptyState');

    if (mode === 'time') {
      if (contentClassProg) contentClassProg.style.display = 'none';
      if (contentTime) contentTime.style.display = 'block';
      if (emptyState) emptyState.style.display = 'none';
    } else {
      if (contentTime) contentTime.style.display = 'none';
      const hasTarget = (mode === 'class' && reportState.selectedClass && reportState.currentClassData) ||
        (mode === 'program' && reportState.selectedProgram && reportState.currentProgramData);
      if (contentClassProg) contentClassProg.style.display = hasTarget ? 'block' : 'none';
      if (emptyState) emptyState.style.display = hasTarget ? 'none' : 'block';
    }
  }

  function jumpToClassReport(classCode) {
    if (!classCode) return;
    reportState.mode = 'class';
    reportState.selectedClass = classCode;
    syncReportModeUI('class');

    const selClassDropdown = document.getElementById('selectReportClass');
    if (selClassDropdown) selClassDropdown.value = classCode;

    loadClassReport(classCode);
    if (typeof window.scrollTo === 'function') window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  window.jumpToClassReport = jumpToClassReport;

  function jumpToProgramReport(programCode) {
    if (!programCode) return;
    reportState.mode = 'program';
    reportState.selectedProgram = programCode;
    syncReportModeUI('program');

    let targetCode = programCode;
    const selProgDropdown = document.getElementById('selectReportProgram');
    if (selProgDropdown) {
      const normTarget = normalizeReportProgramKey(programCode);
      const matchOpt = Array.from(selProgDropdown.options).find(
        o => o.value === programCode || normalizeReportProgramKey(o.value) === normTarget
      );
      if (matchOpt) {
        selProgDropdown.value = matchOpt.value;
        targetCode = matchOpt.value;
      }
    }

    loadProgramReport(targetCode);
    if (typeof window.scrollTo === 'function') window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  window.jumpToProgramReport = jumpToProgramReport;

  function clearSingleTimeFilter(filterKey) {
    if (filterKey === 'range') {
      reportState.timeDateFrom = '';
      reportState.timeDateTo = '';
      const inFrom = document.getElementById('inputTimeDateFrom');
      const inTo = document.getElementById('inputTimeDateTo');
      if (inFrom) inFrom.value = '';
      if (inTo) inTo.value = '';
      document.querySelectorAll('.time-range-preset-btn').forEach(b => b.classList.remove('active'));
    } else if (filterKey === 'period') {
      reportState.timePeriod = 'all';
      const selPer = document.getElementById('selectTimePeriod');
      if (selPer) selPer.value = 'all';
    } else if (filterKey === 'program') {
      reportState.timeProgram = '';
      const selProg = document.getElementById('filterTimeProgram');
      if (selProg) selProg.value = '';
    } else if (filterKey === 'format') {
      reportState.timeFormat = '';
      const selFmt = document.getElementById('filterTimeFormat');
      if (selFmt) selFmt.value = '';
    } else if (filterKey === 'location') {
      reportState.timeLocation = '';
      const selLoc = document.getElementById('filterTimeLocation');
      if (selLoc) selLoc.value = '';
    } else if (filterKey === 'unit') {
      reportState.timeUnit = '';
      const selUnit = document.getElementById('filterTimeUnit');
      if (selUnit) selUnit.value = '';
    }
    loadTimeReport();
  }
  window.clearSingleTimeFilter = clearSingleTimeFilter;

  function getScopedClassGvScore(c, unitFilter) {
    if (!c) return 0;
    let list = Array.isArray(c.gvList) ? c.gvList : [];
    if (unitFilter) {
      list = list.filter(g => (g.don_vi || g.donVi || '').trim() === unitFilter);
      if (list.length > 0) {
        return Number((list.reduce((acc, g) => acc + (g.diem_tb || 0), 0) / list.length).toFixed(2));
      }
      return 0;
    }
    if (list.length > 0) {
      return Number((list.reduce((acc, g) => acc + (g.diem_tb || 0), 0) / list.length).toFixed(2));
    }
    return (c.gv && c.gv.overall) ? (c.gv.overall.avgTb || 0) : 0;
  }

  function renderTimeActiveFiltersBar(data) {
    const bar = document.getElementById('reportTimeActiveFiltersBar');
    const btnClearRange = document.getElementById('btnClearTimeDateRange');
    const inFrom = document.getElementById('inputTimeDateFrom');
    const inTo = document.getElementById('inputTimeDateTo');

    if (inFrom && data.dateFrom !== undefined && inFrom.value !== data.dateFrom) inFrom.value = data.dateFrom;
    if (inTo && data.dateTo !== undefined && inTo.value !== data.dateTo) inTo.value = data.dateTo;
    if (btnClearRange) {
      btnClearRange.style.display = data.isCustomRange ? 'inline-flex' : 'none';
    }

    if (!bar) return;
    const chips = [];
    if (data.isCustomRange) {
      chips.push({ key: 'range', label: 'Khoảng ngày: ' + data.periodLabel });
    } else if (data.period && data.period !== 'all') {
      chips.push({ key: 'period', label: 'Kỳ: ' + data.periodLabel });
    }
    if (data.programFilter) {
      chips.push({ key: 'program', label: 'Chương trình: ' + data.programFilter });
    }
    if (data.formatFilter) {
      chips.push({ key: 'format', label: 'Hình thức: ' + (data.formatFilter === 'direct' ? 'Trực tiếp' : 'Trực tiếp kết hợp Trực tuyến') });
    }
    if (data.locationFilter) {
      chips.push({ key: 'location', label: 'Địa điểm: ' + data.locationFilter });
    }
    if (data.unitFilter) {
      chips.push({ key: 'unit', label: 'Đơn vị / Đối tác: ' + data.unitFilter });
    }

    if (chips.length === 0) {
      bar.style.display = 'none';
      bar.innerHTML = '';
      return;
    }

    const chipsHtml = chips.map(ch =>
      '<span class="time-filter-chip">' +
      ch.label +
      '<button type="button" onclick="clearSingleTimeFilter(\'' + ch.key + '\')" title="Bỏ bộ lọc này"><i class="fa-solid fa-xmark"></i></button>' +
      '</span>'
    ).join('');

    bar.style.display = 'flex';
    bar.innerHTML =
      '<div style="display: flex; align-items: center; flex-wrap: wrap; gap: 0.45rem;">' +
      '<span style="font-weight: 700; color: #92400E;"><i class="fa-solid fa-filter"></i> Phạm vi đang lọc:</span>' +
      chipsHtml +
      '</div>' +
      '<span style="font-weight: 700; color: #475569;">' + data.metrics.classesCount + ' lớp • ' + data.metrics.hvThucTe.toLocaleString('vi-VN') + ' lượt HV</span>';
  }

  function loadTimeReport(options) {
    const opts = options || {};
    if (opts.granularity) reportState.timeGranularity = opts.granularity;
    if (opts.year) reportState.timeYear = opts.year;
    if (opts.period !== undefined) reportState.timePeriod = opts.period;
    if (opts.dateFrom !== undefined) reportState.timeDateFrom = toIsoDateKey(opts.dateFrom);
    if (opts.dateTo !== undefined) reportState.timeDateTo = toIsoDateKey(opts.dateTo);
    if (opts.programFilter !== undefined) reportState.timeProgram = opts.programFilter;
    if (opts.formatFilter !== undefined) reportState.timeFormat = opts.formatFilter;
    if (opts.locationFilter !== undefined) reportState.timeLocation = opts.locationFilter;
    if (opts.unitFilter !== undefined) reportState.timeUnit = opts.unitFilter;

    if (reportState.timeDateFrom && reportState.timeDateTo && reportState.timeDateFrom > reportState.timeDateTo) {
      const tmp = reportState.timeDateFrom;
      reportState.timeDateFrom = reportState.timeDateTo;
      reportState.timeDateTo = tmp;
    }

    const data = getTimeBasedAnalytics({
      granularity: reportState.timeGranularity,
      year: reportState.timeYear,
      period: reportState.timePeriod,
      dateFrom: reportState.timeDateFrom,
      dateTo: reportState.timeDateTo,
      programFilter: reportState.timeProgram,
      formatFilter: reportState.timeFormat,
      locationFilter: reportState.timeLocation,
      unitFilter: reportState.timeUnit
    });

    reportState.currentTimeData = data;

    // Show Time Content, hide others
    const emptyState = document.getElementById('reportEmptyState');
    const contentClassProg = document.getElementById('reportContentArea');
    const contentTime = document.getElementById('reportTimeContentArea');

    if (emptyState) emptyState.style.display = 'none';
    if (contentClassProg) contentClassProg.style.display = 'none';
    if (contentTime) contentTime.style.display = 'block';

    renderTimeActiveFiltersBar(data);
    renderTimeExecutiveOverview(data);
    renderTimeReportCharts(data);
    renderTimeSummaryTable(data);

    // Populate Programs & Classes detail tables without auto-scrolling the viewport
    renderTimeClassDrilldown(data.period || 'all', { shouldScroll: false });
  }
  window.loadTimeReport = loadTimeReport;
  window.getTimeBasedAnalytics = getTimeBasedAnalytics;

  // --- ATTACH EVENT LISTENERS ---
  function attachReportEventListeners() {
    // Mode toggles
    const btnModeClass = document.getElementById('btnReportModeClass');
    const btnModeProg = document.getElementById('btnReportModeProgram');
    const btnModeTime = document.getElementById('btnReportModeTime');

    if (btnModeClass) {
      btnModeClass.addEventListener('click', () => {
        reportState.mode = 'class';
        syncReportModeUI('class');
      });
    }

    if (btnModeProg) {
      btnModeProg.addEventListener('click', () => {
        reportState.mode = 'program';
        syncReportModeUI('program');
      });
    }

    if (btnModeTime) {
      btnModeTime.addEventListener('click', () => {
        reportState.mode = 'time';
        syncReportModeUI('time');
        loadTimeReport();
      });
    }

    // Time Granularity Segmented Control (THÁNG, QUÝ, NĂM)
    const btnGranMonth = document.getElementById('btnTimeGranMonth');
    const btnGranQuarter = document.getElementById('btnTimeGranQuarter');
    const btnGranYear = document.getElementById('btnTimeGranYear');

    const setGranularityActive = (gran) => {
      reportState.timeGranularity = gran;
      if (btnGranMonth) {
        if (gran === 'month') {
          btnGranMonth.classList.add('active');
          btnGranMonth.style.background = 'var(--brand-primary)';
          btnGranMonth.style.color = 'white';
        } else {
          btnGranMonth.classList.remove('active');
          btnGranMonth.style.background = 'transparent';
          btnGranMonth.style.color = '#475569';
        }
      }
      if (btnGranQuarter) {
        if (gran === 'quarter') {
          btnGranQuarter.classList.add('active');
          btnGranQuarter.style.background = 'var(--brand-primary)';
          btnGranQuarter.style.color = 'white';
        } else {
          btnGranQuarter.classList.remove('active');
          btnGranQuarter.style.background = 'transparent';
          btnGranQuarter.style.color = '#475569';
        }
      }
      if (btnGranYear) {
        if (gran === 'year') {
          btnGranYear.classList.add('active');
          btnGranYear.style.background = 'var(--brand-primary)';
          btnGranYear.style.color = 'white';
        } else {
          btnGranYear.classList.remove('active');
          btnGranYear.style.background = 'transparent';
          btnGranYear.style.color = '#475569';
        }
      }
      reportState.timePeriod = 'all';
      updateTimePeriodOptions();
      loadTimeReport();
    };

    if (btnGranMonth) btnGranMonth.addEventListener('click', () => setGranularityActive('month'));
    if (btnGranQuarter) btnGranQuarter.addEventListener('click', () => setGranularityActive('quarter'));
    if (btnGranYear) btnGranYear.addEventListener('click', () => setGranularityActive('year'));

    const inDateFrom = document.getElementById('inputTimeDateFrom');
    const inDateTo = document.getElementById('inputTimeDateTo');
    const btnApplyDateRange = document.getElementById('btnApplyTimeDateRange');
    const btnClearDateRange = document.getElementById('btnClearTimeDateRange');
    const selTimeYr = document.getElementById('selectTimeYear');
    const selTimePer = document.getElementById('selectTimePeriod');

    const clearCustomDateInputs = () => {
      reportState.timeDateFrom = '';
      reportState.timeDateTo = '';
      if (inDateFrom) inDateFrom.value = '';
      if (inDateTo) inDateTo.value = '';
      document.querySelectorAll('.time-range-preset-btn').forEach(b => b.classList.remove('active'));
    };

    const applyCustomDateRangeFromInputs = (fromVal, toVal, activePresetKey) => {
      let f = toIsoDateKey(fromVal);
      let t = toIsoDateKey(toVal);
      if (f && t && f > t) {
        const tmp = f;
        f = t;
        t = tmp;
        if (typeof showToast === 'function') {
          showToast('Đã tự động sắp xếp Từ ngày ≤ Đến ngày', 'info');
        }
      }
      reportState.timeDateFrom = f;
      reportState.timeDateTo = t;
      if (inDateFrom) inDateFrom.value = f;
      if (inDateTo) inDateTo.value = t;
      if (f || t) {
        reportState.timePeriod = 'all';
        if (selTimePer) selTimePer.value = 'all';
      }
      document.querySelectorAll('.time-range-preset-btn').forEach(b => {
        b.classList.toggle('active', !!activePresetKey && b.getAttribute('data-range') === activePresetKey);
      });
      loadTimeReport();
    };

    // Year Dropdown
    if (selTimeYr) {
      selTimeYr.addEventListener('change', () => {
        clearCustomDateInputs();
        reportState.timeYear = selTimeYr.value;
        reportState.timePeriod = 'all';
        updateTimePeriodOptions();
        loadTimeReport();
      });
    }

    // Period Dropdown
    if (selTimePer) {
      selTimePer.addEventListener('change', () => {
        clearCustomDateInputs();
        reportState.timePeriod = selTimePer.value;
        loadTimeReport();
      });
    }

    // Custom Date Range Inputs, Apply & Clear
    if (btnApplyDateRange) {
      btnApplyDateRange.addEventListener('click', () => {
        applyCustomDateRangeFromInputs(inDateFrom ? inDateFrom.value : '', inDateTo ? inDateTo.value : '', null);
      });
    }

    [inDateFrom, inDateTo].forEach(inp => {
      if (!inp) return;
      inp.addEventListener('change', () => {
        applyCustomDateRangeFromInputs(inDateFrom ? inDateFrom.value : '', inDateTo ? inDateTo.value : '', null);
      });
      inp.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter') {
          ev.preventDefault();
          applyCustomDateRangeFromInputs(inDateFrom ? inDateFrom.value : '', inDateTo ? inDateTo.value : '', null);
        }
      });
    });

    if (btnClearDateRange) {
      btnClearDateRange.addEventListener('click', () => {
        clearCustomDateInputs();
        loadTimeReport();
      });
    }

    // Quick Date Range Preset Buttons
    document.querySelectorAll('.time-range-preset-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-range');
        const yr = reportState.timeYear || '2026';
        const allDates = (typeof getAllReportClassList === 'function' ? getAllReportClassList() : [])
          .map(c => resolveItemDateBounds(c).endIso)
          .filter(Boolean)
          .sort();
        const datesInYr = allDates.filter(d => d.startsWith(yr + '-'));

        let f = '';
        let t = '';
        if (key === 'h1') {
          f = yr + '-01-01';
          t = yr + '-06-30';
        } else if (key === 'h2') {
          f = yr + '-07-01';
          t = yr + '-12-31';
        } else if (key === 'ytd') {
          f = yr + '-01-01';
          t = datesInYr.length > 0 ? datesInYr[datesInYr.length - 1] : (yr + '-12-31');
        } else if (key === 'last3m') {
          const maxD = allDates.length > 0 ? allDates[allDates.length - 1] : (yr + '-12-31');
          let m = parseInt(maxD.slice(5, 7), 10) - 2;
          let y = parseInt(maxD.slice(0, 4), 10);
          if (m <= 0) {
            m += 12;
            y -= 1;
          }
          f = y + '-' + String(m).padStart(2, '0') + '-01';
          t = maxD;
        }
        applyCustomDateRangeFromInputs(f, t, key);
      });
    });

    // Combined Filters: Program, Format, Location
    const filterTimeProg = document.getElementById('filterTimeProgram');
    if (filterTimeProg) {
      filterTimeProg.addEventListener('change', () => {
        reportState.timeProgram = filterTimeProg.value;
        loadTimeReport();
      });
    }

    const filterTimeFmt = document.getElementById('filterTimeFormat');
    if (filterTimeFmt) {
      filterTimeFmt.addEventListener('change', () => {
        reportState.timeFormat = filterTimeFmt.value;
        loadTimeReport();
      });
    }

    const filterTimeLoc = document.getElementById('filterTimeLocation');
    if (filterTimeLoc) {
      filterTimeLoc.addEventListener('change', () => {
        reportState.timeLocation = filterTimeLoc.value;
        loadTimeReport();
      });
    }

    const filterTimeUnit = document.getElementById('filterTimeUnit');
    if (filterTimeUnit) {
      filterTimeUnit.addEventListener('change', () => {
        reportState.timeUnit = filterTimeUnit.value;
        loadTimeReport();
      });
    }

    // Apply & Reset Buttons for Time Report
    const btnApplyTime = document.getElementById('btnApplyTimeReport');
    if (btnApplyTime) {
      btnApplyTime.addEventListener('click', () => {
        const f = inDateFrom ? toIsoDateKey(inDateFrom.value) : '';
        const t = inDateTo ? toIsoDateKey(inDateTo.value) : '';
        loadTimeReport({ dateFrom: f, dateTo: t });
      });
    }

    const btnResetTime = document.getElementById('btnResetTimeFilters');
    if (btnResetTime) {
      btnResetTime.addEventListener('click', () => {
        clearCustomDateInputs();
        reportState.timeYear = '2026';
        reportState.timePeriod = 'all';
        reportState.timeProgram = '';
        reportState.timeFormat = '';
        reportState.timeLocation = '';
        reportState.timeUnit = '';
        if (selTimeYr) selTimeYr.value = '2026';
        if (filterTimeProg) filterTimeProg.value = '';
        if (filterTimeFmt) filterTimeFmt.value = '';
        if (filterTimeLoc) filterTimeLoc.value = '';
        if (filterTimeUnit) filterTimeUnit.value = '';
        updateTimePeriodOptions();
        loadTimeReport();
      });
    }

    // Quality Trend Switcher (Raw Score vs Normalized %)
    const btnScoreRaw = document.getElementById('btnTimeQualityScoreRaw');
    const btnScoreNorm = document.getElementById('btnTimeQualityScoreNorm');
    if (btnScoreRaw && btnScoreNorm) {
      btnScoreRaw.addEventListener('click', () => {
        reportState.timeQualityMode = 'raw';
        btnScoreRaw.classList.add('active');
        btnScoreRaw.style.background = 'var(--brand-primary)';
        btnScoreRaw.style.color = 'white';
        btnScoreNorm.classList.remove('active');
        btnScoreNorm.style.background = 'transparent';
        btnScoreNorm.style.color = '#475569';
        if (reportState.currentTimeData) renderTimeReportCharts(reportState.currentTimeData);
      });
      btnScoreNorm.addEventListener('click', () => {
        reportState.timeQualityMode = 'norm';
        btnScoreNorm.classList.add('active');
        btnScoreNorm.style.background = 'var(--brand-primary)';
        btnScoreNorm.style.color = 'white';
        btnScoreRaw.classList.remove('active');
        btnScoreRaw.style.background = 'transparent';
        btnScoreRaw.style.color = '#475569';
        if (reportState.currentTimeData) renderTimeReportCharts(reportState.currentTimeData);
      });
    }

    // Rating Distribution Module Filter
    const selRatingMod = document.getElementById('selectTimeRatingDistModule');
    if (selRatingMod) {
      selRatingMod.addEventListener('change', () => {
        reportState.timeRatingDistModule = selRatingMod.value;
        if (reportState.currentTimeData) renderTimeReportCharts(reportState.currentTimeData);
      });
    }

    // Visual 6 (Đánh giá giảng viên) Slicers inside Time Analytics
    const btnTimeGvLec = document.getElementById('btnTimeGvToggleLecturer');
    const btnTimeGvUnit = document.getElementById('btnTimeGvToggleUnit');
    if (btnTimeGvLec) {
      btnTimeGvLec.addEventListener('click', () => {
        reportState.timeGvCompareMode = 'lecturer';
        if (reportState.currentTimeData) renderTimeGvEvaluationChart(reportState.currentTimeData);
        else syncTimeGvSlicerUi();
      });
    }
    if (btnTimeGvUnit) {
      btnTimeGvUnit.addEventListener('click', () => {
        reportState.timeGvCompareMode = 'unit';
        if (reportState.currentTimeData) renderTimeGvEvaluationChart(reportState.currentTimeData);
        else syncTimeGvSlicerUi();
      });
    }

    document.querySelectorAll('[data-time-gv-rank]').forEach(btn => {
      btn.addEventListener('click', () => {
        const metric = btn.dataset.timeGvRank;
        if (!metric) return;
        reportState.timeGvRankMetric = metric;
        if (reportState.currentTimeData) renderTimeGvEvaluationChart(reportState.currentTimeData);
        else syncTimeGvSlicerUi();
      });
    });

    const selTimeGvLimit = document.getElementById('selectTimeGvTopLimit');
    if (selTimeGvLimit) {
      selTimeGvLimit.addEventListener('change', () => {
        reportState.timeGvTopLimit = selTimeGvLimit.value;
        if (reportState.currentTimeData) renderTimeGvEvaluationChart(reportState.currentTimeData);
      });
    }

    // Visual 7 (Location & CSVC Evaluation) Toggle inside Time Analytics
    const btnTimeLocLec = document.getElementById('btnTimeLocToggleLoc');
    const btnTimeLocProg = document.getElementById('btnTimeLocToggleProg');
    if (btnTimeLocLec) {
      btnTimeLocLec.addEventListener('click', () => {
        reportState.timeLocCompareMode = 'location';
        if (reportState.currentTimeData) renderTimeLocationChart(reportState.currentTimeData);
      });
    }
    if (btnTimeLocProg) {
      btnTimeLocProg.addEventListener('click', () => {
        reportState.timeLocCompareMode = 'program';
        if (reportState.currentTimeData) renderTimeLocationChart(reportState.currentTimeData);
      });
    }

    // Drilldown Return Button
    const btnReturnSummary = document.getElementById('btnTimeReturnToSummary');
    if (btnReturnSummary) {
      btnReturnSummary.addEventListener('click', () => {
        const tableCard = document.getElementById('reportTimeSummaryTableCard');
        if (tableCard) tableCard.scrollIntoView({ behavior: 'smooth' });
      });
    }

    // Button Load Class
    const btnLoadClass = document.getElementById('btnLoadClassReport');
    if (btnLoadClass) {
      btnLoadClass.addEventListener('click', () => {
        const sel = document.getElementById('selectReportClass');
        if (sel && sel.value) loadClassReport(sel.value);
      });
    }

    // Button Load Program
    const btnLoadProg = document.getElementById('btnLoadProgramReport');
    if (btnLoadProg) {
      btnLoadProg.addEventListener('click', () => {
        const sel = document.getElementById('selectReportProgram');
        if (sel && sel.value) loadProgramReport(sel.value);
      });
    }

    // Auto change dropdown listeners
    const classSelect = document.getElementById('selectReportClass');
    if (classSelect) {
      classSelect.addEventListener('change', () => {
        if (classSelect.value) loadClassReport(classSelect.value);
      });
    }

    const progSelect = document.getElementById('selectReportProgram');
    if (progSelect) {
      progSelect.addEventListener('change', () => {
        if (progSelect.value) loadProgramReport(progSelect.value);
      });
    }

    // Class Search Input
    const classSearch = (document.getElementById('inputReportClassSearch') || document.getElementById('filterReportClassSearch'));
    if (classSearch) {
      classSearch.addEventListener('input', () => {
        const val = classSearch.value.toLowerCase().trim();
        if (!classSelect) return;
        Array.from(classSelect.options).forEach((opt, idx) => {
          if (idx === 0) return;
          const txt = opt.textContent.toLowerCase();
          opt.style.display = txt.includes(val) ? '' : 'none';
        });
      });
    }

    // Program Search Input
    const progSearch = (document.getElementById('inputReportProgramSearch') || document.getElementById('filterReportProgramSearch'));
    if (progSearch) {
      progSearch.addEventListener('input', () => {
        const val = progSearch.value.toLowerCase().trim();
        if (!progSelect) return;
        Array.from(progSelect.options).forEach((opt, idx) => {
          if (idx === 0) return;
          const txt = opt.textContent.toLowerCase();
          opt.style.display = txt.includes(val) ? '' : 'none';
        });
      });
    }

    // Export Buttons
    const btnPdf = (document.getElementById('btnReportPrint') || document.getElementById('btnReportExportPdf'));
    if (btnPdf) btnPdf.addEventListener('click', exportReportToPdf);

    const btnExcel = document.getElementById('btnReportExportExcel');
    if (btnExcel) btnExcel.addEventListener('click', exportReportToExcel);

    const btnCsv = document.getElementById('btnReportExportCsv');
    if (btnCsv) btnCsv.addEventListener('click', exportReportToCsv);
  }

  // --- INITIALIZER ---
  function setupGeneralReportModule() {
    if (typeof reportState === 'undefined' || !reportState) {
      reportState = window.reportState = window.reportState || {
        mode: 'class',
        selectedClass: '',
        selectedProgram: '',
        previousProgram: '',
        classSearch: '',
        classFormat: '',
        classCbql: '',
        programSearch: '',
        programTime: '',
        programFormat: '',
        compareMetric: 'all',
        currentClassData: null,
        currentProgramData: null,
        currentTimeData: null,
        timeGranularity: 'quarter',
        timeYear: '2026',
        timePeriod: 'all',
        timeDateFrom: '',
        timeDateTo: '',
        timeProgram: '',
        timeFormat: '',
        timeLocation: '',
        timeUnit: '',
        timeQualityMode: 'raw',
        timeRatingDistModule: 'all',
        timeGvCompareMode: 'lecturer',
        timeGvRankMetric: 'gpa',
        timeGvTopLimit: '15',
        timeLocCompareMode: 'location',
        timeDrilldownPeriod: null,
        pphtFormatFilter: 'all',
        nddtFormatFilter: 'all'
      };
    }
    if (typeof reportCharts === 'undefined' || !reportCharts) {
      reportCharts = window.reportCharts = window.reportCharts || {
        programComparison: null,
        nddtStacked: null,
        pphtStacked: null,
        csvcLocation: null,
        gvComparison: null,
        timeVolumeTrend: null,
        timeFormatComposition: null,
        timeQualityTrend: null,
        timeRatingDistribution: null,
        timeFormatComparison: null,
        timeGvAnalytics: null,
        timeLocation: null
      };
    }
    populateReportDropdowns();
    populateTimeReportDropdowns();
    attachReportEventListeners();

    // Default: if no class or program selected, keep empty state initially
    if (!reportState.selectedClass && !reportState.selectedProgram) {
      // Keep empty state initially
    }
  }

  // --- EXPORT 1: EXCEL (MULTI-SHEET WORKBOOK) ---
  function exportReportToExcel() {
    if (typeof XLSX !== 'undefined') {
      try {
        if (reportState.mode === 'time') {
          const td = reportState.currentTimeData;
          if (!td) return;

          const summaryRows = td.periodsTrend.map((p, idx) => ({
            'STT': idx + 1,
            'Kỳ Báo Cáo': p.label,
            'Số Chương Trình': p.metrics.programsCount || 0,
            'Số Lớp': p.metrics.classesCount,
            'Lượt HV Thực Tế': p.metrics.hvThucTe,
            'Học Viên Kế Hoạch': p.metrics.hvKh,
            'Tỉ Lệ Tham Dự (%)': p.metrics.completionRate,
            'Số Phiếu Khảo Sát': p.metrics.votes,
            'Tỷ Lệ Phản Hồi (%)': p.metrics.responseRate,
            'Điểm NDĐT (4.0)': p.metrics.nddt.score || null,
            'Điểm PPHT (4.0)': p.metrics.ppht.score || null,
            'Điểm CSVC (4.0)': p.metrics.csvc.score || null,
            'Điểm Giảng Viên (5.0)': p.metrics.gv.score || null,
            'Điểm ĐGC (5.0)': p.metrics.dgc.score || null
          }));

          const wb = XLSX.utils.book_new();
          const wsSummary = XLSX.utils.json_to_sheet(summaryRows);
          XLSX.utils.book_append_sheet(wb, wsSummary, "TongHopTheoKy");

          const progList = Array.isArray(reportState.currentTimePrograms) ? reportState.currentTimePrograms : buildTimePeriodProgramsList(td.currentClasses);
          if (progList && progList.length > 0) {
            const progRows = progList.map((p, idx) => ({
              'STT': idx + 1,
              'Mã Chương Trình': p.programCode,
              'Tên Chương Trình': p.programName,
              'Số Lớp': p.classesCount,
              'Hình Thức': p.format,
              'HV Kế Hoạch': p.hvKh || 0,
              'HV Thực Tế': p.hvThucTe,
              'Tỉ Lệ Tham Dự (%)': p.completionRate,
              'Phiếu': p.votes,
              'NDĐT (4.0)': p.nddtScore || null,
              'PPHT (4.0)': p.pphtScore || null,
              'CSVC (4.0)': p.csvcScore || null,
              'GV (5.0)': p.gvScore || null,
              'ĐGC (5.0)': p.dgcScore || null
            }));
            const wsProgs = XLSX.utils.json_to_sheet(progRows);
            XLSX.utils.book_append_sheet(wb, wsProgs, "DanhSachChuongTrinh");
          }

          if (td.currentClasses && td.currentClasses.length > 0) {
            const activeUnit = (td.unitFilter || '').trim();
            const classRows = td.currentClasses.map((c, idx) => {
              const scopedScore = getScopedClassGvScore(c, activeUnit);
              const gvTb = scopedScore > 0 ? scopedScore : null;
              return {
                'STT': idx + 1,
                'Mã Lớp': c.classCode,
                'Chương Trình': c.className || c.programCode,
                'Hình Thức': c.format,
                'Thời Gian': c.startDate + (c.endDate ? ' - ' + c.endDate : ''),
                'Địa Điểm': c.location,
                'HV Kế Hoạch': c.hvKh || 0,
                'HV Thực Tế': c.hvThucTe,
                'Số Phiếu': c.votes,
                'Tỷ Lệ Phản Hồi (%)': Number(c.responseRate.toFixed(1)),
                'Điểm NDĐT (4.0)': c.nddt ? c.nddt.score : null,
                'Điểm PPHT (4.0)': c.ppht ? c.ppht.score : null,
                'Điểm CSVC (4.0)': c.csvc ? c.csvc.score : null,
                'Điểm Giảng Viên (5.0)': gvTb,
                'Điểm ĐGC (5.0)': c.dgc ? c.dgc.score : null
              };
            });
            const wsClasses = XLSX.utils.json_to_sheet(classRows);
            XLSX.utils.book_append_sheet(wb, wsClasses, "DanhSachLopChiTiet");
          }

          if (td.metrics.topLecturers && td.metrics.topLecturers.length > 0) {
            const gvRows = td.metrics.topLecturers.map((g, idx) => ({
              'STT': idx + 1,
              'Họ và Tên Giảng Viên': g.name,
              'Số Tiết Giảng Dạy (Chuẩn)': g.hours,
              'Số Lớp Giảng Dạy': g.classesCount,
              'Điểm Đánh Giá TB (5.0)': g.avgScore || null
            }));
            const wsGv = XLSX.utils.json_to_sheet(gvRows);
            XLSX.utils.book_append_sheet(wb, wsGv, "GiangVienTieuBieu");
          }

          XLSX.writeFile(wb, 'Bao_cao_dao_tao_theo_thoi_gian_' + td.periodLabel.replace(/[^a-zA-Z0-9]/g, '_') + '.xlsx');
          if (typeof showToast === 'function') showToast('Đã xuất thành công báo cáo Excel', 'success');
          return;

        } else if (reportState.mode === 'class') {
          const d = reportState.currentClassData;
          if (!d) return;

          const summaryData = [{
            'Mã Lớp Học': d.classCode,
            'Chương Trình': d.className,
            'Hình Thức': d.format,
            'Thời Gian': d.startDate + (d.endDate ? ' - ' + d.endDate : ''),
            'Địa Điểm': d.location,
            'Cán Bộ Quản Lý': d.cbql,
            'Học Viên Kế Hoạch': d.hvKh || 0,
            'Học Viên Thực Tế': d.hvThucTe,
            'Số Phiếu Khảo Sát': d.votes,
            'Tỷ Lệ Phản Hồi (%)': Number(d.responseRate.toFixed(1)),
            'Điểm NDĐT (4.0)': d.nddt ? Number((d.nddt.score || d.nddt.diem_tb || 0).toFixed(2)) : null,
            'Điểm PPHT (4.0)': d.ppht ? Number((d.ppht.score || d.ppht.diem_tb || 0).toFixed(2)) : null,
            'Điểm CSVC (4.0)': d.csvc ? Number((d.csvc.score || d.csvc.diem_tb || 0).toFixed(2)) : null,
            'Điểm Giảng Viên (5.0)': (d.gvList && d.gvList.length > 0) ? Number((d.gvList.reduce((acc, g) => acc + (g.diem_tb || 0), 0) / d.gvList.length).toFixed(2)) : null,
            'Điểm ĐGC (5.0)': d.dgc ? Number((d.dgc.score || d.dgc.diem_tb || 0).toFixed(2)) : null
          }];

          const wb = XLSX.utils.book_new();
          const wsSummary = XLSX.utils.json_to_sheet(summaryData);
          XLSX.utils.book_append_sheet(wb, wsSummary, "TongQuan");

          if (d.gvList && d.gvList.length > 0) {
            const gvRows = d.gvList.map((g, idx) => ({
              'STT': idx + 1,
              'Họ và Tên': g.name || g.ten_gv,
              'Đơn Vị': g.donVi || g.don_vi,
              'Nội Dung Giảng': g.noi_dung_giang || 'Toàn khóa',
              'Số Tiết (Chuẩn)': g.totalHours || g.so_tiet || 0,
              'Số Phiếu': g.tong_phieu || 0,
              'KT Chuyên Môn (5.0)': g.diem_ktcm || 0,
              'Kỹ Năng Sư Phạm (5.0)': g.diem_knsp || 0,
              'Tác Phong (5.0)': g.diem_tdtp || 0,
              'Điểm TB (5.0)': g.diem_tb || 0
            }));
            const wsGv = XLSX.utils.json_to_sheet(gvRows);
            XLSX.utils.book_append_sheet(wb, wsGv, "GiangVien");
          }

          XLSX.writeFile(wb, 'Bao_cao_lop_' + d.classCode.replace(/[^a-zA-Z0-9]/g, '_') + '.xlsx');
          if (typeof showToast === 'function') showToast('Đã xuất thành công báo cáo Excel', 'success');
          return;

        } else {
          const p = reportState.currentProgramData;
          if (!p) return;

          const classRows = p.classes.map((c, idx) => {
            const gvTb = (c.gvList && c.gvList.length > 0) ? Number((c.gvList.reduce((acc, g) => acc + (g.diem_tb || 0), 0) / c.gvList.length).toFixed(2)) : null;
            return {
              'STT': idx + 1,
              'Mã Lớp': c.classCode,
              'Hình Thức': c.format,
              'Từ Ngày': c.startDate,
              'Đến Ngày': c.endDate,
              'Địa Điểm': c.location,
              'Cán Bộ Quản Lý': c.cbql,
              'HV Kế Hoạch': c.hvKh || 0,
              'HV Thực Tế': c.hvThucTe,
              'Số Phiếu': c.votes,
              'Tỷ Lệ Phản Hồi (%)': Number(c.responseRate.toFixed(1)),
              'Điểm NDĐT (4.0)': c.nddt ? Number((c.nddt.score || c.nddt.diem_tb || 0).toFixed(2)) : null,
              'Điểm PPHT (4.0)': c.ppht ? Number((c.ppht.score || c.ppht.diem_tb || 0).toFixed(2)) : null,
              'Điểm CSVC (4.0)': c.csvc ? Number((c.csvc.score || c.csvc.diem_tb || 0).toFixed(2)) : null,
              'Điểm Giảng Viên (5.0)': gvTb,
              'Điểm ĐGC (5.0)': c.dgc ? Number((c.dgc.score || c.dgc.diem_tb || 0).toFixed(2)) : null
            };
          });

          const wb = XLSX.utils.book_new();
          const wsClasses = XLSX.utils.json_to_sheet(classRows);
          XLSX.utils.book_append_sheet(wb, wsClasses, "DanhSachLop");

          if (p.lecturers && p.lecturers.length > 0) {
            const gvRows = p.lecturers.map((g, idx) => ({
              'STT': idx + 1,
              'Họ và Tên': g.name,
              'Đơn Vị': g.donVi,
              'Số Lớp Dạy': g.classesCount,
              'Tổng Số Tiết (Chuẩn)': g.totalHours,
              'Tổng Số Phiếu': g.totalVotes,
              'KT Chuyên Môn (5.0)': g.diem_ktcm,
              'Kỹ Năng Sư Phạm (5.0)': g.diem_knsp,
              'Tác Phong (5.0)': g.diem_tdtp,
              'Điểm TB (5.0)': g.diem_tb
            }));
            const wsGv = XLSX.utils.json_to_sheet(gvRows);
            XLSX.utils.book_append_sheet(wb, wsGv, "GiangVienChuongTrinh");
          }

          XLSX.writeFile(wb, 'Bao_cao_chuong_trinh_' + p.programCode.replace(/[^a-zA-Z0-9]/g, '_') + '.xlsx');
          if (typeof showToast === 'function') showToast('Đã xuất thành công báo cáo Excel', 'success');
          return;
        }
      } catch (err) {
        console.warn("XLSX export error, falling back to CSV:", err);
      }
    }
    exportReportToCsv();
  }

  // --- EXPORT 2: PDF PRINT (100% DASHBOARD FIDELITY ON A4) ---
  let isPrintPrepared = false;
  let origDocumentTitle = '';

  function prepareReportForPrint() {
    const screenRep = document.getElementById('screenGeneralReport');
    if (!screenRep || !screenRep.classList.contains('active')) return;
    if (isPrintPrepared) return;
    isPrintPrepared = true;

    document.body.classList.add('report-printing-active');

    origDocumentTitle = document.title;
    if (reportState.mode === 'program' && reportState.currentProgramData) {
      document.title = 'Bao_cao_Chuong_trinh_' + reportState.currentProgramData.programCode.replace(/[^a-zA-Z0-9_-]/g, '_');
    } else if (reportState.mode === 'class' && reportState.currentClassData) {
      document.title = 'Bao_cao_Lop_' + reportState.currentClassData.classCode.replace(/[^a-zA-Z0-9_-]/g, '_');
    } else if (reportState.mode === 'time' && reportState.currentTimeData) {
      document.title = 'Bao_cao_Thoi_gian_' + reportState.currentTimeData.periodLabel.replace(/[^a-zA-Z0-9_-]/g, '_');
    }

    const scrollableReportCharts = [
      { id: 'reportCsvcScrollInner', chartKey: 'csvcLocation' },
      { id: 'timeGvComparisonScrollInner', chartKey: 'timeGvAnalytics' },
      { id: 'timeLocationScrollInner', chartKey: 'timeLocation' }
    ];
    scrollableReportCharts.forEach(item => {
      const inner = document.getElementById(item.id);
      if (!inner) return;
      inner.dataset.origWidth = inner.style.width || '';
      inner.style.width = '100%';
      const chartInst = reportCharts[item.chartKey];
      if (chartInst && typeof chartInst.resize === 'function') {
        try {
          chartInst.resize();
          chartInst.update('none');
        } catch (e) { }
      }
    });

    screenRep.querySelectorAll('canvas').forEach(canvas => {
      if (!canvas || !canvas.parentNode || canvas.width === 0 || canvas.height === 0) return;
      if (canvas.offsetParent === null) return;
      try {
        const dataUrl = canvas.toDataURL('image/png', 1.0);
        const img = document.createElement('img');
        img.className = 'report-print-chart-img';
        img.src = dataUrl;
        img.alt = canvas.id || 'Biểu đồ báo cáo';
        img.style.width = '100%';
        img.style.height = 'auto';
        img.style.display = 'block';
        canvas.dataset.origDisplay = canvas.style.display || '';
        canvas.style.display = 'none';
        if (canvas.parentNode.style && canvas.parentNode.dataset.origHeight === undefined) {
          canvas.parentNode.dataset.origHeight = canvas.parentNode.style.height || '';
          canvas.parentNode.style.height = 'auto';
        }
        canvas.parentNode.insertBefore(img, canvas.nextSibling);
      } catch (e) { }
    });
  }
  window.prepareReportForPrint = prepareReportForPrint;

  function restoreReportAfterPrint() {
    if (!isPrintPrepared) return;
    isPrintPrepared = false;
    document.body.classList.remove('report-printing-active');
    if (origDocumentTitle) {
      document.title = origDocumentTitle;
      origDocumentTitle = '';
    }

    const screenRep = document.getElementById('screenGeneralReport');
    if (screenRep) {
      screenRep.querySelectorAll('.report-print-chart-img').forEach(img => {
        if (img.parentNode) img.parentNode.removeChild(img);
      });
      screenRep.querySelectorAll('canvas[data-orig-display]').forEach(canvas => {
        canvas.style.display = canvas.dataset.origDisplay || '';
        delete canvas.dataset.origDisplay;
        if (canvas.parentNode && canvas.parentNode.dataset && canvas.parentNode.dataset.origHeight !== undefined) {
          canvas.parentNode.style.height = canvas.parentNode.dataset.origHeight;
          delete canvas.parentNode.dataset.origHeight;
        }
      });
    }

    [
      { id: 'reportCsvcScrollInner', chartKey: 'csvcLocation' },
      { id: 'timeGvComparisonScrollInner', chartKey: 'timeGvAnalytics' },
      { id: 'timeLocationScrollInner', chartKey: 'timeLocation' }
    ].forEach(item => {
      const inner = document.getElementById(item.id);
      const chartInst = reportCharts[item.chartKey];
      if (inner && inner.dataset.origWidth !== undefined) {
        inner.style.width = inner.dataset.origWidth;
        delete inner.dataset.origWidth;
        if (chartInst && typeof chartInst.resize === 'function') {
          try {
            chartInst.resize();
            chartInst.update('none');
          } catch (e) { }
        }
      }
    });
  }
  window.restoreReportAfterPrint = restoreReportAfterPrint;

  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('beforeprint', prepareReportForPrint);
    window.addEventListener('afterprint', restoreReportAfterPrint);
  }

  function exportReportToPdf() {
    prepareReportForPrint();
    try {
      window.print();
    } finally {
      setTimeout(restoreReportAfterPrint, 300);
    }
  }

  // --- EXPORT 3: CSV FALLBACK ---
  function exportReportToCsv() {
    if (reportState.mode === 'time') {
      const td = reportState.currentTimeData;
      if (!td || !td.periodsTrend) return;
      let csv = 'STT,Ky Bao Cao,So Chuong Trinh,So Lop,HV Thuc Te,HV Ke Hoach,Ti Le Tham Du (%),So Phieu,Ty Le Phan Hoi (%),Diem NDDT,Diem PPHT,Diem CSVC,Diem GV,Diem DGC\n';
      td.periodsTrend.forEach((p, idx) => {
        csv += (idx + 1) + ',"' + p.label + '",' + (p.metrics.programsCount || 0) + ',' + p.metrics.classesCount + ',' + p.metrics.hvThucTe + ',' + p.metrics.hvKh + ',' + p.metrics.completionRate.toFixed(1) + '%,' + p.metrics.votes + ',' + p.metrics.responseRate.toFixed(1) + '%,' +
          (p.metrics.nddt.score || '') + ',' + (p.metrics.ppht.score || '') + ',' + (p.metrics.csvc.score || '') + ',' + (p.metrics.gv.score || '') + ',' + (p.metrics.dgc.score || '') + '\n';
      });
      downloadCsvFile(csv, 'Bao_cao_thoi_gian_' + td.periodLabel.replace(/[^a-zA-Z0-9]/g, '_') + '.csv');
    } else if (reportState.mode === 'class') {
      const d = reportState.currentClassData;
      if (!d) return;
      const csv = 'Ma Lop,Chuong Trinh,Hinh Thuc,Dia Diem,HV Thuc Te,So Phieu,Diem TB NDDT,Diem TB PPHT,Diem TB CSVC\n' +
        '"' + d.classCode + '","' + d.className + '","' + d.format + '","' + d.location + '",' + d.hvThucTe + ',' + d.votes + ',' +
        (d.nddt ? (d.nddt.score || d.nddt.diem_tb || 0).toFixed(2) : '0') + ',' +
        (d.ppht ? (d.ppht.score || d.ppht.diem_tb || 0).toFixed(2) : '0') + ',' +
        (d.csvc ? (d.csvc.score || d.csvc.diem_tb || 0).toFixed(2) : '0');
      downloadCsvFile(csv, 'Bao_cao_lop_' + d.classCode.replace(/[^a-zA-Z0-9]/g, '_') + '.csv');
    } else {
      const p = reportState.currentProgramData;
      if (!p) return;
      let csv = 'STT,Ma Lop,Hinh Thuc,Thoi Gian,Dia Diem,HV Ke Hoach,HV Thuc Te,So Phieu,Ty Le Phan Hoi\n';
      p.classes.forEach((c, idx) => {
        csv += (idx + 1) + ',"' + c.classCode + '","' + c.format + '","' + c.startDate + '","' + c.location + '",' + (c.hvKh || 0) + ',' + c.hvThucTe + ',' + c.votes + ',' + c.responseRate.toFixed(1) + '%\n';
      });
      downloadCsvFile(csv, 'Bao_cao_chuong_trinh_' + p.programCode.replace(/[^a-zA-Z0-9]/g, '_') + '.csv');
    }
  }

  function downloadCsvFile(csvContent, filename) {
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // End of General Report Module

  // Window exports for general report & data sync
  window.setupGeneralReportModule = setupGeneralReportModule;
  window.loadClassReport = loadClassReport;
  window.loadProgramReport = loadProgramReport;
  window.getDetailedProgramReport = getDetailedProgramReport;
  window.getDetailedClassReport = getDetailedClassReport;
  window.findClassesForProgram = findClassesForProgram;
  window.getAllReportClassList = getAllReportClassList;
  window.getAllReportProgramList = getAllReportProgramList;
  window.renderReportCsvcSection = renderReportCsvcSection;
  window.renderExecutiveNddtSection = renderExecutiveNddtSection;
  window.renderExecutivePphtSection = renderExecutivePphtSection;
  window.renderReportGvSection = renderReportGvSection;
  window.renderReportDgcSection = renderReportDgcSection;
  window.parseCsvToClasses = parseCsvToClasses;
  window.parseGvCsvContent = parseGvCsvContent;
  window.parseCsvToNddtItems = parseCsvToNddtItems;
  window.parseCsvToPphtdtItems = parseCsvToPphtdtItems;
  window.parseCsvToCsvcItems = parseCsvToCsvcItems;
  window.parseDgcCsvToObjects = parseDgcCsvToObjects;
  window.normalizeAllModuleData = normalizeAllModuleData;

  function closeSheetUrlModal() {
    window.closeSheetModal();
  }
});


