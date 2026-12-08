// ==== PLANNING JUSQU'AU BAC ====
S.plan = S.plan || {};
const dayKey = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const daysTo = s => { if (!s) return null; const d = new Date(s + 'T12:00:00'); return Math.ceil((d - new Date()) / 864e5); };
function weakPoles() { return POLES.map(p => ({ p, a: avgOf(p.id), m: CHAPTERS.filter(c => c.pole === p.id).reduce((x, c) => x + mastery(c.id), 0) / Math.max(1, CHAPTERS.filter(c => c.pole === p.id).length) })).sort((x, y) => ((x.a ?? 8) + x.m / 10) - ((y.a ?? 8) + y.m / 10)); }
function planTasks(date) {
  const k = dayKey(date), dow = date.getDay(), seed = date.getDate() + date.getMonth() * 31; const T = [];
  const add = (id, ic, title, sub, min, act, done) => T.push({ id, ic, title, sub, min, act, done: done || !!((S.plan.done || {})[k] || {})[id] });
  add('daily', '🎯', 'Défi du jour', '10 questions mélangées', 5, "nav('practice',{kind:'daily'})", S.daily[k] !== undefined);
  const nDue = dueItems().length; if (nDue >= 5) add('srs', '🧠', 'Révision intelligente', nDue + ' questions à revoir', 10, "nav('practice',{kind:'srs'})");
  const wp = weakPoles(); const focus = wp[seed % 3]; const ch = CHAPTERS.filter(c => c.pole === focus.p.id).sort((a, b) => mastery(a.id) - mastery(b.id))[0];
  if (ch) add('chap', focus.p.icon, (S.read[ch.id] ? 'Série sur : ' : 'Lire et s\'entraîner : ') + ch.title, focus.p.name + ' · maîtrise ' + mastery(ch.id) + '%', 15, `nav('chapter','${ch.id}')`);
  if (dow % 2) { const lv = WLEVELS.find(l => !((S.wire[l.id] || {}).best >= 14)) || WLEVELS[seed % WLEVELS.length]; add('wire', '🔌', 'Câblage : ' + lv.title, lv.dom + ' · sur schéma seul si tu te sens prêt', 15, `nav('wlevel','${lv.id}')`); }
  else { const d = DIAGS.find(x => !((S.wdiag[x.id] || {}).best >= 14)) || DIAGS[seed % DIAGS.length]; add('diag', '🔧', 'Dépannage : ' + d.title, 'méthode E32 + consignation', 15, `nav('wdiag','${d.id}')`); }
  const labs = [['mes', '📏', 'Labo mise en service', 'mesures + procès-verbal'], ['hab', '🦺', 'Habilitation en situation', 'scénarios de chantier'], ['net', '🌐', 'Labo réseaux', 'RJ45, adressage, diagnostic'], ['plc', '🤖', 'Labo automate', 'programmation ladder']];
  if (typeof LABS !== 'undefined' && dow >= 1 && dow <= 4) { const l = labs[(seed + dow) % 4]; add('lab', l[1], l[2], l[3], 15, `nav('lab','${l[0]}')`); }
  if (dow === 6 && typeof E2S !== 'undefined') add('e2', '📐', 'Sujet E2 : ' + E2S[seed % E2S.length].title, 'dossier technique', 30, `nav('e2','${E2S[seed % E2S.length].id}')`);
  if (dow === 0 && typeof WRITS !== 'undefined') add('writ', '✍️', 'Sujet d\'écrit : ' + WRITS[seed % WRITS.length].title, WRITS[seed % WRITS.length].subj, 30, `nav('writ','${WRITS[seed % WRITS.length].id}')`);
  const dExam = daysTo(S.plan.exam), nextCcf = (S.plan.ccf || []).map(c => Object.assign({ n: daysTo(c.d) }, c)).filter(c => c.n >= 0).sort((a, b) => a.n - b.n)[0];
  if ((dExam !== null && dExam <= 45 && dExam >= 0) || (nextCcf && nextCcf.n <= 14)) add('blanc', '📝', 'Bac blanc ou épreuve chronométrée', 'les échéances approchent', 25, dow % 2 ? "nav('run',{mode:'mix'})" : "wExamStart()");
  return T;
}
function planTick(id) { const k = today(); S.plan.done = S.plan.done || {}; S.plan.done[k] = S.plan.done[k] || {}; S.plan.done[k][id] = !S.plan.done[k][id]; save(); nav('plan'); }
function viewPlan(m) {
  const P = S.plan; const d = new Date(); const T = planTasks(d); const nDone = T.filter(t => t.done).length; const tot = T.reduce((a, t) => a + t.min, 0);
  const dExam = daysTo(P.exam); const cc = (P.ccf || []).map(c => Object.assign({ n: daysTo(c.d) }, c)).sort((a, b) => a.n - b.n);
  const week = [...Array(7)].map((_, i) => { const x = new Date(); x.setDate(x.getDate() + i); const t = planTasks(x); return { d: x, t }; });
  m.innerHTML = `<button class="back" onclick="nav('plus')">‹ Plus</button><h1>Mon planning</h1>
  <div class="grid3"><div class="stat"><b>${dExam === null ? '–' : dExam}</b><span>jours avant les écrits</span></div><div class="stat"><b>${cc.find(c => c.n >= 0) ? cc.find(c => c.n >= 0).n : '–'}</b><span>jours avant le prochain CCF</span></div><div class="stat"><b>${nDone}/${T.length}</b><span>fait aujourd'hui</span></div></div>
  <h2>Aujourd'hui · ≈ ${tot} min</h2>
  ${T.map(t => `<div class="row"><span onclick="${t.act}">${t.ic} ${t.title}<br><span class="small">${t.sub} · ${t.min} min</span></span><button class="tick ${t.done ? 'on' : ''}" onclick="event.stopPropagation();planTick('${t.id}')">${t.done ? '✓' : ''}</button></div>`).join('')}
  <p class="small">La séance s'adapte chaque jour : matière la plus faible de ton bulletin, chapitres les moins maîtrisés, montages et pannes pas encore réussis. Le défi du jour se coche tout seul.</p>
  <h2>Les 7 prochains jours</h2>${week.slice(1).map(w => `<div class="row static"><span><b>${w.d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'short' })}</b><br><span class="small">${w.t.map(t => t.ic).join(' ')} · ≈ ${w.t.reduce((a, t) => a + t.min, 0)} min</span></span></div>`).join('')}
  <h2>Mes échéances</h2>
  <div class="card"><label class="lbl">Classe</label><select id="pcls">${['2nde', '1re', 'Terminale'].map(c => `<option ${P.cls === c ? 'selected' : ''}>${c}</option>`).join('')}</select>
   <label class="lbl">Date des épreuves écrites (bac)</label><input type="date" id="pex" value="${P.exam || ''}">
   <p class="small">Sans convocation, l'appli prend la mi-juin de ta session (à choisir dans Moi > Mon inscription). Mets la vraie date dès que tu l'as.</p>
   <label class="lbl">Ajouter un CCF ou un contrôle</label><div class="inrow"><input type="date" id="pcd"><input id="pcl" placeholder="ex. CCF E31 câblage"></div><button class="btn ghost" onclick="planAddCcf()">Ajouter</button>
   ${cc.length ? cc.map((c, i) => `<div class="row static"><span>${c.l}<br><span class="small">${new Date(c.d + 'T12:00').toLocaleDateString('fr-FR')} · ${c.n < 0 ? 'passé' : 'dans ' + c.n + ' j'}</span></span><button class="link" onclick="planDelCcf(${i})">✕</button></div>`).join('') : ''}</div>`;
  $('#pcls').onchange = e => { P.cls = e.target.value; save(); }; $('#pex').onchange = e => { P.exam = e.target.value; save(); nav('plan'); };
}
function planAddCcf() { const d = $('#pcd').value, l = $('#pcl').value.trim() || 'Évaluation'; if (!d) return toast('Choisis une date'); S.plan.ccf = (S.plan.ccf || []).concat({ d, l }); save(); nav('plan'); }
function planDelCcf(i) { const cc = (S.plan.ccf || []).map(c => Object.assign({ n: daysTo(c.d) }, c)).sort((a, b) => a.n - b.n); const c = cc[i]; S.plan.ccf = S.plan.ccf.filter(x => !(x.d === c.d && x.l === c.l)); save(); nav('plan'); }
