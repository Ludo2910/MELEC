// ==== 2a · SIMULATEUR KNX (logique ETS simplifiée) ====
const KDEV = {
 alim: { n: 'Alimentation KNX 640 mA', ic: '🔋', kind: 'psu', objs: [] },
 bp1: { n: 'Bouton poussoir 2 touches · Entrée', ic: '🔘', kind: 's', objs: [{ id: 't1', n: 'Touche 1 · Commutation (1 bit)' }, { id: 't2', n: 'Touche 2 · Commutation (1 bit)' }] },
 bp2: { n: 'Bouton poussoir 2 touches · Couloir', ic: '🔘', kind: 's', objs: [{ id: 't1', n: 'Touche 1 · Commutation (1 bit)' }, { id: 't2', n: 'Touche 2 · Volet Montée/Descente (1 bit)' }] },
 det: { n: 'Détecteur de présence · Couloir', ic: '👁️', kind: 's', objs: [{ id: 'p', n: 'Sortie Éclairage · Commutation (1 bit)' }] },
 act: { n: 'Actionneur 4 sorties (commutation)', ic: '🎛️', kind: 'a', objs: [{ id: 'A', n: 'Sortie A · Lampe Entrée', out: 'entree' }, { id: 'B', n: 'Sortie B · Lampe Garage', out: 'garage' }, { id: 'C', n: 'Sortie C · Lampe Couloir', out: 'couloir' }, { id: 'D', n: 'Sortie D · Lampe Terrasse', out: 'terrasse' }] },
 vol: { n: 'Actionneur de volets 1 voie', ic: '🪟', kind: 'a', objs: [{ id: 'm', n: 'Volet séjour · Montée/Descente', out: 'volet' }] },
};
const KOUT = { entree: '💡 Entrée', garage: '💡 Garage', couloir: '💡 Couloir', terrasse: '💡 Terrasse', volet: '🪟 Volet séjour' };
const KLV = [
 { id: 'k1', title: 'Donner une adresse physique', devs: ['alim', 'bp1', 'act'],
  learn: ['Chaque appareil KNX a une <b>adresse physique</b> unique : <b>zone . ligne . appareil</b>, par exemple <b>1.1.5</b>.', 'Comme une adresse postale : ville . rue . numéro de maison. Deux maisons ne peuvent pas avoir la même adresse.', 'Le numéro 0 d\'une ligne (1.1.0) est réservé au coupleur de ligne. L\'alimentation n\'a pas d\'adresse.'],
  goal: 'Le projet est en zone 1, ligne 1. Donne une adresse physique au bouton et à l\'actionneur, puis <b>programme</b> chaque appareil.',
  check: K => { const p = ['bp1', 'act'].map(d => K.d[d].live && K.d[d].live.pa); if (p.some(x => !x)) return 'Programme les deux appareils (bouton 📥).'; if (p[0] === p[1]) return 'Les deux appareils ont la même adresse.'; return p.every(x => /^1\.1\.([1-9]\d{0,2})$/.test(x)) ? '' : 'Les adresses doivent être de la forme 1.1.x (x de 1 à 255).'; } },
 { id: 'k2', title: 'Ta première liaison : un bouton, une lampe', devs: ['alim', 'bp1', 'act'], pa: { bp1: '1.1.1', act: '1.1.2' },
  learn: ['Pour qu\'un bouton commande une lampe, on crée une <b>adresse de groupe</b>, par exemple <b>0/0/1 « Lumière entrée »</b>.', 'On relie à cette adresse l\'<b>objet</b> du bouton (Touche 1) et l\'objet de l\'actionneur (Sortie A).', 'Comme un groupe de discussion : le bouton écrit dans le groupe, la sortie lit le groupe et réagit.'],
  goal: 'Fais en sorte que la <b>Touche 1</b> de l\'entrée allume et éteigne la <b>lampe de l\'entrée</b>. N\'oublie pas de programmer après tes liaisons.',
  check: K => sameSet(kSim(K, 'bp1', 't1'), ['entree']) ? '' : 'La touche 1 doit commander seulement la lampe de l\'entrée.' },
 { id: 'k3', title: 'Deux boutons pour la même lampe', devs: ['alim', 'bp1', 'bp2', 'act'], pa: { bp1: '1.1.1', act: '1.1.2', bp2: '1.1.3' }, pre: K => { kGA(K, '0/0/1', 'Lumière couloir'); kLink(K, 'bp1', 't1', '0/0/1'); kLink(K, 'act', 'C', '0/0/1'); kProg(K, 'bp1'); kProg(K, 'act'); },
  learn: ['En câblage classique, commander une lampe de 2 endroits demande un va-et-vient.', 'En KNX, c\'est beaucoup plus simple : il suffit de relier un 2e bouton à la <b>même adresse de groupe</b>.', 'Aucun fil à ajouter : tout passe par le bus.'],
  goal: 'La touche 1 de l\'entrée commande déjà la lampe du couloir (0/0/1). Fais en sorte que la <b>Touche 1 du couloir</b> la commande aussi.',
  check: K => sameSet(kSim(K, 'bp2', 't1'), ['couloir']) && sameSet(kSim(K, 'bp1', 't1'), ['couloir']) ? '' : 'Les deux touches 1 doivent commander la lampe du couloir.' },
 { id: 'k4', title: 'Le bouton « Tout éteindre »', devs: ['alim', 'bp1', 'act'], pa: { bp1: '1.1.1', act: '1.1.2' }, pre: K => { ['entree', 'garage', 'couloir', 'terrasse'].forEach((o, i) => kGA(K, '0/0/' + (i + 1), 'Lumière ' + o)); ['A', 'B', 'C', 'D'].forEach((o, i) => kLink(K, 'act', o, '0/0/' + (i + 1))); kProg(K, 'act'); },
  learn: ['Un objet d\'actionneur peut <b>écouter plusieurs adresses de groupe</b>.', 'La sortie A écoute déjà 0/0/1 (sa lampe). Elle peut aussi écouter 0/0/9 « Tout éteindre ».', 'Comme un élève inscrit à deux groupes de discussion : sa classe, et le groupe de tout le lycée.'],
  goal: 'Crée une adresse <b>0/0/9 « Général lumières »</b> et relie-la à la <b>Touche 2</b> de l\'entrée et aux <b>4 sorties</b>. La touche 2 doit commander les 4 lampes.',
  check: K => sameSet(kSim(K, 'bp1', 't2'), ['entree', 'garage', 'couloir', 'terrasse']) ? '' : 'La touche 2 doit commander les 4 lampes ensemble.' },
 { id: 'k5', title: 'Le volet et le détecteur', devs: ['alim', 'bp2', 'det', 'act', 'vol'], pa: { bp2: '1.1.3', det: '1.1.4', act: '1.1.2', vol: '1.1.5' },
  learn: ['Un volet utilise un objet « Montée/Descente » : 0 = monter, 1 = descendre.', 'Le détecteur de présence est un capteur : quand il voit quelqu\'un, il envoie « allumer » sur son adresse de groupe.', 'Pense à bien <b>nommer</b> tes adresses de groupe : un projet bien rangé se dépanne vite.'],
  goal: 'Relie la <b>Touche 2 du couloir</b> au <b>volet</b> (adresse 1/0/1), et le <b>détecteur</b> à la <b>lampe du couloir</b> (adresse 0/0/3).',
  check: K => sameSet(kSim(K, 'bp2', 't2'), ['volet']) && sameSet(kSim(K, 'det', 'p'), ['couloir']) ? '' : 'Le volet doit répondre à la touche 2 du couloir, et la lampe du couloir au détecteur.' },
 { id: 'd1', fault: true, title: 'Dépannage : la mauvaise lampe s\'allume', devs: ['alim', 'bp1', 'act'], pa: { bp1: '1.1.1', act: '1.1.2' }, pre: K => { kGA(K, '0/0/1', 'Lumière entrée'); kGA(K, '0/0/2', 'Lumière garage'); kLink(K, 'bp1', 't1', '0/0/2'); kLink(K, 'act', 'A', '0/0/1'); kLink(K, 'act', 'B', '0/0/2'); kProg(K, 'bp1'); kProg(K, 'act'); },
  learn: ['Le client : « Le bouton de l\'entrée allume la lumière du garage ! »', 'Commence par <b>tester</b>, puis regarde les liaisons du bouton.'],
  goal: 'Trouve l\'erreur et corrige-la : la touche 1 de l\'entrée doit commander la lampe de l\'entrée, et seulement elle.',
  check: K => sameSet(kSim(K, 'bp1', 't1'), ['entree']) ? '' : 'La touche 1 doit commander seulement la lampe de l\'entrée.' },
 { id: 'd2', fault: true, title: 'Dépannage : le nouveau bouton ne fait rien', devs: ['alim', 'bp1', 'bp2', 'act'], pa: { bp1: '1.1.1', act: '1.1.2' }, pre: K => { kGA(K, '0/0/3', 'Lumière couloir'); kLink(K, 'act', 'C', '0/0/3'); kProg(K, 'bp1'); kProg(K, 'act'); K.d.bp2.pa = '1.1.1'; kLink(K, 'bp2', 't1', '0/0/3'); },
  learn: ['Un collègue a posé un bouton dans le couloir. « Je l\'ai configuré, mais il ne fait rien ! »', 'Regarde son adresse physique… et s\'il a été programmé.'],
  goal: 'Fais fonctionner la touche 1 du couloir sur la lampe du couloir.',
  check: K => sameSet(kSim(K, 'bp2', 't1'), ['couloir']) ? '' : 'La touche 1 du couloir doit commander la lampe du couloir.' },
 { id: 'd3', fault: true, bus: false, title: 'Dépannage : plus rien ne répond', devs: ['alim', 'bp1', 'act'], pa: { bp1: '1.1.1', act: '1.1.2' }, pre: K => { kGA(K, '0/0/1', 'Lumière entrée'); kLink(K, 'bp1', 't1', '0/0/1'); kLink(K, 'act', 'A', '0/0/1'); kProg(K, 'bp1'); kProg(K, 'act'); },
  learn: ['Le client : « Ce matin, plus aucun bouton ne marche. Il y a eu un orage cette nuit. »', 'Le programme ne disparaît pas tout seul. Pense d\'abord à l\'<b>alimentation du bus</b>.'],
  goal: 'Remets l\'installation en marche.',
  check: K => K.bus && sameSet(kSim(K, 'bp1', 't1'), ['entree']) ? '' : 'Le bus doit être alimenté et la touche 1 doit commander l\'entrée.' },
];
const sameSet = (a, b) => a.length === b.length && b.every(x => a.includes(x));
function kNew(lv) { const K = { lv: lv.id, d: {}, gas: [], out: {}, log: [], bus: lv.bus !== false, tested: false };
  lv.devs.forEach(id => K.d[id] = { pa: (lv.pa || {})[id] || '', links: {}, live: null });
  if (lv.pre) lv.pre(K); return K; }
function kGA(K, a, n) { if (!K.gas.find(g => g.a === a)) K.gas.push({ a, n }); }
function kLink(K, d, o, a) { const L = K.d[d].links; L[o] = L[o] || []; if (!L[o].includes(a)) L[o].push(a); }
function kProg(K, d) { const x = K.d[d]; x.live = { pa: x.pa, links: JSON.parse(JSON.stringify(x.links)) }; }
function kSim(K, dev, obj) { if (!K.bus) return []; const s = K.d[dev] && K.d[dev].live; if (!s) return []; const ga = (s.links[obj] || [])[0]; if (!ga) return [];
  const pas = Object.entries(K.d).filter(([, x]) => x.live && x.live.pa).map(([, x]) => x.live.pa); if (pas.filter(p => p === s.pa).length > 1) return [];
  const res = []; for (const id in K.d) { const x = K.d[id]; if (!x.live || KDEV[id].kind !== 'a') continue; KDEV[id].objs.forEach(o => { if ((x.live.links[o.id] || []).includes(ga)) res.push(o.out); }); } return res; }
const gaOk = a => { const m = String(a).trim().match(/^(\d{1,2})\/(\d)\/(\d{1,3})$/); return m && +m[1] <= 31 && +m[2] <= 7 && +m[3] <= 255 && !(+m[1] === 0 && +m[2] === 0 && +m[3] === 0); };
const paOk = a => { const m = String(a).trim().match(/^(\d{1,2})\.(\d{1,2})\.(\d{1,3})$/); return m && +m[1] <= 15 && +m[2] <= 15 && +m[3] >= 1 && +m[3] <= 255; };
S.knx = S.knx || {}; let KS = null;
function viewKnxList(m) {
  m.innerHTML = `<button class="back" onclick="nav('metier')">‹ Le métier en vrai</button><h1>🎛️ Simulateur KNX</h1>
  <p class="small">Comme dans le logiciel ETS : tu donnes les adresses, tu crées les liaisons, tu programmes, puis tu testes.</p>
  <div class="card ana"><div class="anat">🔍 L'idée du KNX</div>Tous les appareils sont branchés sur un même câble, le <b>bus</b> (environ 30 V continu). Les boutons n'ont aucun fil vers les lampes : ils envoient des <b>messages</b> sur le bus, comme des SMS dans un groupe. Les actionneurs lisent ces messages et allument ou coupent les lampes.</div>
  ${KLV.map((l, i) => { const r = S.knx[l.id]; return `<div class="row" onclick="nav('knx','${l.id}')"><span>${l.fault ? '🔧' : '🎓'} <b>${i + 1}. ${l.title}</b><br><span class="small">${l.fault ? 'Dépannage' : 'Configuration'}${r ? ' · réussi ✓' : ''}</span></span><span class="badge ${r ? 'ok' : ''}">${r ? '✓' : '▶'}</span></div>`; }).join('')}`;
}
function viewKnx(m, id) {
  const lv = KLV.find(l => l.id === id); if (!lv) return nav('knxlist'); if (!KS || KS.lv !== id) KS = kNew(lv); const K = KS;
  const gaName = a => (K.gas.find(g => g.a === a) || {}).n || '';
  const dirty = d => { const x = K.d[d]; return !x.live || JSON.stringify({ pa: x.pa, links: x.links }) !== JSON.stringify(x.live); };
  m.innerHTML = `<button class="back" onclick="KS=null;nav('knxlist')">‹ Missions KNX</button><h1>${lv.fault ? '🔧' : '🎓'} ${lv.title}</h1>
   <div class="card">${lv.learn.map(p => `<p>${p}</p>`).join('')}</div><div class="card mgoal"><b>🎯 Objectif</b><p>${lv.goal}</p></div>
   ${lv.fault ? `<div class="pchips wrap"><button class="pchip" id="kmes">📏 Mesurer la tension du bus</button>${!K.bus ? '<button class="pchip" id="kalim">🔋 Regarder l\'alimentation</button>' : ''}</div><div id="kmesout"></div>` : ''}
   <h2>1. Les appareils</h2>${lv.devs.map(d => { const D = KDEV[d], x = K.d[d]; return `<div class="card kdev"><div class="kdh"><span class="kic">${D.ic}</span><div><b>${D.n}</b>${D.kind === 'psu' ? `<div class="small">${K.bus ? '🟢 Alimente le bus' : '🔴 LED éteinte'}</div>` : `<div class="inrow kpa"><span class="small">Adresse physique</span><input data-pa="${d}" value="${x.pa}" placeholder="ex. 1.1.1" inputmode="decimal" autocomplete="off"></div>`}</div></div>
     ${D.objs.map(o => `<div class="kobj"><span>${o.n}</span><div class="kgas">${(x.links[o.id] || []).map((a, j) => `<span class="kga ${j === 0 && D.kind === 's' ? 'send' : ''}" data-un="${d}|${o.id}|${a}" title="retirer">${a} ${gaName(a) ? '· ' + gaName(a) : ''} ✕</span>`).join('')}<button class="kadd" data-add="${d}|${o.id}">＋ lier</button></div></div>`).join('')}
     ${D.kind !== 'psu' ? `<button class="btn ghost kprog" data-prog="${d}">📥 Programmer ${dirty(d) ? '<span class="kdirty">modifs non chargées</span>' : '✓ à jour'}</button>` : ''}</div>`; }).join('')}
   <h2>2. Les adresses de groupe</h2><div class="card">${K.gas.length ? K.gas.map(g => `<div class="row static"><span><b>${g.a}</b> · ${g.n}</span></div>`).join('') : '<p class="small">Aucune adresse de groupe pour l\'instant. Clique sur « ＋ lier » à côté d\'un objet pour en créer une.</p>'}</div>
   <h2>3. Tester</h2><div class="card ktest"><div class="kbtns">${lv.devs.filter(d => KDEV[d].kind === 's').flatMap(d => KDEV[d].objs.map(o => `<button class="btn ghost" data-press="${d}|${o.id}">${d === 'det' ? '🚶 Passer devant le détecteur' : KDEV[d].ic + ' ' + KDEV[d].n.split('·')[1].trim() + ' · ' + o.n.split('·')[0].trim()}</button>`)).join('')}</div>
    <div class="kouts">${Object.keys(KOUT).filter(o => lv.devs.some(d => KDEV[d].objs.some(x => x.out === o))).map(o => `<span class="kout ${K.out[o] ? 'on' : ''}">${KOUT[o]}${o === 'volet' ? (K.out[o] ? ' ⬇️' : ' ⬆️') : ''}</span>`).join('')}</div>
    <div class="klog">${K.log.slice(-4).map(l => `<div>${l}</div>`).join('') || '<span class="small">Le moniteur de bus affichera les messages (télégrammes) ici.</span>'}</div></div>
   <button class="btn big" id="kcheck">✅ Vérifier ma mission</button><div id="kres"></div>`;
  const re = () => viewKnx(m, id);
  m.querySelectorAll('[data-pa]').forEach(i => i.onchange = () => { K.d[i.dataset.pa].pa = i.value.trim(); re(); });
  m.querySelectorAll('[data-un]').forEach(s => s.onclick = () => { const [d, o, a] = s.dataset.un.split('|'); K.d[d].links[o] = K.d[d].links[o].filter(x => x !== a); re(); });
  m.querySelectorAll('[data-add]').forEach(b => b.onclick = () => { const [d, o] = b.dataset.add.split('|'); const sh = sheet(`<b>Lier : ${KDEV[d].objs.find(x => x.id === o).n}</b><p class="small">Choisis une adresse de groupe existante, ou crée-en une.</p>${K.gas.map(g => `<div class="row" data-g="${g.a}"><span><b>${g.a}</b> · ${g.n}</span><span class="chev">›</span></div>`).join('')}
     <h3>Nouvelle adresse de groupe</h3><div class="inrow"><input id="nga" placeholder="ex. 0/0/1" autocomplete="off"></div><div class="inrow"><input id="ngn" placeholder="Nom (ex. Lumière entrée)" autocomplete="off"></div><p class="small">Format : groupe principal (0-31) / intermédiaire (0-7) / sous-groupe (0-255). 0/0/0 est interdite.</p><button class="btn" id="ngo">Créer et lier</button><p id="nerr" class="badt small"></p>`);
    sh.querySelectorAll('[data-g]').forEach(r => r.onclick = () => { kLink(K, d, o, r.dataset.g); sh.parentNode.remove(); re(); });
    sh.querySelector('#ngo').onclick = () => { const a = sh.querySelector('#nga').value.trim(), n = sh.querySelector('#ngn').value.trim(); if (!gaOk(a)) return sh.querySelector('#nerr').textContent = 'Adresse invalide. Exemple : 0/0/1'; if (!n) return sh.querySelector('#nerr').textContent = 'Donne un nom clair à ton adresse de groupe.'; kGA(K, a, n); kLink(K, d, o, a); sh.parentNode.remove(); re(); }; });
  m.querySelectorAll('[data-prog]').forEach(b => b.onclick = () => { const d = b.dataset.prog, x = K.d[d];
    if (!K.bus) { K.log.push('⚠️ Programmation impossible : pas de tension sur le bus.'); return re(); }
    if (!paOk(x.pa)) { K.log.push(`⚠️ ${KDEV[d].n} : adresse physique invalide (forme zone.ligne.appareil, appareil ≥ 1).`); return re(); }
    const other = Object.entries(K.d).find(([k, y]) => k !== d && ((y.live && y.live.pa === x.pa) || y.pa === x.pa) && KDEV[k].kind !== 'psu');
    if (other) { K.log.push(`⚠️ L'adresse ${x.pa} est déjà utilisée par « ${KDEV[other[0]].n} ». Chaque adresse physique doit être unique.`); return re(); }
    kProg(K, d); K.log.push(`📥 ${x.pa} programmé (${KDEV[d].n.split('·')[0].trim()})`); sfx('step'); re(); });
  m.querySelectorAll('[data-press]').forEach(b => b.onclick = () => { const [d, o] = b.dataset.press.split('|'); K.tested = true; const x = K.d[d];
    if (!K.bus) { K.log.push('… aucun télégramme : le bus ne répond pas.'); return re(); }
    if (!x.live) { K.log.push(`… ${KDEV[d].n.split('·')[0].trim()} ne fait rien : il n'a jamais été programmé.`); return re(); }
    const ga = (x.live.links[o] || [])[0]; if (!ga) { K.log.push(`… ${x.live.pa} : cet objet n'est lié à aucune adresse de groupe.`); return re(); }
    const outs = kSim(K, d, o); const ref = outs[0]; const val = d === 'det' ? 1 : (ref ? (K.out[ref] ? 0 : 1) : 1);
    outs.forEach(oo => K.out[oo] = !!val); K.log.push(`📨 ${x.live.pa} → ${ga} : ${val ? 'ON (1)' : 'OFF (0)'}${outs.length ? ' → ' + outs.map(oo => KOUT[oo]).join(', ') : ' → personne n\'écoute'}`); sfx(outs.length ? 'ok' : 'bad'); re(); });
  if ($('#kmes')) $('#kmes').onclick = () => { $('#kmesout').innerHTML = `<div class="card"><p>📏 Multimètre sur les bornes rouge/noire du bouton : <b>${K.bus ? '29,4 V continu' : '0 V'}</b>.</p>${K.bus ? '<p class="small">Le bus est bien alimenté (environ 30 V continu).</p>' : '<p class="small">Pas de tension sur le bus : aucun appareil ne peut communiquer.</p>'}</div>`; };
  if ($('#kalim')) $('#kalim').onclick = () => { $('#kmesout').innerHTML = `<div class="card"><p>🔋 L'alimentation KNX est éteinte. Dans le tableau, son disjoncteur est en position basse (il a déclenché pendant l'orage).</p><button class="btn" id="krearm">Réarmer le disjoncteur de l'alimentation</button></div>`; $('#krearm').onclick = () => { K.bus = true; K.log.push('🔋 Alimentation KNX rétablie : bus à 29 V.'); re(); }; };
  $('#kcheck').onclick = () => { const msg = lv.check(K); if (msg) { $('#kres').innerHTML = `<div class="card bilan"><p class="badt">Pas encore…</p><p>${msg}</p><p class="small">Astuce : as-tu bien <b>programmé</b> (📥) les appareils après tes modifications ? Tu peux aussi tester avec les boutons.</p></div>`; sfx('bad'); return; }
    const first = !S.knx[lv.id]; S.knx[lv.id] = { d: today() }; markActive(); if (first) gainXP(40); save(); confetti(120); sfx('lvl');
    const nx = KLV[KLV.indexOf(lv) + 1];
    $('#kres').innerHTML = `<div class="card okc"><h3>🎉 Mission réussie !</h3><p class="small">${lv.fault ? 'Panne trouvée et réparée. En vrai, tu expliquerais ensuite au client ce qui s\'est passé.' : 'Ta configuration fonctionne comme sur une vraie installation.'}</p>${nx ? `<button class="btn" onclick="KS=null;nav('knx','${nx.id}')">Mission suivante : ${nx.title} ›</button>` : '<button class="btn" onclick="KS=null;nav(\'knxlist\')">Retour aux missions</button>'}</div>`; };
}
