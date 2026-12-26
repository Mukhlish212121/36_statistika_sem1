// Materi Modul 6
window.MODULE_CONTENTS = window.MODULE_CONTENTS || {};
window.MODULE_CONTENTS[6] = String.raw`
<section id="modul-6" class="module-section space-y-8">
  <div class="border-b border-espresso-200 dark:border-espresso-800 pb-6">
    <span class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-amberwarm-100 text-amberwarm-700 dark:bg-amber-900/40 dark:text-amber-300 mb-3">MODUL 6 • PERTEMUAN 10 &amp; 11</span>
    <h2 class="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-espresso-900 dark:text-white leading-tight">Regresi Linear Sederhana &amp; Analisis Korelasi</h2>
    <p class="mt-3 text-espresso-600 dark:text-espresso-300 leading-relaxed">Memodelkan hubungan sebab-akibat untuk prediksi ($\hat{Y} = a + bX$), mengevaluasi akurasi residu ($S_e$), mengukur keeratan hubungan Pearson ($r$) &amp; Spearman ($r_s$), serta uji signifikansi korelasi.</p>
  </div>

  <!-- 6.1 Perbedaan & Rumus -->
  <div class="bg-white dark:bg-espresso-900 rounded-2xl p-4 sm:p-6 lg:p-8 border border-espresso-200 dark:border-espresso-800 shadow-sm space-y-4">
    <h3 class="font-serif text-xl font-bold text-espresso-900 dark:text-amber-400">6.1 Regresi Linear vs Korelasi</h3>
    <div class="overflow-x-auto rounded-xl border border-espresso-200 dark:border-espresso-800">
      <table class="stat-table">
        <thead><tr><th>Aspek</th><th>Regresi Linear ($\hat{Y} = a + bX$)</th><th>Korelasi ($r$)</th></tr></thead>
        <tbody>
          <tr><td class="font-semibold">Tujuan Utama</td><td>Memodelkan hubungan &amp; memprediksi nilai $Y$</td><td>Mengukur kekuatan &amp; arah hubungan linear</td></tr>
          <tr><td class="font-semibold">Kedudukan Variabel</td><td>Asimetris ($X$ memengaruhi $Y$)</td><td>Simetris ($X$ dan $Y$ setara, boleh ditukar)</td></tr>
          <tr><td class="font-semibold">Keluaran</td><td>Persamaan garis lurus (intersep $a$, gradien $b$)</td><td>Bilangan tunggal pada rentang $-1$ hingga $+1$</td></tr>
        </tbody>
      </table>
    </div>
    <div class="p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800 text-sm">
      $$b = \frac{n\sum XY - (\sum X)(\sum Y)}{n\sum X^2 - (\sum X)^2} = \frac{\sum xy}{\sum x^2}, \qquad a = \bar{Y} - b\bar{X}, \qquad S_e = \sqrt{\frac{\sum(Y - \hat{Y})^2}{n - 2}}$$
    </div>
  </div>

  <!-- 6.2 Contoh Kasus & Tabel -->
  <div class="bg-white dark:bg-espresso-900 rounded-2xl p-4 sm:p-6 lg:p-8 border border-espresso-200 dark:border-espresso-800 shadow-sm space-y-4">
    <h3 class="font-serif text-xl font-bold text-espresso-900 dark:text-amber-400">6.2 Contoh Kasus Lengkap ($n = 5$): Lama Belajar ($X$) vs Nilai Ujian ($Y$)</h3>
    <div class="overflow-x-auto rounded-xl border border-espresso-200 dark:border-espresso-800">
      <table class="stat-table">
        <thead><tr><th>No</th><th>$X$ (Jam)</th><th>$Y$ (Nilai)</th><th>$X^2$</th><th>$Y^2$</th><th>$XY$</th><th>$\hat{Y} = 53+5X$</th><th>Residu ($e$)</th><th>$e^2$</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>2</td><td>60</td><td>4</td><td>3.600</td><td>120</td><td>63</td><td>$-3$</td><td>9</td></tr>
          <tr><td>2</td><td>3</td><td>70</td><td>9</td><td>4.900</td><td>210</td><td>68</td><td>$+2$</td><td>4</td></tr>
          <tr><td>3</td><td>5</td><td>78</td><td>25</td><td>6.084</td><td>390</td><td>78</td><td>$0$</td><td>0</td></tr>
          <tr><td>4</td><td>6</td><td>86</td><td>36</td><td>7.396</td><td>516</td><td>83</td><td>$+3$</td><td>9</td></tr>
          <tr><td>5</td><td>9</td><td>96</td><td>81</td><td>9.216</td><td>864</td><td>98</td><td>$-2$</td><td>4</td></tr>
          <tr class="total-row"><td>$\Sigma$</td><td>25</td><td>390</td><td>155</td><td>31.196</td><td>2.100</td><td>—</td><td>0</td><td>26</td></tr>
        </tbody>
      </table>
    </div>
    <div class="text-sm space-y-1.5 leading-relaxed">
      <p>• <strong>Regresi:</strong> $\bar{X} = 5$, $\bar{Y} = 78$. $b = \frac{5(2100)-(25)(390)}{5(155)-25^2} = \frac{750}{150} = \mathbf{5}$. $a = 78 - 5(5) = \mathbf{53} \Rightarrow \mathbf{\hat{Y} = 53 + 5X}$.</p>
      <p>• <strong>Galat Baku Estimasi:</strong> $S_e = \sqrt{\frac{26}{5-2}} = \sqrt{8,667} \approx \mathbf{2,94}$ poin.</p>
      <p>• <strong>Korelasi Pearson:</strong> $r = \frac{750}{\sqrt{150 \times 3880}} = \frac{750}{762,89} \approx \mathbf{+0,983}$ (Positif Sangat Kuat). <strong>Koefisien Determinasi:</strong> $R^2 = r^2 \times 100\% = \mathbf{96,65\%}$ variasi nilai ujian dijelaskan lama belajar, sisanya $3,35\%$ faktor lain.</p>
      <p>• <strong>Uji-t Signifikansi:</strong> $t_{\text{hitung}} = \frac{0,9831\sqrt{5-2}}{\sqrt{1-0,9665}} \approx \mathbf{9,303} &gt; t_{\text{tabel}}(df=3, \alpha=0,05) = 3,182 \Rightarrow$ <strong>Tolak $H_0$</strong> (signifikan).</p>
      <p>• <strong>Korelasi Rank Spearman ($r_s$):</strong> Untuk data ordinal/peringkat tanpa kembar: $r_s = 1 - \frac{6\sum d_i^2}{n(n^2-1)}$. Contoh $n=5, \sum d_i^2 = 4 \Rightarrow r_s = 1 - \frac{24}{120} = \mathbf{+0,80}$.</p>
    </div>
  </div>

  <!-- 6.3 Scatter Plot & Simulator Prediksi -->
  <div class="bg-white dark:bg-espresso-900 rounded-2xl p-4 sm:p-6 lg:p-8 border border-espresso-200 dark:border-espresso-800 shadow-sm space-y-5">
    <h3 class="font-serif text-xl font-bold text-espresso-900 dark:text-amber-400">6.3 Diagram Pencar Interaktif &amp; Simulator Prediksi ($\hat{Y} = 53 + 5X$)</h3>
    <div class="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800">
      <div class="flex-1 w-full">
        <label class="text-xs font-bold uppercase tracking-wider text-espresso-600 dark:text-espresso-300">Geser Lama Belajar ($X$): <span id="reg-x-val" class="text-amberwarm-600 dark:text-amber-400 text-base">7</span> jam/minggu</label>
        <input id="reg-slider" type="range" min="1" max="10" step="0.5" value="7" oninput="updateRegChart()" class="w-full mt-2 accent-amber-600"/>
      </div>
      <div class="text-center sm:text-right shrink-0">
        <div class="text-xs text-espresso-500">Prediksi Nilai Ujian ($\hat{Y}$)</div>
        <div id="reg-y-val" class="text-2xl font-bold text-amberwarm-700 dark:text-amber-400">88,0</div>
      </div>
    </div>
    <div class="w-full overflow-x-auto bg-espresso-50 dark:bg-espresso-950 rounded-xl p-3 border border-espresso-200 dark:border-espresso-800">
      <svg id="regSvg" viewBox="0 0 600 280" class="w-full min-w-[440px] h-auto"></svg>
    </div>
  </div>

  <div class="module-footer" data-module="6"></div>
</section>
`;
