// Materi Modul 9
window.MODULE_CONTENTS = window.MODULE_CONTENTS || {};
window.MODULE_CONTENTS[9] = String.raw`
<section id="modul-9" class="module-section space-y-8">
  <div class="border-b border-espresso-200 dark:border-espresso-800 pb-6">
    <span class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-amberwarm-100 text-amberwarm-700 dark:bg-amber-900/40 dark:text-amber-300 mb-3">MODUL 9 • RINGKASAN &amp; EVALUASI</span>
    <h2 class="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-espresso-900 dark:text-white leading-tight">Bank Rumus Lengkap &amp; Kuis Latihan Interaktif</h2>
    <p class="mt-3 text-espresso-600 dark:text-espresso-300 leading-relaxed">Kompilasi seluruh rumus inti Statistika Dasar siap hafal beserta kuis 10 soal pilihan ganda dengan pembahasan otomatis.</p>
  </div>

  <!-- 9.1 Bank Rumus -->
  <div class="bg-white dark:bg-espresso-900 rounded-2xl p-4 sm:p-6 lg:p-8 border border-espresso-200 dark:border-espresso-800 shadow-sm space-y-4">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <h3 class="font-serif text-xl font-bold text-espresso-900 dark:text-amber-400">9.1 Bank Rumus Statistika Dasar</h3>
      <div class="flex flex-wrap gap-1.5" id="formulaFilters">
        <button onclick="filterFormulas('all')" class="f-btn px-2.5 py-1 rounded-lg text-xs font-semibold bg-amberwarm-600 text-white">Semua</button>
        <button onclick="filterFormulas('deskriptif')" class="f-btn px-2.5 py-1 rounded-lg text-xs font-semibold bg-espresso-100 dark:bg-espresso-800">Deskriptif</button>
        <button onclick="filterFormulas('zscore')" class="f-btn px-2.5 py-1 rounded-lg text-xs font-semibold bg-espresso-100 dark:bg-espresso-800">Z-Score</button>
        <button onclick="filterFormulas('probabilitas')" class="f-btn px-2.5 py-1 rounded-lg text-xs font-semibold bg-espresso-100 dark:bg-espresso-800">Probabilitas</button>
        <button onclick="filterFormulas('regresi')" class="f-btn px-2.5 py-1 rounded-lg text-xs font-semibold bg-espresso-100 dark:bg-espresso-800">Regresi &amp; Korelasi</button>
        <button onclick="filterFormulas('inferensial')" class="f-btn px-2.5 py-1 rounded-lg text-xs font-semibold bg-espresso-100 dark:bg-espresso-800">Inferensial</button>
      </div>
    </div>
    <div class="overflow-x-auto rounded-xl border border-espresso-200 dark:border-espresso-800">
      <table class="stat-table" id="formulaTable">
        <thead><tr><th>Kategori</th><th>Nama Rumus</th><th>Formula Matematis</th><th>Kegunaan</th></tr></thead>
        <tbody id="formulaBody"></tbody>
      </table>
    </div>
    <div class="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border-l-4 border-amberwarm-600 text-sm space-y-1">
      <strong>Checklist Anti-Salah Ujian:</strong>
      <p>1) Cek apakah data <strong>Sampel</strong> (pembagi $n-1$) atau <strong>Populasi</strong> (pembagi $n$). 2) Hitung ulang baris total $\sum X, \sum Y, \sum X^2, \sum Y^2, \sum XY$ dua kali pada soal regresi/korelasi. 3) Selalu cek jenis Tabel Z (kumulatif kiri vs dari nol) sebelum menghitung luas.</p>
    </div>
  </div>

  <!-- 9.2 Kuis Interaktif -->
  <div class="bg-white dark:bg-espresso-900 rounded-2xl p-4 sm:p-6 lg:p-8 border border-espresso-200 dark:border-espresso-800 shadow-sm space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <h3 class="font-serif text-xl font-bold text-espresso-900 dark:text-amber-400">9.2 Kuis Latihan Interaktif (10 Soal)</h3>
      <button onclick="resetQuiz()" class="px-3 py-1.5 text-xs font-semibold rounded-lg bg-espresso-100 dark:bg-espresso-800 hover:bg-espresso-200 dark:hover:bg-espresso-700">Ulangi Kuis</button>
    </div>
    <div id="quizContainer" class="space-y-6"></div>
    <div class="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-espresso-200 dark:border-espresso-800">
      <button onclick="gradeQuiz()" class="w-full sm:w-auto px-6 py-3 rounded-xl bg-amberwarm-600 hover:bg-amberwarm-700 text-white font-bold shadow transition">Periksa Jawaban &amp; Lihat Skor</button>
      <div id="quizScoreBox" class="hidden text-lg font-bold text-amberwarm-700 dark:text-amber-400"></div>
    </div>
  </div>

  <div class="module-footer" data-module="9"></div>
</section>
`;
