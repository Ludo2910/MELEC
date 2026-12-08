// ==== SCHÉMAS NORMALISÉS (développé, puissance, unifilaire) ====
const SC = { COL: 80, H: 56 };
const it = (t, l, r, x) => Object.assign({ t, l, r }, x || {});
const par = (...b) => ({ t: 'par', b });
const SIZE = { vv: [2, 2], vvp: [2, 3] };
function scMeasure(seq) { let w = 1, h = 0; seq.forEach(i => { if (i.t === 'par') { const ms = i.b.map(scMeasure); w = Math.max(w, ms.reduce((a, m) => a + m.w, 0)); h += Math.max(...ms.map(m => m.h)) + 20; } else { const s = SIZE[i.t] || [1, 1]; w = Math.max(w, s[0]); h += s[1] * SC.H; } }); return { w, h }; }
function scItem(i, cx, y) {
  const L = (x1, y1, x2, y2, c = 'scl') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}"/>`; const H = SC.H;
  const lab = (t, r) => `<text x="${cx + 18}" y="${y + 26}" class="sct">${t || ''}</text>` + (r ? `<text x="${cx + 18}" y="${y + 38}" class="scr">${r}</text>` : '');
  const contact = nf => L(cx, y, cx, y + 16) + L(cx, y + 16, cx + (nf ? -2 : 11), y + 38) + (nf ? L(cx - 10, y + 36, cx, y + 36) : '') + L(cx, y + 38, cx, y + H);
  switch (i.t) {
    case 'no': case 'sw': return contact(false) + (i.t === 'sw' ? L(cx + 5, y + 27, cx - 10, y + 27, 'scd') + L(cx - 10, y + 22, cx - 10, y + 32) : '') + lab(i.l, i.r);
    case 'nf': return contact(true) + lab(i.l, i.r);
    case 'bp': case 'bpnf': return contact(i.t === 'bpnf') + L(cx + 5, y + 27, cx - 14, y + 27, 'scd') + L(cx - 14, y + 21, cx - 14, y + 33) + L(cx - 14, y + 21, cx - 18, y + 21) + L(cx - 14, y + 33, cx - 18, y + 33) + lab(i.l, i.r);
    case 'au': return contact(true) + L(cx - 3, y + 27, cx - 14, y + 27, 'scd') + `<path d="M${cx - 14},${y + 19} a8,8 0 0,0 0,16" class="scl"/>` + lab(i.l, i.r || 'AU');
    case 'fc': return contact(!!i.nf) + L(cx + 4, y + 27, cx - 12, y + 27, 'scd') + `<circle cx="${cx - 16}" cy="${y + 27}" r="4" class="scl"/>` + lab(i.l, i.r);
    case 'th': case 'thno': return contact(i.t === 'th') + L(cx + 3, y + 27, cx - 10, y + 27, 'scd') + `<rect x="${cx - 22}" y="${y + 20}" width="12" height="14" class="scl"/>` + lab(i.l, i.r);
    case 'tempo': return contact(!!i.nf) + `<path d="M${cx + 4},${y + 22} q-12,6 0,12" class="scl"/>` + lab(i.l, i.r + ' (temporisé)');
    case 'fu': return L(cx, y, cx, y + H) + `<rect x="${cx - 5}" y="${y + 14}" width="10" height="26" class="scl scw"/>` + lab(i.l, i.r);
    case 'coil': case 'coilT': case 'tele': return L(cx, y, cx, y + 16) + `<rect x="${cx - 14}" y="${y + 16}" width="28" height="22" class="scl scw"/>` + (i.t === 'coilT' ? `<rect x="${cx - 14}" y="${y + 16}" width="8" height="22" class="scf"/>` : '') + (i.t === 'tele' ? L(cx - 9, y + 33, cx + 9, y + 21) : '') + L(cx, y + 38, cx, y + H) + lab(i.l, i.r || 'A1-A2');
    case 'lamp': case 'voy': return L(cx, y, cx, y + 16) + `<circle cx="${cx}" cy="${y + 27}" r="11" class="scl scw"/>` + L(cx - 8, y + 19, cx + 8, y + 35) + L(cx + 8, y + 19, cx - 8, y + 35) + L(cx, y + 38, cx, y + H) + lab(i.l, i.r);
    case 'pc': return L(cx, y, cx, y + 18) + `<path d="M${cx - 12},${y + 32} a12,12 0 0,1 24,0" class="scl"/>` + L(cx, y + 18, cx, y + 20) + L(cx, y + 32, cx, y + H, 'scd') + lab(i.l, i.r || 'prise 2P+T');
    case 'load': case 'box': return L(cx, y, cx, y + 14) + `<rect x="${cx - 16}" y="${y + 14}" width="32" height="26" rx="3" class="scl scw"/>` + `<text x="${cx}" y="${y + 31}" class="scc">${i.s || ''}</text>` + L(cx, y + 40, cx, y + H) + lab(i.l, i.r);
    case 'vv': case 'vvp': { const xb = cx + 40, tot = (i.t === 'vvp' ? 3 : 2) * H, yb = y + tot; let g = L(cx, y, cx, y + 6) + L(cx, y + 6, cx + 20, y + 6) + L(cx + 20, y + 6, cx + 20, y + 14) + L(cx + 20, y + 14, cx + 3, y + 34) + `<circle cx="${cx}" cy="${y + 36}" r="2.5" class="scf"/><circle cx="${xb}" cy="${y + 36}" r="2.5" class="scf"/>`;
      g += `<text x="${cx + 48}" y="${y + 22}" class="sct">${i.a}</text>`;
      if (i.t === 'vvp') { g += L(cx, y + 36, cx, y + H + 14) + L(xb, y + 36, xb, y + H + 14) + `<rect x="${cx - 6}" y="${y + H + 14}" width="52" height="28" rx="3" class="scl scw"/>` + L(cx, y + H + 16, xb, y + H + 40, 'scd') + L(xb, y + H + 16, cx, y + H + 40, 'scd') + `<text x="${cx + 54}" y="${y + H + 32}" class="sct">${i.p}</text><text x="${cx + 54}" y="${y + H + 44}" class="scr">permutateur</text>` + L(cx, y + H + 42, cx, yb - 36) + L(xb, y + H + 42, xb, yb - 36); }
      else g += L(cx, y + 36, cx, yb - 36) + L(xb, y + 36, xb, yb - 36);
      g += `<circle cx="${cx}" cy="${yb - 36}" r="2.5" class="scf"/><circle cx="${xb}" cy="${yb - 36}" r="2.5" class="scf"/>` + L(cx + 20, yb - 14, cx + 37, yb - 34) + L(cx + 20, yb - 14, cx + 20, yb - 6) + L(cx + 20, yb - 6, cx, yb - 6) + L(cx, yb - 6, cx, yb) + `<text x="${cx + 48}" y="${yb - 14}" class="sct">${i.b}</text><text x="${cx + 48}" y="${y + 34}" class="scr">va-et-vient</text>`; return g; }
  }
  return '';
}
function scSeq(seq, x, y, hTot) {
  const cx = x + SC.COL / 2; let g = '', cy = y;
  seq.forEach(i => {
    if (i.t === 'par') { const ms = i.b.map(scMeasure); const hh = Math.max(...ms.map(m => m.h)); let xx = x; const xs = [];
      ms.forEach((m, k) => { xs.push(xx + SC.COL / 2); g += scSeq(i.b[k], xx, cy + 10, hh); xx += m.w * SC.COL; });
      g += `<line x1="${xs[0]}" y1="${cy + 10}" x2="${xs[xs.length - 1]}" y2="${cy + 10}" class="scl"/><line x1="${xs[0]}" y1="${cy + 10 + hh}" x2="${xs[xs.length - 1]}" y2="${cy + 10 + hh}" class="scl"/>` + `<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy + 10}" class="scl"/><line x1="${cx}" y1="${cy + hh + 10}" x2="${cx}" y2="${cy + hh + 20}" class="scl"/>`;
      xs.forEach(px => { g += `<circle cx="${px}" cy="${cy + 10}" r="2.5" class="scf"/><circle cx="${px}" cy="${cy + 10 + hh}" r="2.5" class="scf"/>`; });
      cy += hh + 20; }
    else { g += scItem(i, cx, cy); cy += (SIZE[i.t] ? SIZE[i.t][1] : 1) * SC.H; }
  });
  if (hTot !== undefined && cy < y + hTot) g += `<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${y + hTot}" class="scl"/>`;
  return g;
}
function scLadder(sh) {
  const pre = sh.pre || []; const preH = pre.length * SC.H; const ms = sh.br.map(scMeasure); const W = Math.max(2, ms.reduce((a, m) => a + m.w, 0)) * SC.COL + 30; const hh = Math.max(...ms.map(m => m.h)) + 20;
  const y0 = 24 + preH; let g = `<text x="14" y="16" class="sct">${sh.top}</text>`; const x0 = 14; const trunk = x0 + SC.COL / 2;
  if (pre.length) g += scSeq(pre, x0, 22);
  else g += `<line x1="${trunk}" y1="22" x2="${trunk}" y2="${y0}" class="scl"/>`;
  let xx = x0; const xs = []; ms.forEach((m, k) => { xs.push(xx + SC.COL / 2); g += `<line x1="${xx + SC.COL / 2}" y1="${y0}" x2="${xx + SC.COL / 2}" y2="${y0 + 10}" class="scl"/>` + scSeq(sh.br[k], xx, y0 + 10, hh - 10); xx += m.w * SC.COL; });
  const yb = y0 + hh; g += `<line x1="${Math.min(trunk, xs[0])}" y1="${y0}" x2="${xs[xs.length - 1]}" y2="${y0}" class="scl scrail"/><line x1="${xs[0]}" y1="${yb}" x2="${xs[xs.length - 1]}" y2="${yb}" class="scl scrail"/>` + `<text x="14" y="${yb + 16}" class="sct">${sh.bot}</text>`;
  if (xs.length === 1) g += `<line x1="${xs[0]}" y1="${y0}" x2="${xs[0]}" y2="${y0}" class="scl"/>`;
  return { svg: g, w: Math.max(W, 200), h: yb + 26 };
}
function scPow(sh) {
  const X = [40, 64, 88]; const H = 70; let y = 24, g = `<text x="${X[0] - 6}" y="14" class="scr">L1</text><text x="${X[1] - 6}" y="14" class="scr">L2</text><text x="${X[2] - 6}" y="14" class="scr">L3</text>`;
  const L = (x1, y1, x2, y2, c = 'scl') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}"/>`;
  const group = (xs, y0, kind, lab) => { let s = ''; xs.forEach(x => { s += L(x, y0, x, y0 + 18); if (kind === 'rt') s += `<rect x="${x - 6}" y="${y0 + 18}" width="12" height="20" class="scl scw"/><polyline points="${x},${y0 + 18} ${x + 4},${y0 + 24} ${x - 4},${y0 + 30} ${x},${y0 + 38}" class="scl" fill="none"/>`; else s += L(x, y0 + 18, x + 10, y0 + 40); s += L(x, y0 + (kind === 'rt' ? 38 : 42), x, y0 + H); });
    if (kind !== 'rt') s += L(xs[0] + 5, y0 + 29, xs[2] + 14, y0 + 29, 'scd'); return s + `<text x="${xs[2] + 18}" y="${y0 + 34}" class="sct">${lab}</text>`; };
  sh.st.forEach(s => {
    if (s.t === 'q3' || s.t === 'km3' || s.t === 'rt3') { g += group(X, y, s.t === 'rt3' ? 'rt' : 'k', s.l); y += H; }
    else if (s.t === 'motor') { g += X.map(x => L(x, y, x, y + 12)).join('') + `<circle cx="${X[1]}" cy="${y + 40}" r="26" class="scl scw"/><text x="${X[1]}" y="${y + 38}" class="scc">M</text><text x="${X[1]}" y="${y + 52}" class="scc">3~</text><text x="${X[2] + 36}" y="${y + 42}" class="sct">${s.l}</text>` + `<text x="${X[2] + 36}" y="${y + 56}" class="scr">+ PE</text>`; y += 80; }
    else if (s.t === 'inv') { const Y = X.map(x => x + 110); g += X.map(x => L(x, y, x, y + 8)).join('') + X.map((x, k) => L(x, y + 8, Y[k], y + 8)).join('') + X.map(x => `<circle cx="${x}" cy="${y + 8}" r="2.5" class="scf"/>`).join('');
      g += group(X, y + 8, 'k', s.a); const Yt = [Y[2], Y[1], Y[0]]; g += Y.map(x => L(x, y + 8, x, y + 8)).join(''); g += group(Y, y + 8, 'k', s.b) + `<text x="${Y[0] - 4}" y="${y + 100}" class="scr">(L1 ↔ L3 permutées)</text>`;
      g += L(Y[0], y + 78, X[2], y + 92) + L(Y[1], y + 78, X[1] + 0, y + 92, 'scl') + L(Y[2], y + 78, X[0], y + 92) + X.map(x => L(x, y + 78, x, y + 104)).join('') + X.map(x => `<circle cx="${x}" cy="${y + 92}" r="2.5" class="scf"/>`).join(''); y += 104; }
    else if (s.t === 'yd') { g += X.map(x => L(x, y, x, y + 14)).join('') + `<rect x="${X[0] - 14}" y="${y + 14}" width="76" height="70" rx="6" class="scl scw"/><text x="${X[1]}" y="${y + 46}" class="scc">M 3~</text><text x="${X[1]}" y="${y + 60}" class="scr">U1 V1 W1 / W2 U2 V2</text>`;
      const K3 = [180, 204, 228], K2 = [270, 294, 318];
      g += X.map((x, k) => `<circle cx="${x}" cy="${y + 6}" r="2.5" class="scf"/>` + L(x, y + 6, K3[k], y + 6)).join('') + K3.map(x => L(x, y + 6, x, y + 16)).join('') + group(K3, y + 16, 'k', '') + `<text x="${K3[0]}" y="${y + 100}" class="sct">${s.d}</text>`;
      g += [[X[0], K3[1]], [X[1], K3[2]], [X[2], K3[0]]].map(([a, b], k) => '').join('');
      const yb = y + 84; g += X.map((x, k) => L(x, yb, x, yb + 30) + L(x, yb + 30, K3[(k + 2) % 3], yb + 30) + `<circle cx="${x}" cy="${yb + 30}" r="2.5" class="scf"/>`).join('') + K3.map(x => L(x, y + 86, x, yb + 30)).join('');
      g += X.map((x, k) => L(K3[(k + 2) % 3], yb + 30, K2[k], yb + 30)).join('') + K2.map(x => L(x, yb + 30, x, y + 16)).join('') + group(K2, y + 16, 'k', '').replace(/<text[^>]*><\/text>/, '') + `<text x="${K2[0]}" y="${y + 100}" class="sct">${s.s}</text>` + L(K2[0], y + 86, K2[2], y + 86);
      g += `<text x="${X[0] - 14}" y="${yb + 50}" class="scr">${s.d} : U1-W2, V1-U2, W1-V2 · ${s.s} : U2-V2-W2 reliés</text>`; y += 150; }
  });
  return { svg: g, w: 350, h: y + 10 };
}
function scUni(sh) {
  let g = '', y = 20; const row = (n, d, last, pre) => { const x = 14 + d * 22; g += `<text x="${x + 14}" y="${y + 4}" class="sct">${n.l}</text>` + (n.d ? `<text x="${x + 14}" y="${y + 18}" class="scr">${n.d}</text>` : '') + (d ? `<line x1="${x - 8}" y1="${y}" x2="${x + 8}" y2="${y}" class="scl"/>` : '') + `<rect x="${x + 4}" y="${y - 5}" width="8" height="10" class="scf"/>`;
    const y0 = y; y += n.d ? 34 : 26; (n.ch || []).forEach((c, k) => { const yc = y; row(c, d + 1); g += `<line x1="${x + 14}" y1="${y0 + 6}" x2="${x + 14}" y2="${yc}" class="scl"/>`; }); };
  sh.tree.forEach(n => row(n, 0)); return { svg: g, w: 350, h: y };
}
function schemaSVG(lv) {
  const sc = SCHEMAS[lv.id]; if (!sc) return '';
  return sc.map(sh => { const r = sh.kind === 'pow' ? scPow(sh) : sh.kind === 'uni' ? scUni(sh) : scLadder(sh);
    return `<div class="schead">${sh.title}</div><div class="scbox"><svg viewBox="0 0 ${r.w} ${r.h}" style="width:${Math.min(100, r.w / 3.5)}%;min-width:260px">${r.svg}</svg></div>`; }).join('') + (lv.note ? `<p class="small">${lv.note}</p>` : '');
}
const CMD = (top, pre, br, bot = 'N') => ({ kind: 'lad', title: 'Circuit de commande', top, pre, br, bot });
const SCHEMAS = {
  w1: [{ kind: 'lad', title: 'Schéma développé', top: 'L (phase)', bot: 'N (neutre)', br: [[it('sw', 'S1', 'interrupteur'), it('lamp', 'E1', 'DCL')]] }],
  w2: [{ kind: 'lad', title: 'Schéma développé', top: 'L', bot: 'N', br: [[it('pc', 'X1')], [it('pc', 'X2')]] }],
  w3: [{ kind: 'lad', title: 'Schéma développé', top: 'L', bot: 'N', br: [[par([it('sw', 'S1', 'touche 1'), it('lamp', 'E1')], [it('sw', 'S1', 'touche 2'), it('lamp', 'E2')])]] }],
  w4: [{ kind: 'lad', title: 'Schéma développé', top: 'L', bot: 'N', br: [[{ t: 'vv', a: 'S1', b: 'S2' }, it('lamp', 'E1')]] }],
  w5: [{ kind: 'lad', title: 'Schéma développé', top: 'L', bot: 'N', br: [[par([it('bp', 'S1', '13-14')], [it('bp', 'S2', '13-14')], [it('bp', 'S3', '13-14')]), it('tele', 'KL', 'A1-A2')], [it('no', 'KL', '1-2'), it('lamp', 'E1')]] }],
  w6: [{ kind: 'lad', title: 'Schéma développé', top: 'L', bot: 'N', br: [[par([it('bp', 'S1', '13-14')], [it('bp', 'S2', '13-14')]), it('coilT', 'KA', 'minuterie A1-A2')], [it('no', 'KA', '1-2'), it('lamp', 'E1')]] }],
  w7: [{ kind: 'uni', title: 'Schéma unifilaire du tableau', tree: [{ l: 'Alimentation 230 V', ch: [{ l: 'ID 30 mA', d: 'interrupteur différentiel', ch: [{ l: 'Q1 16 A — éclairage', d: '1,5 mm² → S1 → E1', ch: [] }, { l: 'Q2 20 A — prise', d: '2,5 mm² → X1' }] }] }] },
    { kind: 'lad', title: 'Circuit éclairage', top: 'L (sortie Q1)', bot: 'N (sortie Q1)', br: [[it('sw', 'S1'), it('lamp', 'E1')]] }],
  w8: [CMD('L', [it('fu', 'FU')], [[it('bpnf', 'S1', '11-12'), par([it('bp', 'S2', '13-14')], [it('no', 'KM', '13-14')]), it('coil', 'KM')], [it('no', 'KM', '1-2'), it('voy', 'H1')]])],
  w9: [{ kind: 'pow', title: 'Circuit de puissance', st: [it('q3', 'Q'), it('km3', 'KM'), it('rt3', 'F'), it('motor', 'M')] }, CMD('L1 (après Q)', [it('fu', 'FU'), it('th', 'F', '95-96'), it('bpnf', 'S1', '11-12')], [[par([it('bp', 'S2', '13-14')], [it('no', 'KM', '13-14')]), it('coil', 'KM')]])],
  w10: [{ kind: 'pow', title: 'Circuit de puissance', st: [it('q3', 'Q'), it('km3', 'KM'), it('rt3', 'F'), it('motor', 'M')] }, CMD('L1 (après Q)', [it('fu', 'FU')], [[it('th', 'F', '95-96'), it('bpnf', 'S1', '11-12'), par([it('bp', 'S2', '13-14')], [it('no', 'KM', '13-14')]), it('coil', 'KM')], [it('no', 'KM', '33-34'), it('voy', 'H1', 'marche')], [it('thno', 'F', '97-98'), it('voy', 'H2', 'défaut')]])],
  w11: [{ kind: 'pow', title: 'Circuit de puissance', st: [it('q3', 'Q'), { t: 'inv', a: 'KM1', b: 'KM2' }, it('rt3', 'F'), it('motor', 'M')] }, CMD('L1 (après Q)', [it('fu', 'FU'), it('th', 'F', '95-96'), it('bpnf', 'S1', '11-12')], [[par([it('bp', 'S2', 'avant')], [it('no', 'KM1', '13-14')]), it('nf', 'KM2', '21-22'), it('coil', 'KM1')], [par([it('bp', 'S3', 'arrière')], [it('no', 'KM2', '13-14')]), it('nf', 'KM1', '21-22'), it('coil', 'KM2')]])],
  w12: [{ kind: 'lad', title: 'Schéma développé', top: 'L', bot: 'N', br: [[{ t: 'vvp', a: 'S1', p: 'S2', b: 'S3' }, it('lamp', 'E1')]] }],
  w13: [{ kind: 'lad', title: 'Schéma développé', top: 'L', bot: 'N', br: [[par([it('box', 'D1', 'sortie L\'', { s: '🚶' })], [it('sw', 'S1', 'marche forcée')]), it('lamp', 'E1')], [it('box', 'D1', 'alimentation L-N', { s: '⏚' })]] }],
  w14: [{ kind: 'lad', title: 'Schéma développé', top: 'L', bot: 'N', br: [[par([it('sw', 'S1', '▲ montée'), it('box', 'V1', 'borne M', { s: 'M ▲' })], [it('sw', 'S1', '▼ descente'), it('box', 'V1', 'borne D', { s: 'M ▼' })])]] }],
  w15: [{ kind: 'lad', title: 'Primaire 230 V', top: 'L', bot: 'N', br: [[it('box', 'T1', 'primaire P1-P2', { s: '∿' })]] }, { kind: 'lad', title: 'Secondaire 12 V (TBTS)', top: 'T1.S1', bot: 'T1.S2', br: [[it('bp', 'S1', '13-14'), it('box', 'H1', 'carillon', { s: '🔔' })]] }],
  w16: [{ kind: 'lad', title: 'Schéma développé', top: 'L (après Q1 20 A)', bot: 'N (après Q1)', br: [[it('no', 'C1', 'contact HC'), it('coil', 'K1', 'jour/nuit')], [it('no', 'K1', '1-2 (et 3-4 sur N)'), it('load', 'CE', 'chauffe-eau', { s: 'R' })]] }],
  w17: [{ kind: 'uni', title: 'Schéma unifilaire du tableau', tree: [{ l: 'AGCP 500 mA', d: 'disjoncteur de branchement', ch: [{ l: 'ID1 30 mA type AC', ch: [{ l: 'Q1 16 A', d: 'éclairage → E1' }, { l: 'Q2 20 A', d: 'prises → X1' }] }, { l: 'ID2 30 mA type A', ch: [{ l: 'Q3 32 A', d: 'plaque de cuisson → PL' }, { l: 'Q4 20 A', d: 'lave-linge → LL' }] }] }] }],
  w18: [{ kind: 'uni', title: 'Schéma unifilaire', tree: [{ l: 'Alimentation 230 V', ch: [{ l: 'ID 30 mA type B', ch: [{ l: 'Q1 40 A', d: 'circuit dédié', ch: [{ l: 'K1 contacteur', d: '→ borne B1' }] }] }] }] },
    { kind: 'lad', title: 'Commande heures creuses', top: 'L (après Q1)', bot: 'N (après Q1)', br: [[it('no', 'C1', 'contact HC'), it('coil', 'K1')], [it('no', 'K1', '1-2 / 3-4'), it('load', 'B1', 'borne', { s: '🚗' })]] }],
  w19: [{ kind: 'lad', title: 'Schéma développé', top: 'L (après Q1)', bot: 'N (après Q1)', br: [[it('box', 'CR', 'sortie L\' (nuit)', { s: '🌙' }), it('no', 'HO', '1-2 plage'), it('coil', 'K1')], [it('no', 'K1', '1-2 / 3-4'), par([it('lamp', 'E1')], [it('lamp', 'E2')])], [it('box', 'CR+HO', 'alimentation L-N', { s: '⏚' })]] }],
  w20: [CMD('L', [it('fu', 'FU'), it('au', 'AU', '11-12')], [[it('bpnf', 'S1', 'poste 1'), it('bpnf', 'S3', 'poste 2'), par([it('bp', 'S2', 'poste 1')], [it('bp', 'S4', 'poste 2')], [it('no', 'KM', '13-14')]), it('coil', 'KM')], [it('no', 'KM', '1-2'), it('voy', 'H1')]])],
  w21: [CMD('L', [it('fu', 'FU'), it('bpnf', 'S1', '11-12')], [[par([it('bp', 'S2', '13-14')], [it('bp', 'S3', '13-14')], [it('bpnf', 'S3', '21-22'), it('no', 'KM', '13-14')]), it('coil', 'KM')], [it('no', 'KM', '1-2'), it('voy', 'H1')]])],
  w22: [{ kind: 'pow', title: 'Circuit de puissance', st: [it('q3', 'Q'), it('km3', 'KM'), it('rt3', 'F'), it('motor', 'M')] }, { kind: 'lad', title: 'Primaire du transformateur', top: 'L1 (après Q)', pre: [it('fu', 'FU')], bot: 'N', br: [[it('box', 'T1', '230/24 V', { s: '∿' })]] },
    { kind: 'lad', title: 'Commande en 24 V (TBTS)', top: 'T1.S1', bot: 'T1.S2', pre: [it('th', 'F', '95-96'), it('bpnf', 'S1', '11-12')], br: [[par([it('bp', 'S2', '13-14')], [it('no', 'KM', '13-14')]), it('coil', 'KM', 'bobine 24 V')]] }],
  w23: [{ kind: 'pow', title: 'Circuit de puissance', st: [it('q3', 'Q'), it('km3', 'KM1 ligne'), it('rt3', 'F'), { t: 'yd', d: 'KM3 Δ', s: 'KM2 Y' }] },
    CMD('L1 (après Q)', [it('fu', 'FU'), it('th', 'F', '95-96'), it('bpnf', 'S1', '11-12')], [[par([it('bp', 'S2', '13-14')], [it('no', 'KM1', '13-14')]), par([it('coil', 'KM1')], [it('coilT', 'KA')], [it('tempo', 'KA', '15-16', { nf: true }), it('nf', 'KM3', '21-22'), it('coil', 'KM2')], [it('tempo', 'KA', '15-18'), it('nf', 'KM2', '21-22'), it('coil', 'KM3')])]])],
  w24: [{ kind: 'pow', title: 'Circuit de puissance', st: [it('q3', 'Q'), { t: 'inv', a: 'KM1 →', b: 'KM2 ←' }, it('rt3', 'F'), it('motor', 'M')] },
    CMD('L1 (après Q)', [it('fu', 'FU'), it('th', 'F', '95-96'), it('bpnf', 'S1', '11-12')], [[par([it('bp', 'S2', 'départ')], [it('fc', 'S4', '13-14')], [it('no', 'KM1', '13-14')]), it('fc', 'S3', '21-22', { nf: true }), it('nf', 'KM2', '21-22'), it('coil', 'KM1')], [par([it('fc', 'S3', '13-14')], [it('no', 'KM2', '13-14')]), it('fc', 'S4', '21-22', { nf: true }), it('nf', 'KM1', '21-22'), it('coil', 'KM2')]])],
};
