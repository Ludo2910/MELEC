// ==== CARNET DE STAGE (PFMP) · CARTE DES COMPÉTENCES · PLAN INVERSE VERS TA NOTE ====
const CSHORT = COMPETENCES.map(c => { const [k, ...r] = c.split(' '); return { k, t: r.join(' ') }; });
// ---------- Carnet de stage ----------
function viewPfmp(m, arg) { S.pfmp = S.pfmp || [];
  if (arg === 'new' || (arg && arg.edit !== undefined)) { const e = arg.edit !== undefined ? S.pfmp[arg.edit] : { d: today(), ent: (S.pfmp[S.pfmp.length - 1] || {}).ent || '', comps: [] }; const sel = new Set(e.comps || []);
    m.innerHTML = `<button class="back" onclick="nav('pfmp')">‹ Carnet de stage</button>${phead(arg === 'new' ? 'Nouvelle entrée' : 'Modifier l\'entrée', 'Quelques lignes suffisent. L\'important : ce que tu as fait et ce que tu as appris.')}
     <div class="card pfform"><label>Date<input type="date" id="pd" value="${e.d}"></label><label>Entreprise<input id="pe" value="${esc(e.ent || '')}" placeholder="Nom de l'entreprise"></label>
     <label>Ce que j'ai fait<textarea id="pt" rows="4" placeholder="Ex. : tirage de câbles et raccordement d'un tableau de 12 circuits dans une maison neuve">${esc(e.t || '')}</textarea></label>
     <label>Ce que j'ai appris<textarea id="pa" rows="3" placeholder="Ex. : repérer les circuits avant de raccorder, utiliser une pince à embouts">${esc(e.a || '')}</textarea></label>
     <label>Une difficulté et comment je l'ai résolue<textarea id="pdf" rows="3">${esc(e.f || '')}</textarea></label>
     <div class="small"><b>Compétences travaillées</b> (touche pour cocher)</div><div class="pfc">${CSHORT.map(c => `<button class="cfb${sel.has(c.k) ? ' on' : ''}" data-c="${c.k}" title="${esc(c.t)}">${c.k} · ${esc(c.t.split(' ').slice(0, 4).join(' '))}…</button>`).join('')}</div>
     <button class="btn" style="width:100%;margin-top:10px" id="psv">Enregistrer</button>${arg.edit !== undefined ? '<button class="link" id="pdel" style="width:100%;margin-top:8px">Supprimer cette entrée</button>' : ''}</div>`;
    m.querySelectorAll('.pfc .cfb').forEach(b => b.onclick = () => { const k = b.dataset.c; sel.has(k) ? sel.delete(k) : sel.add(k); b.classList.toggle('on'); });
    $('#psv').onclick = () => { const t = $('#pt').value.trim(); if (!t) { toast('Écris au moins ce que tu as fait'); return; }
      const ne = { d: $('#pd').value || today(), ent: $('#pe').value.trim(), t, a: $('#pa').value.trim(), f: $('#pdf').value.trim(), comps: [...sel] };
      if (arg.edit !== undefined) S.pfmp[arg.edit] = ne; else S.pfmp.push(ne); S.pfmp.sort((a, b) => a.d < b.d ? -1 : 1); markActive(); save(); toast('📒 Entrée enregistrée'); nav('pfmp'); };
    if ($('#pdel')) $('#pdel').onclick = () => { if (!confirm('Supprimer cette entrée ?')) return; S.pfmp.splice(arg.edit, 1); save(); nav('pfmp'); }; return; }
  if (arg === 'oral') { const by = CSHORT.map(c => ({ c, es: S.pfmp.filter(e => (e.comps || []).includes(c.k)) }));
    m.innerHTML = `<button class="back" onclick="nav('pfmp')">‹ Carnet de stage</button>${phead('Exemples pour mes oraux', 'Pour chaque compétence, une situation vécue en entreprise. Le jury adore les exemples concrets.')}` +
     by.map(({ c, es }) => `<div class="card"><b>${c.k}</b> <span class="small">${esc(c.t)}</span>${es.length ? es.slice(-3).map(e => `<p class="pfq">« En stage${e.ent ? ' chez ' + esc(e.ent) : ''}, le ${fmtD(e.d)}, ${esc(e.t.charAt(0).toLowerCase() + e.t.slice(1)).replace(/\.$/, '')}.${e.a ? ' J\'ai appris à ' + esc(e.a.charAt(0).toLowerCase() + e.a.slice(1)).replace(/\.$/, '') + '.' : ''} »</p>`).join('') : '<p class="small">Pas encore d\'exemple : pense à cocher cette compétence quand tu la travailles en stage.</p>'}</div>`).join(''); return; }
  const cov = new Set(S.pfmp.flatMap(e => e.comps || []));
  m.innerHTML = `<button class="back" onclick="nav('pratique')">‹ Pratiquer</button>${phead('Mon carnet de stage', 'Note ce que tu fais en entreprise. Ça devient tes exemples pour l\'oral et le jury.')}
   <div class="hstats"><div><b>📒 ${S.pfmp.length}</b><span>entrées</span></div><div><b>🎯 ${cov.size}/13</b><span>compétences vues</span></div><div><b>🏢 ${new Set(S.pfmp.map(e => e.ent).filter(Boolean)).size}</b><span>entreprises</span></div></div>
   <button class="btn" style="width:100%" onclick="nav('pfmp','new')">＋ Ajouter ce que j'ai fait</button>` +
   glist('Pour l\'oral', [gi('🎤', 'p', 'Mes exemples par compétence', 'Des phrases prêtes à dire, tirées de ton carnet', "nav('pfmp','oral')"), gi('⬇️', 'b', 'Télécharger mon carnet', 'Fichier texte à imprimer ou à montrer au tuteur', 'pfmpDl()'), gi('🧠', 'g', 'Mes situations en questions', 'Transforme une situation vécue en questions de révision', "nav('stage')")]) +
   (S.pfmp.length ? glist('Mes entrées', S.pfmp.map((e, i) => ({ e, i })).reverse().map(({ e, i }) => gi('📝', 'k', esc(e.t.slice(0, 70)) + (e.t.length > 70 ? '…' : ''), `${fmtD(e.d)}${e.ent ? ' · ' + esc(e.ent) : ''}${(e.comps || []).length ? ' · ' + e.comps.join(', ') : ''}`, `nav('pfmp',{edit:${i}})`))) : '<p class="gnote">Astuce : note une entrée par jour de stage, même courte. 2 minutes le soir suffisent.</p>'); }
const fmtD = d => { const [y, mo, j] = String(d).split('-'); return j ? `${+j}/${+mo}/${y}` : d; };
function pfmpDl() { const txt = 'MON CARNET DE STAGE (PFMP)\n\n' + (S.pfmp || []).map(e => `${fmtD(e.d)}${e.ent ? ' · ' + e.ent : ''}\nFait : ${e.t}${e.a ? '\nAppris : ' + e.a : ''}${e.f ? '\nDifficulté : ' + e.f : ''}${(e.comps || []).length ? '\nCompétences : ' + e.comps.join(', ') : ''}`).join('\n\n');
  downloadFile('carnet-de-stage.txt', txt, txt); }

// ---------- Carte des compétences ----------
function compData() { const out = {}; CSHORT.forEach(c => out[c.k] = { th: [], pr: 0, prN: 0, st: 0, chs: [] });
  CHAPTERS.filter(c => !(POLES.find(p => p.id === c.pole) || {}).gen && c.comp).forEach(c => { const sc = Math.max(c.quiz.length ? mastery(c.id) : 0, S.quiz[c.id] || 0);
    String(c.comp).split('·').map(x => x.trim()).filter(Boolean).forEach(k => { if (out[k]) { out[k].th.push(sc); out[k].chs.push(c); } }); });
  const dep = Object.values(S.depan || {}); if (dep.length) { out.C8.prN += DEPAN.length; out.C8.pr += dep.filter(r => r.ok).length; }
  FIL.forEach(s => s.comp.split('·').map(x => x.trim()).forEach(k => { if (out[k]) { out[k].prN++; if ((S.fil || { done: {} }).done[s.id]) out[k].pr++; } }));
  (S.pfmp || []).forEach(e => (e.comps || []).forEach(k => out[k] && out[k].st++));
  Object.values(out).forEach(o => { const th = o.th.length ? o.th.reduce((a, b) => a + b, 0) / o.th.length : 0; const pr = o.prN ? o.pr / o.prN * 100 : null;
    o.score = Math.round(pr === null ? th : th * 0.7 + pr * 0.3); if (o.st) o.score = Math.min(100, o.score + Math.min(10, o.st * 3)); o.any = o.th.some(x => x > 0) || o.pr > 0 || o.st > 0; });
  return out; }
function viewComp(m, k) { const D = compData();
  if (k) { const c = CSHORT.find(x => x.k === k), o = D[k];
    m.innerHTML = `<button class="back" onclick="nav('comps')">‹ Mes compétences</button>${phead(k, c.t)}<div class="card center"><div class="big">${o.score}<small> %</small></div>${pbar(o.score / 100, o.score >= 70 ? '#16a34a' : o.score >= 40 ? '#f59e0b' : '#ef4444')}<p class="small">${o.st ? `Vue ${o.st} fois en stage (carnet). ` : ''}${o.prN ? `Mises en situation : ${o.pr}/${o.prN}.` : ''}</p></div>` +
     glist('Les chapitres qui la travaillent', o.chs.map(ch => { const sc = Math.max(ch.quiz.length ? mastery(ch.id) : 0, S.quiz[ch.id] || 0); return gi(POLES.find(p => p.id === ch.pole).icon, PCOL[ch.pole], ch.title, `maîtrise ${sc} %`, `nav('chapter','${ch.id}')`, pill(sc + ' %', sc >= 70 ? 'ok' : sc >= 40 ? 'mid' : 'bad')); }), 'La maîtrise vient de tes réponses justes dans les contrôles et les révisions.') +
     (k === 'C8' ? glist('Pour progresser', [gi('🩺', 'o', 'Dépanneur virtuel', 'Trouver des pannes avec le moins de mesures', "nav('depan')")]) : '') +
     (FIL.some(s => s.comp.includes(k)) ? glist('Dans le projet fil rouge', FIL.filter(s => s.comp.includes(k)).map(s => gi(s.ic, (S.fil || { done: {} }).done[s.id] ? 'g' : 'o', s.t, s.comp, `nav('fil','${s.id}')`))) : ''); return; }
  const col = o => !o.any ? 'k' : o.score >= 70 ? 'g' : o.score >= 40 ? 'y' : 'r';
  m.innerHTML = `<button class="back" onclick="nav('examhub')">‹ Examen</button>${phead('Ma carte des compétences', 'Les 13 compétences du diplôme, comme le jury les évalue. Vert : acquise · orange : en cours · rouge : à travailler.')}
   <div class="cmap">${CSHORT.map(c => { const o = D[c.k]; return `<button class="cmc ${col(o)}" onclick="nav('comps','${c.k}')"><b>${c.k}</b><span>${o.any ? o.score + ' %' : '—'}</span></button>`; }).join('')}</div>` +
   glist('Le détail', CSHORT.map(c => { const o = D[c.k]; return gi(c.k, ICOL[col(o)] || col(o), esc(c.t), o.any ? `${o.score} %${o.st ? ' · vue ' + o.st + ' fois en stage' : ''}` : 'pas encore travaillée', `nav('comps','${c.k}')`, pbar(o.score / 100, o.score >= 70 ? '#16a34a' : o.score >= 40 ? '#f59e0b' : '#ef4444')); }),
    'Calcul : tes résultats dans les chapitres liés, plus tes mises en situation (dépanneur, projet maison) et ton carnet de stage.'); }

// ---------- Plan inverse vers ta note ----------
function viewGoal(m) { S.goals = S.goals || {}; const b = bulletin(); const g = r => S.goals[r.id] !== undefined ? S.goals[r.id] : 12;
  const rows = b.rows.map(r => ({ r, tgt: g(r), gap: r.avg === null ? null : Math.max(0, g(r) - r.avg) })).map(x => Object.assign(x, { pts: x.gap === null ? null : x.gap * x.r.coef }));
  const totC = rows.reduce((a, x) => a + x.r.coef, 0), tgtAvg = rows.reduce((a, x) => a + x.tgt * x.r.coef, 0) / totC;
  const prio = rows.filter(x => x.pts).sort((a, c) => c.pts - a.pts).slice(0, 3), unk = rows.filter(x => x.gap === null);
  const go = x => x.r.id === 'PRO' ? "nav('trainhub')" : `S.settings.csub='${x.r.id}';save();nav('courses')`;
  m.innerHTML = `<button class="back" onclick="nav('examhub')">‹ Examen</button>${phead('Plan inverse vers ma note', 'Fixe ta note visée par matière : l\'appli te montre où les points sont les plus faciles à gagner.')}
   <div class="hstats"><div><b>${b.est === null ? '–' : fmt(b.est, 1)}</b><span>moyenne estimée</span></div><div><b>🎯 ${fmt(tgtAvg, 1)}</b><span>moyenne visée</span></div><div><b>${b.est === null ? '–' : (tgtAvg - b.est > 0 ? '+' + fmt(tgtAvg - b.est, 1) : '✓')}</b><span>à gagner</span></div></div>
   <div class="card"><p class="small">⚖️ Les coefficients changent tout : 1 point de plus en enseignement professionnel (coef. 12) pèse <b>12 fois plus</b> qu'un point en arts appliqués (coef. 1). C'est comme le travail payé à l'heure : autant d'abord prendre les heures les mieux payées.</p></div>` +
   (prio.length ? glist('Où gagner des points en priorité', prio.map((x, i) => gi(['🥇', '🥈', '🥉'][i], ['g', 'b', 'o'][i], `${x.r.icon} ${x.r.name}`, `${fmt(x.r.avg, 1)} → ${x.tgt} · coef. ${String(x.r.coef).replace('.', ',')} · ≈ ${fmt(x.pts, 1)} points pondérés`, go(x), '›'))) : '') +
   (unk.length ? glist('Sans note pour l\'instant', unk.map(x => gi(x.r.icon, 'k', x.r.name, 'Fais un contrôle pour savoir où tu en es', "nav('tests')"))) : '') +
   `<div class="gsec">Mes notes visées</div><div class="card">${rows.map(x => `<div class="goalr"><span>${x.r.icon} ${x.r.name}<br><span class="small">coef. ${String(x.r.coef).replace('.', ',')} · actuel ${x.r.avg === null ? '–' : fmt(x.r.avg, 1)}</span></span><span class="goalc"><button data-g="${x.r.id}" data-d="-1">−</button><b>${x.tgt}</b><button data-g="${x.r.id}" data-d="1">＋</button></span></div>`).join('')}</div>`;
  m.querySelectorAll('[data-g]').forEach(bt => bt.onclick = () => { const id = bt.dataset.g, r = rows.find(x => x.r.id === id); S.goals[id] = Math.max(8, Math.min(20, r.tgt + +bt.dataset.d)); save(); viewGoal(m); }); }
Object.assign(LV, { pfmp: viewPfmp, comps: viewComp, goal: viewGoal }); TABOF.pfmp = 'pratique'; TABOF.comps = 'examhub'; TABOF.goal = 'examhub';
