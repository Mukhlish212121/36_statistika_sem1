// Materi Modul 7
window.MODULE_CONTENTS = window.MODULE_CONTENTS || {};
window.MODULE_CONTENTS[7] = String.raw`
<section id="modul-7" class="module-section space-y-8">
  <div class="border-b border-espresso-200 dark:border-espresso-800 pb-6">
    <span class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-amberwarm-100 text-amberwarm-700 dark:bg-amber-900/40 dark:text-amber-300 mb-3">MODUL 7 • PERTEMUAN 11–13</span>
    <h2 class="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-espresso-900 dark:text-white leading-tight">Pengujian Hipotesis, Uji Normalitas &amp; Uji Homogenitas</h2>
    <p class="mt-3 text-espresso-600 dark:text-espresso-300 leading-relaxed">Prosedur baku pengujian hipotesis, kekeliruan Tipe I &amp; II, alur uji prasyarat analisis (Normalitas &amp; Homogenitas), serta 4 metode uji normalitas dan 2 metode uji homogenitas.</p>
  </div>

  <!-- 7.1 Hipotesis & Kekeliruan -->
  <div class="bg-white dark:bg-espresso-900 rounded-2xl p-4 sm:p-6 lg:p-8 border border-espresso-200 dark:border-espresso-800 shadow-sm space-y-4">
    <h3 class="font-serif text-xl font-bold text-espresso-900 dark:text-amber-400">7.1 Konsep Hipotesis &amp; Matriks Kekeliruan Tipe I ($\alpha$) vs Tipe II ($\beta$)</h3>
    <p class="text-sm leading-relaxed"><strong>Hipotesis</strong> adalah jawaban/penjelasan sementara (induktif atau deduktif) terhadap rumusan masalah. Pengujian dua arah ($H_1: \mu_1 \neq \mu_2$) menguji ada tidaknya perbedaan, sedangkan satu arah ($H_1: \mu_1 &gt; \mu_2$ atau $&lt;$) menguji arah keunggulan.</p>
    <div class="overflow-x-auto rounded-xl border border-espresso-200 dark:border-espresso-800">
      <table class="stat-table">
        <thead><tr><th>Keputusan Uji</th><th>$H_0$ Benar di Populasi</th><th>$H_0$ Salah di Populasi</th></tr></thead>
        <tbody>
          <tr><td class="font-semibold">Terima $H_0$</td><td class="text-emerald-700 dark:text-emerald-400 font-semibold">Keputusan Tepat ($1-\alpha$)</td><td class="text-amberwarm-700 dark:text-amber-400 font-semibold">Kekeliruan Tipe II ($\beta$)</td></tr>
          <tr><td class="font-semibold">Tolak $H_0$</td><td class="text-red-600 dark:text-red-400 font-semibold">Kekeliruan Tipe I ($\alpha$)</td><td class="text-emerald-700 dark:text-emerald-400 font-semibold">Keputusan Tepat ($1-\beta$)</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <!-- 7.2 Diagram Alur -->
  <div class="bg-white dark:bg-espresso-900 rounded-2xl p-4 sm:p-6 lg:p-8 border border-espresso-200 dark:border-espresso-800 shadow-sm space-y-4">
    <h3 class="font-serif text-xl font-bold text-espresso-900 dark:text-amber-400">7.2 Diagram Alur Uji Perbedaan Dua Rata-Rata (Prasyarat)</h3>
    <div class="flex flex-col items-center space-y-3 text-sm text-center">
      <div class="px-5 py-3 rounded-xl bg-amberwarm-600 text-white font-bold shadow">1. Uji Normalitas (Kelompok I &amp; Kelompok II)</div>
      <div class="grid sm:grid-cols-2 gap-4 w-full">
        <div class="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-800 space-y-2">
          <div class="font-bold text-emerald-800 dark:text-emerald-300">Keduanya Normal ($P \ge 0,05$)</div>
          <div class="text-xs">Lanjut ke <strong>2. Uji Homogenitas Varians</strong></div>
          <div class="grid grid-cols-2 gap-2 pt-1 text-xs">
            <div class="p-2 rounded-lg bg-white dark:bg-espresso-900 border border-emerald-200 dark:border-emerald-800"><strong>Homogen</strong><br/>$\rightarrow$ <strong>Uji $t$</strong></div>
            <div class="p-2 rounded-lg bg-white dark:bg-espresso-900 border border-emerald-200 dark:border-emerald-800"><strong>Tidak Homogen</strong><br/>$\rightarrow$ <strong>Uji $t'$</strong></div>
          </div>
        </div>
        <div class="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800 flex flex-col justify-center space-y-2">
          <div class="font-bold text-amberwarm-700 dark:text-amber-300">Salah Satu / Keduanya Tidak Normal ($P &lt; 0,05$)</div>
          <div class="p-2 rounded-lg bg-white dark:bg-espresso-900 border border-amber-200 dark:border-amber-800 text-xs">Gunakan Non-Parametrik<br/>$\rightarrow$ <strong>Uji Mann-Whitney</strong></div>
        </div>
      </div>
    </div>
    <p class="text-xs text-espresso-600 dark:text-espresso-400"><strong>Minitab:</strong> Normalitas (<em>Stat $\rightarrow$ Basic Statistics $\rightarrow$ Normality Test $\rightarrow$ Kolmogorov-Smirnov</em>); Homogenitas (<em>Stat $\rightarrow$ Basic Statistics $\rightarrow$ 2 Variances</em>); Uji $t$/$t'$ (<em>2-Sample t</em>, centang/hapus centang <em>Assume equal variances</em>). Kriteria: $P \ge 0,05$ terima $H_0$.</p>
  </div>

  <!-- 7.3 4 Metode Uji Normalitas & 2 Homogenitas -->
  <div class="bg-white dark:bg-espresso-900 rounded-2xl p-4 sm:p-6 lg:p-8 border border-espresso-200 dark:border-espresso-800 shadow-sm space-y-5">
    <h3 class="font-serif text-xl font-bold text-espresso-900 dark:text-amber-400">7.3 Empat Metode Uji Normalitas &amp; Dua Metode Uji Homogenitas</h3>
    <div class="grid sm:grid-cols-2 gap-4 text-sm">
      <div class="p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800 space-y-1.5">
        <h4 class="font-bold text-amberwarm-700 dark:text-amber-400">1. Chi-Square (Goodness of Fit)</h4>
        <p class="text-xs">Syarat: Data berkelompok, $n &gt; 30$, $df = k - 3$.</p>
        $$X^2 = \sum \frac{(O_i - E_i)^2}{E_i}$$
        <p class="text-xs">Contoh tinggi badan $n=100$: $X^2_{\text{hitung}} = 0,427 &lt; X^2_{\text{tabel}}(5,991) \Rightarrow$ <strong>Normal</strong>.</p>
      </div>
      <div class="p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800 space-y-1.5">
        <h4 class="font-bold text-amberwarm-700 dark:text-amber-400">2. Metode Lilliefors</h4>
        <p class="text-xs">Data tunggal ($n$ kecil/besar). Hitung $Z$, $F(Z)$ normal, $S(Z)$ empiris, cari $|F(Z)-S(Z)|_{\max}$.</p>
        <p class="text-xs">Contoh $n=18$: $L_{\max} = 0,1469 &lt; L_{\text{tabel}}(0,2000) \Rightarrow$ <strong>Normal</strong>.</p>
      </div>
      <div class="p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800 space-y-1.5">
        <h4 class="font-bold text-amberwarm-700 dark:text-amber-400">3. Kolmogorov-Smirnov</h4>
        <p class="text-xs">Langkah sama dengan Lilliefors ($|F_T - F_S|_{\max}$), tetapi dibandingkan dengan <strong>Tabel K-S</strong>.</p>
        <p class="text-xs">Contoh berat badan $n=27$: $0,1440 &lt; 0,254 \Rightarrow$ <strong>Normal</strong>.</p>
      </div>
      <div class="p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800 space-y-1.5">
        <h4 class="font-bold text-amberwarm-700 dark:text-amber-400">4. Metode Shapiro-Wilk</h4>
        <p class="text-xs">Sangat akurat untuk sampel kecil. $T_3 = \frac{1}{D}\left[\sum a_i(X_{n-i+1}-X_i)\right]^2$.</p>
        <p class="text-xs">Contoh usia balita $n=24$: $T_3 = 0,9391$ ($p &gt; 0,05$) $\Rightarrow$ <strong>Normal</strong>.</p>
      </div>
    </div>

    <div class="grid sm:grid-cols-2 gap-4 text-sm pt-2">
      <div class="p-4 rounded-xl border border-espresso-200 dark:border-espresso-800 space-y-1.5">
        <h4 class="font-bold text-espresso-900 dark:text-white">Uji Homogenitas Variansi (Uji F — 2 Kelompok)</h4>
        $$F = \frac{S^2_{\text{besar}}}{S^2_{\text{kecil}}}$$
        <p class="text-xs">Jika $F_{\text{hitung}} &lt; F_{\text{tabel}}$ ($dk_1 = n_1-1, dk_2 = n_2-1$), maka varians <strong>Homogen</strong>.</p>
        <p class="text-xs text-red-600 dark:text-red-400"><strong>Catatan Kritis:</strong> Pastikan membagi <em>Varians</em> ($S^2$), bukan simpangan baku ($S$). Beberapa diktat lama keliru menuliskan tanda akar pada rumus $S^2$.</p>
      </div>
      <div class="p-4 rounded-xl border border-espresso-200 dark:border-espresso-800 space-y-1.5">
        <h4 class="font-bold text-espresso-900 dark:text-white">Uji Bartlett ($\ge 2$ Kelompok)</h4>
        $$\chi^2 = (\ln 10)\left\{B - \sum(n_i-1)\log s_i^2\right\}$$
        <p class="text-xs">Dengan $B = (\log s^2_{\text{gab}})\sum(n_i-1)$. Contoh 4 pakan sapi ($dk=3$): $\chi^2 = 0,063 &lt; 7,81 \Rightarrow$ <strong>Homogen</strong>.</p>
      </div>
    </div>
  </div>

  <div class="module-footer" data-module="7"></div>
</section>
`;
