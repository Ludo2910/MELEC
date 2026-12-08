// ==== HUB « PLUS », BADGES, DÉFIS HEBDO, BILAN PROF ====
function viewPlus(m) {
  const it = (ic, t, s, go) => `<div class="row" onclick="${go}"><span>${ic} <b>${t}</b><br><span class="small">${s}</span></span><span class="chev">›</span></div>`;
  const nb = badgeList().filter(b => b.ok).length;
  m.innerHTML = `<h1>Plus</h1>
  <div class="sect">S'organiser</div>
  ${it('🗓️', 'Mon planning jusqu\'au bac', 'Tâches du jour, CCF, compte à rebours', "nav('plan')")}
  ${it('🍅', 'Pomodoro', 'Minuteur de travail et statistiques', "nav('pomo')")}
  <div class="sect">S'entraîner en situation</div>
  ${it('🧪', 'Labos métier', 'Mise en service et mesures, habilitation, réseaux, automate', "nav('labs')")}
  ${it('📐', 'Sujets E2 complets', E2S.length + ' dossiers techniques (habitat, industrie, IRVE + PV)', "nav('e2list')")}
  ${it('✍️', 'Écrits de français et d\'histoire-géo', 'Sujets chronométrés + grille + correction par Claude', "nav('writs')")}
  ${it('🎤', 'Oraux', 'Anglais (expression, compréhension) et chef-d\'œuvre', "nav('orals')")}
  <div class="sect">Suivre ma progression</div>
  ${it('🏅', 'Badges et défis de la semaine', nb + '/' + badgeList().length + ' badges obtenus', "nav('badges')")}
  ${it('📋', 'Bilan à montrer au prof', 'Rapport imprimable de tout ton travail', "nav('bilan')")}
  ${it('💾', 'Sauvegarde', 'En ligne, code de restauration, fichier', "nav('save')")}
  <div class="card small">📴 <b>Version hors ligne</b> : le fichier <i>MELEC-Studio-hors-ligne.html</i> fourni dans la conversation s'ouvre dans n'importe quel navigateur, sans connexion. Tes données y sont stockées à part : utilise le code de sauvegarde pour les transférer.</div>`;
}
function viewE2List(m) { m.innerHTML = `<button class="back" onclick="nav('plus')">‹ Plus</button><h1>Sujets E2 complets</h1><p class="small">Format de l'épreuve E2 (analyse d'une installation, choix de matériels, calculs, organisation de l'intervention). Chaque dossier enchaîne les questions dans l'ordre d'un vrai sujet ; la note compte dans le pôle Sécurité · Maintenance · Communication.</p>` +
  E2S.map(k => { const sc = (S.cases || {})[k.id]; return `<div class="row" onclick="nav('e2','${k.id}')"><span>📐 ${k.title}<br><span class="small">${k.steps.length} questions · ≈ ${Math.round(k.steps.length * 3.5)} min</span></span>${sc !== undefined ? `<span class="badge ${sc >= 10 ? 'ok' : 'bad'}">${fmt(sc, 1)}</span>` : '<span class="chev">›</span>'}</div>`; }).join(''); }

// ---------- dates ----------
function frDate(s) { const m = String(s).match(/(\d{2})\/(\d{2})\/(\d{4})/); return m ? new Date(+m[3], +m[2] - 1, +m[1]) : null; }
function weekStart(d) { const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }
function thisWeek() { const w0 = weekStart(new Date()); return S.tests.filter(t => { const d = frDate(t.date); return d && d >= w0; }); }
function weekDays() { const w0 = weekStart(new Date()); return Object.keys(S.days).filter(k => new Date(k + 'T12:00') >= w0).length; }

// ---------- badges ----------
function badgeList() {
  const T = S.tests, n = T.length, wire = Object.values(S.wire || {}), labs = S.labs || {};
  const nRead = CHAPTERS.filter(c => S.read[c.id]).length; const pomos = S.pomo.sessions || 0;
  const gen = POLES.filter(p => p.gen).filter(p => (S.grades[p.id] || []).length).length;
  const b = (ic, t, d, ok, prog) => ({ ic, t, d, ok: !!ok, prog });
  return [
    b('🎯', 'Premier pas', 'Faire un premier quiz ou contrôle', n >= 1),
    b('📚', 'Lecteur', 'Lire 10 chapitres', nRead >= 10, nRead + '/10'),
    b('🎓', 'Encyclopédie', 'Lire tous les chapitres', nRead >= CHAPTERS.length, nRead + '/' + CHAPTERS.length),
    b('🔥', 'Régulier', '7 jours de travail d\'affilée', streak() >= 7, streak() + '/7'),
    b('🌋', 'Inarrêtable', '30 jours d\'affilée', streak() >= 30, streak() + '/30'),
    b('🍅', 'Concentré', '25 Pomodoros', pomos >= 25, pomos + '/25'),
    b('💯', 'Sans faute', 'Obtenir 20/20 à une évaluation', T.some(t => t.note >= 20)),
    b('🔌', 'Câbleur', 'Réussir 10 niveaux de câblage à 20/20', wire.filter(w => w.best >= 20).length >= 10, wire.filter(w => w.best >= 20).length + '/10'),
    b('🏭', 'Maître câbleur', 'Tous les niveaux à 20/20', WLEVELS.every(l => (S.wire[l.id] || {}).best >= 20), wire.filter(w => w.best >= 20).length + '/' + WLEVELS.length),
    b('🔍', 'Dépanneur', 'Résoudre 6 pannes', Object.values(S.wdiag || {}).filter(x => x.best >= 10).length >= 6, Object.values(S.wdiag || {}).filter(x => x.best >= 10).length + '/6'),
    b('⏱️', 'Épreuve réussie', 'Avoir 12/20 ou plus à une épreuve chronométrée de câblage', (S.wexam || []).some(e => e.note >= 12)),
    b('📏', 'Vérificateur', 'Mise en service ≥ 16/20', (labs.mes || {}).best >= 16),
    b('🦺', 'Habilité', 'Habilitation en situation ≥ 16/20', (labs.hab || {}).best >= 16),
    b('🌐', 'Réseau OK', 'Labo réseaux ≥ 16/20', (labs.net || {}).best >= 16),
    b('🤖', 'Automaticien', 'Réussir les 4 programmes automate', ['p1', 'p2', 'p3', 'p4'].every(k => ((labs.plc || {})[k] || 0) >= 20)),
    b('📐', 'Prêt pour l\'E2', 'Avoir 12/20 ou plus aux 3 sujets E2', E2S.every(k => ((S.cases || {})[k.id] || 0) >= 12)),
    b('✍️', 'Plume', 'Rendre un sujet d\'écrit noté', Object.values(S.writings || {}).some(w => w.note !== undefined)),
    b('🌍', 'Polyvalent', 'Une note dans toutes les matières générales', gen >= POLES.filter(p => p.gen).length, gen + '/' + POLES.filter(p => p.gen).length),
    b('🏆', 'Bac blanc', 'Terminer un bac blanc', T.some(t => /bac blanc/i.test(t.mode || ''))),
    b('⭐', 'Mention', 'Moyenne estimée ≥ 14 avec toutes les matières notées', (() => { const x = bulletin(); return x.est >= 14 && !x.missing; })()),
  ];
}
// défis hebdo : tirés selon le numéro de semaine
const WCH = [
  { t: 'Faire 5 évaluations', f: w => w.length, g: 5 },
  { t: 'Travailler 4 jours différents', f: () => weekDays(), g: 4 },
  { t: 'Réussir 2 câblages à 20/20', f: w => w.filter(t => /^Câblage/.test(t.mode) && t.note >= 20).length, g: 2 },
  { t: 'Faire 1 labo métier', f: w => w.filter(t => /Mise en service|Habilitation|Réseau|Automate/i.test(t.mode)).length, g: 1 },
  { t: 'Obtenir 3 notes ≥ 14', f: w => w.filter(t => t.note >= 14).length, g: 3 },
  { t: 'Faire 2 évaluations en matières générales', f: w => w.filter(t => POLES.some(p => p.gen && p.id === t.pole)).length, g: 2 },
  { t: 'Résoudre 2 pannes', f: w => w.filter(t => /Dépannage|Panne/i.test(t.mode)).length, g: 2 },
  { t: 'Faire 1 sujet E2, écrit ou oral', f: w => w.filter(t => /Écrit|Oral|E2|maison neuve|scie|borne/i.test(t.mode)).length, g: 1 },
];
function weekChallenges() { const w0 = weekStart(new Date()); const wn = Math.floor(w0.getTime() / 6048e5); const w = thisWeek(); const idx = [wn % WCH.length, (wn + 3) % WCH.length, (wn + 5) % WCH.length];
  return idx.map(i => { const c = WCH[i]; const v = c.f(w); return { t: c.t, v: Math.min(v, c.g), g: c.g, ok: v >= c.g }; }); }
function viewBadges(m) {
  const ch = weekChallenges(), bl = badgeList();
  m.innerHTML = `<button class="back" onclick="nav('plus')">‹ Plus</button><h1>Badges et défis</h1>
  <div class="sect">Défis de la semaine</div>${ch.map(c => `<div class="card"><div style="display:flex;justify-content:space-between"><b>${c.ok ? '✅' : '🎯'} ${c.t}</b><span class="small">${c.v}/${c.g}</span></div><div class="track"><i style="width:${c.v / c.g * 100}%"></i></div></div>`).join('')}
  <p class="small">${ch.every(c => c.ok) ? '🎉 Semaine parfaite !' : 'Nouveaux défis chaque lundi.'}</p>
  <div class="sect">Badges (${bl.filter(b => b.ok).length}/${bl.length})</div><div class="bgrid">${bl.map(b => `<div class="bdg ${b.ok ? 'on' : ''}"><div class="bic">${b.ic}</div><b>${b.t}</b><span class="small">${b.d}${!b.ok && b.prog ? '<br>' + b.prog : ''}</span></div>`).join('')}</div>`;
}

// ---------- BILAN PROF ----------
function bilanData() {
  const b = bulletin(); const T = S.tests; const last30 = T.filter(t => { const d = frDate(t.date); return d && (Date.now() - d) < 30 * 864e5; });
  const nRead = CHAPTERS.filter(c => S.read[c.id]).length;
  return { b, T, last30, nRead, wireOK: WLEVELS.filter(l => (S.wire[l.id] || {}).best >= 20).length, diag: Object.values(S.wdiag || {}).filter(x => x.best >= 10).length, pomoMin: Object.values(S.pomo.log).reduce((a, x) => a + x, 0), days: Object.keys(S.days).length };
}
function bilanText() { const d = bilanData();
  return `Bilan MELEC Studio — ${S.name || 'Ludovic'} — ${new Date().toLocaleDateString('fr-FR')}
Moyenne d'entraînement estimée : ${d.b.est === null ? '–' : fmt(d.b.est, 1)}/20
${d.b.rows.map(r => `• ${r.name} : ${r.avg === null ? '–' : fmt(r.avg, 1)}`).join('\n')}
Chapitres lus : ${d.nRead}/${CHAPTERS.length} · Évaluations : ${d.T.length} (dont ${d.last30.length} ces 30 derniers jours)
Câblage : ${d.wireOK}/${WLEVELS.length} niveaux à 20/20 · Pannes résolues : ${d.diag}/${DIAGS.length}
Jours de travail : ${d.days} · Temps Pomodoro : ${Math.round(d.pomoMin / 60)} h`; }
function bilanHTML() { const d = bilanData(); const row = (a, b) => `<tr><td>${a}</td><td style="text-align:right"><b>${b}</b></td></tr>`;
  const labs = S.labs || {}; const lab = k => labs[k] && labs[k].best !== undefined ? fmt(labs[k].best, 1) + '/20' : '–';
  return `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>Bilan MELEC Studio</title><style>body{font:14px/1.5 system-ui,sans-serif;max-width:800px;margin:24px auto;padding:0 16px;color:#111}h1{font-size:22px}h2{font-size:16px;margin-top:22px;border-bottom:2px solid #ddd}table{width:100%;border-collapse:collapse}td,th{padding:5px 6px;border-bottom:1px solid #eee;text-align:left}.ok{color:#0a7a3e}.bad{color:#b3261e}small{color:#666}</style></head><body>
<h1>Bilan d'entraînement — Bac Pro MELEC</h1><p>${esc(S.name || 'Ludovic')} · édité le ${new Date().toLocaleDateString('fr-FR')}</p>
<h2>Moyennes par matière (5 dernières notes)</h2><table>${d.b.rows.map(r => row(r.name + ' <small>(coef. ' + String(r.coef).replace('.', ',') + ')</small>', r.avg === null ? '–' : fmt(r.avg, 1))).join('')}${row('Moyenne estimée', d.b.est === null ? '–' : fmt(d.b.est, 1) + '/20')}</table>
<p><small>${['P1', 'P2', 'P3', 'P4'].map(p => POLES.find(x => x.id === p).name + ' : ' + (avgOf(p) === null ? '–' : fmt(avgOf(p), 1))).join(' · ')}</small></p>
<h2>Activité</h2><table>${row('Chapitres de cours lus', d.nRead + '/' + CHAPTERS.length)}${row('Évaluations réalisées', d.T.length + ' (dont ' + d.last30.length + ' sur 30 jours)')}${row('Jours de travail', d.days)}${row('Temps de travail chronométré', Math.round(d.pomoMin / 60) + ' h')}</table>
<h2>Compétences pratiques simulées</h2><table>${row('Câblage : niveaux réussis à 20/20', d.wireOK + '/' + WLEVELS.length)}${row('Dépannage : pannes résolues', d.diag + '/' + DIAGS.length)}${row('Épreuves de câblage chronométrées', (S.wexam || []).length ? (S.wexam || []).length + ' (meilleure ' + fmt(Math.max(...S.wexam.map(e => e.note)), 1) + ')' : '–')}${row('Mise en service et mesures', lab('mes'))}${row('Habilitation électrique en situation', lab('hab'))}${row('Réseaux (RJ45, adressage, diagnostic)', lab('net'))}${row('Automate (ladder) : programmes réussis', ['p1', 'p2', 'p3', 'p4'].filter(k => ((labs.plc || {})[k] || 0) >= 20).length + '/4')}${E2S.map(k => row('Sujet E2 : ' + k.title, (S.cases || {})[k.id] !== undefined ? fmt(S.cases[k.id], 1) + '/20' : '–')).join('')}</table>
<h2>20 dernières évaluations</h2><table><tr><th>Date</th><th>Activité</th><th style="text-align:right">Note</th></tr>${d.T.slice(-20).reverse().map(t => `<tr><td><small>${t.date}</small></td><td>${esc(t.mode || '')}</td><td style="text-align:right" class="${t.note >= 10 ? 'ok' : 'bad'}"><b>${fmt(t.note, 1)}</b></td></tr>`).join('')}</table>
<p><small>Document généré par MELEC Studio, outil d'entraînement personnel. Les notes sont des notes d'entraînement (quiz, simulations, auto-évaluation ou correction automatique), pas des notes officielles.</small></p></body></html>`; }
function viewBilan(m) { const d = bilanData();
  m.innerHTML = `<button class="back" onclick="nav('plus')">‹ Plus</button><h1>Bilan pour le prof</h1>
  <div class="card"><label class="small">Nom affiché sur le bilan</label><input id="bn" value="${esc(S.name || 'Ludovic')}" style="width:100%"></div>
  ${bilanHTML_preview(d)}
  <div class="actions"><button class="btn ghost" id="cp">📋 Copier le résumé</button><button class="btn" id="dl">⬇️ Télécharger le rapport</button></div><p class="small">Le rapport est une page HTML imprimable (ouvre-la puis « Imprimer → PDF »).</p>`;
  $('#bn').onchange = e => { S.name = e.target.value.trim(); save(); };
  $('#cp').onclick = () => { const t = bilanText(); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast('Résumé copié'), () => { $('#main').insertAdjacentHTML('beforeend', `<textarea rows="10" style="width:100%">${esc(t)}</textarea>`); }); };
  $('#dl').onclick = () => downloadFile('bilan-melec-' + today() + '.html', bilanHTML(), bilanText());
}
function bilanHTML_preview(d) { return `<div class="hero center"><div class="small">Moyenne d'entraînement estimée</div><div class="big">${d.b.est === null ? '–' : fmt(d.b.est, 1)}<small>/20</small></div></div>
  <div class="grid4"><div class="stat"><b>${d.nRead}/${CHAPTERS.length}</b><span>chapitres</span></div><div class="stat"><b>${d.T.length}</b><span>évaluations</span></div><div class="stat"><b>${d.wireOK}/${WLEVELS.length}</b><span>câblages</span></div><div class="stat"><b>${d.days}</b><span>jours</span></div></div>`; }
