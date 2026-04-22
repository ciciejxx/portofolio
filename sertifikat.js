// ================================================
// DATA SERTIFIKAT — Daftar semua file PDF
// Tambahkan file baru cukup dengan menambah nama file ke array ini
// ================================================
const certificateFiles = [
  "AI Praktis untuk Produktivitas 2025.pdf",
  "Belajar Back-End Pemula dengan JavaScript 2025.pdf",
  "Belajar Back-End Pemula dengan JavaScript 2026.pdf",
  "Belajar Dasar AI 2026.pdf",
  "Belajar Dasar Cloud dan Gen AI di AWS 2026.pdf",
  "Belajar Dasar Data Science 2026.pdf",
  "Belajar Dasar Git dengan GitHub 2025(1).pdf",
  "Belajar Dasar Git dengan GitHub 2025.pdf",
  "Belajar Dasar Pemrograman JavaScript 2025.pdf",
  "Belajar Dasar Pemrograman JavaScript 2026.pdf",
  "Belajar Dasar Pemrograman Web 2026.pdf",
  "Belajar Dasar Structured Query Language (SQL) 2026.pdf",
  "Belajar Fundamental Front-End Web Development 2025.pdf",
  "Belajar Machine Learning untuk Pemula 2026.pdf",
  "Belajar Membuat Aplikasi Web dengan React 2026.pdf",
  "Belajar Membuat Front-End Web untuk Pemula 2026.pdf",
  "Belajar Penggunaan Generative AI 2025.pdf",
  "Memulai Dasar Pemrograman untuk Menjadi Pengembang Software 2025.pdf",
  "Memulai Dasar Pemrograman untuk Menjadi Pengembang Software 2026.pdf",
  "Memulai Pemrograman dengan Python 2026.pdf",
  "Pengenalan ke Logika Pemrograman (Programming Logic 101) 2025.pdf",
  "Pengenalan ke Logika Pemrograman (Programming Logic 101) 2026.pdf",
  "belajar dasar pemograman web 2025.pdf"
];

// ================================================
// HELPER — Ambil judul rapi dari nama file
// ================================================
function getTitle(filename) {
  // Hapus ekstensi .pdf
  let name = filename.replace(/\.pdf$/i, '');
  // Hapus duplikat marker seperti (1)
  name = name.replace(/\(\d+\)$/, '').trim();
  return name;
}

// Ambil tahun dari nama file (4 digit terakhir)
function getYear(filename) {
  const match = filename.match(/(\d{4})/);
  return match ? match[1] : '';
}

// Pilih icon SVG berdasarkan kategori sertifikat
function getIcon(title) {
  const t = title.toLowerCase();
  if (t.includes('ai') || t.includes('machine learning'))
    return '<svg viewBox="0 0 24 24"><path d="M12 2a2 2 0 012 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 017 7h1a1 1 0 110 2h-1.07A7.001 7.001 0 0113 22h-2a7.001 7.001 0 01-6.93-6H3a1 1 0 110-2h1a7 7 0 017-7h1V5.73A2.002 2.002 0 0112 2zm0 7a5 5 0 00-5 5 5 5 0 005 5h0a5 5 0 005-5 5 5 0 00-5-5zm-1.5 3a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm3 0a1.5 1.5 0 110 3 1.5 1.5 0 010-3z"/></svg>';
  if (t.includes('python'))
    return '<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-6h2v6zm4 0h-2v-6h2v6zm-3-8a1.5 1.5 0 110-3 1.5 1.5 0 010 3z"/></svg>';
  if (t.includes('javascript') || t.includes('react'))
    return '<svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>';
  if (t.includes('front-end') || t.includes('web'))
    return '<svg viewBox="0 0 24 24"><path d="M3 3h18a2 2 0 012 2v14a2 2 0 01-2 2H3a2 2 0 01-2-2V5a2 2 0 012-2zm0 2v4h18V5H3zm0 6v8h18v-8H3zm2 2h4v4H5v-4z"/></svg>';
  if (t.includes('git') || t.includes('github'))
    return '<svg viewBox="0 0 24 24"><path d="M12 2A10 10 0 002 12a10 10 0 006.84 9.49c.5.09.68-.22.68-.48v-1.7C6.73 19.91 6.14 18 6.14 18a2.69 2.69 0 00-1.13-1.49c-.92-.63.07-.62.07-.62a2.13 2.13 0 011.56 1.05 2.16 2.16 0 002.95.84 2.17 2.17 0 01.64-1.36c-2.22-.25-4.56-1.11-4.56-4.94a3.87 3.87 0 011.03-2.68 3.6 3.6 0 01.1-2.65s.84-.27 2.75 1.02a9.47 9.47 0 015 0c1.91-1.29 2.75-1.02 2.75-1.02a3.6 3.6 0 01.1 2.65 3.87 3.87 0 011.03 2.68c0 3.84-2.34 4.69-4.57 4.93a2.43 2.43 0 01.69 1.89v2.8c0 .27.18.58.69.48A10 10 0 0022 12 10 10 0 0012 2z"/></svg>';
  if (t.includes('cloud') || t.includes('aws'))
    return '<svg viewBox="0 0 24 24"><path d="M19.35 10.04A7.49 7.49 0 0012 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 000 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z"/></svg>';
  if (t.includes('data') || t.includes('sql'))
    return '<svg viewBox="0 0 24 24"><path d="M12 3C7.58 3 4 4.79 4 7v10c0 2.21 3.58 4 8 4s8-1.79 8-4V7c0-2.21-3.58-4-8-4zm0 2c3.87 0 6 1.5 6 2s-2.13 2-6 2-6-1.5-6-2 2.13-2 6-2zM6 17V14.77c1.61.77 3.72 1.23 6 1.23s4.39-.46 6-1.23V17c0 .5-2.13 2-6 2s-6-1.5-6-2z"/></svg>';
  if (t.includes('logika') || t.includes('pemrograman') || t.includes('software'))
    return '<svg viewBox="0 0 24 24"><path d="M8 3a2 2 0 00-2 2v4a2 2 0 01-2 2 2 2 0 012 2v4a2 2 0 002 2M16 3a2 2 0 012 2v4a2 2 0 002 2 2 2 0 00-2 2v4a2 2 0 01-2 2"/></svg>';
  // Default icon — dokumen
  return '<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zm4 18H6V4h7v5h5v11zM9 13h6v2H9v-2zm0 4h6v2H9v-2z"/></svg>';
}

// ================================================
// DOM Elements
// ================================================
const grid = document.getElementById('certificate-grid');
const modal = document.getElementById('pdf-modal');
const modalViewer = document.getElementById('pdf-viewer');
const modalTitle = document.getElementById('modal-title');
const modalOpenBtn = document.getElementById('modal-open-btn');
const closeBtn = document.getElementById('close-modal');
const certCount = document.getElementById('cert-count');

// ================================================
// Render Semua Sertifikat
// ================================================
function renderCertificates() {
  if (!grid) return;

  // Update count badge
  if (certCount) {
    certCount.textContent = `📜 ${certificateFiles.length} Sertifikat`;
  }

  grid.innerHTML = '';

  certificateFiles.forEach((filename, index) => {
    const title = getTitle(filename);
    const year = getYear(filename);
    const icon = getIcon(title);
    const filePath = 'certificates/' + encodeURIComponent(filename);

    const card = document.createElement('div');
    card.className = 'cert-card';
    card.id = `cert-${index}`;

    card.innerHTML = `
      <div class="cert-top">
        <div class="cert-icon">${icon}</div>
        <div class="cert-info">
          <h3>${title}</h3>
          ${year ? `<span class="cert-year">${year}</span>` : ''}
        </div>
      </div>
      <div class="cert-actions">
        <button class="btn btn-primary" onclick="viewDetail('${filePath}', '${title.replace(/'/g, "\\'")}')">
          👁 View
        </button>
        <a href="${filePath}" download class="btn btn-download">
          ⬇ Download
        </a>
      </div>
    `;

    grid.appendChild(card);
  });
}

// ================================================
// Modal — View Detail
// ================================================
window.viewDetail = function (filePath, title) {
  if (!modal || !modalViewer) return;

  modalViewer.src = filePath;
  if (modalTitle) modalTitle.textContent = title;
  if (modalOpenBtn) modalOpenBtn.href = filePath;

  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';
};

function closeModal() {
  if (!modal || !modalViewer) return;
  modal.style.display = 'none';
  modalViewer.src = '';
  document.body.style.overflow = 'auto';
}

// Close button
if (closeBtn) closeBtn.onclick = closeModal;

// Close on overlay click
const overlay = document.querySelector('.modal-overlay');
if (overlay) overlay.onclick = closeModal;

// Close on Escape key
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeModal();
});

// ================================================
// Init
// ================================================
document.addEventListener('DOMContentLoaded', renderCertificates);
