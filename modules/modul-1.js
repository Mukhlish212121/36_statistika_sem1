// Materi Modul 1
window.MODULE_CONTENTS = window.MODULE_CONTENTS || {};
window.MODULE_CONTENTS[1] = String.raw`
<section id="modul-1" class="module-section active space-y-8">
  <div class="border-b border-espresso-200 dark:border-espresso-800 pb-6">
    <span class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-amberwarm-100 text-amberwarm-700 dark:bg-amber-900/40 dark:text-amber-300 mb-3">MODUL 1 • PERTEMUAN 1</span>
    <h2 class="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-espresso-900 dark:text-white leading-tight">Pengantar Statistika, Skala Data, Pembulatan &amp; Notasi Sigma</h2>
    <p class="mt-3 text-espresso-600 dark:text-espresso-300 leading-relaxed">Fondasi utama sebelum menganalisis data: memahami hakikat statistika, membedakan skala pengukuran, aturan pembulatan baku, serta manipulasi matematis menggunakan Notasi Sigma.</p>
  </div>

  <!-- 1.1 Pengertian -->
  <div class="bg-white dark:bg-espresso-900 rounded-2xl p-4 sm:p-6 lg:p-8 border border-espresso-200 dark:border-espresso-800 shadow-sm space-y-4">
    <h3 class="font-serif text-xl font-bold text-espresso-900 dark:text-amber-400">1.1 Pengertian Statistika vs Statistik</h3>
    <p class="leading-relaxed">Secara etimologi, kata <strong>Statistika</strong> berasal dari bahasa Latin <em>status</em> dan bahasa Inggris <em>state</em> yang berarti <strong>negara</strong> atau kesatuan politik. Pada mulanya, statistika digunakan semata-mata untuk melayani keperluan administrasi negara, seperti sensus penduduk, pencatatan pajak, dan catatan kekayaan negara.</p>
    <div class="grid sm:grid-cols-2 gap-4 pt-2">
      <div class="p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800">
        <h4 class="font-bold text-amberwarm-700 dark:text-amber-400 mb-1">Statistika (Ilmunya)</h4>
        <p class="text-sm leading-relaxed">Ilmu pengetahuan yang mempelajari metode dan prosedur tentang bagaimana cara <strong>mengumpulkan, mengolah, menganalisis, dan menginterpretasikan data</strong> sehingga dapat disajikan menjadi informasi yang berguna untuk pengambilan keputusan.</p>
      </div>
      <div class="p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800">
        <h4 class="font-bold text-amberwarm-700 dark:text-amber-400 mb-1">Statistik (Datanya)</h4>
        <p class="text-sm leading-relaxed">Kumpulan fakta yang berbentuk angka yang disusun dalam bentuk daftar atau tabel yang menggambarkan suatu persoalan (contoh: statistik kependudukan, statistik nilai UAS). Dalam inferensial, statistik juga berarti ukuran yang dihitung dari sampel.</p>
      </div>
    </div>
    <div class="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border-l-4 border-amberwarm-600 text-sm">
      <strong>Mengapa konsep ini penting?</strong> Memahami perbedaan statistika dan statistik membantu kita menyadari bahwa belajar statistika bukan sekadar menghafal angka, melainkan menguasai <em>cara berpikir ilmiah berbasis data</em>.
    </div>
  </div>

  <!-- 1.2 Penggolongan & Populasi Sampel -->
  <div class="bg-white dark:bg-espresso-900 rounded-2xl p-4 sm:p-6 lg:p-8 border border-espresso-200 dark:border-espresso-800 shadow-sm space-y-5">
    <h3 class="font-serif text-xl font-bold text-espresso-900 dark:text-amber-400">1.2 Penggolongan Statistika, Peranan, Populasi &amp; Sampel</h3>
    <div class="grid sm:grid-cols-2 gap-4">
      <div class="p-4 rounded-xl border border-espresso-200 dark:border-espresso-800">
        <h4 class="font-bold text-espresso-900 dark:text-white mb-1">1. Statistika Deskriptif</h4>
        <p class="text-sm text-espresso-700 dark:text-espresso-300 leading-relaxed">Membahas cara pengumpulan, penyederhanaan, peringkasan, dan penyajian data (tabel, grafik, ukuran pemusatan, dan penyebaran) <strong>tanpa menarik kesimpulan umum</strong> di luar data yang diamati.</p>
      </div>
      <div class="p-4 rounded-xl border border-espresso-200 dark:border-espresso-800">
        <h4 class="font-bold text-espresso-900 dark:text-white mb-1">2. Statistika Inferensial (Induktif)</h4>
        <p class="text-sm text-espresso-700 dark:text-espresso-300 leading-relaxed">Membahas cara menganalisis sebagian data (sampel) untuk melakukan <strong>estimasi parameter, peramalan, dan pengujian hipotesis</strong> guna menarik kesimpulan umum mengenai keseluruhan populasi.</p>
      </div>
      <div class="p-4 rounded-xl border border-espresso-200 dark:border-espresso-800">
        <h4 class="font-bold text-espresso-900 dark:text-white mb-1">3. Statistika Parametrik</h4>
        <p class="text-sm text-espresso-700 dark:text-espresso-300 leading-relaxed">Mempertimbangkan nilai parameter populasi. Mempersyaratkan <strong>data berskala Interval atau Rasio</strong> serta memenuhi asumsi <strong>berdistribusi normal</strong> (dan homogen untuk komparasi).</p>
      </div>
      <div class="p-4 rounded-xl border border-espresso-200 dark:border-espresso-800">
        <h4 class="font-bold text-espresso-900 dark:text-white mb-1">4. Statistika Non-Parametrik</h4>
        <p class="text-sm text-espresso-700 dark:text-espresso-300 leading-relaxed">Disebut juga <em>statistika bebas sebaran</em>. Digunakan saat data <strong>tidak berdistribusi normal</strong>, ukuran sampel terlalu kecil, atau data berskala <strong>Nominal dan Ordinal</strong>.</p>
      </div>
    </div>
    <div class="space-y-2 text-sm leading-relaxed">
      <p><strong>Populasi vs Sampel:</strong> <strong>Populasi</strong> adalah totalitas semua nilai yang mungkin, hasil menghitung maupun pengukuran kuantitatif/kualitatif dari kumpulan lengkap objek yang ingin dipelajari sifatnya. <strong>Sampel</strong> adalah sebagian anggota yang diambil dari populasi (secara representatif) untuk diteliti.</p>
      <p><strong>Peranan Statistika dalam Penelitian:</strong> Sebagai alat bantu pengumpulan dan pengolahan data, meningkatkan efisiensi kerja berpikir, meringkas data kompleks menjadi sederhana, memberikan dasar peramalan masa depan, serta menguji faktor kausal dan perbedaan antar kelompok secara objektif.</p>
    </div>
  </div>

  <!-- 1.3 Macam Data & 4 Skala -->
  <div class="bg-white dark:bg-espresso-900 rounded-2xl p-4 sm:p-6 lg:p-8 border border-espresso-200 dark:border-espresso-800 shadow-sm space-y-4">
    <h3 class="font-serif text-xl font-bold text-espresso-900 dark:text-amber-400">1.3 Macam Data &amp; 4 Skala Pengukuran</h3>
    <p class="text-sm leading-relaxed">Berdasarkan sifatnya, data terbagi menjadi <strong>Data Kualitatif</strong> (berbentuk kategori/lukisan kualitas objek) dan <strong>Data Kuantitatif</strong> (berbentuk bilangan), yang terdiri dari <strong>Diskrit</strong> (hasil menghitung/mencacah, bilangan bulat) dan <strong>Kontinu</strong> (hasil mengukur, bisa berupa pecahan/desimal).</p>
    <div class="overflow-x-auto rounded-xl border border-espresso-200 dark:border-espresso-800">
      <table class="stat-table">
        <thead>
          <tr>
            <th>Skala Data</th>
            <th>Kategori / Label</th>
            <th>Urutan / Peringkat</th>
            <th>Jarak Sama</th>
            <th>Nol Mutlak</th>
            <th>Contoh Konkret</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="font-bold text-amberwarm-700 dark:text-amber-400">1. Nominal</td>
            <td>Ya</td><td>Tidak</td><td>Tidak</td><td>Tidak</td>
            <td>Jenis kelamin, agama, kode prodi, golongan darah</td>
          </tr>
          <tr>
            <td class="font-bold text-amberwarm-700 dark:text-amber-400">2. Ordinal</td>
            <td>Ya</td><td>Ya</td><td>Tidak</td><td>Tidak</td>
            <td>Juara 1-2-3, tingkat kepuasan (sangat puas–tidak puas), pendidikan</td>
          </tr>
          <tr>
            <td class="font-bold text-amberwarm-700 dark:text-amber-400">3. Interval</td>
            <td>Ya</td><td>Ya</td><td>Ya</td><td>Tidak</td>
            <td>Suhu Celcius/Fahrenheit ($0^\circ\text{C}$ bukan berarti tidak ada suhu), skor IQ, tahun kalender</td>
          </tr>
          <tr>
            <td class="font-bold text-amberwarm-700 dark:text-amber-400">4. Rasio</td>
            <td>Ya</td><td>Ya</td><td>Ya</td><td><strong>Ya</strong></td>
            <td>Tinggi badan, berat badan, lama belajar (jam), jumlah uang (0 berarti kosong mutlak)</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <!-- 1.4 Aturan Pembulatan -->
  <div class="bg-white dark:bg-espresso-900 rounded-2xl p-4 sm:p-6 lg:p-8 border border-espresso-200 dark:border-espresso-800 shadow-sm space-y-4">
    <h3 class="font-serif text-xl font-bold text-espresso-900 dark:text-amber-400">1.4 Aturan Pembulatan Angka Baku</h3>
    <ol class="list-decimal pl-5 space-y-2 text-sm leading-relaxed">
      <li><strong>Aturan 1:</strong> Jika angka terkiri yang harus dihilangkan adalah <strong>4 atau kurang</strong> (0, 1, 2, 3, 4), maka angka terkanan yang mendahuluinya <strong>tidak berubah (tetap)</strong>.</li>
      <li><strong>Aturan 2:</strong> Jika angka terkiri yang harus dihilangkan adalah <strong>lebih dari 5</strong>, atau <strong>5 diikuti oleh angka bukan nol</strong>, maka angka terkanan yang mendahuluinya <strong>bertambah satu</strong>.</li>
      <li><strong>Aturan 3 (Aturan Genap-Ganjil):</strong> Jika angka terkiri yang harus dihilangkan <strong>hanya angka 5</strong> atau <strong>5 diikuti oleh angka nol belaka</strong>, maka angka terkanan yang mendahuluinya <strong>tetap jika ia genap</strong>, dan <strong>bertambah satu jika ia ganjil</strong>.</li>
    </ol>

    <div class="p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p class="font-semibold text-sm">Latihan: Bulatkan ke bilangan bulat terdekat: 29,49 ; 600,51 ; 38,50 ; 47,5</p>
        <button onclick="toggleDetail('sol-m1-round')" class="w-full sm:w-auto shrink-0 px-3.5 py-2.5 sm:py-1.5 text-xs font-semibold rounded-lg bg-amberwarm-600 text-white hover:bg-amberwarm-700 transition">Tampilkan Pembahasan</button>
      </div>
      <div id="sol-m1-round" class="hidden mt-4 pt-3 border-t border-espresso-200 dark:border-espresso-800 text-sm space-y-1.5">
        <p>• $29,49 \rightarrow \mathbf{29}$ (angka terkiri yang dihilangkan adalah 4 $\le$ 4, sehingga 9 tetap).</p>
        <p>• $600,51 \rightarrow \mathbf{601}$ (angka terkiri adalah 5 diikuti angka bukan nol yaitu 1, sehingga 0 bertambah satu).</p>
        <p>• $38,50 \rightarrow \mathbf{38}$ (angka 5 diikuti nol belaka; angka sebelumnya 8 adalah <strong>genap</strong>, maka tetap).</p>
        <p>• $47,5 \rightarrow \mathbf{48}$ (hanya angka 5; angka sebelumnya 7 adalah <strong>ganjil</strong>, maka bertambah satu).</p>
      </div>
    </div>
  </div>

  <!-- 1.5 Notasi Sigma -->
  <div class="bg-white dark:bg-espresso-900 rounded-2xl p-4 sm:p-6 lg:p-8 border border-espresso-200 dark:border-espresso-800 shadow-sm space-y-5">
    <h3 class="font-serif text-xl font-bold text-espresso-900 dark:text-amber-400">1.5 Notasi Sigma ($\Sigma$) &amp; Rumus Jumlah Khusus</h3>
    <p class="text-sm leading-relaxed">Notasi $\sum_{i=1}^{n} a_i = a_1 + a_2 + \dots + a_n$ adalah cara kompak untuk menuliskan penjumlahan beruntun dengan $i$ sebagai indeks penjumlahan (lambang indeks boleh diganti $j$ atau $k$ tanpa mengubah hasil).</p>

    <div class="grid sm:grid-cols-2 gap-4">
      <div class="p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800 space-y-2">
        <h4 class="font-bold text-sm text-amberwarm-700 dark:text-amber-400">3 Sifat Kelinearan Sigma</h4>
        <div class="text-sm">
          $$\sum_{i=1}^{n} c \cdot a_i = c \sum_{i=1}^{n} a_i$$
          $$\sum_{i=1}^{n} (a_i + b_i) = \sum_{i=1}^{n} a_i + \sum_{i=1}^{n} b_i$$
          $$\sum_{i=1}^{n} (a_i - b_i) = \sum_{i=1}^{n} a_i - \sum_{i=1}^{n} b_i$$
        </div>
      </div>
      <div class="p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800 space-y-2">
        <h4 class="font-bold text-sm text-amberwarm-700 dark:text-amber-400">3 Rumus Jumlah Khusus</h4>
        <div class="text-sm">
          $$\sum_{i=1}^{n} i = \frac{n(n+1)}{2}$$
          $$\sum_{i=1}^{n} i^2 = \frac{n(n+1)(2n+1)}{6}$$
          $$\sum_{i=1}^{n} i^3 = \left[\frac{n(n+1)}{2}\right]^2$$
        </div>
      </div>
    </div>

    <div class="p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800 space-y-3">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p class="font-semibold text-sm">Latihan Soal Notasi Sigma &amp; Sigma Rangkap</p>
        <button onclick="toggleDetail('sol-m1-sigma')" class="w-full sm:w-auto shrink-0 px-3.5 py-2.5 sm:py-1.5 text-xs font-semibold rounded-lg bg-amberwarm-600 text-white hover:bg-amberwarm-700 transition">Tampilkan Pembahasan</button>
      </div>
      <div id="sol-m1-sigma" class="hidden pt-3 border-t border-espresso-200 dark:border-espresso-800 text-sm space-y-4">
        <div>
          <p class="font-semibold">1. Hitung $\sum_{i=1}^{10} i^2 + \sum_{i=1}^{5} 3i$</p>
          <p>$\sum_{i=1}^{10} i^2 = \frac{10(11)(21)}{6} = \frac{2310}{6} = 385$</p>
          <p>$\sum_{i=1}^{5} 3i = 3 \sum_{i=1}^{5} i = 3 \cdot \frac{5(6)}{2} = 3(15) = 45$</p>
          <p class="font-bold text-amberwarm-700 dark:text-amber-400">Total = $385 + 45 = 430$.</p>
        </div>
        <div>
          <p class="font-semibold">2. Hitung $\sum_{k=1}^{6} (3k - k^2)$</p>
          <p>$= 3\sum_{k=1}^{6} k - \sum_{k=1}^{6} k^2 = 3\left(\frac{6 \cdot 7}{2}\right) - \frac{6 \cdot 7 \cdot 13}{6} = 3(21) - 91 = 63 - 91 = \mathbf{-28}$.</p>
        </div>
        <div>
          <p class="font-semibold">3. Jabarkan Sigma Rangkap $\sum_{j=1}^{4} \sum_{i=1}^{2} a_i b_j$</p>
          <p>Kerjakan sigma dalam ($i=1,2$) untuk setiap nilai $j=1,2,3,4$:</p>
          <p>$= (a_1 b_1 + a_2 b_1) + (a_1 b_2 + a_2 b_2) + (a_1 b_3 + a_2 b_3) + (a_1 b_4 + a_2 b_4)$.</p>
        </div>
      </div>
    </div>

    <div class="p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border-l-4 border-red-500 text-sm">
      <strong>Catatan Penting &amp; Jebakan Ujian:</strong> Jangan salah membulatkan $38,50$ menjadi $39$! Dalam aturan statistika baku, angka 5 persis (atau diikuti nol) dibulatkan ke <strong>bilangan genap terdekat</strong> agar tidak menimbulkan bias pembulatan ke atas saat menjumlahkan ratusan data.
    </div>
  </div>

  <!-- Footer Nav -->
  <div class="module-footer" data-module="1"></div>
</section>
`;
