// Materi Modul 2
window.MODULE_CONTENTS = window.MODULE_CONTENTS || {};
window.MODULE_CONTENTS[2] = String.raw`
<section id="modul-2" class="module-section space-y-8">
  <div class="border-b border-espresso-200 dark:border-espresso-800 pb-6">
    <span class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-amberwarm-100 text-amberwarm-700 dark:bg-amber-900/40 dark:text-amber-300 mb-3">MODUL 2 • PERTEMUAN 2 &amp; 3</span>
    <h2 class="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-espresso-900 dark:text-white leading-tight">Statistika Deskriptif: Distribusi Frekuensi &amp; Penyajian Grafik</h2>
    <p class="mt-3 text-espresso-600 dark:text-espresso-300 leading-relaxed">Mengelompokkan data mentah yang banyak menjadi tabel distribusi frekuensi yang rapi serta menyajikannya dalam bentuk Histogram, Poligon, Diagram Lingkaran, dan Ogive.</p>
  </div>

  <!-- 2.1 Cara Menyusun -->
  <div class="bg-white dark:bg-espresso-900 rounded-2xl p-4 sm:p-6 lg:p-8 border border-espresso-200 dark:border-espresso-800 shadow-sm space-y-4">
    <h3 class="font-serif text-xl font-bold text-espresso-900 dark:text-amber-400">2.1 Langkah Sistematis Menyusun Tabel Distribusi Frekuensi</h3>
    <ol class="list-decimal pl-5 space-y-2 text-sm leading-relaxed">
      <li><strong>Urutkan data</strong> dari nilai terkecil hingga terbesar agar mudah mengamati sebaran.</li>
      <li><strong>Tentukan Rentang (Range):</strong> $R = X_{\max} - X_{\min}$.</li>
      <li><strong>Tentukan Banyak Kelas Interval ($k$):</strong> Bisa memilih $5 - 20$ kelas, atau secara baku menggunakan <strong>Aturan Sturges</strong>:
        $$k = 1 + 3,3 \log n$$
      </li>
      <li><strong>Tentukan Panjang Kelas Interval ($p$):</strong> $p = \frac{R}{k}$ (dibulatkan ke atas agar seluruh data tercakup).</li>
      <li><strong>Pilih Ujung Bawah Kelas Pertama:</strong> Ambil data terkecil ($X_{\min}$), atau bilangan lebih kecil dari $X_{\min}$ dengan selisih kurang dari panjang kelas $p$.</li>
    </ol>

    <div class="grid sm:grid-cols-2 gap-3 pt-2 text-sm">
      <div class="p-3.5 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800">
        <strong>Ujung/Tepi Bawah ($TB$) &amp; Atas ($TA$):</strong> Bilangan paling kiri dan kanan pada penulisan interval kelas (misal pada 16–18: $TB=16, TA=18$).
      </div>
      <div class="p-3.5 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800">
        <strong>Batas Bawah &amp; Batas Atas (Nilai Nyata):</strong> $\text{Batas Bawah} = TB - 0,5$ dan $\text{Batas Atas} = TA + 0,5$ (untuk data bilangan bulat).
      </div>
      <div class="p-3.5 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800">
        <strong>Titik Tengah ($x_i$):</strong> $x_i = \frac{TB + TA}{2}$ (mewakili seluruh data dalam kelas tersebut).
      </div>
      <div class="p-3.5 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800">
        <strong>Panjang Kelas ($p$):</strong> Selisih ujung bawah dua kelas berurutan ($TB_{i+1} - TB_i$) atau $\text{Batas Atas} - \text{Batas Bawah}$.
      </div>
    </div>
  </div>

  <!-- 2.2 Tabel Frekuensi n=36 -->
  <div class="bg-white dark:bg-espresso-900 rounded-2xl p-4 sm:p-6 lg:p-8 border border-espresso-200 dark:border-espresso-800 shadow-sm space-y-4">
    <h3 class="font-serif text-xl font-bold text-espresso-900 dark:text-amber-400">2.2 Contoh Lengkap: Distribusi Frekuensi, Relatif &amp; Kumulatif ($n = 36$)</h3>
    <p class="text-sm leading-relaxed">Dari data $n = 36$ (rentang 16 s.d. 33), dengan Aturan Sturges $k = 1 + 3,3 \log(36) \approx 6,13 \rightarrow 6$ kelas dan $p = 3$, diperoleh tabel lengkap berikut:</p>
    <div class="overflow-x-auto rounded-xl border border-espresso-200 dark:border-espresso-800">
      <table class="stat-table">
        <thead>
          <tr>
            <th>Interval Kelas</th>
            <th>Batas Nyata</th>
            <th>Titik Tengah ($x_i$)</th>
            <th>Frekuensi ($f_i$)</th>
            <th>Frek. Relatif (%)</th>
            <th>$f_{\text{kum}}$ Kurang Dari</th>
            <th>$f_{\text{kum}}$ Lebih Dari</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>16 – 18</td><td>15,5 – 18,5</td><td>17</td><td>2</td><td>5,56%</td><td>$&lt; 18,5 \rightarrow 2$</td><td>$\ge 15,5 \rightarrow 36$</td></tr>
          <tr><td>19 – 21</td><td>18,5 – 21,5</td><td>20</td><td>6</td><td>16,67%</td><td>$&lt; 21,5 \rightarrow 8$</td><td>$\ge 18,5 \rightarrow 34$</td></tr>
          <tr><td>22 – 24</td><td>21,5 – 24,5</td><td>23</td><td>7</td><td>19,44%</td><td>$&lt; 24,5 \rightarrow 15$</td><td>$\ge 21,5 \rightarrow 28$</td></tr>
          <tr><td>25 – 27</td><td>24,5 – 27,5</td><td>26</td><td>11</td><td>30,56%</td><td>$&lt; 27,5 \rightarrow 26$</td><td>$\ge 24,5 \rightarrow 21$</td></tr>
          <tr><td>28 – 30</td><td>27,5 – 30,5</td><td>29</td><td>6</td><td>16,67%</td><td>$&lt; 30,5 \rightarrow 32$</td><td>$\ge 27,5 \rightarrow 10$</td></tr>
          <tr><td>31 – 33</td><td>30,5 – 33,5</td><td>32</td><td>4</td><td>11,11%</td><td>$&lt; 33,5 \rightarrow 36$</td><td>$\ge 30,5 \rightarrow 4$</td></tr>
          <tr class="total-row"><td colspan="3">Jumlah ($\Sigma$)</td><td>36</td><td>100,00%</td><td>($&lt; 15,5 \rightarrow 0$)</td><td>($\ge 33,5 \rightarrow 0$)</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <!-- 2.3 Visualisasi SVG Interaktif -->
  <div class="bg-white dark:bg-espresso-900 rounded-2xl p-4 sm:p-6 lg:p-8 border border-espresso-200 dark:border-espresso-800 shadow-sm space-y-5">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <h3 class="font-serif text-xl font-bold text-espresso-900 dark:text-amber-400">2.3 Visualisasi Grafik Interaktif ($n = 50$)</h3>
        <p class="text-xs text-espresso-500 dark:text-espresso-400 mt-1">Data: 13–15 (6), 16–18 (15), 19–21 (7), 22–24 (7), 25–27 (11), 28–30 (4).</p>
      </div>
      <div class="flex flex-wrap gap-2">
        <button onclick="renderMod2Chart('histogram')" id="btn-m2-histogram" class="m2-tab px-3 py-1.5 rounded-lg text-xs font-semibold bg-amberwarm-600 text-white">Histogram</button>
        <button onclick="renderMod2Chart('poligon')" id="btn-m2-poligon" class="m2-tab px-3 py-1.5 rounded-lg text-xs font-semibold bg-espresso-100 dark:bg-espresso-800 text-espresso-700 dark:text-espresso-200">Poligon</button>
        <button onclick="renderMod2Chart('ogive')" id="btn-m2-ogive" class="m2-tab px-3 py-1.5 rounded-lg text-xs font-semibold bg-espresso-100 dark:bg-espresso-800 text-espresso-700 dark:text-espresso-200">Ogive (+ &amp; −)</button>
      </div>
    </div>
    <div id="mod2ChartContainer" class="w-full overflow-x-auto bg-espresso-50 dark:bg-espresso-950 rounded-xl p-4 border border-espresso-200 dark:border-espresso-800"></div>
    <p id="mod2ChartCaption" class="text-xs text-espresso-600 dark:text-espresso-400 italic"></p>

    <div class="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border-l-4 border-emerald-600 text-sm space-y-1">
      <strong class="text-emerald-800 dark:text-emerald-300">Panduan Praktis Microsoft Excel:</strong>
      <p>• <strong>Logaritma Sturges:</strong> <code>=1 + 3.3*LOG10(36)</code> &nbsp;|&nbsp; <strong>Frekuensi Relatif:</strong> <code>=B2/$B$8</code> lalu format <em>Percentage</em>.</p>
      <p>• <strong>Grafik:</strong> Blok tabel frekuensi $\rightarrow$ menu <em>Insert</em> $\rightarrow$ pilih <em>Column</em> (Histogram, atur <em>Gap Width = 0%</em>), <em>Line</em> (Poligon &amp; Ogive), atau <em>Pie</em> (Diagram Lingkaran).</p>
    </div>
  </div>

  <div class="module-footer" data-module="2"></div>
</section>
`;
