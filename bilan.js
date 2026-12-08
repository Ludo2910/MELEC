// ==== F · BILAN DE CHAPITRE + « EXPLIQUE AVEC TES MOTS » ====
S.lres = S.lres || {};
const _mlEndF = mlEnd; mlEnd = function (m, f, c) { const ok = ML ? ML.ok : 0, n = ML ? ML.n : 0; _mlEndF(m, f, c); if (f.ch.startsWith('_')) return;
  if (n) { S.lres[f.l.id] = { ok, n, d: today() }; save(); }
  const box = m.querySelector('.endbox'); if (!box) return;
  const ret = box.querySelector('.retain') || box.querySelector('.grid3');
  ret.insertAdjacentHTML('afterend', `<button class="btn ghost big" id="explain">🗣️ Explique avec tes mots (1 min)</button>`);
  box.querySelector('#explain').onclick = () => openExplain(f.l);
  if (chapDone(f.ch)) { const b = chapBilan(f.ch); if (b) { const okc = box.querySelector('.okc'); (okc || ret).insertAdjacentHTML('afterend', b); } } };

// ---------- bilan : quelles leçons revoir ? ----------
function chapBilan(ch) { const ls = UNITS[ch] || []; const rows = ls.map(l => ({ l, r: S.lres[l.id] })).filter(x => x.r && x.r.n);
  if (!rows.length) return ''; const weak = rows.filter(x => x.r.ok / x.r.n < 0.7); const tot = rows.reduce((a, x) => a + x.r.ok, 0), nn = rows.reduce((a, x) => a + x.r.n, 0);
  return `<div class="card bilan"><b>📋 Bilan du chapitre</b><p class="small">${tot}/${nn} bonnes réponses à ta dernière tentative (${Math.round(tot / nn * 100)} %).</p>
   ${weak.length ? `<p>À revoir en priorité :</p>${weak.map(x => `<div class="row" onclick="ML=null;nav('ml','${x.l.id}')"><span>🔁 ${x.l.title}<br><span class="small">${x.r.ok}/${x.r.n} bonnes réponses</span></span><span class="chev">›</span></div>`).join('')}` : '<p>✅ Toutes les leçons sont bien maîtrisées. Bravo !</p>'}</div>`; }
const _viewChapterF = viewChapter; viewChapter = function (m, id) { _viewChapterF(m, id); if (!UNITS[id]) return; const b = chapBilan(id); if (!b) return;
  const anchor = m.querySelector('.prereq') || m.querySelector('.chhead'); if (anchor) anchor.insertAdjacentHTML('afterend', b);
  const h = m.querySelector('.chhead'); if (h && !m.querySelector('#explainc')) { const ls = UNITS[id]; const btn = document.createElement('button'); btn.className = 'btn ghost big'; btn.id = 'explainc'; btn.textContent = '🗣️ Explique une leçon avec tes mots'; btn.onclick = () => { const s = sheet(`<b>Quelle leçon veux-tu expliquer ?</b>${ls.map(l => `<div class="row" data-l="${l.id}"><span>${l.title}</span><span class="chev">›</span></div>`).join('')}`); s.querySelectorAll('[data-l]').forEach(r => r.onclick = () => { s.parentNode.remove(); openExplain(ls.find(l => l.id === r.dataset.l)); }); };
    const bl = m.querySelector('.bilan'); (bl || h).insertAdjacentElement('afterend', btn); } };

// ---------- explique avec tes mots ----------
function modelAnswer(l) { const st = h => String(h || '').replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const k = l.s.filter(s => s.k === 'key').map(s => st(s.f) + (s.p ? ' — ' + st(s.p) : ''));
  const i = l.s.filter(s => s.k === 'idea').map(s => st(s.p));
  return (k.length ? k : i).slice(0, 3); }
function openExplain(l) {
  const sh = sheet(`<div class="tuthead">🗣️ <b>Explique avec tes mots</b></div><p class="small">Leçon : <b>${l.title}</b></p>
   <p>Imagine que tu l'expliques à un copain de seconde. 2 ou 3 phrases suffisent. Ne regarde pas le cours !</p>
   <textarea id="expl" rows="5" placeholder="Pour moi, cette leçon dit que…"></textarea>
   <button class="btn big" id="explgo">Vérifier mon explication</button><div id="explout"></div>`, 'tutor');
  const out = sh.querySelector('#explout'), ta = sh.querySelector('#expl');
  const model = modelAnswer(l);
  const showModel = msg => { out.innerHTML = `${msg ? `<p class="small">${msg}</p>` : ''}<div class="card retain"><b>📌 Compare avec l'essentiel de la leçon</b>${model.map(p => `<p>• ${esc(p)}</p>`).join('')}</div><p class="small">As-tu dit la même chose ? Si un point te manque, relis la leçon.</p><button class="btn ghost" onclick="document.querySelector('.sheetbg').remove();ML=null;nav('ml','${l.id}')">🔁 Relire la leçon</button>`; };
  sh.querySelector('#explgo').onclick = async () => { const t = ta.value.trim(); if (t.length < 15) { ta.focus(); out.innerHTML = '<p class="small">Écris au moins une phrase 🙂</p>'; return; }
    gainXP(5, true); out.innerHTML = '<p class="small">… je lis ton explication</p>';
    const prompt = `Tu es le professeur d'un élève de terminale Bac Pro MELEC (électricité) en France. Il comprend bien avec des explications simples et des comparaisons de la vie courante.
Leçon : « ${l.title} ». L'essentiel à savoir :
${model.map(p => '- ' + p).join('\n')}
Explication écrite par l'élève avec ses mots :
"""${t.slice(0, 1500)}"""
Évalue son explication. Réponds en français, en texte simple, 120 mots maximum, avec exactement ces 3 parties sur des lignes séparées :
**Ce qui est juste :** …
**Ce qui manque ou est faux :** … (corrige gentiment, sois précis et exact techniquement)
**Note de compréhension :** X/5
Ne recopie pas tout le cours.`;
    try { const a = await askClaude(prompt, x => { out.innerHTML = `<div class="tutmsg"><div class="tuta">${md(x)}</div></div>`; });
      out.innerHTML = `<div class="tutmsg"><div class="tuta">${md(a)}</div></div>`; out.insertAdjacentHTML('beforeend', `<details class="small"><summary>Voir l'essentiel de la leçon</summary>${model.map(p => `<p>• ${esc(p)}</p>`).join('')}</details>`);
      const nm = String(a).match(/(\d)\s*\/\s*5/); S.expl = S.expl || {}; S.expl[l.id] = { n: nm ? +nm[1] : null, d: today() }; save(); }
    catch (e) { showModel(e && e.code === 'absent' ? 'La correction automatique n\'est pas disponible sur cet appareil : compare toi-même.' : 'La correction n\'a pas pu se faire. Compare toi-même :'); } };
}
