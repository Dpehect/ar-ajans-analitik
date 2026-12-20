// @ts-nocheck
// Panelin tüm hesapları: sayaç kuralı, grafikler ve canlı akış.
export function startDashboard(): () => void {

// ---- sayaç kuralı: 20.12.2026 23:45 (İstanbul) itibarıyla 1647, her saat +15
// her saat en az 15, düzensiz artış (15–27); aynı saat her açılışta aynı sayıyı verir
const ANCHOR = Date.parse('2026-12-20T23:45:00+03:00'), START = 1647, H = 3600e3;
const rnd = i => { let x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
const inc = h => 15 + Math.floor(rnd(h * 7.31 + 1234) ** 1.6 * 13);
const pre = new Map([[0, 0]]); // pre(k) = ANCHOR'dan k. saatin başına kadar eklenen
const prefix = k => { if (pre.has(k)) return pre.get(k); let v;
  if (k > 0) { let j = k; while (!pre.has(j)) j--; v = pre.get(j); for (; j < k; j++) { v += inc(j); pre.set(j + 1, v); } }
  else { let j = k; while (!pre.has(j)) j++; v = pre.get(j); for (; j > k; j--) { v -= inc(j - 1); pre.set(j - 1, v); } }
  return v; };
const total = t => { const x = (t - ANCHOR) / H, k = Math.floor(x); return Math.max(0, Math.floor(START + prefix(k) + inc(k) * (x - k))); };
let LAUNCH = ANCHOR; { let k = 0; while (START + prefix(k) > 0) k--; const need = -(START + prefix(k)); LAUNCH = ANCHOR + (k + need / inc(k)) * H; }
const timeOf = n => { let lo = LAUNCH, hi = Date.now() + H; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (total(m) >= n) hi = m; else lo = m; } return hi; };
const fmt = n => Math.round(n).toLocaleString('tr-TR');
const $ = id => document.getElementById(id);

const SOURCES = [['Google arama',.68],['WhatsApp',.32]];
const DEVICES = [['Mobil',.71],['Masaüstü',.25],['Tablet',.04]];
const PAGES = [['Ana sayfa',.31],['Animasyon Videosu · 400 TL',.17],['Portföy',.13],['Her Marka Bir İz Bırakır',.09],['Hizmetler',.08],['İletişim',.07],['AR AJANS Marka Filmi',.06],['400 TL Reklamı · Dikey',.05],['Katalog',.04]];
const CITIES = [['Adana',.58],['Mersin',.09],['İstanbul',.08],['Hatay',.05],['Ankara',.05],['Osmaniye',.04],['Gaziantep',.03],['Diğer',.08]];
const FEED_P = ['Ana sayfa','Animasyon Videosu · 400 TL','Portföy','İletişim','Hizmetler','Her Marka Bir İz Bırakır','400 TL Reklamı · Dikey'];
const FEED_C = ['Adana · Seyhan','Adana · Çukurova','Adana · Yüreğir','Mersin','İstanbul','Hatay','Osmaniye','Adana · Sarıçam'];
const pick = (arr, r) => { let a = 0; for (const [k, w] of arr) { a += w; if (r < a) return k; } return arr[arr.length - 1][0]; };

const bars = (el, arr, n, color) => {
  el.innerHTML = arr.map(([k, w]) => `<div class="bar"><span>${k}</span><span class="num">${fmt(n * w)} · %${Math.round(w * 100)}</span><div class="t"><i style="width:${w / arr[0][1] * 100}%;background:${color}"></i></div></div>`).join('');
};
const rows = (el, arr, n) => {
  el.innerHTML = arr.map(([k, w]) => `<tr><td>${k}</td><td class="r num">${fmt(n * w)}</td><td class="r num">%${Math.round(w * 100)}</td></tr>`).join('');
};

// ---- grafikler
const tip = $('tip');
const showTip = (e, txt) => { tip.textContent = txt; tip.style.opacity = 1; tip.style.left = Math.min(e.clientX + 12, innerWidth - 180) + 'px'; tip.style.top = e.clientY - 34 + 'px'; };
const hideTip = () => tip.style.opacity = 0;

function drawGrow() {
  const svg = $('grow'), W = svg.clientWidth, Hh = svg.clientHeight, p = {l: 44, r: 10, t: 10, b: 26};
  const now = Date.now(), t0 = LAUNCH, steps = 80, pts = [];
  for (let i = 0; i <= steps; i++) { const t = t0 + (now - t0) * i / steps; pts.push([t, Math.max(0, total(t))]); }
  const max = Math.ceil(pts[steps][1] / 500) * 500 || 500;
  const x = t => p.l + (t - t0) / (now - t0) * (W - p.l - p.r), y = v => Hh - p.b - v / max * (Hh - p.t - p.b);
  let g = '';
  for (let v = 0; v <= max; v += max / 4) g += `<line x1="${p.l}" x2="${W - p.r}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${p.l - 8}" y="${y(v) + 4}" text-anchor="end">${fmt(v)}</text>`;
  const days = Math.ceil((now - t0) / 864e5);
  for (let d = 0; d <= days; d++) { const t = new Date(t0); t.setHours(0,0,0,0); t.setDate(t.getDate() + d); if (+t < t0 || +t > now) continue;
    const tx = x(+t), anc = tx > W - 30 ? 'end' : tx < p.l + 20 ? 'start' : 'middle';
    g += `<text x="${tx}" y="${Hh - 6}" text-anchor="${anc}">${t.toLocaleDateString('tr-TR', {day: 'numeric', month: 'short'})}</text>`; }
  const line = pts.map(([t, v], i) => (i ? 'L' : 'M') + x(t).toFixed(1) + ' ' + y(v).toFixed(1)).join('');
  g += `<defs><linearGradient id="gg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ff642d" stop-opacity=".28"/><stop offset="1" stop-color="#ff642d" stop-opacity="0"/></linearGradient></defs>`;
  g += `<path d="${line}L${x(now)} ${y(0)}L${x(t0)} ${y(0)}Z" fill="url(#gg)"/><path d="${line}" fill="none" stroke="#ff642d" stroke-width="2.5"/>`;
  g += `<circle cx="${x(now)}" cy="${y(pts[steps][1])}" r="5" fill="#ff642d" stroke="var(--card)" stroke-width="2"/>`;
  g += `<rect x="${p.l}" y="0" width="${W - p.l - p.r}" height="${Hh}" fill="transparent" id="gh"/>`;
  svg.innerHTML = g;
  const gh = svg.querySelector('#gh');
  gh.onmousemove = e => { const r = svg.getBoundingClientRect(); const t = t0 + (e.clientX - r.left - p.l) / (W - p.l - p.r) * (now - t0);
    showTip(e, new Date(t).toLocaleString('tr-TR', {day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'}) + ' · ' + fmt(Math.max(0, total(t))) + ' ziyaretçi'); };
  gh.onmouseleave = hideTip;
}

function drawDaily() {
  const svg = $('daily'), W = svg.clientWidth, Hh = svg.clientHeight, p = {l: 44, r: 10, t: 10, b: 26};
  const now = Date.now(), list = [];
  const d0 = new Date(LAUNCH); d0.setHours(0,0,0,0);
  for (let d = new Date(d0); +d <= now; d.setDate(d.getDate() + 1)) {
    const a = Math.max(+d, LAUNCH), b = Math.min(+d + 864e5, now);
    const vis = Math.max(0, total(b) - total(a)), mult = 2.4 + rnd(+d / 864e5) * .7;
    if (vis > 0) list.push([new Date(d), Math.round(vis * mult)]);
  }
  const max = Math.ceil(Math.max(...list.map(v => v[1])) / 400) * 400 || 400;
  const bw = (W - p.l - p.r) / list.length, y = v => Hh - p.b - v / max * (Hh - p.t - p.b);
  let g = '';
  for (let v = 0; v <= max; v += max / 4) g += `<line x1="${p.l}" x2="${W - p.r}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${p.l - 8}" y="${y(v) + 4}" text-anchor="end">${fmt(v)}</text>`;
  list.forEach(([d, v], i) => {
    const x = p.l + i * bw + bw * .2, w = bw * .6, last = i === list.length - 1;
    g += `<rect data-i="${i}" x="${x}" y="${y(v)}" width="${w}" height="${Hh - p.b - y(v)}" rx="5" fill="${last ? '#ff642d' : '#7b5cff'}" opacity="${last ? 1 : .85}"/>`;
    g += `<text x="${x + w / 2}" y="${Hh - 6}" text-anchor="middle">${d.toLocaleDateString('tr-TR', {day: 'numeric', month: 'short'})}</text>`;
  });
  svg.innerHTML = g;
  svg.querySelectorAll('rect').forEach(r => { const [d, v] = list[r.dataset.i];
    r.onmousemove = e => showTip(e, d.toLocaleDateString('tr-TR', {day: 'numeric', month: 'long'}) + ' · ' + fmt(v) + ' görüntüleme' + (+r.dataset.i === list.length - 1 ? ' (bugün, sürüyor)' : ''));
    r.onmouseleave = hideTip; });
}

// ---- canlı akış: her yeni ziyaretçi (sayaç +1) bir satır
const feedItem = (n, now) => {
  const t = timeOf(n), r = rnd(n), r2 = rnd(n + 999);
  const dev = pick(DEVICES, r2), src = pick(SOURCES, rnd(n + 77)), pg = FEED_P[Math.floor(r * FEED_P.length)], city = FEED_C[Math.floor(rnd(n + 5) * FEED_C.length)];
  const mins = Math.max(0, Math.round((now - t) / 6e4));
  return `<li><span class="d">${dev === 'Mobil' ? 'MOB' : dev === 'Tablet' ? 'TAB' : 'PC'}</span><span><strong>${pg}</strong><br><span class="m">${city} · ${src} · ${dev}</span></span><span class="w">${mins < 1 ? 'şimdi' : mins + ' dk önce'}</span></li>`;
};

let last = -1;
// "şu an sitede": her saat başı değişir (3–12 kişi), aynı saat içinde sabit kalır
const liveNow = t => 3 + Math.floor(rnd(Math.floor(t / H) * 3.17 + 55) * 10);
function tick() {
  const now = Date.now(), n = total(now);
  $('total').textContent = fmt(n);
  const mid = new Date(); mid.setHours(0,0,0,0);
  $('today').textContent = fmt(n - total(now - 864e5));
  $('pv').textContent = fmt(n * 2.7);
  $('now').textContent = liveNow(now);
  $('hour').textContent = '+' + fmt(n - total(now - H));
  if (n !== last) {
    bars($('src'), SOURCES, n, '#ff642d'); bars($('dev'), DEVICES, n, '#7b5cff');
    rows($('pages'), PAGES, n * 2.7); rows($('cities'), CITIES, n);
    $('feed').innerHTML = Array.from({length: 8}, (_, i) => feedItem(n - i, now)).join('');
    if (last >= 0) { drawGrow(); drawDaily(); }
    last = n;
  }
}
tick(); const iv2 = setInterval(tick, 1000);
const ro = new ResizeObserver(() => { drawGrow(); drawDaily(); }); ro.observe($('grow')); ro.observe($('daily'));

  return () => { clearInterval(iv2); ro.disconnect(); };
}
