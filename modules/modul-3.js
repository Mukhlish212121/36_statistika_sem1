// Materi Modul 3
window.MODULE_CONTENTS = window.MODULE_CONTENTS || {};
window.MODULE_CONTENTS[3] = String.raw`
<section id="modul-3" class="module-section space-y-8">
  <div class="border-b border-espresso-200 dark:border-espresso-800 pb-6">
    <span class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-amberwarm-100 text-amberwarm-700 dark:bg-amber-900/40 dark:text-amber-300 mb-3">MODUL 3 • PERTEMUAN 3–7</span>
    <h2 class="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-espresso-900 dark:text-white leading-tight">Ukuran Gejala Pusat, Ukuran Letak &amp; Ukuran Penyebaran</h2>
    <p class="mt-3 text-espresso-600 dark:text-espresso-300 leading-relaxed">Memahami di mana data memusat (Mean, Median, Modus), posisi relatif data (Kuartil, Desil, Persentil), serta seberapa menyebar data tersebut (Dispersi).</p>
  </div>

  <!-- 3.1 Gejala Pusat -->
  <div class="bg-white dark:bg-espresso-900 rounded-2xl p-4 sm:p-6 lg:p-8 border border-espresso-200 dark:border-espresso-800 shadow-sm space-y-5">
    <h3 class="font-serif text-xl font-bold text-espresso-900 dark:text-amber-400">3.1 Ukuran Gejala Pusat &amp; 5 Sifat Rata-Rata</h3>
    <div class="grid sm:grid-cols-3 gap-4 text-sm">
      <div class="p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800">
        <h4 class="font-bold text-amberwarm-700 dark:text-amber-400 mb-2">Rata-Rata ($\bar{x}$)</h4>
        <p>Tunggal: $\bar{x} = \frac{\sum x_i}{n}$</p>
        <p class="mt-1">Berkelompok: $\bar{x} = \frac{\sum x_i f_i}{\sum f_i}$</p>
      </div>
      <div class="p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800">
        <h4 class="font-bold text-amberwarm-700 dark:text-amber-400 mb-2">Modus ($Mo$)</h4>
        <p>Data paling sering muncul.</p>
        <p class="mt-1">$$Mo = b + p\left(\frac{b_1}{b_1 + b_2}\right)$$</p>
        <p class="text-xs text-espresso-500">$b$: batas bawah kelas modus; $b_1$: selisih frek. dgn kelas sebelumnya; $b_2$: selisih dgn sesudahnya.</p>
      </div>
      <div class="p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800">
        <h4 class="font-bold text-amberwarm-700 dark:text-amber-400 mb-2">Median ($Me$)</h4>
        <p>Nilai tengah data terurut.</p>
        <p class="mt-1">$$Me = b + p\left(\frac{\frac{1}{2}n - F}{f}\right)$$</p>
        <p class="text-xs text-espresso-500">$F$: frek. kumulatif sebelum kelas median; $f$: frek. kelas median.</p>
      </div>
    </div>
    <div class="space-y-1.5 text-sm leading-relaxed">
      <h4 class="font-bold">5 Sifat Penting Rata-Rata:</h4>
      <p>1. Jika setiap data ditambah/dikurangi konstanta $c$, maka $\bar{x}_{\text{baru}} = \bar{x} \pm c$.</p>
      <p>2. Jika setiap data dikalikan konstanta $c$, maka $\bar{x}_{\text{baru}} = c \cdot \bar{x}$.</p>
      <p>3. Jika gugus $X$ dan $Y$ sama banyaknya, maka $\overline{X+Y} = \bar{X} + \bar{Y}$.</p>
      <p>4. <strong>Rata-rata Gabungan:</strong> $\bar{x}_{\text{total}} = \frac{N_1 M_1 + N_2 M_2 + \dots + N_k M_k}{N_1 + N_2 + \dots + N_k}$.</p>
      <p>5. <strong>Jumlah simpangan terhadap rata-rata selalu nol:</strong> $\sum (x_i - \bar{x}) = 0$.</p>
    </div>
  </div>

  <!-- 3.2 Ukuran Letak & Penyebaran -->
  <div class="bg-white dark:bg-espresso-900 rounded-2xl p-4 sm:p-6 lg:p-8 border border-espresso-200 dark:border-espresso-800 shadow-sm space-y-5">
    <h3 class="font-serif text-xl font-bold text-espresso-900 dark:text-amber-400">3.2 Ukuran Letak &amp; Ukuran Penyebaran (Dispersi)</h3>
    <p class="text-sm"><strong>Syarat Mutlak Ukuran Letak:</strong> Data <em>wajib diurutkan</em> dari terkecil ke terbesar. Kuartil ($K_1, K_2, K_3$) membagi data menjadi 4 bagian; Desil ($D_1\dots D_9$) menjadi 10 bagian; Persentil ($P_1\dots P_{99}$) menjadi 100 bagian.</p>
    <div class="grid sm:grid-cols-2 gap-4 text-sm">
      <div class="p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800">
        <h4 class="font-bold text-amberwarm-700 dark:text-amber-400 mb-2">Rumus Ukuran Letak</h4>
        <p><strong>Data Tunggal:</strong> Letak $K_i = \frac{i(n+1)}{4}$, $D_i = \frac{i(n+1)}{10}$, $P_i = \frac{i(n+1)}{100}$.</p>
        <p class="mt-2"><strong>Data Berkelompok:</strong></p>
        $$K_i = b + p\left(\frac{\frac{i}{4}n - F}{f}\right), \quad D_i = b + p\left(\frac{\frac{i}{10}n - F}{f}\right), \quad P_i = b + p\left(\frac{\frac{i}{100}n - F}{f}\right)$$
      </div>
      <div class="p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800">
        <h4 class="font-bold text-amberwarm-700 dark:text-amber-400 mb-2">Rumus Ukuran Penyebaran</h4>
        <p>• Rentang: $R = X_{\max} - X_{\min}$</p>
        <p>• Rentang Antar Kuartil: $RAK = K_3 - K_1$</p>
        <p>• Simpangan Kuartil: $SK = \frac{1}{2}(K_3 - K_1)$</p>
        <p>• Simpangan Rata-rata: $SR = \frac{\sum |x_i - \bar{x}|}{n}$</p>
        <p>• Simpangan Baku Sampel: $S = \sqrt{\frac{\sum (x_i - \bar{x})^2}{n-1}}$ &amp; Varians: $V = S^2$</p>
      </div>
    </div>
    <div class="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border-l-4 border-amberwarm-600 text-sm">
      <strong>Mengapa simpangan harus dimutlakkan ($SR$) atau dikuadratkan ($S$)?</strong> Karena sifat ke-5 rata-rata menyatakan $\sum (x_i - \bar{x}) = 0$. Jika tidak dimutlakkan atau dikuadratkan, simpangan positif dan negatif akan saling meniadakan sehingga hasilnya selalu nol!
    </div>
  </div>

  <!-- 3.3 Contoh Pembahasan -->
  <div class="bg-white dark:bg-espresso-900 rounded-2xl p-4 sm:p-6 lg:p-8 border border-espresso-200 dark:border-espresso-800 shadow-sm space-y-5">
    <h3 class="font-serif text-xl font-bold text-espresso-900 dark:text-amber-400">3.3 Contoh Pembahasan Lengkap Step-by-Step</h3>

    <!-- Contoh Tunggal -->
    <div class="p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p class="font-semibold text-sm">Contoh A (Data Tunggal): Hitung $\bar{x}, SR, S,$ dan $S^2$ dari data: $2, 5, 6, 8, 9$</p>
        <button onclick="toggleDetail('sol-m3-tunggal')" class="w-full sm:w-auto shrink-0 px-3.5 py-2.5 sm:py-1.5 text-xs font-semibold rounded-lg bg-amberwarm-600 text-white hover:bg-amberwarm-700">Tampilkan Pembahasan</button>
      </div>
      <div id="sol-m3-tunggal" class="hidden mt-3 pt-3 border-t border-espresso-200 dark:border-espresso-800 text-sm space-y-2">
        <p>1. <strong>Rata-rata:</strong> $\bar{x} = \frac{2+5+6+8+9}{5} = \frac{30}{5} = \mathbf{6}$.</p>
        <p>2. <strong>Simpangan Rata-rata ($SR$):</strong> $SR = \frac{|2-6|+|5-6|+|6-6|+|8-6|+|9-6|}{5} = \frac{4+1+0+2+3}{5} = \frac{10}{5} = \mathbf{2}$.</p>
        <p>3. <strong>Simpangan Baku ($S$):</strong> $S = \sqrt{\frac{(-4)^2+(-1)^2+0^2+2^2+3^2}{5-1}} = \sqrt{\frac{16+1+0+4+9}{4}} = \sqrt{\frac{30}{4}} = \sqrt{7,5} \approx \mathbf{2,74}$.</p>
        <p>4. <strong>Varians ($S^2$):</strong> $S^2 = \mathbf{7,5}$.</p>
      </div>
    </div>

    <!-- Contoh Berkelompok n=70 -->
    <div class="space-y-3">
      <p class="font-semibold text-sm">Contoh B (Data Berkelompok, $n = 70$): Tentukan Mean, Modus, Median, $K_3, D_7, P_{65}$, dan $S$.</p>
      <div class="overflow-x-auto rounded-xl border border-espresso-200 dark:border-espresso-800">
        <table class="stat-table">
          <thead>
            <tr><th>Interval</th><th>$f_i$</th><th>$x_i$</th><th>$f_i \cdot x_i$</th><th>$f_{\text{kum}}$</th><th>$(x_i - \bar{x})^2$</th><th>$f_i(x_i - \bar{x})^2$</th></tr>
          </thead>
          <tbody>
            <tr><td>20 – 29</td><td>7</td><td>24,5</td><td>171,5</td><td>7</td><td>496,01</td><td>3472,07</td></tr>
            <tr><td>30 – 39</td><td>12</td><td>34,5</td><td>414,0</td><td>19</td><td>150,59</td><td>1807,08</td></tr>
            <tr><td>40 – 49</td><td>21</td><td>44,5</td><td>934,5</td><td>40</td><td>5,16</td><td>108,36</td></tr>
            <tr><td>50 – 59</td><td>18</td><td>54,5</td><td>981,0</td><td>58</td><td>59,73</td><td>1075,14</td></tr>
            <tr><td>60 – 69</td><td>12</td><td>64,5</td><td>774,0</td><td>70</td><td>314,30</td><td>3771,60</td></tr>
            <tr class="total-row"><td>Jumlah</td><td>70</td><td>—</td><td>3.275,0</td><td>—</td><td>—</td><td>10.234,25</td></tr>
          </tbody>
        </table>
      </div>
      <button onclick="toggleDetail('sol-m3-kel')" class="px-3 py-1.5 text-xs font-semibold rounded-lg bg-amberwarm-600 text-white hover:bg-amberwarm-700">Tampilkan Perhitungan Lengkap</button>
      <div id="sol-m3-kel" class="hidden p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800 text-sm space-y-2">
        <p>• <strong>Mean ($\bar{x}$):</strong> $\frac{3275}{70} \approx \mathbf{46,79}$.</p>
        <p>• <strong>Modus ($Mo$):</strong> Kelas modus 40–49 ($f=21$), $b=39,5, p=10, b_1=21-12=9, b_2=21-18=3$. $Mo = 39,5 + 10\left(\frac{9}{9+3}\right) = 39,5 + 7,5 = \mathbf{47,00}$.</p>
        <p>• <strong>Median ($Me$):</strong> Letak $\frac{1}{2}(70)=35$ (di kelas 40–49, $F=19, f=21$). $Me = 39,5 + 10\left(\frac{35-19}{21}\right) = 39,5 + 7,62 = \mathbf{47,12}$.</p>
        <p>• <strong>Kuartil 3 ($K_3$):</strong> Letak $\frac{3}{4}(70)=52,5$ (di kelas 50–59, $b=49,5, F=40, f=18$). $K_3 = 49,5 + 10\left(\frac{52,5-40}{18}\right) = \mathbf{56,44}$.</p>
        <p>• <strong>Desil 7 ($D_7$):</strong> Letak $\frac{7}{10}(70)=49$ (di kelas 50–59). $D_7 = 49,5 + 10\left(\frac{49-40}{18}\right) = \mathbf{54,50}$.</p>
        <p>• <strong>Persentil 65 ($P_{65}$):</strong> Letak $\frac{65}{100}(70)=45,5$ (di kelas 50–59). $P_{65} = 49,5 + 10\left(\frac{45,5-40}{18}\right) = \mathbf{52,56}$.</p>
        <p>• <strong>Simpangan Baku ($S$):</strong> $S = \sqrt{\frac{10234,25}{70-1}} = \sqrt{148,32} \approx \mathbf{12,18}$.</p>
      </div>
    </div>

    <div class="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border-l-4 border-emerald-600 text-sm">
      <strong class="text-emerald-800 dark:text-emerald-300">Panduan Rumus Microsoft Excel:</strong>
      <code>AVERAGE(range)</code>, <code>MODE(range)</code>, <code>MEDIAN(range)</code>, <code>QUARTILE(range, k)</code>, <code>PERCENTILE(range, k)</code> (untuk $D_7$ isi $k=0.7$, untuk $P_{65}$ isi $k=0.65$), <code>AVEDEV(range)</code> (SR), <code>STDEV(range)</code> (S), dan <code>VAR(range)</code> ($S^2$).
    </div>
  </div>

  <div class="module-footer" data-module="3"></div>
</section>
`;
