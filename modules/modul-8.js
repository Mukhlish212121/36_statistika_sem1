// Materi Modul 8
window.MODULE_CONTENTS = window.MODULE_CONTENTS || {};
window.MODULE_CONTENTS[8] = String.raw`
<section id="modul-8" class="module-section space-y-8">
  <div class="border-b border-espresso-200 dark:border-espresso-800 pb-6">
    <span class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-amberwarm-100 text-amberwarm-700 dark:bg-amber-900/40 dark:text-amber-300 mb-3">MODUL 8 • PERTEMUAN 14 &amp; 15</span>
    <h2 class="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-espresso-900 dark:text-white leading-tight">Uji t Dua Sampel &amp; Statistika Non-Parametrik</h2>
    <p class="mt-3 text-espresso-600 dark:text-espresso-300 leading-relaxed">Panduan memilih uji statistik yang tepat, Uji t Independen &amp; Berpasangan, serta uji Non-Parametrik (Run Test, Mann-Whitney U, dan Kruskal-Wallis).</p>
  </div>

  <!-- 8.1 Matriks Interaktif Pemilihan Uji -->
  <div class="bg-white dark:bg-espresso-900 rounded-2xl p-4 sm:p-6 lg:p-8 border border-espresso-200 dark:border-espresso-800 shadow-sm space-y-4">
    <h3 class="font-serif text-xl font-bold text-espresso-900 dark:text-amber-400">8.1 Matriks Interaktif Panduan Memilih Uji Statistik</h3>
    <div class="grid sm:grid-cols-2 gap-3 text-xs">
      <label class="font-semibold">Pilih Skala Data:
        <select id="mat-skala" onchange="updateTestMatrix()" class="mt-1 w-full p-2.5 rounded-xl border border-espresso-300 dark:border-espresso-700 bg-espresso-50 dark:bg-espresso-950">
          <option value="nominal">Nominal (Kategori)</option>
          <option value="ordinal">Ordinal (Peringkat)</option>
          <option value="interval" selected>Interval / Rasio (Parametrik)</option>
        </select>
      </label>
      <label class="font-semibold">Pilih Bentuk Hipotesis:
        <select id="mat-hipo" onchange="updateTestMatrix()" class="mt-1 w-full p-2.5 rounded-xl border border-espresso-300 dark:border-espresso-700 bg-espresso-50 dark:bg-espresso-950">
          <option value="deskriptif">Deskriptif (1 Variabel)</option>
          <option value="komp2-rel">Komparatif 2 Sampel Berpasangan (Related)</option>
          <option value="komp2-ind" selected>Komparatif 2 Sampel Independen</option>
          <option value="kompk-ind">Komparatif &gt;2 Sampel Independen</option>
          <option value="asosiatif">Asosiatif (Hubungan / Korelasi)</option>
        </select>
      </label>
    </div>
    <div id="mat-result" class="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-sm font-semibold text-espresso-900 dark:text-amber-200"></div>
  </div>

  <!-- 8.2 Uji t 2 Sampel -->
  <div class="bg-white dark:bg-espresso-900 rounded-2xl p-4 sm:p-6 lg:p-8 border border-espresso-200 dark:border-espresso-800 shadow-sm space-y-4">
    <h3 class="font-serif text-xl font-bold text-espresso-900 dark:text-amber-400">8.2 Uji t Dua Sampel (Independen &amp; Berpasangan)</h3>
    <div class="grid md:grid-cols-2 gap-4 text-sm">
      <div class="p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800 space-y-2">
        <h4 class="font-bold text-amberwarm-700 dark:text-amber-400">Independent Sample t-Test</h4>
        <p class="text-xs">Membandingkan 2 kelompok terpisah (contoh: kelas Group Discussion vs Tanpa Diskusi, $n=22$).</p>
        $$t = \frac{\bar{X}_1 - \bar{X}_2}{\sqrt{\frac{(n_1-1)S_1^2 + (n_2-1)S_2^2}{n_1+n_2-2}\left(\frac{1}{n_1}+\frac{1}{n_2}\right)}}$$
      </div>
      <div class="p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800 space-y-2">
        <h4 class="font-bold text-amberwarm-700 dark:text-amber-400">Paired Sample t-Test</h4>
        <p class="text-xs">Subjek sama mengalami Pre-Test &amp; Post-Test (contoh: pelatihan kepemimpinan $n=12$). Selisih $d_i = \text{Post} - \text{Pre}$.</p>
        $$t = \frac{\sum d_i}{\sqrt{\frac{N\sum d_i^2 - (\sum d_i)^2}{N - 1}}}$$
      </div>
    </div>
  </div>

  <!-- 8.3 Non-Parametrik -->
  <div class="bg-white dark:bg-espresso-900 rounded-2xl p-4 sm:p-6 lg:p-8 border border-espresso-200 dark:border-espresso-800 shadow-sm space-y-4">
    <h3 class="font-serif text-xl font-bold text-espresso-900 dark:text-amber-400">8.3 Statistika Non-Parametrik &amp; Cara Baca Output</h3>
    <p class="text-sm leading-relaxed">Digunakan pada data bebas sebaran (nominal/ordinal atau tidak normal), misalnya penelitian <strong>Service Quality (Servqual)</strong> yang memiliki 5 dimensi: <em>Tangibles, Reliability, Responsiveness, Empathy, Assurance</em>.</p>
    <div class="space-y-3 text-sm">
      <div class="p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800">
        <strong>1. Uji Kerandoman Data (Run Test):</strong> Menguji apakah data diperoleh secara acak ($H_0$: data acak). Jika <code>Asymp. Sig. (2-tailed) &gt; 0,05</code> maka terima $H_0$ (acak). Pada contoh tabel A1–E4, variabel <strong>E2</strong> memiliki sig <code>0,0046 &lt; 0,05</code> sehingga tidak acak.
      </div>
      <div class="p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800">
        <strong>2. Uji Mann-Whitney U:</strong> Membandingkan <em>Mean Ranks</em> 2 kelompok independen. Rumus: $U_1 = n_1 n_2 + \frac{1}{2}n_1(n_1+1) - R_1$.
        <div class="mt-2 p-3 rounded-lg bg-red-50 dark:bg-red-950/30 border-l-4 border-red-500 text-xs">
          <strong>Catatan Kritis Membaca Notasi Ilmiah:</strong> Jika output menunjukkan <code>Asymp. Sig. = 1,09E-08</code>, artinya $1,09 \times 10^{-8} = 0,0000000109$. Karena nilainya jauh lebih kecil dari $0,05$, keputusan yang benar adalah <strong>Tolak $H_0$</strong> (terdapat perbedaan signifikan antar kedua prodi)!
        </div>
      </div>
      <div class="p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800">
        <strong>3. Uji Kruskal-Wallis:</strong> Membandingkan $\ge 3$ kelompok independen non-parametrik. Contoh 3 prodi (Ilmu Komunikasi, Psikologi, PGSD): <code>Chi-Square = 128,377</code>, $df = 2$, <code>Asymp. Sig. = 0,000 &lt; 0,05</code> $\Rightarrow$ <strong>Tolak $H_0$</strong> (rata-rata peringkat ketiga prodi berbeda signifikan).
      </div>
    </div>
  </div>

  <div class="module-footer" data-module="8"></div>
</section>
`;
