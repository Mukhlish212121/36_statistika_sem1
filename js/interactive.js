// =========================================================================
// KOMPONEN INTERAKTIF (GRAFIK SVG, KALKULATOR, SIMULATOR, MATRIKS, KUIS)
// =========================================================================

// -------------------------------------------------------------------------
// MODUL 2: SVG INTERACTIVE CHARTS (n = 50)
// -------------------------------------------------------------------------
function renderMod2Chart(type) {
  document.querySelectorAll('.m2-tab').forEach(b => {
    b.className = 'm2-tab px-3 py-1.5 rounded-lg text-xs font-semibold bg-espresso-100 dark:bg-espresso-800 text-espresso-700 dark:text-espresso-200';
  });
  document.getElementById(`btn-m2-${type}`).className = 'm2-tab px-3 py-1.5 rounded-lg text-xs font-semibold bg-amberwarm-600 text-white';

  const data = [
    { label: '13-15', mid: 14, f: 6, cumLess: 6, cumMore: 50 },
    { label: '16-18', mid: 17, f: 15, cumLess: 21, cumMore: 44 },
    { label: '19-21', mid: 20, f: 7, cumLess: 28, cumMore: 29 },
    { label: '22-24', mid: 23, f: 7, cumLess: 35, cumMore: 22 },
    { label: '25-27', mid: 26, f: 11, cumLess: 46, cumMore: 15 },
    { label: '28-30', mid: 29, f: 4, cumLess: 50, cumMore: 4 }
  ];
  const W = 560, H = 220, padL = 45, padB = 35, padT = 20, padR = 20;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  let svg = `<svg viewBox="0 0 ${W} ${H}" class="w-full min-w-[440px] h-auto">`;
  svg += `<line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="#9ca3af" stroke-width="1.5"/>`;
  svg += `<line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="#9ca3af" stroke-width="1.5"/>`;

  if (type === 'histogram') {
    const bw = plotW / data.length;
    data.forEach((d, i) => {
      const bh = (d.f / 18) * plotH;
      const x = padL + i * bw;
      const y = H - padB - bh;
      svg += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" fill="#D97706" fill-opacity="0.8" stroke="#FAF7F2" stroke-width="1.5"/>`;
      svg += `<text x="${x + bw / 2}" y="${y - 5}" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">${d.f}</text>`;
      svg += `<text x="${x + bw / 2}" y="${H - 12}" text-anchor="middle" font-size="10" fill="currentColor">${d.label}</text>`;
    });
    document.getElementById('mod2ChartCaption').textContent = 'Histogram menggunakan batang saling berimpit berdasarkan Batas Nyata (12,5 s.d. 30,5).';
  } else if (type === 'poligon') {
    const step = plotW / data.length;
    let pts = '';
    data.forEach((d, i) => {
      const cx = padL + i * step + step / 2;
      const cy = H - padB - (d.f / 18) * plotH;
      pts += `${cx},${cy} `;
      svg += `<circle cx="${cx}" cy="${cy}" r="4.5" fill="#B45309"/>`;
      svg += `<text x="${cx}" y="${cy - 8}" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">${d.f}</text>`;
      svg += `<text x="${cx}" y="${H - 12}" text-anchor="middle" font-size="10" fill="currentColor">x=${d.mid}</text>`;
    });
    svg += `<polyline fill="none" stroke="#D97706" stroke-width="2.5" points="${pts}"/>`;
    document.getElementById('mod2ChartCaption').textContent = 'Poligon Frekuensi menghubungkan Titik Tengah (x_i) tiap kelas interval dengan garis lurus.';
  } else {
    const bounds = ['12,5', '15,5', '18,5', '21,5', '24,5', '27,5', '30,5'];
    const less = [0, 6, 21, 28, 35, 46, 50];
    const more = [50, 44, 29, 22, 15, 4, 0];
    const step = plotW / (bounds.length - 1);
    let pLess = '', pMore = '';
    bounds.forEach((b, i) => {
      const x = padL + i * step;
      const yL = H - padB - (less[i] / 55) * plotH;
      const yM = H - padB - (more[i] / 55) * plotH;
      pLess += `${x},${yL} `;
      pMore += `${x},${yM} `;
      svg += `<circle cx="${x}" cy="${yL}" r="3.5" fill="#059669"/>`;
      svg += `<circle cx="${x}" cy="${yM}" r="3.5" fill="#DC2626"/>`;
      svg += `<text x="${x}" y="${H - 12}" text-anchor="middle" font-size="10" fill="currentColor">${b}</text>`;
    });
    svg += `<polyline fill="none" stroke="#059669" stroke-width="2.5" points="${pLess}"/>`;
    svg += `<polyline fill="none" stroke="#DC2626" stroke-width="2.5" stroke-dasharray="5,3" points="${pMore}"/>`;
    svg += `<text x="${padL + 10}" y="${padT + 12}" font-size="11" fill="#059669" font-weight="bold">● Ogive Positif (Kurang Dari)</text>`;
    svg += `<text x="${padL + 190}" y="${padT + 12}" font-size="11" fill="#DC2626" font-weight="bold">--- Ogive Negatif (Lebih Dari)</text>`;
    document.getElementById('mod2ChartCaption').textContent = 'Ogive Positif (hijau) naik dari 0 ke 50; Ogive Negatif (merah) turun dari 50 ke 0. Titik perpotongannya menunjukkan posisi Median.';
  }
  svg += `</svg>`;
  document.getElementById('mod2ChartContainer').innerHTML = svg;
}

// -------------------------------------------------------------------------
// MODUL 4: KALKULATOR Z-SCORE & PEMBANDING
// -------------------------------------------------------------------------
function calcZ() {
  const xa = parseFloat(document.getElementById('z-xa').value) || 0;
  const ma = parseFloat(document.getElementById('z-ma').value) || 0;
  const sa = Math.max(0.001, parseFloat(document.getElementById('z-sa').value) || 1);
  const xb = parseFloat(document.getElementById('z-xb').value) || 0;
  const mb = parseFloat(document.getElementById('z-mb').value) || 0;
  const sb = Math.max(0.001, parseFloat(document.getElementById('z-sb').value) || 1);

  const za = (xa - ma) / sa, ta = 50 + 10 * za;
  const zb = (xb - mb) / sb, tb = 50 + 10 * zb;

  document.getElementById('res-za').textContent = (za >= 0 ? '+' : '') + za.toFixed(2);
  document.getElementById('res-ta').textContent = ta.toFixed(2);
  document.getElementById('res-zb').textContent = (zb >= 0 ? '+' : '') + zb.toFixed(2);
  document.getElementById('res-tb').textContent = tb.toFixed(2);

  const box = document.getElementById('z-compare-box');
  if (Math.abs(za - zb) < 0.005) {
    box.textContent = 'Prestasi relatif pada Mata Kuliah A dan Mata Kuliah B SETARA.';
  } else if (za > zb) {
    box.textContent = `Prestasi relatif lebih unggul di Mata Kuliah A (Z = ${za.toFixed(2)} > ${zb.toFixed(2)}).`;
  } else {
    box.textContent = `Prestasi relatif lebih unggul di Mata Kuliah B (Z = ${zb.toFixed(2)} > ${za.toFixed(2)}).`;
  }
}

// -------------------------------------------------------------------------
// MODUL 5: SIMULATOR KURVA NORMAL
// -------------------------------------------------------------------------
function normalCDF(z) {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989423 * Math.exp(-z * z / 2);
  let p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return z > 0 ? 1 - p : p;
}

function updateNormalSim() {
  const mu = parseFloat(document.getElementById('norm-mu').value) || 0;
  const sd = Math.max(0.1, parseFloat(document.getElementById('norm-sd').value) || 1);
  const N = Math.max(1, parseFloat(document.getElementById('norm-n').value) || 100);
  const type = document.getElementById('norm-type').value;
  const a = parseFloat(document.getElementById('norm-a').value) || 0;
  const b = parseFloat(document.getElementById('norm-b').value) || 0;

  document.getElementById('norm-b-wrap').style.display = type === 'between' ? 'block' : 'none';

  const za = (a - mu) / sd;
  const zb = (b - mu) / sd;
  let prob = 0, zText = '';

  if (type === 'less') {
    prob = normalCDF(za);
    zText = `Z = ${za.toFixed(2)}`;
  } else if (type === 'greater') {
    prob = 1 - normalCDF(za);
    zText = `Z = ${za.toFixed(2)}`;
  } else {
    const zLow = Math.min(za, zb), zHigh = Math.max(za, zb);
    prob = normalCDF(zHigh) - normalCDF(zLow);
    zText = `Z₁ = ${zLow.toFixed(2)}, Z₂ = ${zHigh.toFixed(2)}`;
  }

  document.getElementById('norm-res-z').textContent = zText;
  document.getElementById('norm-res-p').textContent = `${prob.toFixed(4)} (${(prob * 100).toFixed(2)}%)`;
  document.getElementById('norm-res-e').textContent = `≈ ${Math.round(prob * N)} dari ${N}`;

  // Draw SVG Bell Curve
  const base = 185;
  const zToX = z => 300 + (z / 3.5) * 260;
  const zToY = z => base - Math.exp(-0.5 * z * z) * 150;

  let curvePath = `M ${zToX(-3.5)} ${zToY(-3.5)}`;
  let shadePath = '';
  const zStart = type === 'less' ? -3.5 : (type === 'greater' ? Math.max(-3.5, Math.min(3.5, za)) : Math.max(-3.5, Math.min(za, zb)));
  const zEnd = type === 'less' ? Math.max(-3.5, Math.min(3.5, za)) : (type === 'greater' ? 3.5 : Math.min(3.5, Math.max(za, zb)));

  for (let z = -3.5; z <= 3.5; z += 0.05) {
    curvePath += ` L ${zToX(z).toFixed(1)} ${zToY(z).toFixed(1)}`;
  }
  if (zEnd > zStart) {
    shadePath = `M ${zToX(zStart).toFixed(1)} ${base}`;
    for (let z = zStart; z <= zEnd; z += 0.05) {
      shadePath += ` L ${zToX(z).toFixed(1)} ${zToY(z).toFixed(1)}`;
    }
    shadePath += ` L ${zToX(zEnd).toFixed(1)} ${zToY(zEnd).toFixed(1)} L ${zToX(zEnd).toFixed(1)} ${base} Z`;
  }

  let svg = `<line x1="30" y1="${base}" x2="570" y2="${base}" stroke="#9ca3af" stroke-width="1.5"/>`;
  svg += `<line x1="300" y1="25" x2="300" y2="${base}" stroke="#9ca3af" stroke-dasharray="4,3"/>`;
  if (shadePath) svg += `<path d="${shadePath}" fill="#D97706" fill-opacity="0.45"/>`;
  svg += `<path d="${curvePath}" fill="none" stroke="#92400E" stroke-width="2.5"/>`;
  [-3, -2, -1, 0, 1, 2, 3].forEach(k => {
    const x = zToX(k);
    svg += `<line x1="${x}" y1="${base}" x2="${x}" y2="${base + 5}" stroke="#9ca3af"/>`;
    svg += `<text x="${x}" y="${base + 18}" text-anchor="middle" font-size="10" fill="currentColor">${(mu + k * sd).toFixed(0)}</text>`;
  });
  svg += `<text x="300" y="${base + 32}" text-anchor="middle" font-size="10" font-weight="bold" fill="#B45309">μ = ${mu}</text>`;
  document.getElementById('normalSvg').innerHTML = svg;
}

// -------------------------------------------------------------------------
// MODUL 6: SCATTER PLOT & REGRESI
// -------------------------------------------------------------------------
function updateRegChart() {
  const xPred = parseFloat(document.getElementById('reg-slider').value);
  const yPred = 53 + 5 * xPred;
  document.getElementById('reg-x-val').textContent = xPred;
  document.getElementById('reg-y-val').textContent = yPred.toFixed(1);

  const pts = [[2, 60], [3, 70], [5, 78], [6, 86], [9, 96]];
  const xMap = x => 55 + (x / 10.5) * 510;
  const yMap = y => 245 - ((y - 50) / 60) * 215;

  let svg = `<line x1="55" y1="25" x2="55" y2="245" stroke="#9ca3af" stroke-width="1.5"/>`;
  svg += `<line x1="55" y1="245" x2="575" y2="245" stroke="#9ca3af" stroke-width="1.5"/>`;

  // Regression line X=1 to X=10
  svg += `<line x1="${xMap(1)}" y1="${yMap(58)}" x2="${xMap(10)}" y2="${yMap(103)}" stroke="#B45309" stroke-width="2.5"/>`;

  // Actual points & residuals
  pts.forEach(([x, y]) => {
    const yh = 53 + 5 * x;
    svg += `<line x1="${xMap(x)}" y1="${yMap(y)}" x2="${xMap(x)}" y2="${yMap(yh)}" stroke="#DC2626" stroke-dasharray="3,2" stroke-width="1.5"/>`;
    svg += `<circle cx="${xMap(x)}" cy="${yMap(y)}" r="5" fill="#33241B"/>`;
    svg += `<text x="${xMap(x)}" y="${yMap(y) - 9}" text-anchor="middle" font-size="10" fill="currentColor">(${x},${y})</text>`;
  });

  // Predicted point
  svg += `<circle cx="${xMap(xPred)}" cy="${yMap(yPred)}" r="7" fill="#059669" stroke="#fff" stroke-width="2"/>`;
  svg += `<text x="${xMap(xPred)}" y="${yMap(yPred) + 18}" text-anchor="middle" font-size="11" font-weight="bold" fill="#059669">Prediksi (${xPred}, ${yPred.toFixed(1)})</text>`;
  svg += `<text x="315" y="272" text-anchor="middle" font-size="11" fill="currentColor">Lama Belajar, X (Jam)</text>`;
  document.getElementById('regSvg').innerHTML = svg;
}

// -------------------------------------------------------------------------
// MODUL 8: MATRIKS PEMILIHAN UJI STATISTIK
// -------------------------------------------------------------------------
const matrixData = {
  nominal: {
    deskriptif: "Binomial Test atau Chi-Square ($\\chi^2$) One Sample",
    'komp2-rel': "McNemar Test",
    'komp2-ind': "Fisher Exact Probability atau Chi-Square ($\\chi^2$) Two Sample",
    'kompk-ind': "Chi-Square ($\\chi^2$) for $k$ Samples",
    asosiatif: "Contingency Coefficient $C$"
  },
  ordinal: {
    deskriptif: "Run Test (Uji Kerandoman)",
    'komp2-rel': "Sign Test atau Wilcoxon Matched-Pairs",
    'komp2-ind': "Mann-Whitney U Test, Median Test, atau Kolmogorov-Smirnov 2 Sampel",
    'kompk-ind': "Kruskal-Wallis One-Way ANOVA atau Median Extension",
    asosiatif: "Spearman Rank Correlation ($r_s$) atau Kendall Tau"
  },
  interval: {
    deskriptif: "One-Sample t-Test (Parametrik)",
    'komp2-rel': "Paired Sample t-Test (Uji t Berpasangan)",
    'komp2-ind': "Independent Sample t-Test (Uji $t$ jika homogen, Uji $t'$ jika tidak homogen)",
    'kompk-ind': "One-Way ANOVA / Two-Way ANOVA",
    asosiatif: "Pearson Product Moment ($r$), Regresi Linear, Korelasi Parsial/Ganda"
  }
};

function updateTestMatrix() {
  const s = document.getElementById('mat-skala').value;
  const h = document.getElementById('mat-hipo').value;
  const box = document.getElementById('mat-result');
  box.innerHTML = `Rekomendasi Uji Statistik: <span class="text-amberwarm-700 dark:text-amber-400">${matrixData[s][h]}</span>`;
  renderKaTeX(box);
}

// -------------------------------------------------------------------------
// MODUL 9: FILTER BANK RUMUS & KUIS INTERAKTIF
// -------------------------------------------------------------------------
function filterFormulas(cat) {
  document.querySelectorAll('.f-btn').forEach(b => {
    b.className = 'f-btn px-2.5 py-1 rounded-lg text-xs font-semibold bg-espresso-100 dark:bg-espresso-800';
  });
  event?.target && (event.target.className = 'f-btn px-2.5 py-1 rounded-lg text-xs font-semibold bg-amberwarm-600 text-white');
  const list = cat === 'all' ? formulas : formulas.filter(x => x.cat === cat);
  const tbody = document.getElementById('formulaBody');
  tbody.innerHTML = list.map(x => `
    <tr>
      <td class="uppercase text-xs font-bold text-amberwarm-600 dark:text-amber-400">${x.cat}</td>
      <td class="font-semibold">${x.name}</td>
      <td>${x.f}</td>
      <td class="text-xs text-espresso-600 dark:text-espresso-300">${x.use}</td>
    </tr>
  `).join('');
  renderKaTeX(tbody);
}

function buildQuiz() {
  const c = document.getElementById('quizContainer');
  c.innerHTML = quizData.map((item, idx) => `
    <div class="p-4 rounded-xl bg-espresso-50 dark:bg-espresso-950 border border-espresso-200 dark:border-espresso-800 space-y-3" id="q-card-${idx}">
      <p class="font-semibold text-sm">${idx + 1}. ${item.q}</p>
      <div class="grid sm:grid-cols-2 gap-2 text-sm">
        ${item.opts.map((opt, oi) => `
          <label class="flex items-center gap-2.5 p-3 min-h-[44px] rounded-lg bg-white dark:bg-espresso-900 border border-espresso-200 dark:border-espresso-800 cursor-pointer hover:border-amberwarm-500 transition">
            <input type="radio" name="q-${idx}" value="${oi}" class="accent-amber-600"/>
            <span>${opt}</span>
          </label>
        `).join('')}
      </div>
      <div id="q-exp-${idx}" class="hidden text-xs p-3 rounded-lg"></div>
    </div>
  `).join('');
  renderKaTeX(c);
}

function gradeQuiz() {
  let score = 0;
  quizData.forEach((item, idx) => {
    const chosen = document.querySelector(`input[name="q-${idx}"]:checked`);
    const expEl = document.getElementById(`q-exp-${idx}`);
    expEl.classList.remove('hidden', 'bg-emerald-100', 'text-emerald-900', 'bg-red-100', 'text-red-900', 'dark:bg-emerald-900/40', 'dark:text-emerald-200', 'dark:bg-red-900/40', 'dark:text-red-200');
    if (chosen && parseInt(chosen.value) === item.ans) {
      score++;
      expEl.classList.add('bg-emerald-100', 'text-emerald-900', 'dark:bg-emerald-900/40', 'dark:text-emerald-200');
      expEl.innerHTML = `<strong>✓ Benar!</strong> ${item.exp}`;
    } else {
      expEl.classList.add('bg-red-100', 'text-red-900', 'dark:bg-red-900/40', 'dark:text-red-200');
      expEl.innerHTML = `<strong>✗ Kurang Tepat.</strong> Jawaban benar: <em>${item.opts[item.ans]}</em>. ${item.exp}`;
    }
    renderKaTeX(expEl);
  });
  const box = document.getElementById('quizScoreBox');
  box.classList.remove('hidden');
  box.textContent = `Skor Anda: ${score} / ${quizData.length} (${score * 10} poin)`;
}

function resetQuiz() {
  document.getElementById('quizScoreBox').classList.add('hidden');
  buildQuiz();
}
