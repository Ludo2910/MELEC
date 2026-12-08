// ==== ATELIER CÂBLAGE v2 — composants, simulateur, mesures, notation ====
const WCOL = { marron: '#8a4b1f', noir: '#1d1d1d', gris: '#8d8d8d', rouge: '#d63131', orange: '#f08a1c', violet: '#8b4fd1', bleu: '#1f6fe0', vj: 'url(#vjpat)' };
const WCOLNAME = { marron: 'Marron', noir: 'Noir', gris: 'Gris', rouge: 'Rouge', orange: 'Orange', violet: 'Violet', bleu: 'Bleu', vj: 'Vert-jaune' };
const T = (n, x, y) => [n, x, y];
const KMT = [T('1', 16, 0), T('3', 40, 0), T('5', 64, 0), T('13', 94, 0), T('21', 118, 0), T('33', 142, 0), T('A1', 172, 0), T('2', 16, 90), T('4', 40, 90), T('6', 64, 90), T('14', 94, 90), T('22', 118, 90), T('34', 142, 90), T('A2', 172, 90)];
const LNP = [T('L', 20, 0), T('N', 45, 0), T('PE', 70, 0)];
const WTYPES = {
  src1: { w: 170, h: 44, name: 'Alimentation 230 V', t: [T('L', 25, 44), T('N', 85, 44), T('PE', 145, 44)] },
  src3: { w: 330, h: 44, name: 'Réseau 230/400 V', t: [T('L1', 30, 44), T('L2', 95, 44), T('L3', 160, 44), T('N', 225, 44), T('PE', 290, 44)] },
  sw: { w: 70, h: 70, name: 'Interrupteur', t: [T('1', 35, 0), T('2', 35, 70)] },
  sw2: { w: 90, h: 70, name: 'Double allumage', t: [T('L', 45, 0), T('1', 22, 70), T('2', 68, 70)] },
  vv: { w: 80, h: 70, name: 'Va-et-vient', t: [T('L', 40, 0), T('1', 18, 70), T('2', 62, 70)] },
  perm: { w: 80, h: 70, name: 'Permutateur', t: [T('1', 20, 0), T('2', 60, 0), T('3', 20, 70), T('4', 60, 70)] },
  bp: { w: 60, h: 64, name: 'BP marche (NO)', t: [T('13', 30, 0), T('14', 30, 64)] },
  bpnf: { w: 60, h: 64, name: 'BP arrêt (NF)', t: [T('11', 30, 0), T('12', 30, 64)] },
  bp2: { w: 70, h: 64, name: 'BP NO + NF', t: [T('13', 18, 0), T('21', 52, 0), T('14', 18, 64), T('22', 52, 64)] },
  au: { w: 64, h: 64, name: 'Arrêt d\'urgence', t: [T('11', 32, 0), T('12', 32, 64)] },
  lamp: { w: 90, h: 70, name: 'Point lumineux (DCL)', t: LNP },
  socket: { w: 90, h: 70, name: 'Prise 2P+T', t: LNP },
  ce: { w: 90, h: 70, name: 'Chauffe-eau', t: LNP },
  plaque: { w: 84, h: 70, name: 'Plaque de cuisson', t: LNP },
  evse: { w: 90, h: 70, name: 'Borne de recharge', t: LNP },
  voyant: { w: 60, h: 64, name: 'Voyant', t: [T('X1', 30, 0), T('X2', 30, 64)] },
  sonn: { w: 70, h: 64, name: 'Carillon 12 V', t: [T('1', 20, 0), T('2', 50, 0)] },
  tr: { w: 90, h: 80, name: 'Télérupteur', t: [T('A1', 22, 0), T('1', 68, 0), T('A2', 22, 80), T('2', 68, 80)] },
  min: { w: 90, h: 80, name: 'Minuterie', t: [T('A1', 22, 0), T('1', 68, 0), T('A2', 22, 80), T('2', 68, 80)] },
  ct: { w: 100, h: 80, name: 'Contacteur jour/nuit', t: [T('A1', 16, 0), T('1', 50, 0), T('3', 80, 0), T('A2', 16, 80), T('2', 50, 80), T('4', 80, 80)] },
  ka: { w: 90, h: 80, name: 'Relais temporisé (3 s)', t: [T('A1', 16, 0), T('15', 62, 0), T('A2', 16, 80), T('16', 48, 80), T('18', 76, 80)] },
  det: { w: 90, h: 70, name: 'Détecteur de présence', t: [T('L', 22, 0), T('N', 68, 0), T("L'", 45, 70)] },
  crep: { w: 90, h: 70, name: 'Interrupteur crépusculaire', t: [T('L', 22, 0), T('N', 68, 0), T("L'", 45, 70)] },
  horl: { w: 100, h: 70, name: 'Horloge (contact sec)', t: [T('L', 18, 0), T('N', 44, 0), T('1', 82, 0), T('2', 82, 70)] },
  linky: { w: 110, h: 60, name: 'Compteur (contact HC)', t: [T('C1', 35, 60), T('C2', 75, 60)] },
  trf: { w: 90, h: 80, name: 'Transformateur', t: [T('P1', 22, 0), T('P2', 68, 0), T('S1', 22, 80), T('S2', 68, 80)] },
  id: { w: 80, h: 90, name: 'Interrupteur différentiel 30 mA', t: [T('1', 22, 0), T('N', 58, 0), T('2', 22, 90), T("N'", 58, 90)] },
  agcp: { w: 80, h: 90, name: 'AGCP 500 mA', t: [T('1', 22, 0), T('N', 58, 0), T('2', 22, 90), T("N'", 58, 90)] },
  dj: { w: 80, h: 90, name: 'Disjoncteur Ph+N', t: [T('1', 22, 0), T('N', 58, 0), T('2', 22, 90), T("N'", 58, 90)] },
  fu: { w: 40, h: 60, name: 'Fusible', t: [T('1', 20, 0), T('2', 20, 60)] },
  q3: { w: 120, h: 80, name: 'Sectionneur', t: [T('1', 20, 0), T('3', 60, 0), T('5', 100, 0), T('2', 20, 80), T('4', 60, 80), T('6', 100, 80)] },
  km: { w: 190, h: 90, name: 'Contacteur', t: KMT },
  rt: { w: 160, h: 80, name: 'Relais thermique', t: [T('1', 16, 0), T('3', 40, 0), T('5', 64, 0), T('95', 100, 0), T('97', 132, 0), T('2', 16, 80), T('4', 40, 80), T('6', 64, 80), T('96', 100, 80), T('98', 132, 80)] },
  motor: { w: 130, h: 90, name: 'Moteur asynchrone 3~', t: [T('U1', 20, 0), T('V1', 50, 0), T('W1', 80, 0), T('PE', 110, 0)] },
  motor6: { w: 150, h: 110, name: 'Moteur 400/690 V (6 bornes)', t: [T('U1', 20, 0), T('V1', 50, 0), T('W1', 80, 0), T('PE', 130, 0), T('W2', 20, 110), T('U2', 50, 110), T('V2', 80, 110)] },
  volet: { w: 110, h: 90, name: 'Moteur de volet', t: [T('N', 18, 0), T('M', 44, 0), T('D', 70, 0), T('PE', 96, 0)] },
  invv: { w: 80, h: 70, name: 'Inverseur de volet', t: [T('L', 40, 0), T('1', 18, 70), T('2', 62, 70)] },
  fc: { w: 70, h: 64, name: 'Fin de course', t: [T('13', 18, 0), T('21', 52, 0), T('14', 18, 64), T('22', 52, 64)] },
  cart: { w: 330, h: 56, name: 'Chariot', t: [] },
};
const C = (id, type, x, y, extra) => Object.assign({ id, type, x, y }, extra || {});
const W = (a, b, c) => [a, b, c];
// Charges à deux bornes : [borne1, borne2, tension nominale]
const LOADS = { lamp: ['L', 'N', 230], socket: ['L', 'N', 230], ce: ['L', 'N', 230], plaque: ['L', 'N', 230], evse: ['L', 'N', 230], voyant: ['X1', 'X2', 230], sonn: ['1', '2', 12] };
const COILS = { km: 230, tr: 230, min: 230, ct: 230, ka: 230, trf: 230, det: 230, crep: 230 };
const coilV = c => c.coil || COILS[c.type];
const coilT = c => c.type === 'trf' ? ['P1', 'P2'] : (c.type === 'det' || c.type === 'crep') ? ['L', 'N'] : ['A1', 'A2'];

function wInit(c) {
  return ({ sw: { on: false }, sw2: { a: false, b: false }, vv: { pos: 0 }, perm: { pos: 0 }, bp: { p: false }, bpnf: { p: false }, bp2: { p: false, d: false }, au: { latch: false },
    tr: { on: false, prev: false }, min: { on: false, end: 0 }, km: { on: false }, ct: { on: false }, ka: { on: false, since: 0, done: false }, trf: { on: false },
    det: { cond: false, pw: false }, crep: { cond: false, pw: false }, horl: { cond: false }, linky: { hc: false }, rt: { trip: false },
    q3: { on: true }, id: { on: true }, agcp: { on: true }, dj: { on: true }, invv: { pos: 0 }, volet: { pos: 5 }, cart: { pos: 3, crash: false } })[c.type] || {};
}
function wClosed(c, by) {
  const s = c.st, r = [];
  switch (c.type) {
    case 'sw': if (s.on) r.push(['1', '2']); break;
    case 'sw2': if (s.a) r.push(['L', '1']); if (s.b) r.push(['L', '2']); break;
    case 'vv': r.push(s.pos ? ['L', '2'] : ['L', '1']); break;
    case 'perm': r.push(...(s.pos ? [['1', '4'], ['2', '3']] : [['1', '3'], ['2', '4']])); break;
    case 'bp': if (s.p) r.push(['13', '14']); break;
    case 'bpnf': if (!s.p) r.push(['11', '12']); break;
    case 'bp2': if (s.p && !s.d) r.push(['13', '14']); if (!s.p && !s.d) r.push(['21', '22']); break;
    case 'au': if (!s.latch) r.push(['11', '12']); break;
    case 'tr': case 'min': if (s.on) r.push(['1', '2']); break;
    case 'ct': if (s.on) r.push(['1', '2'], ['3', '4']); break;
    case 'ka': r.push(s.done ? ['15', '18'] : ['15', '16']); break;
    case 'det': case 'crep': if (s.pw && s.cond) r.push(['L', "L'"]); break;
    case 'horl': if (s.cond) r.push(['1', '2']); break;
    case 'linky': if (s.hc) r.push(['C1', 'C2']); break;
    case 'id': case 'dj': case 'agcp': if (s.on) r.push(['1', '2'], ['N', "N'"]); break;
    case 'fu': r.push(['1', '2']); break;
    case 'q3': if (s.on) r.push(['1', '2'], ['3', '4'], ['5', '6']); break;
    case 'km': if (s.on) r.push(['1', '2'], ['3', '4'], ['5', '6'], ['13', '14'], ['33', '34']); else r.push(['21', '22']); break;
    case 'rt': r.push(['1', '2'], ['3', '4'], ['5', '6']); r.push(s.trip ? ['97', '98'] : ['95', '96']); break;
    case 'invv': if (s.pos === 1) r.push(['L', '1']); if (s.pos === -1) r.push(['L', '2']); break;
    case 'fc': { const ca = by[c.cart]; const act = ca && (c.side === 'R' ? ca.st.pos >= 5.999 : ca.st.pos <= 0.001); r.push(act ? ['13', '14'] : ['21', '22']); break; }
  }
  if (c.fault) { if (c.fault.open && !LOADS[c.type] && !COILS[c.type]) return []; if (c.fault.pairs) return r.filter(p => !c.fault.pairs.some(q => q[0] === p[0] && q[1] === p[1])); }
  return r;
}
const ANG = { L: 0, L1: 0, L2: -120, L3: 120 };
function wVolt(r1, r2, by) {
  const p = r => { if (!r || !r.length) return null; const k = r[0]; if (k in ANG) return { s: 'M', a: ANG[k] }; if (k === 'N' || k === 'PE') return { s: 'M', z: 1 };
    const m = k.split(':'); return { s: 'T' + m[1], v: m[2] === 'a' ? (by[m[1]].v || 12) : 0 }; };
  const a = p(r1), b = p(r2); if (!a || !b || a.s !== b.s) return 0;
  if (a.s !== 'M') return Math.abs(a.v - b.v);
  if (a.z && b.z) return 0; if (a.z || b.z) return 230; return a.a === b.a ? 0 : 400;
}
function makeSim(lv, wires, opt = {}) {
  const comps = lv.comps.map(c => Object.assign({}, c, { st: wInit(c), fault: (opt.faults || {})[c.id] })); const by = Object.fromEntries(comps.map(c => [c.id, c]));
  const src = comps.find(c => c.type.startsWith('src')); const PH = src.type === 'src1' ? ['L'] : ['L1', 'L2', 'L3'];
  let clock = 0, off = !!opt.off; const roles = wires.map(() => ({ ph: false, n: false }));
  const live = () => wires.filter(w => !w[3]);
  let par = {};
  const f = x => { while (par[x] !== undefined && par[x] !== x) { par[x] = par[par[x]] ?? par[x]; x = par[x]; } return x; };
  function evaluate() {
    par = {}; const u = (a, b) => { const ra = f(a), rb = f(b); if (ra !== rb) par[ra] = rb; };
    live().forEach(w => u(w[0], w[1])); comps.forEach(c => wClosed(c, by).forEach(([a, b]) => u(c.id + '.' + a, c.id + '.' + b)));
    const rr = {}; const add = (node, r) => { const k = f(node); (rr[k] = rr[k] || []).push(r); };
    if (!off) [...PH, 'N', 'PE'].forEach(r => add(src.id + '.' + r, r)); else add(src.id + '.PE', 'PE');
    comps.forEach(c => { if (c.type === 'trf' && c.st.on) { add(c.id + '.S1', 'T:' + c.id + ':a'); add(c.id + '.S2', 'T:' + c.id + ':b'); } });
    const R = node => rr[f(node)] || [];
    let short = null; Object.values(rr).forEach(list => { const mains = list.filter(x => x !== 'PE' && !x.startsWith('T:')); const tb = list.filter(x => x.startsWith('T:'));
      if (mains.length > 1) short = short || 'Court-circuit entre ' + mains.join(' et ');
      else if (tb.length > 1 && new Set(tb.map(x => x.split(':')[1])).size < tb.length) short = short || 'Court-circuit au secondaire du transformateur ' + tb[0].split(':')[1];
      else if (tb.length && mains.length) short = short || 'Secondaire TBTS relié au réseau 230 V : la sécurité TBTS est perdue';
      else if (mains.length && list.includes('PE')) short = short || 'Défaut à la terre : ' + mains[0] + ' relié au PE'; });
    return { R, short, root: n => f(n) };
  }
  function loadS(ev, c, a, b, rated) { if (c.fault && c.fault.open) return 'off'; const v = wVolt(ev.R(c.id + '.' + a), ev.R(c.id + '.' + b), by); if (!v) return 'off'; if (v === rated) return 'on'; return v > rated ? 'over' : 'under'; }
  let ev = null, osc = false, over = [];
  function settle() {
    osc = false; over = [];
    for (let i = 0; i < 40; i++) {
      ev = evaluate(); let ch = false;
      comps.forEach(c => { if (!COILS[c.type]) return; const [a, b] = coilT(c); const l = loadS(ev, c, a, b, coilV(c)); const e = l === 'on';
        if (l === 'over' && !over.includes(c.id)) over.push(c.id);
        const setOn = v => { if (c.st.on !== v) { c.st.on = v; ch = true; } };
        if (c.type === 'km' || c.type === 'ct' || c.type === 'trf') setOn(e);
        else if (c.type === 'tr') { if (e && !c.st.prev) { c.st.on = !c.st.on; ch = true; } c.st.prev = e; }
        else if (c.type === 'min') { if (e) { c.st.end = clock + 6; setOn(true); } else if (c.st.on && clock >= c.st.end) setOn(false); }
        else if (c.type === 'ka') { if (e) { if (!c.st.on) { c.st.on = true; c.st.since = clock; ch = true; } const d = clock - c.st.since >= 3; if (d !== c.st.done) { c.st.done = d; ch = true; } } else { setOn(false); if (c.st.done) { c.st.done = false; ch = true; } } }
        else if (c.type === 'det' || c.type === 'crep') { if (c.st.pw !== e) { c.st.pw = e; ch = true; } } });
      Object.keys(LOADS).forEach(() => 0);
      if (!ch) break; if (i === 39) osc = true;
    }
    comps.forEach(c => { if (LOADS[c.type]) { const [a, b, r] = LOADS[c.type]; if (loadS(ev, c, a, b, r) === 'over' && !over.includes(c.id)) over.push(c.id); } });
    wires.forEach((w, i) => { if (w[3]) return; const r = ev.R(w[0]); if (r.some(x => PH.includes(x))) roles[i].ph = true; if (r.includes('N')) roles[i].n = true; });
    return ev;
  }
  const motor3 = id => { const ph = ['U1', 'V1', 'W1'].map(n => { const r = ev.R(id + '.' + n).filter(x => PH.includes(x)); return r.length === 1 ? PH.indexOf(r[0]) : (r.length ? -2 : -1); });
    if (by[id].fault && by[id].fault.open) return 'off';
    if (ph.every(x => x === -1)) return 'off'; if (ph.some(x => x < 0) || new Set(ph).size < 3) return 'fault';
    let inv = 0; for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) if (ph[i] > ph[j]) inv++; return inv % 2 ? 'rev' : 'fwd'; };
  const motor6 = id => { const P = n => { const r = ev.R(id + '.' + n).filter(x => PH.includes(x)); return r.length === 1 ? PH.indexOf(r[0]) : -1; };
    const a = ['U1', 'V1', 'W1'].map(P), b = ['U2', 'V2', 'W2'].map(P);
    if (a.every(x => x < 0) && b.every(x => x < 0)) return { st: 'off' };
    const par3 = arr => { let inv = 0; for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) if (arr[i] > arr[j]) inv++; return inv % 2 ? 'rev' : 'fwd'; };
    if (a.every(x => x >= 0) && new Set(a).size === 3) {
      const rs = ['U2', 'V2', 'W2'].map(n => ev.root(id + '.' + n)); if (b.every(x => x < 0) && rs[0] === rs[1] && rs[1] === rs[2] && !ev.R(id + '.U2').length) return { st: 'Y', dir: par3(a) };
      if (b.every((x, i) => x >= 0 && x !== a[i]) && new Set(b).size === 3) return { st: 'D', dir: par3(a) };
    }
    return { st: 'fault' }; };
  const volet = id => { const c = by[id]; const m = loadS(ev, c, 'N', 'M', 230) === 'on', d = loadS(ev, c, 'N', 'D', 230) === 'on'; if (m && d) return 'fault'; return m ? 'up' : d ? 'down' : 'stop'; };
  const cartDir = id => { const c = by[id]; const m = by[c.m]; if (!m) return 0; const s = m.type === 'motor6' ? (motor6(c.m).st === 'off' || motor6(c.m).st === 'fault' ? 'off' : motor6(c.m).dir) : motor3(c.m); return s === 'fwd' ? 1 : s === 'rev' ? -1 : 0; };
  function advance(dt) {
    const h = 0.1; let n = Math.max(1, Math.round(dt / h));
    for (let k = 0; k < n; k++) { clock += dt / n;
      comps.forEach(c => { if (c.type === 'cart') { const d = cartDir(c.id); if (d) { const np = c.st.pos + d * 1.5 * dt / n; if ((d > 0 && c.st.pos >= 6) || (d < 0 && c.st.pos <= 0)) c.st.crash = true; c.st.pos = Math.max(0, Math.min(6, np)); } }
        if (c.type === 'volet') { const v = volet(c.id); if (v === 'up') c.st.pos = Math.min(10, c.st.pos + 2 * dt / n); if (v === 'down') c.st.pos = Math.max(0, c.st.pos - 2 * dt / n); } });
      settle(); }
  }
  settle();
  const loadOn = id => { const c = by[id]; if (LOADS[c.type]) { const [a, b, r] = LOADS[c.type]; return loadS(ev, c, a, b, r) === 'on'; } if (COILS[c.type]) return !!c.st.on; return false; };
  const sim = {
    comps, by, PH, roles,
    get short() { return ev.short; }, get osc() { return osc; }, get over() { return over; }, get off() { return off; },
    setOff(v) { off = v; settle(); }, settle, advance, get clock() { return clock; },
    setClock(v) { const d = v - clock; if (d > 0 && d < 3) advance(d); else { clock = v; settle(); } },
    set(id, k, v) { by[id].st[k] = v; settle(); },
    press(id) { const c = by[id]; if (c.type === 'bp2') { c.st.p = true; c.st.d = true; settle(); c.st.d = false; } else c.st.p = true; settle(); },
    release(id) { const c = by[id]; if (c.type === 'bp2') { c.st.p = false; c.st.d = true; settle(); c.st.d = false; } else c.st.p = false; settle(); },
    pulse(id) { sim.press(id); sim.release(id); }, wait() { advance(10); },
    on(id) { return !!by[id].st.on; }, lamp: loadOn, lampState(id) { const c = by[id]; const [a, b, r] = LOADS[c.type]; return loadS(ev, c, a, b, r); },
    phaseAt(id) { return WTYPES[by[id].type].t.some(([n]) => n !== 'PE' && ev.R(id + '.' + n).some(x => PH.includes(x))); },
    dead(id) { return WTYPES[by[id].type].t.every(([n]) => n === 'PE' || !ev.R(id + '.' + n).some(x => PH.includes(x) || x === 'N')); },
    tbtsAt(id) { return WTYPES[by[id].type].t.some(([n]) => ev.R(id + '.' + n).some(x => x.startsWith('T:'))) && !sim.phaseAt(id); },
    motor: motor3, m6: motor6, volet, vpos: id => by[id].st.pos, cart(id) { return { pos: by[id].st.pos, dir: cartDir(id), crash: by[id].st.crash }; },
    rootRoles(node) { return ev.R(node); },
    meterV(a, b) {
      if (off) return { v: 0, txt: '0 V' };
      const pot = node => { const r = ev.R(node); if (r.length) return r; // propagation à travers les charges (point « en l'air »)
        const seen = new Set([ev.root(node)]); let front = [ev.root(node)]; const found = [];
        for (let d = 0; d < 4 && front.length; d++) { const nf = []; comps.forEach(c => { let pr = null; if (LOADS[c.type]) pr = LOADS[c.type].slice(0, 2); else if (COILS[c.type]) pr = coilT(c); if (!pr || (c.fault && c.fault.open)) return;
            const ra = ev.root(c.id + '.' + pr[0]), rb = ev.root(c.id + '.' + pr[1]); [[ra, rb], [rb, ra]].forEach(([x, y]) => { if (front.includes(x) && !seen.has(y)) { seen.add(y); const rr = ev.R(c.id + '.' + (y === ra ? pr[0] : pr[1])); if (rr.length) found.push(rr); else nf.push(y); } }); }); front = nf; }
        const uniq = [...new Set(found.map(x => x[0]))]; return uniq.length === 1 ? found[0] : (uniq.length ? 'mid' : []); };
      const ra = pot(a), rb = pot(b); if (ra === 'mid' || rb === 'mid') return { v: -1, txt: 'valeur intermédiaire (récepteurs en série)' };
      const v = wVolt(ra, rb, by); return { v, txt: v + ' V' };
    },
    meterR(a, b) {
      const save = off; off = true; const e2 = evaluate(); off = save; ev = evaluate();
      const r1 = e2.root(a), r2 = e2.root(b); if (r1 === r2) return { r: 0, txt: '0 Ω — continuité' };
      const RV = { lamp: '≈ 530 Ω (lampe)', socket: 'OL (rien de branché)', ce: '≈ 18 Ω (résistance du chauffe-eau)', plaque: '≈ 8 Ω (plaque)', evse: 'OL (électronique)', voyant: '≈ 2 kΩ (voyant)', sonn: '≈ 15 Ω (carillon)', km: '≈ 1,2 kΩ (bobine)', tr: '≈ 1,5 kΩ (bobine)', min: '≈ 1,5 kΩ (bobine)', ct: '≈ 1,2 kΩ (bobine)', ka: '≈ 2 kΩ (bobine)', trf: '≈ 60 Ω (primaire)', det: 'OL (électronique)', crep: 'OL (électronique)' };
      for (const c of comps) { let pr = null; if (LOADS[c.type]) pr = LOADS[c.type].slice(0, 2); else if (COILS[c.type]) pr = coilT(c); if (!pr || (c.fault && c.fault.open) || c.type === 'socket' || c.type === 'evse' || c.type === 'det' || c.type === 'crep') continue;
        const x = e2.root(c.id + '.' + pr[0]), y = e2.root(c.id + '.' + pr[1]); if ((x === r1 && y === r2) || (x === r2 && y === r1)) return { r: 1, txt: RV[c.type] }; }
      if (['motor', 'motor6'].includes(by[a.split('.')[0]].type) || ['motor', 'motor6'].includes(by[b.split('.')[0]].type)) { const m = by[a.split('.')[0]].type.startsWith('motor') ? a.split('.')[0] : b.split('.')[0];
        if (m === a.split('.')[0] && m === b.split('.')[0] && !a.endsWith('PE') && !b.endsWith('PE') && !(by[m].fault && by[m].fault.open)) return { r: 5, txt: '≈ 5 Ω (enroulement)' }; }
      return { r: Infinity, txt: 'OL — circuit ouvert' };
    },
  };
  return sim;
}
function wGrade(lv, wires) {
  const sim = makeSim(lv, wires); const res = []; let shortSeen = null; const overSeen = []; let crash = false;
  const watch = () => { if (sim.short && !shortSeen) shortSeen = sim.short; sim.over.forEach(x => { if (!overSeen.includes(x)) overSeen.push(x); }); sim.comps.forEach(c => { if (c.type === 'cart' && c.st.crash) crash = true; }); };
  const E = (label, ok) => { watch(); res.push({ label, ok: !!ok }); };
  const proxy = new Proxy(sim, { get(t, k) { const v = t[k]; if (typeof v === 'function' && ['set', 'press', 'release', 'pulse', 'wait', 'advance'].includes(k)) return (...a) => { v(...a); watch(); }; return v; } });
  try { lv.check(proxy, E); } catch (e) { res.push({ label: 'Erreur de simulation : ' + e.message, ok: false }); }
  const func = res.slice(); func.push({ label: shortSeen ? '💥 ' + shortSeen + ' (la protection déclencherait)' : 'Aucun court-circuit ni défaut à la terre', ok: !shortSeen });
  if (overSeen.length) func.push({ label: overSeen.join(', ') + ' alimenté(s) sous une tension trop élevée : détruit(s)', ok: false });
  if (crash) func.push({ label: 'Le chariot a percuté une butée (fin de course ignorée)', ok: false });
  if (sim.osc) func.push({ label: 'Le circuit oscille (bobine qui s\'auto-coupe)', ok: false });
  const rules = []; const cnt = {}; wires.forEach(w => { cnt[w[0]] = (cnt[w[0]] || 0) + 1; cnt[w[1]] = (cnt[w[1]] || 0) + 1; });
  const over2 = Object.entries(cnt).filter(([, n]) => n > 2).map(([k]) => k);
  rules.push({ label: over2.length ? 'Plus de 2 fils sous une même borne : ' + over2.join(', ') : '2 fils maximum par borne', ok: !over2.length });
  const par = {}; const f = x => { while (par[x] !== undefined && par[x] !== x) x = par[x]; return x; }; wires.forEach(w => { const a = f(w[0]), b = f(w[1]); if (a !== b) par[a] = b; });
  const src = lv.comps.find(c => c.type.startsWith('src')); const peRoot = f(src.id + '.PE');
  const needPE = lv.comps.filter(c => c !== src && WTYPES[c.type].t.some(t => t[0] === 'PE')).filter(c => f(c.id + '.PE') !== peRoot).map(c => c.id);
  rules.push({ label: needPE.length ? 'Terre non raccordée sur : ' + needPE.join(', ') : 'Toutes les masses sont reliées à la terre', ok: !needPE.length });
  const colErr = []; wires.forEach((w, i) => { const onPE = f(w[0]) === peRoot; const r = sim.roles[i];
    if (w[2] === 'vj' && !onPE) colErr.push(`${w[0]}→${w[1]} : vert-jaune réservé à la terre`); else if (onPE && w[2] !== 'vj') colErr.push(`${w[0]}→${w[1]} : la terre doit être vert-jaune`);
    else if (w[2] === 'bleu' && r.ph) colErr.push(`${w[0]}→${w[1]} : fil bleu utilisé pour une phase`); else if (r.n && !r.ph && w[2] !== 'bleu' && !onPE) colErr.push(`${w[0]}→${w[1]} : le neutre doit être bleu`); });
  rules.push({ label: colErr.length ? 'Couleurs : ' + colErr.slice(0, 3).join(' · ') + (colErr.length > 3 ? ` (+${colErr.length - 3})` : '') : 'Couleurs des conducteurs respectées', ok: !colErr.length });
  const fOk = func.filter(x => x.ok).length; let note = fOk / func.length * 14 + rules.filter(x => x.ok).length * 2; let cap = '';
  if (fOk < func.length) { note = Math.min(note, 12); cap = 'Le montage doit fonctionner entièrement pour dépasser 12/20.'; }
  if (shortSeen) { note = 0; cap = 'Court-circuit ou défaut à la terre : en situation d\'examen, c\'est éliminatoire pour la mise sous tension.'; }
  if (!wires.length) note = 0;
  return { func, rules, cap, note: Math.round(note * 10) / 10, short: shortSeen };
}
