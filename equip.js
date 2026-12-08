// ==== 2c · MAISON CONNECTÉE À ÉQUIPER + DEVIS ====
const EROOMS = [['entree', 'Entrée', 0, 0], ['sejour', 'Séjour', 1, 0], ['cuisine', 'Cuisine', 2, 0], ['degag', 'Dégagement', 1, 1], ['ch1', 'Chambre 1', 0, 1], ['sdb', 'Salle de bain', 2, 1], ['ch2', 'Chambre 2', 0, 2], ['wc', 'WC', 1, 2], ['garage', 'Garage', 2, 2]];
// prix FICTIFS, uniquement pour l'exercice
const EDEV = {
 box: { n: 'Box domotique (passerelle)', ic: '📦', pu: 250, h: 1 }, daaf: { n: 'Détecteur de fumée (DAAF)', ic: '🔥', pu: 25, h: 0.25 },
 central: { n: 'Centrale d\'alarme + clavier', ic: '🛡️', pu: 350, h: 1.5 }, siren: { n: 'Sirène', ic: '📢', pu: 120, h: 0.5 },
 pir: { n: 'Détecteur de mouvement (alarme)', ic: '👁️', pu: 60, h: 0.5 }, contact: { n: 'Contact d\'ouverture', ic: '🧲', pu: 35, h: 0.25 },
 volet: { n: 'Module de volet motorisé', ic: '🪟', pu: 90, h: 1 }, filp: { n: 'Module fil pilote (chauffage)', ic: '🌡️', pu: 70, h: 0.75 },
 thermo: { n: 'Thermostat d\'ambiance connecté', ic: '🎚️', pu: 150, h: 1 }, presL: { n: 'Détecteur de présence (éclairage)', ic: '💡', pu: 80, h: 0.75 },
 balise: { n: 'Balisage lumineux (chemin lumineux)', ic: '🔦', pu: 45, h: 0.5 }, prise: { n: 'Prise connectée', ic: '🔌', pu: 40, h: 0.25 },
 fuite: { n: 'Détecteur de fuite d\'eau', ic: '💧', pu: 40, h: 0.25 }, appel: { n: 'Bouton d\'appel / médaillon de téléassistance', ic: '🆘', pu: 90, h: 0.5 },
 cam: { n: 'Caméra extérieure', ic: '📹', pu: 180, h: 1.5 }, temp: { n: 'Capteur de température', ic: '🌡', pu: 30, h: 0.25 },
};
const EMIS = [
 { id: 'e1', title: 'La maison des Petit : sécurité et confort', budget: 3200, rate: 50,
  brief: 'M. et Mme Petit veulent :<br>• une <b>alarme</b> qui protège la porte d\'entrée, la porte du garage et le séjour ;<br>• des <b>volets motorisés</b> pilotables au séjour et dans les 2 chambres ;<br>• piloter leur <b>chauffage électrique</b> (radiateurs à fil pilote) depuis leur téléphone ;<br>• bien sûr, respecter les <b>obligations</b> de sécurité.<br>Budget maximum : <b>3 200 € HT</b>, pose comprise.',
  rules: [
   [E => E.count('daaf') >= 1, 'Au moins un détecteur de fumée (obligatoire dans tout logement).', 6],
   [E => E.has('degag', 'daaf'), 'Le DAAF se place de préférence dans le dégagement qui dessert les chambres.', 2],
   [E => !E.has('cuisine', 'daaf') && !E.has('sdb', 'daaf'), 'Pas de DAAF dans la cuisine ou la salle de bain : la vapeur provoque de fausses alarmes.', 2],
   [E => E.count('box') === 1, 'Une box domotique (et une seule) pour piloter à distance.', 3],
   [E => E.count('central') === 1 && E.count('siren') >= 1, 'Une centrale d\'alarme et au moins une sirène.', 3],
   [E => E.has('entree', 'contact') && E.has('garage', 'contact'), 'Des contacts d\'ouverture sur la porte d\'entrée et la porte du garage.', 2],
   [E => E.has('sejour', 'pir'), 'Un détecteur de mouvement dans le séjour.', 2],
   [E => ['sejour', 'ch1', 'ch2'].every(r => E.has(r, 'volet')), 'Un module de volet au séjour et dans chaque chambre.', 3],
   [E => E.count('filp') >= 1 || E.count('thermo') >= 1, 'Un pilotage du chauffage (module fil pilote).', 2],
   [E => E.totalHT() <= 3200, 'Respect du budget (3 200 € HT).', 3]] },
 { id: 'e2', title: 'Mme Robin, 82 ans : rester chez soi en sécurité', budget: 1500, rate: 50,
  brief: 'Mme Robin vit seule. Sa fille veut :<br>• un <b>chemin lumineux</b> automatique la nuit, de la chambre 1 jusqu\'aux WC (pour éviter les chutes) ;<br>• pouvoir <b>appeler à l\'aide</b> facilement ;<br>• être prévenue en cas de <b>fuite d\'eau</b> dans la cuisine ou la salle de bain ;<br>• la sécurité incendie obligatoire.<br>Budget maximum : <b>1 500 € HT</b>.',
  rules: [
   [E => E.count('daaf') >= 1 && !E.has('cuisine', 'daaf'), 'Un détecteur de fumée, hors de la cuisine.', 6],
   [E => ['ch1', 'degag', 'wc'].every(r => E.has(r, 'presL') || E.has(r, 'balise')), 'Chemin lumineux : chambre 1, dégagement et WC.', 4],
   [E => E.count('appel') >= 1, 'Un bouton d\'appel ou médaillon de téléassistance.', 4],
   [E => E.has('cuisine', 'fuite') && E.has('sdb', 'fuite'), 'Des détecteurs de fuite dans la cuisine et la salle de bain.', 3],
   [E => E.count('box') === 1, 'Une box pour envoyer les alertes au téléphone de sa fille.', 2],
   [E => E.count('cam') === 0, 'Pas de caméra à l\'intérieur sans le consentement de Mme Robin : ce n\'était pas demandé, et c\'est une question de vie privée.', 2],
   [E => E.totalHT() <= 1500, 'Respect du budget (1 500 € HT).', 3]] },
];
S.equip = S.equip || {}; let EQ = null;
function eqApi(P, mis) { return { has: (r, d) => (P[r] || []).includes(d), count: d => Object.values(P).flat().filter(x => x === d).length,
  totalHT() { const n = {}; Object.values(P).flat().forEach(d => n[d] = (n[d] || 0) + 1); return Object.entries(n).reduce((a, [d, q]) => a + q * (EDEV[d].pu + EDEV[d].h * mis.rate), 0); } }; }
function viewEquipList(m) {
  m.innerHTML = `<button class="back" onclick="nav('metier')">‹ Le métier en vrai</button><h1>🏡 Maison à équiper</h1><p class="small">Lis la demande du client, place le matériel pièce par pièce, puis l'appli vérifie les règles et produit ton devis.</p>
  ${EMIS.map(x => `<div class="row" onclick="nav('equip','${x.id}')"><span>🏡 <b>${x.title}</b>${S.equip[x.id] ? `<br><span class="small">meilleure note ${fmt(S.equip[x.id].best, 1)}/20</span>` : ''}</span><span class="chev">›</span></div>`).join('')}`;
}
function viewEquip(m, id) {
  const mis = EMIS.find(x => x.id === id); if (!mis) return nav('equiplist'); if (!EQ || EQ.id !== id) EQ = { id, P: {} }; const P = EQ.P, E = eqApi(P, mis);
  m.innerHTML = `<button class="back" onclick="EQ=null;nav('equiplist')">‹ Missions</button><h1>${mis.title}</h1><div class="card mgoal"><b>📋 La demande du client</b><p>${mis.brief}</p></div>
   <p class="small">Touche une pièce pour y ajouter du matériel. Les prix sont fictifs, pour l'exercice. Main-d'œuvre comptée à ${mis.rate} €/h.</p>
   <div class="eplan">${EROOMS.map(([r, n, x, y]) => `<div class="eroom" style="grid-column:${x + 1};grid-row:${y + 1}" data-r="${r}"><b>${n}</b><div>${(P[r] || []).map(d => EDEV[d].ic).join(' ') || '<span class="small">vide</span>'}</div></div>`).join('')}</div>
   <div class="card"><b>Total actuel : ${Math.round(E.totalHT())} € HT</b> <span class="small">/ budget ${mis.budget} €</span><div class="track"><i style="width:${Math.min(100, E.totalHT() / mis.budget * 100)}%;background:${E.totalHT() > mis.budget ? 'var(--bad)' : 'var(--ok)'}"></i></div></div>
   <button class="btn big" id="echk">✅ Vérifier et faire le devis</button><div id="eres"></div>`;
  const re = () => viewEquip(m, id);
  m.querySelectorAll('[data-r]').forEach(el => el.onclick = () => { const r = el.dataset.r, name = EROOMS.find(x => x[0] === r)[1];
    const sh = sheet(`<b>${name}</b><div class="small">Déjà placé : ${(P[r] || []).map((d, i) => `<span class="kga" data-rm="${i}">${EDEV[d].ic} ${EDEV[d].n} ✕</span>`).join(' ') || 'rien'}</div><h3>Ajouter</h3>${Object.entries(EDEV).map(([k, d]) => `<div class="row" data-add="${k}"><span>${d.ic} ${d.n}<br><span class="small">${d.pu} € + ${d.h} h de pose</span></span><span class="chev">＋</span></div>`).join('')}`);
    sh.querySelectorAll('[data-add]').forEach(b => b.onclick = () => { P[r] = P[r] || []; P[r].push(b.dataset.add); sh.parentNode.remove(); re(); });
    sh.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { P[r].splice(+b.dataset.rm, 1); sh.parentNode.remove(); re(); }); });
  $('#echk').onclick = () => { const tot = mis.rules.reduce((a, r) => a + r[2], 0); const res = mis.rules.map(r => ({ ok: !!r[0](E), t: r[1], p: r[2] }));
    const note = Math.round(res.filter(r => r.ok).reduce((a, r) => a + r.p, 0) / tot * 200) / 10;
    const n = {}; Object.values(P).flat().forEach(d => n[d] = (n[d] || 0) + 1); const ht = E.totalHT();
    const mat = Object.entries(n).reduce((a, [d, q]) => a + q * EDEV[d].pu, 0), hrs = Object.entries(n).reduce((a, [d, q]) => a + q * EDEV[d].h, 0);
    $('#eres').innerHTML = `<h2>Vérification : ${fmt(note, 1)}/20</h2>${res.map(r => `<div class="row static"><span>${r.ok ? '✅' : '❌'} ${r.t}</span></div>`).join('')}
     <h2>🧾 Ton devis</h2><div class="card devis"><table class="full"><tr><th>Désignation</th><th>Qté</th><th>P.U. HT</th><th>Total HT</th></tr>${Object.entries(n).map(([d, q]) => `<tr><td>${EDEV[d].n}</td><td>${q}</td><td>${EDEV[d].pu} €</td><td>${q * EDEV[d].pu} €</td></tr>`).join('')}
     <tr><td>Main-d'œuvre (pose, paramétrage, mise en service)</td><td>${fmt(hrs, 2)} h</td><td>${mis.rate} €</td><td>${Math.round(hrs * mis.rate)} €</td></tr>
     <tr><th colspan="3">Total HT</th><th>${Math.round(ht)} €</th></tr><tr><td colspan="3">TVA 20 % (taux normal)</td><td>${Math.round(ht * 0.2)} €</td></tr><tr><th colspan="3">Total TTC</th><th>${Math.round(ht * 1.2)} €</th></tr></table>
     <p class="small">Matériel : ${mat} € · Main-d'œuvre : ${Math.round(hrs * mis.rate)} €. Certains travaux de rénovation de logement bénéficient d'un taux de TVA réduit : ton prof ou ton entreprise te diront lequel appliquer.</p></div>`;
    const prev = S.equip[id]; S.equip[id] = { best: Math.max(note, prev ? prev.best : 0), d: today() }; if (!prev) gainXP(30); addTest('Maison à équiper : ' + mis.title, note, 'P3'); markActive(); save(); if (note >= 16) confetti(100);
    $('#eres').scrollIntoView({ behavior: 'smooth' }); };
}
