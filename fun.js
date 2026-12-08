// ==== COUCHE LUDIQUE : XP, niveaux, leçons en étapes, parcours, fiches, effets ====
S.xp = S.xp || 0; S.xpDay = S.xpDay || {}; S.lprog = S.lprog || {}; S.ldone = S.ldone || {};
S.settings.sound = S.settings.sound ?? true; S.settings.vib = S.settings.vib ?? true; S.settings.goalXP = S.settings.goalXP || 60;

const PCOL = { P1: '#ffc93c', P2: '#ff8a3d', P3: '#5aa9ff', P4: '#3ccf8e', MA: '#a78bfa', PC: '#22d3ee', FR: '#f472b6', HG: '#34d399', LV: '#60a5fa', EG: '#fbbf24', PS: '#f87171', AE: '#c084fc' };
const PSHORT = { P1: 'Grandeurs', P2: 'Énergie', P3: 'Information', P4: 'Sécurité', MA: 'Maths', PC: 'Physique', FR: 'Français', HG: 'Histoire-géo', LV: 'Anglais', EG: 'Éco-gestion', PS: 'PSE', AE: 'Arts · EPS' };
const RANKS = ['Apprenti', 'Apprenti confirmé', 'Aide-électricien', 'Électricien', 'Électricien confirmé', 'Chef de chantier', 'Technicien', 'Technicien expert', 'Maître électricien', 'Légende du tableau'];
// niveau n atteint à 50·n·(n−1) XP : 0, 100, 300, 600, 1000…
const lvlOf = xp => { let n = 1; while (50 * (n + 1) * n <= xp) n++; return n; };
const lvlBase = n => 50 * n * (n - 1);
const rankOf = n => RANKS[Math.min(RANKS.length - 1, n - 1)];

// ---------- effets ----------
let ACX = null;
function sfx(kind) { if (!S.settings.sound) return; try { ACX = ACX || new (window.AudioContext || window.webkitAudioContext)(); const t0 = ACX.currentTime;
  const seq = { ok: [[660, 0], [880, .09]], ko: [[220, 0], [180, .12]], lvl: [[523, 0], [659, .1], [784, .2], [1047, .3]], step: [[740, 0]] }[kind] || [];
  seq.forEach(([f, d]) => { const o = ACX.createOscillator(), g = ACX.createGain(); o.type = kind === 'ko' ? 'triangle' : 'sine'; o.frequency.value = f; g.gain.setValueAtTime(.0001, t0 + d); g.gain.exponentialRampToValueAtTime(.18, t0 + d + .02); g.gain.exponentialRampToValueAtTime(.0001, t0 + d + .18); o.connect(g).connect(ACX.destination); o.start(t0 + d); o.stop(t0 + d + .2); }); } catch (e) {} }
function buzz(p) { if (S.settings.vib && navigator.vibrate) try { navigator.vibrate(p); } catch (e) {} }
function confetti(n = 90) {
  const c = document.createElement('canvas'); c.className = 'confetti'; document.body.appendChild(c); const W = c.width = innerWidth * 2, H = c.height = innerHeight * 2; const x = c.getContext('2d');
  const cols = ['#ffc93c', '#ff8a3d', '#3ccf8e', '#5aa9ff', '#f472b6', '#a78bfa'];
  const P = [...Array(n)].map(() => ({ x: W / 2 + (Math.random() - .5) * W * .3, y: H * .35, vx: (Math.random() - .5) * 26, vy: -Math.random() * 30 - 10, r: Math.random() * 6 + 5, c: pick(cols), a: Math.random() * 6, va: (Math.random() - .5) * .4 }));
  let f = 0; const step = () => { x.clearRect(0, 0, W, H); P.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += 1.1; p.vx *= .99; p.a += p.va; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); x.restore(); }); if (++f < 110) requestAnimationFrame(step); else c.remove(); }; step();
}
function floatTxt(txt, cls) { const d = document.createElement('div'); d.className = 'floatxp ' + (cls || ''); d.textContent = txt; document.body.appendChild(d); setTimeout(() => d.remove(), 1300); }
function gainXP(n, quiet) {
  if (!n || n < 0) return; n = Math.round(n); const before = lvlOf(S.xp); S.xp += n; const d = today(); S.xpDay[d] = (S.xpDay[d] || 0) + n;
  if (!quiet) floatTxt('+' + n + ' XP');
  const after = lvlOf(S.xp); updChip();
  if (after > before) setTimeout(() => levelUp(after), 500);
  else if (S.xpDay[d] >= S.settings.goalXP && S.xpDay[d] - n < S.settings.goalXP) setTimeout(() => { floatTxt('🎯 Objectif du jour atteint !', 'big'); sfx('lvl'); confetti(60); }, 400);
}
function levelUp(n) { document.querySelectorAll('.overlay').forEach(x => x.remove()); sfx('lvl'); buzz([60, 40, 60]); confetti(140);
  const o = document.createElement('div'); o.className = 'overlay'; o.innerHTML = `<div class="lvlbox"><div class="lvlnum">${n}</div><h2>Niveau ${n} !</h2><p>Nouveau rang : <b>${rankOf(n)}</b></p><button class="btn">Continuer</button></div>`;
  o.querySelector('button').onclick = () => o.remove(); document.body.appendChild(o); }
function updChip() { let c = $('#lvchip'); if (!c) { const h = document.querySelector('header'); if (!h) return; c = document.createElement('div'); c.id = 'lvchip'; c.onclick = () => nav('badges'); h.appendChild(c); }
  const n = lvlOf(S.xp); c.innerHTML = `<span class="lvc">${n}</span><span>${S.xp} XP</span><span>🔥${streak()}</span>`; }
// retour visuel sur une réponse
function fx(good, combo, el) { const card = el && el.closest('.card');
  if (good) { sfx('ok'); buzz(25); gainXP(10 + Math.min(combo, 5) * 2); if (card) { card.classList.remove('pop'); void card.offsetWidth; card.classList.add('pop'); } if (combo >= 3 && combo % 1 === 0) floatTxt('🔥 Série de ' + combo + ' !', 'combo'); }
  else { sfx('ko'); buzz([70, 50, 70]); if (card) { card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake'); } }
  if (el) el.classList.add(good ? 'fbok' : 'fbko');
}
function endFx(note) { if (note >= 20) { gainXP(50); confetti(160); sfx('lvl'); } else if (note >= 16) { gainXP(20); confetti(80); } else if (note >= 10) gainXP(5); }
// toutes les activités notées hors quiz (câblage, labos, écrits…) rapportent aussi de l'XP
const _wRecord = wRecord; wRecord = function (mode, note, pole) { _wRecord(mode, note, pole); gainXP(Math.round(note * 3)); if (note >= 20) confetti(120); };

// ---------- fiches et leçons ----------
function lessonSteps(c) {
  const parts = c.html.split(/(?=<h3[\s>])/).map(s => s.trim()).filter(s => s.replace(/<[^>]+>/g, '').trim().length > 10);
  const steps = parts.map((h, k) => { const m = h.match(/^<h3[^>]*>([\s\S]*?)<\/h3>/); return { t: 'read', title: m ? m[1].replace(/<[^>]+>/g, '') : (k === 0 ? 'Pour commencer' : 'Suite'), html: m ? h.slice(m[0].length) : h }; });
  const qs = shuffle(c.quiz.filter(q => q.t === 'mcq')).slice(0, Math.min(5, Math.max(2, steps.length)));
  const out = []; let qi = 0; steps.forEach((s, k) => { out.push(s); if (k > 0 && qi < qs.length && (k % 1 === 0)) out.push(Object.assign({}, qs[qi++], { t: 'check' })); });
  while (qi < qs.length) out.push(Object.assign({}, qs[qi++], { t: 'check' }));
  return out;
}
function ficheOf(c) { const d = document.createElement('div'); d.innerHTML = c.html; return [...d.querySelectorAll('.formula,.tip,.warn')].map(e => e.outerHTML).join(''); }
let LS = null;
function viewLesson(m, id) {
  const c = CHAPTERS.find(x => x.id === id); const p = POLES.find(x => x.id === c.pole); const col = PCOL[c.pole] || 'var(--ac)';
  if (!LS || LS.id !== id) { const steps = lessonSteps(c); LS = { id, steps, i: Math.min(S.lprog[id] || 0, steps.length - 1), ok: 0, n: 0, xp0: S.xp }; }
  const st = LS.steps[LS.i]; const pc = LS.i / LS.steps.length * 100;
  m.innerHTML = `<div class="lsbar"><button class="lsx" onclick="LS=null;nav('chapter','${id}')">✕</button><div class="lsprog"><i style="width:${pc}%;background:${col}"></i></div><span class="small">${LS.i + 1}/${LS.steps.length}</span></div>
  <div class="lscard fadein" style="--pc:${col}">${st.t === 'read' ? `<div class="lskind">📖 ${p.icon} ${esc(PSHORT[c.pole] || p.name)}</div><h2 class="lstitle">${st.title}</h2><div class="lesson lsbody">${st.html}</div>`
    : `<div class="lskind">✋ Vérifie que tu as compris</div><p class="q big2">${st.q}</p>${shuffle(st.o.map((t, k) => ({ t, k }))).map((o, j) => `<button class="opt" data-k="${o.k}"><span class="optl">${'ABCD'[j]}</span>${esc(o.t)}</button>`).join('')}<div class="fb"></div>`}</div>
  <div class="lsfoot">${st.t === 'read' ? `<button class="btn big" id="lsnext">Continuer</button>` : ''}</div>`;
  const next = () => { LS.i++; S.lprog[id] = LS.i; if (LS.i >= LS.steps.length) return lessonEnd(m, c); gainXP(st.t === 'read' ? 3 : 0, true); sfx('step'); save(); viewLesson(m, id); window.scrollTo(0, 0); };
  if (st.t === 'read') $('#lsnext').onclick = next;
  else m.querySelectorAll('.opt').forEach(b => b.onclick = () => { const good = +b.dataset.k === st.a; LS.n++; if (good) LS.ok++;
    m.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (+x.dataset.k === st.a) x.classList.add('good'); }); if (!good) b.classList.add('wrong');
    const fb = $('.fb'); fb.innerHTML = `<p class="${good ? 'okt' : 'badt'}">${good ? pick(['Exact ! 💪', 'Bien vu ! ⚡', 'Parfait ! ✨', 'Bravo ! 🎯']) : 'Pas tout à fait… 🤔'}</p><p class="small">${st.e || ''}</p>`;
    fx(good, 0, fb); if (typeof record === 'function') try { record(Object.assign({ ch: c.id, pole: c.pole, key: qkey(c.id, st) }, st), good); } catch (e) {}
    $('.lsfoot').innerHTML = `<button class="btn big ${good ? 'good' : ''}" id="lsnext">Continuer</button>`; $('#lsnext').onclick = next; fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); });
}
function lessonEnd(m, c) {
  const first = !S.ldone[c.id]; S.ldone[c.id] = true; S.read[c.id] = true; S.lprog[c.id] = 0; markActive(); if (first) gainXP(40); save();
  const won = S.xp - LS.xp0; const ok = LS.ok, n = LS.n; LS = null; confetti(130); sfx('lvl');
  const i = CHAPTERS.indexOf(c), nx = CHAPTERS.slice(i + 1).find(x => x.pole === c.pole);
  m.innerHTML = `<div class="endbox fadein"><div class="trophy">🏆</div><h1>Leçon terminée !</h1><p>${esc(c.title)}</p>
  <div class="grid3"><div class="stat"><b>+${won}</b><span>XP</span></div><div class="stat"><b>${n ? ok + '/' + n : '–'}</b><span>vérifications</span></div><div class="stat"><b>${streak()}🔥</b><span>jours</span></div></div>
  <div class="card accent" onclick="nav('practice',{kind:'chapter',id:'${c.id}'})"><h3>🧮 Ancre-le avec 10 questions</h3><p class="small">C'est en se testant qu'on retient le mieux.</p></div>
  ${nx ? `<button class="btn big" onclick="nav('lesson','${nx.id}')">Leçon suivante : ${esc(nx.title)} ›</button>` : ''}
  <button class="btn ghost big" onclick="nav('courses')">Retour au parcours</button></div>`;
}

// ---------- parcours des cours ----------
function viewCourses(m) {
  const cur = S.settings.csub || 'P1'; const p = POLES.find(x => x.id === cur) || POLES[0]; const col = PCOL[p.id];
  const chs = CHAPTERS.filter(c => c.pole === p.id); const nd = chs.filter(c => S.read[c.id]).length; const nextC = chs.find(c => !S.read[c.id]);
  const off = [0, 55, 85, 55, 0, -55, -85, -55];
  m.innerHTML = `<h1>Mes cours</h1>
  <div class="pchips">${POLES.map(x => { const cs = CHAPTERS.filter(c => c.pole === x.id), d = cs.filter(c => S.read[c.id]).length; return `<button class="pchip ${x.id === cur ? 'on' : ''}" style="--pc:${PCOL[x.id]}" onclick="S.settings.csub='${x.id}';save();nav('courses')">${x.icon} ${PSHORT[x.id]}${d === cs.length && cs.length ? ' ✅' : ''}</button>`; }).join('')}</div>
  <div class="subjhead" style="--pc:${col}"><div class="sjic">${p.icon}</div><div><b>${p.name}</b><div class="small">${p.ep}</div><div class="track"><i style="width:${nd / chs.length * 100}%;background:${col}"></i></div><div class="small">${nd}/${chs.length} leçons terminées</div></div></div>
  <div class="path">${chs.map((c, k) => { const done = S.read[c.id], isNext = nextC && c.id === nextC.id, ms = mastery(c.id);
    return `<div class="pnode ${done ? 'done' : ''} ${isNext ? 'next' : ''}" style="--pc:${col};transform:translateX(${off[k % off.length]}px)" onclick="nav('chapter','${c.id}')">
      ${isNext ? '<div class="pgo">COMMENCER</div>' : ''}<div class="pcirc">${done ? (ms >= 80 ? '👑' : '✓') : k + 1}</div><div class="plab">${esc(c.title)}</div>${done ? `<div class="pms">maîtrise ${ms}%</div>` : ''}</div>`; }).join('')}
    <div class="pnode end" style="--pc:${col}"><div class="pcirc">🏁</div><div class="plab">${nd === chs.length ? 'Matière terminée !' : 'Fin du parcours'}</div></div></div>`;
  const nx = m.querySelector('.pnode.next'); if (nx && [...m.querySelectorAll('.pnode')].indexOf(nx) > 1) setTimeout(() => nx.scrollIntoView({ block: 'center', behavior: 'smooth' }), 150);
}
function viewChapter(m, id) {
  const c = CHAPTERS.find(x => x.id === id); const p = POLES.find(x => x.id === c.pole); const col = PCOL[c.pole];
  const ms = mastery(c.id); const ch = S.chap[c.id]; const nst = lessonSteps(c).length; const pr = S.lprog[c.id] || 0; const fiche = ficheOf(c);
  const R = 34, L = 2 * Math.PI * R;
  m.innerHTML = `<button class="back" onclick="nav('courses')">‹ Parcours</button>
  <div class="chhead" style="--pc:${col}"><div><div class="small">${p.icon} ${p.name}</div><h1>${c.title}</h1><div class="small">⏱ ${c.mins || 15} min · ${nst} étapes${c.comp ? ' · ' + c.comp : ''}</div></div>
   <svg viewBox="0 0 80 80" class="ring"><circle cx="40" cy="40" r="${R}" class="rb"/><circle cx="40" cy="40" r="${R}" class="rf" style="stroke:${col};stroke-dasharray:${L};stroke-dashoffset:${L * (1 - ms / 100)}"/><text x="40" y="45" text-anchor="middle">${ms}%</text></svg></div>
  <button class="btn big" style="background:${col}" onclick="nav('lesson','${c.id}')">${pr ? '▶ Reprendre la leçon (étape ' + (pr + 1) + ')' : S.ldone[c.id] ? '↺ Refaire la leçon' : '▶ Commencer la leçon'}</button>
  <div class="grid2 gap">
   <button class="tile big" onclick="nav('practice',{kind:'chapter',id:'${c.id}'})">🧮<b>10 questions</b><span class="small">${ch ? 'dernière ' + fmt(ch.last, 1) + '/20' : 'note sur 20'}</span></button>
   <button class="tile big" onclick="nav('cards')">🃏<b>Flashcards</b><span class="small">mémoriser</span></button></div>
  ${fiche ? `<h2>📌 À retenir</h2><div class="fiche">${fiche}</div>` : ''}
  <details class="card fullc"><summary><b>📖 Lire tout le cours d'un coup</b></summary><div class="lesson">${c.html}</div></details>
  <div class="actions"><button class="btn ghost" onclick="startPomo('${c.id}')">🍅 Pomodoro sur ce chapitre</button></div>`;
}

// ---------- accueil épuré ----------
function viewHome(m) {
  const n = lvlOf(S.xp), b0 = lvlBase(n), b1 = lvlBase(n + 1); const xd = S.xpDay[today()] || 0, g = S.settings.goalXP; const dd = S.daily[today()];
  const inProg = CHAPTERS.find(c => S.lprog[c.id]); const nextC = inProg || CHAPTERS.find(c => !S.read[c.id] && c.pole === (S.settings.csub || 'P1')) || CHAPTERS.find(c => !S.read[c.id]);
  const T = typeof planTasks === 'function' ? planTasks(new Date()) : []; const tOk = T.filter(t => t.done).length; const nDue = dueItems().length;
  const R = 26, L = 2 * Math.PI * R;
  m.innerHTML = `<div class="hero2">
   <div class="h2top"><div><div class="small">Salut</div><div class="hname">${esc(S.name || 'Ludovic')} 👋</div></div>
    <svg viewBox="0 0 64 64" class="goal"><circle cx="32" cy="32" r="${R}" class="rb"/><circle cx="32" cy="32" r="${R}" class="rf" style="stroke-dasharray:${L};stroke-dashoffset:${L * (1 - Math.min(1, xd / g))}"/><text x="32" y="30" text-anchor="middle" class="gt">${xd}</text><text x="32" y="43" text-anchor="middle" class="gs">/${g} XP</text></svg></div>
   <div class="lvrow"><span class="lvc big">${n}</span><div style="flex:1"><b>${rankOf(n)}</b><div class="track"><i style="width:${(S.xp - b0) / (b1 - b0) * 100}%"></i></div><div class="small">${S.xp - b0}/${b1 - b0} XP avant le niveau ${n + 1}</div></div><div class="flame">🔥<b>${streak()}</b></div></div></div>
  ${nextC ? `<div class="cta" style="--pc:${PCOL[nextC.pole]}" onclick="nav('lesson','${nextC.id}')"><div class="ctaic">${POLES.find(p => p.id === nextC.pole).icon}</div><div><div class="small">${inProg ? 'Reprendre la leçon' : 'Prochaine leçon'}</div><b>${esc(nextC.title)}</b></div><div class="ctago">▶</div></div>` : ''}
  <div class="cta daily" onclick="nav('practice',{kind:'daily'})"><div class="ctaic">🎯</div><div><div class="small">Défi du jour · 5 min</div><b>${dd !== undefined ? 'Fait : ' + fmt(dd, 1) + '/20 ✅' : '10 questions toutes matières'}</b></div><div class="ctago">▶</div></div>
  <div class="grid2 gap">
   <button class="tile big c1" onclick="nav('wire')">🔌<b>Câblage</b><span class="small">${WLEVELS.filter(l => (S.wire[l.id] || {}).best >= 20).length}/${WLEVELS.length} montages</span></button>
   <button class="tile big c2" onclick="nav('practice',{kind:'srs'})">🧠<b>Révision</b><span class="small">${nDue} à revoir</span></button>
   <button class="tile big c3" onclick="nav('plan')">🗓️<b>Mon programme</b><span class="small">${tOk}/${T.length} fait aujourd'hui</span></button>
   <button class="tile big c4" onclick="nav('bulletin')">📊<b>Bulletin</b><span class="small">${(() => { const x = bulletin(); return x.est === null ? 'pas encore de note' : 'moyenne ' + fmt(x.est, 1); })()}</span></button></div>
  <h2>Autres modes</h2>
  <div class="pchips wrap">${[['labs', '🧪 Labos'], ['e2list', '📐 Sujets E2'], ['writs', '✍️ Écrits'], ['orals', '🎤 Oraux'], ['tests', '📝 Contrôles'], ['pomo', '🍅 Pomodoro'], ['badges', '🏅 Badges'], ['exam', '🎓 L\'examen']].map(([k, l]) => `<button class="pchip" onclick="nav('${k}')">${l}</button>`).join('')}</div>`;
}

// ---------- réglages ludiques dans « Plus » ----------
const _viewPlus = viewPlus; viewPlus = function (m) { _viewPlus(m);
  m.insertAdjacentHTML('beforeend', `<div class="sect">Réglages</div><div class="card">
   <label class="swrow"><span>🔊 Sons</span><input type="checkbox" ${S.settings.sound ? 'checked' : ''} onchange="S.settings.sound=this.checked;save()"></label>
   <label class="swrow"><span>📳 Vibrations</span><input type="checkbox" ${S.settings.vib ? 'checked' : ''} onchange="S.settings.vib=this.checked;save()"></label>
   <div class="swrow"><span>🎯 Objectif quotidien</span><select onchange="S.settings.goalXP=+this.value;save()">${[30, 60, 100, 150].map(v => `<option value="${v}" ${S.settings.goalXP === v ? 'selected' : ''}>${v} XP · ${{ 30: 'tranquille', 60: 'régulier', 100: 'sérieux', 150: 'intense' }[v]}</option>`).join('')}</select></div></div>`); };

// navigation : animation d'entrée + puce de niveau à jour
const _navF = nav; nav = function (t, a) {
  if (t !== 'lesson') LS = null;
  if (t === 'lesson') { current = 'lesson'; window.scrollTo(0, 0); if (typeof wStop === 'function') wStop(); document.querySelectorAll('.tabbar button').forEach(b => b.classList.toggle('on', b.dataset.t === 'courses')); viewLesson($('#main'), a); }
  else _navF(t, a);
  document.body.classList.toggle('inlesson', t === 'lesson');
  const mm = $('#main'); mm.classList.remove('fadein'); void mm.offsetWidth; mm.classList.add('fadein'); updChip(); };
