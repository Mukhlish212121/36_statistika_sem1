// =========================================================================
// LOGIKA UTAMA APLIKASI: RENDER MODUL, NAVIGASI, PROGRESS, TEMA, PENCARIAN
// =========================================================================

let currentModule = 1;
let completedModules = JSON.parse(localStorage.getItem('stat_completed') || '[]');

function renderKaTeX(el = document.body) {
  if (window.renderMathInElement) {
    renderMathInElement(el, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ],
      throwOnError: false
    });
  }
}

function mountModules() {
  const container = document.getElementById('moduleContainer');
  if (!container || !window.MODULE_CONTENTS) return;
  container.innerHTML = modules
    .map(m => window.MODULE_CONTENTS[m.id] || '')
    .join('\n');
}

function buildSidebar() {
  const nav = document.getElementById('moduleNav');
  nav.innerHTML = modules.map(m => {
    const isDone = completedModules.includes(m.id);
    const isActive = currentModule === m.id;
    return `
      <button onclick="switchModule(${m.id})" class="w-full text-left px-3.5 py-2.5 rounded-xl flex items-center gap-3 transition text-sm ${
        isActive
          ? 'bg-amberwarm-600 text-white font-semibold shadow-sm'
          : 'text-espresso-700 dark:text-espresso-200 hover:bg-espresso-100 dark:hover:bg-espresso-800'
      }">
        <span class="w-6 h-6 shrink-0 rounded-full flex items-center justify-center text-xs font-bold ${
          isDone
            ? (isActive ? 'bg-white text-amberwarm-700' : 'bg-emerald-500 text-white')
            : (isActive ? 'bg-amberwarm-700 text-white' : 'bg-espresso-200 dark:bg-espresso-800 text-espresso-700 dark:text-espresso-300')
        }">${isDone ? '✓' : m.id}</span>
        <span class="truncate">${m.title}</span>
      </button>
    `;
  }).join('');

  const pct = Math.round((completedModules.length / modules.length) * 100);
  document.getElementById('progressText').textContent = `${completedModules.length} / ${modules.length} Modul (${pct}%)`;
  document.getElementById('progressBar').style.width = `${pct}%`;
}

function buildFooters() {
  document.querySelectorAll('.module-footer').forEach(el => {
    const id = parseInt(el.dataset.module);
    const isDone = completedModules.includes(id);
    el.innerHTML = `
      <div class="pt-6 mt-8 border-t border-espresso-200 dark:border-espresso-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <button onclick="toggleComplete(${id})" class="w-full sm:w-auto px-4 py-2.5 rounded-xl text-sm font-semibold border transition flex items-center justify-center gap-2 ${
          isDone
            ? 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700'
            : 'bg-white dark:bg-espresso-900 text-espresso-800 dark:text-espresso-100 border-espresso-300 dark:border-espresso-700 hover:bg-espresso-100 dark:hover:bg-espresso-800'
        }">
          <span>${isDone ? '✓ Modul Selesai Dipelajari' : 'Tandai Modul Selesai'}</span>
        </button>
        <div class="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
          ${id > 1 ? `<button onclick="switchModule(${id - 1})" class="px-4 py-2.5 rounded-xl text-sm font-semibold bg-espresso-100 dark:bg-espresso-800 hover:bg-espresso-200 dark:hover:bg-espresso-700 transition">← Sebelumnya</button>` : '<span></span>'}
          ${id < modules.length ? `<button onclick="switchModule(${id + 1})" class="px-4 py-2.5 rounded-xl text-sm font-semibold bg-amberwarm-600 text-white hover:bg-amberwarm-700 transition">Selanjutnya →</button>` : ''}
        </div>
      </div>
    `;
  });
}

function updateMobileBars() {
  const mod = modules.find(m => m.id === currentModule);
  const label = document.getElementById('mobileModuleLabel');
  if (label && mod) {
    label.textContent = `Modul ${mod.id}/${modules.length} • ${mod.title}`;
  }

  const prevBtn = document.getElementById('mobilePrevBtn');
  const nextBtn = document.getElementById('mobileNextBtn');
  const completeBtn = document.getElementById('mobileCompleteBtn');
  if (prevBtn) prevBtn.disabled = currentModule <= 1;
  if (nextBtn) nextBtn.disabled = currentModule >= modules.length;
  if (completeBtn) {
    const isDone = completedModules.includes(currentModule);
    completeBtn.textContent = isDone ? '✓ Selesai' : 'Tandai Selesai';
    completeBtn.className = `flex-1 max-w-[11rem] px-3 py-2.5 rounded-xl text-xs font-semibold border transition active:scale-95 truncate ${
      isDone
        ? 'bg-emerald-600 text-white border-emerald-600'
        : 'bg-white dark:bg-espresso-900 text-espresso-800 dark:text-espresso-100 border-espresso-300 dark:border-espresso-700'
    }`;
  }
}

function navigateRelative(delta) {
  const nextId = currentModule + delta;
  if (nextId >= 1 && nextId <= modules.length) {
    switchModule(nextId);
  }
}

function switchModule(id) {
  currentModule = id;
  document.querySelectorAll('.module-section').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(`modul-${id}`);
  if (target) {
    target.classList.add('active');
    renderKaTeX(target);
  }
  buildSidebar();
  updateMobileBars();
  closeMobileMenu();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleComplete(id) {
  if (completedModules.includes(id)) {
    completedModules = completedModules.filter(x => x !== id);
  } else {
    completedModules.push(id);
  }
  localStorage.setItem('stat_completed', JSON.stringify(completedModules));
  buildSidebar();
  buildFooters();
  updateMobileBars();
}

function toggleDetail(id) {
  const el = document.getElementById(id);
  el.classList.toggle('hidden');
  if (!el.classList.contains('hidden')) renderKaTeX(el);
}

// Mobile drawer
const sidebar = document.getElementById('sidebar');
const backdrop = document.getElementById('sidebarBackdrop');
document.getElementById('mobileMenuBtn').addEventListener('click', () => {
  sidebar.classList.remove('-translate-x-full');
  backdrop.classList.remove('hidden');
  document.body.classList.add('overflow-hidden');
});
function closeMobileMenu() {
  sidebar.classList.add('-translate-x-full');
  backdrop.classList.add('hidden');
  document.body.classList.remove('overflow-hidden');
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMobileMenu();
});

// Theme toggle
function applyTheme(theme) {
  if (theme === 'dark') document.documentElement.classList.add('dark');
  else document.documentElement.classList.remove('dark');
  localStorage.setItem('stat_theme', theme);
}
const savedTheme = localStorage.getItem('stat_theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
applyTheme(savedTheme);
['themeToggleDesktop', 'themeToggleMobile'].forEach(id => {
  document.getElementById(id).addEventListener('click', () => {
    applyTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark');
  });
});

// Search
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
searchInput.addEventListener('input', e => {
  const q = e.target.value.trim().toLowerCase();
  if (!q) { searchResults.classList.add('hidden'); return; }
  const matches = modules.filter(m => m.title.toLowerCase().includes(q) || m.keywords.includes(q));
  if (!matches.length) {
    searchResults.innerHTML = `<div class="p-3 text-xs text-espresso-500">Tidak ditemukan hasil untuk "${q}".</div>`;
  } else {
    searchResults.innerHTML = matches.map(m => `
      <button onclick="switchModule(${m.id}); searchResults.classList.add('hidden'); searchInput.value='';" class="w-full text-left p-3 hover:bg-espresso-50 dark:hover:bg-espresso-800 transition">
        <div class="text-xs font-bold text-amberwarm-600 dark:text-amber-400">Modul ${m.id}</div>
        <div class="text-sm font-medium">${m.title}</div>
      </button>
    `).join('');
  }
  searchResults.classList.remove('hidden');
});
document.addEventListener('click', e => {
  if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
    searchResults.classList.add('hidden');
  }
});

// Back to top visibility
window.addEventListener('scroll', () => {
  const btn = document.getElementById('backToTop');
  if (window.scrollY > 300) {
    btn.classList.remove('opacity-0', 'pointer-events-none');
  } else {
    btn.classList.add('opacity-0', 'pointer-events-none');
  }
});

// =========================================================================
// INISIALISASI SAAT HALAMAN DIMUAT
// =========================================================================
window.addEventListener('DOMContentLoaded', () => {
  mountModules();
  buildSidebar();
  buildFooters();
  updateMobileBars();
  renderMod2Chart('histogram');
  calcZ();
  updateNormalSim();
  updateRegChart();
  updateTestMatrix();
  filterFormulas('all');
  buildQuiz();
  setTimeout(() => renderKaTeX(document.body), 150);
});
