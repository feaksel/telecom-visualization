// Bölüm 10 — Kablosuzun Büyüsü (6 sahne)
import * as D from '../engine/draw.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const fmt = (n, d = 1) => Number(n).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });
const CY = '#5ad7e8', AM = '#fbbf24', GR = '#6ee7a8', VI = '#a78bfa', RED = '#ff7a6b', PK = '#ff6ac1', BL = '#62b6ff';

// ---------- Sahne 1: CSMA/CA ----------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Paylaşılan Hava: CSMA/CA', 'Kablosuzda çarpışmayı fark edemezsin; önlemeye çalışırsın: dinle, rastgele bekle, gönder, ACK al. Gizli terminal için RTS/CTS.');
  // Sol: gizli terminal topolojisi
  const L = { x: 44, y: 214, w: 846, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'GİZLİ TERMİNAL — A VE C BİRBİRİNİ DUYMAZ, İKİSİ DE B’YE ULAŞIR', L.x + 22, L.y + 28, { size: 10.4, family: 'mono', weight: 600, color: a, ls: 0.85 });
  const Ay = L.y + 190, By = L.y + 190, Cy = L.y + 190;
  const ax = L.x + 110, bx = L.x + 404, cx = L.x + 706;
  // duvar
  ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(cx - 96, L.y + 60, 18, 280);
  D.hatch(ctx, cx - 96, L.y + 60, 18, 280, { color: 'rgba(255,255,255,0.1)', step: 9 });
  D.text(ctx, 'duvar', cx - 87, L.y + 54, { size: 10, family: 'mono', color: 'rgba(212,227,246,0.5)', align: 'center' });
  // kapsama alanları
  D.circle(ctx, ax, Ay, 128, { fill: 'rgba(98,182,255,0.05)', stroke: withAlpha(b, 0.35), lw: 1.6, dash: [6, 6] });
  D.circle(ctx, cx, Cy, 128, { fill: 'rgba(255,138,76,0.05)', stroke: withAlpha(a, 0.35), lw: 1.6, dash: [6, 6] });
  D.circle(ctx, bx, By, 154, { fill: 'rgba(110,231,168,0.045)', stroke: withAlpha(GR, 0.28), lw: 1.6, dash: [6, 6] });
  // cihazlar
  const dev = (x, y, lab, sub, col) => {
    D.roundRect(ctx, x - 34, y - 46, 68, 92, 13); ctx.fillStyle = 'rgba(8,13,24,0.94)'; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2.6; ctx.stroke();
    D.roundRect(ctx, x - 26, y - 36, 52, 64, 6); ctx.fillStyle = withAlpha(col, 0.16); ctx.fill();
    D.text(ctx, lab, x, y + 1, { size: 20, family: 'display', weight: 600, color: col, align: 'center', baseline: 'middle' });
    D.text(ctx, sub, x, y + 68, { size: 11.2, family: 'mono', weight: 600, color: 'rgba(224,236,251,0.76)', align: 'center' });
  };
  dev(ax, Ay, 'A', 'istasyon', b);
  dev(bx, By, 'B', 'erişim noktası (AP)', GR);
  dev(cx, Cy, 'C', 'istasyon', a);
  // A → B dalgaları
  for (let k = 0; k < 4; k++) { const rr = 40 + mod(t * 44 + k * 36, 144); ctx.save(); ctx.globalAlpha = 0.6 * (1 - rr / 184); ctx.strokeStyle = b; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(ax, Ay, rr, -0.55, 0.55); ctx.stroke(); ctx.restore(); }
  // C → B dalgaları (B'ye doğru sola)
  for (let k = 0; k < 4; k++) { const rr = 40 + mod(t * 44 + k * 36 + 22, 144); ctx.save(); ctx.globalAlpha = 0.6 * (1 - rr / 184); ctx.strokeStyle = a; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(cx, Cy, rr, Math.PI - 0.55, Math.PI + 0.55); ctx.stroke(); ctx.restore(); }
  // çarpışma patlaması B üstünde
  if (mod(t, 4) < 2.2) {
    const k = 1 - mod(t, 4) / 2.2;
    D.arrow(ctx, ax + 44, Ay - 30, bx - 54, By - 22, { color: withAlpha(b, 0.8), lw: 2.6, head: 9, dash: [6, 5] });
    D.arrow(ctx, cx - 44, Cy - 30, bx + 54, By - 22, { color: withAlpha(a, 0.8), lw: 2.6, head: 9, dash: [6, 5] });
    D.circle(ctx, bx, By - 64, 12 + (1 - k) * 10, { stroke: RED, lw: 2.6, alpha: k });
    D.glowDot(ctx, bx, By - 64, 5.5, RED, 14, k);
    D.tag(ctx, bx, By - 96, 'ÇARPIŞMA!', { color: '#ffd0cb', bg: 'rgba(40,10,10,0.94)', border: withAlpha(RED, 0.4), size: 11.5, align: 'center', weight: 700, upper: true, alpha: k, ls: 0.5 });
  }
  D.text(ctx, 'A’nın sinyali C’ye ulaşmaz (duvar); C, kanalı boş sanıp gönderir → B’de çarpışma.', L.x + 22, L.y + 330, { size: 12.5, body: 'body', family: 'body', color: 'rgba(222,236,252,0.78)' });
  // süreç adımları
  const steps = [['1 · DİNLE (CS)', 'Kanal meşgul mü? Enerji/sebep tespiti.'], ['2 · DIFS + GERİ ÇEKİLME', 'Rastgele sayaç; kanal boşsa say, doluysa dondur.'], ['3 · GÖNDER + ACK', 'ACK gelmezse CW ikiye katlanır, yeniden denenir.'], ['4 · RTS / CTS + NAV', 'Kısa çerçevelerle ortam sanal rezerve edilir; C NAV ile susar.']];
  steps.forEach(([k, s], i) => {
    const y = L.y + 358 + i * 44;
    D.text(ctx, k, L.x + 24, y + 16, { size: 11.2, family: 'mono', weight: 600, color: [b, AM, GR, a][i] });
    D.text(ctx, s, L.x + 24, y + 34, { size: 11.8, family: 'body', color: 'rgba(212,227,246,0.62)' });
  });

  // Sağ: zaman çizelgesi
  const R = { x: 910, y: 214, w: 646, h: 546 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'ZAMAN ÇİZELGESİ — ÖNCE ÇARPIŞMA, SONRA RTS/CTS İLE DÜZEN', R.x + 22, R.y + 28, { size: 10.4, family: 'mono', weight: 600, color: a, ls: 0.85 });
  const tx0 = R.x + 92, tx1 = R.x + R.w - 28, tw = tx1 - tx0, ty0 = R.y + 74, rowH = 122;
  const rows = ['A', 'C', 'AP (B)'];
  rows.forEach((rn, i) => { D.text(ctx, rn, R.x + 46, ty0 + i * rowH + 38, { size: 13.5, family: 'mono', weight: 600, color: [b, a, GR][i] }); D.line(ctx, tx0, ty0 + i * rowH + 64, tx1, ty0 + i * rowH + 64, { color: 'rgba(255,255,255,0.08)', lw: 1, dash: [3, 5] }); });
  const block = (row, s0, s1, label, col, style = 'fill') => {
    const x1 = tx0 + s0 * tw, x2 = tx0 + s1 * tw, y = ty0 + row * rowH + 24, h = 50;
    if (style === 'hatch') { D.roundRect(ctx, x1, y, x2 - x1, h, 7); ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill(); D.hatch(ctx, x1, y, x2 - x1, h, { color: withAlpha(col, 0.35), step: 9 }); ctx.strokeStyle = withAlpha(col, 0.5); ctx.lineWidth = 1.4; ctx.stroke(); }
    else if (style === 'fill') { D.roundRect(ctx, x1, y, x2 - x1, h, 7); ctx.fillStyle = withAlpha(col, 0.62); ctx.fill(); }
    else { D.roundRect(ctx, x1, y, x2 - x1, h, 7); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke(); }
    if (label) D.text(ctx, label, (x1 + x2) / 2, y + 25, { size: 10.6, family: 'mono', weight: 600, color: style === 'fill' ? '#07101a' : '#eef5fd', align: 'center', baseline: 'middle', maxWidth: Math.max(20, x2 - x1 - 8) });
  };
  // 1. çekişme
  block(0, 0.02, 0.1, 'dinle', 'rgba(255,255,255,0.1)', 'outline'); block(1, 0.02, 0.1, 'dinle', 'rgba(255,255,255,0.1)', 'outline');
  block(0, 0.11, 0.23, 'DATA', b); block(1, 0.11, 0.23, 'DATA', a);
  block(2, 0.11, 0.23, '✕ çarpışma', RED);
  // 2. yeniden deneme
  block(0, 0.26, 0.32, 'backoff', 'rgba(255,255,255,0.1)', 'outline'); block(1, 0.36, 0.42, 'backoff', 'rgba(255,255,255,0.1)', 'outline');
  block(0, 0.33, 0.5, 'DATA', b); block(2, 0.52, 0.6, 'ACK', GR);
  block(1, 0.43, 0.62, 'bekle (meşgul)', 'rgba(255,255,255,0.25)', 'hatch');
  // 3. RTS/CTS
  block(0, 0.64, 0.68, 'RTS', b); block(2, 0.69, 0.74, 'CTS', GR);
  block(1, 0.68, 0.94, 'NAV: sus', a, 'hatch');
  block(0, 0.76, 0.94, 'DATA', b); block(2, 0.95, 0.99, 'ACK', GR);
  // başlıklar
  D.text(ctx, ' çekişme', tx0 + 0.02 * tw, ty0 + 10, { size: 9.6, family: 'mono', color: 'rgba(212,227,246,0.46)' });
  D.text(ctx, 'yeniden dene (CW×2)', tx0 + 0.24 * tw, ty0 + 10, { size: 9.6, family: 'mono', color: 'rgba(212,227,246,0.46)' });
  D.text(ctx, 'RTS/CTS rezervasyonu', tx0 + 0.62 * tw, ty0 + 10, { size: 9.6, family: 'mono', color: 'rgba(212,227,246,0.46)' });
  // playhead
  const ph = tx0 + mod(t * 0.06, 1) * tw;
  D.line(ctx, ph, ty0, ph, ty0 + 3 * rowH - 8, { color: withAlpha(AM, 0.6), lw: 1.8 });
  D.glowDot(ctx, ph, ty0, 4, AM, 10, 0.9);

  D.panel(ctx, R.x + 22, R.y + 446, R.w - 44, 76, { fill: 'rgba(8,13,24,0.7)', stroke: withAlpha(a, 0.22), r: 14 });
  D.text(ctx, 'Neden çarpışma algılanamaz?', R.x + 40, R.y + 472, { size: 11.6, family: 'mono', weight: 600, color: a });
  D.text(ctx, 'Cihaz gönderirken kendi sinyali alıcıyı sağır eder (yarı çift yönlü). Bu yüzden CSMA/CD değil, CSMA/CA kullanılır.', R.x + 40, R.y + 494, { size: 12, family: 'body', color: 'rgba(212,227,246,0.66)' });
}

// ---------- Sahne 2: Wi-Fi Evrimi ----------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header("Wi-Fi: 802.11b'den Wi-Fi 7'ye", 'Lisanssız bantlarda 11 Mbit’ten 46 Gbit’e: daha geniş kanal, daha yüksek QAM, MIMO, OFDMA ve çoklu bağlantı.');
  const gens = [
    { y: '1999', n: '802.11b', sp: '11 Mbit/s', band: '2,4 GHz', ch: '20 MHz', phy: 'DSSS / CCK', bit: '—', col: 'rgba(212,227,246,0.6)', log: 0.05 },
    { y: '1999/03', n: '802.11a/g', sp: '54 Mbit/s', band: '5 / 2,4 GHz', ch: '20 MHz', phy: 'OFDM', bit: '64-QAM', col: CY, log: 0.2 },
    { y: '2009', n: 'Wi-Fi 4 (n)', sp: '600 Mbit/s', band: '2,4 / 5 GHz', ch: '40 MHz', phy: 'MIMO 4 akış', bit: '64-QAM', col: GR, log: 0.42 },
    { y: '2013', n: 'Wi-Fi 5 (ac)', sp: '6,9 Gbit/s', band: '5 GHz', ch: '80/160 MHz', phy: 'DL MU-MIMO', bit: '256-QAM', col: AM, log: 0.66 },
    { y: '2019/20', n: 'Wi-Fi 6 / 6E (ax)', sp: '9,6 Gbit/s', band: '2,4/5/6 GHz', ch: '160 MHz', phy: 'OFDMA · MU-MIMO', bit: '1024-QAM', col: a, log: 0.76 },
    { y: '2024/25', n: 'Wi-Fi 7 (be)', sp: '46 Gbit/s*', band: '2,4/5/6 GHz', ch: '320 MHz', phy: 'MLO · 16 akış', bit: '4096-QAM', col: PK, log: 1.0 },
  ];
  // Üst: 6 nesil kartı
  const cw = 240, gap = 10, x0 = 44, cy = 214, chh = 244;
  gens.forEach((g, i) => {
    const x = x0 + i * (cw + gap), on = i === 5;
    D.panel(ctx, x, cy, cw, chh, { fill: on ? D.mix('#081019', g.col, 0.11) : 'rgba(6,11,21,0.58)', stroke: on ? withAlpha(g.col, 0.6) : 'rgba(255,255,255,0.08)', r: 17, shadow: on });
    D.text(ctx, g.y, x + 16, cy + 26, { size: 10.4, family: 'mono', weight: 600, color: g.col });
    D.text(ctx, g.n, x + 16, cy + 52, { size: 17, family: 'display', weight: 600, color: '#f4f8fd', maxWidth: cw - 28, ls: -0.3 });
    D.text(ctx, g.sp, x + 16, cy + 82, { size: 19, family: 'mono', weight: 600, color: g.col });
    D.line(ctx, x + 16, cy + 96, x + cw - 16, cy + 96, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    [['BANT', g.band], ['KANAL', g.ch], ['PHY', g.phy], ['QAM', g.bit]].forEach(([k, v], r) => {
      const yy = cy + 118 + r * 23;
      D.text(ctx, k, x + 16, yy, { size: 9.2, family: 'mono', color: 'rgba(206,224,244,0.45)' });
      D.text(ctx, v, x + cw - 16, yy, { size: 10.6, family: 'mono', weight: 600, color: 'rgba(228,239,252,0.82)', align: 'right', maxWidth: cw - 84 });
    });
    // log hız barı
    D.roundRect(ctx, x + 16, cy + chh - 22, cw - 32, 7, 3.5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    D.roundRect(ctx, x + 16, cy + chh - 22, Math.max(8, (cw - 32) * (0.1 + 0.9 * g.log)), 7, 3.5); ctx.fillStyle = g.col; ctx.fill();
  });
  D.text(ctx, '* 46 Gbit/s: 320 MHz + 4096-QAM + 16 akışla teorik PHY üst sınırı. Telefonlar genelde 2×2 MIMO (≈5,8 Gbit/s PHY); gerçek TCP verimi bunun altındadır.', 44, 478, { size: 11.8, family: 'body', weight: 500, color: 'rgba(212,227,246,0.6)' });

  // Alt sol: OFDMA
  const L = { x: 44, y: 500, w: 872, h: 260 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'OFDMA — KANALI KAYNAK BİRİMLERİNE (RU) BÖLMEK', L.x + 22, L.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.95 });
  const cols = [CY, AM, VI, GR, PK, '#ff8a5c', b, a];
  // OFDM satırları
  D.text(ctx, 'OFDM (Wi-Fi 5 ve öncesi): bir zaman aralığında tek kullanıcı', L.x + 22, L.y + 62, { size: 11.2, family: 'mono', weight: 600, color: 'rgba(222,236,252,0.7)' });
  for (let s = 0; s < 3; s++) {
    const x = L.x + 22 + s * 274, y = L.y + 74, w = 262, h = 42;
    D.roundRect(ctx, x, y, w, h, 8); ctx.fillStyle = withAlpha(cols[s], 0.55); ctx.fill();
    D.text(ctx, `kullanıcı ${s + 1} — tüm kanal`, x + w / 2, y + 22, { size: 11.5, family: 'mono', weight: 600, color: '#07101a', align: 'center', baseline: 'middle' });
  }
  D.text(ctx, 'OFDMA (Wi-Fi 6+): aynı zaman aralığında farklı boyutlarda RU’lar', L.x + 22, L.y + 146, { size: 11.2, family: 'mono', weight: 600, color: GR });
  const ruW = [26, 52, 26, 106, 26, 52, 26, 106, 26, 52, 26, 106, 26, 52, 26, 52];
  let rx = L.x + 22; const ruCols = [CY, AM, VI, GR, PK, a, b, '#ff8a5c'];
  ruW.forEach((w, i) => {
    const ww = w - 3, col = ruCols[(i * 3 + Math.floor(i / 4)) % ruCols.length];
    D.roundRect(ctx, rx, L.y + 158, ww, 42, 6); ctx.fillStyle = withAlpha(col, 0.65); ctx.fill();
    D.circle(ctx, rx + ww / 2, L.y + 179, 8, { fill: 'rgba(7,12,22,0.6)' });
    D.text(ctx, `${(i % 4) + 1}`, rx + ww / 2, L.y + 180, { size: 9.8, family: 'mono', weight: 700, color: '#f4f8fd', align: 'center', baseline: 'middle' });
    rx += w;
  });
  D.text(ctx, 'Küçük IoT paketi artık tüm kanalı işgal etmez: AP, RU’ları aynı anda birden çok istemciye ayırır, verim ve gecikme iyileşir.', L.x + 22, L.y + 224, { size: 12.2, family: 'body', color: 'rgba(212,227,246,0.62)' });
  D.text(ctx, 'RU boyutları: 26, 52, 106, 242, 484, 996 alt taşıyıcı (20–160 MHz kanalda).', L.x + 22, L.y + L.h - 12, { size: 11.2, family: 'mono', color: 'rgba(206,224,244,0.5)' });

  // Alt sağ: MLO
  const R = { x: 932, y: 500, w: 624, h: 260 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: withAlpha(PK, 0.24), r: 20 });
  D.text(ctx, 'Wi-Fi 7 · MLO — ÜÇ BANDI AYNI ANDA KULLAN', R.x + 22, R.y + 28, { size: 10.6, family: 'mono', weight: 600, color: PK, ls: 0.95 });
  const bands = [['2,4 GHz', 20, CY], ['5 GHz', 80, AM], ['6 GHz', 320, GR]];
  bands.forEach(([n, bw, c], i) => {
    const y = R.y + 52 + i * 46;
    D.text(ctx, n, R.x + 22, y + 22, { size: 12, family: 'mono', weight: 600, color: c });
    D.text(ctx, `${bw} MHz`, R.x + 104, y + 22, { size: 10.2, family: 'mono', color: 'rgba(212,227,246,0.55)' });
    D.roundRect(ctx, R.x + 166, y + 6, 308, 24, 12); ctx.fillStyle = withAlpha(c, 0.13); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.34); ctx.lineWidth = 1.4; ctx.stroke();
    for (let k = 0; k < 4; k++) {
      const s = mod(t * 0.5 + k / 4 + i * 0.19, 1), px = R.x + 174 + s * 292;
      D.roundRect(ctx, px - 10, y + 11, 20, 14, 4); ctx.fillStyle = withAlpha(ulColor(k), 0.9); ctx.fill();
    }
  });
  D.text(ctx, '↑ paketler bantlar arasında paylaştırılır', R.x + 320, R.y + 190, { size: 10.5, family: 'mono', color: 'rgba(212,227,246,0.56)', align: 'center' });
  D.paragraph(ctx, 'MLO: toplam verim ↑, gecikme ~ms seviyesine ↓; bir banttaki parazit anında diğerine kaydırılır. Wi-Fi 7 ayrıca 320 MHz, 4096-QAM ve ön-ek delme getirir.', R.x + 22, R.y + 214, R.w - 44, { size: 11.4, color: 'rgba(212,227,246,0.62)', lh: 1.4, maxLines: 2 });
}
function ulColor(k) { return [CY, AM, VI, GR][k % 4]; }

// ---------- Sahne 3: Hücresel Evrim ----------
function hexPath(ctx, cx, cy, r) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) { const ang = Math.PI / 6 + i * Math.PI / 3; const x = cx + Math.cos(ang) * r, y = cy + Math.sin(ang) * r; if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
  ctx.closePath();
}
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header("Hücresel Evrim: 1G'den 4G'ye", 'Aynı frekansları uzak hücrelerde yeniden kullan. 1G analog FDMA’dan 4G all-IP OFDMA’ya: ses değil, veri merkezli bir evrim.');
  // Sol üst: hücre planı & handover
  const L = { x: 44, y: 214, w: 656, h: 350 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'HÜCRE PLANLAMASI — FREKANS YENİDEN KULLANIMI (N=3)', L.x + 22, L.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.9 });
  const R = 50, hx = Math.sqrt(3) * R, hy = 1.5 * R;
  const ccx = L.x + 328, ccy = L.y + 158;
  const cols3 = [withAlpha(CY, 0.3), withAlpha(AM, 0.3), withAlpha(VI, 0.3)];
  const strokes = [CY, AM, VI];
  for (let q = -2; q <= 2; q++) for (let r = -2; r <= 2; r++) {
    const x = ccx + hx * (q + r / 2), y = ccy + hy * r;
    if (Math.hypot(x - ccx, y - ccy) > 152 || Math.abs(y - ccy) > 96) continue;
    const ci = ((q - r) % 3 + 3) % 3;
    hexPath(ctx, x, y, R - 3); ctx.fillStyle = cols3[ci]; ctx.fill(); ctx.strokeStyle = withAlpha(strokes[ci], 0.65); ctx.lineWidth = 1.8; ctx.stroke();
    D.text(ctx, ['A', 'B', 'C'][ci], x, y - 4, { size: 12.5, family: 'mono', weight: 600, color: strokes[ci], align: 'center' });
    D.text(ctx, 'f' + (ci + 1), x, y + 13, { size: 9.6, family: 'mono', color: 'rgba(212,227,246,0.6)', align: 'center' });
  }
  // baz istasyonları + UE hareketi + canlı handover bağlantısı (en yakın kuleye otomatik devir!)
  const towers = [[ccx, ccy], [ccx + hx, ccy], [ccx - hx, ccy + hy], [ccx + hx * 0.5, ccy + hy]];
  const ang = mod(t * 0.1, 1) * TAU;
  const ux = ccx + Math.cos(ang) * 96, uy = ccy + Math.sin(ang) * 56;
  let nearest = 0, bestD = 1e9;
  towers.forEach(([tx, ty], i) => { const d = Math.hypot(ux - tx, uy - ty); if (d < bestD) { bestD = d; nearest = i; } });
  towers.forEach(([x, y], i) => {
    const serving = i === nearest;
    D.line(ctx, x, y + 4, x, y - 16, { color: serving ? a : 'rgba(255,255,255,0.6)', lw: serving ? 2.6 : 2 });
    D.circle(ctx, x, y - 18, serving ? 4.2 : 3.2, { fill: serving ? a : '#fff' });
    for (let k = 0; k < 2; k++) { ctx.save(); ctx.globalAlpha = (serving ? 0.65 : 0.35) - k * 0.15; ctx.strokeStyle = serving ? a : '#fff'; ctx.lineWidth = serving ? 1.8 : 1.4; ctx.beginPath(); ctx.arc(x, y - 18, 12 + k * 10 + (serving ? mod(t * 14, 10) : 0), -0.7, 0.7); ctx.stroke(); ctx.restore(); }
  });
  // Aktif hizmet veren kuleden UE'ye canlı bağlantı ışını
  const [stx, sty] = towers[nearest];
  D.line(ctx, stx, sty - 18, ux, uy, { color: withAlpha(a, 0.7), lw: 2.2, dash: [5, 5] });
  const hp = mod(t * 1.4, 1);
  D.glowDot(ctx, lerp(stx, ux, hp), lerp(sty - 18, uy, hp), 3.2, a, 10, 0.95);
  D.glowDot(ctx, ux, uy, 6, '#fff', 16, 1);
  D.circle(ctx, ux, uy, 10, { stroke: a, lw: 2.2 });
  D.text(ctx, 'UE', ux + 16, uy + 4, { size: 10.6, family: 'mono', weight: 600, color: '#fff' });
  D.tag(ctx, L.x + 20, L.y + 278, 'f1 uzak hücrede tekrar → kapasite ↑', { color: '#dff4fd', bg: 'rgba(8,13,24,0.88)', border: withAlpha(CY, 0.28), size: 10.1, upper: false, ls: 0.08 });
  D.tag(ctx, L.x + L.w - 20, L.y + 278, 'handover: kesintisiz devir', { color: '#ffe9c9', bg: 'rgba(8,13,24,0.88)', border: withAlpha(AM, 0.28), size: 10.1, upper: false, ls: 0.08, align: 'right' });
  D.line(ctx, L.x + 20, L.y + 300, L.x + L.w - 20, L.y + 300, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  D.paragraph(ctx, 'Kenar hücrelerde girişim planlama ister; kullanıcı gezerken ağ bağlantıyı devreder, SIM/AKA kimlik doğrular.', L.x + 22, L.y + 314, L.w - 44, { size: 10.8, color: 'rgba(212,227,246,0.58)', lh: 1.38, maxLines: 2 });

  // Sağ üst: nesil kartları
  const R2 = { x: 720, y: 214, w: 836, h: 350 };
  D.panel(ctx, R2.x, R2.y, R2.w, R2.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'DÖRT NESİL — ÇOKLAMA, ÇEKİRDEK VE HIZ', R2.x + 22, R2.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.95 });
  const gen = [
    { n: '1G', y: '1983', t: 'AMPS / NMT', m: 'FDMA · analog FM', s: 'Ses', sp: '—', k: 'Hücresel kapsama, handover', c: 'rgba(212,227,246,0.62)' },
    { n: '2G', y: '1991', t: 'GSM', m: 'TDMA + FDMA (8 dilim)', s: 'Dijital ses + SMS', sp: '9,6–14,4 kbit/s', k: 'SIM, şifreleme; GPRS/EDGE ile paket veri', c: GR },
    { n: '3G', y: '2001', t: 'UMTS / WCDMA', m: 'Geniş bant CDMA (5 MHz)', s: 'Ses + veri aynı taşıyıcıda', sp: '384 kbit/s → 42 Mbit/s', k: 'Mobil internet, HSPA', c: CY },
    { n: '4G', y: '2009', t: 'LTE', m: 'OFDMA ↓ / SC-FDMA ↑ + MIMO', s: 'Tamamen IP (EPC)', sp: '100 Mbit/s → 1 Gbit/s', k: 'VoLTE, düşük gecikme, küçük hücre', c: AM },
  ];
  gen.forEach((g, i) => {
    const x = R2.x + 22 + i * 197, y = R2.y + 50, w = 186, h = 282;
    D.panel(ctx, x, y, w, h, { fill: D.mix('#081019', g.c, 0.06), stroke: withAlpha(g.c, 0.3), r: 14 });
    D.text(ctx, g.n, x + 14, y + 42, { size: 32, family: 'display', weight: 600, color: g.c, ls: -1 });
    D.text(ctx, g.y, x + w - 14, y + 40, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(212,227,246,0.56)', align: 'right' });
    D.text(ctx, g.t, x + 14, y + 66, { size: 13, family: 'mono', weight: 600, color: '#f4f8fd' });
    D.line(ctx, x + 14, y + 78, x + w - 14, y + 78, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    const rows = [['ÇOKLAMA', g.m], ['HİZMET', g.s], ['TEPE HIZ', g.sp], ['KİLİT', g.k]];
    rows.forEach(([k, v], r) => {
      const yy = y + 100 + r * 44;
      D.text(ctx, k, x + 14, yy, { size: 9.0, family: 'mono', color: 'rgba(206,224,244,0.45)', ls: 0.4 });
      D.paragraph(ctx, v, x + 14, yy + 16, w - 28, { size: 10.8, weight: 600, color: 'rgba(230,241,253,0.82)', lh: 1.35, maxLines: 2 });
    });
    if (i < gen.length - 1) D.arrow(ctx, x + w + 1, y + h / 2, x + w + 9, y + h / 2, { color: 'rgba(255,255,255,0.35)', lw: 1.6, head: 5 });
  });

  // Alt: çoklama karşılaştırması
  const B = { x: 44, y: 586, w: 1512, h: 176 };
  D.panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'ÇOKLAMA AİLESİ — KULLANICILAR ORTAĞI NASIL PAYLAŞIR?', B.x + 22, B.y + 26, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.95 });
  const uCols = [CY, AM, VI, GR];
  const cells = [['FDMA', 'her kullanıcıya ayrı frekans', 'frekans →', 0], ['TDMA', 'her kullanıcıya ayrı zaman dilimi', 'zaman →', 1], ['CDMA', 'her kullanıcıya ayrı kod', 'kod →', 2], ['OFDMA', 'kullanıcılara alt taşıyıcı + zaman kaynakları', 'kaynak ızgarası', 3]];
  cells.forEach(([k, s, ax, mode], i) => {
    const x = B.x + 24 + i * 371, y = B.y + 44, w = 356, h = 116;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(8,13,24,0.66)', stroke: withAlpha(a, 0.18), r: 12 });
    D.text(ctx, k, x + 14, y + 24, { size: 14, family: 'display', weight: 600, color: '#f4f8fd' });
    D.text(ctx, s, x + 14, y + 42, { size: 10.5, family: 'body', color: 'rgba(212,227,246,0.58)' });
    if (mode === 0) { for (let c = 0; c < 4; c++) { D.roundRect(ctx, x + 14 + c * 82, y + 58, 74, 28, 5); ctx.fillStyle = withAlpha(uCols[c], 0.6); ctx.fill(); D.text(ctx, `K${c + 1}`, x + 51 + c * 82, y + 73, { size: 11, family: 'mono', weight: 600, color: '#07101a', align: 'center', baseline: 'middle' }); } }
    else if (mode === 1) { for (let c = 0; c < 4; c++) for (let tslot = 0; tslot < 4; tslot++) { D.roundRect(ctx, x + 14 + tslot * 82, y + 58, 74, 28, 5); ctx.fillStyle = c === tslot ? withAlpha(uCols[c], 0.7) : 'rgba(255,255,255,0.045)'; ctx.fill(); if (c === tslot) D.text(ctx, `K${c + 1}`, x + 51 + tslot * 82, y + 73, { size: 11, family: 'mono', weight: 600, color: '#07101a', align: 'center', baseline: 'middle' }); } }
    else if (mode === 2) { for (let c = 0; c < 4; c++) { for (let kk = 0; kk < 16; kk++) { D.circle(ctx, x + 20 + kk * 18.2, y + 62 + c * 13, 4.3, { fill: uCols[c], alpha: ((kk * 7 + c * 3) % 5 < 2.5) ? 0.85 : 0.18 + 0.05 * Math.sin(t * 3 + kk) }); } D.text(ctx, `K${c + 1}`, x + w - 16, y + 63 + c * 13, { size: 9.5, family: 'mono', weight: 600, color: uCols[c], align: 'right', baseline: 'middle' }); } }
    else { for (let rr2 = 0; rr2 < 4; rr2++) for (let cc = 0; cc < 12; cc++) { const usr = (rr2 + Math.floor(cc / 3)) % 4; D.roundRect(ctx, x + 14 + cc * 27, y + 58 + rr2 * 12, 24, 9, 2); ctx.fillStyle = withAlpha(uCols[usr], 0.72); ctx.fill(); } }
  });
}

// ---------- Sahne 4: 5G NR ----------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('5G NR: mmWave, Massive MIMO, Dilimler', 'Tek bir hız hedefi değil: eMBB, URLLC ve mMTC. mmWave kapasite, massive MIMO hüzme, esnek nümeroloji ve ağ dilimleme bir arada.');
  const GR = '#6ee7a8', CY = '#5ad7e8', AM = '#fbbf24', VI = '#a78bfa';
  // Sol üst: üç senaryo
  const L1 = { x: 44, y: 214, w: 700, h: 158 };
  D.panel(ctx, L1.x, L1.y, L1.w, L1.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'ÜÇ KULLANIM SENARYOSU (ITU IMT-2020)', L1.x + 22, L1.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.9 });
  const scen = [
    ['eMBB', 'yüksek hız', 'Gbit/s tepe, geniş kapasite', CY, '↓↑ video, AR/VR'],
    ['URLLC', '< 1 ms hava arayüzü', '%99,999 güvenilirlik', AM, 'fabrika, cerrahi, otonom'],
    ['mMTC', '10⁶ cihaz / km²', 'düşük güç, düşük hız', GR, 'sensör ağı, sayaç'],
  ];
  scen.forEach(([n, v, s, c, k], i) => {
    const x = L1.x + 22 + i * 220, y = L1.y + 44, w = 210, h = 100;
    D.panel(ctx, x, y, w, h, { fill: withAlpha(c, 0.06), stroke: withAlpha(c, 0.28), r: 12 });
    D.text(ctx, n, x + 14, y + 28, { size: 19, family: 'display', weight: 600, color: c });
    D.text(ctx, v, x + 14, y + 49, { size: 11.2, family: 'mono', weight: 600, color: '#f3f8fd' });
    D.text(ctx, s, x + 14, y + 66, { size: 10.2, family: 'mono', color: 'rgba(212,227,246,0.58)' });
    D.text(ctx, k, x + 14, y + 86, { size: 10.2, family: 'body', color: withAlpha(c, 0.86) });
  });

  // Sol alt: kapsama karşılaştırması
  const L2 = { x: 44, y: 386, w: 700, h: 374 };
  D.panel(ctx, L2.x, L2.y, L2.w, L2.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'KAPSAMA vs KAPASİTE — 700 MHz / 3,5 GHz / 28 GHz', L2.x + 22, L2.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.9 });
  const cx = L2.x + 190, cy = L2.y + 206;
  // kapsama daireleri
  D.circle(ctx, cx, cy, 140, { fill: 'rgba(255,170,90,0.04)', stroke: withAlpha('#ffb454', 0.35), lw: 1.6, dash: [6, 6] });
  D.circle(ctx, cx, cy, 96, { fill: 'rgba(98,182,255,0.06)', stroke: withAlpha(b, 0.5), lw: 2 });
  D.circle(ctx, cx, cy, 50, { fill: 'rgba(255,106,193,0.08)', stroke: withAlpha(PK, 0.6), lw: 2 });
  D.glowDot(ctx, cx, cy, 7, '#fff', 14, 1); D.line(ctx, cx, cy, cx, cy - 28, { color: '#fff', lw: 2.4 });
  D.text(ctx, '700 MHz · kapsama', cx + 94, cy - 122, { size: 10.4, family: 'mono', weight: 600, color: '#ffb454' });
  D.text(ctx, '3,5 GHz · denge', cx + 70, cy - 74, { size: 10.4, family: 'mono', weight: 600, color: b });
  D.text(ctx, '28 GHz · kapasite', cx + 34, cy - 42, { size: 10.4, family: 'mono', weight: 600, color: PK });
  // özellik tablosu
  const feats = [
    ['Kanal', '100 MHz', '400–800 MHz', PK], ['Kapsama', 'şehir/ kırsal', 'yüz metreler', b], ['Nüfuz', 'iyi', 'zayıf (LOS)', b], ['Kullanım', 'yaygın kapsama', 'stadyum, cadde, sabit kablosuz', b],
    ['Dizi', '64T64R massive MIMO', '+ hüzme izleme', CY],
  ];
  D.panel(ctx, L2.x + 396, L2.y + 54, 282, 138, { fill: 'rgba(8,13,24,0.7)', stroke: 'rgba(255,255,255,0.075)', r: 13 });
  D.text(ctx, 'Orta bant (FR1)', L2.x + 414, L2.y + 80, { size: 13, family: 'mono', weight: 600, color: b });
  D.text(ctx, '3,5 GHz: 100 MHz kanal', L2.x + 414, L2.y + 104, { size: 11.2, family: 'mono', color: 'rgba(226,238,252,0.82)' });
  D.text(ctx, '5G’nin omurgası: kapsama + kapasite', L2.x + 414, L2.y + 126, { size: 11.5, family: 'body', color: 'rgba(212,227,246,0.6)' });
  D.text(ctx, 'Türkiye: 700 MHz + 3,5 GHz', L2.x + 414, L2.y + 150, { size: 11, family: 'mono', weight: 600, color: '#ffcf8f' });
  D.text(ctx, 'ihalesi (Eki 2025), hizmet 2026', L2.x + 414, L2.y + 168, { size: 10.5, family: 'mono', color: 'rgba(212,227,246,0.56)' });
  D.panel(ctx, L2.x + 396, L2.y + 204, 282, 138, { fill: 'rgba(8,13,24,0.7)', stroke: withAlpha(PK, 0.22), r: 13 });
  D.text(ctx, 'mmWave (FR2, 24–71 GHz)', L2.x + 414, L2.y + 230, { size: 13, family: 'mono', weight: 600, color: PK });
  D.text(ctx, '100–400 MHz tek taşıyıcı → yüksek kapasite', L2.x + 414, L2.y + 254, { size: 10.4, family: 'mono', color: 'rgba(226,238,252,0.82)' });
  D.text(ctx, 'Yol kaybı 3,5 GHz’e göre ~+18 dB (28 GHz);', L2.x + 414, L2.y + 278, { size: 11.2, family: 'body', color: 'rgba(212,227,246,0.62)' });
  D.text(ctx, 'hüzme kazancı ve yoğun küçük hücre şart.', L2.x + 414, L2.y + 296, { size: 11.2, family: 'body', color: 'rgba(212,227,246,0.62)' });
  D.text(ctx, 'FR2 kısa menzilli, LOS’a yakın; FR1 yaygın kapsama sağlar.', L2.x + 22, L2.y + L2.h - 16, { size: 11.8, body: 'body', family: 'body', color: 'rgba(212,227,246,0.58)' });

  // Sağ üst: massive MIMO & hüzme izleme
  const R1 = { x: 764, y: 214, w: 792, h: 254 };
  D.panel(ctx, R1.x, R1.y, R1.w, R1.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'MASSIVE MIMO — 64T64R ANTEN PANELİ VE HÜZME İZLEME', R1.x + 22, R1.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.9 });
  const px0 = R1.x + 44, py0 = R1.y + 62, gw = 30, gh = 15;
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const on = Math.sin(r * 0.9 + c * 0.5 + t * 2.4) > 0.3;
    D.roundRect(ctx, px0 + c * gw, py0 + r * gh, gw - 5, gh - 5, 2.5); ctx.fillStyle = on ? withAlpha(CY, 0.8) : 'rgba(255,255,255,0.09)'; ctx.fill();
  }
  D.text(ctx, '64T64R (8×8 çift kutuplu)', px0 + 104, py0 + 144, { size: 10.8, family: 'mono', weight: 600, color: CY, align: 'center' });
  // kullanıcılar & hüzmeler
  const users = [[R1.x + 560, R1.y + 66, 0.1, CY, 'eMBB'], [R1.x + 650, R1.y + 140, 0.4, AM, 'URLLC'], [R1.x + 520, R1.y + 164, 0.72, GR, 'mMTC'], [R1.x + 730, R1.y + 102, -0.14, VI, 'mmWave']];
  users.forEach(([ux, uy, uu, c, lab], i) => {
    const targetAng = Math.atan2(uy - (py0 + 60), ux - (px0 + 245));
    const amp = 0.18 * Math.sin(t * 0.7 + i * 1.4);
    const angT = targetAng + amp;
    // hüzme konisi
    ctx.save(); ctx.translate(px0 + 245, py0 + 62); ctx.rotate(angT);
    const g = ctx.createLinearGradient(0, 0, 320, 0); g.addColorStop(0, withAlpha(c, 0.42)); g.addColorStop(1, withAlpha(c, 0.02));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(330, -44); ctx.lineTo(330, 44); ctx.lineTo(0, 6); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = withAlpha(c, 0.35); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(330, -44); ctx.moveTo(0, 6); ctx.lineTo(330, 44); ctx.stroke();
    ctx.restore();
    D.line(ctx, px0 + 245, py0 + 62, ux, uy, { color: 'rgba(255,255,255,0.12)', lw: 1, dash: [4, 5] });
    D.glowDot(ctx, ux, uy, 6, c, 14, 1);
    D.roundRect(ctx, ux - 11, uy - 17, 22, 34, 5); ctx.fillStyle = 'rgba(8,13,24,0.9)'; ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.stroke();
    D.text(ctx, lab, ux, uy + 34, { size: 10.2, family: 'mono', weight: 600, color: c, align: 'center' });
  });
  D.text(ctx, 'Aynı anda birden çok kullanıcıya dar hüzme (MU-MIMO); kullanıcı hareket ettikçe hüzme izler.', R1.x + 22, R1.y + R1.h - 16, { size: 11.8, body: 'body', family: 'body', color: 'rgba(212,227,246,0.58)' });

  // Sağ alt: esnek nümeroloji + dilimleme
  const R2 = { x: 764, y: 484, w: 792, h: 276 };
  D.panel(ctx, R2.x, R2.y, R2.w, R2.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'ESNEK NÜMEROLOJİ — Δf = 2^μ · 15 kHz', R2.x + 22, R2.y + 28, { size: 10.4, family: 'mono', weight: 600, color: a, ls: 0.85 });
  // üç nümeroloji satırı
  const nrows = [['15 kHz', 'slots 1 ms', 1, CY, 'geniş kapsama, hareketlilik (FR1)'], ['30 kHz', '0,5 ms', 2, GR, 'TDD, 3,5 GHz (FR1)'], ['120 kHz', '0,125 ms', 8, PK, 'mmWave, düşük gecikme (FR2)']];
  nrows.forEach(([sc, slotL, nslot, c, note], i) => {
    const y = R2.y + 48 + i * 54;
    D.text(ctx, sc, R2.x + 22, y + 20, { size: 12, family: 'mono', weight: 600, color: c });
    D.text(ctx, slotL, R2.x + 92, y + 20, { size: 9.6, family: 'mono', color: 'rgba(212,227,246,0.56)' });
    D.roundRect(ctx, R2.x + 176, y + 4, 300, 28, 5); ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1.2; ctx.stroke();
    for (let k = 0; k < nslot; k++) {
      const w = 300 / nslot;
      D.roundRect(ctx, R2.x + 178 + k * w, y + 6, w - 3, 24, 4); ctx.fillStyle = withAlpha(c, k === Math.floor(mod(t * 0.8, nslot)) ? 0.82 : 0.3); ctx.fill();
    }
    D.text(ctx, note, R2.x + 486, y + 22, { size: 9.8, family: 'mono', color: 'rgba(212,227,246,0.56)' });
  });
  // dilimleme
  D.line(ctx, R2.x + 22, R2.y + 206, R2.x + R2.w - 22, R2.y + 206, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  D.text(ctx, 'AĞ DİLİMLEME — AYNI ALTYAPI ÜZERİNDE SANAL AĞLAR', R2.x + 22, R2.y + 228, { size: 10.2, family: 'mono', weight: 600, color: a, ls: 0.8 });
  const slices = [['eMBB dilimi', CY, 'yüksek hız'], ['URLLC dilimi', AM, 'düşük gecikme'], ['mMTC dilimi', GR, 'çok cihaz']];
  slices.forEach(([n, c, note], i) => {
    const y = R2.y + 238 + i * 12;
    D.line(ctx, R2.x + 30, y, R2.x + 430, y, { color: withAlpha(c, 0.7), lw: 5, lc: 'round' });
    D.text(ctx, n, R2.x + 446, y + 4, { size: 10.2, family: 'mono', weight: 600, color: c });
    D.text(ctx, note, R2.x + 548, y + 4, { size: 10.2, family: 'body', color: 'rgba(212,227,246,0.56)' });
  });
  D.text(ctx, 'çekirdek: UPF + MEC (kenarda hesaplama)', R2.x + R2.w - 22, R2.y + 28, { size: 10, family: 'mono', color: 'rgba(212,227,246,0.56)', align: 'right' });
}

// ---------- Sahne 5: Kısa Menzil, IoT, Uydu ----------
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Kısa Menzil, IoT ve Uydu', 'NFC’den LoRa’ya, GNSS’ten LEO takımyıldızlarına: her uygulama menzil, hız, güç ve gecikme arasında farklı bir noktada durur.');
  const GR = '#6ee7a8', CY = '#5ad7e8', AM = '#fbbf24', VI = '#a78bfa', PK = '#ff6ac1';
  // Sol: menzil merdiveni
  const L = { x: 44, y: 214, w: 680, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'KABLOSUZ MENZİL MERDİVENİ — LOGARİTMİK ÖLÇEK', L.x + 22, L.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.9 });
  const cx = L.x + 340, cy = L.y + 232;
  const rings = [
    { r: 38, l: 'NFC / RFID', ang: -Math.PI * 0.22, c: PK },
    { r: 72, l: 'BLE · Zigbee', ang: -Math.PI * 0.78, c: VI },
    { r: 108, l: 'Wi-Fi', ang: -Math.PI * 0.26, c: CY },
    { r: 144, l: 'LoRa / LoRaWAN', ang: -Math.PI * 0.72, c: GR },
    { r: 178, l: 'Hücresel (4G/5G)', ang: -Math.PI * 0.42, c: AM },
  ];
  ctx.save();
  D.roundRect(ctx, L.x + 8, L.y + 40, L.w - 16, 376, 12);
  ctx.clip();
  rings.forEach((rg, i) => {
    const k = ep(u, 0.04 + i * 0.1, 0.28 + i * 0.1);
    D.circle(ctx, cx, cy, rg.r * k, { stroke: withAlpha(rg.c, 0.34 + 0.14 * Math.sin(t * 1.4 + i)), lw: 1.8, dash: i % 2 ? [6, 6] : null });
    const tagR = i === 0 ? rg.r + 36 : rg.r;
    const tx = cx + Math.cos(rg.ang) * tagR, ty = cy + Math.sin(rg.ang) * tagR;
    if (k > 0.95) {
      D.tag(ctx, tx, ty, rg.l, { color: rg.c, bg: 'rgba(8,13,24,0.92)', border: withAlpha(rg.c, 0.42), size: 10.4, align: 'center', upper: false, ls: 0.1 });
    }
  });
  // merkez cihaz
  D.roundRect(ctx, cx - 14, cy - 22, 28, 44, 6); ctx.fillStyle = 'rgba(8,13,24,0.95)'; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
  D.glowDot(ctx, cx, cy, 3.6, '#fff', 10, 1);
  for (let k = 0; k < 3; k++) { ctx.save(); ctx.globalAlpha = 0.28 - k * 0.08; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(cx, cy, 18 + k * 12 + mod(t * 12, 12), 0, TAU); ctx.stroke(); ctx.restore(); }
  ctx.restore();
  D.line(ctx, L.x + 20, L.y + 418, L.x + L.w - 20, L.y + 418, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  // açıklama listesi
  const legend = [['NFC / RFID', '13,56 MHz endüktif kuplaj · kart, ödeme, etiket · cm', PK], ['BLE', '2,4 GHz GFSK · 1–2 Mbit/s · saat, kulaklık, sensör', VI], ['Zigbee / Thread', '802.15.4 · 250 kbit/s · örgü (mesh) · Matter', VI], ['LoRa', 'chirp spread spectrum · 0,3–50 kbit/s · yıllarca pil', GR], ['Hücresel', 'lisanslı bant · hücre el değiştirme · geniş kapsama', AM]];
  legend.forEach(([k, v, c], i) => { const y = L.y + 436 + i * 22; D.circle(ctx, L.x + 30, y - 4, 4, { fill: c }); D.text(ctx, k, L.x + 44, y, { size: 10.5, family: 'mono', weight: 600, color: c }); D.text(ctx, v, L.x + 168, y, { size: 10.8, family: 'body', color: 'rgba(212,227,246,0.6)' }); });

  // Sağ üst: yörüngeler
  const R1 = { x: 744, y: 214, w: 812, h: 300 };
  D.panel(ctx, R1.x, R1.y, R1.w, R1.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'YÖRÜNGELER — YÜKSEKLİK GECİKMEYİ VE KAPSAMAYI BELİRLER', R1.x + 22, R1.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.9 });
  // Dünya ve yörünge yaylarını R1 paneli içine kliple
  ctx.save();
  D.roundRect(ctx, R1.x + 8, R1.y + 38, R1.w - 16, R1.h - 68, 12);
  ctx.clip();
  const ex = R1.x + 258, ey = R1.y + 422, er = 188;
  const eg = ctx.createRadialGradient(ex, ey, 30, ex, ey, er); eg.addColorStop(0, 'rgba(90,215,232,0.28)'); eg.addColorStop(1, 'rgba(90,215,232,0.06)');
  ctx.beginPath(); ctx.arc(ex, ey, er, -Math.PI * 0.78, -Math.PI * 0.22); ctx.lineTo(ex, ey); ctx.closePath(); ctx.fillStyle = eg; ctx.fill(); ctx.strokeStyle = withAlpha(CY, 0.65); ctx.lineWidth = 2.4; ctx.stroke();
  D.text(ctx, 'Dünya', ex, R1.y + 258, { size: 12, family: 'mono', weight: 600, color: CY, align: 'center' });
  const orbits = [
    { r: 228, n: 'LEO · ~550 km', c: GR, sats: 7, sp: 0.22, note: 'LEO: RTT ~20–40 ms (uçtan uca)' },
    { r: 280, n: 'MEO · ~20 200 km (GNSS)', c: VI, sats: 4, sp: 0.12, note: 'MEO: GPS 4+ uydu, pseudorange' },
    { r: 334, n: 'GEO · 35 786 km', c: AM, sats: 2, sp: 0.05, note: 'GEO: tek yön ~119 ms · RTT ≥ 238 ms' },
  ];
  orbits.forEach((o) => {
    const a0 = -Math.PI * 0.76, a1 = -Math.PI * 0.24;
    ctx.save(); ctx.strokeStyle = withAlpha(o.c, 0.36); ctx.lineWidth = 1.6; ctx.setLineDash([5, 7]); ctx.beginPath(); ctx.arc(ex, ey, o.r, a0, a1); ctx.stroke(); ctx.restore();
    for (let k = 0; k < o.sats; k++) {
      const ang = lerp(a0, a1, (k + 0.5) / o.sats) + Math.sin(t * o.sp + k) * 0.04;
      const sx = ex + Math.cos(ang) * o.r, sy = ey + Math.sin(ang) * o.r;
      // Uydudan Dünya'ya canlı iniş bağı darbesi
      if (k === Math.floor(o.sats / 2)) {
        const gx = ex + Math.cos(ang) * er, gy = ey + Math.sin(ang) * er;
        D.line(ctx, sx, sy, gx, gy, { color: withAlpha(o.c, 0.28), lw: 1.4, dash: [4, 5] });
        const bp = mod(t * 0.8 + o.sp * 3, 1);
        D.glowDot(ctx, lerp(sx, gx, bp), lerp(sy, gy, bp), 3.2, o.c, 10, 0.9);
      }
      D.circle(ctx, sx, sy, 7.5, { fill: D.mix('#081019', o.c, 0.3), stroke: o.c, lw: 1.8 });
      D.line(ctx, sx - 13, sy, sx + 13, sy, { color: withAlpha(o.c, 0.7), lw: 1.8 });
      if (k === Math.floor(o.sats / 2)) D.text(ctx, o.n, sx, sy - 16, { size: 10.2, family: 'mono', weight: 600, color: o.c, align: 'center' });
    }
  });
  ctx.restore();
  orbits.forEach((o, oi) => {
    D.text(ctx, o.note, R1.x + R1.w - 22, R1.y + 68 + oi * 26, { size: 10.6, family: 'mono', weight: 600, color: o.c, align: 'right' });
  });
  // Telstar 1 (1962) tarihsel uydu fotoğrafı (sağ alt açık alanda)
  D.photoCard(ctx, 'img/history/telstar.webp', R1.x + R1.w - 226, R1.y + 138, 204, 118, {
    r: 12, accent: CY, stroke: withAlpha(CY, 0.36), alignY: 0.42, t, kenBurns: 0.035,
    badge: '1962 · TELSTAR 1', caption: 'İlk canlı uydu rölesi', shadow: false,
  });
  D.line(ctx, R1.x + 20, R1.y + R1.h - 32, R1.x + R1.w - 20, R1.y + R1.h - 32, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  D.text(ctx, 'Alçak yörünge: küçük hücre, düşük gecikme, binlerce uydu gerekir. Yüksek yörünge: geniş kapsama, uzun gecikme.', R1.x + 22, R1.y + R1.h - 14, { size: 11.4, family: 'body', color: 'rgba(212,227,246,0.58)' });

  // Sağ alt bilgi kartları
  const cards = [
    ['LoRa / LoRaWAN', 'Chirp Spread Spectrum · 868/915 MHz', 'SF7→SF12: duyarlılık ~+12 dB, hız 32× (2⁵) düşer. 2–15 km, yıllarca pil, düşük hızlı telemetri.', GR],
    ['GNSS (GPS) — 20 200 km', 'En az 4 uydu: pseudorange + saat hatası', 'Görelilik düzeltmesi olmadan günde ~10 km hata birikir; uydu saatleri günde +38,7 µs ayarlanır.', VI],
    ['NTN / Direct-to-Cell', '3GPP Rel-17/18 · standart telefon → uydu', 'LEO uydusu baz istasyonu taşır (~340–550 km); kapsanmayan bölge, deniz ve afet için tamamlayıcı.', AM],
  ];
  cards.forEach(([k, v, s, c], i) => {
    const x = 744 + i * 272, y = 532, w = 260, h = 228;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(8,13,24,0.7)', stroke: withAlpha(c, 0.24), r: 18 });
    D.roundRect(ctx, x + 16, y + 18, 4, 38, 2); ctx.fillStyle = c; ctx.fill();
    D.text(ctx, k, x + 30, y + 30, { size: 10.4, family: 'mono', weight: 600, color: c, maxWidth: w - 44, ls: 0.4 });
    D.text(ctx, v, x + 30, y + 48, { size: 10.4, family: 'mono', color: 'rgba(224,236,252,0.74)', maxWidth: w - 44 });
    D.paragraph(ctx, s, x + 18, y + 84, w - 36, { size: 12.4, weight: 500, color: 'rgba(212,227,246,0.66)', lh: 1.5, maxLines: 6 });
  });
}

// ---------- Sahne 6: Spektrum ----------
function scene6(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Spektrum: Görünmez Anayasa', 'Spektrum kıt bir doğal kaynaktır. Lisanslı, lisanssız ve paylaşımlı bantlar; regülatörler, ihaleler ve verimlilik yarışı.');
  const GR = '#6ee7a8', CY = '#5ad7e8', AM = '#fbbf24', VI = '#a78bfa', RED = '#ff7a6b', PK = '#ff6ac1';
  // Üst: spektrum tahsis şeridi (log frekans)
  const T = { x: 44, y: 214, w: 1512, h: 218 };
  D.panel(ctx, T.x, T.y, T.w, T.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'SPEKTRUM TAHSİSİ — 10 kHz … 100 GHz (LOG ÖLÇEK, ŞEMATİK)', T.x + 22, T.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.9 });
  D.tag(ctx, T.x + T.w - 22, T.y + 28, 'lisanslı: mavi/amber · lisanssız: yeşil · paylaşımlı: mor', { color: 'rgba(224,236,252,0.72)', bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)', size: 10.4, align: 'right', upper: false, ls: 0.1 });
  const x0 = T.x + 54, x1 = T.x + T.w - 34, yBase = T.y + 148, w = x1 - x0;
  const fMin = 1e4, fMax = 1e11;
  const fx = (f) => x0 + (Math.log10(f / fMin) / Math.log10(fMax / fMin)) * w;
  D.line(ctx, x0, yBase, x1 + 6, yBase, { color: 'rgba(255,255,255,0.24)', lw: 1.6 });
  // bantlar: [f1,f2, etiket, tür, not]
  const bands = [
    [1e4, 3e5, 'LF/MF', 'lic', 'denizaltı, AM'], [3e5, 3e6, 'HF', 'lic', 'kısa dalga'], [3e6, 3e7, 'VHF', 'lic', 'FM yayın, TV'],
    [3e7, 3e8, 'UHF', 'lic', 'TV, GSM 900'], [3e8, 5e8, 'UHF+', 'lic', 'GSM 1800, 2G/3G'], [5e8, 9.6e8, 'L', 'lic', '700/800/900 MHz'],
    [9.6e8, 2.2e9, 'S', 'lic', '1800/2100/2600'], [2.4e9, 2.4835e9, 'ISM', 'unlic', 'Wi-Fi/BT'], [2.4835e9, 3.3e9, 'S+', 'lic', '4G/5G'],
    [3.3e9, 4.2e9, 'C', 'shared', '5G/CBRS'], [5.15e9, 5.925e9, 'U-NII', 'unlic', 'Wi-Fi 5 GHz'], [5.925e9, 7.125e9, '6 GHz', 'unlic', 'Wi-Fi 6E/7'],
    [7.125e9, 2.4e10, 'X/Ku', 'lic', 'uydu, radar'], [2.4e10, 4e10, 'Ka', 'lic', '5G mmWave 28'], [4e10, 6e10, 'V', 'unlic', '60 GHz WiGig'], [6e10, 1e11, '', 'lic', '77 GHz radar, 6G?'],
  ];
  const colOf = (k) => (k === 'lic' ? '#62b6ff' : k === 'unlic' ? GR : VI);
  bands.forEach(([f1, f2, lab, kind, note], i) => {
    const bx1 = fx(f1), bx2 = fx(f2), bw2 = bx2 - bx1, col = colOf(kind);
    if (bw2 < 3) return;
    const hh = 42 + (i % 3) * 16;
    D.roundRect(ctx, bx1 + 1, yBase - hh, bw2 - 2, hh, 3); ctx.fillStyle = withAlpha(col, kind === 'unlic' ? 0.55 : 0.38); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.7); ctx.lineWidth = 1; ctx.stroke();
    if (bw2 > 36) D.text(ctx, lab, (bx1 + bx2) / 2, yBase - hh - 7, { size: 9.4, family: 'mono', weight: 600, color: col, align: 'center' });
    if (bw2 > 58) D.text(ctx, note, (bx1 + bx2) / 2, yBase + 18, { size: 8.8, family: 'mono', color: 'rgba(212,227,246,0.55)', align: 'center' });
  });
  // eksen etiketleri
  [1e4, 1e5, 1e6, 1e7, 1e8, 1e9, 1e10, 1e11].forEach((f) => {
    const xx = fx(f);
    D.line(ctx, xx, yBase, xx, yBase + 5, { color: 'rgba(255,255,255,0.3)', lw: 1.2 });
    D.text(ctx, f === 1e4 ? '10 kHz' : f === 1e5 ? '100 kHz' : f === 1e6 ? '1 MHz' : f === 1e7 ? '10 MHz' : f === 1e8 ? '100 MHz' : f === 1e9 ? '1 GHz' : f === 1e10 ? '10 GHz' : '100 GHz', xx, yBase + 38, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.46)', align: 'center' });
  });
  D.text(ctx, 'frekans →', x1, T.y + T.h - 10, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.48)', align: 'right' });
  D.text(ctx, 'Aynı bantta farklı sistemler yalnızca kurallarla (güç, maske, zamanlama, coğrafi koruma) yan yana yaşayabilir.', T.x + 54, T.y + T.h - 10, { size: 11.2, body: 'body', family: 'body', color: 'rgba(212,227,246,0.58)' });

  // Alt sol: üç rejim kartı
  const cards = [
    ['LİSANSLI', 'Münhasır hak · ihale', 'Operatör kendi bandında girişimden korunur; kapsama/yatırım yükümlülükleri vardır. BTK 16 Ekim 2025 ihalesi: 700 MHz + 3,5 GHz’de 400 MHz; 5G 1 Nisan 2026’da kademeli hizmete girdi.', '#62b6ff'],
    ['LİSANSSIZ', 'Kurallara uyan herkes', '2,4 GHz ISM, 5 GHz U-NII, 6 GHz (Wi-Fi 6E/7). Güç, bant genişliği ve spektrum maskesi sınırları vardır; “lisanssız” kural dışı değildir.', GR],
    ['PAYLAŞIMLI', 'Katmanlı erişim', 'CBRS 3,5 GHz: SAS veritabanı öncelikli/ikincil kullanıcıları koordine eder. 6 GHz’de AFC, mevcut mikrodalga linklerini korur.', VI],
  ];
  cards.forEach(([k, v, s, c], i) => {
    const x = 44 + i * 276, y = 450, w = 264, h = 310;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(8,13,24,0.7)', stroke: withAlpha(c, 0.26), r: 18 });
    D.text(ctx, k, x + 18, y + 30, { size: 10.8, family: 'mono', weight: 600, color: c, ls: 0.9 });
    D.text(ctx, v, x + 18, y + 58, { size: 20, family: 'display', weight: 600, color: '#f4f8fd', ls: -0.3, maxWidth: w - 36 });
    D.line(ctx, x + 18, y + 74, x + w - 18, y + 74, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    D.paragraph(ctx, s, x + 18, y + 100, w - 36, { size: 12.4, weight: 500, color: 'rgba(212,227,246,0.66)', lh: 1.55, maxLines: 9 });
  });

  // Alt sağ: alan kapasitesi
  const R = { x: 888, y: 450, w: 668, h: 310 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'KAPASİTE NEREDEN GELİR? — ALAN KAPASİTESİ DENKLEMİ', R.x + 22, R.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.9 });
  D.panel(ctx, R.x + 22, R.y + 42, R.w - 44, 64, { fill: 'rgba(8,13,24,0.74)', stroke: withAlpha(a, 0.26), r: 13 });
  D.text(ctx, 'C_alan ≈ N_hücre × B_kanal × η_tek akış × N_akış', R.x + 40, R.y + 80, { size: 18, family: 'mono', weight: 600, color: '#f4f8fd' });
  const levers = [['DAHA ÇOK HÜCRE', 'küçük hücre, mmWave yoğunlaştırma', CY], ['DAHA ÇOK SPEKTRUM', 'yeni bantlar, paylaşım, geniş kanal', GR], ['DAHA YÜKSEK VERİM', 'QAM, kodlama, OFDMA, hüzme', AM], ['DAHA ÇOK AKIŞ', 'MIMO, MU-MIMO, massive MIMO', VI]];
  levers.forEach(([k, s, c], i) => {
    const x = R.x + 24 + (i % 2) * 314, y = R.y + 118 + Math.floor(i / 2) * 52;
    D.panel(ctx, x, y, 302, 44, { fill: withAlpha(c, 0.06), stroke: withAlpha(c, 0.24), r: 10 });
    D.circle(ctx, x + 16, y + 22, 4, { fill: c });
    D.text(ctx, k, x + 28, y + 18, { size: 10.4, family: 'mono', weight: 600, color: c });
    D.text(ctx, s, x + 28, y + 34, { size: 10.6, family: 'body', color: 'rgba(212,227,246,0.6)' });
  });
  // spektral verim mini barlar (göreli, 1G = 1×)
  D.text(ctx, 'Spektral verim (göreli; 1G = 1×, tek akış)', R.x + 24, R.y + 232, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.5)' });
  const eff = [['1G', 1.0, '#9aa8bd'], ['2G', 2.5, CY], ['3G', 7.5, GR], ['4G', 27.5, AM], ['5G', 55.0, a]];
  eff.forEach(([n, v, c], i) => {
    const bx = R.x + 28 + i * 124, bw = 100, bh = 10 + (v / 55) * 44;
    D.roundRect(ctx, bx, R.y + 280 - bh, bw, bh, 4); ctx.fillStyle = withAlpha(c, 0.7); ctx.fill();
    D.text(ctx, n, bx + 4, R.y + 294, { size: 9.8, family: 'mono', weight: 600, color: c });
    D.text(ctx, `${fmt(v, v < 10 ? 1 : 0)}×`, bx + bw, R.y + 294, { size: 9.4, family: 'mono', color: 'rgba(212,227,246,0.55)', align: 'right' });
  });
}

export function renderCh10(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else if (E.sc === 4) scene5(E);
  else scene6(E);
}
