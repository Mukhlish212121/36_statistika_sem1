// Materi Modul 4
window.MODULE_CONTENTS = window.MODULE_CONTENTS || {};
window.MODULE_CONTENTS[4] = String.raw`
<section id="modul-4" class="module-section space-y-8">
  <div class="border-b border-espresso-200 dark:border-espresso-800 pb-6">
    <span class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-amberwarm-100 text-amberwarm-700 dark:bg-amber-900/40 dark:text-amber-300 mb-3">MODUL 4 • STANDARISASI DATA</span>
    <h2 class="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-espresso-900 dark:text-white leading-tight">Skor Baku (Z-Score) &amp; Transformasi T-Score</h2>
    <p class="mt-3 text-espresso-600 dark:text-espresso-300 leading-relaxed">Cara adil membandingkan dua nilai mentah yang berasal dari skala, mata kuliah, atau distribusi yang berbeda menggunakan satuan simpangan baku.</p>
  </div>

  <!-- 4.1 Rumus -->
  <div class="bg-white dark:bg-espresso-900 rounded-2xl p-4 sm:p-6 lg:p-8 border border-espresso-200 dark:border-espresso-800 shadow-sm space-y-4">
    <h3 class="font-serif text-xl font-bold text-espresso-900 dark:text-amber-400">4.1 Rumus Umum, Rumus Balik &amp; T-Score</h3>
    <div class="grid sm:grid-cols-2 gap-4 text-sm">
      <div class="p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800">
        <p class="font-bold text-amberwarm-700 dark:text-amber-400 mb-1">Z-Score Populasi &amp; Sampel</p>
        $$Z = \frac{X - \mu}{\sigma} \quad (\text{Populasi}) \qquad Z = \frac{X - \bar{X}}{s} \quad (\text{Sampel})$$
      </div>
      <div class="p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800">
        <p class="font-bold text-amberwarm-700 dark:text-amber-400 mb-1">Nilai Mentah dari Z &amp; T-Score</p>
        $$X = \bar{X} + (Z \times s) \qquad T = 50 + (10 \times Z)$$
      </div>
    </div>
    <p class="text-sm leading-relaxed"><strong>Interpretasi Tanda Z:</strong> $Z &gt; 0$ berarti nilai di atas rata-rata; $Z = 0$ tepat sama dengan rata-rata; $Z &lt; 0$ di bawah rata-rata. <strong>T-Score</strong> mengubah skala agar rata-rata = 50 dan simpangan baku = 10 sehingga hasil standarisasi selalu bernilai positif.</p>
  </div>

  <!-- 4.2 Tabel Data n=5 -->
  <div class="bg-white dark:bg-espresso-900 rounded-2xl p-4 sm:p-6 lg:p-8 border border-espresso-200 dark:border-espresso-800 shadow-sm space-y-4">
    <h3 class="font-serif text-xl font-bold text-espresso-900 dark:text-amber-400">4.2 Contoh Perhitungan Tabel Data ($n = 5$) &amp; Studi Kasus</h3>
    <p class="text-sm">Sampel nilai 5 mahasiswa: $60, 70, 78, 86, 96$. Diperoleh $\bar{Y} = \frac{390}{5} = 78$ dan $s = \sqrt{\frac{776}{5-1}} = \sqrt{194} \approx 13,9284$.</p>
    <div class="overflow-x-auto rounded-xl border border-espresso-200 dark:border-espresso-800">
      <table class="stat-table">
        <thead>
          <tr><th>No</th><th>Nilai ($Y$)</th><th>$Y - \bar{Y}$</th><th>$(Y - \bar{Y})^2$</th><th>Skor Baku ($Z$)</th><th>T-Score</th></tr>
        </thead>
        <tbody>
          <tr><td>1</td><td>60</td><td>$-18$</td><td>324</td><td>$-1,292$</td><td>37,08</td></tr>
          <tr><td>2</td><td>70</td><td>$-8$</td><td>64</td><td>$-0,574$</td><td>44,26</td></tr>
          <tr><td>3</td><td>78</td><td>$0$</td><td>0</td><td>$0,000$</td><td>50,00</td></tr>
          <tr><td>4</td><td>86</td><td>$+8$</td><td>64</td><td>$+0,574$</td><td>55,74</td></tr>
          <tr><td>5</td><td>96</td><td>$+18$</td><td>324</td><td>$+1,292$</td><td>62,92</td></tr>
          <tr class="total-row"><td>Total</td><td>390</td><td>0</td><td>776</td><td>0,000</td><td>Rata-rata = 50</td></tr>
        </tbody>
      </table>
    </div>
    <div class="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border-l-4 border-amberwarm-600 text-sm space-y-1">
      <strong>Studi Kasus Perbandingan Dua Mata Kuliah:</strong>
      <p>Mahasiswa mendapat <strong>Kalkulus = 82</strong> ($\mu = 75, \sigma = 7 \Rightarrow Z = \frac{82-75}{7} = \mathbf{+1,00}$) dan <strong>Statistika = 78</strong> ($\mu = 68, \sigma = 5 \Rightarrow Z = \frac{78-68}{5} = \mathbf{+2,00}$).</p>
      <p><strong>Kesimpulan:</strong> Meski nilai mentah Kalkulus (82) lebih tinggi, prestasi relatif mahasiswa tersebut jauh lebih unggul di <strong>Statistika</strong> karena berada 2 simpangan baku di atas rata-rata kelas!</p>
    </div>
  </div>

  <!-- 4.3 Kalkulator Interaktif -->
  <div class="bg-white dark:bg-espresso-900 rounded-2xl p-4 sm:p-6 lg:p-8 border border-espresso-200 dark:border-espresso-800 shadow-sm space-y-5">
    <h3 class="font-serif text-xl font-bold text-espresso-900 dark:text-amber-400">4.3 Kalkulator Z-Score, T-Score &amp; Pembanding Dua Mata Kuliah</h3>
    <div class="grid md:grid-cols-2 gap-6">
      <!-- Mata Kuliah A -->
      <div class="p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800 space-y-3">
        <h4 class="font-bold text-sm text-amberwarm-700 dark:text-amber-400">Mata Kuliah A (Contoh: Kalkulus)</h4>
        <div class="grid grid-cols-1 min-[420px]:grid-cols-3 gap-2.5 sm:gap-2 text-xs">
          <label>Nilai ($X$)<input id="z-xa" type="number" value="82" oninput="calcZ()" class="mt-1 w-full p-2 rounded-lg border border-espresso-300 dark:border-espresso-700 bg-white dark:bg-espresso-900"/></label>
          <label>Rata-rata ($\mu$)<input id="z-ma" type="number" value="75" oninput="calcZ()" class="mt-1 w-full p-2 rounded-lg border border-espresso-300 dark:border-espresso-700 bg-white dark:bg-espresso-900"/></label>
          <label>Simp. Baku ($\sigma$)<input id="z-sa" type="number" value="7" step="0.1" oninput="calcZ()" class="mt-1 w-full p-2 rounded-lg border border-espresso-300 dark:border-espresso-700 bg-white dark:bg-espresso-900"/></label>
        </div>
        <div class="flex justify-between items-center pt-2 border-t border-espresso-200 dark:border-espresso-800 text-sm">
          <span>Z-Score: <strong id="res-za" class="text-amberwarm-700 dark:text-amber-400">+1.00</strong></span>
          <span>T-Score: <strong id="res-ta">60.00</strong></span>
        </div>
      </div>
      <!-- Mata Kuliah B -->
      <div class="p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800 space-y-3">
        <h4 class="font-bold text-sm text-amberwarm-700 dark:text-amber-400">Mata Kuliah B (Contoh: Statistika)</h4>
        <div class="grid grid-cols-1 min-[420px]:grid-cols-3 gap-2.5 sm:gap-2 text-xs">
          <label>Nilai ($X$)<input id="z-xb" type="number" value="78" oninput="calcZ()" class="mt-1 w-full p-2 rounded-lg border border-espresso-300 dark:border-espresso-700 bg-white dark:bg-espresso-900"/></label>
          <label>Rata-rata ($\mu$)<input id="z-mb" type="number" value="68" oninput="calcZ()" class="mt-1 w-full p-2 rounded-lg border border-espresso-300 dark:border-espresso-700 bg-white dark:bg-espresso-900"/></label>
          <label>Simp. Baku ($\sigma$)<input id="z-sb" type="number" value="5" step="0.1" oninput="calcZ()" class="mt-1 w-full p-2 rounded-lg border border-espresso-300 dark:border-espresso-700 bg-white dark:bg-espresso-900"/></label>
        </div>
        <div class="flex justify-between items-center pt-2 border-t border-espresso-200 dark:border-espresso-800 text-sm">
          <span>Z-Score: <strong id="res-zb" class="text-amberwarm-700 dark:text-amber-400">+2.00</strong></span>
          <span>T-Score: <strong id="res-tb">70.00</strong></span>
        </div>
      </div>
    </div>
    <div id="z-compare-box" class="p-3.5 rounded-xl bg-amber-100/70 dark:bg-amber-900/30 text-sm font-medium text-espresso-900 dark:text-amber-200 text-center"></div>
  </div>

  <div class="module-footer" data-module="4"></div>
</section>
`;
