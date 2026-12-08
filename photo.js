// ==== CORRECTION D'UNE COPIE PAPIER EN PHOTO ====
let PH = null;
function phSubjects() { const out = [];
  WRITS.forEach(w => out.push({ id: 'w:' + w.id, grp: 'Sujets type bac (général)', title: w.title, sub: w.subj, pole: w.pole,
    html: () => `${w.docs}<h3>Questions</h3><ol>${w.qs.map(q => `<li>${q.q} <i>(${q.pts} pts)</i></li>`).join('')}</ol>`,
    txt: () => `${w.docs.replace(/<[^>]+>/g, ' ')}\nQUESTIONS :\n${w.qs.map((q, k) => `Q${k + 1} (${q.pts} pts) : ${q.q.replace(/<[^>]+>/g, '')}`).join('\n')}\nATTENDUS : ${w.grille.join(' ; ')}` }));
  CASES.filter(k => k.steps && k.steps.length).forEach(k => out.push({ id: 'c:' + k.id, grp: 'Sujets du domaine professionnel (E2…)', title: k.title, sub: (POLES.find(p => p.id === k.pole) || {}).name || '', pole: k.pole,
    html: () => `${k.ctx || ''}<h3>Questions</h3><ol>${k.steps.map(s => `<li>${s.q}</li>`).join('')}</ol>`,
    txt: () => `${String(k.ctx || '').replace(/<[^>]+>/g, ' ')}\nQUESTIONS ET RÉPONSES ATTENDUES :\n${k.steps.map((s, i) => `Q${i + 1} : ${String(s.q).replace(/<[^>]+>/g, '')}\nAttendu : ${s.o ? String(s.o[s.a]).replace(/<[^>]+>/g, '') : s.a !== undefined ? s.a + ' ' + (s.u || '') : ''} ${s.e ? '(' + String(s.e).replace(/<[^>]+>/g, '') + ')' : ''}`).join('\n')}` }));
  return out; }
function viewPhotoHub(m) { const subs = phSubjects(); const grps = [...new Set(subs.map(s => s.grp))];
  m.innerHTML = `<button class="back" onclick="nav('examhub')">‹ Examen</button>${phead('Corriger ma copie papier', 'Fais le sujet sur papier, comme le jour J, puis prends ta copie en photo : Claude la corrige comme ton professeur.')}
   <div class="card"><b>Comment faire</b><ol class="small" style="margin:6px 0 0;padding-left:18px"><li>Choisis un sujet et lis-le (ou recopie les questions).</li><li>Rédige sur une feuille, en temps limité.</li><li>Prends 1 à 6 photos nettes, bien éclairées, page à plat.</li><li>Envoie : tu reçois une note, les points réussis, ce qui manque et les fautes.</li></ol></div>` +
   glist('', [gi('📸', 'o', 'Un sujet donné par mon prof', 'Photographie le sujet ET ta copie', "nav('photo','free')")]) +
   grps.map(g => glist(g, subs.filter(s => s.grp === g).map(s => gi(POLES.find(p => p.id === s.pole)?.icon || '📄', PCOL[s.pole] || 'b', s.title, s.sub, `nav('photo','${s.id}')`, '›')))).join(''); }
async function phResize(file) { const url = URL.createObjectURL(file);
  try { const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
    const k = Math.min(1, 1600 / Math.max(img.width, img.height)); const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); return await new Promise(r => c.toBlob(r, 'image/jpeg', 0.85)); } finally { URL.revokeObjectURL(url); } }
function viewPhoto(m, id) { const free = id === 'free'; const sub = free ? null : phSubjects().find(s => s.id === id); PH = { sub, imgs: [] };
  m.innerHTML = `<button class="back" onclick="nav('photohub')">‹ Corriger ma copie</button><h1>📷 ${free ? 'Sujet de mon prof' : esc(sub.title)}</h1>
   ${sub ? `<details class="card"><summary><b>📄 Le sujet</b> (à lire avant de rédiger)</summary><div class="small" style="margin-top:8px">${sub.html()}</div></details>` : `<div class="card small">Prends en photo <b>le sujet</b> (ou les questions), puis <b>ta copie</b>. Indique ci-dessous la matière et le barème si tu les connais.</div><input id="phsubj" placeholder="Matière, épreuve, barème… (facultatif)" style="width:100%">`}
   <div class="card"><b>Mes photos</b> <span class="small">(6 au maximum)</span><div class="phgrid" id="phg"></div>
    <label class="btn ghost" style="display:block;text-align:center;margin-top:8px">📷 Ajouter des photos<input type="file" id="phf" accept="image/*" multiple style="display:none"></label></div>
   <div class="actions"><button class="btn" id="phgo" disabled>🤖 Corriger ma copie</button></div><div id="phfb"></div>`;
  const draw = () => { $('#phg').innerHTML = PH.imgs.map((b, i) => `<div class="phim"><img src="${URL.createObjectURL(b)}"><button data-i="${i}">✕</button></div>`).join(''); $('#phgo').disabled = !PH.imgs.length;
    m.querySelectorAll('.phim button').forEach(b => b.onclick = () => { PH.imgs.splice(+b.dataset.i, 1); draw(); }); };
  $('#phf').onchange = async e => { const fs = [...e.target.files].slice(0, 6 - PH.imgs.length); for (const f of fs) { try { PH.imgs.push(await phResize(f)); } catch (er) { toast('Photo illisible'); } } e.target.value = ''; draw(); };
  $('#phgo').onclick = () => phCorrect(free); }
async function phCorrect(free) { const fb = $('#phfb'); const s = await cap('sample'); let ok = !!s;
  if (s) { try { const lim = s.limits ? await s.limits() : { images: true }; ok = !!(lim && lim.images); } catch (e) { ok = false; } }
  if (!ok) { fb.innerHTML = '<div class="warn">La lecture des photos n\'est pas disponible ici. Ouvre l\'appli dans Claude (application ou site), où Claude peut lire les images.</div>'; return; }
  $('#phgo').disabled = true; fb.innerHTML = '<div class="card"><p class="small">Claude lit ta copie… (cela peut prendre une minute)</p><div id="live" class="small"></div></div>';
  const sub = PH.sub; const extra = free ? ($('#phsubj').value || '') : '';
  const prompt = `Tu es un professeur de lycée professionnel exigeant mais bienveillant. Tu corriges la copie manuscrite d'un élève de terminale Bac Pro MELEC (électricité, orienté domotique), photographiée ci-jointe (${PH.imgs.length} image${PH.imgs.length > 1 ? 's' : ''}, dans l'ordre).
${sub ? `SUJET : ${sub.title} (${sub.sub})\n${sub.txt()}` : `Le sujet est sur les premières photos. Indications de l'élève : ${extra || 'aucune'}.`}
Consignes :
- Lis l'écriture manuscrite ; si un passage est illisible, dis-le au lieu d'inventer.
- Corrige question par question : ce qui est juste, ce qui manque ou est faux, les points accordés.
- Vérifie les calculs, les unités et les justifications. Pour un schéma, dis ce qui est correct ou non.
- Relève 3 à 5 fautes de langue fréquentes avec leur correction.
Réponds en français, texte simple (pas de markdown), dans cet ordre :
NOTE : x/20 (une ligne)
Puis la correction par question, puis « Langue : », puis « Conseil prioritaire : » en une phrase.`;
  try { const r = await s(prompt, { images: PH.imgs, modelTier: 'default', onText: ({ text }) => { const l = $('#live'); if (l) l.textContent = text; } });
    const txt = r.text || ''; const mm = txt.match(/NOTE\s*:\s*([\d.,]+)\s*\/\s*20/i); const note = mm ? Math.min(20, parseFloat(mm[1].replace(',', '.'))) : null;
    if (note !== null) { wRecord('Copie papier : ' + (sub ? sub.title : 'sujet du prof'), note, sub ? sub.pole : 'P4'); gainXP(20); markActive(); save(); }
    fb.innerHTML = `${note !== null ? `<div class="hero center"><div class="small">Note proposée par Claude</div><div class="big">${fmt(note, 1)}<small>/20</small></div></div>` : ''}<div class="card"><div class="small" style="white-space:pre-wrap">${esc(txt)}</div></div><p class="small">Correction indicative : montre aussi ta copie à ton professeur.</p>`; }
  catch (e) { fb.innerHTML = `<div class="warn">Correction impossible (${esc(e.code || e.message || 'erreur')}). Vérifie que les photos sont nettes, puis réessaie.</div>`; }
  finally { const g = $('#phgo'); if (g) g.disabled = false; } }
Object.assign(LV, { photohub: viewPhotoHub, photo: viewPhoto }); TABOF.photohub = TABOF.photo = 'examhub';
const _viewExamHubPh = viewExamHub; viewExamHub = function (m) { _viewExamHubPh(m); const gl = [...m.querySelectorAll('.glist')]; const g = gl[1] || gl[0]; if (g) g.insertAdjacentHTML('afterbegin', gi('📷', 'o', 'Corriger ma copie papier', 'Fais un sujet sur papier, prends-le en photo, Claude corrige', "nav('photohub')")); };
LV.examhub = viewExamHub;
const _viewWritPh = viewWrit; viewWrit = function (m, id) { _viewWritPh(m, id); const h = m.querySelector('h1'); if (h) h.insertAdjacentHTML('afterend', `<button class="btn ghost" style="width:100%;margin:6px 0" onclick="nav('photo','w:${id}')">📷 Je préfère rédiger sur papier et envoyer une photo</button>`); };
LV.writ = viewWrit;
