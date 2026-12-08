// ==== FICHE MÉMO PAR LEÇON : à l'écran et en PDF à imprimer ====
function fLook(id) { for (const c of CHAPTERS) { const l = (UNITS[c.id] || []).find(x => x.id === id); if (l) return { l, c }; } return null; }
const fStrip = h => String(h == null ? '' : h).replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|li|div)>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
function ficheData(l, c) {
  const S2 = l.s || []; const pole = POLES.find(p => p.id === c.pole) || {};
  const qs = S2.filter(s => ['q', 'tf', 'n'].includes(s.k)).slice(0, 4).map(s => ({ q: fStrip(s.q), a: s.k === 'q' ? fStrip(s.o[s.a]) : s.k === 'tf' ? (s.a ? 'Vrai' : 'Faux') : s.a + (s.u ? ' ' + s.u : ''), e: fStrip(s.e) }));
  const svgs = []; S2.forEach(s => { if (s.svg && SV[s.svg] && !svgs.includes(SV[s.svg])) svgs.push(SV[s.svg]); if (s.k === 'sch' && typeof schemaSVG === 'function' && typeof WLEVELS !== 'undefined') { const lv = WLEVELS.find(x => x.id === s.lv); if (lv) svgs.push(schemaSVG(lv)); } });
  const match = S2.find(s => s.k === 'match');
  return { id: l.id, title: fStrip(l.title), chap: fStrip(c.title), pole: pole.name || '', icon: pole.icon || '', col: (typeof PCOL !== 'undefined' && PCOL[c.pole]) || '#c88a00',
    ess: (typeof retainPoints === 'function' ? retainPoints(l) : []).map(x => fStrip(x).replace(/^⚠️\s*/, '⚠ ')).filter(Boolean).slice(0, 5),
    keys: S2.filter(s => s.k === 'key').map(s => ({ h: fStrip(s.h || 'À retenir'), f: fStrip(s.f), p: fStrip(s.p) })),
    ex: S2.filter(s => s.k === 'ex').slice(0, 2).map(s => ({ h: fStrip(s.h || 'Exemple'), d: fStrip(s.d), st: (s.st || []).map(fStrip) })),
    traps: S2.filter(s => s.k === 'trap').map(s => ({ h: fStrip(s.h), p: fStrip(s.p) })),
    ana: fStrip((S2.find(s => s.ana) || {}).ana || l.ana || ''),
    pairs: match ? match.p.map(p => [fStrip(p[0]), fStrip(p[1])]) : [],
    svgs: svgs.slice(0, 2), qs };
}
// ---------- vue à l'écran ----------
function ficheHTML(d) {
  const box = (cls, t, inner) => `<div class="fm-box ${cls}"><div class="fm-lab">${t}</div>${inner}</div>`;
  return `<div class="fm-sheet" style="--fc:${d.col}"><div class="fm-head" style="color:${fLight(hex2rgb(d.col)) ? '#191919' : '#fff'}"><div class="fm-k">${d.icon} ${esc(d.pole)} · ${esc(d.chap)}</div><div class="fm-t">${esc(d.title)}</div></div>
   ${d.ess.length ? box('fm-ess', '📌 L\'essentiel', `<ul>${d.ess.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`) : ''}
   ${d.keys.map(k => box('fm-key', '🔑 ' + esc(k.h), `<div class="fm-f">${esc(k.f).replace(/\n/g, '<br>')}</div>${k.p ? `<p>${esc(k.p)}</p>` : ''}`)).join('')}
   ${d.svgs.length ? `<div class="fm-svg">${d.svgs.join('')}</div>` : ''}
   ${d.ex.map(e => box('fm-ex', '✏️ ' + esc(e.h), `${e.d ? `<p><i>${esc(e.d)}</i></p>` : ''}<ol>${e.st.map(s => `<li>${esc(s)}</li>`).join('')}</ol>`)).join('')}
   ${d.traps.map(t => box('fm-trap', '⚠️ Piège : ' + esc(t.h), `<p>${esc(t.p)}</p>`)).join('')}
   ${d.ana ? box('fm-ana', '💡 Pour s\'en souvenir', `<p>${esc(d.ana)}</p>`) : ''}
   ${d.pairs.length ? box('fm-pairs', '🔗 À associer', `<table>${d.pairs.map(p => `<tr><td>${esc(p[0])}</td><td>→ ${esc(p[1])}</td></tr>`).join('')}</table>`) : ''}
   ${d.qs.length ? box('fm-qs', '❓ Teste-toi', `<ol>${d.qs.map(q => `<li>${esc(q.q)}<details><summary>Réponse</summary><b>${esc(q.a)}</b>${q.e ? ` · <span class="small">${esc(q.e)}</span>` : ''}</details></li>`).join('')}</ol>`) : ''}</div>`;
}
function viewLFiche(m, id) { const f = fLook(id); if (!f) return nav('learn'); const d = ficheData(f.l, f.c);
  m.innerHTML = `<button class="back" onclick="nav('chapter','${f.c.id}')">‹ ${esc(f.c.title)}</button>
   <div class="fm-actions"><button class="btn" id="fpdf">⬇️ Télécharger en PDF</button><button class="btn ghost" onclick="nav('ml','${id}')">▶ Refaire la leçon</button></div>
   ${ficheHTML(d)}
   <div class="fm-actions"><button class="btn ghost" onclick="dlFichesPDF('chap','${f.c.id}')">📚 PDF de tout le chapitre</button></div>
   <p class="gnote">Pour imprimer : télécharge le PDF, ouvre-le, puis « Imprimer ». Sur téléphone, le PDF s'ouvre dans le menu de partage : choisis « Imprimer » ou enregistre-le dans Fichiers.</p>`;
  $('#fpdf').onclick = () => dlFichesPDF('lesson', id); }
function viewCFiches(m, ch) { const c = CHAPTERS.find(x => x.id === ch); const ls = UNITS[ch] || [];
  m.innerHTML = `<button class="back" onclick="nav('chapter','${ch}')">‹ ${esc(c.title)}</button>${phead('Fiches mémo du chapitre', 'Une fiche par leçon : l\'essentiel, les formules, un exemple, les pièges et 3 questions pour te tester.')}
   <div class="fm-actions"><button class="btn" onclick="dlFichesPDF('chap','${ch}')">⬇️ Tout le chapitre en PDF (${ls.length} fiches)</button></div>` +
   glist('', ls.map(l => gi('📄', 'b', l.title, S.mdone[l.id] ? 'Leçon faite' : 'Leçon pas encore faite', `nav('lfiche','${l.id}')`, '›'))); }
function viewFiches(m) {
  m.innerHTML = `<button class="back" onclick="nav('learn')">‹ Apprendre</button>${phead('Fiches mémo à imprimer', 'Une fiche par leçon, en PDF. Choisis une leçon, un chapitre ou toute une matière.')}` +
   POLES.map(p => { const chs = CHAPTERS.filter(c => c.pole === p.id && (UNITS[c.id] || []).length); if (!chs.length) return '';
     const n = chs.reduce((a, c) => a + UNITS[c.id].length, 0);
     return glist(`${p.icon} ${p.name}`, chs.map(c => gi('📚', 'b', c.title, `${UNITS[c.id].length} fiches`, `nav('cfiches','${c.id}')`, '›')).concat([gi('⬇️', 'g', `Toute la matière en PDF`, `${n} fiches, une par page`, `dlFichesPDF('pole','${p.id}')`, '')])); }).join(''); }

// ---------- PDF ----------
const W1252 = new Set('€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ'.split(''));
const FMAP = { '→': '->', '←': '<-', '↔': '<->', '⇒': '=>', '≈': '≈', '≤': '<=', '≥': '>=', '≠': '!=', 'Ω': ' ohms', 'Δ': 'delta ', '∆': 'delta ', 'φ': 'phi', 'π': 'pi', '√': 'racine de ', '∞': 'infini', 'α': 'alpha', 'θ': 'thêta', 'λ': 'lambda', 'η': 'êta', 'ρ': 'rho', 'ω': 'oméga', '✓': 'OK', '✔': 'OK', '✗': 'X', '❌': 'X', '−': '-', '‑': '-', '⁻': '-', '·': '·', '⚠': '(!)', '…': '...', '⩽': '<=', '⩾': '>=', ' ': ' ', ' ': ' ', '‑': '-' };
const SUBS = '₀₁₂₃₄₅₆₇₈₉', SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
function pdfTxt(t) { let s = String(t || ''); s = s.replace(/≈/g, '~');
  s = [...s].map(ch => { if (FMAP[ch] !== undefined) return FMAP[ch]; const i = SUBS.indexOf(ch); if (i >= 0) return String(i); const j = SUPS.indexOf(ch); if (j > 3) return '^' + j; return ch; }).join('');
  return [...s].filter(ch => { const c = ch.codePointAt(0); return c === 10 || (c >= 32 && c < 127) || (c >= 160 && c <= 255) || W1252.has(ch); }).join('').replace(/ {2,}/g, ' ').trim(); }
// un SVG de l'appli devient une image : on lui applique les styles calculés, en thème clair
async function svgToJpeg(svgStr, maxW = 900) {
  const host = document.createElement('div'); host.style.cssText = 'position:fixed;left:-9999px;top:0;width:520px;background:#fff'; host.innerHTML = svgStr; document.body.appendChild(host);
  const root = document.documentElement, oldTheme = root.getAttribute('data-theme'); root.setAttribute('data-theme', 'light');
  try { const svg = host.querySelector('svg'); if (!svg) return null; svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    const vb = (svg.getAttribute('viewBox') || '0 0 320 160').split(/[\s,]+/).map(Number); const w = vb[2] || 320, h = vb[3] || 160;
    const props = ['fill', 'stroke', 'stroke-width', 'stroke-dasharray', 'stroke-linecap', 'stroke-linejoin', 'opacity', 'fill-opacity', 'stroke-opacity', 'font-size', 'font-weight', 'font-family', 'font-style', 'text-anchor', 'dominant-baseline', 'marker-end', 'marker-start', 'display', 'visibility'];
    const els = [svg, ...svg.querySelectorAll('*')]; const st = els.map(el => { const cs = getComputedStyle(el); return props.map(p => { const v = cs.getPropertyValue(p); return v ? `${p}:${v}` : ''; }).filter(Boolean).join(';'); });
    els.forEach((el, i) => { el.setAttribute('style', st[i]); el.removeAttribute('class'); });
    svg.setAttribute('width', w); svg.setAttribute('height', h);
    const xml = new XMLSerializer().serializeToString(svg); const url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
    const img = await new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = url; });
    const sc = Math.min(3, maxW / w); const cv = document.createElement('canvas'); cv.width = Math.round(w * sc); cv.height = Math.round(h * sc);
    const g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(img, 0, 0, cv.width, cv.height);
    return { data: cv.toDataURL('image/jpeg', 0.9), w, h }; }
  catch (e) { return null; } finally { if (oldTheme === null) root.removeAttribute('data-theme'); else root.setAttribute('data-theme', oldTheme); host.remove(); } }
const fLight = rgb => (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) > 170;
const hex2rgb = h => { const m = String(h).replace('#', '').match(/^([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i); return m ? m.slice(1).map(x => parseInt(x, 16)) : [200, 138, 0]; };
async function fichePage(doc, d, first) {
  if (!first) doc.addPage();
  const PW = 210, PH = 297, M = 14, CW = PW - 2 * M, col = hex2rgb(d.col); let y = M;
  const foot = () => { doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.setTextColor(140); doc.text(pdfTxt(`MELEC Studio · fiche mémo · ${d.title}`), M, PH - 7); doc.text(String(doc.getNumberOfPages()), PW - M, PH - 7, { align: 'right' }); };
  const need = h => { if (y + h > PH - 14) { foot(); doc.addPage(); y = M; } };
  const lines = (txt, size, w, style = 'normal') => { doc.setFont('helvetica', style); doc.setFontSize(size); return doc.splitTextToSize(pdfTxt(txt), w); };
  const LH = s => s * 0.42;
  // bandeau
  doc.setFillColor(...col); doc.roundedRect(M, y, CW, 22, 3, 3, 'F');
  doc.setTextColor(...(fLight(col) ? [25, 25, 25] : [255, 255, 255])); doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.text(pdfTxt(`${d.pole} · ${d.chap}`).slice(0, 110), M + 5, y + 7);
  const tl = lines(d.title, 16, CW - 10, 'bold'); doc.setFontSize(16); doc.text(tl.slice(0, 2), M + 5, y + 15); y += 22 + (tl.length > 1 ? 6 : 0) + 5;
  // une boîte : titre coloré + contenu
  const box = (label, rgbFill, rgbLine, render, hEst) => { need(Math.min(hEst + 10, 120)); const y0 = y, p0 = doc.getNumberOfPages(); y += 6.5;
    doc.setFont('helvetica', 'bold'); doc.setFontSize(10); doc.setTextColor(...rgbLine); doc.text(pdfTxt(label), M + 4, y0 + 5); render(); y += 2.5;
    doc.setDrawColor(...rgbLine); doc.setLineWidth(0.4); if (doc.getNumberOfPages() === p0) doc.roundedRect(M, y0, CW, y - y0, 2.5, 2.5, 'S'); else { doc.setLineWidth(1.2); doc.line(M, M, M, y); } y += 4; };
  const para = (txt, size = 10, style = 'normal', indent = 0, color = [30, 30, 30]) => { const ls = lines(txt, size, CW - 8 - indent, style); doc.setTextColor(...color);
    ls.forEach(l => { if (y + LH(size) > PH - 16) { foot(); doc.addPage(); y = M + 4; } doc.text(l, M + 4 + indent, y + LH(size) * 0.8); y += LH(size) + 0.6; }); };
  const estim = (txt, size, ind = 0) => lines(txt, size, CW - 8 - ind).length * (LH(size) + 0.6);
  if (d.ess.length) box('L\'ESSENTIEL', 0, fLight(col) ? col.map(v => Math.round(v * 0.7)) : col, () => d.ess.forEach(x => para('•  ' + x, 10.5, 'normal', 0)), d.ess.reduce((a, x) => a + estim(x, 10.5), 0));
  for (const k of d.keys) box('À RETENIR · ' + k.h, 0, [40, 40, 40], () => { para(k.f, 11.5, 'bold', 0, [15, 15, 15]); if (k.p) { y += 1; para(k.p, 9.5, 'normal', 0, [70, 70, 70]); } }, estim(k.f, 11.5) + estim(k.p, 9.5));
  for (const s of d.svgs) { const im = await svgToJpeg(s); if (!im) continue; const w = Math.min(CW * 0.78, 130), h = w * im.h / im.w; need(h + 4); doc.addImage(im.data, 'JPEG', M + (CW - w) / 2, y, w, h); y += h + 4; }
  for (const e of d.ex) box('EXEMPLE · ' + e.h, 0, [37, 99, 235], () => { if (e.d) para(e.d, 9.5, 'italic', 0, [60, 60, 60]); e.st.forEach((s, i) => para(`${i + 1}. ${s}`, 10, 'normal', 2)); }, estim(e.d, 9.5) + e.st.reduce((a, s) => a + estim(s, 10, 2), 0));
  for (const t of d.traps) box('PIÈGE · ' + t.h, 0, [200, 40, 40], () => para(t.p, 10), estim(t.p, 10));
  if (d.ana) box('POUR S\'EN SOUVENIR', 0, [109, 40, 217], () => para(d.ana, 10, 'italic'), estim(d.ana, 10));
  if (d.pairs.length) box('À ASSOCIER', 0, [13, 148, 136], () => d.pairs.forEach(p => para(`${p[0]}  ->  ${p[1]}`, 10)), d.pairs.length * 5);
  if (d.qs.length) { box('TESTE-TOI (réponses en bas de page)', 0, [100, 100, 100], () => d.qs.forEach((q, i) => para(`${i + 1}. ${q.q}`, 10)), d.qs.reduce((a, q) => a + estim(q.q, 10), 0));
    need(8 + d.qs.length * 5); doc.setFont('helvetica', 'italic'); doc.setFontSize(8.5); doc.setTextColor(110);
    const ans = 'Réponses : ' + d.qs.map((q, i) => `${i + 1}. ${q.a}`).join('   '); doc.splitTextToSize(pdfTxt(ans), CW).forEach(l => { doc.text(l, M, y + 3); y += 4; }); }
  foot(); }
let FPDF_BUSY = false;
async function dlFichesPDF(kind, id) {
  if (FPDF_BUSY) return toast('Fiche en cours de création…'); if (!window.jspdf) return toast('Création de PDF indisponible ici');
  let items = [];
  if (kind === 'lesson') { const f = fLook(id); if (f) items = [f]; }
  if (kind === 'chap') items = (UNITS[id] || []).map(l => ({ l, c: CHAPTERS.find(x => x.id === id) }));
  if (kind === 'pole') CHAPTERS.filter(c => c.pole === id).forEach(c => (UNITS[c.id] || []).forEach(l => items.push({ l, c })));
  if (!items.length) return; FPDF_BUSY = true;
  const t = document.createElement('div'); t.className = 'fm-wait'; t.innerHTML = `<div>📄 Création du PDF… <b id="fmn">0</b>/${items.length}</div>`; document.body.appendChild(t);
  try { const doc = new jspdf.jsPDF({ unit: 'mm', format: 'a4' });
    for (let i = 0; i < items.length; i++) { await fichePage(doc, ficheData(items[i].l, items[i].c), i === 0); const n = $('#fmn'); if (n) n.textContent = i + 1; if (i % 4 === 3) await new Promise(r => setTimeout(r, 0)); }
    const slug = s => pdfTxt(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
    const name = kind === 'lesson' ? `fiche-${slug(items[0].l.title)}.pdf` : kind === 'chap' ? `fiches-${slug(items[0].c.title)}.pdf` : `fiches-${slug((POLES.find(p => p.id === id) || {}).name || id)}.pdf`;
    t.remove(); const blob = new Blob([doc.output('arraybuffer')], { type: 'application/pdf' });
    const r = await downloadFile(name, blob, null); if (r === true) { toast('PDF prêt : ouvre-le puis « Imprimer »'); gainXP(3, true); save(); } }
  catch (e) { console.error(e); toast('Le PDF n\'a pas pu être créé'); } finally { FPDF_BUSY = false; t.remove(); } }

// ---------- téléchargement : messages honnêtes selon ce qui s'est passé ----------
downloadFile = async function (filename, data, fallbackText) {
  let d = null; try { d = window.claude ? await claude.use('downloads') : null; } catch (e) { d = null; }
  if (d) { try { await d.save({ filename, data }); return true; }
    catch (e) { const c = e && e.code; if (c === 'declined') { toast('Téléchargement annulé'); return false; } if (c === 'rate_limited') { toast('Une demande est déjà ouverte : réessaie dans un instant'); return false; } if (c === 'too_large') { toast('Fichier trop gros : télécharge chapitre par chapitre'); return false; } } }
  try { const blob = data instanceof Blob ? data : new Blob([data], { type: filename.endsWith('.html') ? 'text/html' : filename.endsWith('.pdf') ? 'application/pdf' : 'text/plain' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000); toast('Si rien ne se télécharge, utilise la version hors ligne dans Chrome'); return 'maybe'; } catch (e) {}
  if (fallbackText) { try { await navigator.clipboard.writeText(fallbackText); toast('Copié dans le presse-papiers'); return false; } catch (e) {} }
  toast('Téléchargement impossible ici'); return false; };

// ---------- branchements ----------
Object.assign(LV, { lfiche: viewLFiche, cfiches: viewCFiches, fiches: viewFiches }); ['lfiche', 'cfiches', 'fiches'].forEach(r => TABOF[r] = 'learn');
dlFiche = pole => dlFichesPDF('pole', pole);
const _vChapFiche = viewChapter; viewChapter = function (m, id) { _vChapFiche(m, id); if (!(UNITS[id] || []).length) return;
  [...m.querySelectorAll('button')].filter(b => /Télécharger la fiche/.test(b.textContent)).forEach(b => b.remove());
  const cc = [...m.querySelectorAll('button')].find(b => /Cartes mémo du chapitre/.test(b.textContent));
  const html = `<button class="btn ghost" style="margin:8px 0 8px 6px" onclick="nav('cfiches','${id}')">📄 Fiches mémo à imprimer</button>`;
  if (cc) cc.insertAdjacentHTML('afterend', html); else { const h = m.querySelector('h1, .phead'); if (h) h.insertAdjacentHTML('afterend', html); } };
// à la fin de chaque leçon : la fiche mémo
const _mlEndFiche = mlEnd; mlEnd = function (m, f, c) { _mlEndFiche(m, f, c); if (!f || !f.l || String(f.ch).startsWith('_')) return; const ret = m.querySelector('.retain'), host = ret || m.querySelector('.actions'); if (!host || m.querySelector('#fmend')) return;
  host.insertAdjacentHTML(ret ? 'afterend' : 'beforebegin', `<button class="btn ghost" id="fmend" style="width:100%;margin:8px 0" onclick="nav('lfiche','${f.l.id}')">📄 Ma fiche mémo de cette leçon (PDF à imprimer)</button>`); };
const _viewLearnF = viewLearn; viewLearn = function (m) { _viewLearnF(m); if (m.querySelector('#fmlearn')) return; const g = m.querySelector('.glist'); if (g) g.insertAdjacentHTML('beforebegin', glist('', [gi('📄', 'g', 'Fiches mémo à imprimer', 'Une fiche par leçon, en PDF', "nav('fiches')")]).replace('class="glist', 'id="fmlearn" class="glist')); };
LV.learn = viewLearn;
