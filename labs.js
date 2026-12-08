// ==== LABOS : mise en service (mesures + PV) et habilitation en situation ====
S.labs = S.labs || {};
const LABS = {
  mes: { ic: '📏', title: 'Mise en service et mesures', sub: 'Continuité, isolement, terre, différentiels, procès-verbal (E31)' },
  hab: { ic: '🦺', title: 'Habilitation en situation', sub: '18 scénarios de chantier (NF C 18-510)' },
  net: { ic: '🌐', title: 'Réseaux communicants', sub: 'RJ45, adressage IP, diagnostic (E31/E32)' },
  plc: { ic: '🤖', title: 'Automate programmable', sub: 'Programmer en ladder et tester la machine' },
};
function labRecord(id, title, note, pole) { S.labs[id] = S.labs[id] || {}; S.labs[id].best = Math.max(S.labs[id].best || 0, note); S.labs[id].n = (S.labs[id].n || 0) + 1; wRecord(title, note, pole); save(); }
function viewLabs(m) { m.innerHTML = `<button class="back" onclick="nav('plus')">‹ Plus</button><h1>Labos métier</h1><p class="small">Des simulations pour les compétences pratiques du référentiel qui ne passent pas par le câblage.</p>` +
  Object.entries(LABS).map(([k, l]) => { const s = S.labs[k === 'plc' ? 'plcx' : k] || {}; return `<div class="row" onclick="nav('lab','${k}')"><span>${l.ic} <b>${l.title}</b><br><span class="small">${l.sub}</span></span>${s.best !== undefined ? `<span class="badge ${s.best >= 10 ? 'ok' : 'bad'}">${fmt(s.best, 1)}</span>` : '<span class="chev">›</span>'}</div>`; }).join(''); }
function viewLab(m, id) { ({ mes: viewMes, hab: viewHab, net: viewNet, plc: viewPlc })[id](m); }

// ---------- MISE EN SERVICE ----------
let MS = null;
const rr = (a, b, d = 1) => Math.round((a + Math.random() * (b - a)) * 10 ** d) / 10 ** d;
function mesNew() {
  const C = [['Q1', 'Éclairage', 'ID1'], ['Q2', 'Prises séjour', 'ID1'], ['Q3', 'Plaque de cuisson', 'ID2'], ['Q4', 'Lave-linge', 'ID2'], ['Q5', 'Chauffe-eau', 'ID2']].map(([id, n, dd]) => ({ id, n, dd, ins: rr(150, 999, 0), pe: rr(0.2, 0.8, 2) }));
  if (Math.random() < 0.75) pick(C).ins = rr(0.05, 0.3, 2); if (Math.random() < 0.3) pick(C).pe = Infinity;
  const D = ['ID1', 'ID2'].map(id => ({ id, i: rr(16, 27, 0), t: rr(12, 38, 0) })); if (Math.random() < 0.4) { const d = pick(D); if (Math.random() < 0.5) d.t = rr(360, 450, 0); else d.i = Infinity; }
  MS = { C, D, ra: Math.random() < 0.35 ? rr(140, 260, 0) : rr(18, 70, 0), cons: false, meas: {}, pen: [], pv: {}, step: 0 };
}
function viewMes(m) {
  if (!MS) mesNew();
  const done = k => MS.meas[k] !== undefined;
  const v = x => x === Infinity ? 'OL' : x;
  m.innerHTML = `<button class="back" onclick="nav('labs')">‹ Labos</button><h1>Mise en service d'un logement</h1>
  <div class="ctx">Tableau : AGCP 500 mA → ID1 30 mA (Q1, Q2) et ID2 30 mA type A (Q3, Q4, Q5). Schéma TT. Tu fais les <b>vérifications avant mise en service</b> et tu remplis le procès-verbal.</div>
  <div class="card"><b>Repères</b><ul class="small"><li><b>Continuité du PE</b> : valeur faible (quelques dixièmes d'ohm). OL = conducteur de protection coupé.</li><li><b>Isolement</b> : hors tension, récepteurs débranchés, 500 V continu pour un circuit 230/400 V. Minimum : 1 MΩ selon la CEI 60364-6 (0,5 MΩ dans la NF C 15-100 de 2002) — vérifie la valeur retenue par ton prof. Une installation saine affiche des centaines de MΩ.</li><li><b>Terre (TT)</b> : RA × IΔn ≤ 50 V. Avec l'AGCP 500 mA : RA ≤ 100 Ω.</li><li><b>Différentiel 30 mA</b> : déclenche entre 15 et 30 mA (IΔn/2 à IΔn), en moins de 300 ms à IΔn.</li></ul></div>
  <div class="wtop"><span class="chiptime ${MS.cons ? 'cons' : 'hot'}">${MS.cons ? '🔒 Hors tension (consigné)' : '🔴 Sous tension'}</span><button class="btn ghost" onclick="MS.cons=!MS.cons;viewMes($('#main'))">${MS.cons ? '🔓 Remettre sous tension' : '🔒 Consigner'}</button></div>
  <h2>1 · Continuité des conducteurs de protection</h2>${MS.C.map(c => `<div class="row static"><span>${c.id} ${c.n}</span>${done('pe' + c.id) ? `<span class="badge">${v(MS.meas['pe' + c.id])} Ω</span>` : `<button class="btn ghost" onclick="mesDo('pe','${c.id}')">Mesurer</button>`}</div>`).join('')}
  <h2>2 · Isolement</h2><div class="inrow"><label class="small">Tension d'essai</label><select id="mtv"><option>250 V DC</option><option selected>500 V DC</option><option>1000 V DC</option></select></div>
  <label class="small"><input type="checkbox" id="mdeb"> Récepteurs et appareils électroniques débranchés</label>
  ${MS.C.map(c => `<div class="row static"><span>${c.id} ${c.n}</span>${done('in' + c.id) ? `<span class="badge">${MS.meas['in' + c.id]} MΩ</span>` : `<button class="btn ghost" onclick="mesDo('in','${c.id}')">Mesurer</button>`}</div>`).join('')}
  <h2>3 · Prise de terre</h2><div class="row static"><span>Résistance RA</span>${done('ra') ? `<span class="badge">${MS.meas.ra} Ω</span>` : `<button class="btn ghost" onclick="mesDo('ra')">Mesurer</button>`}</div>
  <h2>4 · Essais des différentiels (sous tension)</h2>${MS.D.map(d => `<div class="row static"><span>${d.id} 30 mA</span>${done('dd' + d.id) ? `<span class="badge">${MS.meas['dd' + d.id]}</span>` : `<button class="btn ghost" onclick="mesDo('dd','${d.id}')">Tester à IΔn</button>`}</div>`).join('')}
  <h2>5 · Procès-verbal</h2><p class="small">Pour chaque point, indique conforme ou non conforme.</p>
  ${[...MS.C.map(c => ['pe' + c.id, 'Continuité PE ' + c.id]), ...MS.C.map(c => ['in' + c.id, 'Isolement ' + c.id]), ['ra', 'Prise de terre'], ...MS.D.map(d => ['dd' + d.id, 'Différentiel ' + d.id])].map(([k, l]) => `<div class="row static"><span>${l}</span><select data-pv="${k}"><option value="">—</option><option value="c" ${MS.pv[k] === 'c' ? 'selected' : ''}>Conforme</option><option value="n" ${MS.pv[k] === 'n' ? 'selected' : ''}>Non conforme</option></select></div>`).join('')}
  <div class="actions"><button class="btn ghost" onclick="MS=null;viewMes($('#main'))">Nouvelle installation</button><button class="btn" onclick="mesEnd()">Signer le PV</button></div><div id="mres"></div>`;
  m.querySelectorAll('[data-pv]').forEach(s => s.onchange = () => { MS.pv[s.dataset.pv] = s.value; });
}
function mesDo(k, id) {
  const pen = (t, p) => { if (!MS.pen.some(x => x[0] === t)) MS.pen.push([t, p]); };
  if (k === 'pe' || k === 'in') { if (!MS.cons) { pen('Mesure ' + (k === 'in' ? 'd\'isolement' : 'de continuité') + ' sur installation sous tension : interdit et dangereux', -3); toast('🛑 Consigne d\'abord : ces mesures se font HORS tension.'); return; } }
  const c = MS.C.find(x => x.id === id);
  if (k === 'pe') MS.meas['pe' + id] = c.pe;
  if (k === 'in') { const tv = $('#mtv').value, deb = $('#mdeb').checked; if (tv !== '500 V DC') pen('Tension d\'essai inadaptée (500 V DC pour un circuit 230/400 V)', -1);
    if (!deb) { pen('Isolement mesuré avec des récepteurs branchés (mesure faussée, électronique en danger)', -1); MS.meas['in' + id] = c.ins < 1 ? c.ins : (['Q4', 'Q3', 'Q5'].includes(id) ? rr(0.4, 0.9, 2) : c.ins); } else MS.meas['in' + id] = c.ins > 900 ? '> 999' : c.ins; }
  if (k === 'ra') MS.meas.ra = MS.ra;
  if (k === 'dd') { if (MS.cons) { toast('Un différentiel se teste SOUS tension : remets sous tension.'); return; } const d = MS.D.find(x => x.id === id); MS.meas['dd' + id] = d.i === Infinity ? 'pas de déclenchement à 30 mA' : `déclenche à ${d.i} mA en ${d.t} ms`; }
  const y = window.scrollY; viewMes($('#main')); window.scrollTo(0, y);
}
function mesEnd() {
  const truth = {}; MS.C.forEach(c => { truth['pe' + c.id] = c.pe === Infinity ? 'n' : 'c'; truth['in' + c.id] = c.ins < 0.5 ? 'n' : 'c'; }); truth.ra = MS.ra > 100 ? 'n' : 'c'; MS.D.forEach(d => { truth['dd' + d.id] = d.i === Infinity || d.t > 300 ? 'n' : 'c'; });
  const keys = Object.keys(truth); let ok = 0; const lines = [];
  keys.forEach(k => { const measured = MS.meas[k] !== undefined; const good = measured && MS.pv[k] === truth[k]; if (good) ok++;
    lines.push(`<div class="chk ${good ? 'ok' : 'ko'}">${good ? '✅' : '❌'} ${k.replace('pe', 'Continuité PE ').replace('in', 'Isolement ').replace('dd', 'Différentiel ').replace('ra', 'Prise de terre')} : ${!measured ? 'non mesuré' : (truth[k] === 'c' ? 'conforme' : 'NON conforme')}${measured && MS.pv[k] !== truth[k] ? ' (tu as mis : ' + ({ c: 'conforme', n: 'non conforme' }[MS.pv[k]] || '—') + ')' : ''}</div>`); });
  let note = ok / keys.length * 20 + MS.pen.reduce((a, p) => a + p[1], 0); note = Math.max(0, Math.round(note * 10) / 10);
  labRecord('mes', 'Mise en service : PV', note, 'P4');
  $('#mres').innerHTML = `<div class="hero center"><div class="big">${fmt(note, 1)}<small>/20</small></div><p class="small">${ok}/${keys.length} points du PV justes</p></div>${MS.pen.map(p => `<div class="chk ko">${p[1]} pt · ${p[0]}</div>`).join('')}${lines.join('')}
   <div class="card small">Un point non conforme bloque la mise en service : on recherche le défaut (circuit par circuit pour l'isolement), on corrige, puis on refait la mesure avant de signer.</div>`;
  $('#mres').scrollIntoView({ behavior: 'smooth' });
}

// ---------- HABILITATION EN SITUATION ----------
const HAB = [
 { q: 'Tu es habilité <b>B0</b>. Ton chef te demande de remplacer un disjoncteur dans un tableau sous tension.', o: ['Tu le fais avec des gants isolants', 'Tu refuses : B0 ne permet aucune opération d\'ordre électrique', 'Tu le fais si le disjoncteur est ouvert', 'Tu le fais si un collègue regarde'], a: 1, e: 'B0 = travaux d\'ordre non électrique (peinture, nettoyage…) dans un local électrique. Remplacer un disjoncteur demande au minimum un titre BR ou BS selon le cas, et une consignation.' },
 { q: 'Une ampoule a grillé dans un bureau. Un salarié non électricien doit la changer. Quelle habilitation est adaptée ?', o: ['Aucune', 'BS', 'BC', 'B2V'], a: 1, e: 'BS = intervention BT élémentaire : remplacement à l\'identique d\'une lampe, d\'un fusible, réarmement d\'une protection.' },
 { q: 'Tu dois rechercher la panne d\'un moteur dans un atelier, puis remplacer le contacteur défectueux. Quel symbole correspond ?', o: ['B1', 'BR', 'BC', 'BE Essai'], a: 1, e: 'BR = chargé d\'intervention BT générale : dépannage, mesures, connexions/déconnexions, remplacement de matériel.' },
 { q: 'Qui réalise la consignation d\'un tableau avant des travaux confiés à une équipe ?', o: ['Le chargé de consignation (BC)', 'N\'importe quel exécutant B1', 'Le client', 'Le plus ancien'], a: 0, e: 'Le chargé de consignation (BC) consigne puis remet une attestation de consignation au chargé de travaux (B2).' },
 { q: 'Dans « B2V », que signifie le V ?', o: ['Vérification', 'Voisinage', 'Ventilation', 'Véhicule'], a: 1, e: 'V = travail au voisinage de pièces nues sous tension (zone 4 en BT).' },
 { q: 'Tu installes des panneaux photovoltaïques. Quelle lettre doit apparaître sur ton titre ?', o: ['P', 'T', 'X', 'N'], a: 0, e: 'P = opérations sur installations photovoltaïques (BP).' },
 { q: 'Après avoir séparé et condamné, tu lances la VAT. Que fais-tu AVANT de mesurer ?', o: ['Rien', 'Tu vérifies le bon fonctionnement du VAT', 'Tu mets les gants à la poubelle', 'Tu appelles le client'], a: 1, e: 'Le VAT se teste avant ET après la vérification (sur une source connue ou un testeur) : sinon, un VAT défectueux afficherait « pas de tension » à tort.' },
 { q: 'Un collègue est électrisé et reste « collé » à une armoire. Ton premier geste ?', o: ['Le tirer par le bras', 'Couper l\'alimentation (arrêt d\'urgence, disjoncteur)', 'Lui jeter de l\'eau', 'Appeler sa famille'], a: 1, e: 'Protéger : supprimer le danger sans toucher la victime. Puis alerter (15, 18 ou 112) et secourir.' },
 { q: 'Gants isolants pour une intervention en 230/400 V : quelle classe minimale ?', o: ['Classe 00 (500 V)', 'Classe 3', 'Gants de manutention', 'Aucun'], a: 0, e: 'Classe 00 jusqu\'à 500 V, classe 0 jusqu\'à 1 000 V. On les vérifie (gonflage) avant chaque usage.' },
 { q: 'Ton habilitation date d\'il y a 4 ans sans recyclage. Que fais-tu ?', o: ['Rien, elle est à vie', 'Tu demandes un recyclage : il est recommandé tous les 3 ans', 'Tu travailles seulement le matin', 'Tu en fais une copie'], a: 1, e: 'Le recyclage est recommandé tous les 3 ans (et l\'employeur doit re-signer le titre).' },
 { q: 'Tu changes d\'entreprise. Ton titre d\'habilitation de l\'ancien employeur…', o: ['reste valable tel quel', 'doit être délivré à nouveau par le nouvel employeur', 'est remplacé par ton diplôme', 'est valable 1 mois'], a: 1, e: 'L\'habilitation est délivrée par l\'employeur, après formation et avis d\'aptitude : le nouvel employeur doit délivrer son propre titre.' },
 { q: 'Pendant une consignation BT, quand faut-il poser une mise à la terre et en court-circuit (MALT-CC) ?', o: ['Jamais en BT', 'Toujours', 'S\'il y a un risque de réalimentation, de tension induite ou de condensateurs', 'Seulement la nuit'], a: 2, e: 'En BT, la MALT-CC n\'est obligatoire que s\'il existe un risque de tension induite, de réalimentation ou d\'énergie résiduelle (condensateurs, lignes aériennes).' },
 { q: 'Tu dois mesurer le courant d\'un circuit dans un tableau sous tension avec une pince. Habilitation adaptée pour un non-électricien chargé uniquement de mesures ?', o: ['BE Mesurage', 'B0', 'H0V', 'Aucune'], a: 0, e: 'BE Mesurage : opérations spécifiques de mesure, sans travaux.' },
 { q: 'Un apprenti B1V travaille seul sur un chantier. Est-ce correct ?', o: ['Oui', 'Non : un exécutant (1) travaille sous la direction d\'un chargé de travaux (2)', 'Oui s\'il porte un casque', 'Oui en BT seulement'], a: 1, e: 'Le chiffre 1 = exécutant : il agit sur instructions d\'un chargé de travaux (B2) ou de consignation.' },
 { t: 'order', q: 'Remets les étapes de la consignation dans l\'ordre.', o: ['Séparation', 'Condamnation', 'Identification', 'Vérification d\'absence de tension', 'Mise à la terre et en court-circuit (si nécessaire)'], e: 'Séparer, condamner (cadenas + pancarte), identifier l\'ouvrage, VAT, puis MALT-CC si nécessaire.' },
 { t: 'multi', q: 'Intervention BT au voisinage de pièces nues sous tension : coche les EPI/EIS adaptés.', o: ['Gants isolants', 'Écran facial anti-UV', 'Vêtement non propagateur de flamme', 'Outils isolés 1 000 V', 'Bague et montre', 'Tapis ou nappe isolante'], ok: [0, 1, 2, 3, 5], e: 'Bijoux et montre sont interdits (conducteurs). Les autres protègent du contact et de l\'arc.' },
 { q: 'Sur un chantier, un terrassier doit creuser près d\'un câble enterré. Que faut-il avant de commencer ?', o: ['Rien', 'La DICT et le marquage-piquetage des réseaux', 'Un permis de conduire', 'Une habilitation BR'], a: 1, e: 'Déclaration d\'intention de commencement de travaux (DICT) et repérage des réseaux ; le personnel doit avoir une AIPR.' },
 { q: 'Dans une salle de bains, tu dois raccorder un luminaire en volume 1. Que dois-tu vérifier ?', o: ['Rien de spécial', 'Qu\'il est en TBTS 12 V ou admis pour ce volume (IPX4 mini)', 'Qu\'il est doré', 'Qu\'il est en 400 V'], a: 1, e: 'Volume 1 : TBTS 12 V ou matériel spécifiquement admis, avec un indice de protection adapté.' },
];
function viewHab(m) {
  const order = shuffle(HAB.map((_, i) => i)); let i = 0, ok = 0; const errs = [];
  const draw = () => {
    if (i >= order.length) { const note = Math.round(ok / order.length * 200) / 10; labRecord('hab', 'Habilitation en situation', note, 'P4');
      m.innerHTML = `<button class="back" onclick="nav('labs')">‹ Labos</button><h1>Habilitation : résultat</h1><div class="hero center"><div class="big">${fmt(note, 1)}<small>/20</small></div><p>${ok}/${order.length} situations bien gérées</p></div>${errs.map(e => `<div class="card badc"><p class="small">${e}</p></div>`).join('')}<div class="actions"><span></span><button class="btn" onclick="nav('lab','hab')">Recommencer</button></div>`; return; }
    const s = HAB[order[i]];
    const head = `<button class="back" onclick="nav('labs')">‹ Labos</button><div class="testbar"><span>🦺 Habilitation</span><span class="timer">${ok}/${i}</span></div><div class="bar"><i style="width:${i / order.length * 100}%"></i></div><div class="card"><div class="small">Situation ${i + 1}/${order.length}</div><p class="q">${s.q}</p>`;
    const fin = (good, txt) => { if (good) ok++; else errs.push(s.q.replace(/<[^>]+>/g, '') + ' → ' + s.e); $('.fb').innerHTML = `<p class="${good ? 'okt' : 'badt'}">${good ? 'Bonne décision ✓' : 'Attention'}</p><p class="small">${txt || ''}${s.e}</p><button class="btn" id="nx">Suivante</button>`; $('#nx').onclick = () => { i++; draw(); window.scrollTo(0, 0); }; };
    if (s.t === 'order') { const sh = shuffle(s.o.map((t, k) => ({ t, k }))); const picked = [];
      m.innerHTML = head + `<p class="small">Touche les étapes dans l'ordre.</p><div id="ord"></div>${sh.map(x => `<button class="opt" data-k="${x.k}">${x.t}</button>`).join('')}<div class="fb"></div></div>`;
      m.querySelectorAll('.opt').forEach(b => b.onclick = () => { if (b.disabled) return; b.disabled = true; picked.push(+b.dataset.k); $('#ord').innerHTML = picked.map((k, n) => `<div class="chk">${n + 1}. ${s.o[k]}</div>`).join(''); if (picked.length === s.o.length) fin(picked.every((k, n) => k === n)); }); }
    else if (s.t === 'multi') { const sel = new Set();
      m.innerHTML = head + s.o.map((t, k) => `<button class="opt" data-k="${k}">${t}</button>`).join('') + `<button class="btn" id="val">Valider</button><div class="fb"></div></div>`;
      m.querySelectorAll('.opt').forEach(b => b.onclick = () => { const k = +b.dataset.k; sel.has(k) ? sel.delete(k) : sel.add(k); b.classList.toggle('sel'); });
      $('#val').onclick = () => { $('#val').remove(); const good = s.ok.length === sel.size && s.ok.every(k => sel.has(k)); m.querySelectorAll('.opt').forEach(b => { b.disabled = true; b.classList.add(s.ok.includes(+b.dataset.k) ? 'good' : (sel.has(+b.dataset.k) ? 'wrong' : 'x')); }); fin(good); }; }
    else { const sh = shuffle(s.o.map((t, k) => ({ t, k })));
      m.innerHTML = head + sh.map(x => `<button class="opt" data-k="${x.k}">${x.t}</button>`).join('') + `<div class="fb"></div></div>`;
      m.querySelectorAll('.opt').forEach(b => b.onclick = () => { const good = +b.dataset.k === s.a; m.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (+x.dataset.k === s.a) x.classList.add('good'); }); if (!good) b.classList.add('wrong'); fin(good); }); }
  };
  draw();
}
