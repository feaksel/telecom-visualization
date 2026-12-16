// Bölüm 02 — Görünmeyen Kuvvet (5 sahne)
import * as D from '../engine/draw.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const fmt = (n, d = 1) => Number(n).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });
const CY = '#5ad7e8', GR = '#6ee7a8', VI = '#a78bfa';

// ---------- Sahne 1: Yükler ve Alanlar ----------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Yükler ve Alanlar', 'Bir yük çevresine alan yazar; kuvvet bu alanla etkileşimden doğar. Hareket eden yük manyetik alan da taşır.');
  // Sol: Coulomb + E alanı
  const L = { x: 44, y: 222, w: 908, h: 440 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.58)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'ELEKTRİK ALAN & COULOMB KUVVETİ', L.x + 22, L.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const qx = 230, qy = 460, rBase = 3.4 + 0.9 * Math.sin(t * 0.45);
  const rPx = rBase * 62; // test yükü uzaklığı (görsel)
  const tx = qx + rPx * 1.55, ty = qy - 16;
  // alan çizgileri
  const lineCols = [a, '#ffb454', '#ffd27d', '#ff8a4c', b];
  ctx.save();
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * TAU + 0.08;
    const r0 = 42, r1 = i % 4 === 0 ? 330 : 250;
    const x0 = qx + Math.cos(ang) * r0, y0 = qy + Math.sin(ang) * r0;
    const x1 = qx + Math.cos(ang) * r1, y1 = qy + Math.sin(ang) * r1;
    const grad = ctx.createLinearGradient(x0, y0, x1, y1);
    grad.addColorStop(0, withAlpha(a, 0.55)); grad.addColorStop(1, withAlpha(a, 0));
    ctx.strokeStyle = grad; ctx.lineWidth = 1.6; ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    // ok başı
    const ax = lerp(x0, x1, 0.4), ay = lerp(y0, y1, 0.4);
    ctx.save(); ctx.translate(ax, ay); ctx.rotate(ang); ctx.fillStyle = withAlpha(a, 0.7); ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(-4, -4.5); ctx.lineTo(-4, 4.5); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  ctx.restore();
  // kaynak yük +Q
  const pulse = 0.5 + 0.5 * Math.sin(t * 3);
  ctx.save(); ctx.shadowColor = a; ctx.shadowBlur = 30 + 14 * pulse;
  D.circle(ctx, qx, qy, 36, { fill: '#1a1206', stroke: a, lw: 3.5 }); ctx.restore();
  D.text(ctx, '+Q', qx, qy + 3, { size: 25, family: 'display', weight: 600, color: '#ffe2b0', align: 'center', baseline: 'middle' });
  // test yükü +q
  D.line(ctx, qx + 36, qy, tx - 20, ty, { color: 'rgba(255,255,255,0.25)', lw: 1.4, dash: [5, 5] });
  D.text(ctx, 'r', (qx + tx) / 2, qy + 26, { size: 17, family: 'mono', weight: 600, color: '#f3f8fd', align: 'center', style: 'italic' });
  D.circle(ctx, tx, ty, 20, { fill: '#10202a', stroke: CY, lw: 3 });
  D.glowDot(ctx, tx, ty, 4.5, CY, 14);
  D.text(ctx, '+q', tx + 32, ty - 14, { size: 19, family: 'mono', weight: 600, color: CY });
  // kuvvet oku
  const forceLen = clamp(190 / (rBase * rBase) * 2.2, 34, 170);
  D.arrow(ctx, tx + 20, ty, tx + 20 + forceLen, ty, { color: '#ff7a6b', lw: 4, head: 13 });
  D.text(ctx, 'F', tx + 28 + forceLen, ty - 16, { size: 20, family: 'mono', weight: 700, color: '#ff8d80' });
  D.text(ctx, 'Elektrik alanı E, birim + yüke etkiyen kuvvettir.', L.x + 24, L.y + L.h - 26, { size: 13, family: 'body', color: 'rgba(212,226,246,0.6)' });
  // formül kutusu
  D.panel(ctx, 490, 268, 420, 112, { fill: 'rgba(8,13,24,0.8)', stroke: withAlpha(a, 0.24), r: 16 });
  D.text(ctx, 'COULOMB YASASI', 512, 294, { size: 10, family: 'mono', weight: 600, color: a, ls: 1.2 });
  D.text(ctx, 'F = (1 / 4πε₀) · q₁·q₂ / r²', 512, 326, { size: 19, family: 'mono', weight: 600, color: '#f4f8fd' });
  D.text(ctx, 'r iki katına → kuvvet dörtte bire (1/r²)', 512, 354, { size: 12.5, family: 'body', color: 'rgba(212,226,246,0.62)' });

  // Sağ: hareketli yük → manyetik alan
  const R = { x: 984, y: 222, w: 572, h: 440 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.58)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'HAREKETLİ YÜK → MANYETİK ALAN', R.x + 22, R.y + 30, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1.2 });
  const cxm = R.x + R.w / 2, pathTop = R.y + 78, pathBot = R.y + R.h - 74;
  // akım yolu
  D.line(ctx, cxm, pathTop, cxm, pathBot, { color: 'rgba(255,255,255,0.12)', lw: 2, dash: [5, 6] });
  const qy2 = lerp(pathBot, pathTop, mod(t * 0.22, 1));
  for (let i = 0; i < 3; i++) {
    const yy = pathBot - ((t * 0.22 + i / 3) % 1) * (pathBot - pathTop);
    // B halkaları (yol boyunca)
    for (let k = 0; k < 2; k++) {
      const rr = 38 + k * 34;
      ctx.save(); ctx.strokeStyle = withAlpha(b, 0.28 - k * 0.09); ctx.lineWidth = 1.8; ctx.setLineDash([5, 6]); ctx.lineDashOffset = -t * 30;
      ctx.beginPath(); ctx.ellipse(cxm, yy, rr, rr * 0.36, 0, 0, TAU); ctx.stroke(); ctx.restore();
    }
  }
  // hareketli yük
  ctx.save(); ctx.shadowColor = b; ctx.shadowBlur = 26;
  D.circle(ctx, cxm, qy2, 17, { fill: '#150b1c', stroke: b, lw: 3 }); ctx.restore();
  D.text(ctx, '+', cxm, qy2 + 1, { size: 23, family: 'mono', weight: 700, color: '#ffd6f0', align: 'center', baseline: 'middle' });
  D.arrow(ctx, cxm + 26, qy2 + 16, cxm + 26, qy2 - 40, { color: CY, lw: 3, head: 10 });
  D.text(ctx, 'v', cxm + 42, qy2 - 18, { size: 17, family: 'mono', weight: 600, color: CY });
  // B işareti
  D.tag(ctx, cxm - 136, R.y + 70, 'B manyetik alan halkaları', { color: '#ffd0ec', bg: 'rgba(37,10,28,0.9)', border: withAlpha(b, 0.35), size: 11.5, upper: false, ls: 0.2 });
  D.text(ctx, 'Akım I = hareketli yükler; B ∝ I / r', cxm, R.y + R.h - 42, { size: 14, family: 'mono', weight: 600, color: '#f4f8fd', align: 'center' });
  D.text(ctx, 'Durağan yük yalnızca E; hareketli yük E + B üretir.', cxm, R.y + R.h - 20, { size: 12.5, family: 'body', color: 'rgba(212,226,246,0.58)', align: 'center' });

  // Alt: üç kavram çipi
  const chips = [['E ALANI', 'Yük başına kuvvet: E = F/q', a], ['MADDENİN İÇİ', 'Yükler alanın kaynağı; boşlukta da alan var', CY], ['B ALANI', 'Hareketli yük / akım → manyetik alan', b]];
  chips.forEach(([k, v, c], i) => {
    const x = 44 + i * 508, y = 684;
    D.panel(ctx, x, y, 492, 72, { fill: 'rgba(8,13,24,0.72)', stroke: withAlpha(c, 0.22), r: 15, alpha: ep(u, 0.06 + i * 0.1, 0.2 + i * 0.1) });
    D.roundRect(ctx, x + 16, y + 16, 4, 40, 2); ctx.fillStyle = c; ctx.fill();
    D.text(ctx, k, x + 32, y + 28, { size: 10.5, family: 'mono', weight: 600, color: c, ls: 1.1 });
    D.text(ctx, v, x + 32, y + 52, { size: 15, family: 'display', weight: 600, color: '#f3f8fd' });
  });
}

// ---------- Sahne 2: Maxwell'in Dört Denklemi ----------
function cardBase(ctx, x, y, w, h, active, col) {
  D.panel(ctx, x, y, w, h, { fill: active > 0.5 ? D.mix('#081019', col, 0.08) : 'rgba(6,11,21,0.62)', stroke: active > 0.5 ? withAlpha(col, 0.55) : 'rgba(255,255,255,0.075)', r: 20, shadow: active > 0.5 });
  if (active > 0.5) {
    ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 18; D.roundRect(ctx, x + 18, y + 20, 5, 24, 2.5); ctx.fillStyle = col; ctx.fill(); ctx.restore();
  } else { D.roundRect(ctx, x + 18, y + 20, 4, 24, 2); ctx.fillStyle = withAlpha(col, 0.5); ctx.fill(); }
}

function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header("Maxwell'in Dört Denklemi", 'Dört denklem bütün elektromanyetizmayı özetler. Son terim, ışığın boşlukta kendiliğinden ilerlemesini mümkün kılar.');
  const cols = [a, CY, b, VI];
  // aktif kart: anlatı sırasına göre
  const activeIdx = u < 0.25 ? 0 : u < 0.43 ? 1 : u < 0.6 ? 2 : 3;
  const cards = [
    { x: 50, y: 214, w: 735, h: 256, name: 'I · GAUSS YASASI (E)', eq: '∇·E = ρ / ε₀', sub: 'Yükler elektrik alanın kaynağıdır.' },
    { x: 815, y: 214, w: 735, h: 256, name: 'II · GAUSS YASASI (B)', eq: '∇·B = 0', sub: 'Manyetik tek kutuplu yük yoktur; çizgiler kapalıdır.' },
    { x: 50, y: 490, w: 735, h: 256, name: 'III · FARADAY YASASI', eq: '∇×E = −∂B/∂t', sub: 'Değişen manyetik alan, etrafında elektrik alan doğurur.' },
    { x: 815, y: 490, w: 735, h: 256, name: 'IV · AMPÈRE–MAXWELL', eq: '∇×B = μ₀J + μ₀ε₀ ∂E/∂t', sub: 'Akım ve değişen elektrik alan manyetik alan doğurur.' },
  ];
  cards.forEach((c, i) => {
    const act = i === activeIdx;
    const f = act ? ep(clamp((u - [0, 0.25, 0.43, 0.6][i]) / 0.05, 0, 1), 0, 1) : 0;
    const dim = act ? 1 : 0.6;
    cardBase(ctx, c.x, c.y, c.w, c.h, act, cols[i]);
    ctx.save(); ctx.globalAlpha *= dim;
    D.text(ctx, c.name, c.x + 34, c.y + 40, { size: 13, family: 'mono', weight: 600, color: cols[i], ls: 1.1 });
    D.text(ctx, c.eq, c.x + c.w - 24, c.y + 42, { size: 20, family: 'mono', weight: 600, color: act ? '#f8fbff' : 'rgba(238,245,254,0.75)', align: 'right' });
    D.text(ctx, c.sub, c.x + 34, c.y + c.h - 26, { size: 14.2, family: 'body', weight: 500, color: 'rgba(220,232,247,0.76)' });
    // mini görsel alanı
    const mx = c.x + 34, my = c.y + 64, mw = c.w - 68, mh = c.h - 130;
    if (act) {
      const g = ctx.createLinearGradient(mx, my, mx + mw, my + mh); g.addColorStop(0, withAlpha(cols[i], 0.06)); g.addColorStop(1, 'rgba(255,255,255,0.015)');
      ctx.fillStyle = g; D.roundRect(ctx, mx, my, mw, mh, 14); ctx.fill();
    }
    const cx = mx + mw * 0.34, cy = my + mh / 2;
    if (i === 0) {
      // yükten dışa akı
      const R0 = 22 + 3 * Math.sin(t * 2.4);
      ctx.save(); ctx.shadowColor = cols[0]; ctx.shadowBlur = 18 + 6 * Math.sin(t * 3);
      D.circle(ctx, cx, cy, 20, { fill: '#1a1206', stroke: cols[0], lw: 3 }); ctx.restore();
      D.text(ctx, '+', cx, cy + 1, { size: 22, family: 'mono', weight: 700, color: '#ffe2b0', align: 'center', baseline: 'middle' });
      for (let k = 0; k < 10; k++) {
        const ang = (k / 10) * TAU + 0.2, r1 = 46, r2 = 112 + 8 * Math.sin(t * 1.8 + k);
        D.arrow(ctx, cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1, cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2, { color: withAlpha(cols[0], 0.7), lw: 1.8, head: 7 });
      }
      // Gauss yüzeyi
      D.circle(ctx, cx, cy, 76, { stroke: withAlpha(CY, 0.55), lw: 2.2, dash: [6, 6] });
      D.text(ctx, 'kapalı yüzey', cx + 86, cy - 64, { size: 11.5, family: 'mono', color: CY });
      D.text(ctx, 'akı = q_iç / ε₀', mx + mw - 24, cy + 8, { size: 19, family: 'mono', weight: 600, color: '#f3f8fd', align: 'right' });
      D.text(ctx, 'alan çizgileri yükten doğar', mx + mw - 24, cy + 32, { size: 12.5, family: 'body', color: 'rgba(210,225,246,0.58)', align: 'right' });
    } else if (i === 1) {
      // mıknatıs ve kapalı alan çizgileri
      D.roundRect(ctx, cx - 54, cy - 14, 54, 28, 4); ctx.fillStyle = withAlpha(a, 0.8); ctx.fill();
      D.roundRect(ctx, cx, cy - 14, 54, 28, 4); ctx.fillStyle = withAlpha(CY, 0.8); ctx.fill();
      D.text(ctx, 'N', cx - 28, cy + 1, { size: 15, family: 'mono', weight: 700, color: '#1a1206', align: 'center', baseline: 'middle' });
      D.text(ctx, 'S', cx + 28, cy + 1, { size: 15, family: 'mono', weight: 700, color: '#07101a', align: 'center', baseline: 'middle' });
      ctx.save(); ctx.strokeStyle = withAlpha(CY, 0.7); ctx.lineWidth = 2; ctx.lineCap = 'round';
      for (let k = 0; k < 3; k++) {
        const rr = 64 + k * 28;
        ctx.beginPath(); ctx.ellipse(cx, cy, rr, 34 + k * 20, 0, 0, TAU); ctx.stroke();
      }
      ctx.restore();
      // akan noktalar
      for (let k = 0; k < 5; k++) {
        const s = mod(t * 0.16 + k / 5, 1), ang = s * TAU;
        const px = cx + 92 * Math.cos(ang), py = cy + 46 * Math.sin(ang);
        D.glowDot(ctx, px, py, 3.4, cols[1], 12, 0.9);
      }
      D.text(ctx, '∮ B·dA = 0', mx + mw - 24, cy + 8, { size: 21, family: 'mono', weight: 600, color: '#f3f8fd', align: 'right' });
      D.text(ctx, 'alan çizgileri kapalı halkalar', mx + mw - 24, cy + 33, { size: 12.5, family: 'body', color: 'rgba(210,225,246,0.58)', align: 'right' });
      // tek kutup aranıyor etiketi
      D.tag(ctx, mx + mw - 24, cy - 42, 'tek kutuplu yük: yok', { color: '#ffc6ea', bg: 'rgba(42,10,32,0.8)', border: withAlpha(b, 0.35), size: 10.5, align: 'right', upper: false, ls: 0.2 });
    } else if (i === 2) {
      // değişen B → döngüsel E
      const magY = cy - 12 + 10 * Math.sin(t * 2.6);
      // bobin halkası
      ctx.save(); ctx.strokeStyle = cols[2]; ctx.lineWidth = 4; ctx.shadowColor = cols[2]; ctx.shadowBlur = 14;
      ctx.beginPath(); ctx.ellipse(cx + 12, cy + 8, 58, 34, 0, 0, TAU); ctx.stroke(); ctx.restore();
      // E döngüsü okları
      for (let k = 0; k < 4; k++) {
        const ang = (k / 4) * TAU + t * 0.8, px = cx + 12 + 78 * Math.cos(ang), py = cy + 8 + 54 * Math.sin(ang);
        const tx2 = -Math.sin(ang), ty2 = Math.cos(ang) * 0.7;
        D.arrow(ctx, px, py, px + tx2 * 20, py + ty2 * 20, { color: cols[2], lw: 2.4, head: 8 });
      }
      // mıknatıs
      D.roundRect(ctx, cx - 132, magY - 20, 70, 40, 7); ctx.fillStyle = withAlpha(cols[2], 0.2); ctx.fill(); ctx.strokeStyle = cols[2]; ctx.lineWidth = 2.2; ctx.stroke();
      D.text(ctx, 'B(t)', cx - 97, magY + 1, { size: 14, family: 'mono', weight: 600, color: '#ffd6f3', align: 'center', baseline: 'middle' });
      D.arrow(ctx, cx - 166, magY, cx - 166, magY - 34, { color: CY, lw: 2.2, head: 8, double: true });
      D.text(ctx, 'S', cx - 70, magY, { size: 13, family: 'mono', weight: 700, color: CY, align: 'center', baseline: 'middle' });
      D.text(ctx, 'indüklenen E', cx + 12, cy + 62, { size: 12, family: 'mono', weight: 600, color: cols[2], align: 'center' });
      D.text(ctx, 'ε = −dΦ_B/dt', mx + mw - 24, cy + 8, { size: 21, family: 'mono', weight: 600, color: '#f3f8fd', align: 'right' });
      D.text(ctx, 'jeneratör & trafo prensibi', mx + mw - 24, cy + 33, { size: 12.5, family: 'body', color: 'rgba(210,225,246,0.58)', align: 'right' });
    } else {
      // J + değişen E → B ; tel + kondansatör
      D.line(ctx, cx - 150, cy + 8, cx - 30, cy + 8, { color: withAlpha(a, 0.85), lw: 5 });
      for (let k = 0; k < 3; k++) D.arrow(ctx, cx - 136 + k * 38, cy + 8, cx - 114 + k * 38, cy + 8, { color: '#1a1206', lw: 2.6, head: 8 });
      D.circle(ctx, cx - 30, cy + 8, 22, { stroke: CY, lw: 3, fill: 'rgba(6,12,22,0.9)' });
      D.circle(ctx, cx + 72, cy + 8, 22, { stroke: CY, lw: 3, fill: 'rgba(6,12,22,0.9)' });
      D.text(ctx, '+', cx - 30, cy + 8, { size: 22, family: 'mono', weight: 700, color: a, align: 'center', baseline: 'middle' });
      D.text(ctx, '−', cx + 72, cy + 8, { size: 22, family: 'mono', weight: 700, color: CY, align: 'center', baseline: 'middle' });
      // E okları (artıyor)
      for (let k = 0; k < 4; k++) {
        const yy = cy - 18 + k * 17, len = 20 + 8 * Math.sin(t * 2.4 + k * 0.6);
        D.arrow(ctx, cx + 2, yy, cx + 2 + len, yy, { color: withAlpha(cols[3], 0.85), lw: 2, head: 7 });
      }
      D.text(ctx, '∂E/∂t', cx + 21, cy - 52, { size: 12, family: 'mono', weight: 600, color: cols[3], align: 'center' });
      // B halkaları
      for (let k = 0; k < 2; k++) {
        ctx.save(); ctx.strokeStyle = withAlpha(b, 0.7); ctx.lineWidth = 2.2; ctx.setLineDash([6, 6]); ctx.lineDashOffset = -t * 24;
        ctx.beginPath(); ctx.ellipse(cx + 21, cy + 8, 36 + k * 20, 24 + k * 14, 0, 0, TAU); ctx.stroke(); ctx.restore();
      }
      D.text(ctx, 'B', cx - 82, cy - 36, { size: 14, family: 'mono', weight: 600, color: b });
      D.text(ctx, 'J', cx - 136, cy - 14, { size: 15, family: 'mono', weight: 600, color: a });
      D.text(ctx, 'J + ∂E/∂t', mx + mw - 22, cy - 12, { size: 20, family: 'mono', weight: 600, color: '#f3f8fd', align: 'right' });
      D.text(ctx, '→ manyetik alan', mx + mw - 22, cy + 14, { size: 14, family: 'mono', weight: 600, color: cols[3], align: 'right' });
      D.text(ctx, 'Maxwell’in eklediği ∂E/∂t terimi', mx + mw - 22, cy + 40, { size: 12.5, family: 'body', color: 'rgba(210,225,246,0.58)', align: 'right' });
    }
    ctx.restore();
  });
}

// ---------- Sahne 3: Işık Hızında Bir Dalga ----------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Işık Hızında Bir Dalga', 'Elektrik ve manyetik alan birbirini besleyerek boşlukta ışık hızıyla ilerler. E ⊥ B ⊥ k.');
  const baseY = 460, x0 = 90, x1 = 1510, w = x1 - x0, ampE = 104, ampB = 72;
  // panel çerçevesi
  D.panel(ctx, 44, 214, 1512, 396, { fill: 'rgba(5,10,20,0.5)', stroke: 'rgba(255,255,255,0.07)', r: 22 });
  D.line(ctx, x0, baseY, x1, baseY, { color: 'rgba(255,255,255,0.22)', lw: 1.6 });
  D.arrow(ctx, x1 - 60, baseY + 26, x1, baseY + 26, { color: CY, lw: 2.4, head: 10 });
  D.text(ctx, 'yayılma yönü k →', x1, baseY + 48, { size: 12.5, family: 'mono', weight: 600, color: CY, align: 'right' });
  // eksen etiketi
  D.text(ctx, 'x', x1 + 6, baseY + 4, { size: 12, family: 'mono', color: 'rgba(206,222,244,0.5)' });
  const cycles = 2.4, k = TAU * cycles / w;
  const phaseAt = (x) => k * (x - x0) - t * 1.55;
  // B alanı (önce arkada)
  const bxOff = -0.52, byOff = -0.48;
  ctx.save(); ctx.lineCap = 'round';
  for (let x = x0; x <= x1; x += 12) {
    const v = Math.sin(phaseAt(x)) * ampB;
    if (Math.abs(v) < 1.5) continue;
    const yy = baseY;
    const ex = x + bxOff * v, ey = yy + byOff * v;
    ctx.strokeStyle = withAlpha(b, 0.24 + 0.32 * Math.abs(Math.sin(phaseAt(x)))); ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(ex, ey); ctx.stroke();
  }
  ctx.restore();
  // B zarf eğrisi (tam B vektör uçlarından geçer)
  ctx.save(); ctx.strokeStyle = b; ctx.lineWidth = 2.6; ctx.globalAlpha = 0.85; ctx.shadowColor = b; ctx.shadowBlur = 10;
  ctx.beginPath();
  for (let i = 0; i <= 260; i++) {
    const x = x0 + (w * i) / 260, v = Math.sin(phaseAt(x)) * ampB;
    const ex = x + bxOff * v, ey = baseY + byOff * v;
    if (i === 0) ctx.moveTo(ex, ey); else ctx.lineTo(ex, ey);
  }
  ctx.stroke(); ctx.restore();
  // E alanı
  ctx.save(); ctx.lineCap = 'round';
  for (let x = x0; x <= x1; x += 12) {
    const s = Math.sin(phaseAt(x)), v = s * ampE;
    if (Math.abs(v) < 1.5) continue;
    ctx.strokeStyle = withAlpha(a, 0.35 + 0.45 * Math.abs(s)); ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(x, baseY); ctx.lineTo(x, baseY - v); ctx.stroke();
    if (Math.abs(s) > 0.82) D.arrow(ctx, x, baseY - v * 0.72, x, baseY - v, { color: withAlpha(a, 0.95), lw: 2.2, head: 8 });
  }
  ctx.restore();
  D.plot(ctx, (uu) => Math.sin(TAU * cycles * uu - t * 1.55), { x: x0, y: baseY, w, amp: -ampE, color: a, lw: 3.8, samples: 300, glow: 18 });
  D.tag(ctx, 74, 588, 'E (y) · dikey elektrik alan', { color: a, bg: 'rgba(8,13,24,0.92)', border: withAlpha(a, 0.34), size: 11, upper: false, ls: 0.15 });
  D.tag(ctx, 306, 588, 'B (z) · yatay manyetik alan', { color: b, bg: 'rgba(8,13,24,0.92)', border: withAlpha(b, 0.34), size: 11, upper: false, ls: 0.15 });
  // Poynting vektörü oku (üst orta — sağ/sol kartlardan tamamen bağımsız)
  const sy = 278;
  D.arrow(ctx, 730, sy, 970, sy, { color: CY, lw: 3.6, head: 12 });
  D.text(ctx, 'S = (E × B) / μ₀', 850, sy - 16, { size: 15, family: 'mono', weight: 600, color: CY, align: 'center' });
  D.text(ctx, 'enerji akışı (Poynting vektörü)', 850, sy + 20, { size: 11.5, family: 'mono', color: 'rgba(212,228,247,0.62)', align: 'center' });

  // Üst sol: hız kartı
  D.panel(ctx, 74, 236, 428, 104, { fill: 'rgba(8,13,24,0.8)', stroke: withAlpha(a, 0.25), r: 16 });
  D.text(ctx, 'IŞIK HIZI — BOŞLUĞUN İKİ SABİTİ', 94, 262, { size: 10.2, family: 'mono', weight: 600, color: a, ls: 1.1 });
  D.text(ctx, 'c = 1 / √(μ₀ ε₀)', 94, 294, { size: 22, family: 'mono', weight: 600, color: '#f4f8fd' });
  D.text(ctx, '≈ 299 792 458 m/s', 94, 322, { size: 14, family: 'mono', weight: 600, color: a });
  // Sağ üst: özellik çipleri
  D.panel(ctx, 1232, 236, 296, 104, { fill: 'rgba(8,13,24,0.8)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
  D.text(ctx, 'E ⊥ B ⊥ k', 1254, 270, { size: 19, family: 'mono', weight: 600, color: '#f4f8fd' });
  D.text(ctx, 'η₀ = √(μ₀/ε₀) ≈ 377 Ω', 1254, 298, { size: 13.5, family: 'mono', color: CY });
  D.text(ctx, 'λ = c / f', 1254, 322, { size: 13.5, family: 'mono', color: b });

  // Alt: elektromanyetik spektrum şeridi
  const sy0 = 628, sx0 = 84, sx1 = 1516, sw = sx1 - sx0;
  D.text(ctx, 'ELEKTROMANYETİK SPEKTRUM — AYNI FİZİK, FARKLI FREKANS', sx0, sy0 + 4, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const bands = [
    ['RADYO', '#e9a76b', 0], ['MİKRODALGA', '#f6b64e', 1], ['KIZILÖTESİ', '#ff8a5c', 2], ['GÖRÜNÜR', '#f7f3c6', 3], ['MORÖTESİ', '#a78bfa', 4], ['X-IŞINI', '#7dd3fc', 5], ['GAMA', '#ff6ac1', 6],
  ];
  const bw = sw / bands.length;
  const bandTxt = ['#1a1206', '#1a1206', '#1a1206', '#1a1206', '#ffffff', '#0a1322', '#ffffff'];
  bands.forEach(([name, col, i], idx) => {
    const bx = sx0 + i * bw + 3, by = sy0 + 18, bh = 72;
    const bg = ctx.createLinearGradient(bx, by, bx, by + bh); bg.addColorStop(0, withAlpha(col, 0.86)); bg.addColorStop(1, withAlpha(col, 0.34));
    D.roundRect(ctx, bx, by, bw - 6, bh, 10); ctx.fillStyle = bg; ctx.fill();
    D.text(ctx, name, bx + 12, by + bh - 14, { size: 11.5, family: 'mono', weight: 700, color: bandTxt[idx] });
    D.text(ctx, ['3 kHz–300 GHz', '300 MHz–300 GHz', '300 GHz–400 THz', '400–790 THz', '790 THz–30 PHz', '30 PHz–30 EHz', '> 30 EHz'][i], bx + 12, by + 24, { size: 9.4, family: 'mono', weight: 600, color: withAlpha(bandTxt[idx], 0.78) });
  });
  D.text(ctx, 'f artar →  (λ azalır)', sx1, sy0 + 112, { size: 11.5, family: 'mono', color: 'rgba(208,224,246,0.52)', align: 'right' });
  D.text(ctx, 'Radyo, mikrodalga, kızılötesi, görünür ışık, morötesi, X ve gama ışınları aynı Maxwell dalgasıdır.', sx0, sy0 + 112, { size: 12.8, family: 'body', color: 'rgba(212,226,246,0.62)' });
}

// ---------- Sahne 4: Anten, Friis ve Yol Kaybı ----------
function dipole(ctx, x, y, col, t, { len = 190, alpha = 1, drive = true } = {}) {
  ctx.save(); ctx.globalAlpha *= alpha;
  const half = len / 2;
  // iletken kollar
  D.line(ctx, x, y - half, x, y - 8, { color: withAlpha(col, 0.8), lw: 5 });
  D.line(ctx, x, y + 8, x, y + half, { color: withAlpha(col, 0.8), lw: 5 });
  D.circle(ctx, x, y, 6, { fill: '#0b1424', stroke: col, lw: 2.4 });
  // akım duran dalga profili
  for (let i = -10; i <= 10; i++) {
    if (Math.abs(i) < 1) continue;
    const yy = y + (i / 10) * half;
    const env = Math.cos((i / 10) * Math.PI / 2); // uçlarda sıfır, ortada maksimum
    const cur = env * Math.sin(t * 4.2 + (i > 0 ? 0 : Math.PI));
    D.line(ctx, x - 10, yy, x - 10 + cur * 9, yy, { color: withAlpha(CY, 0.42), lw: 2 });
  }
  if (drive) {
    D.text(ctx, '+', x + 16, y - 12, { size: 15, family: 'mono', weight: 700, color: col });
    D.text(ctx, '−', x + 16, y + 22, { size: 16, family: 'mono', weight: 700, color: CY });
  }
  ctx.restore();
}
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Anten, Friis ve Yol Kaybı', 'Hızlanan yük ışır. Yarım dalga dipol enerjiyi halka biçiminde yayar; Friis, alınan gücü hesaplar.');
  // Sol panel: dipol + ışıma deseni
  const L = { x: 48, y: 214, w: 724, h: 548 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.55)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'YARIM DALGA DİPOL — L = λ/2', L.x + 22, L.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const ax = L.x + 240, ay = L.y + 290;
  // ışıma halkaları (anten merkezinden dışa)
  for (let k = 0; k < 5; k++) {
    const s = mod(t * 0.22 + k / 5, 1), rr = 80 + s * 250;
    ctx.save(); ctx.globalAlpha = (1 - s) * 0.6;
    ctx.strokeStyle = b; ctx.lineWidth = 2.2; ctx.setLineDash([7, 9]); ctx.lineDashOffset = -t * 16;
    ctx.beginPath(); ctx.ellipse(ax, ay, rr, rr * 0.86, 0, -0.95, 0.95); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(ax, ay, rr, rr * 0.86, 0, Math.PI - 0.95, Math.PI + 0.95); ctx.stroke();
    ctx.restore();
  }
  // ışıma deseni (yatay 8 / iki lob)
  ctx.save();
  for (const dir of [1, -1]) {
    ctx.beginPath();
    for (let i = 0; i <= 60; i++) {
      const ang = -1.25 + (2.5 * i) / 60;
      const rr = 196 * Math.pow(Math.cos(ang), 2) * Math.pow(Math.sin(Math.abs(ang) < 0.2 ? 0.22 : 0.75 + Math.abs(ang) * 0.2), 0);
      // basit lob eğrisi: r(θ) = R sin²θ (dipol ekseni dikey → yatayda maksimum)
      const rr2 = 186 * Math.pow(Math.sin(ang + Math.PI / 2), 2);
      const px = ax + dir * rr2 * Math.cos(ang), py = ay + rr2 * Math.sin(ang) * 0.62;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    const lg = ctx.createLinearGradient(ax, ay, ax + dir * 190, ay); lg.addColorStop(0, withAlpha(a, 0.26)); lg.addColorStop(1, withAlpha(a, 0.04));
    ctx.fillStyle = lg; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.65); ctx.lineWidth = 2; ctx.stroke();
  }
  ctx.restore();
  dipole(ctx, ax, ay, a, t, { len: 190 });
  D.text(ctx, 'λ/2', ax - 34, ay - 105, { size: 12.5, family: 'mono', color: a, align: 'center' });
  D.text(ctx, 'λ/2', ax - 34, ay + 110, { size: 12.5, family: 'mono', color: a, align: 'center' });
  D.text(ctx, 'ışıma deseni', ax, ay + 218, { size: 12.5, family: 'mono', weight: 600, color: a, align: 'center' });
  D.text(ctx, 'eksende sıfır (null), dik yönde maksimum', ax, ay + 238, { size: 11.8, family: 'body', color: 'rgba(208,224,246,0.56)', align: 'center' });
  D.text(ctx, 'Duran akım dalgası', ax + 54, ay - 64, { size: 11.8, family: 'mono', color: CY });
  D.arrow(ctx, ax + 48, ay - 54, ax + 8, ay - 30, { color: CY, lw: 1.4, head: 6, curve: 0.2 });
  // Sağ üst: Tx → Rx link
  const R = { x: 792, y: 214, w: 760, h: 252 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.55)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'VERİCİ → ALICI: DALGALAR KÜRE GİBİ YAYILIR', R.x + 22, R.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const tx = R.x + 130, rx = R.x + 632, ly = R.y + 124;
  dipole(ctx, tx, ly, a, t, { len: 120, drive: true });
  dipole(ctx, rx, ly, CY, t, { len: 120, drive: false });
  // yayılan dalga cepheleri
  for (let k = 0; k < 6; k++) {
    const rr = 46 + mod(t * 34 + k * 42, 252);
    if (rr > rx - tx - 44) continue;
    ctx.save(); ctx.globalAlpha = clamp(1 - rr / (rx - tx), 0.08, 0.7);
    ctx.strokeStyle = b; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(tx, ly, rr, -0.78, 0.78); ctx.stroke(); ctx.restore();
  }
  // alıcıda küçük salınım
  D.plot(ctx, (uu) => Math.sin(TAU * 3 * uu - t * 6) * Math.exp(-1.2 * uu), { x: rx + 28, y: ly - 26, w: 88, amp: 14, color: CY, lw: 2, samples: 60 });
  D.text(ctx, `d = ${Math.max(1, Math.round(100 + 30 * Math.sin(t * 0.5)))} m`, (tx + rx) / 2, ly + 76, { size: 15, family: 'mono', weight: 600, color: '#f3f8fd', align: 'center' });
  D.arrow(ctx, tx + 28, ly + 56, rx - 28, ly + 56, { color: 'rgba(255,255,255,0.32)', lw: 1.5, head: 8, double: true });
  D.text(ctx, 'verici', tx, ly + 92, { size: 11.5, family: 'mono', color: 'rgba(208,224,246,0.55)', align: 'center' });
  D.text(ctx, 'alıcı', rx, ly + 92, { size: 11.5, family: 'mono', color: 'rgba(208,224,246,0.55)', align: 'center' });
  D.text(ctx, 'gelen dalga antende küçük bir akım indükler (karşılıklılık)', R.x + R.w / 2, R.y + R.h - 16, { size: 12, family: 'body', color: 'rgba(208,224,246,0.55)', align: 'center' });

  // Sağ alt: Friis + kurallar
  const RB = { x: 792, y: 486, w: 760, h: 276 };
  D.panel(ctx, RB.x, RB.y, RB.w, RB.h, { fill: 'rgba(5,10,20,0.55)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'FRİİS DENKLEMİ — ALINAN GÜÇ', RB.x + 22, RB.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  D.panel(ctx, RB.x + 22, RB.y + 46, RB.w - 44, 76, { fill: 'rgba(8,13,24,0.72)', stroke: withAlpha(a, 0.24), r: 14 });
  D.text(ctx, 'P_r = P_t · G_t · G_r · ( λ / 4πd )²', RB.x + 42, RB.y + 84, { size: 22, family: 'mono', weight: 600, color: '#f4f8fd' });
  D.text(ctx, 'λ = c / f', RB.x + RB.w - 42, RB.y + 104, { size: 13, family: 'mono', color: 'rgba(208,224,246,0.58)', align: 'right' });
  // iki kural kartı
  const rules = [
    ['d iki katına', 'P_r / 4', '−6 dB', '#ff7a6b'],
    ['f iki katına', 'λ yarıya → P_r / 4', '−6 dB', '#ffb454'],
    ['anten kazancı +3 dBi', 'P_r × 2', '+3 dB', '#6ee7a8'],
  ];
  rules.forEach(([l1, l2, l3, c], i) => {
    const x = RB.x + 22 + i * 244, y = RB.y + 138, w = 228, h = 82;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(255,255,255,0.03)', stroke: withAlpha(c, 0.24), r: 13 });
    D.text(ctx, l1, x + 14, y + 25, { size: 12.5, family: 'mono', weight: 600, color: c });
    D.text(ctx, l2, x + 14, y + 49, { size: 12.2, family: 'body', color: 'rgba(216,230,247,0.66)' });
    D.text(ctx, l3, x + w - 14, y + 72, { size: 16, family: 'mono', weight: 600, color: '#f5f9fe', align: 'right' });
  });
  D.text(ctx, 'Geçerli varsayım: görüş hattı (LOS), yansıma/yansıma yok, antenler birbirine bakar ve uyumludur.', RB.x + 22, RB.y + RB.h - 24, { size: 12.2, family: 'body', color: 'rgba(208,224,246,0.56)' });
}

// ---------- Sahne 5: Kablonun Gizli Hayatı ----------
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Kablonun Gizli Hayatı', 'Koaksiyel, alanı iki iletken arasında hapseder. Yük empedansı uymazsa enerji geri yansır.');
  // Sol: koaksiyel kesit
  const L = { x: 44, y: 214, w: 398, h: 548 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.58)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'KOAKSİYEL KESİT — TEM MODU', L.x + 20, L.y + 30, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.15 });
  const cx = L.x + L.w / 2, cy = L.y + 240;
  // katmanlar
  D.circle(ctx, cx, cy, 124, { fill: '#0d1626', stroke: 'rgba(255,255,255,0.22)', lw: 2.5 });
  // ekran örgüsü
  ctx.save(); ctx.strokeStyle = withAlpha(a, 0.5); ctx.lineWidth = 2;
  for (let i = 0; i < 48; i++) { const ang = (i / 48) * TAU, r1 = 104, r2 = 120; ctx.beginPath(); ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1); ctx.lineTo(cx + Math.cos(ang + 0.05) * r2, cy + Math.sin(ang + 0.05) * r2); ctx.stroke(); }
  ctx.restore();
  D.circle(ctx, cx, cy, 102, { fill: '#0a1322', stroke: 'rgba(255,255,255,0.14)', lw: 1.5 });
  D.circle(ctx, cx, cy, 26, { fill: '#e0a35a', stroke: '#ffd9a8', lw: 2.2 });
  // E alanı radyal
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * TAU;
    D.arrow(ctx, cx + Math.cos(ang) * 30, cy + Math.sin(ang) * 30, cx + Math.cos(ang) * 94, cy + Math.sin(ang) * 94, { color: withAlpha(a, 0.55), lw: 1.5, head: 6 });
  }
  // B alanı halkaları
  for (let k = 0; k < 4; k++) {
    ctx.save(); ctx.strokeStyle = withAlpha(b, 0.62); ctx.lineWidth = 2.2; ctx.setLineDash([6, 6]); ctx.lineDashOffset = -t * 26;
    ctx.beginPath(); ctx.arc(cx, cy, 44 + k * 16, 0, TAU); ctx.stroke(); ctx.restore();
  }
  D.glowDot(ctx, cx + 42, cy - 38, 4.2, b, 12, 0.9);
  // etiketler
  D.text(ctx, 'iç iletken', cx + 40, cy + 12, { size: 11.5, family: 'mono', weight: 600, color: '#ffd9a8' });
  D.text(ctx, 'dielektrik', cx - 12, cy - 58, { size: 11.5, family: 'mono', weight: 600, color: a });
  D.text(ctx, 'ekran (dış iletken)', cx - 92, cy + 132, { size: 11.5, family: 'mono', weight: 600, color: a });
  D.text(ctx, 'E radyal · B halkasal → TEM modu', cx, L.y + 420, { size: 13, family: 'mono', weight: 600, color: '#f3f8fd', align: 'center' });
  D.panel(ctx, L.x + 24, L.y + 438, L.w - 48, 86, { fill: 'rgba(8,13,24,0.72)', stroke: withAlpha(a, 0.22), r: 14 });
  D.text(ctx, 'Z₀ = √(L / C)', L.x + 42, L.y + 476, { size: 24, family: 'mono', weight: 600, color: a });
  D.text(ctx, '50 Ω (RF) · 75 Ω (video) · 100 Ω (Ethernet)', L.x + 42, L.y + 504, { size: 11.8, family: 'mono', color: 'rgba(214,230,248,0.64)' });

  // Sağ: iletim hattı + yansıma
  const R = { x: 466, y: 214, w: 1086, h: 336 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.55)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'İLETİM HATTI — YANSIYAN DARBELER', R.x + 22, R.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  // Gamma hedefi aşamalı
  const gTarget = u < 0.26 ? 0 : u < 0.52 ? 0.62 : u < 0.78 ? -0.62 : 0;
  const gPrev = u < 0.26 ? 0 : u < 0.52 ? 0 : u < 0.78 ? 0.62 : -0.62;
  const gT = u < 0.52 ? ep(clamp((u - 0.26) / 0.05, 0, 1), 0, 1) : u < 0.78 ? ep(clamp((u - 0.52) / 0.05, 0, 1), 0, 1) : ep(clamp((u - 0.78) / 0.05, 0, 1), 0, 1);
  const gamma = lerp(gPrev, gTarget, u < 0.26 ? 0 : gT);
  const vswr = (1 + Math.abs(gamma)) / Math.max(0.02, 1 - Math.abs(gamma));
  const zlRatio = (1 + gamma) / Math.max(0.05, 1 - gamma);
  const lineY = R.y + 188, xS = R.x + 148, xL = R.x + 916, xE = xL - 30;
  // kaynak
  D.panel(ctx, R.x + 26, lineY - 58, 112, 116, { fill: 'rgba(8,13,24,0.8)', stroke: withAlpha(a, 0.26), r: 14 });
  D.text(ctx, 'VERİCİ', R.x + 82, lineY - 30, { size: 10.5, family: 'mono', weight: 600, color: a, align: 'center', ls: 1 });
  D.circle(ctx, R.x + 82, lineY + 4, 24, { stroke: a, lw: 2.6, fill: 'rgba(8,13,24,0.8)' });
  D.plot(ctx, (uu) => Math.sin(TAU * uu - t * 4), { x: R.x + 64, y: lineY + 4, w: 36, amp: 14, color: a, lw: 2.2, samples: 60 });
  D.text(ctx, 'Z₀', R.x + 82, lineY + 46, { size: 12, family: 'mono', color: '#f3f8fd', align: 'center' });
  // hat
  D.line(ctx, xS, lineY, xL, lineY, { color: 'rgba(255,255,255,0.28)', lw: 3 });
  D.line(ctx, xS, lineY - 8, xL, lineY - 8, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  D.text(ctx, `hat: Z₀ = 50 Ω`, (xS + xL) / 2, lineY + 86, { size: 13, family: 'mono', color: 'rgba(212,228,247,0.6)', align: 'center' });
  // ilerleyen darbeler (amber) ve yansıyanlar (magenta)
  for (let k = 0; k < 3; k++) {
    const s = mod(t * 0.23 + k / 3, 1);
    const px = lerp(xS + 10, xE, s);
    const bump = (x0, amp2) => { ctx.save(); ctx.strokeStyle = a; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.shadowColor = a; ctx.shadowBlur = 16; ctx.beginPath(); for (let i = -34; i <= 34; i += 3) { const xx = x0 + i; const yy = lineY - 8 - amp2 * Math.exp(-(i * i) / 170); if (i === -34) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); } ctx.stroke(); ctx.restore(); };
    bump(px, 34);
    if (Math.abs(gamma) > 0.04) {
      const sr = mod(1 - s + 0.03, 1);
      const prx = lerp(xS + 10, xE, sr);
      // yalnızca yansıyanın yönü soldaysa ve dalga üretildiyse çiz
      if (sr < 0.95) {
        const amp = 34 * gamma, col = amp >= 0 ? b : '#ff7a6b';
        ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 3.6; ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 14;
        ctx.globalAlpha = clamp(Math.abs(gamma) * 1.4, 0, 0.95);
        ctx.beginPath();
        for (let i = -34; i <= 34; i += 3) { const xx = prx + i; const yy = lineY - 8 - amp * Math.exp(-(i * i) / 170); if (i === -34) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
        ctx.stroke(); ctx.restore();
      }
    }
  }
  // yük
  const loadCol = Math.abs(gamma) < 0.06 ? GR : Math.abs(gamma) > 0.3 ? (gamma > 0 ? b : '#ff7a6b') : a;
  ctx.save(); ctx.shadowColor = loadCol; ctx.shadowBlur = 18;
  D.roundRect(ctx, xL, lineY - 38, 86, 76, 12); ctx.fillStyle = 'rgba(8,13,24,0.95)'; ctx.fill(); ctx.strokeStyle = loadCol; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
  D.text(ctx, 'YÜK', xL + 43, lineY - 14, { size: 10.5, family: 'mono', weight: 600, color: loadCol, align: 'center', ls: 0.8 });
  D.text(ctx, 'Z_L', xL + 43, lineY + 12, { size: 18, family: 'mono', weight: 600, color: '#f5f9fe', align: 'center' });
  D.tag(ctx, xL + 43, lineY + 62, Math.abs(gamma) < 0.06 ? 'UYUMLU: yansıma yok' : `Γ = ${gamma > 0 ? '+' : ''}${fmt(gamma, 2)}`, { color: Math.abs(gamma) < 0.06 ? GR : loadCol, bg: 'rgba(8,13,24,0.9)', border: withAlpha(loadCol, 0.35), size: 11.5, align: 'center', upper: false, ls: 0.3 });
  // kaynak tarafında yansıyanın sönümlenmesi (açıklama)
  D.text(ctx, 'R = 50 Ω', R.x + 82, R.y + R.h - 18, { size: 11.5, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'center' });
  // üst bilgi
  D.tag(ctx, R.x + R.w - 22, R.y + 34, 'VSWR = (1+|Γ|) / (1−|Γ|)', { color: a, bg: 'rgba(255,180,84,0.08)', border: withAlpha(a, 0.25), size: 12.5, align: 'right', upper: false, ls: 0.2 });
  // duran dalga zarfı (hafif)
  if (Math.abs(gamma) > 0.08) {
    ctx.save(); ctx.globalAlpha = 0.28 + 0.3 * Math.abs(gamma); ctx.strokeStyle = b; ctx.lineWidth = 1.6; ctx.setLineDash([4, 6]);
    for (let sgn = -1; sgn <= 1; sgn += 2) {
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const s = i / 120, xx = lerp(xS, xE, s);
        const envelope = Math.sqrt(1 + gamma * gamma + 2 * gamma * Math.cos(TAU * 2 * 4.2 * s));
        const yy = lineY - 8 + sgn * (envelope * 36 + 30);
        if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
      }
      ctx.stroke();
    }
    ctx.restore();
    D.text(ctx, 'duran dalga zarfı', (xS + xL) / 2, lineY - 118, { size: 11, family: 'mono', color: withAlpha(b, 0.8), align: 'center' });
  }

  // Sağ alt: formüller + Smith
  const RB = { x: 466, y: 566, w: 612, h: 196 };
  D.panel(ctx, RB.x, RB.y, RB.w, RB.h, { fill: 'rgba(5,10,20,0.55)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'YANSIMA & UYUM', RB.x + 22, RB.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  D.text(ctx, 'Γ = (Z_L − Z₀) / (Z_L + Z₀)', RB.x + 22, RB.y + 66, { size: 20, family: 'mono', weight: 600, color: '#f4f8fd' });
  const cells = [['Γ (yansıma)', `${gamma >= 0 ? '+' : '−'}${fmt(Math.abs(gamma), 2)}`], ['VSWR', fmt(vswr, 2)], ['Z_L / Z₀', fmt(zlRatio, 2)]];
  cells.forEach(([l, v], i) => {
    const x = RB.x + 22 + i * 190, y = RB.y + 92, w = 178, h = 76;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.075)', r: 12 });
    D.text(ctx, l, x + 13, y + 24, { size: 10.3, family: 'mono', color: 'rgba(206,222,244,0.5)', upper: true, ls: 0.5 });
    D.text(ctx, v, x + 13, y + 54, { size: 22, family: 'mono', weight: 600, color: a });
  });

  const SC = { x: 1094, y: 566, w: 458, h: 196 };
  D.panel(ctx, SC.x, SC.y, SC.w, SC.h, { fill: 'rgba(5,10,20,0.55)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'SMİTH DİYAGRAMI — Γ DÜZLEMİ', SC.x + 20, SC.y + 28, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const scx = SC.x + 118, scy = SC.y + 112, sR = 66;
  D.circle(ctx, scx, scy, sR, { fill: 'rgba(255,255,255,0.025)', stroke: 'rgba(255,255,255,0.28)', lw: 1.8 });
  D.line(ctx, scx - sR, scy, scx + sR, scy, { color: 'rgba(255,255,255,0.18)', lw: 1.2 });
  // sabit R çemberleri
  for (const r of [0.2, 0.5, 1, 2, 5]) {
    const ccx = scx + sR * (r / (1 + r)), rr = sR / (1 + r);
    D.circle(ctx, ccx, scy, rr, { stroke: 'rgba(255,255,255,0.085)', lw: 1 });
  }
  // sabit X yayları (üst yarı)
  for (const xv of [0.3, 1, 1.8]) {
    const ccx = scx + sR, ccy = scy - sR / xv, rr = sR / xv;
    ctx.save(); ctx.beginPath(); ctx.arc(ccx, ccy, rr, 0.5 * Math.PI, Math.PI * 1.02); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
  }
  D.line(ctx, scx, scy - sR, scx, scy + sR, { color: 'rgba(255,255,255,0.08)', lw: 1, dash: [3, 4] });
  // Γ noktası (dirençli yük → gerçel eksen)
  const gx = scx + sR * clamp(gamma, -0.92, 0.92), gy = scy;
  D.line(ctx, scx, scy, gx, gy, { color: withAlpha(a, 0.55), lw: 2 });
  D.glowDot(ctx, gx, gy, 5.5, Math.abs(gamma) < 0.06 ? GR : a, 16, 1);
  D.circle(ctx, scx, scy, 3.6, { fill: GR });
  D.text(ctx, 'Γ=0', scx + 8, scy + 18, { size: 10.5, family: 'mono', color: GR });
  D.text(ctx, 'uyum noktası', scx + 148, scy + 10, { size: 12.5, family: 'body', weight: 500, color: 'rgba(214,230,248,0.62)' });
  D.text(ctx, 'Γ = 0 → tüm güç yüke gider', SC.x + SC.w - 20, SC.y + SC.h - 24, { size: 12.5, family: 'mono', weight: 600, color: GR, align: 'right' });
  D.text(ctx, 'Açık devre Γ=+1 · Kısa devre Γ=−1', SC.x + 20, SC.y + SC.h - 24, { size: 10.5, family: 'mono', color: 'rgba(208,224,246,0.48)' });
}

export function renderCh02(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
