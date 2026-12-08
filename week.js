// ==== SUIVI DU TEMPS + BILAN DE LA SEMAINE ====
// le temps compte seulement quand l'appli est ouverte, visible, et que tu t'en sers (clic, frappe, défilement)
let WK_LAST = Date.now(), WK_TICK = 0;
['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(ev => window.addEventListener(ev, () => { WK_LAST = Date.now(); }, { passive: true, capture: true }));
setInterval(() => { if (document.hidden || Date.now() - WK_LAST > 120000) return; S.tday = S.tday || {}; const k = today(); S.tday[k] = Math.round(((S.tday[k] || 0) + 0.5) * 10) / 10; if (++WK_TICK % 4 === 0) save(); }, 30000);
const _mlEndWk = mlEnd; mlEnd = function (m, f, c) { _mlEndWk(m, f, c); if (!f || !f.l || String(f.ch).startsWith('_')) return; S.ldays = S.ldays || {}; const k = today(); const a = S.ldays[k] = S.ldays[k] || []; if (!a.includes(f.l.id)) a.push(f.l.id);
  Object.keys(S.ldays).filter(x => x < bacAdd(k, -120)).forEach(x => delete S.ldays[x]); save(); };
function wkDays(off) { const d = new Date(); const dow = (d.getDay() + 6) % 7; d.setDate(d.getDate() - dow - 7 * off); return [...Array(7)].map((_, i) => { const x = new Date(d); x.setDate(d.getDate() + i); return dayKey(x); }); }
const wkTestDay = t => { const m = String(t.date || '').match(/(\d{2})\/(\d{2})\/(\d{4})/); return m ? `${m[3]}-${m[2]}-${m[1]}` : null; };
function wkData(off) { const days = wkDays(off), set = new Set(days);
  const mins = days.map(d => Math.round(((S.tday || {})[d]) || 0));
  const lessons = {}; days.forEach(d => ((S.ldays || {})[d] || []).forEach(id => { lessons[id] = d; }));
  Object.entries(S.lres || {}).forEach(([id, r]) => { if (set.has(r.d) && !lessons[id]) lessons[id] = r.d; }); // leçons faites avant le suivi détaillé
  const perDay = days.map(d => Object.values(lessons).filter(x => x === d).length);
  const byPole = {}; Object.keys(lessons).forEach(id => { const f = fLook(id); if (f) byPole[f.c.pole] = (byPole[f.c.pole] || 0) + 1; });
  const xp = days.reduce((a, d) => a + (((S.xpDay || {})[d]) || 0), 0), revs = days.filter(d => (S.revDone || {})[d] !== undefined).length;
  const tests = (S.tests || []).filter(t => set.has(wkTestDay(t)));
  const active = days.filter((d, i) => mins[i] > 0 || perDay[i] > 0 || ((S.xpDay || {})[d] || 0) > 0).length;
  const weak = bacWeak().slice(0, 5); const late = frSched().filter(r => r.gap < 0 && r.d < r.n).sort((a, b) => a.gap - b.gap).slice(0, 4);
  return { days, mins, perDay, nLessons: Object.keys(lessons).length, byPole, xp, revs, tests, active, weak, late, total: mins.reduce((a, b) => a + b, 0) }; }
const wkFmtMin = n => n >= 60 ? `${Math.floor(n / 60)} h ${String(n % 60).padStart(2, '0')}` : `${n} min`;
const WKD = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
function wkChart(D) { const mx = Math.max(30, ...D.mins), W = 320, H = 130, bw = 30, gap = (W - 7 * bw) / 8;
  return `<svg viewBox="0 0 ${W} ${H + 30}" class="wkchart"><line x1="0" y1="${H}" x2="${W}" y2="${H}" class="ax"/>${D.mins.map((v, i) => { const h = Math.round(v / mx * (H - 18)), x = gap + i * (bw + gap); const isT = D.days[i] === today();
    return `<rect x="${x}" y="${H - h}" width="${bw}" height="${Math.max(h, v ? 2 : 0)}" rx="5" class="${isT ? 'bt' : 'b'}"/>${v ? `<text x="${x + bw / 2}" y="${H - h - 4}" text-anchor="middle" class="v">${v}</text>` : ''}<text x="${x + bw / 2}" y="${H + 14}" text-anchor="middle" class="d">${WKD[i]}</text>${D.perDay[i] ? `<text x="${x + bw / 2}" y="${H + 27}" text-anchor="middle" class="l">${D.perDay[i]} 📘</text>` : ''}`; }).join('')}</svg>`; }
function viewWeek(m, off) { off = +off || 0; const D = wkData(off); const f = d => new Date(d + 'T12:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  const poles = Object.entries(D.byPole).sort((a, b) => b[1] - a[1]);
  m.innerHTML = `<button class="back" onclick="nav('examhub')">‹ Examen</button>${phead('Bilan de la semaine', `Du ${f(D.days[0])} au ${f(D.days[6])}`)}
   <div class="seg" style="margin-bottom:10px"><button class="${off === 1 ? 'on' : ''}" onclick="nav('semaine',1)">Semaine dernière</button><button class="${off === 0 ? 'on' : ''}" onclick="nav('semaine',0)">Cette semaine</button></div>
   <div class="hstats"><div><b>⏱ ${wkFmtMin(D.total)}</b><span>de travail</span></div><div><b>📘 ${D.nLessons}</b><span>leçons</span></div><div><b>📅 ${D.active}/7</b><span>jours actifs</span></div></div>
   <div class="card"><b>Minutes par jour</b>${wkChart(D)}<p class="small" style="margin:0">Le temps compte quand l'appli est ouverte et que tu t'en sers. ${D.revs} révision${D.revs > 1 ? 's' : ''} du jour · ${D.xp} XP gagnés.</p></div>
   ${glist('Par matière', poles.length ? poles.map(([p, n]) => { const P = POLES.find(x => x.id === p), r = frSched().find(x => x.p.id === p), st = r ? frStatus(r) : ['', '']; return gi(P.icon, PCOL[p] || 'b', P.name, `${n} leçon${n > 1 ? 's' : ''} cette semaine`, `nav('frise')`, r ? pill(st[0], st[1]) : ''); }) : [gi('😴', 'b', 'Aucune leçon cette semaine', 'Ta séance du jour t\'attend sur l\'accueil', "nav('home')")])}
   ${D.tests.length ? glist('Notes de la semaine', D.tests.slice(-8).reverse().map(t => gi(t.note >= 10 ? '✅' : '📉', t.note >= 10 ? 'g' : 'r', esc(t.mode), t.date, '', pill(fmt(t.note, 1) + '/20', t.note >= 10 ? 'ok' : 'bad')))) : ''}
   ${D.weak.length || D.late.length ? glist('À travailler en priorité', [...D.late.map(r => gi(r.p.icon, 'r', 'Retard : ' + r.p.name, `${-r.gap} leçon${-r.gap > 1 ? 's' : ''} de retard sur la frise`, `frGo('${r.p.id}')`, '›')), ...D.weak.map(x => gi('🩹', 'o', x.l.title, `${Math.round(x.r.ok / x.r.n * 100)} % la dernière fois`, `nav('ml','${x.l.id}')`, '›'))]) : ''}
   <div class="actions"><button class="btn" onclick="wkPDF(${off})">⬇️ Télécharger le bilan en PDF</button></div><p class="gnote">Le PDF se montre facilement à ton professeur ou à ton tuteur de stage.</p>`; }
async function wkPDF(off) { if (!window.jspdf) return toast('PDF indisponible ici'); const D = wkData(+off || 0); const doc = new jspdf.jsPDF({ unit: 'mm', format: 'a4' }); const M = 16, W = 210 - 2 * M; let y = 18;
  const T = (t, size = 10, style = 'normal', col = [30, 30, 30]) => { doc.setFont('helvetica', style); doc.setFontSize(size); doc.setTextColor(...col); doc.splitTextToSize(pdfTxt(t), W).forEach(l => { doc.text(l, M, y); y += size * 0.45; }); y += 1.5; };
  const f = d => new Date(d + 'T12:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });
  doc.setFillColor(224, 161, 0); doc.roundedRect(M, y - 8, W, 20, 3, 3, 'F'); doc.setTextColor(25); doc.setFont('helvetica', 'bold'); doc.setFontSize(16); doc.text(pdfTxt('Bilan de la semaine · ' + (S.name || 'Ludovic')), M + 5, y + 1); doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.text(pdfTxt(`Bac Pro MELEC · du ${f(D.days[0])} au ${f(D.days[6])}`), M + 5, y + 8); y += 22;
  T(`Temps de travail : ${wkFmtMin(D.total)}   ·   Leçons faites : ${D.nLessons}   ·   Jours actifs : ${D.active}/7   ·   Révisions : ${D.revs}`, 11, 'bold');
  // graphique en barres
  const mx = Math.max(30, ...D.mins), ch = 40, bw = 14, gx = (W - 7 * bw) / 8; y += 4; doc.setDrawColor(180); doc.line(M, y + ch, M + W, y + ch);
  D.mins.forEach((v, i) => { const h = v / mx * (ch - 6), x = M + gx + i * (bw + gx); doc.setFillColor(...(D.days[i] === today() ? [224, 161, 0] : [59, 130, 246])); if (v) doc.roundedRect(x, y + ch - h, bw, h, 1.5, 1.5, 'F'); doc.setFontSize(8); doc.setTextColor(60); if (v) doc.text(String(v), x + bw / 2, y + ch - h - 1.5, { align: 'center' }); doc.text(['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'][i], x + bw / 2, y + ch + 4.5, { align: 'center' }); if (D.perDay[i]) doc.text(`${D.perDay[i]} leç.`, x + bw / 2, y + ch + 8.5, { align: 'center' }); });
  y += ch + 14; doc.setFontSize(8); doc.setTextColor(120); doc.text(pdfTxt('Minutes de travail par jour (mesurées dans l\'application)'), M, y); y += 8;
  T('Leçons par matière', 12, 'bold'); const P = Object.entries(D.byPole); if (!P.length) T('Aucune leçon cette semaine.'); P.forEach(([p, n]) => { const r = frSched().find(x => x.p.id === p); T(`• ${(POLES.find(x => x.id === p) || {}).name} : ${n} leçon${n > 1 ? 's' : ''}${r ? ' · rythme de la frise : ' + frStatus(r)[0] : ''}`); });
  if (D.tests.length) { y += 2; T('Notes de la semaine', 12, 'bold'); D.tests.slice(-10).forEach(t => T(`• ${t.mode} : ${fmt(t.note, 1)}/20 (${t.date})`)); }
  if (D.late.length || D.weak.length) { y += 2; T('À travailler en priorité', 12, 'bold'); D.late.forEach(r => T(`• ${r.p.name} : ${-r.gap} leçon(s) de retard sur le planning`)); D.weak.forEach(x => T(`• À reprendre : ${x.l.title} (${Math.round(x.r.ok / x.r.n * 100)} %)`)); }
  const tot = frSched().reduce((a, r) => a + r.n, 0), done = frSched().reduce((a, r) => a + r.d, 0); y += 2; T(`Avancement global du programme : ${done}/${tot} leçons (${Math.round(done / tot * 100)} %). Écrits du bac dans ${frDays(today(), bacExam())} jours.`, 10, 'italic', [80, 80, 80]);
  doc.setFontSize(8); doc.setTextColor(150); doc.text('MELEC Studio', M, 290);
  const r = await downloadFile(`bilan-semaine-${D.days[0]}.pdf`, new Blob([doc.output('arraybuffer')], { type: 'application/pdf' }), null); if (r === true) toast('Bilan téléchargé'); }
Object.assign(LV, { semaine: viewWeek }); TABOF.semaine = 'examhub';
const _viewExamHubWk = viewExamHub; viewExamHub = function (m) { _viewExamHubWk(m); const g = m.querySelector('.glist'); if (g && g.firstElementChild) g.firstElementChild.insertAdjacentHTML('afterend', gi('📊', 'b', 'Bilan de la semaine', 'Temps de travail, leçons, notes, points faibles · PDF', "nav('semaine')")); };
LV.examhub = viewExamHub;
const _viewHomeWk = viewHome; viewHome = function (m) { _viewHomeWk(m); const dow = new Date().getDay(); if (dow !== 0 && dow !== 1) return; const off = dow === 1 ? 1 : 0; const D = wkData(off);
  const fm = m.querySelector('.frmini'); const html = `<div class="card wkmini" onclick="nav('semaine',${off})"><b>📊 Ton bilan de la ${off ? 'semaine dernière' : 'semaine'}</b><p class="small" style="margin:4px 0 0">${wkFmtMin(D.total)} de travail · ${D.nLessons} leçon${D.nLessons > 1 ? 's' : ''} · ${D.active}/7 jours actifs. Touche pour le détail et le PDF.</p></div>`;
  if (fm) fm.insertAdjacentHTML('afterend', html); };
