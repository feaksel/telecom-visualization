// Bölüm 00 — Bir Tıkın Anatomisi (3 sahne)
import * as D from '../engine/draw.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const between = (u, a, b) => clamp((u - a) / (b - a), 0, 1);

function bez(p0, p1, p2, s) {
  const m = 1 - s;
  return [m * m * p0[0] + 2 * m * s * p1[0] + s * s * p2[0], m * m * p0[1] + 2 * m * s * p1[1] + s * s * p2[1]];
}

// ---------- küçük ikonlar ----------
function drawPhone(ctx, x, y, col, { scale = 1, alpha = 1, tilt = -0.04 } = {}) {
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.rotate(tilt); ctx.scale(scale, scale);
  D.glowOn(ctx, withAlpha(col, 0.5), 26);
  D.roundRect(ctx, -38, -72, 76, 144, 15); ctx.fillStyle = 'rgba(7,12,22,0.95)'; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2.6; ctx.stroke();
  D.glowOff(ctx);
  const sg = ctx.createLinearGradient(0, -60, 0, 60); sg.addColorStop(0, withAlpha(col, 0.28)); sg.addColorStop(1, withAlpha(col, 0.06));
  D.roundRect(ctx, -31, -58, 62, 114, 8); ctx.fillStyle = sg; ctx.fill();
  D.roundRect(ctx, -10, -66, 20, 4, 2); ctx.fillStyle = withAlpha(col, 0.65); ctx.fill();
  D.line(ctx, -12, 63, 12, 63, { color: withAlpha(col, 0.8), lw: 2.4 });
  ctx.restore();
}
function drawPhoto(ctx, x, y, w, h, { alpha = 1, rot = 0, glow = 0 } = {}) {
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.rotate(rot);
  if (glow) { ctx.shadowColor = 'rgba(90,215,232,0.6)'; ctx.shadowBlur = glow; }
  D.roundRect(ctx, -w / 2, -h / 2, w, h, w * 0.11); ctx.fillStyle = '#0c1628'; ctx.fill();
  ctx.shadowBlur = 0;
  D.roundRect(ctx, -w / 2 + 3, -h / 2 + 3, w - 6, h - 6, w * 0.09); ctx.save(); ctx.clip();
  const g = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); g.addColorStop(0, '#3a6ea8'); g.addColorStop(0.55, '#f08a5d'); g.addColorStop(1, '#f6b64e'); ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h);
  // dağlar & güneş
  ctx.fillStyle = 'rgba(16,28,52,0.8)'; ctx.beginPath(); ctx.moveTo(-w / 2, h / 2); ctx.lineTo(-w * 0.2, -h * 0.02); ctx.lineTo(0, h * 0.16); ctx.lineTo(w * 0.22, -h * 0.12); ctx.lineTo(w / 2, h / 2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,236,190,0.95)'; ctx.beginPath(); ctx.arc(w * 0.18, -h * 0.2, w * 0.11, 0, TAU); ctx.fill();
  ctx.restore();
  D.roundRect(ctx, -w / 2, -h / 2, w, h, w * 0.11); ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.restore();
}
function drawTower(ctx, x, y, col, t, alpha = 1) {
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y);
  ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-20, 52); ctx.lineTo(0, -44); ctx.lineTo(20, 52); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-13, 24); ctx.lineTo(13, 24); ctx.moveTo(-8, 0); ctx.lineTo(8, 0); ctx.moveTo(-15, 30); ctx.lineTo(11, 2); ctx.moveTo(15, 30); ctx.lineTo(-11, 2); ctx.stroke();
  D.circle(ctx, 0, -48, 5.5, { fill: col });
  ctx.lineWidth = 2.2;
  for (let i = 0; i < 3; i++) {
    const rr = 26 + i * 20, a = 0.62 - i * 0.17 + 0.12 * Math.sin(t * 2.2 + i);
    ctx.globalAlpha = alpha * a; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(0, -48, rr, -0.72, 0.72); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -48, rr, Math.PI - 0.72, Math.PI + 0.72); ctx.stroke();
  }
  ctx.restore();
}
function drawDataCenter(ctx, x, y, col, t, alpha = 1) {
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y);
  D.glowOn(ctx, withAlpha(col, 0.45), 24);
  D.roundRect(ctx, -66, -72, 132, 144, 14); ctx.fillStyle = 'rgba(7,12,22,0.95)'; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.stroke();
  D.glowOff(ctx);
  for (let i = 0; i < 4; i++) {
    const yy = -56 + i * 30;
    D.roundRect(ctx, -52, yy, 104, 22, 5); ctx.fillStyle = 'rgba(255,255,255,0.045)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1; ctx.stroke();
    for (let k = 0; k < 3; k++) {
      const on = Math.sin(t * (3.2 + i * 0.7 + k * 1.3) + i * 2 + k) > 0.1;
      D.circle(ctx, -42 + k * 10, yy + 11, 2.6, { fill: on ? (k === 0 ? col : '#6ee7a8') : 'rgba(255,255,255,0.15)' });
    }
    for (let k = 0; k < 4; k++) D.line(ctx, -8 + k * 13, yy + 7, -8 + k * 13, yy + 15, { color: 'rgba(255,255,255,0.16)', lw: 2.2 });
  }
  ctx.restore();
}

// ===========================================================================
// SAHNE 1 — Yolculuk Başlıyor
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b, W } = E;
  E.header('Yolculuk Başlıyor', 'Bir tık: fotoğraf binlerce parçaya bölünür, radyoya biner, fibere atlar ve ekrana döner.');
  const v = '#a78bfa', g = '#6ee7a8';

  const P = [
    { name: 'DOKUN', sub: 'fotoğraf → bitler', x: 150, y: 472 },
    { name: 'RADYO', sub: 'Wi-Fi / 5G · baz istasyonu', x: 520, y: 472 },
    { name: 'FİBER', sub: 'omurga · veri merkezi', x: 990, y: 472 },
    { name: 'EKRAN', sub: 'bitler → fotoğraf', x: 1440, y: 472 },
  ];
  const k1 = ep(u, 0.02, 0.12), k2 = ep(u, 0.16, 0.28), k3 = ep(u, 0.34, 0.5), k4 = ep(u, 0.64, 0.78);

  // Yol: telefon → kule (radyo yayı), kule → veri merkezi (fiber), veri merkezi → telefon (bulut/radyo)
  const p0 = [212, 448], c1 = [320, 292], p1 = [512, 400];
  const f0 = [586, 470], f1 = [760, 610], f2 = [924, 470];
  const q0 = [1052, 420], c3 = [1240, 300], q1 = [1376, 448];

  // Radyo yayları (sol)
  ctx.save();
  for (let i = 0; i < 3; i++) {
    ctx.globalAlpha = 0.2 + 0.16 * k2;
    ctx.strokeStyle = b; ctx.lineWidth = 2;
    ctx.beginPath();
    const rr = 22 + i * 26;
    ctx.arc(330, 368, rr, -0.9 - 0.12 * i, 0.4 + 0.12 * i);
    ctx.stroke();
  }
  ctx.restore();
  // Fiber demeti (orta): üç parlak eğri
  const fiberCols = [b, a, v];
  for (let li = 0; li < 3; li++) {
    ctx.save(); ctx.globalAlpha = 0.55 * k3 + 0.12;
    ctx.strokeStyle = fiberCols[li]; ctx.lineWidth = li === 1 ? 3 : 2; ctx.lineCap = 'round';
    if (li === 1) { ctx.shadowColor = b; ctx.shadowBlur = 16; }
    ctx.beginPath();
    for (let i = 0; i <= 50; i++) {
      const s = i / 50; const q = bez(f0, f1, f2, s);
      const off = (li - 1) * 9 + Math.sin(s * Math.PI) * (li - 1) * 8;
      const x = q[0], y = q[1] + off;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke(); ctx.restore();
  }
  // Sağ yay (hafif)
  ctx.save(); ctx.strokeStyle = withAlpha(g, 0.32 * k4 + 0.08); ctx.lineWidth = 2; ctx.setLineDash([3, 8]);
  ctx.beginPath(); const qm = bez(q0, c3, q1, 0.5); ctx.moveTo(q0[0], q0[1]); ctx.quadraticCurveTo(c3[0], c3[1], q1[0], q1[1]); ctx.stroke(); ctx.restore();

  // Paketler — güzergâhın her segmenti, anlatımla eşzamanlı açılır
  const pktColors = [a, b, v, g];
  const total = 20;
  const pathAt = (s) => {
    if (s < 0.32) return bez(p0, c1, p1, s / 0.32);
    if (s < 0.68) return bez(f0, f1, f2, (s - 0.32) / 0.36);
    return bez(q0, c3, q1, (s - 0.68) / 0.32);
  };
  for (let i = 0; i < total; i++) {
    const s = mod(t * 0.105 + i / total, 1);
    const gate = s < 0.32 ? k2 : s < 0.68 ? k3 : k4;
    if (gate <= 0.001) continue;
    const [px, py] = pathAt(s);
    const col = pktColors[i % 4];
    const env = Math.min(1, s * 12, (1 - s) * 12);
    // kuyruk
    for (let k = 1; k <= 3; k++) {
      const s2 = mod(s - k * 0.009, 1); const [tx, ty] = pathAt(s2);
      D.circle(ctx, tx, ty, 7 - k * 1.4, { fill: col, alpha: gate * env * 0.14 * (1 - k / 4) });
    }
    ctx.save(); ctx.globalAlpha = gate * env; ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 14;
    ctx.translate(px, py); ctx.rotate(Math.sin(t * 0.8 + i) * 0.25);
    D.roundRect(ctx, -8, -8, 16, 16, 4); ctx.fill();
    ctx.restore();
  }

  // İstasyonlar
  drawPhone(ctx, P[0].x, P[0].y, a, { scale: 0.92 });
  // Dokunma halkaları
  if (u < 0.28) {
    for (let i = 0; i < 3; i++) {
      const rip = mod((u * 3.4) + i / 3, 1);
      D.circle(ctx, P[0].x + 4, P[0].y + 6, 16 + rip * 70, { stroke: withAlpha(a, (1 - rip) * 0.5 * (1 - prog(u, 0.22, 0.28))), lw: 2.2 });
    }
  }
  // Telefondan çıkan fotoğraf
  if (u > 0.06 && u < 0.36) {
    const out = ep(u, 0.06, 0.2);
    const px = lerp(P[0].x + 8, 330, out), py = lerp(P[0].y - 22, 322, out) - Math.sin(out * Math.PI) * 18;
    drawPhoto(ctx, px, py, 118, 88, { alpha: 1 - ep(u, 0.22, 0.34), rot: -0.08 + out * 0.16, glow: 22 });
    D.tag(ctx, px + 8, py - 68, '3 MB ≈ 24 Mbit', { color: '#0a0c12', bg: a, size: 13, align: 'center', weight: 700, upper: false, alpha: 1 - ep(u, 0.24, 0.34), family: 'mono' });
  }
  // Küçük uçan pikseller (fotoğraf dağılırken)
  if (u > 0.2 && u < 0.42) {
    for (let i = 0; i < 9; i++) {
      const k = ep(u, 0.2 + i * 0.006, 0.34 + i * 0.006);
      const ang = -0.9 + i * 0.22;
      const x = lerp(330, 430 + Math.cos(ang) * 130, k), y = lerp(322, 360 + Math.sin(ang) * 60, k);
      ctx.save(); ctx.globalAlpha = (1 - ep(u, 0.34, 0.43)) * 0.9; ctx.fillStyle = pktColors[i % 4]; ctx.shadowColor = pktColors[i % 4]; ctx.shadowBlur = 10;
      D.roundRect(ctx, x - 5, y - 5, 10, 10, 2); ctx.fill(); ctx.restore();
    }
  }
  drawTower(ctx, P[1].x, P[1].y - 8, b, t, 0.6 + 0.4 * k2);
  drawDataCenter(ctx, P[2].x, P[2].y, v, t, 0.6 + 0.4 * k3);
  drawPhone(ctx, P[3].x, P[3].y, g, { scale: 0.92, tilt: 0.04 });
  // Alıcı telefonda fotoğraf belirir
  if (u > 0.76) {
    const gk = ep(u, 0.76, 0.88);
    drawPhoto(ctx, P[3].x, P[3].y - 4, 60 * gk, 46 * gk, { alpha: gk, glow: 18 });
    D.tag(ctx, P[3].x, P[3].y - 92, '✓ iletildi', { color: '#08120c', bg: g, size: 12.5, align: 'center', weight: 700, upper: false, alpha: gk });
  }

  // Adım çiplerı (yolun üstünde)
  const chips = [
    { l: '01 · DOKUN', x: 150, y: 236, on: ep(u, 0.0, 0.08), c: a },
    { l: '02 · RADYO', x: 520, y: 236, on: ep(u, 0.12, 0.22), c: b },
    { l: '03 · FİBER', x: 765, y: 644, on: ep(u, 0.3, 0.42), c: v },
    { l: '04 · VERİ MERKEZİ', x: 990, y: 236, on: ep(u, 0.46, 0.58), c: v },
    { l: '05 · EKRAN', x: 1440, y: 236, on: ep(u, 0.62, 0.74), c: g },
  ];
  chips.forEach((ch) => {
    D.tag(ctx, ch.x, ch.y, ch.l, { color: ch.on > 0.5 ? '#07101a' : withAlpha('#dbe8fb', 0.55), bg: ch.on > 0.5 ? ch.c : 'rgba(255,255,255,0.045)', border: ch.on > 0.5 ? null : 'rgba(255,255,255,0.1)', size: 13.5, align: 'center', upper: true, ls: 0.8, weight: 700, alpha: ch.on * 0.95 + 0.15 });
  });
  // istasyon adları
  [[P[0].x, 590, 'TELEFON'], [P[1].x, 590, 'BAZ İSTASYONU'], [P[2].x, 590, 'VERİ MERKEZİ'], [P[3].x, 590, 'ALICI TELEFON']].forEach(([x, y, s]) => {
    D.text(ctx, s, x, y, { size: 12, family: 'mono', weight: 600, color: 'rgba(210,226,247,0.5)', align: 'center', ls: 1.4 });
  });
  // Alt bilgi kartları (gecikme)
  const foot = ep(u, 0.78, 0.9);
  const info = [['RADYO', 'birkaç ms'], ['FİBER', '5 µs / km'], ['UÇTAN UCA', '~100 ms'], ['İNSAN ALGISI', '~100–200 ms']];
  const widths = [208, 208, 208, 240]; let fx = 164;
  info.forEach(([l, val], i) => {
    const w = widths[i];
    D.panel(ctx, fx, 668, w, 64, { fill: 'rgba(9,15,27,0.72)', stroke: withAlpha(i === 2 ? b : '#ffffff', i === 2 ? 0.32 : 0.09), r: 14, alpha: foot });
    D.text(ctx, l, fx + 16, 692, { size: 10.5, family: 'mono', weight: 600, color: i === 2 ? b : 'rgba(208,224,246,0.5)', ls: 1.3, alpha: foot });
    D.text(ctx, val, fx + 16, 716, { size: 19, family: 'display', weight: 600, color: '#f5f9fe', alpha: foot });
    fx += w + 18;
  });
}

// ===========================================================================
// SAHNE 2 — Görünmeyen Katmanlar
// ===========================================================================
const LAYERS = [
  { name: 'FİZİKSEL KATMAN', sub: 'Bakır · Fiber · Radyo dalgası', color: '#f6b64e', terms: ['Bakır çift', 'Fiber', 'Radyo dalgası'],
    desc: 'Bitler burada gerçek fiziksel işarete dönüşür: gerilim, ışık darbesi ya da elektromanyetik dalga. Hızı ve menzili belirleyen fizik buradadır.', mini: 'wave' },
  { name: 'MODÜLASYON (PHY)', sub: 'I/Q · QAM · OFDM · MIMO', color: '#5ad7e8', terms: ['QAM', 'OFDM', 'MIMO'],
    desc: 'Bitler sembollere, semboller taşıyıcı dalganın genliğine, fazına ve frekansına yazılır. Kanal kalitesine göre kademe uyarlanır.', mini: 'qam' },
  { name: 'KODLAMA & HATA KONTROLÜ', sub: 'LDPC · Polar · CRC · FEC', color: '#a78bfa', terms: ['LDPC', 'Polar', 'CRC-32'],
    desc: 'Gürültünün bozduğu bitler ek denetim bitleriyle yakalanır ve düzeltilir; çerçeve bütünlüğü CRC ile sınanır. Güvenilirlik buradan gelir.', mini: 'bits' },
  { name: 'PROTOKOLLER (AĞ & TAŞIMA)', sub: 'IP · TCP / QUIC · TLS', color: '#6ee7a8', terms: ['IP', 'TCP', 'QUIC', 'TLS 1.3'],
    desc: 'Paketler adreslenir, yönlendirilir, sıraya konur; kaybolanlar yeniden gönderilir ve veri uçtan uca şifrelenir. İnternet bu katmanda kurulur.', mini: 'packets' },
  { name: 'UYGULAMA', sub: 'HTTP/3 · Fotoğraf · Video', color: '#f5f8fd', terms: ['HTTP/3', 'Medya', 'API'],
    desc: 'Kullanıcının gördüğü anlam burada yaşar: fotoğraf, mesaj, video, web sayfası. Uygulama, alt katmanların ayrıntılarını bilmek zorunda değildir.', mini: 'photo' },
];

function layerMini(ctx, type, x, y, w, h, col, t) {
  ctx.save();
  D.panel(ctx, x, y, w, h, { fill: 'rgba(4,8,15,0.62)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
  ctx.save(); D.roundRect(ctx, x, y, w, h, 12); ctx.clip();
  const cy = y + h / 2;
  if (type === 'wave') {
    const cols = ['#f6b64e', '#5ad7e8', '#a78bfa'];
    cols.forEach((c2, i) => D.plot(ctx, (uu) => Math.sin(TAU * 2.2 * uu * (i + 1) - t * (1.5 + i * 0.4)), { x: x + 12, y: cy + (i - 1) * 10, w: w - 24, amp: 13, color: c2, lw: 2, alpha: i === 0 ? 0.95 : 0.55, samples: 80, glow: i === 0 ? 8 : 0 }));
  } else if (type === 'qam') {
    const cx = x + w / 2;
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const px = cx + (i - 1.5) * 22, py = cy + (j - 1.5) * 15; D.circle(ctx, px, py, 2.6, { fill: col, alpha: 0.8 }); D.circle(ctx, px + 4 * Math.sin(t * 1.7 + i + j * 2), py + 3 * Math.cos(t * 1.3 + j), 1.6, { fill: 'rgba(255,255,255,0.6)' }); }
  } else if (type === 'bits') {
    const bits = '101100101'; for (let i = 0; i < 9; i++) { const on = bits[i] === '1'; D.roundRect(ctx, x + 14 + i * ((w - 28) / 9), cy - 10, (w - 28) / 9 - 5, 20, 4); ctx.fillStyle = on ? withAlpha(col, 0.26) : 'rgba(255,255,255,0.05)'; ctx.fill(); D.text(ctx, bits[i], x + 14 + i * ((w - 28) / 9) + ((w - 28) / 9 - 5) / 2, cy + 1, { size: 11.5, family: 'mono', weight: 600, color: on ? col : 'rgba(255,255,255,0.42)', align: 'center', baseline: 'middle' }); }
  } else if (type === 'packets') {
    const cols = ['#6ee7a8', '#5ad7e8', '#f6b64e', '#a78bfa'];
    for (let i = 0; i < 6; i++) { const px = x + 22 + mod(i * 42 + t * 34, w - 44); D.roundRect(ctx, px, cy - 8 + ((i % 3) - 1) * 13, 26, 13, 3); ctx.fillStyle = withAlpha(cols[i % 4], 0.75); ctx.fill(); }
  } else {
    drawPhoto(ctx, x + w / 2, cy, 70, 48, { rot: -0.03, glow: 8 });
  }
  ctx.restore(); ctx.restore();
}

function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Görünmeyen Katmanlar', 'Her katman üsttekine servis verir, alttakinin ayrıntısını saklar. Aşağıdan yukarı: fizikten anlama.');
  const p = ease.inOutCubic(prog(u, 0.03, 0.95));
  const active = clamp(Math.floor(Math.min(4, p * 5 - 0.0001)), 0, 4);
  const frac = clamp(p * 5 - active, 0, 1);
  const yTop = 268, yBot = 630, yOf = (i) => yBot - i * 88;
  const yBit = lerp(yBot, yTop, clamp(p, 0, 1) * 1.0); // 0..1 → alt→üst
  // Sol dikey ray
  D.line(ctx, 92, 236, 92, 672, { color: 'rgba(255,255,255,0.12)', lw: 2 });
  D.arrow(ctx, 92, 640, 92, 250, { color: 'rgba(255,255,255,0.24)', lw: 1.6, head: 9 });
  ctx.save(); ctx.translate(50, 454); ctx.rotate(-Math.PI / 2);
  D.text(ctx, 'SOYUTLAMA  →  FİZİKTEN ANLAMA', 0, 0, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(208,224,246,0.42)', align: 'center', ls: 1.8 });
  ctx.restore();
  for (let i = 0; i < 5; i++) {
    const yc = yOf(i), isA = i === active, passed = i < active;
    D.circle(ctx, 92, yc, isA ? 7 : 4, { fill: isA ? LAYERS[i].color : passed ? withAlpha(LAYERS[i].color, 0.55) : 'rgba(255,255,255,0.18)' });
    // Katman levhası
    const xx = 132 + (isA ? 16 : 0), yy = yc - 34, ww = 916, hh = 68;
    const sl = ease.outCubic(frac);
    D.panel(ctx, xx, yy, ww, hh, {
      fill: isA ? D.mix('#0a1220', LAYERS[i].color, 0.15) : 'rgba(9,15,27,0.75)',
      stroke: isA ? withAlpha(LAYERS[i].color, 0.55) : 'rgba(255,255,255,0.085)', r: 18, alpha: isA ? 1 : passed ? 0.82 : 0.58, shadow: isA,
    });
    ctx.save(); ctx.globalAlpha = isA ? 1 : passed ? 0.8 : 0.58;
    if (isA) {
      ctx.save(); ctx.shadowColor = LAYERS[i].color; ctx.shadowBlur = 16; D.roundRect(ctx, xx + 14, yy + 16, 5, hh - 32, 2.5); ctx.fillStyle = LAYERS[i].color; ctx.fill(); ctx.restore();
    } else { D.roundRect(ctx, xx + 14, yy + 16, 4, hh - 32, 2); ctx.fillStyle = withAlpha(LAYERS[i].color, 0.55); ctx.fill(); }
    D.text(ctx, `0${i + 1}`, xx + 34, yc + 2, { size: 19, family: 'display', weight: 600, color: withAlpha(LAYERS[i].color, isA ? 1 : 0.65), baseline: 'middle', ls: -0.5 });
    D.text(ctx, LAYERS[i].name, xx + 84, yc - 6, { size: 23, family: 'display', weight: 600, color: isA ? '#f8fafd' : 'rgba(238,244,253,0.86)', baseline: 'middle', ls: -0.4 });
    D.text(ctx, LAYERS[i].sub, xx + 84, yc + 18, { size: 12.5, family: 'mono', color: withAlpha(LAYERS[i].color, isA ? 0.95 : 0.62) });
    layerMini(ctx, LAYERS[i].mini, xx + ww - 244, yc - 24, 224, 48, LAYERS[i].color, t);
    ctx.restore();
  }
  // Yükselen "bit" kapsülü (ray üzerinde)
  ctx.save();
  ctx.shadowColor = LAYERS[active].color; ctx.shadowBlur = 20;
  D.roundRect(ctx, 74, yBit - 15, 36, 30, 10); ctx.fillStyle = '#0a1120'; ctx.fill(); ctx.strokeStyle = LAYERS[active].color; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.restore();
  D.text(ctx, '01', 92, yBit + 1, { size: 11, family: 'mono', weight: 700, color: LAYERS[active].color, align: 'center', baseline: 'middle' });

  // Sağ detay kartı
  const L = LAYERS[active], col = L.color;
  const dx = 1116, dy = 240, dw = 390, dh = 470;
  D.panel(ctx, dx, dy, dw, dh, { fill: 'rgba(7,12,22,0.84)', stroke: withAlpha(col, 0.3), r: 22, shadow: true });
  D.text(ctx, `KATMAN 0${active + 1} / 05`, dx + 26, dy + 36, { size: 11, family: 'mono', weight: 600, color: col, ls: 1.5 });
  // aktif ilerleme noktaları (sağ üst)
  for (let i = 0; i < 5; i++) {
    D.roundRect(ctx, dx + dw - 104 + i * 17, dy + 30, i === active ? 13 : 8, 4, 2);
    ctx.fillStyle = i === active ? col : (i < active ? withAlpha(col, 0.45) : 'rgba(255,255,255,0.16)'); ctx.fill();
  }
  // isim (gerekirse 2 satır)
  const nm = L.name;
  D.text(ctx, nm, dx + 26, dy + 80, { size: 27, family: 'display', weight: 600, color: '#f7f9fd', maxWidth: dw - 52, ls: -0.7 });
  D.text(ctx, L.sub, dx + 26, dy + 108, { size: 13, family: 'mono', color: withAlpha(col, 0.95) });
  D.line(ctx, dx + 26, dy + 128, dx + dw - 26, dy + 128, { color: 'rgba(255,255,255,0.09)', lw: 1 });
  D.paragraph(ctx, L.desc, dx + 26, dy + 160, dw - 52, { size: 17, weight: 500, color: 'rgba(222,233,247,0.86)', lh: 1.58, maxLines: 6 });
  // terim çipleri
  let tx = dx + 26;
  L.terms.forEach((term) => {
    const w = D.measureTag(ctx, term, { size: 12.5, padX: 11, upper: false, ls: 0.3 });
    if (tx + w > dx + dw - 22) { tx = dx + 26; }
    D.tag(ctx, tx, dy + 326, term, { color: col, bg: withAlpha(col, 0.1), border: withAlpha(col, 0.28), size: 12.5, upper: false, padX: 11, ls: 0.3 });
    tx += w + 8;
  });
  // mini görsel alanı
  layerMini(ctx, L.mini, dx + 26, dy + 356, dw - 52, 62, col, t);
  D.text(ctx, '“Her katman, üstteki için görünmez bir hizmet sunar.”', dx + 26, dy + dh - 20, { size: 11.2, family: 'mono', italic: true, color: 'rgba(208,224,244,0.52)', maxWidth: dw - 52 });
}

// ===========================================================================
// SAHNE 3 — Yüz Elli Yıllık Zincir (İki Asırlık Zincir)
// ===========================================================================
const MILE = [
  { y: '1837', t: 'Mors telgrafı', s: 'Elektrikle ilk uzak mesafe', c: '#f6b64e' },
  { y: '1865', t: 'Maxwell denklemleri', s: 'Işığın elektromanyetik doğası', c: '#ffb454' },
  { y: '1876', t: 'Telefon', s: 'Ses, değişken akıma dönüşür', c: '#e9a76b' },
  { y: '1887', t: 'Hertz deneyi', s: 'Radyo dalgaları kanıtlanır', c: '#ff6ac1' },
  { y: '1901', t: 'Atlantik ötesi radyo', s: 'Marconi: kablosuz kıtalar arası', c: '#ff8a4c' },
  { y: '1948', t: 'Shannon teorisi', s: 'Bit, entropi, kanal kapasitesi', c: '#a78bfa' },
  { y: '1969', t: 'ARPANET', s: 'İlk paket anahtarlamalı ağ', c: '#7dd3fc' },
  { y: '1973', t: 'Ethernet & cep telefonu', s: 'Yerel ağ ve mobilin doğuşu', c: '#7dd3fc' },
  { y: '1988', t: 'TAT-8 fiber', s: 'Atlantik’te ışıkla iletişim', c: '#5fe3ff' },
  { y: '1991', t: 'GSM', s: 'Dijital hücresel çağ', c: '#ff8a4c' },
  { y: '1999', t: 'Wi-Fi & 3G', s: 'Kablosuz yerlere ve ceplere', c: '#62b6ff' },
  { y: '2009', t: '4G LTE', s: 'Tamamen IP mobil geniş bant', c: '#ff8a4c' },
  { y: '2019', t: '5G NR', s: 'mmWave, Massive MIMO, dilimler', c: '#62b6ff' },
  { y: '2024', t: '800G & Wi-Fi 7 & PQC', s: 'Eşevreli ışık, 320 MHz, kuantum sonrası', c: '#8fd3ff' },
  { y: '2026', t: '1,6T Ethernet & 5G TR', s: 'Tek fiberde onlarca Tbit/s', c: '#c4a1ff' },
];

function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b, W } = E;
  E.header('İki Asırlık Zincir', 'Her sıçrama öncekinin üzerine tuğla koydu. Tek soru: bilgiyi en verimli nasıl taşırız?');
  const N = MILE.length, gapX = 252, startX = 240;
  const railY = 486;
  const viewW = W;
  const camStart = startX - 170, camEnd = startX + (N - 1) * gapX - (viewW - 190);
  const pan = ease.inOutSine(prog(u, 0.04, 0.86));
  const cam = lerp(camStart, camEnd, pan);
  const midWorld = cam + viewW * 0.5;

  // Ufuk çizgileri / dekor
  const g = ctx.createLinearGradient(0, railY - 140, 0, railY + 160);
  g.addColorStop(0, withAlpha(a, 0)); g.addColorStop(0.5, withAlpha(a, 0.07)); g.addColorStop(1, withAlpha(b, 0));
  ctx.fillStyle = g; ctx.fillRect(80, railY - 140, W - 160, 300);

  // Ray
  const rx0 = cam - 60, rx1 = cam + viewW + 60;
  const rg = ctx.createLinearGradient(100, 0, W - 100, 0);
  rg.addColorStop(0, 'rgba(255,255,255,0)'); rg.addColorStop(0.08, withAlpha(a, 0.5)); rg.addColorStop(0.5, withAlpha(b, 0.65)); rg.addColorStop(0.92, withAlpha(a, 0.5)); rg.addColorStop(1, 'rgba(255,255,255,0)');
  D.line(ctx, 80, railY, W - 80, railY, { color: rg, lw: 2 });
  // ray üzerinde akan ışık
  for (let i = 0; i < 4; i++) {
    const s = mod(t * 0.055 + i / 4, 1);
    const wx = cam + s * viewW; const sx = wx - cam;
    if (sx > 90 && sx < W - 90) D.glowDot(ctx, sx, railY, 2.6, i % 2 ? a : b, 14, 0.65 * Math.min(1, s * 10, (1 - s) * 10));
  }

  MILE.forEach((m, i) => {
    const wx = startX + i * gapX;
    const sx = wx - cam;
    if (sx < -220 || sx > W + 220) return;
    const near = 1 - clamp(Math.abs(wx - midWorld) / 330, 0, 1);
    const passed = wx < midWorld + 30;
    const act = clamp(near * 1.35, 0, 1) * (passed ? 1 : 0.55);
    const above = i % 2 === 0;
    // bağlantı çizgisi
    D.line(ctx, sx, railY, sx, above ? railY - 54 : railY + 54, { color: withAlpha(m.c, passed ? 0.5 : 0.2), lw: 1.6 });
    // düğüm
    D.circle(ctx, sx, railY, 13 + act * 3, { fill: 'rgba(7,12,22,0.96)', stroke: withAlpha(m.c, passed ? 0.85 : 0.3), lw: 2.2 });
    if (passed) D.glowDot(ctx, sx, railY, 4.2 + act * 1.6, m.c, 18, 0.6 + 0.4 * act);
    else D.circle(ctx, sx, railY, 4.2, { fill: 'rgba(255,255,255,0.3)' });
    // yıl
    D.text(ctx, m.y, sx, above ? railY - 30 : railY + 42, { size: 13.5, family: 'mono', weight: 600, color: passed ? m.c : 'rgba(208,224,246,0.45)', align: 'center', ls: 0.6 });
    // kart
    const cw = 220, chh = 112;
    const cx = sx - cw / 2, cy = above ? railY - 184 : railY + 66;
    D.panel(ctx, cx, cy, cw, chh, {
      fill: passed ? D.mix('#0a1220', m.c, 0.07 + 0.08 * act) : 'rgba(8,13,24,0.68)',
      stroke: passed ? withAlpha(m.c, 0.22 + 0.4 * act) : 'rgba(255,255,255,0.07)', r: 16, alpha: passed ? 1 : 0.62, shadow: act > 0.5,
    });
    D.roundRect(ctx, cx + 16, cy + 16, 4, 18, 2); ctx.fillStyle = passed ? m.c : 'rgba(255,255,255,0.25)'; ctx.fill();
    D.text(ctx, m.t, cx + 28, cy + 31, { size: 15.5, family: 'display', weight: 600, color: passed ? '#f6f9fd' : 'rgba(236,244,253,0.78)', maxWidth: cw - 40, ls: -0.2 });
    D.paragraph(ctx, m.s, cx + 16, cy + 62, cw - 32, { size: 12.8, weight: 500, color: passed ? 'rgba(214,229,247,0.72)' : 'rgba(204,220,242,0.5)', lh: 1.5, maxLines: 2 });
    D.text(ctx, `${String(i + 1).padStart(2, '0')} / ${N}`, cx + cw - 14, cy + chh - 12, { size: 9.5, family: 'mono', color: withAlpha(m.c, passed ? 0.55 : 0.22), align: 'right', ls: 0.6 });
  });

  // Kenar yumuşatma: kayan zaman çizelgesi kadrajdan yumuşakça çıkar
  const cy0 = 268, chh2 = 424;
  const fadeL = ctx.createLinearGradient(0, 0, 110, 0); fadeL.addColorStop(0, 'rgba(5,7,13,0.96)'); fadeL.addColorStop(1, 'rgba(5,7,13,0)');
  ctx.fillStyle = fadeL; ctx.fillRect(0, cy0, 110, chh2);
  const fadeR = ctx.createLinearGradient(W - 110, 0, W, 0); fadeR.addColorStop(0, 'rgba(5,7,13,0)'); fadeR.addColorStop(1, 'rgba(5,7,13,0.96)');
  ctx.fillStyle = fadeR; ctx.fillRect(W - 110, cy0, 110, chh2);

  // Köşe bilgi: yıl aralığı + ölçek
  D.text(ctx, '1837', 86, 204, { size: 12, family: 'mono', weight: 600, color: 'rgba(214,229,247,0.5)' });
  D.text(ctx, '2026', W - 86, 204, { size: 12, family: 'mono', weight: 600, color: 'rgba(214,229,247,0.5)', align: 'right' });
  D.line(ctx, 134, 199, W - 134, 199, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  // Geçen düğümlerin ilerleme çubuğu
  D.roundRect(ctx, 86, 752, W - 172, 4, 2); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  ctx.save(); ctx.shadowColor = b; ctx.shadowBlur = 10; const pw = (W - 172) * pan; D.roundRect(ctx, 86, 752, Math.max(4, pw), 4, 2);
  const pg = ctx.createLinearGradient(86, 0, 86 + pw, 0); pg.addColorStop(0, '#f6b64e'); pg.addColorStop(0.5, '#ff8a4c'); pg.addColorStop(1, '#8fd3ff'); ctx.fillStyle = pg; ctx.fill(); ctx.restore();

  // Final soru kartı
  const fin = ep(u, 0.88, 0.94);
  if (fin > 0.001) {
    ctx.save(); ctx.globalAlpha = fin;
    ctx.fillStyle = `rgba(4,7,13,${0.72 * fin})`; ctx.fillRect(0, 150, W, 620);
    D.panel(ctx, 300, 292, 1000, 340, { fill: 'rgba(8,13,24,0.94)', stroke: withAlpha(b, 0.35), r: 26, shadow: true });
    D.text(ctx, 'BİR SONRAKİ ADIM', 800, 344, { size: 12.5, family: 'mono', weight: 600, color: b, align: 'center', ls: 2.2 });
    D.paragraph(ctx, 'Bilgiyi bozmadan, en hızlı ve en verimli biçimde nasıl taşırız?', 380, 412, 840, { size: 36, weight: 600, family: 'display', color: '#f7f9fd', align: 'center', lh: 1.18, maxLines: 2 });
    D.text(ctx, 'Cevap: elektrik ve manyetizma, Fourier ve Shannon, antenler ve fiberler, kodlar ve protokoller.', 800, 532, { size: 17.5, family: 'body', weight: 500, color: 'rgba(214,228,246,0.72)', align: 'center' });
    D.tag(ctx, 800, 582, 'YOLCULUK BAŞLIYOR  →  01 · SİNYALİN GRAMERİ', { color: '#07101a', bg: a, size: 13.5, align: 'center', weight: 700, upper: true, ls: 1.0 });
    ctx.restore();
  }
}

export function renderCh00(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else scene3(E);
}
