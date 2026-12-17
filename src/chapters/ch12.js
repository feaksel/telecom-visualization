// Bölüm 12 — Yarının Ağı (4 sahne)
import * as D from '../engine/draw.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const fmt = (n, d = 1) => Number(n).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });
const CY = '#5ad7e8', AM = '#fbbf24', GR = '#6ee7a8', VI = '#a78bfa', RED = '#ff7a6b', PK = '#ff6ac1', OR = '#ff8a4c';

// ---------- Sahne 1: 800G & Coherent ----------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Bugünün Ölçeği: 800G ve Eşevreli Işığın Çağı', 'Şerit başına 100–200 G PAM4, DSP, RS-FEC ve eş-paketli optikler: veri merkezleri artık dev bir optik ağ.');
  // Üst sol: 800G/1.6T modül
  const T = { x: 44, y: 214, w: 900, h: 268 };
  D.panel(ctx, T.x, T.y, T.w, T.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, '800G / 1,6T ETHERNET — 8 ŞERİT PAM4 + DSP + OPTİK MOTOR', T.x + 22, T.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.9 });
  // 8 lane
  for (let i = 0; i < 8; i++) {
    const y = T.y + 58 + i * 22, col = [CY, GR, AM, PK, VI, OR, a, '#ff8a5c'][i];
    D.line(ctx, T.x + 34, y, T.x + 168, y, { color: withAlpha(col, 0.65), lw: 2.2 });
    for (let k = 0; k < 3; k++) D.glowDot(ctx, lerp(T.x + 34, T.x + 168, mod(t * 0.7 + k / 3 + i * 0.11, 1)), y, 3, col, 7, 0.85);
    D.text(ctx, i < 4 ? `${i + 1} · 100G` : `${i + 1}`, T.x + 38, y - 8, { size: 8.8, family: 'mono', color: col });
  }
  D.text(ctx, '8 × 100 G PAM4 = 800G', T.x + 100, T.y + 248, { size: 12.2, family: 'mono', weight: 600, color: CY, align: 'center' });
  // modül kutusu
  D.panel(ctx, T.x + 188, T.y + 56, 208, 156, { fill: D.mix('#081019', a, 0.12), stroke: withAlpha(a, 0.6), r: 16, shadow: true });
  D.text(ctx, 'OSFP / QSFP-DD', T.x + 292, T.y + 86, { size: 14, family: 'mono', weight: 600, color: '#e8f7ff', align: 'center' });
  D.text(ctx, 'DSP + sürücü + TIA', T.x + 292, T.y + 110, { size: 11, family: 'mono', color: 'rgba(212,227,246,0.66)', align: 'center' });
  D.text(ctx, 'PAM4 SerDes · RS-FEC', T.x + 292, T.y + 130, { size: 11, family: 'mono', color: 'rgba(212,227,246,0.66)', align: 'center' });
  D.text(ctx, '800G', T.x + 292, T.y + 174, { size: 32, family: 'display', weight: 600, color: a, align: 'center' });
  D.text(ctx, '1,6T = 8 × 200G', T.x + 292, T.y + 198, { size: 11.5, family: 'mono', weight: 600, color: b, align: 'center' });
  // optik çıkış: 8 dalga boyu (paralel SWDM / paralel fiber)
  for (let i = 0; i < 4; i++) {
    const y = T.y + 84 + i * 30, col = [CY, GR, AM, PK][i];
    D.line(ctx, T.x + 396, y, T.x + 560, y, { color: withAlpha(col, 0.8), lw: 2.6 });
    D.arrow(ctx, T.x + 548, y, T.x + 566, y, { color: col, lw: 2.2, head: 8 });
    for (let k = 0; k < 2; k++) D.glowDot(ctx, lerp(T.x + 400, T.x + 556, mod(t * 0.8 + i * 0.15 + k * 0.5, 1)), y, 3.4, col, 9, 0.85);
  }
  D.text(ctx, '8 optik şerit (100G/lane) veya 4×200G', T.x + 500, T.y + 242, { size: 10.6, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.72)', align: 'center', maxWidth: 250 });
  D.text(ctx, 'KISA MESAFE · DR/FR', T.x + 664, T.y + 86, { size: 10, family: 'mono', weight: 600, color: CY, ls: 0.7 });
  D.text(ctx, 'PAM4 · doğrudan algılama', T.x + 664, T.y + 104, { size: 11.2, family: 'mono', weight: 600, color: '#dff6fd' });
  D.text(ctx, 'UZUN MESAFE · 400ZR/ZR+', T.x + 664, T.y + 136, { size: 10, family: 'mono', weight: 600, color: b, ls: 0.7 });
  D.text(ctx, 'eşevreli DP-QAM + DSP', T.x + 664, T.y + 154, { size: 11.2, family: 'mono', weight: 600, color: '#e6e0ff' });
  D.text(ctx, 'Her ikisinde de DSP + FEC zorunlu.', T.x + 664, T.y + 188, { size: 11, family: 'body', color: 'rgba(212,227,246,0.66)' });
  D.text(ctx, '224G SerDes · 106–112 GBd PAM4', T.x + 664, T.y + 210, { size: 10.2, family: 'mono', color: 'rgba(212,227,246,0.56)' });

  // Üst sağ: tek fiber kapasitesi
  const TR = { x: 964, y: 214, w: 592, h: 268 };
  D.panel(ctx, TR.x, TR.y, TR.w, TR.h, { fill: 'rgba(5,10,20,0.56)', stroke: withAlpha(b, 0.24), r: 20 });
  D.text(ctx, 'TEK FİBER ÇİFTİ — C BANDI 80 λ; C+L İLE ~160 DALGA BOYU', TR.x + 22, TR.y + 28, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 0.9 });
  // dalga boyu şeritleri
  for (let i = 0; i < 24; i++) {
    const x = TR.x + 26 + i * 22.5, h = 34 + 30 * Math.abs(Math.sin(i * 1.7 + 0.4));
    const col = `hsl(${lerp(200, 285, i / 23)}, 85%, 68%)`;
    ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 8;
    D.roundRect(ctx, x, TR.y + 50, 14, h, 5); ctx.fillStyle = withAlpha(col, 0.8); ctx.fill(); ctx.restore();
  }
  D.text(ctx, '80 λ × 800G = 64 Tbit/s', TR.x + 24, TR.y + 154, { size: 30, family: 'display', weight: 600, color: '#f4f9ff', ls: -0.9 });
  D.text(ctx, 'C bandı (50 GHz ızgara, 80 λ) → 64 Tbit/s; C+L ~160 λ → ~128 Tbit/s (teorik)', TR.x + 24, TR.y + 178, { size: 10.6, family: 'mono', color: 'rgba(212,227,246,0.6)' });
  D.text(ctx, 'Ticari sistemlerde onlarca Tbit/s; laboratuvarda çok çekirdekli fiberlerle Pb/s deneyleri.', TR.x + 24, TR.y + 196, { size: 11.8, family: 'body', color: 'rgba(212,227,246,0.66)' });
  D.tag(ctx, TR.x + 24, TR.y + 232, 'bit başına ~10–30 pJ · bir kıl kadar cam', { color: '#e8f7ff', bg: 'rgba(143,211,255,0.08)', border: withAlpha(a, 0.3), size: 11.2, align: 'left', upper: false, ls: 0.15 });

  // Alt sol: PAM4 & RS-FEC
  const L = { x: 44, y: 500, w: 740, h: 260 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'PAM4 — DÖRT SEVİYE, ÜÇ GÖZ VE RS-FEC', L.x + 22, L.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.95 });
  // PAM4 göz diyagramı (şematik geçişler)
  const px0 = L.x + 34, py0 = L.y + 52, pw = 360, ph = 158;
  D.panel(ctx, px0, py0, pw, ph, { fill: 'rgba(4,8,15,0.64)', stroke: 'rgba(255,255,255,0.075)', r: 12 });
  const levels = [0.1, 0.37, 0.63, 0.9];
  const seq = [0, 2, 1, 3, 2, 0, 3, 1, 2, 3, 0, 1];
  levels.forEach((lv, i) => {
    D.line(ctx, px0 + 26, py0 + 16 + lv * (ph - 32), px0 + pw - 14, py0 + 16 + lv * (ph - 32), { color: withAlpha(a, 0.1), lw: 1, dash: [3, 5] });
    D.text(ctx, ['10', '11', '01', '00'][i], px0 + 8, py0 + 16 + lv * (ph - 32) + 3, { size: 9.2, family: 'mono', weight: 600, color: withAlpha(a, 0.8) });
  });
  ctx.save(); ctx.beginPath(); ctx.rect(px0 + 4, py0 + 4, pw - 8, ph - 8); ctx.clip();
  const nseg = 11, segW = (pw - 44) / nseg;
  const ly = (k) => py0 + 16 + levels[k] * (ph - 32);
  ctx.strokeStyle = CY; ctx.lineWidth = 2.2; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.globalAlpha = 0.82;
  ctx.beginPath(); ctx.moveTo(px0 + 24, ly(seq[0]));
  for (let tr = 0; tr < nseg; tr++) {
    const x1 = px0 + 24 + (tr + 1) * segW, ym0 = ly(seq[tr]), ym1 = ly(seq[(tr + 1) % seq.length]);
    ctx.lineTo(x1 - 9, ym0);
    ctx.bezierCurveTo(x1 - 3, ym0, x1 - 3, ym1, x1, ym1);
  }
  ctx.stroke(); ctx.restore();
  D.text(ctx, '3 dikey göz: seviyeler arası SNR payı sıkı', px0, py0 + ph + 18, { size: 10.6, family: 'mono', color: 'rgba(212,227,246,0.6)' });
  // sağ taraf: FEC & özellikler
  const fx = L.x + 422, fy = L.y + 60;
  D.paragraph(ctx, 'PAM4, iki biti dört gerilim seviyesiyle tek sembolde taşır: aynı bantta iki kat hız, ama göz açıklığı üçe bölünür ve gürültüye duyarlılık artar.', fx, fy + 10, L.w - 446, { size: 12.4, weight: 500, color: 'rgba(212,227,246,0.66)', lh: 1.5, maxLines: 3 });
  // FEC barı
  D.panel(ctx, fx, L.y + 136, L.w - 446, 64, { fill: 'rgba(8,13,24,0.72)', stroke: withAlpha(GR, 0.24), r: 12 });
  D.text(ctx, 'RS-FEC (Reed–Solomon)', fx + 14, L.y + 160, { size: 11, family: 'mono', weight: 600, color: GR });
  D.text(ctx, 'ham BER ~10⁻⁴  →  düzeltilmiş < 10⁻¹³', fx + 14, L.y + 184, { size: 11.6, family: 'mono', weight: 600, color: '#e9fdf1' });
  D.paragraph(ctx, '200G/şerit için 224G SerDes, düşük gecikmeli FEC ve güçlü eşitleme gerekir.', fx, L.y + 218, L.w - 446, { size: 11.4, weight: 500, color: 'rgba(212,227,246,0.6)', lh: 1.42, maxLines: 2 });

  // Alt sağ: CPO
  const R = { x: 804, y: 500, w: 752, h: 260 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'EŞ-PAKETLİ OPTİK (CPO) — ELEKTRİK YOLU KISALIR, ENERJİ DÜŞER', R.x + 22, R.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.9 });
  const drawCpo = (x, y, title, plug, col) => {
    D.panel(ctx, x, y, 344, 142, { fill: 'rgba(8,13,24,0.66)', stroke: withAlpha(col, 0.26), r: 13 });
    D.text(ctx, title, x + 14, y + 24, { size: 11.8, family: 'mono', weight: 600, color: col });
    // ASIC
    D.roundRect(ctx, x + 18, y + 48, 88, 62, 8); ctx.fillStyle = 'rgba(143,211,255,0.16)'; ctx.fill(); ctx.strokeStyle = a; ctx.lineWidth = 2; ctx.stroke();
    D.text(ctx, 'ASIC', x + 62, y + 83, { size: 14, family: 'mono', weight: 600, color: '#f4f9ff', align: 'center', baseline: 'middle' });
    D.text(ctx, 'switch', x + 62, y + 102, { size: 9.2, family: 'mono', color: 'rgba(212,227,246,0.58)', align: 'center' });
    if (plug) {
      // uzun PCB izi + faceplate modülü
      D.line(ctx, x + 106, y + 79, x + 250, y + 79, { color: withAlpha(OR, 0.8), lw: 4 });
      for (let k = 0; k < 3; k++) D.glowDot(ctx, lerp(x + 108, x + 248, mod(t * 0.9 + k / 3, 1)), y + 79, 3, OR, 8, 0.85);
      D.roundRect(ctx, x + 252, y + 60, 74, 38, 6); ctx.fillStyle = 'rgba(255,138,76,0.16)'; ctx.fill(); ctx.strokeStyle = OR; ctx.lineWidth = 2; ctx.stroke();
      D.text(ctx, 'optik', x + 289, y + 82, { size: 10.5, family: 'mono', weight: 600, color: '#ffe3d0', align: 'center', baseline: 'middle' });
      D.text(ctx, 'uzun elektrik izi (~15–25 cm) · ~30 pJ/bit', x + 14, y + 130, { size: 10.4, family: 'mono', color: 'rgba(255,205,170,0.8)' });
    } else {
      D.roundRect(ctx, x + 122, y + 50, 96, 58, 8); ctx.fillStyle = 'rgba(110,231,168,0.16)'; ctx.fill(); ctx.strokeStyle = GR; ctx.lineWidth = 2; ctx.stroke();
      D.text(ctx, 'optik motor', x + 170, y + 74, { size: 10.5, family: 'mono', weight: 600, color: '#e4fbee', align: 'center', baseline: 'middle' });
      D.text(ctx, 'ASIC yanında', x + 170, y + 92, { size: 9.2, family: 'mono', color: 'rgba(212,227,246,0.6)', align: 'center', baseline: 'middle' });
      D.line(ctx, x + 218, y + 79, x + 310, y + 79, { color: GR, lw: 3 });
      D.text(ctx, 'mm’ler · ~5–10 pJ/bit', x + 14, y + 130, { size: 10.4, family: 'mono', color: 'rgba(190,247,214,0.86)' });
    }
  };
  drawCpo(R.x + 22, R.y + 46, 'TAKILABİLİR (PLUGGABLE)', true, OR);
  drawCpo(R.x + 384, R.y + 46, 'EŞ-PAKETLİ (CPO)', false, GR);
  D.text(ctx, 'CPO’da ısı yönetimi ve saha değiştirilebilirliği yeni zorluklar; AI kümelerinde enerji/bit yarışı bu yüzden.', R.x + 22, R.y + R.h - 14, { size: 11.8, family: 'body', color: 'rgba(212,227,246,0.6)' });
}

// ---------- Sahne 2: 5G-A & 6G ----------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('5G-Advanced & 6G: Hava Arayüzü Yeniden Düşünülürken', 'Rel-18 ile 5G olgunlaşırken 6G; sub-THz, RIS, algılama-iletişim ve AI-native ağlarıyla fiziksel ve dijital dünyayı birleştirmeyi hedefliyor.');
  const GR = '#6ee7a8', CY = '#5ad7e8', AM = '#fbbf24', VI = '#a78bfa', PK = '#ff6ac1', OR = '#ff8a4c';
  // Sol: zaman çizelgesi + adaylar
  const L = { x: 44, y: 214, w: 584, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, '5G’DEN 6G’YE — YOL HARİTASI', L.x + 22, L.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.95 });
  const miles = [
    { y: '2019–22', n: '5G NR (Rel-15/16/17)', s: 'eMBB, URLLC, mMTC · ilk ticari ağlar', c: CY },
    { y: 'Haz 2024', n: '5G-Advanced (Rel-18)', s: 'AI/ML radyo · RedCap · NTN · enerji tasarrufu · XR', c: a },
    { y: '2025–26', n: 'Rel-19 ve ötesi', s: 'çalışma/standartlaştırma: 6G’ye köprü', c: VI },
    { y: '≈ 2030', n: '6G / IMT-2030', s: 'ITU-R çerçevesi: hedefler, yeni yetenekler', c: GR },
  ];
  D.line(ctx, L.x + 40, L.y + 60, L.x + 40, L.y + 286, { color: 'rgba(255,255,255,0.14)', lw: 2 });
  miles.forEach((m, i) => {
    const y = L.y + 62 + i * 56;
    D.circle(ctx, L.x + 40, y + 8, 7, { fill: '#0a1322', stroke: m.c, lw: 2.4 });
    D.circle(ctx, L.x + 40, y + 8, 2.8, { fill: m.c });
    D.text(ctx, m.y, L.x + 58, y + 2, { size: 10.2, family: 'mono', weight: 600, color: m.c });
    D.text(ctx, m.n, L.x + 58, y + 20, { size: 14.5, family: 'display', weight: 600, color: '#f4f8fd' });
    D.text(ctx, m.s, L.x + 58, y + 36, { size: 10.2, family: 'mono', color: 'rgba(212,227,246,0.6)', maxWidth: L.w - 84 });
  });
  // aday teknolojiler
  const cands = [
    ['Sub-THz / THz', '100–300 GHz · Tbit/s adayı', 'LOS zorunlu; PA verimi ve maliyet zor.', PK],
    ['RIS', 'Yansıtıcı akıllı yüzey', 'Engel arkasına hüzme yansıtır.', GR],
    ['ISAC', 'Algılama + iletişim', 'Aynı dalga hem veri taşır hem algılar.', AM],
    ['AI-native', 'Öğrenen hava arayüzü', 'Kestirim, hüzme, kodlama, kaynak yönetimi.', VI],
    ['NTN / HAPS', 'Uydu + yüksek irtifa', 'Kapsanmayan bölge, afet, denizcilik.', CY],
    ['Yeşil & güvenilir', 'Enerji + gizlilik', 'Sürdürülebilirlik 6G’nin tasarım kısıtı.', OR],
  ];
  cands.forEach(([k, s, d, c], i) => {
    const x = L.x + 22 + (i % 2) * 274, y = L.y + 284 + Math.floor(i / 2) * 76, w = 266, h = 68;
    D.panel(ctx, x, y, w, h, { fill: D.mix('#081019', c, 0.06), stroke: withAlpha(c, 0.26), r: 11 });
    D.text(ctx, k, x + 12, y + 20, { size: 12.4, family: 'mono', weight: 600, color: c });
    D.text(ctx, s, x + 12, y + 36, { size: 9.6, family: 'mono', color: withAlpha(c, 0.8) });
    D.text(ctx, d, x + 12, y + 53, { size: 9.8, family: 'body', color: 'rgba(212,227,246,0.66)' });
  });
  D.text(ctx, 'IMT-2030 (ITU-R): 2030+ vizyonu; ticari ölçek için standart, maliyet, enerji ve spektrum şart.', L.x + 22, L.y + L.h - 12, { size: 10.8, family: 'body', color: 'rgba(212,227,246,0.56)' });

  // Sağ: akıllı şehir sahnesi
  const R = { x: 646, y: 214, w: 910, h: 546 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'GELECEK SENARYOSU — LOS YOK, RIS VAR; ALGILAMA VE İLETİŞİM AYNI DALGADA', R.x + 22, R.y + 28, { size: 10.4, family: 'mono', weight: 600, color: a, ls: 0.82 });
  const gY = R.y + 472;
  D.line(ctx, R.x + 20, gY, R.x + R.w - 20, gY, { color: 'rgba(255,255,255,0.16)', lw: 1.6 });
  // binalar
  const bld = (x, y, w, h, label) => {
    D.panel(ctx, x, y, w, h, { fill: 'rgba(16,28,48,0.72)', stroke: 'rgba(255,255,255,0.12)', r: 10 });
    for (let r = 0; r < Math.floor(h / 34); r++) for (let cc = 0; cc < Math.floor(w / 34); cc++) {
      if (rand(x + r * 3.1 + cc * 7.7) > 0.45) { D.roundRect(ctx, x + 12 + cc * 34, y + 14 + r * 34, 16, 16, 3); ctx.fillStyle = withAlpha(AM, 0.16 + 0.2 * rand(x + r + cc + Math.floor(t * 0.4))); ctx.fill(); }
    }
  };
  bld(R.x + 258, R.y + 164, 190, gY - R.y - 164, 'bina');
  D.text(ctx, 'bina — LOS engeli', R.x + 353, R.y + 152, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(212,227,246,0.56)', align: 'center' });
  // küçük hücre direği (sol üstte)
  const gnb = { x: R.x + 112, y: R.y + 154 };
  D.line(ctx, gnb.x, gnb.y + 26, gnb.x, gY, { color: 'rgba(230,240,252,0.5)', lw: 4 });
  D.panel(ctx, gnb.x - 28, gnb.y - 16, 56, 40, { fill: D.mix('#081019', PK, 0.26), stroke: PK, r: 8, shadow: true });
  D.text(ctx, 'THz', gnb.x, gnb.y + 4, { size: 13, family: 'mono', weight: 600, color: '#ffe0f2', align: 'center', baseline: 'middle' });
  D.text(ctx, 'sub-THz küçük hücre', gnb.x, gnb.y + 50, { size: 10.2, family: 'mono', weight: 600, color: PK, align: 'center' });
  // RIS paneli (bina sol yüzü)
  const ris = { x: R.x + 258, y: R.y + 246, w: 52, h: 116 };
  D.panel(ctx, ris.x - 6, ris.y - 6, ris.w + 12, ris.h + 12, { fill: 'rgba(8,22,17,0.94)', stroke: GR, r: 8, shadow: true });
  for (let r = 0; r < 5; r++) for (let cc = 0; cc < 3; cc++) {
    const on = Math.sin(r * 1.3 + cc * 2.1 + t * 2.4) > -0.1;
    D.roundRect(ctx, ris.x + 3 + cc * 16, ris.y + 4 + r * 22, 12, 15, 2.5); ctx.fillStyle = on ? withAlpha(GR, 0.82) : 'rgba(110,231,168,0.22)'; ctx.fill();
  }
  D.text(ctx, 'RIS', ris.x + ris.w / 2, ris.y - 18, { size: 12, family: 'mono', weight: 600, color: GR, align: 'center' });
  // kullanıcı (bina arkasında, sağ altta)
  const usr = { x: R.x + 520, y: gY - 26 };
  D.roundRect(ctx, usr.x - 14, usr.y - 30, 28, 52, 6); ctx.fillStyle = 'rgba(8,13,24,0.95)'; ctx.fill(); ctx.strokeStyle = CY; ctx.lineWidth = 2.2; ctx.stroke();
  D.glowDot(ctx, usr.x, usr.y - 4, 4, CY, 10, 1);
  D.text(ctx, 'kullanıcı', usr.x, usr.y + 38, { size: 10.6, family: 'mono', weight: 600, color: CY, align: 'center' });
  // ışın: gNB → RIS
  D.line(ctx, gnb.x + 28, gnb.y + 8, ris.x - 2, ris.y + 54, { color: withAlpha(PK, 0.35), lw: 5 });
  D.line(ctx, gnb.x + 28, gnb.y + 8, ris.x - 2, ris.y + 54, { color: withAlpha('#fff', 0.65), lw: 1.4, dash: [5, 6] });
  // ışın: RIS → kullanıcı (bina önünde, aşağı doğru kıvrılarak)
  const beam = [[ris.x + ris.w + 2, ris.y + 86], [R.x + 286, R.y + 456], [R.x + 432, R.y + 404], [usr.x - 16, usr.y - 14]];
  beam.rawBezier = true;
  D.curveArrow(ctx, beam, { color: withAlpha(GR, 0.55), lw: 4, head: 0 });
  const bz = (f) => { const m = 1 - f; return [m * m * m * beam[0][0] + 3 * m * m * f * beam[1][0] + 3 * m * f * f * beam[2][0] + f * f * f * beam[3][0], m * m * m * beam[0][1] + 3 * m * m * f * beam[1][1] + 3 * m * f * f * beam[2][1] + f * f * f * beam[3][1]]; };
  for (let k = 0; k < 4; k++) {
    const s = mod(t * 0.42 + k / 4, 1);
    if (s < 0.5) { const f = s / 0.5; D.glowDot(ctx, lerp(gnb.x + 28, ris.x - 2, f), lerp(gnb.y + 8, ris.y + 54, f), 4, PK, 10, 0.9 * Math.min(1, f * 6, (1 - f) * 6)); }
    else { const f = (s - 0.5) / 0.5, bp = bz(f); D.glowDot(ctx, bp[0], bp[1], 4, GR, 10, 0.9 * Math.min(1, f * 6, (1 - f) * 6)); }
  }
  D.tag(ctx, R.x + 520, R.y + 344, 'LOS yok → RIS hüzmeyi kullanıcıya yansıtır', { color: '#dff8ea', bg: 'rgba(8,13,24,0.92)', border: withAlpha(GR, 0.3), size: 10.6, align: 'center', upper: false, ls: 0.1 });
  // ISAC algılama: drone ve koni
  const drx = R.x + 748, dry = R.y + 126;
  D.line(ctx, drx - 24, dry, drx, dry, { color: 'rgba(230,240,252,0.8)', lw: 2 }); D.line(ctx, drx + 24, dry, drx, dry, { color: 'rgba(230,240,252,0.8)', lw: 2 }); D.circle(ctx, drx, dry, 6, { fill: '#fff' });
  for (let k = 0; k < 2; k++) { ctx.save(); ctx.globalAlpha = 0.4; ctx.strokeStyle = AM; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(drx, dry - 8, 10 + k * 8, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); ctx.restore(); }
  D.text(ctx, 'İHA / drone', drx, dry - 30, { size: 10.2, family: 'mono', weight: 600, color: AM, align: 'center' });
  // ISAC algılama konisi (RIS'ten gökyüzüne)
  ctx.save(); const ig = ctx.createLinearGradient(ris.x, ris.y - 120, ris.x + 200, ris.y); ctx.beginPath(); ctx.moveTo(ris.x + 20, ris.y - 4); ctx.lineTo(R.x + 620, R.y + 50); ctx.lineTo(drx, dry); ctx.closePath(); ctx.fillStyle = withAlpha(AM, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(AM, 0.25); ctx.lineWidth = 1.4; ctx.setLineDash([5, 6]); ctx.stroke(); ctx.restore();
  D.tag(ctx, R.x + 742, R.y + 62, 'ISAC: aynı dalga algılar', { color: '#ffe6bd', bg: 'rgba(24,16,5,0.9)', border: withAlpha(AM, 0.3), size: 10.4, align: 'center', upper: false, ls: 0.1 });
  // HAPS / uydu
  D.panel(ctx, R.x + 668, R.y + 152, 196, 58, { fill: 'rgba(8,13,24,0.82)', stroke: withAlpha(CY, 0.28), r: 12 });
  D.text(ctx, 'HAPS / LEO uydu', R.x + 766, R.y + 176, { size: 12, family: 'mono', weight: 600, color: CY, align: 'center' });
  D.text(ctx, 'kapsanmayan bölgeye geniş kapsama', R.x + 766, R.y + 194, { size: 9.6, family: 'mono', color: 'rgba(212,227,246,0.6)', align: 'center' });
  // AI-native çipi
  D.panel(ctx, R.x + 668, R.y + 224, 196, 54, { fill: D.mix('#081019', VI, 0.16), stroke: withAlpha(VI, 0.5), r: 12 });
  D.text(ctx, 'AI-native döngü', R.x + 766, R.y + 246, { size: 11.5, family: 'mono', weight: 600, color: '#e6dcff', align: 'center' });
  D.text(ctx, 'algıla → öğren → yönet', R.x + 766, R.y + 264, { size: 9.8, family: 'mono', color: 'rgba(220,210,255,0.78)', align: 'center' });
  // gerçeklik payı
  D.panel(ctx, R.x + 584, R.y + 430, 302, 86, { fill: 'rgba(8,13,24,0.9)', stroke: withAlpha(RED, 0.24), r: 13 });
  D.text(ctx, 'GERÇEKÇİLİK PAYI', R.x + 600, R.y + 454, { size: 10, family: 'mono', weight: 600, color: '#ffb1ba', ls: 0.8 });
  D.paragraph(ctx, 'THz yol kaybı, PA verimi, enerji ve maliyet ciddi sınav; 6G bir “hız yarışı” değil, algılama + hesaplama + iletişimin birleşimidir.', R.x + 600, R.y + 473, 272, { size: 10.2, weight: 500, color: 'rgba(255,220,224,0.82)', lh: 1.42, maxLines: 3 });
}

// ---------- Sahne 3: Kuantum ----------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Kuantum: Bitin En Derin Sırrı', 'Kübit üst üste binme ve dolanıklıkla çalışır. QKD teorik olarak güvenli anahtar dağıtır; bugünün pratiği hibrit PQC’dir.');
  const GR = '#6ee7a8', CY = '#5ad7e8', AM = '#fbbf24', VI = '#a78bfa', RED = '#ff7a6b', PK = '#ff6ac1';
  // Sol: Bloch küresi + dolanıklık
  const L = { x: 44, y: 214, w: 724, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'KÜBİT — |ψ⟩ = α|0⟩ + β|1⟩ VE ÖLÇÜM', L.x + 22, L.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.9 });
  const cx = L.x + 226, cy = L.y + 192, RB = 108;
  D.circle(ctx, cx, cy, RB, { fill: 'rgba(167,139,250,0.05)', stroke: withAlpha(VI, 0.55), lw: 2 });
  // enlem/boylam
  for (let k = 1; k <= 2; k++) { ctx.save(); ctx.strokeStyle = withAlpha(VI, 0.25); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(cx, cy, RB * Math.cos((k * Math.PI) / 6), RB * Math.sin((k * Math.PI) / 6), 0, 0, TAU); ctx.stroke(); ctx.restore(); }
  ctx.save(); ctx.strokeStyle = withAlpha(VI, 0.25); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(cx, cy, RB * 0.42, RB, 0, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.ellipse(cx, cy, RB, RB * 0.34, 0, 0, TAU); ctx.stroke(); ctx.restore();
  D.line(ctx, cx, cy - RB - 16, cx, cy + RB + 16, { color: 'rgba(255,255,255,0.2)', lw: 1.4 });
  D.line(ctx, cx - RB - 16, cy, cx + RB + 16, cy, { color: 'rgba(255,255,255,0.14)', lw: 1.4 });
  D.line(ctx, cx, cy, cx + RB * 0.66, cy + RB * 0.66, { color: 'rgba(255,255,255,0.14)', lw: 1.4 });
  D.text(ctx, '|0⟩', cx, cy - RB - 22, { size: 16, family: 'mono', weight: 600, color: CY, align: 'center' });
  D.text(ctx, '|1⟩', cx, cy + RB + 32, { size: 16, family: 'mono', weight: 600, color: PK, align: 'center' });
  // durum vektörü (|0⟩ üstte θ=0, |1⟩ altta θ=π)
  const th = 0.65 + 0.5 * Math.sin(t * 0.55), ph = 0.6 + 0.45 * Math.sin(t * 0.37 + 1);
  const vx = cx + RB * Math.sin(th) * Math.cos(ph), vy = cy - RB * Math.cos(th);
  D.line(ctx, cx, cy, cx + vx - cx, cy + (vy - cy) * 0.72, { color: 'rgba(255,255,255,0.2)', lw: 1.4, dash: [4, 4] });
  ctx.save(); ctx.shadowColor = a; ctx.shadowBlur = 20; ctx.strokeStyle = a; ctx.lineWidth = 4.2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + (vx - cx), cy + (vy - cy) * 0.84); ctx.stroke(); ctx.restore();
  D.glowDot(ctx, cx + (vx - cx), cy + (vy - cy) * 0.84, 7, a, 16, 1);
  D.circle(ctx, cx, cy, 4, { fill: '#fff' });
  // denklem ve olasılık çubukları
  D.text(ctx, '|ψ⟩ = α|0⟩ + β|1⟩', L.x + 420, L.y + 82, { size: 21, family: 'mono', weight: 600, color: '#f4f8fd' });
  D.text(ctx, '|α|² + |β|² = 1', L.x + 420, L.y + 108, { size: 13.5, family: 'mono', color: VI });
  const p0 = Math.pow(Math.cos(th / 2), 2), p1 = 1 - p0;
  D.text(ctx, 'ÖLÇÜM → |0⟩ veya |1⟩ (üst üste binme çöker)', L.x + 420, L.y + 144, { size: 10.8, family: 'mono', weight: 600, color: 'rgba(224,236,252,0.72)' });
  [['P(0)', p0, CY], ['P(1)', p1, PK]].forEach(([n, pv, c], i) => {
    const y = L.y + 162 + i * 34;
    D.text(ctx, n, L.x + 420, y + 12, { size: 11, family: 'mono', weight: 600, color: c });
    D.roundRect(ctx, L.x + 466, y, L.w - 512, 16, 8); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    D.roundRect(ctx, L.x + 466, y, (L.w - 512) * pv, 16, 8); ctx.fillStyle = c; ctx.fill();
    D.text(ctx, `%${fmt(pv * 100, 0)}`, L.x + L.w - 34, y + 12, { size: 11.5, family: 'mono', weight: 600, color: c, align: 'right' });
  });
  const facts = [['Süperpozisyon', 'Ölçüm öncesi 0 ve 1 aynı anda; genlikler karmaşık sayı.'], ['Dolanıklık', 'İki kübit tek durumda; ölçümler kusursuz korele.'], ['Kopyalanamazlık', 'Bilinmeyen kuantum durumu kopyalanamaz → dinleme iz bırakır.'], ['Ölçüm bozar', 'Yanlış tabanda ölçüm durumu değiştirir; QKD’nin alarmı budur.']];
  facts.forEach(([k, s], i) => { const y = L.y + 368 + i * 40; D.circle(ctx, L.x + 30, y - 4, 3.5, { fill: [CY, VI, AM, GR][i] }); D.text(ctx, k, L.x + 44, y, { size: 12.4, family: 'display', weight: 600, color: '#f4f8fd' }); D.text(ctx, s, L.x + 190, y, { size: 11.6, family: 'body', color: 'rgba(212,227,246,0.64)', maxWidth: L.w - 220 }); });

  // Sağ: BB84 QKD
  const R = { x: 788, y: 214, w: 768, h: 546 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: withAlpha(GR, 0.24), r: 20 });
  D.text(ctx, 'BB84 QKD — ALICE → FOTONLAR → BOB; EVE ÖLÇERSE YAKALANIR', R.x + 22, R.y + 28, { size: 10.4, family: 'mono', weight: 600, color: GR, ls: 0.85 });
  const ay = R.y + 172, alX = R.x + 72, boX = R.x + 700;
  // Alice ve Bob istasyonları
  D.panel(ctx, alX - 40, ay - 44, 82, 88, { fill: D.mix('#081019', CY, 0.16), stroke: CY, r: 13 });
  D.text(ctx, 'Alice', alX + 1, ay + 2, { size: 13, family: 'mono', weight: 600, color: '#e4f8fd', align: 'center', baseline: 'middle' });
  D.panel(ctx, boX - 42, ay - 44, 84, 88, { fill: D.mix('#081019', GR, 0.16), stroke: GR, r: 13 });
  D.text(ctx, 'Bob', boX, ay + 2, { size: 13, family: 'mono', weight: 600, color: '#e4fdee', align: 'center', baseline: 'middle' });
  // fiber kanal
  D.line(ctx, alX + 44, ay, boX - 44, ay, { color: 'rgba(255,255,255,0.24)', lw: 3 });
  D.line(ctx, alX + 44, ay - 16, boX - 44, ay - 16, { color: withAlpha(GR, 0.3), lw: 1.4, dash: [5, 6] });
  D.line(ctx, alX + 44, ay + 16, boX - 44, ay + 16, { color: withAlpha(GR, 0.3), lw: 1.4, dash: [5, 6] });
  // Eve ortada üstte
  const eveX = R.x + 384, eveY = ay - 86;
  D.circle(ctx, eveX, eveY, 20, { fill: D.mix('#081019', RED, 0.25), stroke: RED, lw: 2.2 });
  D.text(ctx, 'Eve', eveX, eveY + 1, { size: 11.5, family: 'mono', weight: 600, color: '#ffd0cb', align: 'center', baseline: 'middle' });
  D.line(ctx, eveX, eveY + 22, eveX, ay - 8, { color: withAlpha(RED, 0.45), lw: 1.8, dash: [4, 4] });
  D.tag(ctx, eveX, eveY - 34, 'dinliyor: ölçümü bozar', { color: '#ffc1ba', bg: 'rgba(34,8,14,0.9)', border: withAlpha(RED, 0.32), size: 10.2, align: 'center', upper: false, ls: 0.1 });
  // fotonlar: 6 adet, taban ve bit etiketli
  const bases = ['+', '×', '+', '×', '+', '×'];
  for (let i = 0; i < 6; i++) {
    const s = mod(t * 0.22 + i / 6, 1), px = lerp(alX + 52, boX - 52, s);
    const isX = bases[i] === '×', bit = (i * 3 + 1) % 2;
    // polarizasyon oku: + ise dikey/yatay; × ise çapraz
    const ang = isX ? (bit ? Math.PI / 4 : -Math.PI / 4) : (bit ? Math.PI / 2 : 0);
    const exa = Math.cos(ang) * 13, eya = Math.sin(ang) * 13;
    D.line(ctx, px - exa, ay - eya, px + exa, ay + eya, { color: isX ? PK : CY, lw: 3.2, cap: 'round' });
    D.glowDot(ctx, px, ay, 5.5, isX ? PK : CY, 10, 0.95 * Math.min(1, s * 8, (1 - s) * 8));
    D.text(ctx, `${isX ? '×' : '+'}`, px, ay - 26, { size: 11, family: 'mono', weight: 600, color: isX ? PK : CY, align: 'center' });
  }
  D.text(ctx, 'Her foton rastgele bir tabanda (+ dik, × çapraz) ve rastgele 0/1 polarizasyonda gider.', R.x + 22, R.y + 256, { size: 11.8, body: 'body', family: 'body', color: 'rgba(212,227,246,0.62)' });
  // QBER göstergesi
  const qx = R.x + 24, qy = R.y + 276, qw = R.w - 48;
  D.panel(ctx, qx, qy, qw, 118, { fill: 'rgba(8,13,24,0.7)', stroke: withAlpha(RED, 0.24), r: 14 });
  D.text(ctx, 'QBER — Kuantum Bit Hata Oranı', qx + 16, qy + 26, { size: 10.6, family: 'mono', weight: 600, color: AM, ls: 0.7 });
  const eveOn = mod(t * 0.12, 1) > 0.42; // Eve bir kısmını dinler
  const qber = eveOn ? 0.25 : 0.016;
  const barX = qx + 16, barY = qy + 44, barW = qw - 200;
  D.roundRect(ctx, barX, barY, barW, 22, 8); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
  D.roundRect(ctx, barX, barY, barW * clamp(qber / 0.3, 0, 1), 22, 8); ctx.fillStyle = eveOn ? RED : GR; ctx.fill();
  // eşik %11
  const thrX = barX + barW * (0.11 / 0.3);
  D.line(ctx, thrX, barY - 8, thrX, barY + 30, { color: AM, lw: 2.2, dash: [4, 4] });
  D.text(ctx, 'eşik ≈ %11', thrX, barY + 44, { size: 10.2, family: 'mono', weight: 600, color: AM, align: 'center' });
  D.text(ctx, qber < 0.11 ? `QBER ≈ %${fmt(qber * 100, 0)}` : `QBER ≈ %${fmt(qber * 100, 0)}`, qx + qw - 20, qy + 62, { size: 22, family: 'display', weight: 600, color: eveOn ? RED : GR, align: 'right' });
  D.text(ctx, eveOn ? 'Eve dinledi → anahtar İPTAL' : 'Süzme sonrası paylaşılan anahtar', qx + qw - 20, qy + 86, { size: 11.2, family: 'mono', weight: 600, color: eveOn ? '#ffb1ba' : '#c7f7dd', align: 'right' });
  D.text(ctx, 'Taraflar rastgele seçilen alt kümeyi açıkça karşılaştırır. Hata yoksa kalan bitler anahtar olur.', qx + 16, qy + 104, { size: 10.8, family: 'body', color: 'rgba(212,227,246,0.58)' });
  // alt: QKD vs PQC
  const cards = [['QKD (BB84)', 'Fiziksel anahtar dağıtımı', 'Tekrarlayıcı ve mesafe sınırı; özel optik donanım; cihaz güveni. Yalnızca anahtar üretir.', VI], ['PQC (ML-KEM / ML-DSA)', 'Matematiksel direnç · yazılım', 'Klasik bilgisayarlarda çalışır; bugün TLS’te hibrit. QKD’nin yerine geçmez, tamamlar.', GR]];
  cards.forEach(([k, s, d, c], i) => {
    const x = R.x + 24 + i * 366, y = R.y + 410, w = 354, h = 108;
    D.panel(ctx, x, y, w, h, { fill: D.mix('#081019', c, 0.08), stroke: withAlpha(c, 0.28), r: 13 });
    D.text(ctx, k, x + 14, y + 25, { size: 12.4, family: 'mono', weight: 600, color: c });
    D.text(ctx, s, x + 14, y + 44, { size: 10.8, family: 'mono', color: 'rgba(224,236,252,0.7)' });
    D.paragraph(ctx, d, x + 14, y + 64, w - 28, { size: 11.2, weight: 500, color: 'rgba(212,227,246,0.62)', lh: 1.45, maxLines: 2 });
  });
  D.text(ctx, 'Kuantum internet (dolanıklık dağıtımı, kuantum röleler) henüz araştırma aşamasında; bugün hibrit PQC devrede.', R.x + 22, R.y + R.h - 10, { size: 11, family: 'body', color: 'rgba(212,227,246,0.56)' });
}

// ---------- Sahne 4: Büyük Sentez ----------
const PRINCIPLES = [
  ['01', 'Bilgi fiziksel bir temsil ister', 'Yük, akım, elektromanyetik alan, foton… Temsil olmadan iletim yoktur.'],
  ['02', 'Gürültü ve bant genişliği iki temel kısıttır', 'Her kanalın gürültü tabanı ve frekans aralığı vardır; tasarım bu ikisiyle pazarlıktır.'],
  ['03', 'Fourier ve LTI ortak dildir', 'Zaman–frekans ikiliği; filtre, modülasyon, örnekleme ve eşitlemenin ortak zemini.'],
  ['04', 'Modülasyon ve kodlama bir ödünleşimdir', 'Güç, spektral verim, gecikme ve karmaşıklık aynı anda maksimize edilemez.'],
  ['05', 'Shannon sınırı pazarlık kabul etmez', 'Kodlar ve sistemler sınıra yaklaşır; sınırı aşan tasarım yoktur.'],
  ['06', 'Analog temel, dijital soyutlama', 'Her dijital bitin altında gürültülü, sınırlı bantlı bir analog fizik yatar.'],
  ['07', 'Katmanlama karmaşıklığı yönetir', 'Her katman üsttekine servis verir, alttakinin ayrıntısını saklar.'],
  ['08', 'Kaynak paylaşımı ölçek yaratır', 'Frekans, zaman, kod, uzay, dalga boyu ve paket paylaşımı maliyeti düşürür.'],
  ['09', 'Standartlar ve ölçüm olmadan ölçek olmaz', 'Birlikte çalışabilirlik ve telemetri, küresel ağın ön koşuludur.'],
  ['10', 'Her nesil yeni bir sentezdir', 'Fizik + matematik + sistem mühendisliği + ekonomi; hiçbiri tek başına yeterli değildir.'],
];
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Büyük Sentez: On İlke ve Yolun Devamı', '1837’den bugüne tüm zincir tek bir mühendislik refleksiyle bağlanır: doğayı anlamak, sınırları ölçmek, içinde zarafetle tasarlamak.');
  const GR = '#6ee7a8', CY = '#5ad7e8', AM = '#fbbf24', VI = '#a78bfa', PK = '#ff6ac1';
  const cards = [[a, CY, GR, AM, VI], [PK, a, CY, GR, AM]];
  const spot = clamp(Math.floor(prog(u, 0.04, 0.88) * 10), 0, 9);
  PRINCIPLES.forEach(([no, title, sub], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 44 + col * 492, y = 214 + row * 100, w = 476, h = 90;
    const k = ep(u, 0.0 + i * 0.032, 0.1 + i * 0.032);
    const isAct = i === spot;
    const c = cards[col][row];
    ctx.save(); ctx.globalAlpha *= (0.3 + 0.7 * k); ctx.translate(0, (1 - k) * 8);
    D.panel(ctx, x, y, w, h, {
      fill: D.mix('#081019', c, isAct ? 0.16 : 0.06),
      stroke: withAlpha(c, isAct ? 0.72 : 0.24), r: 15, shadow: isAct,
    });
    if (isAct) { D.roundRect(ctx, x + 8, y + 18, 4, h - 36, 2); ctx.fillStyle = c; ctx.fill(); }
    D.text(ctx, no, x + 20, y + 50, { size: 34, family: 'display', weight: 600, color: c, ls: -1.2, alpha: isAct ? 1 : 0.85 });
    D.text(ctx, title, x + 76, y + 34, { size: 15.6, family: 'display', weight: 600, color: '#f4f8fd', ls: -0.2, maxWidth: w - 92 });
    D.text(ctx, sub, x + 76, y + 60, { size: 11.4, family: 'body', color: isAct ? 'rgba(232,242,254,0.86)' : 'rgba(212,227,246,0.64)', maxWidth: w - 92 });
    ctx.restore();
  });
  // Sağ: kapanış kartı (ilk andan itibaren görünür — asla boş 1/3 ekran bırakmaz!)
  const R = { x: 1048, y: 214, w: 508, h: 546 };
  const kin = ep(u, 0.04, 0.18);
  ctx.save(); ctx.globalAlpha *= kin;
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: D.mix('#081019', a, 0.1), stroke: withAlpha(a, 0.42), r: 22, shadow: true });
  D.text(ctx, 'YOLCULUĞUN ÖZÜ', R.x + 26, R.y + 36, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.1 });
  D.paragraph(ctx, 'Bağlanmak, doğayı anlamanın başka bir adıdır.', R.x + 26, R.y + 84, R.w - 52, { size: 31, family: 'display', weight: 600, color: '#f7fbff', lh: 1.15, maxLines: 3 });
  D.text(ctx, '1837 telgrafından 2026’nın 1,6 Tbit/s Ethernet’ine; bir tıkın arkasındaki iki asırlık zincir.', R.x + 26, R.y + 188, { size: 12.4, family: 'body', color: 'rgba(212,227,246,0.64)', maxWidth: R.w - 52 });
  // canlı animasyonlu montaj: sinyal → darbe → takımyıldız → fiber → paket
  const my = R.y + 264, mx0 = R.x + 26, mw = R.w - 52;
  D.panel(ctx, mx0, my - 46, mw, 112, { fill: 'rgba(4,8,15,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 13 });
  D.plot(ctx, (uu) => Math.sin(TAU * 2.2 * uu - t * 2.4), { x: mx0 + 14, y: my + 8, w: 86, amp: -24, color: a, lw: 2.3, samples: 80, glow: 8 });
  D.plot(ctx, (uu) => Math.sign(Math.sin(TAU * 2.2 * uu - t * 2.4)), { x: mx0 + 110, y: my + 8, w: 74, amp: -20, color: CY, lw: 2, samples: 80 });
  const qHop = Math.floor(t * 2.2) % 16;
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const qx = mx0 + 216 + i * 13, qy = my - 10 + j * 13, act = i * 4 + j === qHop;
    D.circle(ctx, qx, qy, act ? 3.8 : 2.3, { fill: act ? AM : GR, alpha: act ? 1 : 0.72 });
  }
  for (let i = 0; i < 3; i++) {
    const fy = my - 12 + i * 12, fc = [VI, AM, PK][i];
    D.line(ctx, mx0 + 292, fy, mx0 + 364, fy, { color: withAlpha(fc, 0.55), lw: 2.2 });
    D.glowDot(ctx, lerp(mx0 + 294, mx0 + 362, mod(t * 0.9 + i * 0.31, 1)), fy, 3, fc, 10, 0.95);
  }
  for (let i = 0; i < 3; i++) {
    const ps = mod(t * 0.65 + i / 3, 1);
    D.roundRect(ctx, mx0 + 382 + ps * 54, my - 12 + (i % 2) * 16, 16, 11, 3);
    ctx.fillStyle = withAlpha([GR, CY, AM][i], 0.85 * Math.min(1, ps * 6, (1 - ps) * 6)); ctx.fill();
  }
  D.text(ctx, 'sinyal  →  darbe  →  QAM  →  fiber  →  paket', mx0 + mw / 2, my + 48, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.58)', align: 'center', ls: 0.35 });
  // öğrenme yolu
  D.text(ctx, 'ÖĞRENME YOLU', R.x + 26, R.y + 360, { size: 10.4, family: 'mono', weight: 600, color: a, ls: 1.0 });
  const books = ['Oppenheim & Willsky — Signals and Systems', 'Proakis & Salehi — Digital Communications', 'Goldsmith — Wireless Communications', 'Kurose & Ross — Computer Networking', 'Agrawal — Fiber-Optic Communication Systems', 'Shannon (1948) · IEEE 802 · 3GPP · IETF RFC’leri'];
  books.forEach((bk, i) => {
    const y = R.y + 386 + i * 22;
    D.circle(ctx, R.x + 32, y - 4, 3, { fill: [CY, GR, AM, VI, PK, a][i] });
    D.text(ctx, bk, R.x + 44, y, { size: 10.9, family: 'mono', color: 'rgba(222,236,252,0.76)' });
  });
  D.tag(ctx, R.x + R.w - 26, R.y + R.h - 26, 'Sıradaki tuğlayı siz koyacaksınız.', { color: '#06121f', bg: a, size: 11.6, align: 'right', weight: 700, upper: false, ls: 0.2 });
  ctx.restore();
}

export function renderCh12(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
