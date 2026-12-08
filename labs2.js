// ==== LABOS : réseaux communicants + automate programmable ====
// ---------- RÉSEAUX ----------
const RJ = { B: ['blanc-orange', 'orange', 'blanc-vert', 'bleu', 'blanc-bleu', 'vert', 'blanc-marron', 'marron'], A: ['blanc-vert', 'vert', 'blanc-orange', 'bleu', 'blanc-bleu', 'orange', 'blanc-marron', 'marron'] };
const RJC = { orange: '#f08a1c', vert: '#2e9e3e', bleu: '#1f6fe0', marron: '#7a4a1f' };
const rjStyle = n => { const w = n.startsWith('blanc-'), c = RJC[n.replace('blanc-', '')]; return w ? `background:repeating-linear-gradient(90deg,#fff 0 6px,${c} 6px 10px)` : `background:${c}`; };
let NT = null;
function viewNet(m) {
  if (!NT) NT = { step: 0, score: { rj: 0, ip: 0, dg: 0 }, norm: pick(['A', 'B']), seq: [], ipTries: 0, dgOk: 0, dgI: 0 };
  const steps = ['1 · Sertir une RJ45', '2 · Adresser le réseau', '3 · Diagnostiquer'];
  let body = '';
  if (NT.step === 0) { const sh = NT.sh || (NT.sh = shuffle(RJ[NT.norm].slice()));
    body = `<p class="small">Tu sertis une prise RJ45 en <b>T568${NT.norm}</b>. Touche les fils dans l'ordre des broches, de 1 à 8 (languette vers le bas, contacts face à toi).</p>
     <div class="rjslots">${[...Array(8)].map((_, k) => `<div class="rjs">${NT.seq[k] ? `<i style="${rjStyle(NT.seq[k])}"></i>` : ''}<span>${k + 1}</span></div>`).join('')}</div>
     <div class="pal">${sh.map(n => `<button class="rjw" ${NT.seq.includes(n) ? 'disabled' : ''} onclick="netRj('${n}')"><i style="${rjStyle(n)}"></i>${n}</button>`).join('')}</div>
     <div class="actions"><button class="btn ghost" onclick="NT.seq=[];viewNet($('#main'))">Recommencer</button><span></span></div>`;
  }
  if (NT.step === 1) { if (!NT.dev) netIpInit();
    body = `<p class="small">La box (passerelle) est en <b>192.168.1.1 / 255.255.255.0</b>. Certains appareils sont mal configurés : corrige l'adresse IP, le masque ou la passerelle pour que tout communique avec la box et entre eux.</p>
     ${NT.dev.map((d, k) => `<div class="card"><b>${d.n}</b> ${d.res ? `<span class="badge ${d.res === 'ok' ? 'ok' : 'bad'}">${d.res === 'ok' ? 'ping OK' : d.res}</span>` : ''}<div class="ipg"><label>IP<input data-d="${k}" data-f="ip" value="${d.ip}"></label><label>Masque<input data-d="${k}" data-f="mask" value="${d.mask}"></label><label>Passerelle<input data-d="${k}" data-f="gw" value="${d.gw}"></label></div></div>`).join('')}
     <div class="actions"><span class="small">${NT.ipTries} test(s)</span><button class="btn" onclick="netPing()">📡 Tester (ping)</button></div>`; }
  if (NT.step === 2) { const s = NETDG[NT.dgI];
    body = s ? `<div class="card"><div class="small">Panne ${NT.dgI + 1}/${NETDG.length}</div><p class="q">${s.q}</p>${s.o.map((o, k) => `<button class="opt" onclick="netDg(${k},this)">${o}</button>`).join('')}<div class="fb"></div></div>` : '';
  }
  if (NT.step === 3) { const note = Math.round((NT.score.rj + NT.score.ip + NT.score.dg) * 10) / 10; if (!NT.saved) { NT.saved = 1; labRecord('net', 'Labo réseaux', note, 'P3'); }
    body = `<div class="hero center"><div class="big">${fmt(note, 1)}<small>/20</small></div><p class="small">RJ45 ${fmt(NT.score.rj, 1)}/6 · adressage ${fmt(NT.score.ip, 1)}/8 · diagnostic ${fmt(NT.score.dg, 1)}/6</p></div><div class="actions"><span></span><button class="btn" onclick="NT=null;viewNet($('#main'))">Recommencer</button></div>`; }
  m.innerHTML = `<button class="back" onclick="NT=null;nav('labs')">‹ Labos</button><h1>Labo réseaux</h1><div class="steps" style="grid-template-columns:repeat(3,1fr)">${steps.map((s, k) => `<button class="${NT.step > k ? 'done' : ''}">${s}</button>`).join('')}</div>${body}`;
  m.querySelectorAll('[data-f]').forEach(inp => inp.onchange = () => { NT.dev[+inp.dataset.d][inp.dataset.f] = inp.value.trim(); });
}
function netRj(id) { NT.seq.push(id); if (NT.seq.length === 8) { const ok = NT.seq.filter((n, k) => n === RJ[NT.norm][k]).length; NT.score.rj = ok === 8 ? 6 : ok / 8 * 4;
    toast(ok === 8 ? '✅ Sertissage correct : T568' + NT.norm : `❌ ${ok}/8 broches justes. Ordre T568${NT.norm} : ${RJ[NT.norm].join(', ')}`); NT.step = 1; } viewNet($('#main')); }
function netIpInit() {
  const base = [['PC bureau', 10], ['Caméra entrée', 50], ['Caméra jardin', 51], ['Enregistreur (NVR)', 20], ['Imprimante', 30]].map(([n, h]) => ({ n, ip: '192.168.1.' + h, mask: '255.255.255.0', gw: '192.168.1.1' }));
  const errs = shuffle([d => { d.ip = '192.168.2.' + d.ip.split('.')[3]; }, d => { d.gw = '192.168.1.254'; }, d => { d.ip = '192.168.1.255'; }, d => { d.ip = '192.168.1.1'; }, d => { d.mask = '255.255.255.255'; }]).slice(0, 3);
  shuffle(base.map((_, k) => k)).slice(0, 3).forEach((k, i) => errs[i](base[k])); NT.dev = base; NT.errN = 3;
}
function ipOk(s) { const p = s.split('.'); return p.length === 4 && p.every(x => /^\d+$/.test(x) && +x >= 0 && +x <= 255); }
function netPing() {
  NT.ipTries++; const ips = NT.dev.map(d => d.ip); let all = true;
  NT.dev.forEach(d => { let r = 'ok'; const p = d.ip.split('.');
    if (!ipOk(d.ip) || !ipOk(d.gw)) r = 'adresse invalide'; else if (p.slice(0, 3).join('.') !== '192.168.1') r = 'hors du réseau 192.168.1.x'; else if (p[3] === '0' || p[3] === '255') r = '.0 / .255 réservées (réseau / diffusion)'; else if (d.ip === '192.168.1.1') r = 'conflit avec la box'; else if (ips.filter(x => x === d.ip).length > 1) r = 'adresse en double'; else if (d.mask !== '255.255.255.0') r = 'masque incorrect (/24 = 255.255.255.0)'; else if (d.gw !== '192.168.1.1') r = 'pas d\'accès Internet : passerelle fausse';
    d.res = r; if (r !== 'ok') all = false; });
  if (all) { NT.score.ip = Math.max(3, 8 - (NT.ipTries - 1) * 1.5); toast('✅ Tout le réseau communique'); setTimeout(() => { NT.step = 2; viewNet($('#main')); }, 900); }
  viewNet($('#main'));
}
const NETDG = [
 { q: 'Une caméra installée à 120 m du switch ne fonctionne pas, les autres oui. Le câble est en catégorie 6.', o: ['Le câble est trop long (100 m max en Ethernet cuivre)', 'Il faut un câble catégorie 5', 'La box est en panne', 'Le masque est faux'], a: 0, e: 'Un lien Ethernet cuivre ne doit pas dépasser 100 m : ajouter un switch intermédiaire ou passer en fibre.' },
 { q: 'Nouvelle caméra PoE : aucun voyant ne s\'allume une fois branchée sur le switch.', o: ['Le switch n\'est pas PoE (ou le port ne fournit pas assez de puissance)', 'L\'adresse IP est fausse', 'Le câble est trop court', 'Le Wi-Fi est coupé'], a: 0, e: 'Sans PoE, la caméra n\'est pas alimentée : aucun voyant. Un problème d\'IP n\'empêche pas la caméra de s\'allumer.' },
 { q: 'Après une recette, le testeur indique « paires 1-2 et 3-6 croisées » sur un lien.', o: ['Une extrémité est câblée en T568A et l\'autre en T568B', 'Le câble est trop long', 'Le PoE est actif', 'Le switch est saturé'], a: 0, e: 'Il faut la même norme aux deux bouts : on resertit une extrémité.' },
 { q: 'Deux appareils fonctionnent par intermittence et le PC affiche « conflit d\'adresse IP ».', o: ['Deux appareils ont la même adresse IP', 'Le câble est blindé', 'La passerelle est trop loin', 'Il manque une prise de terre'], a: 0, e: 'Chaque adresse doit être unique : utiliser le DHCP ou un plan d\'adressage avec des adresses fixes réservées.' },
 { q: 'Le PC accède aux caméras mais pas à Internet. IP 192.168.1.10/24, passerelle 192.168.1.254 (la box est en .1).', o: ['La passerelle est fausse', 'Le masque est faux', 'Le câble est coupé', 'Les caméras bloquent Internet'], a: 0, e: 'Le réseau local marche (même sous-réseau) mais la sortie vers Internet passe par la passerelle : elle doit être 192.168.1.1.' },
];
function netDg(k, b) { const s = NETDG[NT.dgI]; const good = k === s.a; if (good) NT.dgOk++; document.querySelectorAll('.opt').forEach((x, j) => { x.disabled = true; if (j === s.a) x.classList.add('good'); }); if (!good) b.classList.add('wrong');
  $('.fb').innerHTML = `<p class="${good ? 'okt' : 'badt'}">${good ? 'Exact' : 'Non'}</p><p class="small">${s.e}</p><button class="btn" onclick="NT.dgI++;if(NT.dgI>=NETDG.length){NT.score.dg=NT.dgOk/NETDG.length*6;NT.step=3;}viewNet($('#main'))">Suivant</button>`; }

// ---------- AUTOMATE (LADDER) ----------
const PLCX = [
 { id: 'p1', title: 'Marche / arrêt avec auto-maintien', io: { I1: 'S1 arrêt (câblé NF : 1 au repos)', I2: 'S2 marche (NO)', I3: 'F relais thermique (NF : 1 si OK)', Q1: 'KM1 moteur' }, machine: 'motor1',
   hint: 'Un bouton câblé NF donne 1 au repos : dans le programme, on le teste avec un contact NO ⊣ ⊢ (il « s\'ouvre » quand on appuie). Auto-maintien : Q1 en parallèle de I2.',
   sol: [{ a: [['I2', 0]], b: [['Q1', 0]], c: [['I1', 0], ['I3', 0]], q: 'Q1' }],
   test(t, E) { E('Au repos : Q1 = 0', !t.Q.Q1); t.set('I2', 1); E('Appui marche : Q1 = 1', t.Q.Q1); t.set('I2', 0); E('Marche relâché : Q1 reste à 1 (auto-maintien)', t.Q.Q1); t.set('I1', 0); E('Arrêt : Q1 = 0', !t.Q.Q1); t.set('I1', 1); E('Arrêt relâché : pas de redémarrage', !t.Q.Q1); t.set('I2', 1); t.set('I2', 0); t.set('I3', 0); E('Défaut thermique : Q1 = 0', !t.Q.Q1); t.set('I3', 1); E('Réarmement : pas de redémarrage seul', !t.Q.Q1); } },
 { id: 'p2', title: 'Inversion de sens avec verrouillage', io: { I1: 'S1 arrêt (NF)', I2: 'S2 avant', I3: 'S3 arrière', I4: 'F thermique (NF)', Q1: 'KM1 avant', Q2: 'KM2 arrière' }, machine: 'motor2',
   hint: 'Deux réseaux comme le précédent. Verrouillage : contact NC ⊣/⊢ de Q2 dans le réseau de Q1, et inversement.',
   sol: [{ a: [['I2', 0]], b: [['Q1', 0]], c: [['I1', 0], ['I4', 0], ['Q2', 1]], q: 'Q1' }, { a: [['I3', 0]], b: [['Q2', 0]], c: [['I1', 0], ['I4', 0], ['Q1', 1]], q: 'Q2' }],
   test(t, E) { E('Repos', !t.Q.Q1 && !t.Q.Q2); t.pulse('I2'); E('Avant', t.Q.Q1 && !t.Q.Q2); t.pulse('I3'); E('Arrière pendant l\'avant : refusé (verrouillage)', t.Q.Q1 && !t.Q.Q2); t.pulse0('I1'); E('Arrêt', !t.Q.Q1 && !t.Q.Q2); t.pulse('I3'); E('Arrière', t.Q.Q2 && !t.Q.Q1); t.pulse('I2'); E('Avant pendant l\'arrière : refusé', t.Q.Q2 && !t.Q.Q1); t.set('I4', 0); E('Défaut thermique : arrêt', !t.Q.Q1 && !t.Q.Q2); t.set('I4', 1); } },
 { id: 'p3', title: 'Chariot en va-et-vient automatique', io: { I1: 'S1 arrêt (NF)', I2: 'S2 départ', I3: 'fin de course droite (NO)', I4: 'fin de course gauche (NO)', Q1: 'KM1 → droite', Q2: 'KM2 ← gauche' }, machine: 'cart',
   hint: 'Q1 démarre par I2 OU I4 (arrivé à gauche), se maintient, s\'arrête sur I3. Q2 démarre par I3, s\'arrête sur I4. Ajoute les verrouillages.',
   sol: [{ a: [['I2', 0]], b: [['I4', 0]], c: [['I1', 0], ['I3', 1], ['Q2', 1]], q: 'M1' }, { a: [['M1', 0]], b: [['Q1', 0]], c: [['I1', 0], ['I3', 1], ['Q2', 1]], q: 'Q1' }, { a: [['I3', 0]], b: [['Q2', 0]], c: [['I1', 0], ['I4', 1], ['Q1', 1]], q: 'Q2' }],
   test(t, E) { E('Repos : chariot immobile', !t.Q.Q1 && !t.Q.Q2); t.pulse('I2'); E('Départ vers la droite', t.Q.Q1); t.run(5); E('Fin de course droite : retour vers la gauche', t.Q.Q2 && !t.Q.Q1); t.run(4); E('Fin de course gauche : repart à droite', t.Q.Q1 && !t.Q.Q2); E('Jamais de butée percutée', !t.crash); t.pulse0('I1'); E('Arrêt', !t.Q.Q1 && !t.Q.Q2); } },
 { id: 'p4', title: 'Étoile-triangle avec temporisation', io: { I1: 'S1 arrêt (NF)', I2: 'S2 marche', Q1: 'KM1 ligne', Q2: 'KM2 étoile', Q3: 'KM3 triangle', T1: 'tempo 3 s (TON)' }, machine: 'yd',
   hint: 'Q1 en auto-maintien. La bobine T1 est commandée par Q1. Q2 = Q1 ET pas T1 ET pas Q3. Q3 = Q1 ET T1 ET pas Q2.',
   sol: [{ a: [['I2', 0]], b: [['Q1', 0]], c: [['I1', 0]], q: 'Q1' }, { a: [['Q1', 0]], b: [], c: [], q: 'T1' }, { a: [['Q1', 0], ['T1', 1], ['Q3', 1]], b: [], c: [], q: 'Q2' }, { a: [['Q1', 0], ['T1', 0], ['Q2', 1]], b: [], c: [], q: 'Q3' }],
   test(t, E) { E('Repos', !t.Q.Q1); t.pulse('I2'); E('Démarrage en étoile : Q1 + Q2', t.Q.Q1 && t.Q.Q2 && !t.Q.Q3); t.run(4); E('Après 3 s : triangle Q1 + Q3', t.Q.Q1 && t.Q.Q3 && !t.Q.Q2); E('Jamais Q2 et Q3 ensemble', !t.both); t.pulse0('I1'); E('Arrêt', !t.Q.Q1 && !t.Q.Q3); } },
];
const PLC_IN0 = { I1: 1, I2: 0, I3: 0, I4: 0 };
function plcInit(x) { const I = Object.assign({}, PLC_IN0); if (x.id === 'p1') I.I3 = 1; if (x.id === 'p2') I.I4 = 1; return { I, Q: { Q1: 0, Q2: 0, Q3: 0 }, M: { M1: 0 }, T: { T1: 0 }, acc: 0, pos: 3, crash: false, both: false }; }
function plcEval(prog, st, dt) {
  const val = v => v[0] === 'I' ? st.I[v] : v[0] === 'Q' ? st.Q[v] : v[0] === 'M' ? st.M[v] : st.T[v];
  const ct = c => c && c[0] ? (c[1] ? !val(c[0]) : !!val(c[0])) : true;
  const and = arr => arr.filter(c => c && c[0]).every(ct);
  for (let k = 0; k < 6; k++) { const before = JSON.stringify([st.Q, st.M]);
    prog.forEach(r => { if (!r.q) return; const hasA = r.a.some(c => c && c[0]), hasB = r.b.some(c => c && c[0]); const g = (hasA || hasB) ? ((hasA && and(r.a)) || (hasB && and(r.b))) : true; const on = g && and(r.c) ? 1 : 0;
      if (r.q[0] === 'Q') st.Q[r.q] = on; else if (r.q[0] === 'M') st.M[r.q] = on; else if (r.q === 'T1') st.tOn = on; });
    if (JSON.stringify([st.Q, st.M]) === before) break; }
  if (st.Q.Q2 && st.Q.Q3) st.both = true;
  if (dt) { st.acc = st.tOn ? st.acc + dt : 0; st.T.T1 = st.acc >= 3 ? 1 : 0; }
}
function plcStep(x, prog, st, dt) { // physique + scan
  const n = Math.max(1, Math.round(dt / 0.1)); for (let i = 0; i < n; i++) { const h = dt / n;
    if (x.machine === 'cart') { const d = st.Q.Q1 && !st.Q.Q2 ? 1 : st.Q.Q2 && !st.Q.Q1 ? -1 : 0; if ((d > 0 && st.pos >= 6) || (d < 0 && st.pos <= 0)) st.crash = true; st.pos = Math.max(0, Math.min(6, st.pos + d * 1.5 * h)); st.I.I3 = st.pos >= 5.999 ? 1 : 0; st.I.I4 = st.pos <= 0.001 ? 1 : 0; }
    plcEval(prog, st, h); }
}
function plcGrade(x, prog, raw) {
  if (!raw) { const r = plcGrade(x, prog, 1), e = plcGrade(x, [], 1); const ok = r.res.filter(z => z.ok).length, b = e.res.filter(z => z.ok).length, n = r.res.length;
    let note = ok === n ? 20 : Math.min(12, Math.max(0, (ok - b) / Math.max(1, n - b)) * 20); return { res: r.res, note: Math.round(note * 10) / 10 }; }
  const st = plcInit(x); const res = []; plcEval(prog, st, 0.01);
  const t = { get Q() { return st.Q; }, get crash() { return st.crash; }, get both() { return st.both; }, set(k, v) { st.I[k] = v; plcStep(x, prog, st, 0.1); }, pulse(k) { t.set(k, 1); t.set(k, 0); }, pulse0(k) { t.set(k, 0); t.set(k, 1); }, run(s) { plcStep(x, prog, st, s); } };
  try { x.test(t, (l, ok) => res.push({ l, ok: !!ok })); } catch (e) { res.push({ l: 'Erreur : ' + e.message, ok: false }); }
  return { res, note: Math.round(res.filter(r => r.ok).length / res.length * 200) / 10 };
}
let PL = null;
function viewPlc(m) {
  if (!PL) { m.innerHTML = `<button class="back" onclick="nav('labs')">‹ Labos</button><h1>Automate programmable</h1><p class="small">Tu programmes en <b>ladder</b> (langage à contacts, CEI 61131-3) la même commande que dans l'atelier câblage, puis tu testes la machine. Chaque réseau : une ligne A, une ligne B en parallèle (OU), une ligne C en série (ET), puis la bobine.</p>
    <div class="card"><b>Symboles</b><ul class="small"><li><b>⊣ ⊢</b> contact « ouvert au repos » : passant si la variable vaut 1.</li><li><b>⊣/⊢</b> contact « fermé au repos » : passant si la variable vaut 0.</li><li><b>( )</b> bobine : la sortie prend la valeur du réseau.</li><li>I = entrées (boutons, capteurs), Q = sorties (contacteurs), M = mémoire interne, T1 = temporisation de 3 s.</li></ul></div>` +
    PLCX.map(x => { const s = (S.labs.plc || {})[x.id]; return `<div class="row" onclick="PL={x:PLCX.find(e=>e.id==='${x.id}'),prog:null};viewPlc($('#main'))"><span>🤖 ${x.title}</span>${s !== undefined ? `<span class="badge ${s >= 10 ? 'ok' : 'bad'}">${fmt(s, 1)}</span>` : '<span class="chev">›</span>'}</div>`; }).join(''); return; }
  const x = PL.x; if (!PL.prog) PL.prog = (S.labs.plcp || {})[x.id] ? JSON.parse(JSON.stringify(S.labs.plcp[x.id])) : [{ a: [], b: [], c: [], q: '' }];
  const vars = [...Object.keys(x.io).filter(k => k !== 'T1'), 'M1', ...(x.io.T1 ? ['T1'] : [])]; const outs = [...Object.keys(x.io).filter(k => k[0] === 'Q'), 'M1', ...(x.io.T1 ? ['T1'] : [])];
  const sel = (r, row, k) => { const c = PL.prog[r][row][k] || []; return `<select data-r="${r}" data-row="${row}" data-k="${k}"><option value="">·</option>${vars.map(v => `<option value="${v}|0" ${c[0] === v && !c[1] ? 'selected' : ''}>${v} ⊣ ⊢</option><option value="${v}|1" ${c[0] === v && c[1] ? 'selected' : ''}>${v} ⊣/⊢</option>`).join('')}</select>`; };
  m.innerHTML = `<button class="back" onclick="PL=null;viewPlc($('#main'))">‹ Exercices</button><h1>${x.title}</h1>
  <div class="card"><b>Table des entrées/sorties</b><div class="small">${Object.entries(x.io).map(([k, v]) => `<b>${k}</b> : ${v}`).join('<br>')}</div></div>
  <div id="plcsvg" class="scbox"></div>
  ${PL.prog.map((r, i) => `<div class="card"><b>Réseau ${i + 1}</b> <button class="link" onclick="PL.prog.splice(${i},1);viewPlc($('#main'))">✕</button>
    <div class="lrow"><span>A</span>${[0, 1, 2].map(k => sel(i, 'a', k)).join('')}</div><div class="lrow"><span>B (OU)</span>${[0, 1, 2].map(k => sel(i, 'b', k)).join('')}</div><div class="lrow"><span>C (ET)</span>${[0, 1, 2].map(k => sel(i, 'c', k)).join('')}</div>
    <div class="lrow"><span>Bobine</span><select data-r="${i}" data-q="1"><option value="">—</option>${outs.map(o => `<option ${r.q === o ? 'selected' : ''}>${o}</option>`).join('')}</select></div></div>`).join('')}
  <div class="actions"><button class="btn ghost" onclick="PL.prog.push({a:[],b:[],c:[],q:''});viewPlc($('#main'))">+ Réseau</button><button class="btn ghost" onclick="toast('${x.hint.replace(/'/g, "\\'")}')">💡 Indice</button><button class="btn ghost" onclick="PL.prog=JSON.parse(JSON.stringify(PL.x.sol));PL.solSeen=1;viewPlc($('#main'))">Solution</button></div>
  <h2>Machine (mode RUN)</h2><div id="plcm" class="card"></div>
  <div class="actions"><span></span><button class="btn" onclick="plcCheck()">✓ Vérifier le programme</button></div><div id="plcres"></div>`;
  m.querySelectorAll('select[data-row]').forEach(s => s.onchange = () => { const r = PL.prog[+s.dataset.r][s.dataset.row]; const v = s.value; r[+s.dataset.k] = v ? [v.split('|')[0], +v.split('|')[1]] : null; plcSaveDraft(); plcDrawLad(); plcRunReset(); });
  m.querySelectorAll('select[data-q]').forEach(s => s.onchange = () => { PL.prog[+s.dataset.r].q = s.value; plcSaveDraft(); plcDrawLad(); plcRunReset(); });
  plcDrawLad(); plcRunReset();
}
function plcSaveDraft() { S.labs.plcp = S.labs.plcp || {}; S.labs.plcp[PL.x.id] = PL.prog; save(); }
function plcDrawLad() {
  const R = PL.prog; let g = '', y = 20; const W = 340;
  const cont = (x, y, c) => `<line x1="${x}" y1="${y}" x2="${x + 12}" y2="${y}" class="scl"/><line x1="${x + 12}" y1="${y - 9}" x2="${x + 12}" y2="${y + 9}" class="scl"/><line x1="${x + 24}" y1="${y - 9}" x2="${x + 24}" y2="${y + 9}" class="scl"/>${c[1] ? `<line x1="${x + 10}" y1="${y + 9}" x2="${x + 26}" y2="${y - 9}" class="scl"/>` : ''}<line x1="${x + 24}" y1="${y}" x2="${x + 36}" y2="${y}" class="scl"/><text x="${x + 18}" y="${y - 12}" class="scc">${c[0]}</text>`;
  R.forEach((r, i) => { const A = r.a.filter(c => c && c[0]), B = r.b.filter(c => c && c[0]), Cc = r.c.filter(c => c && c[0]); const wg = Math.max(A.length, B.length, 1) * 36; let x = 14;
    g += `<text x="2" y="${y - 6}" class="scr">${i + 1}</text>`; A.forEach((c, k) => { g += cont(x + k * 36, y, c); }); if (A.length * 36 < wg) g += `<line x1="${x + A.length * 36}" y1="${y}" x2="${x + wg}" y2="${y}" class="scl"/>`;
    if (B.length) { g += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 30}" class="scl"/><line x1="${x + wg}" y1="${y}" x2="${x + wg}" y2="${y + 30}" class="scl"/>`; B.forEach((c, k) => { g += cont(x + k * 36, y + 30, c); }); if (B.length * 36 < wg) g += `<line x1="${x + B.length * 36}" y1="${y + 30}" x2="${x + wg}" y2="${y + 30}" class="scl"/>`; }
    x += wg; Cc.forEach((c, k) => { g += cont(x + k * 36, y, c); }); x += Cc.length * 36; g += `<line x1="${x}" y1="${y}" x2="${W - 40}" y2="${y}" class="scl"/><path d="M${W - 40},${y - 9} a10,10 0 0,0 0,18 M${W - 24},${y - 9} a10,10 0 0,1 0,18" class="scl"/><line x1="${W - 22}" y1="${y}" x2="${W - 8}" y2="${y}" class="scl"/><text x="${W - 32}" y="${y - 12}" class="scc">${r.q || '?'}</text>`;
    y += B.length ? 70 : 44; });
  $('#plcsvg').innerHTML = `<svg viewBox="0 0 ${W} ${y}" style="width:100%"><line x1="14" y1="6" x2="14" y2="${y - 6}" class="scl scrail"/><line x1="${W - 8}" y1="6" x2="${W - 8}" y2="${y - 6}" class="scl scrail"/>${g}</svg>`;
}
let PLT = null;
function plcRunReset() { PL.st = plcInit(PL.x); plcEval(PL.prog, PL.st, 0.01); clearInterval(PLT); PLT = setInterval(() => { if (current !== 'lab' || !PL || !PL.st) { clearInterval(PLT); return; } plcStep(PL.x, PL.prog, PL.st, 0.15); plcDrawM(); }, 150); plcDrawM(); }
function plcDrawM() {
  const x = PL.x, st = PL.st, el = $('#plcm'); if (!el) return; const bp = (k, nf) => `<button class="btn ${st.I[k] ? 'good' : 'ghost'}" onpointerdown="PL.st.I.${k}=${nf ? 0 : 1};plcStep(PL.x,PL.prog,PL.st,0.05)" onpointerup="PL.st.I.${k}=${nf ? 1 : 0}" onpointerleave="PL.st.I.${k}=${nf ? 1 : 0}">${k} ${x.io[k].split(' (')[0]}</button>`;
  const ins = Object.keys(x.io).filter(k => k[0] === 'I').map(k => { const io = x.io[k]; if (/fin de course/.test(io)) return `<span class="badge ${st.I[k] ? 'ok' : ''}">${k} ${st.I[k] ? '●' : '○'} ${io.split(' (')[0]}</span>`; if (/thermique/.test(io)) return `<button class="btn ${st.I[k] ? 'ghost' : 'bad'}" onclick="PL.st.I.${k}=PL.st.I.${k}?0:1">${k} thermique ${st.I[k] ? 'OK' : 'DÉCLENCHÉ'}</button>`; return bp(k, /NF/.test(io)); }).join(' ');
  const outs = Object.keys(x.io).filter(k => k[0] === 'Q').map(k => `<span class="badge ${st.Q[k] ? 'ok' : ''}">${k} ${st.Q[k] ? '■' : '□'} ${x.io[k]}</span>`).join(' ');
  let vis = '';
  if (x.machine === 'cart') vis = `<div class="track"><i style="left:${st.pos / 6 * 88}%"></i></div>`;
  else if (x.machine === 'yd') vis = `<p class="q">Moteur : ${st.Q.Q1 && st.Q.Q2 && !st.Q.Q3 ? '⭐ étoile' : st.Q.Q1 && st.Q.Q3 && !st.Q.Q2 ? '🔺 triangle' : st.Q.Q2 && st.Q.Q3 ? '💥 court-circuit Y+Δ' : 'arrêt'} ${st.tOn ? '· T1 ' + fmt(Math.min(3, st.acc), 1) + ' s' : ''}</p>`;
  else vis = `<p class="q">Moteur : ${st.Q.Q1 && st.Q.Q2 ? '💥 KM1 et KM2 ensemble !' : st.Q.Q1 ? '↻ tourne' + (x.machine === 'motor2' ? ' (avant)' : '') : st.Q.Q2 ? '↺ tourne (arrière)' : 'arrêt'}</p>`;
  el.innerHTML = `<div class="small">Entrées (maintiens les boutons)</div><div class="pal">${ins}</div><div class="small" style="margin-top:8px">Sorties</div><div class="pal">${outs}</div>${vis}<button class="link" onclick="plcRunReset()">↺ Réinitialiser</button>`;
}
function plcCheck() {
  const r = plcGrade(PL.x, PL.prog); if (!PL.solSeen) { S.labs.plc = S.labs.plc || {}; S.labs.plc[PL.x.id] = Math.max(S.labs.plc[PL.x.id] || 0, r.note); labRecord('plcx', 'Automate : ' + PL.x.title, r.note, 'P3'); }
  $('#plcres').innerHTML = `<div class="hero center"><div class="big">${fmt(r.note, 1)}<small>/20</small></div>${PL.solSeen ? '<p class="small">Solution consultée : non comptée</p>' : ''}</div>${r.res.map(e => `<div class="chk ${e.ok ? 'ok' : 'ko'}">${e.ok ? '✅' : '❌'} ${e.l}</div>`).join('')}`;
  $('#plcres').scrollIntoView({ behavior: 'smooth' });
}
