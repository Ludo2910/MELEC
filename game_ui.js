// ==== ATELIER CÂBLAGE v2 — interface ====
S.wire = S.wire || {}; S.wdiag = S.wdiag || {}; S.wexam = S.wexam || []; S.sbx = S.sbx || null;
let WB = null;
const DOMS = [['Habitat', '🏠', 'Logement : éclairage, prises, tableau, confort, énergie'], ['Tertiaire', '🏢', 'Bâtiments : automatismes d\'éclairage'], ['Industrie', '🏭', 'Commande de moteurs, sécurité machine']];
const nowS = () => Date.now() / 1000;
const mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
function wStop() { if (WB && WB.timer) clearInterval(WB.timer); if (WB) WB.timer = null; }
function wTerm(lv, node) { const [id, n] = node.split('.'); const c = lv.comps.find(x => x.id === id); const t = WTYPES[c.type].t.find(x => x[0] === n); return [c.x + t[1], c.y + t[2], t[2] === 0 ? -1 : 1]; }

// ---------- Hub ----------
function viewWire(m) {
  wStop(); const tab = S.settings.wtab || 'lv';
  const nOk = WLEVELS.filter(l => (S.wire[l.id] || {}).best >= 10).length, nD = DIAGS.filter(d => (S.wdiag[d.id] || {}).best >= 10).length;
  const seg = [['lv', '🔌 Niveaux'], ['dg', '🔧 Dépannage'], ['ex', '⏱ Épreuve'], ['sb', '🧪 Libre']].map(([k, l]) => `<button class="${tab === k ? 'on' : ''}" onclick="S.settings.wtab='${k}';save();nav('wire')">${l}</button>`).join('');
  let body = '';
  if (tab === 'lv') body = `<p class="small">${nOk}/${WLEVELS.length} montages réussis. Câble, mets sous tension, vérifie : fonctionnement (14 pts) + règles de l'art (6 pts).</p>` +
    DOMS.map(([d, ic, desc]) => `<div class="sect">${ic} ${d}</div><p class="small">${desc}</p>` + WLEVELS.filter(l => l.dom === d).map(l => { const s = S.wire[l.id] || {}; const stars = s.best >= 20 ? '⭐⭐⭐' : s.best >= 14 ? '⭐⭐' : s.best >= 10 ? '⭐' : '';
      return `<div class="row" onclick="nav('wlevel','${l.id}')"><span>${'●'.repeat(l.diff)}<span style="opacity:.25">${'●'.repeat(3 - l.diff)}</span> ${l.title}<br><span class="small">${l.goal}${s.time ? ' · record ' + mmss(s.time) : ''}</span></span>${s.best !== undefined ? `<span class="badge ${s.best >= 10 ? 'ok' : 'bad'}">${stars || fmt(s.best, 1)}</span>` : '<span class="chev">›</span>'}</div>`; }).join('')).join('');
  if (tab === 'dg') body = `<p class="small">Épreuve E32 : une installation en service présente une panne. Écoute le client, observe, mesure au multimètre, <b>consigne</b> avant d'intervenir, désigne l'élément défectueux, répare, remets en service. ${nD}/${DIAGS.length} pannes résolues.</p>` +
    DIAGS.map(d => { const s = S.wdiag[d.id] || {}; const lv = WLEVELS.find(l => l.id === d.lvl); return `<div class="row" onclick="nav('wdiag','${d.id}')"><span>🔧 ${d.title}<br><span class="small">${lv.dom} · ${lv.title}</span></span>${s.best !== undefined ? `<span class="badge ${s.best >= 10 ? 'ok' : 'bad'}">${fmt(s.best, 1)}</span>` : '<span class="chev">›</span>'}</div>`; }).join('');
  if (tab === 'ex') body = `<div class="card"><h3>⏱ Épreuve de réalisation chronométrée (type E31)</h3><p class="small">Un montage tiré au sort parmi les niveaux 2 et 3. Pas d'indice ni de solution. Comme à l'examen, tu dois faire ton <b>autocontrôle hors tension</b> (au moins 2 mesures à l'ohmmètre) avant la première mise sous tension, et ne jamais mettre sous tension un court-circuit.</p>
    <ul class="small"><li>Temps : 15 min (niveau 2) ou 25 min (niveau 3), −1 pt par minute de dépassement.</li><li>Mise sous tension sans autocontrôle : −2 pts. Avec un court-circuit : −6 pts.</li></ul>
    <button class="btn" onclick="wExamStart()">Tirer un sujet</button></div>` + (S.wexam.length ? '<h2>Mes épreuves</h2>' + S.wexam.slice().reverse().slice(0, 10).map(e => `<div class="row static"><span>${e.title}<br><span class="small">${e.date} · ${mmss(e.time)}</span></span><span class="badge ${e.note >= 10 ? 'ok' : 'bad'}">${fmt(e.note, 1)}</span></div>`).join('') : '');
  if (tab === 'sb') body = `<div class="card"><h3>🧪 Atelier libre</h3><p class="small">Ajoute les composants que tu veux (${Object.keys(WTYPES).length - 3} disponibles), place-les en les faisant glisser, câble, mets sous tension et mesure. Idéal pour refaire un montage vu en classe ou tester une idée.</p><button class="btn" onclick="nav('wsbx')">Ouvrir l'atelier</button></div>`;
  m.innerHTML = `<h1>Atelier câblage</h1><div class="modes">${seg}</div>${body}`;
}

// ---------- Plateau commun ----------
function newWB(lv, mode, wires) {
  wStop(); WB = { lv, mode, wires: wires.map(w => w.slice()), col: (WB && WB.col) || 'marron', sel: null, selW: null, selC: null, live: false, sim: null, undo: [], hint: 0, timer: null,
    meter: 'off', mSel: null, reading: null, nMeas: 0, ohmLive: 0, desig: false, log: [], t0: null, clock0: nowS() };
  WB.timer = setInterval(wTick, 120); return WB;
}
function wTick() {
  if (!WB || !['wlevel', 'wdiag', 'wsbx'].includes(current)) { wStop(); return; }
  const tt = $('#wtime'); if (tt) tt.textContent = wTimeTxt();
  if (!WB.live || !WB.sim) return; const s = WB.sim;
  const before = JSON.stringify(s.comps.map(c => c.st)); s.setClock(nowS() - WB.clock0);
  if (JSON.stringify(s.comps.map(c => c.st)) !== before) { wDraw(); wBanner(); }
}
function wTimeTxt() { if (WB.mode === 'exam') { const left = WB.exam.limit - (nowS() - WB.exam.start); return (left < 0 ? '−' : '') + mmss(Math.abs(left)); } return WB.t0 ? mmss(nowS() - WB.t0) : '0:00'; }
function wSim(opts) { const s = makeSim(WB.lv, WB.wires, opts); s.setClock(nowS() - WB.clock0); return s; }
function wMeterBar() {
  return `<div class="meter"><div class="mbtns">${[['off', 'Multimètre'], ['V', 'V~'], ['R', 'Ω']].map(([k, l]) => `<button class="${WB.meter === k ? 'on' : ''}" onclick="wSetMeter('${k}')">${k === 'off' ? '📟 Off' : l}</button>`).join('')}</div>
   <div class="mscreen">${WB.meter === 'off' ? '<span class="small">Choisis V~ ou Ω puis touche deux bornes.</span>' : WB.mSel ? `Pointe rouge sur <b>${WB.mSel}</b> · touche la 2e borne` : WB.reading ? `<b class="mval">${WB.reading.txt}</b><br><span class="small">${WB.reading.mode === 'V' ? 'Tension' : 'Résistance'} entre ${WB.reading.a} et ${WB.reading.b}</span>` : '<span class="small">Touche une première borne</span>'}</div></div>`;
}
function wSetMeter(k) { WB.meter = k; WB.mSel = null; WB.sel = null; if (k !== 'off') WB.desig = false; wTools(); wDraw(); }
function wMeasure(a, b) {
  let res; const powered = WB.live && WB.sim && !WB.sim.off;
  if (WB.meter === 'V') res = powered ? WB.sim.meterV(a, b) : { txt: '0 V (hors tension)' };
  else { if (powered) { WB.ohmLive++; res = { txt: '⚠ Ω sous tension : INTERDIT (appareil détruit, risque d\'arc)' }; }
    else { const s = WB.sim || wSim({ off: true }); const was = s.off; if (!was) s.setOff(true); res = s.meterR(a, b); if (!was) s.setOff(false); } if (WB.mode === 'exam' && !WB.exam.powered) WB.exam.ohm++; }
  WB.nMeas++; WB.reading = { a, b, txt: res.txt, mode: WB.meter }; WB.log.unshift(`${WB.meter === 'V' ? 'V' : 'Ω'} ${a} ↔ ${b} : ${res.txt}`); WB.log = WB.log.slice(0, 8);
}
function wTap(node) {
  if (WB.meter !== 'off') { if (!WB.mSel) WB.mSel = node; else if (WB.mSel === node) WB.mSel = null; else { wMeasure(WB.mSel, node); WB.mSel = null; } wTools(); wDraw(); return; }
  if (WB.live || WB.mode === 'diag') return; WB.selW = null; WB.selC = null;
  if (!WB.sel) WB.sel = node; else if (WB.sel === node) WB.sel = null; else {
    const a = WB.sel, b = node; if (!WB.wires.some(w => (w[0] === a && w[1] === b) || (w[0] === b && w[1] === a))) { wPush(); WB.wires.push([a, b, WB.col]); if (!WB.t0) WB.t0 = nowS(); wSave(); }
    WB.sel = null; }
  wTools(); wDraw();
}
function wTapWire(i) {
  if (WB.desig) return wDesig('w:' + WB.wires[i][0] + '|' + WB.wires[i][1]);
  if (WB.live || WB.mode === 'diag' || WB.meter !== 'off') return; WB.sel = null; WB.selC = null; WB.selW = WB.selW === i ? null : i; wTools(); wDraw();
}
function wPush() { WB.undo.push(JSON.stringify(WB.wires)); if (WB.undo.length > 60) WB.undo.shift(); }
function wUndo() { if (!WB.undo.length) return; WB.wires = JSON.parse(WB.undo.pop()); WB.selW = null; wSave(); wRefresh(); }
function wClear() { if (!WB.wires.length) return; wPush(); WB.wires = []; WB.selW = null; wSave(); wRefresh(); }
function wDelW() { wPush(); WB.wires.splice(WB.selW, 1); WB.selW = null; wSave(); wRefresh(); }
function wRecol() { wPush(); WB.wires[WB.selW][2] = WB.col; WB.selW = null; wSave(); wRefresh(); }
function wSetCol(k) { WB.col = k; wTools(); }
function wSave() { if (WB.mode === 'play') { S.wire[WB.lv.id] = S.wire[WB.lv.id] || {}; S.wire[WB.lv.id].w = WB.wires; } if (WB.mode === 'sbx') S.sbx.wires = WB.wires; save(); }
function wRefresh() { if (WB.live) WB.sim = wSim(); wTools(); wDraw(); wBanner(); }
function wZoom() { const b = $('#wboard'); b.classList.toggle('zoom'); S.settings.wzoom = b.classList.contains('zoom'); save(); }
function wLive() {
  if (WB.live) { WB.live = false; WB.sim = null; $('#wbanner').innerHTML = ''; }
  else { WB.live = true; WB.sel = null; WB.selW = null; WB.clock0 = nowS(); WB.sim = wSim();
    if (WB.mode === 'exam') { const E = WB.exam; if (!E.powered) { E.powered = true; if (E.ohm < 2) E.pen.push(['Mise sous tension sans autocontrôle hors tension (moins de 2 mesures à l\'ohmmètre)', -2]); }
      if (WB.sim.short && !E.shorted) { E.shorted = true; E.pen.push(['Mise sous tension avec un court-circuit : en examen, le professeur arrête la mise sous tension', -6]); } } }
  wTools(); wDraw(); wBanner();
}
function wBanner() { const b = $('#wbanner'); if (!b) return; const s = WB.live && WB.sim; if (!s) { b.innerHTML = ''; return; }
  const crash = s.comps.some(c => c.type === 'cart' && c.st.crash);
  b.innerHTML = s.short ? `<div class="warn">💥 ${s.short} ! En vrai, la protection déclencherait. Coupe le courant et corrige.</div>` : s.over.length ? `<div class="warn">🔥 ${s.over.join(', ')} : tension trop élevée, le matériel grille.</div>` : crash ? '<div class="warn">💥 Le chariot a percuté la butée : une fin de course n\'a pas coupé le moteur.</div>' : ''; }
function wAct(id, part, down) {
  if (!WB.live || !WB.sim) return; const s = WB.sim; const c = s.by[id]; const st = c.st;
  if (['bp', 'bpnf', 'bp2'].includes(c.type)) { if (down === undefined) return; if (WB.meter !== 'off') { if (down) { st.p ? s.release(id) : s.press(id); toast(st.p ? id + ' maintenu enfoncé pour la mesure' : id + ' relâché'); } } else if (down && !st.p) s.press(id); else if (!down && st.p) s.release(id); }
  else if (down === false) return;
  else if (['sw', 'q3', 'id', 'dj', 'agcp'].includes(c.type)) st.on = !st.on;
  else if (c.type === 'sw2') st[part] = !st[part];
  else if (c.type === 'vv' || c.type === 'perm') st.pos = st.pos ? 0 : 1;
  else if (c.type === 'invv') st.pos = part === 'u' ? (st.pos === 1 ? 0 : 1) : (st.pos === -1 ? 0 : -1);
  else if (c.type === 'rt') st.trip = !st.trip;
  else if (c.type === 'au') st.latch = !st.latch;
  else if (['det', 'crep', 'horl'].includes(c.type)) st.cond = !st.cond;
  else if (c.type === 'linky') st.hc = !st.hc;
  else return;
  s.settle(); wDraw(); wBanner();
}

// ---------- Rendu ----------
function wPath(lv, w) { const [x1, y1, d1] = wTerm(lv, w[0]), [x2, y2, d2] = wTerm(lv, w[1]); const k = Math.min(60, 20 + Math.abs(y2 - y1) * 0.25 + Math.abs(x2 - x1) * 0.1); return `M${x1},${y1} C${x1},${y1 + d1 * k} ${x2},${y2 + d2 * k} ${x2},${y2}`; }
function wDraw() {
  const lv = WB.lv, s = WB.live ? WB.sim : null; const svg = $('#wsvg'); if (!svg) return;
  const H = lv.h || Math.max(400, ...lv.comps.map(c => c.y + WTYPES[c.type].h + 60)); svg.setAttribute('viewBox', `0 0 360 ${H}`);
  let h = `<defs><pattern id="vjpat" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="4" height="8" fill="#2e9e3e"/><rect x="4" width="4" height="8" fill="#f2d21b"/></pattern><filter id="glow"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
  lv.comps.forEach(c => { h += wComp(c, s ? s.by[c.id].st : wInit(c), s); });
  WB.wires.forEach((w, i) => { const d = wPath(lv, w); let live = '';
    if (s && !w[3]) { const r = s.rootRoles(w[0]); if (r.some(x => s.PH.includes(x))) live = `<path d="${d}" class="wlive ph"/>`; else if (r.includes('N')) live = `<path d="${d}" class="wlive n"/>`; else if (r.some(x => x.startsWith('T:'))) live = `<path d="${d}" class="wlive tb"/>`; }
    h += `${live}<path d="${d}" class="wire ${WB.selW === i ? 'sel' : ''}" stroke="${WCOL[w[2]]}"/><path d="${d}" class="whit ${WB.desig ? 'dz' : ''}" onclick="wTapWire(${i})"/>`; });
  lv.comps.forEach(c => WTYPES[c.type].t.forEach(([n, x, y]) => { const node = c.id + '.' + n; const nW = WB.wires.filter(w => w[0] === node || w[1] === node).length;
    h += `<circle cx="${c.x + x}" cy="${c.y + y}" r="6.5" class="term ${WB.sel === node ? 'sel' : ''} ${WB.mSel === node ? 'probe' : ''} ${WB.reading && (WB.reading.a === node || WB.reading.b === node) && WB.meter !== 'off' ? 'probed' : ''} ${nW > 2 ? 'bad' : ''}"/><circle cx="${c.x + x}" cy="${c.y + y}" r="12" class="thit" onclick="wTap('${node}')"/>`; }));
  svg.innerHTML = h; const brd = svg.parentNode; brd.classList.toggle('live', !!s && WB.meter === 'off'); brd.classList.toggle('desig', WB.desig);
  svg.querySelectorAll('[data-act]').forEach(el => { const [id, part] = el.dataset.act.split(':');
    el.addEventListener('pointerdown', e => { e.preventDefault(); wAct(id, part, true); });
    el.addEventListener('pointerup', () => wAct(id, part, false)); el.addEventListener('pointerleave', () => { const c = WB.sim && WB.sim.by[id]; if (WB.meter === 'off' && c && ['bp', 'bpnf', 'bp2'].includes(c.type) && c.st.p) wAct(id, part, false); }); });
  svg.querySelectorAll('[data-comp]').forEach(el => { const id = el.dataset.comp;
    el.addEventListener('pointerdown', e => { if (WB.desig) { wDesig('c:' + id); return; } if (WB.mode === 'sbx' && !WB.live && WB.meter === 'off') wDragStart(e, id); }); });
}
function wComp(c, st, s) {
  const ty = WTYPES[c.type], X = c.x, Y = c.y, w = ty.w, hh = ty.h; const lab = c.label || c.id;
  const actOK = s && !WB.desig;
  let g = `<g class="comp"><rect x="${X}" y="${Y}" width="${w}" height="${hh}" rx="8" class="cbox ${WB.selC === c.id ? 'csel' : ''}" data-comp="${c.id}"/>`;
  ty.t.forEach(([n, x, y]) => { g += `<text x="${X + x}" y="${Y + (y === 0 ? 18 : y - 10)}" class="tlab">${n}</text>`; });
  const txt = (x, y, t, cls = 'clab') => `<text x="${X + x}" y="${Y + y}" class="${cls}">${t}</text>`;
  const ln = (x1, y1, x2, y2, cls = 'sym') => `<line x1="${X + x1}" y1="${Y + y1}" x2="${X + x2}" y2="${Y + y2}" class="${cls}"/>`;
  const act = (part, x = 0, y = 0, ww = w, hhh = hh) => actOK ? `<rect x="${X + x}" y="${Y + y}" width="${ww}" height="${hhh}" rx="8" class="act" data-act="${c.id}:${part}"/>` : '';
  const loadOn = () => s && s.lamp(c.id);
  const coil = (x, y, on) => `<rect x="${X + x}" y="${Y + y}" width="20" height="28" class="coil ${on ? 'on' : ''}"/>`;
  const flt = s && c.fault && WB.mode === 'diag' && false;
  switch (c.type) {
    case 'src1': case 'src3': g += txt(w / 2, 20, (c.type === 'src1' ? '⚡ 230 V' : '⚡ 3 × 400 V + N') + (s && s.off ? ' · CONSIGNÉ 🔒' : '')); break;
    case 'sw': g += ln(35, 24, 35, 30) + (st.on ? ln(35, 30, 35, 44) : ln(35, 30, 50, 42)) + ln(35, 44, 35, 50) + txt(12, 40, lab) + act('t'); break;
    case 'sw2': g += ln(45, 22, 45, 28) + (st.a ? ln(45, 28, 25, 50) : ln(45, 28, 30, 42)) + (st.b ? ln(45, 28, 65, 50) : ln(45, 28, 62, 40)) + txt(45, 64, lab, 'clab sm') + act('a', 0, 0, 45) + act('b', 45, 0, 45); break;
    case 'vv': g += ln(40, 22, 40, 28) + (st.pos ? ln(40, 28, 60, 50) : ln(40, 28, 20, 50)) + txt(40, 64, lab, 'clab sm') + act('t'); break;
    case 'perm': g += (st.pos ? ln(20, 24, 60, 48) + ln(60, 24, 20, 48) : ln(20, 24, 20, 48) + ln(60, 24, 60, 48)) + txt(40, 64, lab, 'clab sm') + act('t'); break;
    case 'invv': g += ln(40, 22, 40, 28) + (st.pos === 1 ? ln(40, 28, 18, 50) : st.pos === -1 ? ln(40, 28, 62, 50) : ln(40, 28, 40, 44)) + txt(18, 38, '▲', 'clab sm') + txt(62, 38, '▼', 'clab sm') + txt(40, 64, lab, 'clab sm') + act('u', 0, 0, 40) + act('d', 40, 0, 40); break;
    case 'bp': case 'bpnf': { const nf = c.type === 'bpnf', cl = nf ? !st.p : st.p; g += ln(30, 22, 30, 28) + (cl ? ln(30, 28, 30, 40) : ln(30, 28, 42, 36)) + ln(30, 40, 30, 46) + `<rect x="${X + 8}" y="${Y + 26}" width="10" height="10" rx="5" style="fill:${nf ? '#e04848' : '#3ccf8e'}"/>` + txt(46, 56, lab, 'clab sm') + act('p'); break; }
    case 'bp2': g += (st.p ? ln(18, 24, 18, 42) + ln(52, 24, 62, 38) : ln(18, 24, 28, 38) + ln(52, 24, 52, 42)) + `<rect x="${X + 29}" y="${Y + 26}" width="10" height="10" rx="5" style="fill:#f0a91c"/>` + txt(35, 58, lab, 'clab sm') + act('p'); break;
    case 'au': g += `<circle cx="${X + 32}" cy="${Y + 32}" r="13" style="fill:${st.latch ? '#a00' : '#e33'};stroke:#ff0;stroke-width:3"/>` + txt(32, 58, st.latch ? lab + ' 🔒' : lab, 'clab sm') + act('t'); break;
    case 'lamp': { const on = loadOn(); g += `<circle cx="${X + 45}" cy="${Y + 42}" r="15" class="${on ? 'lampon' : 'lampoff'}" ${on ? 'filter="url(#glow)"' : ''}/>` + ln(34, 31, 56, 53) + ln(56, 31, 34, 53) + txt(80, 62, lab, 'clab sm'); break; }
    case 'socket': { const on = loadOn(); g += `<circle cx="${X + 45}" cy="${Y + 44}" r="16" class="sock ${on ? 'sockon' : ''}"/><circle cx="${X + 39}" cy="${Y + 46}" r="2.5" class="dot"/><circle cx="${X + 51}" cy="${Y + 46}" r="2.5" class="dot"/>` + txt(45, 66, lab, 'clab sm' + (on ? ' okc2' : '')); break; }
    case 'ce': case 'plaque': case 'evse': { const on = loadOn(); const ic = { ce: '🚿', plaque: '🔥', evse: '🚗' }[c.type]; g += txt(45, 46, ic, 'clab big') + (on ? `<rect x="${X + 6}" y="${Y + 26}" width="${w - 12}" height="30" rx="6" class="loadon"/>` : '') + txt(w / 2, 64, lab + (on ? ' · ON' : ''), 'clab sm' + (on ? ' okc2' : '')); break; }
    case 'voyant': { const on = loadOn(); g += `<circle cx="${X + 30}" cy="${Y + 34}" r="11" style="fill:${on ? c.col : 'transparent'}" class="vy" ${on ? 'filter="url(#glow)"' : ''}/>` + txt(30, 60, lab, 'clab sm'); break; }
    case 'sonn': { const on = loadOn(); g += txt(35, 40, '🔔', 'clab big' + (on ? ' ring' : '')) + txt(35, 58, lab + (on ? ' DRING' : ''), 'clab sm' + (on ? ' okc2' : '')); break; }
    case 'tr': case 'min': g += coil(10, 26, st.on && c.type === 'min') + ln(68, 22, 68, 30) + (st.on ? ln(68, 30, 68, 50) : ln(68, 30, 80, 46)) + ln(68, 50, 68, 58) + txt(45, 70, lab + (c.type === 'min' ? ' ⏱' : ''), 'clab sm'); break;
    case 'ct': g += coil(6, 26, st.on) + [50, 80].map(x => st.on ? ln(x, 24, x, 56) : ln(x, 24, x + 10, 52)).join('') + txt(55, 70, lab, 'clab sm'); break;
    case 'ka': { const el = st.on && s ? Math.min(3, s.clock - st.since) : 0; g += coil(6, 26, st.on) + ln(62, 22, 62, 30) + (st.done ? ln(62, 30, 76, 56) : ln(62, 30, 48, 56)) + txt(55, 72, lab + (st.on && !st.done ? ' ' + fmt(3 - el, 1) + ' s' : ''), 'clab sm'); break; }
    case 'det': case 'crep': { const ic = c.type === 'det' ? (st.cond ? '🚶' : '·') : (st.cond ? '🌙' : '☀️'); g += txt(45, 44, ic, 'clab big') + txt(45, 58, lab + (st.pw ? '' : ' (non alimenté)'), 'clab sm') + act('t'); break; }
    case 'horl': g += txt(50, 40, '🕒', 'clab big') + (st.cond ? ln(82, 24, 82, 48) : ln(82, 24, 92, 44)) + txt(42, 58, lab + (st.cond ? ' · PLAGE' : ' · hors plage'), 'clab sm') + act('t'); break;
    case 'linky': g += txt(55, 22, '⚡ Compteur', 'clab sm') + txt(55, 38, st.hc ? '🌙 Heures creuses' : '☀️ Heures pleines', 'clab sm') + act('t'); break;
    case 'trf': g += `<circle cx="${X + 38}" cy="${Y + 40}" r="13" class="sym"/><circle cx="${X + 52}" cy="${Y + 40}" r="13" class="sym ${st.on ? 'trfon' : ''}"/>` + txt(45, 72, lab, 'clab sm'); break;
    case 'id': case 'dj': case 'agcp': g += (st.on ? ln(22, 24, 22, 66) + ln(58, 24, 58, 66) : ln(22, 24, 34, 60) + ln(58, 24, 70, 60)) + `<line x1="${X + 22}" y1="${Y + 45}" x2="${X + 58}" y2="${Y + 45}" class="sym dash"/>` + txt(40, 84, lab + (st.on ? '' : ' · OFF'), 'clab sm') + act('t'); break;
    case 'fu': g += `<rect x="${X + 13}" y="${Y + 20}" width="14" height="22" class="sym"/>` + ln(20, 20, 20, 42) + txt(20, 56, lab, 'clab sm'); break;
    case 'q3': g += [20, 60, 100].map(x => st.on ? ln(x, 24, x, 56) : ln(x, 24, x + 12, 52)).join('') + txt(60, 70, lab + (st.on ? '' : ' · OUVERT'), 'clab sm') + act('t'); break;
    case 'km': g += [16, 40, 64].map(x => st.on ? ln(x, 24, x, 66) : ln(x, 24, x + 10, 60)).join('') + (st.on ? ln(94, 24, 94, 66) + ln(142, 24, 142, 66) + ln(118, 24, 128, 60) : ln(94, 24, 104, 60) + ln(142, 24, 152, 60) + ln(118, 24, 118, 66)) + coil(162, 30, st.on) + txt(95, 84, lab, 'clab sm'); break;
    case 'rt': g += [16, 40, 64].map(x => `<polyline points="${X + x},${Y + 24} ${X + x + 5},${Y + 32} ${X + x - 5},${Y + 40} ${X + x + 5},${Y + 48} ${X + x},${Y + 56}" class="sym" fill="none"/>`).join('') + (st.trip ? ln(100, 24, 110, 52) + ln(132, 24, 132, 56) : ln(100, 24, 100, 56) + ln(132, 24, 142, 52)) + txt(80, 72, lab + (st.trip ? ' · DÉCLENCHÉ' : ' (toucher = surcharge)'), 'clab sm' + (st.trip ? ' badc2' : '')) + act('t'); break;
    case 'motor': case 'motor6': { const m6 = c.type === 'motor6'; const cx = m6 ? 75 : 60, cy = m6 ? 55 : 52; let m = 'off', cp = '';
      if (s) { if (m6) { const r = s.m6(c.id); m = r.st === 'Y' || r.st === 'D' ? r.dir : r.st; cp = r.st === 'Y' ? 'étoile Y' : r.st === 'D' ? 'triangle Δ' : ''; } else m = s.motor(c.id); }
      g += `<circle cx="${X + cx}" cy="${Y + cy}" r="24" class="sym" fill="none"/>` + txt(cx, cy - 2, 'M', 'clab') + txt(cx, cy + 12, '3~', 'clab sm');
      if (m === 'fwd' || m === 'rev') g += `<g class="spin ${m}" style="transform-origin:${X + cx}px ${Y + cy}px"><path d="M${X + cx},${Y + cy - 30} a30,30 0 0,1 28,18" class="arrow" fill="none"/><polygon points="${X + cx + 28},${Y + cy - 12} ${X + cx + 22},${Y + cy - 22} ${X + cx + 33},${Y + cy - 21}" class="arrowh"/></g>` + txt(w - 22, hh - 6, (m === 'fwd' ? '↻' : '↺') + (cp ? ' ' + cp : ''), 'clab sm okc2');
      if (m === 'fault') g += txt(w / 2, hh - 6, '⚠ grogne : phase/couplage', 'clab sm badc2'); break; }
    case 'volet': { const p = st.pos / 10; g += `<rect x="${X + 20}" y="${Y + 26}" width="70" height="52" class="sym"/><rect x="${X + 21}" y="${Y + 27}" width="68" height="${50 * (1 - p)}" class="shutter"/>` + txt(55, 88, lab + (s ? { up: ' ▲', down: ' ▼', fault: ' ⚠', stop: '' }[s.volet(c.id)] : ''), 'clab sm'); break; }
    case 'fc': { const ca = s && s.by[c.cart]; const a = ca && (c.side === 'R' ? ca.st.pos >= 5.999 : ca.st.pos <= 0.001); g += (a ? ln(18, 24, 18, 42) + ln(52, 24, 62, 38) : ln(18, 24, 28, 38) + ln(52, 24, 52, 42)) + txt(35, 58, lab + (a ? ' ●' : ''), 'clab sm' + (a ? ' okc2' : '')); break; }
    case 'cart': { const ca = s ? s.by[c.id].st : st; const x0 = 30, x1 = 300, px = x0 + (x1 - x0) * ca.pos / 6; g += ln(x0 - 10, 44, x1 + 10, 44) + `<rect x="${X + px - 22}" y="${Y + 14}" width="44" height="24" rx="4" class="cartb"/>` + `<circle cx="${X + px - 12}" cy="${Y + 40}" r="4" class="dot"/><circle cx="${X + px + 12}" cy="${Y + 40}" r="4" class="dot"/>` + txt(x0 - 10, 12, '◀ S4', 'clab sm') + txt(x1 + 4, 12, 'S3 ▶', 'clab sm') + txt(165, 12, lab, 'clab sm'); break; }
  }
  return g + '</g>';
}

// ---------- Niveau (jeu / épreuve) ----------
function viewWLevel(m, arg) {
  const id = typeof arg === 'string' ? arg : arg.id; const exam = typeof arg === 'object' && arg.exam;
  const lv = WLEVELS.find(l => l.id === id); const sv = S.wire[id] = S.wire[id] || {};
  newWB(lv, exam ? 'exam' : 'play', exam ? [] : (sv.w || []));
  if (exam) WB.exam = { start: nowS(), limit: (lv.diff >= 3 ? 25 : 15) * 60, ohm: 0, powered: false, pen: [] };
  m.innerHTML = `<button class="back" onclick="wStop();nav('wire')">‹ Atelier</button>
  <div class="small">${exam ? '⏱ ÉPREUVE CHRONOMÉTRÉE · ' : ''}${lv.dom} · ${'●'.repeat(lv.diff)}</div><h1>${lv.title}</h1>
  ${exam ? '' : `<div class="chips2"><button class="${S.settings.schOnly ? '' : 'on'}" onclick="S.settings.schOnly=false;save();nav('wlevel','${id}')">📝 Guidé</button><button class="${S.settings.schOnly ? 'on' : ''}" onclick="S.settings.schOnly=true;save();nav('wlevel','${id}')">📄 Sur schéma seul</button></div>`}
  ${exam || S.settings.schOnly ? `<p class="small"><b>Nomenclature :</b> ${lv.mat}</p>` : `<p class="small"><b>Objectif :</b> ${lv.goal}<br><b>Matériel :</b> ${lv.mat}</p>`}
  <details class="card schcard" ${exam || S.settings.schOnly ? 'open' : ''}><summary><b>📄 Dossier technique : schéma${SCHEMAS[lv.id] && SCHEMAS[lv.id].length > 1 ? 's' : ''}</b></summary>${schemaSVG(lv)}<p class="small">Repères normalisés : S = commande, KM = contacteur, F = protection, Q = sectionnement, H = signalisation, E = éclairage, M = moteur.</p></details>
  <div id="wtools"></div><div id="wbanner"></div>
  <div class="board ${S.settings.wzoom && lv.diff === 3 ? 'zoom' : ''}" id="wboard"><svg id="wsvg" viewBox="0 0 360 ${lv.h}"></svg></div>
  <div class="wtools2"><button class="btn ghost" onclick="wZoom()">🔍 Zoom</button><button class="btn ghost" onclick="wUndo()">↶</button><button class="btn ghost" onclick="wClear()">Tout effacer</button>${exam ? `<button class="btn" onclick="wExamEnd()">Rendre ma copie</button>` : `${S.settings.schOnly ? '' : '<button class="btn ghost" onclick="wHint()">💡 Indice</button>'}<button class="btn ghost" onclick="wSol(this)">Solution</button>`}</div>
  <div id="whint"></div><div id="wres"></div>`;
  wTools(); wDraw();
}
function wTools() {
  const el = $('#wtools'); if (!el) return; if (WB.mode === 'diag') return wDiagTools();
  const sbx = WB.mode === 'sbx';
  el.innerHTML = `<div class="wtop"><span class="chiptime">⏱ <span id="wtime">${wTimeTxt()}</span></span>${WB.mode === 'exam' ? `<span class="small">Autocontrôle : ${WB.exam.ohm} mesure(s) Ω</span>` : ''}</div>
  <div class="chips">${Object.keys(WCOL).map(k => `<button class="chip ${WB.col === k ? 'on' : ''}" title="${WCOLNAME[k]}" onclick="wSetCol('${k}')" style="background:${k === 'vj' ? 'repeating-linear-gradient(45deg,#2e9e3e 0 5px,#f2d21b 5px 10px)' : WCOL[k]}"></button>`).join('')}</div>
  <div class="actions" style="margin:8px 0"><button class="btn ${WB.live ? 'bad' : 'good'}" onclick="wLive()">${WB.live ? '⏻ Couper le courant' : '⚡ Mettre sous tension'}</button>${WB.mode === 'play' ? '<button class="btn" onclick="wCheck()">✓ Vérifier</button>' : ''}</div>
  ${wMeterBar()}
  ${WB.selW !== null ? `<div class="ctx">Fil ${WB.wires[WB.selW][0]} → ${WB.wires[WB.selW][1]} (${WCOLNAME[WB.wires[WB.selW][2]]}) <button class="btn ghost" onclick="wDelW()">🗑 Supprimer</button> <button class="btn ghost" onclick="wRecol()">→ ${WCOLNAME[WB.col]}</button></div>` :
    sbx && WB.selC ? `<div class="ctx">Composant <b>${WB.selC}</b> <button class="btn ghost" onclick="wSbxDel()">🗑 Supprimer</button></div>` :
    WB.meter !== 'off' ? (WB.live ? '<p class="small">Multimètre en main : touche un bouton-poussoir pour le maintenir enfoncé pendant la mesure.</p>' : '') : WB.live ? '<p class="small">Sous tension : touche interrupteurs et disjoncteurs, maintiens les boutons-poussoirs, change jour/nuit, présence, heures creuses… Les fils sous tension s\'éclairent (rouge = phase, bleu = neutre, vert = TBTS).</p>' : `<p class="small">Couleur : <b>${WCOLNAME[WB.col]}</b>${WB.sel ? ` · borne <b>${WB.sel}</b> sélectionnée → touche la 2e borne` : ' · touche une borne pour commencer un fil'}${sbx ? ' · fais glisser les composants pour les placer' : ''}</p>`}`;
}
function wHint() { const h = WB.lv.hints; WB.hint = Math.min(h.length, WB.hint + 1); $('#whint').innerHTML = `<div class="tip">${h.slice(0, WB.hint).map((x, i) => `💡 ${i + 1}. ${x}`).join('<br>')}</div>`; }
function wSol(b) { if (!b.dataset.c) { b.dataset.c = 1; b.textContent = 'Sûr ? (note non comptée)'; return; } wPush(); WB.wires = WB.lv.sol.map(w => w.slice()); S.wire[WB.lv.id].solSeen = true; wSave(); b.textContent = 'Solution affichée'; wRefresh(); }
function wResultHTML(r, extra) {
  const stars = r.note >= 20 ? '⭐⭐⭐' : r.note >= 14 ? '⭐⭐' : r.note >= 10 ? '⭐' : '';
  return `<div class="hero center"><div class="big">${fmt(r.note, 1)}<small>/20</small></div><p>${stars || 'Continue !'}${r.cap ? `<br><span class="small">${r.cap}</span>` : ''}${extra || ''}</p></div>
  <h2>Fonctionnement (14 pts)</h2>${r.func.map(x => `<div class="chk ${x.ok ? 'ok' : 'ko'}">${x.ok ? '✅' : '❌'} ${x.label}</div>`).join('')}
  <h2>Règles de l'art (6 pts)</h2>${r.rules.map(x => `<div class="chk ${x.ok ? 'ok' : 'ko'}">${x.ok ? '✅' : '❌'} ${x.label}</div>`).join('')}`;
}
function wRecord(mode, note, pole) { S.tests.push({ date: new Date().toLocaleDateString('fr-FR') + ' ' + new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }), mode, note, pole }); S.grades[pole] = (S.grades[pole] || []).concat(note).slice(-12); markActive(); }
function wCheck() {
  const r = wGrade(WB.lv, WB.wires); const sv = S.wire[WB.lv.id]; const counted = !sv.solSeen; const el = nowS() - (WB.t0 || nowS());
  if (counted) { sv.best = Math.max(sv.best || 0, r.note); if (r.note >= 20 && WB.t0 && (!sv.time || el < sv.time)) sv.time = el; wRecord('Câblage : ' + WB.lv.title, r.note, 'P2'); }
  save(); const i = WLEVELS.indexOf(WB.lv);
  $('#wres').innerHTML = wResultHTML(r, counted ? (r.note >= 20 && WB.t0 ? `<br><span class="small">Temps : ${mmss(el)}${sv.time === el ? ' · nouveau record !' : ''}</span>` : '') : '<br><span class="small">Solution consultée : note non enregistrée</span>') +
   (r.note >= 20 && i < WLEVELS.length - 1 ? `<div class="actions"><span></span><button class="btn" onclick="nav('wlevel','${WLEVELS[i + 1].id}')">Niveau suivant ›</button></div>` : '');
  $('#wres').scrollIntoView({ behavior: 'smooth' });
}
function wExamStart() { const pool = WLEVELS.filter(l => l.diff >= 2); const lv = pick(pool); nav('wlevel', { id: lv.id, exam: true }); }
function wExamEnd() {
  const b = event && event.target; if (b && !b.dataset.c) { b.dataset.c = 1; b.textContent = 'Confirmer : rendre la copie'; return; }
  const E = WB.exam; const r = wGrade(WB.lv, WB.wires); const el = nowS() - E.start; const over = Math.max(0, Math.ceil((el - E.limit) / 60));
  if (over) E.pen.push([`Dépassement du temps (${over} min)`, -over]);
  const note = Math.max(0, Math.min(20, Math.round((r.note + E.pen.reduce((a, p) => a + p[1], 0)) * 10) / 10));
  S.wexam.push({ title: WB.lv.title, date: new Date().toLocaleDateString('fr-FR'), time: el, note }); wRecord('Épreuve E31 : ' + WB.lv.title, note, 'P2'); save(); wStop(); WB.live = false;
  $('#main').innerHTML = `<button class="back" onclick="nav('wire')">‹ Atelier</button><h1>Épreuve : ${WB.lv.title}</h1>
   <div class="hero center"><div class="small">Note finale</div><div class="big">${fmt(note, 1)}<small>/20</small></div><p class="small">Montage ${fmt(r.note, 1)}/20 · temps ${mmss(el)} / ${mmss(E.limit)}</p></div>
   ${E.pen.length ? '<h2>Pénalités</h2>' + E.pen.map(p => `<div class="chk ko">${p[1]} pt · ${p[0]}</div>`).join('') : '<div class="chk ok">✅ Méthode respectée : autocontrôle avant mise sous tension, aucun court-circuit, dans les temps</div>'}
   ${wResultHTML(r)}<div class="actions"><button class="btn ghost" onclick="nav('wlevel','${WB.lv.id}')">S'entraîner sur ce montage</button><button class="btn" onclick="wExamStart()">Nouvelle épreuve</button></div>`;
  window.scrollTo(0, 0);
}

// ---------- Dépannage (E32) ----------
function viewWDiag(m, id) {
  const D = DIAGS.find(d => d.id === id); const lv = WLEVELS.find(l => l.id === D.lvl);
  const wires = lv.sol.map(w => { const cut = D.fault.cut && ((w[0] === D.fault.cut[0] && w[1] === D.fault.cut[1]) || (w[1] === D.fault.cut[0] && w[0] === D.fault.cut[1])); return cut ? [w[0], w[1], w[2], 1] : w.slice(); });
  newWB(lv, 'diag', wires); WB.live = true; WB.diag = { D, faults: JSON.parse(JSON.stringify(D.fault.comps || {})), cons: [], pen: [], repaired: false, orderErr: false, measBefore: 0, done: false };
  WB.sim = wSim({ faults: WB.diag.faults }); if (lv.comps.some(c => c.type === 'q3')) 0;
  m.innerHTML = `<button class="back" onclick="wStop();nav('wire')">‹ Atelier</button>
  <div class="small">🔧 DÉPANNAGE · ${lv.dom} · installation « ${lv.title} »</div><h1>${D.title}</h1>
  <div class="ctx"><b>Le client :</b> ${D.client}</div>
  <details class="card schcard"><summary><b>📄 Schéma de l'installation</b></summary>${schemaSVG(lv)}</details>
  <p class="small"><b>Ta mission :</b> 1) observer et mesurer sous tension (V~) · 2) consigner · 3) contrôler hors tension (Ω) · 4) désigner et remplacer l'élément défectueux · 5) remettre en service et essayer.</p>
  <div id="wtools"></div><div id="wbanner"></div>
  <div class="board ${S.settings.wzoom && lv.diff === 3 ? 'zoom' : ''}" id="wboard"><svg id="wsvg" viewBox="0 0 360 ${lv.h}"></svg></div>
  <div class="wtools2"><button class="btn ghost" onclick="wZoom()">🔍 Zoom</button></div><div id="wlog"></div><div id="wres"></div>`;
  wTools(); wDraw();
}
function wDiagTools() {
  const g = WB.diag, cons = g.cons; const steps = [['sep', 'Séparer'], ['cond', 'Condamner'], ['ident', 'Identifier'], ['vat', 'VAT']]; const consOK = cons.length === 4;
  $('#wtools').innerHTML = `<div class="wtop"><span class="chiptime ${WB.sim.off ? 'cons' : 'hot'}">${WB.sim.off ? (consOK ? '🔒 Consignée' : '⚠ Hors tension, consignation incomplète') : '🔴 Installation sous tension'}</span><span class="small">${WB.nMeas} mesure(s)</span></div>
  ${wMeterBar()}
  <div class="sect">Consignation (NF C 18-510)</div>
  <div class="steps">${steps.map(([k, l], i) => `<button class="${cons.includes(k) ? 'done' : ''}" onclick="wCons('${k}')">${cons.includes(k) ? '✅' : i + 1} ${l}</button>`).join('')}</div>
  <div class="actions" style="margin:10px 0"><button class="btn ${WB.desig ? 'bad' : ''}" onclick="wDesigToggle()">${WB.desig ? 'Annuler la désignation' : '🎯 Désigner l\'élément défectueux'}</button><button class="btn good" onclick="wDiagEnd()">🔓 Remettre en service et essayer</button></div>
  ${WB.desig ? '<p class="small"><b>Touche le composant ou le fil</b> que tu veux remplacer / resserrer.</p>' : '<p class="small">Sous tension, tu peux manipuler l\'installation pour observer le symptôme (toucher les interrupteurs, appuyer sur les BP).</p>'}`;
  const lg = $('#wlog'); if (lg) lg.innerHTML = WB.log.length ? `<div class="card"><b>Relevés</b><div class="small">${WB.log.join('<br>')}</div></div>` : '';
}
function wCons(k) {
  const order = ['sep', 'cond', 'ident', 'vat'], g = WB.diag; if (g.cons.includes(k)) return;
  if (g.cons.length !== order.indexOf(k)) { if (!g.orderErr) { g.orderErr = true; g.pen.push(['Consignation dans le désordre (séparer → condamner → identifier → VAT)', -2]); } toast('Ordre : séparer, condamner, identifier, puis VAT.'); return; }
  g.cons.push(k);
  if (k === 'sep') { WB.sim.setOff(true); toast('Installation séparée de l\'alimentation.'); }
  if (k === 'cond') toast('Cadenas + pancarte « Ne pas manœuvrer, travaux » posés.');
  if (k === 'ident') toast('Ouvrage identifié sur le lieu de travail.');
  if (k === 'vat') { WB.log.unshift('VAT (VAT testé avant/après) : 0 V entre phases, phase-neutre, phase-PE ✓'); toast('Absence de tension vérifiée ✓'); }
  wTools(); wDraw();
}
function toast(t) { const el = document.createElement('div'); el.className = 'toast'; el.textContent = t; document.body.appendChild(el); setTimeout(() => el.remove(), 2200); }
function wDesigToggle() { WB.desig = !WB.desig; WB.meter = 'off'; WB.mSel = null; wTools(); wDraw(); }
function wDesig(tg) {
  const g = WB.diag; WB.desig = false; const want = g.D.target; const same = (a, b) => { if (a.startsWith('w:') && b.startsWith('w:')) { const x = a.slice(2).split('|').sort().join('|'), y = b.slice(2).split('|').sort().join('|'); return x === y; } return a === b; };
  const name = tg.startsWith('c:') ? 'le composant ' + tg.slice(2) : 'le fil ' + tg.slice(2).replace('|', ' → ');
  if (!WB.nMeas && !g.noMeas) { g.noMeas = true; g.pen.push(['Désignation sans aucune mesure préalable', -2]); }
  if (!same(tg, want)) { g.pen.push([`Mauvais diagnostic : ${name} n'était pas en défaut (remplacement inutile)`, -3]); toast('❌ Ce n\'est pas l\'élément défectueux.'); wTools(); wDraw(); return; }
  if (g.cons.length < 4) { if (!g.liveRep) { g.liveRep = true; g.pen.push(['Intervention tentée sans consignation complète (danger !)', -4]); } toast('🛑 Bien vu, mais consigne d\'abord (séparer, condamner, identifier, VAT) !'); wTools(); wDraw(); return; }
  g.repaired = true; if (want.startsWith('w:')) WB.wires.forEach(w => { w.length = 3; }); else delete g.faults[want.slice(2)];
  WB.sim = wSim({ faults: g.faults, off: true }); toast('🔧 Élément remplacé / resserré.'); WB.log.unshift('Intervention : ' + name + ' remplacé(e) / resserré(e)'); wTools(); wDraw();
}
function wDiagEnd() {
  const g = WB.diag; if (g.cons.length) { g.cons = []; WB.sim.setOff(false); }
  if (!g.repaired) { WB.sim = wSim({ faults: g.faults }); toast('Remis sous tension… le défaut est toujours là.'); wTools(); wDraw(); return; }
  if (g.ohmPen === undefined && WB.ohmLive) { g.ohmPen = true; g.pen.push([`Mesure(s) de résistance sous tension (${WB.ohmLive})`, -2 * Math.min(2, WB.ohmLive)]); }
  if (WB.nMeas > 15) g.pen.push(['Trop de mesures : méthode de recherche à structurer', -2]);
  const lv = WB.lv; const r = wGrade(lv, WB.wires.map(w => w.slice(0, 3))); const okRun = r.func.every(x => x.ok);
  let note = 20 + g.pen.reduce((a, p) => a + p[1], 0); if (!okRun) note = Math.min(note, 8); note = Math.max(0, note);
  const sv = S.wdiag[g.D.id] = S.wdiag[g.D.id] || {}; sv.best = Math.max(sv.best || 0, note); wRecord('Dépannage : ' + g.D.title, note, 'P4'); save(); wStop();
  $('#main').innerHTML = `<button class="back" onclick="nav('wire')">‹ Atelier</button><h1>${g.D.title} — dépannage terminé</h1>
   <div class="hero center"><div class="big">${fmt(note, 1)}<small>/20</small></div><p class="small">${WB.nMeas} mesure(s) · essais de remise en service ${okRun ? 'réussis ✅' : 'incomplets ❌'}</p></div>
   <h2>Ce qu'il fallait trouver</h2><div class="card"><p class="small">${g.D.why}</p></div>
   ${g.pen.length ? '<h2>Pénalités</h2>' + g.pen.map(p => `<div class="chk ko">${p[1]} pt · ${p[0]}</div>`).join('') : '<div class="chk ok">✅ Méthode parfaite : mesures, consignation dans l\'ordre, bon diagnostic</div>'}
   <div class="card"><b>La méthode en 6 étapes</b><ol class="small"><li>Écouter le client, constater le symptôme.</li><li>Analyser le schéma : quelles parties marchent, lesquelles non ?</li><li>Mesurer sous tension (V) de proche en proche pour localiser.</li><li>Consigner : séparer, condamner, identifier, VAT.</li><li>Confirmer hors tension (Ω, continuité), remplacer.</li><li>Déconsigner, essayer, rendre compte au client.</li></ol></div>
   <div class="actions"><button class="btn ghost" onclick="nav('wdiag','${g.D.id}')">Recommencer</button><button class="btn" onclick="S.settings.wtab='dg';nav('wire')">Autres pannes</button></div>`;
  window.scrollTo(0, 0);
}

// ---------- Atelier libre ----------
const SBX_PRE = { sw: 'S', sw2: 'S', vv: 'S', perm: 'S', bp: 'S', bpnf: 'S', bp2: 'S', au: 'AU', invv: 'S', lamp: 'E', socket: 'X', ce: 'CE', plaque: 'PL', evse: 'B', voyant: 'H', sonn: 'H', tr: 'KL', min: 'KA', ct: 'K', ka: 'KT', det: 'D', crep: 'CR', horl: 'HO', linky: 'C', trf: 'T', id: 'ID', agcp: 'AG', dj: 'Q', fu: 'FU', q3: 'Q', km: 'KM', rt: 'F', motor: 'M', motor6: 'M', volet: 'V' };
const SBX_CAT = [['Commande', ['sw', 'sw2', 'vv', 'perm', 'invv', 'bp', 'bpnf', 'bp2', 'au']], ['Récepteurs', ['lamp', 'socket', 'voyant', 'sonn', 'ce', 'plaque', 'evse', 'volet', 'motor', 'motor6']], ['Appareillage', ['tr', 'min', 'ct', 'ka', 'det', 'crep', 'horl', 'linky', 'trf', 'km', 'rt']], ['Protection', ['agcp', 'id', 'dj', 'fu', 'q3']]];
function viewWSbx(m) {
  if (!S.sbx) S.sbx = { net: 'src1', comps: [C('P', 'src1', 95, 10)], wires: [] };
  const lv = { id: 'sbx', title: 'Atelier libre', comps: S.sbx.comps, get h() { return Math.max(420, ...this.comps.map(c => c.y + WTYPES[c.type].h + 80)); }, check() {} };
  newWB(lv, 'sbx', S.sbx.wires);
  m.innerHTML = `<button class="back" onclick="wStop();nav('wire')">‹ Atelier</button><h1>Atelier libre</h1>
  <div class="actions"><button class="btn ghost" onclick="wSbxNet()">Réseau : ${S.sbx.net === 'src1' ? 'monophasé 230 V' : 'triphasé 230/400 V'} ⇄</button><button class="btn ghost" onclick="wSbxReset()">Tout vider</button></div>
  <details class="card"><summary><b>➕ Ajouter un composant</b></summary>${SBX_CAT.map(([cat, list]) => `<div class="sect">${cat}</div><div class="pal">${list.map(t => `<button onclick="wSbxAdd('${t}')">${WTYPES[t].name}</button>`).join('')}</div>`).join('')}</details>
  <div id="wtools"></div><div id="wbanner"></div>
  <div class="board" id="wboard"><svg id="wsvg" viewBox="0 0 360 420"></svg></div>
  <div class="wtools2"><button class="btn ghost" onclick="wZoom()">🔍 Zoom</button><button class="btn ghost" onclick="wUndo()">↶</button><button class="btn ghost" onclick="wClear()">Effacer les fils</button></div>`;
  wTools(); wDraw();
}
function wSbxAdd(t) { const pre = SBX_PRE[t]; let n = 1; while (S.sbx.comps.some(c => c.id === pre + n)) n++; const y = Math.max(...S.sbx.comps.map(c => c.y + WTYPES[c.type].h)) + 30;
  const extra = t === 'trf' ? { v: 12, label: 'T' + n + ' 230/12 V' } : t === 'voyant' ? { col: '#3ccf8e' } : {}; S.sbx.comps.push(C(pre + n, t, 10, y, extra)); save(); if (WB.live) WB.sim = wSim(); wDraw(); toast(WTYPES[t].name + ' ajouté en bas du plateau'); }
function wSbxDel() { const id = WB.selC; if (id === 'P') return; S.sbx.comps.splice(S.sbx.comps.findIndex(c => c.id === id), 1); WB.wires = WB.wires.filter(w => !w[0].startsWith(id + '.') && !w[1].startsWith(id + '.')); WB.selC = null; wSave(); wRefresh(); }
function wSbxNet() { const b = event.target; if (!b.dataset.c) { b.dataset.c = 1; b.textContent = 'Changer de réseau ? (fils de l\'alimentation effacés)'; return; }
  S.sbx.net = S.sbx.net === 'src1' ? 'src3' : 'src1'; const p = S.sbx.comps.find(c => c.id === 'P'); p.type = S.sbx.net; p.x = S.sbx.net === 'src1' ? 95 : 15; S.sbx.wires = S.sbx.wires.filter(w => !w[0].startsWith('P.') && !w[1].startsWith('P.')); save(); nav('wsbx'); }
function wSbxReset() { const b = event.target; if (!b.dataset.c) { b.dataset.c = 1; b.textContent = 'Confirmer : tout vider'; return; } S.sbx = null; save(); nav('wsbx'); }
let WDRAG = null;
function wDragStart(e, id) {
  const svg = $('#wsvg'); const c = WB.lv.comps.find(x => x.id === id); const pt = svgPt(svg, e); WDRAG = { id, dx: pt.x - c.x, dy: pt.y - c.y, moved: false, sx: pt.x, sy: pt.y };
  svg.setPointerCapture && svg.setPointerCapture(e.pointerId);
  svg.onpointermove = ev => { if (!WDRAG) return; const p = svgPt(svg, ev); if (Math.abs(p.x - WDRAG.sx) + Math.abs(p.y - WDRAG.sy) > 4) WDRAG.moved = true; if (!WDRAG.moved) return; ev.preventDefault();
    c.x = Math.max(0, Math.min(360 - WTYPES[c.type].w, Math.round(p.x - WDRAG.dx))); c.y = Math.max(0, Math.round(p.y - WDRAG.dy)); if (!WDRAG.raf) WDRAG.raf = requestAnimationFrame(() => { if (WDRAG) WDRAG.raf = null; wDraw(); }); };
  svg.onpointerup = () => { if (WDRAG && !WDRAG.moved) { WB.selC = WB.selC === id ? null : id; WB.sel = null; WB.selW = null; wTools(); } WDRAG = null; svg.onpointermove = null; save(); wDraw(); };
}
function svgPt(svg, e) { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); }
