// ==== MOTEUR DES MICRO-LEÇONS ====
S.mdone = S.mdone || {};
const allLessons = ch => (window.UNITS && UNITS[ch]) || null;
function lessonById(id) { for (const ch in UNITS) { const k = UNITS[ch].findIndex(l => l.id === id); if (k >= 0) return { ch, k, l: UNITS[ch][k] }; } return null; }
// les questions des leçons rejoignent la banque du chapitre (révision espacée, contrôles)
Object.entries(window.UNITS || {}).forEach(([ch, ls]) => { const c = CHAPTERS.find(x => x.id === ch); if (!c) return; const seen = new Set(c.quiz.map(q => q.q));
  ls.forEach(l => l.s.filter(s => (s.k === 'q' || s.k === 'tf') && !seen.has(s.q)).forEach(s => { c.quiz.push(s.k === 'tf' ? { t: 'mcq', q: 'Vrai ou faux ? ' + s.q, o: ['Vrai', 'Faux'], a: s.a ? 0 : 1, e: s.e } : { t: 'mcq', q: s.q, o: s.o, a: s.a, e: s.e }); seen.add(s.q); })); });
function chapDone(ch) { const ls = allLessons(ch); return ls ? ls.every(l => S.mdone[l.id]) : !!S.read[ch]; }
function nextLessonOf(ch) { const ls = allLessons(ch); return ls ? ls.find(l => !S.mdone[l.id]) : null; }

let ML = null;
function viewML(m, id) {
  const f = lessonById(id); if (!f) return nav('courses'); const isB = f.ch === '_brief', isR = f.ch === '_rev'; const c = isB || isR ? { id: f.ch, pole: 'P2', title: f.l.title } : CHAPTERS.find(x => x.id === f.ch); const col = isR ? '#a78bfa' : isB ? '#ff8a3d' : PCOL[c.pole];
  if (!ML || ML.id !== id) ML = { id, i: 0, ok: 0, n: 0, xp0: S.xp, rev: 0 };
  const tot = f.l.s.length; if (ML.i >= tot) return mlEnd(m, f, c); const scr = f.l.s[ML.i];
  const head = `<div class="lsbar"><button class="lsx" onclick="ML=null;${isR ? `nav('home')` : isB ? (MLRET ? `nav('ml','${MLRET.id}')` : `nav('wire')`) : `nav('chapter','${f.ch}')`}">✕</button><div class="lsprog"><i style="width:${ML.i / tot * 100}%;background:${col}"></i></div><span class="small">${ML.i + 1}/${tot}</span></div>`;
  let body = '', foot = `<button class="btn big" id="mlnext" style="background:${col}">Continuer</button>`;
  const svg = scr.svg ? `<div class="illw">${SV[scr.svg]}</div>` : '';
  if (scr.k === 'idea') body = `<div class="mlemo">${scr.e || '💡'}</div><h2 class="mlh">${scr.h}</h2><p class="mlp">${scr.p}</p>${svg}`;
  else if (scr.k === 'key') body = `<div class="mltag" style="background:${col}">📌 ${scr.h || 'À retenir'}</div><div class="mlkey">${scr.f}</div>${scr.p ? `<p class="mlp">${scr.p}</p>` : ''}${svg}`;
  else if (scr.k === 'trap') body = `<div class="mltag bad">⚠️ ${scr.h || 'Attention'}</div><p class="mlp">${scr.p}</p>`;
  else if (scr.k === 'ex') { body = `<div class="mltag" style="background:${col}">✏️ ${scr.h || 'Exemple guidé'}</div><p class="mlp">${scr.d}</p><ol class="mlsteps">${scr.st.map((t, k) => `<li class="${k < ML.rev ? 'on' : ''}">${k < ML.rev ? t : '…'}</li>`).join('')}</ol>`;
    if (scr.plan) body = body.replace('class="mlsteps"', 'class="mlsteps plan"');
    if (ML.rev < scr.st.length) foot = `<button class="btn big ghost" id="mlrev">👉 ${ML.rev ? (scr.plan ? 'Fil suivant' : 'Étape suivante') : (scr.plan ? 'Voir le premier fil' : 'Voir la première étape')}</button>${scr.st.length > 4 ? `<button class="link" id="mlall">${scr.plan ? 'Tout afficher' : 'Tout voir'}</button>` : ''}<button class="link" id="mlskip">${scr.plan ? 'Je n\'en ai pas besoin, continuer' : 'Passer'}</button>`; }
  else if (scr.k === 'comp') { body = `<div class="mltag" style="background:${col}">🧩 Nouveau composant</div><h2 class="mlh">${scr.h} <span class="small">(${scr.ids})</span></h2>${compSVG(scr.type, String(scr.ids).split(',')[0])}<p class="mlp">${scr.p}</p><div class="bornes"><b>Ses bornes</b><br>${scr.b}</div>`; }
  else if (scr.k === 'q') { body = `<div class="mltag">✋ À toi !</div><p class="mlq">${scr.q}</p>${shuffle(scr.o.map((t, k) => ({ t, k }))).map((o, j) => `<button class="opt" data-k="${o.k}"><span class="optl">${'ABCD'[j]}</span>${o.t}</button>`).join('')}<div class="fb"></div>`; foot = ''; }
  else if (scr.k === 'tf') { body = `<div class="mltag">✋ Vrai ou faux ?</div><p class="mlq">${scr.q}</p><div class="tfrow"><button class="opt tf" data-k="1"><span class="optl">1</span>✅ Vrai</button><button class="opt tf" data-k="0"><span class="optl">2</span>❌ Faux</button></div><div class="fb"></div>`; foot = ''; }
  else if (scr.k === 'match') { const R = shuffle(scr.p.map((x, k) => ({ t: x[1], k }))); body = `<div class="mltag">🔗 Associe</div><p class="mlq">${scr.q}</p><p class="small">Touche un élément à gauche, puis sa réponse à droite.</p><div class="mgrid"><div>${scr.p.map((x, k) => `<button class="mt ml-l" data-k="${k}">${x[0]}</button>`).join('')}</div><div>${R.map(o => `<button class="mt ml-r" data-k="${o.k}">${o.t}</button>`).join('')}</div></div><div class="fb"></div>`; foot = ''; }
  else if (scr.k === 'n') { body = `<div class="mltag">🧮 Calcule</div><p class="mlq">${scr.q}</p><div class="inrow"><input id="na" inputmode="decimal" placeholder="Ta réponse" autocomplete="off"><b>${scr.u || ''}</b></div><button class="btn" id="chk">Valider</button><div class="fb"></div><button class="link" id="help">🤔 Je ne sais pas, montre-moi</button>`; foot = ''; }
  else if (scr.k === 'sch') { const lv = WLEVELS.find(x => x.id === scr.lv); body = `<div class="mltag" style="background:${col}">📄 Schéma normalisé</div><h2 class="mlh">${scr.h}</h2><p class="mlp">${scr.p}</p><div class="schwrap">${schemaSVG(lv)}</div><p class="small">Repères : S = bouton/interrupteur · KM = contacteur · F = protection · Q = sectionneur · H = voyant · E = lampe · M = moteur.</p>`; }
  else if (scr.k === 'lab') { const Lb = LABS[scr.lab]; const sc = (S.labs[scr.lab === 'plc' ? 'plcx' : scr.lab] || {}).best;
    body = `<div class="mltag" style="background:${col}">🧪 Labo métier</div><h2 class="mlh">${scr.h}</h2><p class="mlp">${scr.p}</p><div class="gamecard" style="--pc:${col}"><div class="gcic">${Lb.ic}</div><div><b>${Lb.title}</b><div class="small">${Lb.sub}${sc !== undefined ? ' · meilleure note ' + fmt(sc, 1) + '/20' : ''}</div></div></div><button class="btn big" id="mlgo" style="background:${col}">🧪 Ouvrir le labo</button><p class="small center">Un bouton te ramènera ici quand tu auras fini.</p>`;
    foot = `<button class="btn big ghost" id="mlnext">Plus tard, continuer la leçon</button>`; }
  else if (['demo', 'wire', 'diag'].includes(scr.k)) { const isD = scr.k === 'diag'; const D = isD ? DIAGS.find(x => x.id === scr.d) : null; const lv = WLEVELS.find(x => x.id === (isD ? D.lvl : scr.lv));
    const best = isD ? (S.wdiag[D.id] || {}).best : (S.wire[lv.id] || {}).best; const ic = { demo: '👀', wire: '🔌', diag: '🔧' }[scr.k]; const tag = { demo: 'Démonstration', wire: 'Mini-jeu de câblage', diag: 'Mini-jeu de dépannage' }[scr.k];
    body = `<div class="mltag" style="background:${col}">${ic} ${tag}</div><h2 class="mlh">${scr.h}</h2><p class="mlp">${scr.p}</p>
     <div class="gamecard" style="--pc:${col}"><div class="gcic">${ic}</div><div><b>${isD ? D.title : lv.title}</b><div class="small">${isD ? 'Dépannage E32 · ' + lv.title : lv.dom + ' · ' + '●'.repeat(lv.diff)}${best !== undefined && scr.k !== 'demo' ? ' · meilleure note ' + fmt(best, 1) + '/20' : ''}</div></div></div>
     <button class="btn big" id="mlgo" style="background:${col}">${{ demo: '▶ Voir le montage fonctionner', wire: '🔌 Câbler maintenant', diag: '🔧 Dépanner maintenant' }[scr.k]}</button><p class="small center">Tu reviendras automatiquement ici après.</p>`;
    foot = `<button class="btn big ghost" id="mlnext">${scr.k === 'demo' ? 'Continuer sans regarder' : 'Plus tard, continuer la leçon'}</button>`; }
  if (scr.ana && !['q', 'n', 'tf', 'match'].includes(scr.k)) body += `<div class="ana"><div class="anat">🔍 Pour comprendre</div>${scr.ana}</div>`;
  m.innerHTML = head + `<div class="lscard ml fadein" style="--pc:${col}">${body}</div><div class="lsfoot">${foot}</div>`;
  const next = () => { ML.i++; ML.rev = 0; if (ML.i >= tot) return mlEnd(m, f, c); sfx('step'); viewML(m, id); window.scrollTo(0, 0); };
  const after = (good, why) => { ML.n++; if (good) ML.ok++; const fb = $('.fb'); fb.innerHTML = `<p class="${good ? 'okt' : 'badt'}">${good ? pick(['Exact ! 💪', 'Bien vu ! ⚡', 'Parfait ! ✨', 'Bravo ! 🎯']) : 'Pas grave, regarde :'}</p>${!good && why ? `<p class="why">${why}</p>` : ''}<p>${scr.e || ''}</p>`; fx(good, 0, fb);
    $('.lsfoot').innerHTML = `<button class="btn big ${good ? 'good' : ''}" id="mlnext">Continuer</button>`; $('#mlnext').onclick = next; fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
  if ($('#mlnext')) $('#mlnext').onclick = next;
  if ($('#mlall')) $('#mlall').onclick = () => { ML.rev = scr.st.length; viewML(m, id); };
  if ($('#mlskip')) $('#mlskip').onclick = next;
  if (isB && ML.i === 0) $('.lsfoot').insertAdjacentHTML('beforeend', `<button class="link" style="display:block;margin:6px auto" onclick="S.brief['${f.l.lv}']=true;save();nav('wlevel','${f.l.lv}')">Je connais déjà ce montage : câbler directement ›</button>`);
  if ($('#mlgo')) $('#mlgo').onclick = () => { MLRET = { id, i: ML.i + 1, ok: ML.ok, n: ML.n, xp0: ML.xp0 }; gainXP(5, true);
    if (scr.k === 'demo') nav('wdemo', scr.lv); else if (scr.k === 'wire') nav('wlevel', scr.lv); else if (scr.k === 'lab') nav('lab', scr.lab); else nav('wdiag', scr.d); };
  if ($('#mlrev')) $('#mlrev').onclick = () => { ML.rev++; viewML(m, id); const li = m.querySelectorAll('.mlsteps li.on'); const last = li[li.length - 1]; if (last) { last.classList.add('pop'); last.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } };
  const ans = scr.k === 'tf' ? (scr.a ? 1 : 0) : scr.a;
  m.querySelectorAll('.opt').forEach(b => b.onclick = () => { const k = +b.dataset.k, good = k === ans; m.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (+x.dataset.k === ans) x.classList.add('good'); }); if (!good) b.classList.add('wrong');
    const why = good ? '' : scr.k === 'tf' ? `Tu as répondu <b>${k ? 'Vrai' : 'Faux'}</b>, mais c'est <b>${ans ? 'vrai' : 'faux'}</b>.` : `Tu as choisi <b>« ${scr.o[k]} »</b>.${scr.w && scr.w[k] ? ' ' + scr.w[k] : ''}`;
    try { record({ key: qkey(scr.ch || f.ch, scr) }, good); } catch (e) {} after(good, why); });
  if (scr.k === 'match') { let sel = null, err = 0, done = 0; const Ls = m.querySelectorAll('.ml-l'), Rs = m.querySelectorAll('.ml-r');
    Ls.forEach(b => b.onclick = () => { if (b.classList.contains('good')) return; Ls.forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = b; sfx('step'); });
    Rs.forEach(b => b.onclick = () => { if (!sel || b.classList.contains('good')) return; if (b.dataset.k === sel.dataset.k) { [sel, b].forEach(x => { x.classList.remove('sel'); x.classList.add('good'); x.disabled = true; }); sel = null; done++; sfx('ok');
        if (done === scr.p.length) { const good = err === 0; try { record({ key: qkey(scr.ch || f.ch, scr) }, good); } catch (e) {} after(good, good ? '' : `Tu as fait ${err} erreur${err > 1 ? 's' : ''} d'association avant de trouver.`); } }
      else { err++; b.classList.add('wrong'); sfx('bad'); setTimeout(() => b.classList.remove('wrong'), 600); } }); }
  if ($('#chk')) { const chk = () => { const v = parseNum($('#na').value); if (isNaN(v)) return $('#na').focus(); $('#na').disabled = true; $('#chk').remove(); $('#help') && $('#help').remove(); const good = near(v, scr.a);
      if (!good) $('.fb').insertAdjacentHTML('beforebegin', `<p class="small">Attendu : <b>${fmt(scr.a, 3)} ${scr.u || ''}</b></p>`); after(good); };
    $('#chk').onclick = chk; $('#na').onkeydown = e => { if (e.key === 'Enter') chk(); };
    $('#help').onclick = () => { $('#na').disabled = true; $('#chk').remove(); $('#help').remove(); ML.n++; $('.fb').innerHTML = `<p class="small">Réponse : <b>${fmt(scr.a, 3)} ${scr.u || ''}</b></p><p>${scr.e}</p>`; $('.lsfoot').innerHTML = `<button class="btn big" id="mlnext">Continuer</button>`; $('#mlnext').onclick = next; }; }
}
function mlEnd(m, f, c) {
  if (f.ch === '_rev') { const ok = ML.ok, n = ML.n; S.revDone = S.revDone || {}; const first = S.revDone[today()] === undefined; S.revDone[today()] = n ? Math.round(ok / n * 20 * 10) / 10 : 20; markActive(); if (first) gainXP(15 + ok * 3); save(); ML = null; sfx('lvl'); confetti(ok === n ? 140 : 60);
    m.innerHTML = `<div class="endbox fadein"><div class="trophy">🧠</div><h1>Révision terminée !</h1><p>${ok}/${n} bonnes réponses</p><p class="small">${ok === n ? 'Tout est bien ancré. Bravo !' : 'Les questions ratées reviendront dans les prochains jours : c\'est comme ça qu\'on retient pour de bon.'}</p><button class="btn big" onclick="nav('home')">Retour à l'accueil</button></div>`; return; }
  if (f.ch === '_brief') { const lv = f.l.lv; const first = !S.brief[lv]; S.brief[lv] = true; markActive(); if (first) gainXP(15); save(); ML = null; sfx('lvl'); confetti(80);
    m.innerHTML = `<div class="endbox fadein"><div class="trophy">🔌</div><h1>Tu es prêt !</h1><p>${f.l.title.replace('Mini-cours : ', '')}</p><p class="small">Le schéma reste disponible dans le jeu (« Dossier technique »). Tu peux revoir ce mini-cours à tout moment avec le bouton 📘.</p>
     <button class="btn big" onclick="nav('wlevel','${lv}')">🔌 Je câble maintenant</button><button class="btn ghost big" onclick="nav('wdemo','${lv}')">👀 Voir d'abord le montage fonctionner</button></div>`; return; }
  const first = !S.mdone[f.l.id]; S.mdone[f.l.id] = true; S.mdate = S.mdate || {}; S.mdate[f.l.id] = today(); if (chapDone(f.ch)) S.read[f.ch] = true; markActive(); if (first) gainXP(20 + ML.ok * 2); save();
  const won = S.xp - ML.xp0, ok = ML.ok, n = ML.n; ML = null; sfx('lvl'); confetti(ok === n ? 140 : 70);
  const ls = UNITS[f.ch]; const nx = ls[f.k + 1]; const cdone = chapDone(f.ch);
  const ci = CHAPTERS.indexOf(c); const nch = CHAPTERS.slice(ci + 1).find(x => x.pole === c.pole);
  m.innerHTML = `<div class="endbox fadein"><div class="trophy">${ok === n ? '🌟' : '🏆'}</div><h1>${ok === n ? 'Sans faute !' : 'Leçon terminée !'}</h1><p>${f.l.title}</p>
  <div class="grid3"><div class="stat"><b>+${won}</b><span>XP</span></div><div class="stat"><b>${n ? ok + '/' + n : '–'}</b><span>bonnes réponses</span></div><div class="stat"><b>${f.k + 1}/${ls.length}</b><span>leçons du chapitre</span></div></div>
  ${nx ? `<button class="btn big" style="background:${PCOL[c.pole]}" onclick="nav('ml','${nx.id}')">Leçon suivante : ${nx.title} ›</button>`
    : `<div class="card okc"><h3>🎉 Chapitre « ${c.title} » terminé !</h3><p class="small">Passe le petit contrôle pour vérifier que tout est bien ancré.</p><button class="btn" onclick="nav('practice',{kind:'chapter',id:'${c.id}'})">🧮 Contrôle du chapitre (10 questions)</button></div>${nch ? `<button class="btn big ghost" onclick="nav('chapter','${nch.id}')">Chapitre suivant : ${nch.title} ›</button>` : ''}`}
  <button class="btn ghost big" onclick="nav('courses')">Retour au parcours</button></div>`;
}

// ---------- parcours : un nœud par leçon ----------
viewCourses = function (m) {
  const cur = S.settings.csub || 'P1'; const p = POLES.find(x => x.id === cur) || POLES[0]; const col = PCOL[p.id];
  const chs = CHAPTERS.filter(c => c.pole === p.id); const nd = chs.filter(c => chapDone(c.id)).length;
  const off = [0, 50, 75, 50, 0, -50, -75, -50]; let k = 0, nextSet = false;
  const node = (label, done, onclick, inner) => { const isNext = !done && !nextSet; if (isNext) nextSet = true;
    return `<div class="pnode ${done ? 'done' : ''} ${isNext ? 'next' : ''}" style="--pc:${col};transform:translateX(${off[k++ % off.length]}px)" onclick="${onclick}">${isNext ? '<div class="pgo">C\'EST ICI</div>' : ''}<div class="pcirc">${done ? '✓' : inner}</div><div class="plab">${label}</div></div>`; };
  m.innerHTML = `<h1>Mes cours</h1>
  <div class="pchips">${POLES.map(x => { const cs = CHAPTERS.filter(c => c.pole === x.id), d = cs.filter(c => chapDone(c.id)).length; return `<button class="pchip ${x.id === cur ? 'on' : ''}" style="--pc:${PCOL[x.id]}" onclick="S.settings.csub='${x.id}';save();nav('courses')">${x.icon} ${PSHORT[x.id]}${d === cs.length && cs.length ? ' ✅' : ''}</button>`; }).join('')}</div>
  <div class="subjhead" style="--pc:${col}"><div class="sjic">${p.icon}</div><div><b>${p.name}</b><div class="small">${p.ep}</div><div class="track"><i style="width:${nd / chs.length * 100}%;background:${col}"></i></div><div class="small">${nd}/${chs.length} chapitres terminés</div></div></div>
  <div class="path">${chs.map((c, ci) => { const ls = allLessons(c.id);
    const nodes = ls ? ls.map((l, j) => node(l.title, S.mdone[l.id], `nav('ml','${l.id}')`, j + 1)).join('') : node('Leçon complète', S.read[c.id], `nav('lesson','${c.id}')`, '📖');
    const ms = mastery(c.id);
    return `<div class="pchap" style="--pc:${col}" onclick="nav('chapter','${c.id}')"><span>Chapitre ${ci + 1}</span><b>${c.title}</b><span class="small">${ls ? ls.length + ' leçons courtes' : 'format classique'} · maîtrise ${ms}% ›</span></div>` + nodes; }).join('')}
   <div class="pnode end" style="--pc:${col}"><div class="pcirc">🏁</div><div class="plab">${nd === chs.length ? 'Matière terminée !' : 'Fin de la matière'}</div></div></div>`;
  const nx = m.querySelector('.pnode.next'); if (nx && [...m.querySelectorAll('.pnode')].indexOf(nx) > 1) setTimeout(() => nx.scrollIntoView({ block: 'center', behavior: 'smooth' }), 150);
};
const _viewChapterOld = viewChapter;
viewChapter = function (m, id) { const ls = allLessons(id); if (!ls) return _viewChapterOld(m, id);
  const c = CHAPTERS.find(x => x.id === id); const p = POLES.find(x => x.id === c.pole); const col = PCOL[c.pole]; const ms = mastery(c.id); const ch = S.chap[c.id];
  const nd = ls.filter(l => S.mdone[l.id]).length; const nx = nextLessonOf(id); const R = 34, Lg = 2 * Math.PI * R; const fiche = ficheOf(c);
  const keys = ls.flatMap(l => l.s.filter(s => s.k === 'key')).map(s => `<div class="mlkey sm">${s.f}</div>`).join('');
  m.innerHTML = `<button class="back" onclick="nav('courses')">‹ Parcours</button>
  <div class="chhead" style="--pc:${col}"><div><div class="small">${p.icon} ${p.name}</div><h1>${c.title}</h1><div class="small">${ls.length} leçons de 2-3 min · ${nd}/${ls.length} faites</div></div>
   <svg viewBox="0 0 80 80" class="ring"><circle cx="40" cy="40" r="${R}" class="rb"/><circle cx="40" cy="40" r="${R}" class="rf" style="stroke:${col};stroke-dasharray:${Lg};stroke-dashoffset:${Lg * (1 - ms / 100)}"/><text x="40" y="43" text-anchor="middle">${ms}%</text><text x="40" y="57" text-anchor="middle" style="font-size:9px;font-weight:600;opacity:.7">maîtrise</text></svg></div>
  ${nx ? `<button class="btn big" style="background:${col}" onclick="nav('ml','${nx.id}')">▶ ${nd ? 'Continuer' : 'Commencer'} : ${nx.title}</button>` : `<button class="btn big" style="background:${col}" onclick="nav('practice',{kind:'chapter',id:'${c.id}'})">🧮 Contrôle du chapitre</button>`}
  <h2>Les leçons</h2>${ls.map((l, j) => `<div class="row" onclick="nav('ml','${l.id}')"><span><b>${j + 1}.</b> ${l.title}<br><span class="small">${(() => { const nq = l.s.filter(s => ['q', 'n', 'tf', 'match'].includes(s.k)).length, g = l.s.filter(s => ['wire', 'diag'].includes(s.k)).length, sc = l.s.some(s => s.k === 'sch'); return `${l.s.length} écrans · ${nq} question${nq > 1 ? 's' : ''}${sc ? ' · 📄 schéma' : ''}${g ? ' · 🔌 mini-jeu' : ''}`; })()}</span></span><span class="badge ${S.mdone[l.id] ? 'ok' : ''}">${S.mdone[l.id] ? '✓' : '▶'}</span></div>`).join('')}
  <div class="grid2 gap"><button class="tile big" onclick="nav('practice',{kind:'chapter',id:'${c.id}'})">🧮<b>Contrôle</b><span class="small">${ch ? 'dernière ' + fmt(ch.last, 1) + '/20' : '10 questions notées'}</span></button><button class="tile big" onclick="document.getElementById('fiche').open=true;document.getElementById('fiche').scrollIntoView({behavior:'smooth'})">📌<b>Fiche mémo</b><span class="small">tout sur une page</span></button></div>
  <details class="card" id="fiche"><summary><b>📌 Fiche mémo du chapitre</b></summary>${keys}${fiche}</details>
  <details class="card fullc"><summary><b>📖 Ancienne version du cours (texte complet)</b></summary><div class="lesson">${c.html}</div></details>`;
};
// accueil : le bouton « Continuer » pointe vers la prochaine micro-leçon
function nextStudy() { const cur = S.settings.csub || 'P1';
  const inCur = CHAPTERS.filter(c => c.pole === cur); for (const c of inCur) { const l = nextLessonOf(c.id); if (l) return { go: `nav('ml','${l.id}')`, t: l.title, c }; if (!allLessons(c.id) && !S.read[c.id]) return { go: `nav('lesson','${c.id}')`, t: c.title, c }; }
  for (const c of CHAPTERS) { const l = nextLessonOf(c.id); if (l) return { go: `nav('ml','${l.id}')`, t: l.title, c }; if (!allLessons(c.id) && !S.read[c.id]) return { go: `nav('lesson','${c.id}')`, t: c.title, c }; } return null; }
const _viewHomeF = viewHome; viewHome = function (m) { _viewHomeF(m); const n = nextStudy(); const cta = m.querySelector('.cta:not(.daily)'); if (!cta) return; if (!n) return cta.remove();
  cta.setAttribute('onclick', n.go); cta.style.setProperty('--pc', PCOL[n.c.pole]); cta.querySelector('.ctaic').textContent = POLES.find(p => p.id === n.c.pole).icon;
  cta.querySelector('b').textContent = n.t; cta.querySelector('.small').textContent = n.t === n.c.title ? 'Prochaine leçon' : 'Prochaine leçon · ' + n.c.title; };
// route
let MLRET = null;
const RETV = ['wdemo', 'wlevel', 'wdiag', 'brief', 'lab'];
function retFloat() { let f = document.getElementById('retfloat'); const on = MLRET && RETV.includes(current); if (!on) { if (f) f.remove(); return; } if (!f) { f = document.createElement('button'); f.id = 'retfloat'; document.body.appendChild(f); } f.innerHTML = '↩ Retour à la leçon'; f.onclick = () => nav('ml', MLRET.id); }
function retBar() { if (!MLRET) return ''; const f = lessonById(MLRET.id); return `<div class="retbar"><span>📚 ${f ? f.l.title : 'Leçon'}</span><button class="btn" onclick="nav('ml','${MLRET.id}')">↩ Retour à la leçon</button></div>`; }
function viewWDemo(m, id) { const lv = WLEVELS.find(l => l.id === id); newWB(lv, 'demo', lv.sol);
  m.innerHTML = `${MLRET ? '' : `<button class="back" onclick="nav('wire')">‹ Atelier</button>`}<div class="small">👀 Démonstration · ${lv.dom}</div><h1>${lv.title}</h1>
  <div class="demohint">👇 Ce montage est <b>déjà câblé et sous tension</b>. Joue avec les commandes et observe ce qui se passe.</div>
  <details class="card schcard"><summary><b>📄 Le schéma normalisé</b></summary>${schemaSVG(lv)}</details>
  <div class="demo"><div id="wtools"></div><div id="wbanner"></div><div class="board" id="wboard"><svg id="wsvg" viewBox="0 0 360 ${lv.h}"></svg></div></div>
  <div class="actions">${MLRET ? `<button class="btn ghost" onclick="nav('ml','${MLRET.id}')">↩ Retour à la leçon</button>` : '<span></span>'}<button class="btn" onclick="nav('wlevel','${id}')">🔌 À moi de le câbler</button></div>`;
  wTools(); wDraw(); wLive(); }
const _navM = nav; nav = function (t, a) {
  if (t === 'ml') { if (MLRET && MLRET.id === a) { ML = Object.assign({ rev: 0 }, MLRET); MLRET = null; }
    current = 'ml'; window.scrollTo(0, 0); if (typeof wStop === 'function') wStop(); LS = null;
    document.querySelectorAll('.tabbar button').forEach(b => b.classList.toggle('on', b.dataset.t === 'courses')); document.body.classList.add('inlesson');
    viewML($('#main'), a); retFloat(); const mm = $('#main'); mm.classList.remove('fadein'); void mm.offsetWidth; mm.classList.add('fadein'); updChip(); return; }
  ML = null; if (!RETV.includes(t)) MLRET = null;
  if (t === 'wdemo') { current = 'wdemo'; window.scrollTo(0, 0); document.body.classList.remove('inlesson'); document.querySelectorAll('.tabbar button').forEach(b => b.classList.toggle('on', b.dataset.t === (MLRET ? 'courses' : 'wire'))); viewWDemo($('#main'), a); retFloat(); updChip(); return; }
  if (t === 'brief') { buildBrief(a); return nav('ml', 'b_' + a); }
  if (t === 'wlevel' && typeof a === 'string' && !S.brief[a] && LVDOC[a]) return nav('brief', a);
  _navM(t, a);
  if (MLRET && RETV.includes(t)) document.querySelectorAll('.tabbar button').forEach(b => b.classList.toggle('on', b.dataset.t === 'courses'));
  retFloat();
};
// après une vérification réussie, proposer le retour à la leçon
const _wCheck = wCheck; wCheck = function () { _wCheck(); if (MLRET && $('#wres')) $('#wres').insertAdjacentHTML('beforeend', `<button class="btn big" onclick="nav('ml','${MLRET.id}')">↩ Retour à la leçon</button>`); };
const _wDiagEnd = wDiagEnd; wDiagEnd = function () { _wDiagEnd(); if (MLRET) $('#main').insertAdjacentHTML('beforeend', `<button class="btn big" onclick="nav('ml','${MLRET.id}')">↩ Retour à la leçon</button>`); };

// bouton « mini-cours » dans chaque niveau
const _viewWLevelB = viewWLevel; viewWLevel = function (m, arg) { _viewWLevelB(m, arg); const id = typeof arg === 'string' ? arg : arg.id; if (typeof arg !== 'string' && arg.exam) return;
  const h1 = m.querySelector('h1'); if (h1) h1.insertAdjacentHTML('afterend', `<div class="actions" style="margin:4px 0 10px"><button class="btn ghost" onclick="nav('brief','${id}')">📘 Mini-cours</button><button class="btn ghost" onclick="nav('wdemo','${id}')">👀 Démo</button></div>`); };
