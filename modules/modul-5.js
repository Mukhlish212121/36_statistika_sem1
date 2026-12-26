// Materi Modul 5
window.MODULE_CONTENTS = window.MODULE_CONTENTS || {};
window.MODULE_CONTENTS[5] = String.raw`
<section id="modul-5" class="module-section space-y-8">
  <div class="border-b border-espresso-200 dark:border-espresso-800 pb-6">
    <span class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-amberwarm-100 text-amberwarm-700 dark:bg-amber-900/40 dark:text-amber-300 mb-3">MODUL 5 • DISTRIBUSI PELUANG</span>
    <h2 class="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-espresso-900 dark:text-white leading-tight">Distribusi Probabilitas: Binomial, Hipergeometris, Poisson &amp; Normal</h2>
    <p class="mt-3 text-espresso-600 dark:text-espresso-300 leading-relaxed">Mempelajari distribusi teoritis untuk variabel acak diskrit dan kontinu, cara membaca Tabel Z tanpa keliru, serta simulasi kurva lonceng interaktif.</p>
  </div>

  <!-- 5.1 Diskrit -->
  <div class="bg-white dark:bg-espresso-900 rounded-2xl p-4 sm:p-6 lg:p-8 border border-espresso-200 dark:border-espresso-800 shadow-sm space-y-5">
    <h3 class="font-serif text-xl font-bold text-espresso-900 dark:text-amber-400">5.1 Distribusi Probabilitas Diskrit</h3>
    <p class="text-sm leading-relaxed">Distribusi probabilitas adalah distribusi teoritis hasil yang diharapkan dari suatu percobaan acak (contoh: lempar 2 koin menghasilkan $P(0\text{ Angka})=0,25$, $P(1\text{ Angka})=0,50$, $P(2\text{ Angka})=0,25$, total $= 1$).</p>

    <div class="grid md:grid-cols-3 gap-4 text-sm">
      <div class="p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800 space-y-2">
        <h4 class="font-bold text-amberwarm-700 dark:text-amber-400">1. Distribusi Binomial</h4>
        <p class="text-xs">Percobaan Bernoulli: 2 hasil (sukses/gagal), $p$ tetap, independen, $q = 1-p$.</p>
        $$b(x; n, p) = \binom{n}{x} p^x q^{n-x}$$
        <p class="text-xs">$\mu = np$, $\sigma^2 = npq$, $\sigma = \sqrt{npq}$.</p>
        <p class="text-xs text-espresso-600 dark:text-espresso-400"><strong>Contoh:</strong> 8 dari 10 botol penuh ($p=0,8$). Dari 6 botol, peluang tepat 3 penuh: $b(3;6,0.8) = \frac{6!}{3!3!}(0,8)^3(0,2)^3 = \mathbf{0,08192}$.</p>
      </div>
      <div class="p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800 space-y-2">
        <h4 class="font-bold text-amberwarm-700 dark:text-amber-400">2. Hipergeometris</h4>
        <p class="text-xs">Sampling <strong>tanpa pengembalian</strong> saat $n \ge 0,05 N$.</p>
        $$P(r) = \frac{C^R_r \cdot C^{N-R}_{n-r}}{C^N_n}$$
        <p class="text-xs text-espresso-600 dark:text-espresso-400"><strong>Contoh:</strong> Kotak $N=100$ barang ($R=90$ baik). Diambil $n=6$, peluang $r=4$ baik: $\frac{C^{90}_4 \cdot C^{10}_2}{C^{100}_6} \approx \mathbf{0,0964}$.</p>
      </div>
      <div class="p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800 space-y-2">
        <h4 class="font-bold text-amberwarm-700 dark:text-amber-400">3. Distribusi Poisson</h4>
        <p class="text-xs">Kejadian jarang ($n &gt; 20, p &lt; 0,05$). $\mu = \sigma^2 = np$.</p>
        $$P(x; \mu) = \frac{\mu^x e^{-\mu}}{x!}$$
        <p class="text-xs text-espresso-600 dark:text-espresso-400"><strong>Contoh:</strong> Injeksi serum ($n=2000, p=0,001 \Rightarrow \mu=2$). Peluang 3 orang reaksi buruk: $\frac{2^3 e^{-2}}{3!} \approx \mathbf{0,1804}$.</p>
      </div>
    </div>
  </div>

  <!-- 5.2 Distribusi Normal -->
  <div class="bg-white dark:bg-espresso-900 rounded-2xl p-4 sm:p-6 lg:p-8 border border-espresso-200 dark:border-espresso-800 shadow-sm space-y-5">
    <h3 class="font-serif text-xl font-bold text-espresso-900 dark:text-amber-400">5.2 Distribusi Normal (Gauss) &amp; Cara Membaca 2 Jenis Tabel Z</h3>
    <ul class="list-disc pl-5 text-sm space-y-1.5 leading-relaxed">
      <li>Berbentuk lonceng simetris terhadap $\mu$ ($\text{Mean} = \text{Median} = \text{Modus}$), asimtotik terhadap sumbu X, dan total luas area = 1 ($0,5$ kiri, $0,5$ kanan).</li>
      <li><strong>Aturan Empiris:</strong> $\mu \pm 1\sigma \approx \mathbf{68\%}$; $\mu \pm 2\sigma \approx \mathbf{95\%}$; $\mu \pm 3\sigma \approx \mathbf{99,7\%}$.</li>
      <li><strong>Fungsi Kepadatan Probabilitas (PDF):</strong> $f(x) = \frac{1}{\sigma\sqrt{2\pi}} e^{-\frac{1}{2}\left(\frac{x-\mu}{\sigma}\right)^2}$, distandarisasi ke $Z \sim N(0,1)$ via $Z = \frac{X-\mu}{\sigma}$.</li>
      <li><strong>Pendekatan Normal terhadap Binomial:</strong> Gunakan koreksi kontinuitas (batas bawah $-0,5$, batas atas $+0,5$) dan $Z = \frac{X - np}{\sqrt{npq}}$.</li>
    </ul>

    <div class="p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border-l-4 border-red-500 text-sm space-y-1">
      <strong class="text-red-800 dark:text-red-300">PENJELASAN KRUSIAL — Dua Jenis Tabel Z di Perkuliahan:</strong>
      <p>1. <strong>Tabel Z Kumulatif Kiri $P(Z &lt; z)$:</strong> Luas dihitung dari $-\infty$ sampai $z$. Contoh: $Z=0 \rightarrow 0,5000$; $Z=+1,00 \rightarrow 0,8413$. Maka $P(a &lt; X &lt; b) = P(Z &lt; z_2) - P(Z &lt; z_1)$.</p>
      <p>2. <strong>Tabel Z dari Titik Tengah $P(0 &lt; Z &lt; z)$:</strong> Luas dihitung dari $0$ sampai $z$. Contoh: $Z=1,00 \rightarrow 0,3413$. Jika mencari $P(-1 &lt; Z &lt; 1)$, hasilnya $0,3413 + 0,3413 = 0,6826$. <em>Selalu cek gambar arsiran di pojok atas Tabel Z sebelum membaca!</em></p>
    </div>

    <!-- Cuplikan Tabel Z & Contoh UAS -->
    <div class="overflow-x-auto rounded-xl border border-espresso-200 dark:border-espresso-800">
      <table class="stat-table">
        <thead>
          <tr><th>Kondisi UAS ($N=200, \mu=75, \sigma=10$)</th><th>Transformasi $Z$</th><th>Peluang (Tabel Z Kiri)</th><th>Frekuensi Harapan ($E = P \times N$)</th></tr>
        </thead>
        <tbody>
          <tr><td>1. Nilai $&lt; 85$: $P(X &lt; 85)$</td><td>$Z = \frac{85-75}{10} = +1,00$</td><td>$0,8413$ (84,13%)</td><td>$0,8413 \times 200 \approx \mathbf{168}$ mhs</td></tr>
          <tr><td>2. Nilai $&gt; 90$: $P(X &gt; 90)$</td><td>$Z = \frac{90-75}{10} = +1,50$</td><td>$1 - 0,9332 = 0,0668$ (6,68%)</td><td>$0,0668 \times 200 \approx \mathbf{13}$ mhs</td></tr>
          <tr><td>3. Antara 70 &amp; 90: $P(70 &lt; X &lt; 90)$</td><td>$Z_1 = -0,50$, $Z_2 = +1,50$</td><td>$0,9332 - 0,3085 = 0,6247$ (62,47%)</td><td>$0,6247 \times 200 \approx \mathbf{125}$ mhs</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <!-- 5.3 Simulator Kurva Normal Interaktif -->
  <div class="bg-white dark:bg-espresso-900 rounded-2xl p-4 sm:p-6 lg:p-8 border border-espresso-200 dark:border-espresso-800 shadow-sm space-y-5">
    <h3 class="font-serif text-xl font-bold text-espresso-900 dark:text-amber-400">5.3 Simulator Kurva Distribusi Normal Interaktif</h3>
    <div class="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
      <label class="font-semibold">Rata-rata ($\mu$)<input id="norm-mu" type="number" value="75" oninput="updateNormalSim()" class="mt-1 w-full p-2 rounded-lg border border-espresso-300 dark:border-espresso-700 bg-espresso-50 dark:bg-espresso-950"/></label>
      <label class="font-semibold">Simp. Baku ($\sigma$)<input id="norm-sd" type="number" value="10" min="0.1" step="0.5" oninput="updateNormalSim()" class="mt-1 w-full p-2 rounded-lg border border-espresso-300 dark:border-espresso-700 bg-espresso-50 dark:bg-espresso-950"/></label>
      <label class="font-semibold">Populasi ($N$)<input id="norm-n" type="number" value="200" min="1" oninput="updateNormalSim()" class="mt-1 w-full p-2 rounded-lg border border-espresso-300 dark:border-espresso-700 bg-espresso-50 dark:bg-espresso-950"/></label>
      <label class="font-semibold col-span-2">Tipe Peluang
        <select id="norm-type" onchange="updateNormalSim()" class="mt-1 w-full p-2 rounded-lg border border-espresso-300 dark:border-espresso-700 bg-espresso-50 dark:bg-espresso-950">
          <option value="between">Antara: P(a &lt; X &lt; b)</option>
          <option value="less">Kurang dari: P(X &lt; a)</option>
          <option value="greater">Lebih dari: P(X &gt; a)</option>
        </select>
      </label>
    </div>
    <div class="grid grid-cols-2 gap-3 text-xs">
      <label class="font-semibold">Batas $a$<input id="norm-a" type="number" value="70" oninput="updateNormalSim()" class="mt-1 w-full p-2 rounded-lg border border-espresso-300 dark:border-espresso-700 bg-espresso-50 dark:bg-espresso-950"/></label>
      <label id="norm-b-wrap" class="font-semibold">Batas $b$<input id="norm-b" type="number" value="90" oninput="updateNormalSim()" class="mt-1 w-full p-2 rounded-lg border border-espresso-300 dark:border-espresso-700 bg-espresso-50 dark:bg-espresso-950"/></label>
    </div>

    <div class="w-full overflow-x-auto bg-espresso-50 dark:bg-espresso-950 rounded-xl p-3 border border-espresso-200 dark:border-espresso-800">
      <svg id="normalSvg" viewBox="0 0 600 240" class="w-full min-w-[440px] h-auto"></svg>
    </div>

    <div class="grid sm:grid-cols-3 gap-3 text-center text-sm">
      <div class="p-3 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800">
        <div class="text-xs text-espresso-500">Transformasi Z</div>
        <div id="norm-res-z" class="font-bold text-amberwarm-700 dark:text-amber-400 mt-0.5">—</div>
      </div>
      <div class="p-3 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800">
        <div class="text-xs text-espresso-500">Luas Peluang ($P$)</div>
        <div id="norm-res-p" class="font-bold text-amberwarm-700 dark:text-amber-400 mt-0.5">—</div>
      </div>
      <div class="p-3 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800">
        <div class="text-xs text-espresso-500">Estimasi ($E = P \times N$)</div>
        <div id="norm-res-e" class="font-bold text-amberwarm-700 dark:text-amber-400 mt-0.5">—</div>
      </div>
    </div>
  </div>

  <div class="module-footer" data-module="5"></div>
</section>
`;
