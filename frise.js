// ==== FRISE DE L'ANNÉE : chaque matière a son calendrier, chaque chapitre sa date limite ====
const FR_SHORT = id => (typeof PSHORT !== 'undefined' && PSHORT[id]) || (POLES.find(p => p.id === id) || {}).name || id;
const frD = s => new Date(s + 'T12:00:00');
const frDays = (a, b) => Math.round((frD(b) - frD(a)) / 864e5);
function frStart() { S.plan = S.plan || {}; if (!S.plan.start) { S.plan.start = today(); save(); } return S.plan.start; }
// calendrier : toutes les leçons découvertes avant la fin de l'étape « Tout découvrir », réparties chapitre par chapitre
function frSched() { const st = frStart(), end = bacPhases()[0].to, span = Math.max(1, frDays(st, end));
  return bacCoverage().map(x => { const cs = CHAPTERS.filter(c => c.pole === x.p.id && (UNITS[c.id] || []).length); let cum = 0;
    const base = Math.min(x.n - 1, ((S.plan.base || {})[x.p.id]) || 0), pos = i => bacAdd(st, Math.round(Math.max(0, i - base) / Math.max(1, x.n - base) * span));
    const chs = cs.map(c => { const ls = UNITS[c.id], a = cum; cum += ls.length; const d0 = pos(a), d1 = pos(cum);
      const done = ls.filter(l => S.mdone[l.id]).length; return { c, n: ls.length, done, d0, d1 }; });
    const el = Math.max(0, Math.min(span, frDays(st, today()))); const expect = base + Math.floor((x.n - base) * el / span); const gap = x.d - expect;
    const wkEnd = (() => { const d = new Date(); d.setDate(d.getDate() + (7 - d.getDay()) % 7); return dayKey(d); })();
    const expWk = Math.min(x.n, base + Math.ceil((x.n - base) * Math.max(0, Math.min(span, frDays(st, wkEnd))) / span));
    const cur = chs.find(h => h.done < h.n);
    return { p: x.p, n: x.n, d: x.d, expect, gap, week: Math.max(0, expWk - x.d), chs, cur }; }); }
const frStatus = r => r.d >= r.n ? ['✓ terminé', 'ok'] : r.gap >= 0 ? [r.gap ? `+${r.gap} d'avance` : 'à l\'heure', 'ok'] : r.gap >= -3 ? [`${-r.gap} de retard`, 'mid'] : [`${-r.gap} de retard`, 'bad'];
// la prochaine leçon proposée vient de la matière la plus en retard
bacNext = function (date, n) { const rows = frSched().filter(r => r.d < r.n).sort((a, b) => a.gap - b.gap || a.d / a.n - b.d / b.n); const out = [];
  for (const r of rows) { let k = 0; for (const h of r.chs) for (const l of UNITS[h.c.id]) if (!S.mdone[l.id] && k < 2 && out.length < n) { out.push({ l, c: h.c }); k++; } if (out.length >= n) break; }
  return out; };
function frNextLesson(pole) { for (const c of CHAPTERS.filter(c => c.pole === pole)) for (const l of UNITS[c.id] || []) if (!S.mdone[l.id]) return l; return null; }

function viewFrise(m) {
  const st = frStart(), ex = bacExam(), P = bacPhases(), rows = frSched(), t = today();
  const m0 = frD(st); m0.setDate(1); const first = dayKey(m0); const last = bacAdd(ex, 16); const PX = 3.2, W = frDays(first, last) * PX;
  const x = s => Math.round(frDays(first, s) * PX);
  const months = []; for (let d = new Date(m0); dayKey(d) <= last; d.setMonth(d.getMonth() + 1)) months.push(dayKey(d));
  const late = rows.filter(r => r.gap < 0 && r.d < r.n).reduce((a, r) => a - r.gap, 0), tot = rows.reduce((a, r) => a + r.n, 0), done = rows.reduce((a, r) => a + r.d, 0), exp = rows.reduce((a, r) => a + Math.min(r.n, r.expect), 0);
  const phCol = ['#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444'];
  const LW = 112; const row = (cls, lab, inner) => `<div class="fr-row ${cls}"><div class="fr-lab">${lab}</div><div class="fr-track" style="width:${W}px">${inner}</div></div>`;
  const head = row('fr-months', '', `${months.map(mm => `<span style="left:${x(mm)}px">${frD(mm).toLocaleDateString('fr-FR', { month: 'short' })}</span>`).join('')}</div>
   <div class="fr-row fr-ph" style="width:${W}px">${P.map((p, i) => { const a = i ? P[i - 1].to : st; return `<span style="left:${x(a)}px;width:${x(p.to) - x(a)}px;background:${phCol[i]}">${p.ic} ${p.t}</span>`; }).join('')}<i class="fr-exam" style="left:${x(ex)}px" title="Écrits du bac">🎓</i>${(S.plan.ccf || []).filter(c => c.d >= first && c.d <= last).map(c => `<i class="fr-exam" style="left:${x(c.d)}px" title="${esc(c.l)}">📌</i>`).join('')}`);
  const body = rows.map(r => { const st2 = frStatus(r); return row('fr-sub', `<b onclick="frGo('${r.p.id}')">${r.p.icon} ${FR_SHORT(r.p.id)}</b><span class="gpill ${st2[1]}">${st2[0]}</span>`, `${r.chs.map(h => { const late = h.done < h.n && h.d1 < t, cur = r.cur === h; const cls = h.done >= h.n ? 'done' : late ? 'late' : cur ? 'cur' : h.d0 <= t ? 'cur' : '';
      return `<span class="fr-ch ${cls}" style="left:${x(h.d0)}px;width:${Math.max(6, x(h.d1) - x(h.d0) - 2)}px;--pc:${PCOL[r.p.id] || '#3b82f6'}" onclick="nav('chapter','${h.c.id}')" title="${esc(h.c.title)} · avant le ${frD(h.d1).toLocaleDateString('fr-FR')}"><i style="width:${Math.round(h.done / h.n * 100)}%"></i></span>`; }).join('')}<span class="fr-cons" style="left:${x(P[0].to)}px;width:${x(ex) - x(P[0].to)}px"></span>`); }).join('');
  const todo = rows.filter(r => r.d < r.n).sort((a, b) => a.gap - b.gap);
  m.innerHTML = `<button class="back" onclick="nav('examhub')">‹ Examen</button>${phead('Ma frise jusqu\'au bac', 'Chaque matière a ses chapitres, chaque chapitre a sa date limite. Le trait rouge, c\'est aujourd\'hui.')}
   <div class="card frsum ${late ? 'bad' : 'ok'}"><div class="frbig">${late ? `⏰ ${late} leçon${late > 1 ? 's' : ''} de retard` : '✅ Tu es dans le rythme'}</div>
    <p class="small">Fait : <b>${done}</b> / ${tot} leçons · prévu à cette date : <b>${exp}</b>. ${frDays(t, P[0].to) > 0 ? `Il reste ${frDays(t, P[0].to)} jours pour tout découvrir (jusqu'au ${frD(P[0].to).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}).` : 'Tout devait être découvert : place à la consolidation.'}</p>${pbar(done / tot)}</div>
   <div class="frwrap"><div class="frscroll" id="frs"><div class="frgrid" style="width:${W + LW}px">${head}${body}<b class="fr-today" style="left:${LW + x(t)}px"></b></div></div></div>
   <p class="gnote">🟩 fini · 🟧 en cours · 🟥 date limite dépassée · gris : à venir · zone hachurée : consolidation et bacs blancs. Touche un chapitre pour l'ouvrir, une matière pour continuer.</p>
   ${glist('Cette semaine, matière par matière', todo.map(r => { const s = frStatus(r), l = frNextLesson(r.p.id), need = r.week; return gi(r.p.icon, PCOL[r.p.id] || 'b', `${r.p.name}`, `${need ? `<b>${need} leçon${need > 1 ? 's' : ''}</b> d'ici dimanche` : 'Objectif de la semaine atteint'} · ${r.cur ? esc(r.cur.c.title) + ' avant le ' + frD(r.cur.d1).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) : ''}`, l ? `nav('ml','${l.id}')` : `nav('chapter','${r.cur.c.id}')`, pill(s[0], s[1])); }), 'Le planning du jour propose d\'abord les leçons des matières en retard.')}
   ${glist('', [gi('🗓️', 'g', 'Mon planning du jour', 'Les tâches d\'aujourd\'hui, cochées au fur et à mesure', "nav('plan')"), gi('🔄', 'k', 'Recaler la frise', 'Si tu as pris trop de retard : recalcule les dates à partir d\'aujourd\'hui', 'frReset()')])}`;
  const sc = $('#frs'); if (sc) sc.scrollLeft = Math.max(0, x(t) - 60);
}
function frGo(pole) { const l = frNextLesson(pole); l ? nav('ml', l.id) : nav('learn'); }
function frReset() { const b = document.createElement('div'); b.className = 'sheetbg'; b.innerHTML = `<div class="sheet"><h3>Recaler la frise ?</h3><p class="small">Les dates limites seront recalculées à partir d'aujourd'hui, avec ce qu'il te reste à faire. Tes leçons faites sont gardées. À utiliser seulement si le retard est devenu trop gros.</p><div class="actions"><button class="btn ghost" id="frn">Annuler</button><button class="btn" id="fry">Recaler</button></div></div>`; document.body.appendChild(b);
  b.querySelector('#frn').onclick = () => b.remove(); b.querySelector('#fry').onclick = () => { b.remove(); const rows = frSched();
    S.plan.start = today(); S.plan.base = {}; rows.forEach(r => { S.plan.base[r.p.id] = r.d; }); save(); toast('Frise recalée'); nav('frise'); }; };

// ---------- mini-frise sur l'accueil ----------
function frMini() { const rows = frSched(), P = bacPhases(), st = frStart(), ex = bacExam(), t = today(), span = Math.max(1, frDays(st, ex));
  const pc = s => Math.max(0, Math.min(100, frDays(st, s) / span * 100));
  const late = rows.filter(r => r.gap < 0 && r.d < r.n).sort((a, b) => a.gap - b.gap); const nLate = late.reduce((a, r) => a - r.gap, 0);
  const phCol = ['#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444'];
  return `<div class="card frmini" onclick="nav('frise')"><div class="frmh"><b>📅 Ma frise jusqu'au bac</b><span class="gpill ${nLate ? (nLate > 3 ? 'bad' : 'mid') : 'ok'}">${nLate ? nLate + ' de retard' : 'dans le rythme'}</span></div>
   <div class="frbar">${P.map((p, i) => `<span style="left:${pc(i ? P[i - 1].to : st)}%;width:${pc(p.to) - pc(i ? P[i - 1].to : st)}%;background:${phCol[i]}"></span>`).join('')}<b style="left:${pc(t)}%"></b></div>
   <div class="frml"><span>${bacPhaseOf(new Date()).ic} ${bacPhaseOf(new Date()).t}</span><span>🎓 dans ${frDays(t, ex)} j</span></div>
   ${late.length ? `<p class="small" style="margin:8px 0 0">À rattraper : ${late.slice(0, 3).map(r => `<b>${r.p.icon} ${FR_SHORT(r.p.id)}</b> (${-r.gap})`).join(' · ')}</p>` : `<p class="small" style="margin:8px 0 0">Continue comme ça : la prochaine leçon vient de la matière la moins avancée.</p>`}</div>`; }
const _viewHomeFr = viewHome; viewHome = function (m) { _viewHomeFr(m); const anchor = m.querySelector('.hnext') || m.querySelector('.hstats'); if (anchor) anchor.insertAdjacentHTML(anchor.classList.contains('hnext') ? 'beforebegin' : 'afterend', frMini()); };
Object.assign(LV, { frise: viewFrise }); TABOF.frise = 'examhub';
const _viewExamHubFr = viewExamHub; viewExamHub = function (m) { _viewExamHubFr(m); const g = m.querySelector('.glist'); if (g) g.insertAdjacentHTML('afterbegin', gi('📅', 'r', 'Ma frise de l\'année', 'Où j\'en suis, matière par matière, et ce que je dois faire', "nav('frise')")); };
LV.examhub = viewExamHub;
const _viewPlanFr = viewPlan; viewPlan = function (m) { _viewPlanFr(m); const b = m.querySelector('.bacprog'); if (b) b.insertAdjacentHTML('beforeend', `<button class="btn ghost" style="margin-top:10px;width:100%" onclick="nav('frise')">📅 Voir ma frise de l'année</button>`); };
LV.plan = viewPlan;

// « Ta prochaine étape » sur l'accueil = la leçon de la matière la plus en retard
const _nextStudyFr = nextStudy; nextStudy = function () { try { const n = bacNext(new Date(), 1)[0]; if (n) return { go: `nav('ml','${n.l.id}')`, t: n.l.title, c: n.c }; } catch (e) {} return _nextStudyFr(); };
