// ==== INDICE DE CONFIANCE + CARNET D'ERREURS (fonctionne hors ligne) ====
const isBtsCh = id => /^B[A-Z]/.test(String(id || ''));
const plain = h => String(h || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
// --- petit moteur de quiz réutilisable : items {t:'mcq',q,o,a,e} ou {t:'num',q,a,u,e}
function miniQuiz(m, o) { // o : { title, items, back, onEnd(res) }
  const items = o.items.map(it => it.t === 'mcq' ? Object.assign({}, it, { ord: shuffle(it.o.map((t, k) => ({ t, k }))) }) : it); const res = []; let i = 0;
  const draw = () => { const it = items[i];
    m.innerHTML = `<button class="back" onclick="${o.back}">‹ Quitter</button><div class="testbar"><span>${o.title}</span><span class="timer">${res.filter(Boolean).length}/${i}</span></div><div class="bar"><i style="width:${Math.round(i / items.length * 100)}%"></i></div>
     <div class="card"><div class="small">Question ${i + 1}/${items.length}</div><p class="q">${it.q}</p>${it.t === 'mcq' ? it.ord.map((x, j) => `<button class="opt" data-k="${x.k}"><span class="optl">${'ABCDEF'[j]}</span>${x.t}</button>`).join('') : `<div class="inrow"><input id="mqn" inputmode="decimal" placeholder="Ta réponse" autocomplete="off"><span>${it.u || ''}</span></div><button class="btn" id="mqc">Valider</button>`}<div class="fb"></div></div>`;
    const done = good => { res[i] = good; markActive(); if (good && typeof gainXP === 'function') gainXP(5);
      $('.fb').innerHTML = `<p class="${good ? 'okt' : 'badt'}">${good ? pick(['Exact !', 'Bravo !', 'Bien joué !']) : 'Pas tout à fait.'}</p><p class="small">${it.e || ''}</p><div class="actions"><span></span><button class="btn" id="mqx">${i + 1 < items.length ? 'Suivante' : 'Terminer'}</button></div>`;
      $('#mqx').onclick = () => { i++; if (i < items.length) { draw(); window.scrollTo(0, 0); } else { save(); o.onEnd(res); } }; };
    m.querySelectorAll('.opt').forEach(b => b.onclick = () => { const good = +b.dataset.k === it.a; m.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (+x.dataset.k === it.a) x.classList.add('good'); }); if (!good) b.classList.add('wrong'); done(good); });
    if ($('#mqc')) { const chk = () => { const v = parseNum($('#mqn').value); if (isNaN(v)) return; $('#mqn').disabled = true; $('#mqc').remove(); const good = near(v, it.a); if (!good) $('.fb').insertAdjacentHTML('beforebegin', `<p class="small">Attendu : <b>${fmt(it.a, Math.abs(it.a) < 1 ? 3 : 2)} ${it.u || ''}</b></p>`); done(good); }; $('#mqc').onclick = chk; $('#mqn').onkeydown = e => { if (e.key === 'Enter') chk(); }; } };
  draw(); }
function miniEnd(m, res, back, extra) { const ok = res.filter(Boolean).length;
  m.innerHTML = `<div class="card center"><div class="big">${ok}/${res.length}</div><p>${ok === res.length ? '🎉 Parfait !' : ok >= res.length / 2 ? '👍 Bien, encore un petit effort.' : '💪 On recommence bientôt, ça va rentrer.'}</p>${extra || ''}<button class="btn" style="width:100%" onclick="${back}">Continuer</button></div>`; if (ok === res.length && typeof confetti === 'function') confetti(); }

// --- 1. INDICE DE CONFIANCE ---
let CONF = null;
const CONFS = { sur: ['😎', 'Sûr'], hes: ['🤔', 'J\'hésite'], has: ['🎲', 'Au hasard'] };
function cfBar() { if (S.settings.conf === false || !document.querySelector('#main .testbar')) return; const q = document.querySelector('#main .card p.q');
  if (!q || document.querySelector('#main .cfbar') || document.querySelector('#main .opt:disabled') || (document.querySelector('#main #na') || {}).disabled) return;
  CONF = null; q.insertAdjacentHTML('afterend', `<div class="cfbar"><span>Avant de répondre :</span>${Object.entries(CONFS).map(([k, [e, t]]) => `<button class="cfb" data-c="${k}">${e} ${t}</button>`).join('')}</div>`);
  document.querySelectorAll('#main .cfb').forEach(b => b.onclick = () => { CONF = b.dataset.c; document.querySelectorAll('#main .cfb').forEach(x => x.classList.toggle('on', x === b)); }); }
new MutationObserver(() => cfBar()).observe(document.getElementById('main'), { childList: true, subtree: true });
const _recordCf = record; record = function (it, good) { const c = CONF; CONF = null;
  S.conf = S.conf || { sur: [0, 0], hes: [0, 0], has: [0, 0], danger: 0 }; if (c) { S.conf[c][0]++; if (good) S.conf[c][1]++; } if (c === 'sur' && !good) S.conf.danger++;
  if (good && c === 'has') _recordCf(it, false); else { _recordCf(it, good); const s = it.key && S.qs[it.key]; if (good && c === 'hes' && s) { s.st = Math.max(1, s.st - 1); s.due = Date.now() + INTERVALS[s.st] * DAY; } }
  const typed = ($('#na') || {}).value; setTimeout(() => cfAfter(it, good, c, typed), 0); };
function cfAfter(it, good, c, typed) { const fb = document.querySelector('#main .fb'); if (!fb) return; document.querySelectorAll('#main .cfb').forEach(b => b.disabled = true);
  if (good && c === 'has') fb.insertAdjacentHTML('afterbegin', '<p class="cfmsg">🎲 Juste, mais au hasard : cette question reviendra dans ta révision comme une erreur.</p>');
  if (good && c === 'hes') fb.insertAdjacentHTML('afterbegin', '<p class="cfmsg">🤔 Juste, mais tu hésitais : elle reviendra un peu plus tôt.</p>');
  if (!good && c === 'sur') fb.insertAdjacentHTML('afterbegin', '<p class="cfmsg bad">⚠️ Faux alors que tu étais sûr : c\'est une idée fausse à corriger. Lis bien l\'explication, c\'est l\'erreur la plus importante.</p>');
  if (!good && it.key && !isBtsCh(it.ch)) errChips(fb, it, typed); }

// --- 2. CARNET D'ERREURS ---
const ERRK = {
 calc: ['🔢', 'Erreur de calcul', 'Formule, remplacement ou calculatrice.'], unit: ['📏', 'Unité ou conversion', 'kW/W, mA/A, mm²/m², Wh/kWh…'],
 conf: ['🔀', 'Confusion entre deux notions', 'Disjoncteur/différentiel, P/Q/S…'], lect: ['👀', 'Consigne mal lue', 'Question lue trop vite, mot « faux » raté…'],
 igno: ['❓', 'Je ne savais pas', 'La notion n\'est pas encore apprise.'] };
function errGuess(it, typed) { if (it.t !== 'num' || !typed) return null; const v = parseNum(typed); if (!v || !it.a) return null; const r = Math.abs(Math.log10(Math.abs(v / it.a)));
  return r > 0.9 && Math.abs(r - Math.round(r)) < 0.05 ? 'unit' : 'calc'; }
function errChips(fb, it, typed) { const g = errGuess(it, typed);
  fb.insertAdjacentHTML('beforeend', `<div class="errk"><div class="small"><b>Pourquoi tu t'es trompé ?</b> (ça remplit ton carnet d'erreurs)</div><div class="errkb">${Object.entries(ERRK).map(([k, [e, t]]) => `<button class="cfb${k === g ? ' sug' : ''}" data-e="${k}">${e} ${t}${k === g ? ' · probable' : ''}</button>`).join('')}</div></div>`);
  fb.querySelectorAll('[data-e]').forEach(b => b.onclick = () => { const k = b.dataset.e; S.errlog = (S.errlog || []).concat({ key: it.key, ch: it.ch, q: plain(it.q).slice(0, 160), c: k, d: today() }).slice(-250); save();
    b.closest('.errk').innerHTML = `<p class="small">✅ Noté dans ton carnet : <b>${ERRK[k][0]} ${ERRK[k][1]}</b>. <button class="link" onclick="nav('errbook')">Voir le carnet ›</button></p>`; }); }
function errLesson(e) { const ls = UNITS[e.ch] || []; const q = plain(e.q).replace(/^Vrai ou faux \? /, '');
  const hit = ls.find(l => l.s.some(s => s.q && plain(s.q).slice(0, 60) === q.slice(0, 60))); return (hit || ls.find(l => !S.mdone[l.id]) || ls[0] || {}).id; }
const ERRFIX = {
 unit: { tip: 'Convertis <b>avant</b> de calculer, et écris l\'unité à chaque ligne. C\'est comme la monnaie : on ne mélange pas des euros et des centimes dans la même addition.',
  fiche: 'k = × 1 000 · M = × 1 000 000 · m = ÷ 1 000 · µ = ÷ 1 000 000<br>1 kWh = 1 000 Wh (énergie) ≠ 1 kW (puissance)<br>1 mm² = 0,000 001 m²',
  q: [{ t: 'num', q: '2,5 kW = … W', a: 2500, u: 'W', e: '2,5 × 1 000 = 2 500 W.' }, { t: 'num', q: '30 mA = … A', a: 0.03, u: 'A', e: '30 ÷ 1 000 = 0,03 A.' }, { t: 'num', q: '1 500 Wh = … kWh', a: 1.5, u: 'kWh', e: '1 500 ÷ 1 000 = 1,5 kWh.' }, { t: 'mcq', q: 'Un radiateur de 2 kW marche 3 h. Énergie consommée ?', o: ['6 kWh', '6 kW', '0,67 kWh', '5 kWh'], a: 0, e: 'E = P × t = 2 kW × 3 h = 6 kWh (une énergie, en kWh).' }] },
 calc: { tip: 'Suis toujours les 4 étapes : 1. formule en lettres, 2. remplacement avec les unités, 3. calcul, 4. ordre de grandeur. Comme un devis : on vérifie que le total est cohérent avant de l\'envoyer.',
  fiche: 'P = U × I · I = P / U · U = R × I · R = U / I<br>Vérifie : un radiateur fait environ 1 à 3 kW, une prise 16 A, une lampe LED une dizaine de watts',
  q: [{ t: 'num', q: 'P = U × I avec U = 230 V et I = 10 A. P ?', a: 2300, u: 'W', e: '230 × 10 = 2 300 W.' }, { t: 'num', q: 'Un appareil de 3 680 W sous 230 V. I ?', a: 16, u: 'A', e: 'I = P / U = 3 680 / 230 = 16 A.' }, { t: 'num', q: 'U = 12 V, I = 0,5 A. R ?', a: 24, u: 'Ω', e: 'R = U / I = 12 / 0,5 = 24 Ω.' }, { t: 'mcq', q: 'Tu trouves qu\'une lampe LED consomme 9 000 W. Que fais-tu ?', o: ['Je refais le calcul : c\'est incohérent', 'J\'écris 9 000 W', 'J\'arrondis à 10 000 W', 'Je change d\'unité au hasard'], a: 0, e: 'L\'ordre de grandeur sert d\'alarme : une LED, c\'est quelques watts.' }] },
 conf: { tip: 'Tes confusions viennent souvent de deux mots qui se ressemblent. Pour chaque paire, retiens <b>une phrase</b> qui les sépare.',
  fiche: 'Disjoncteur : protège le <b>câble</b> (surcharge, court-circuit) · Différentiel : protège les <b>personnes</b> (fuite de courant)<br>Tension (V) : la « pression » · Intensité (A) : le « débit »<br>VAT : vérifie l\'absence de tension avant d\'intervenir · Multimètre : mesure',
  q: [{ t: 'mcq', q: 'Quel appareil protège les personnes contre un défaut d\'isolement ?', o: ['Le différentiel 30 mA', 'Le disjoncteur divisionnaire seul', 'Le contacteur', 'Le télérupteur'], a: 0, e: 'Le différentiel détecte la fuite de courant vers la terre.' }, { t: 'mcq', q: 'Le courant se mesure en :', o: ['ampères', 'volts', 'watts', 'ohms'], a: 0, e: 'Intensité = A ; tension = V.' }, { t: 'mcq', q: 'Avant d\'intervenir sur un circuit consigné, on utilise :', o: ['un VAT', 'un multimètre en ohmmètre', 'une pince ampèremétrique', 'un testeur de prise'], a: 0, e: 'Le VAT est l\'appareil prévu pour vérifier l\'absence de tension.' }, { t: 'mcq', q: 'La puissance utile, transformée en chaleur ou mouvement, est :', o: ['la puissance active P (W)', 'la puissance réactive Q (var)', 'la puissance apparente S (VA)', 'la tension'], a: 0, e: 'P est la puissance vraiment utile.' }] },
 lect: { tip: 'Lis la question <b>deux fois</b>. Entoure le verbe, les données et l\'unité demandée. Repère les pièges : « faux », « sauf », « ne… pas ».',
  fiche: '1. Lire en entier · 2. Entourer ce qui est demandé · 3. Souligner les données · 4. Relire la question avant de valider',
  q: [{ t: 'mcq', q: 'La question demande la puissance <b>en kW</b>. Tu trouves 2 300 W. Tu réponds :', o: ['2,3 kW', '2 300 kW', '2 300', '23 kW'], a: 0, e: 'Toujours donner l\'unité demandée.' }, { t: 'mcq', q: 'Quelle affirmation est <b>fausse</b> ?', o: ['Un différentiel protège contre les surcharges', 'Un disjoncteur protège contre les courts-circuits', 'Un VAT vérifie l\'absence de tension', 'Le 30 mA protège les personnes'], a: 0, e: 'Il fallait trouver la fausse : le différentiel ne protège pas contre les surcharges.' }, { t: 'mcq', q: '« Citez <b>deux</b> protections » : combien de réponses faut-il ?', o: ['2', '1', '3', 'autant que possible'], a: 0, e: 'Le nombre demandé fait partie de la consigne.' }] },
};
function viewErrBook(m, arg) {
  if (arg && ERRFIX[arg]) { const f = ERRFIX[arg]; m.innerHTML = `<button class="back" onclick="nav('errbook')">‹ Carnet d'erreurs</button>${phead(ERRK[arg][0] + ' ' + ERRK[arg][1], 'Mini-rattrapage : la méthode, puis 3 ou 4 questions.')}
    <div class="card"><p>${f.tip}</p><div class="formula left">${f.fiche}</div><button class="btn" style="width:100%" id="go">C'est parti</button></div>`;
    $('#go').onclick = () => miniQuiz(m, { title: 'Rattrapage', items: f.q, back: "nav('errbook')", onEnd: res => { S.errfix = S.errfix || {}; S.errfix[arg] = today(); miniEnd(m, res, "nav('errbook')"); } }); return; }
  const log = (S.errlog || []).filter(e => !isBtsCh(e.ch) && CHAPTERS.find(c => c.id === e.ch)); const cf = S.conf || { sur: [0, 0], hes: [0, 0], has: [0, 0], danger: 0 };
  const cnt = {}; Object.keys(ERRK).forEach(k => cnt[k] = log.filter(e => e.c === k).length); const tot = log.length; const top = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0];
  const pct = (a) => a[0] ? Math.round(a[1] / a[0] * 100) + ' % justes' : '–';
  m.innerHTML = `<button class="back" onclick="nav('trainhub')">‹ S'entraîner</button>${phead('Mon carnet d\'erreurs', 'Comprendre <b>pourquoi</b> tu te trompes, pour arrêter de refaire la même erreur.')}` +
   (tot ? `<div class="card"><b>Ton erreur n°1 : ${ERRK[top][0]} ${ERRK[top][1]}</b><p class="small">${cnt[top]} fois sur ${tot} erreurs classées. Un mini-rattrapage ciblé t'attend.</p>${top !== 'igno' ? `<button class="btn" style="width:100%" onclick="nav('errbook','${top}')">Faire le rattrapage</button>` : ''}</div>` : `<div class="card"><p class="small">Ton carnet est vide. Pendant les contrôles et les révisions, quand tu te trompes, choisis la raison de ton erreur : elle s'ajoute ici.</p></div>`) +
   glist('Mes types d\'erreurs', Object.entries(ERRK).map(([k, [e, t, s]]) => gi(e, k === 'igno' ? 'k' : 'o', t, `${s} · ${cnt[k]} fois`, k === 'igno' ? '' : `nav('errbook','${k}')`, tot ? pbar(cnt[k] / tot, '#f97316') : ''))) +
   glist('Mon indice de confiance', [gi('😎', 'g', 'Quand tu es sûr', pct(cf.sur), ''), gi('🤔', 'y', 'Quand tu hésites', pct(cf.hes), ''), gi('🎲', 'k', 'Au hasard', pct(cf.has) + ' · revues comme des erreurs', ''), gi('⚠️', 'r', 'Faux alors que tu étais sûr', `${cf.danger} fois · ce sont des idées fausses à corriger en priorité`, '')],
    `${S.settings.conf === false ? 'Les boutons de confiance sont désactivés.' : 'Avant chaque réponse d\'un contrôle, tu peux dire si tu es sûr.'} <button class="link" onclick="S.settings.conf=${S.settings.conf === false};save();nav('errbook')">${S.settings.conf === false ? 'Les réactiver' : 'Les masquer'}</button>`) +
   (log.length ? glist('Dernières erreurs (toucher pour revoir le cours)', log.slice(-12).reverse().map(e => { const c = CHAPTERS.find(x => x.id === e.ch); const lid = errLesson(e); return gi(ERRK[e.c][0], PCOL[c.pole], esc(e.q.slice(0, 80)) + (e.q.length > 80 ? '…' : ''), c.title, lid ? `nav('ml','${lid}')` : `nav('chapter','${e.ch}')`); })) +
    `<button class="btn" style="width:100%;margin-top:8px" onclick="nav('practice',{kind:'errors'})">❌ Refaire mes erreurs</button>` : ''); }
Object.assign(LV, { errbook: viewErrBook }); TABOF.errbook = 'trainhub';
