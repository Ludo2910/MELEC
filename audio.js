// ==== MODE AUDIO MAINS LIBRES : la leçon lue à voix haute, questions à l'oral (voix de l'appareil, marche hors ligne) ====
const AU = { q: [], li: 0, si: 0, on: false, rate: 1, tok: 0, ok: 0, n: 0 };
function auSpeakable(t) { return plain(t).replace(/(\d)\s?mm²/g, '$1 millimètres carrés').replace(/(\d)\s?mA\b/g, '$1 milliampères').replace(/(\d)\s?kW\b/g, '$1 kilowatts').replace(/(\d)\s?kWh\b/g, '$1 kilowattheures')
  .replace(/(\d)\s?V\b/g, '$1 volts').replace(/(\d)\s?A\b/g, '$1 ampères').replace(/(\d)\s?W\b/g, '$1 watts').replace(/Ω/g, ' ohms').replace(/²/g, ' carré').replace(/×/g, ' fois ').replace(/ = /g, ' égale ').replace(/ \/ /g, ' divisé par ')
  .replace(/→/g, ', donc ').replace(/≥/g, ' supérieur ou égal à ').replace(/≤/g, ' inférieur ou égal à ').replace(/[·•]/g, ', ').replace(/\s+/g, ' ').trim(); }
function auVoice() { const vs = window.speechSynthesis ? speechSynthesis.getVoices() : []; return vs.find(v => /^fr/i.test(v.lang) && v.localService) || vs.find(v => /^fr/i.test(v.lang)); }
let AU_TTS = null;
function sayFr(text) { const t = auSpeakable(text); if (!t) return Promise.resolve();
  if (window.speechSynthesis && window.SpeechSynthesisUtterance) { const parts = t.match(/[^.!?;:]+[.!?;:]?/g) || [t];
    return parts.reduce((p, s) => p.then(() => new Promise(res => { const u = new SpeechSynthesisUtterance(s.trim()); u.lang = 'fr-FR'; const v = auVoice(); if (v) u.voice = v; u.rate = AU.rate; u.onend = u.onerror = () => res(); speechSynthesis.speak(u); })), Promise.resolve()); }
  return (AU_TTS ? Promise.resolve(AU_TTS) : cap('tts').then(x => AU_TTS = x)).then(x => x ? x.speak(t).catch(() => {}) : null); }
function auStop() { AU.tok++; AU.on = false; try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {} try { AU_TTS && AU_TTS.stop && AU_TTS.stop(); } catch (e) {} }
const auOK = () => !!(window.speechSynthesis && window.SpeechSynthesisUtterance);
function auScreens(l) { return l.s.filter(s => ['idea', 'key', 'ex', 'trap', 'q', 'tf'].includes(s.k)); }
function auText(s) { if (s.k === 'idea') return `${s.h}. ${s.p}${s.ana ? '. Une image pour retenir : ' + s.ana : ''}`; if (s.k === 'key') return `${/retenir/i.test(s.h || '') ? '' : 'À retenir : '}${s.h || ''}. ${s.f || ''}. ${s.p || ''}`;
  if (s.k === 'ex') return `Exemple : ${s.h || ''}. ${s.d || ''}. ${(s.st || []).join('. ')}`; if (s.k === 'trap') return `Attention, piège : ${s.p}`;
  if (s.k === 'tf') return `Vrai ou faux ? ${s.q}`; if (s.k === 'q') return `Question : ${s.q}. ${s.o.map((o, i) => 'Réponse ' + 'ABCD'[i] + ' : ' + o).join('. ')}`; return ''; }
function viewAudio(m, arg) {
  if (!arg) { auStop(); const se = typeof sessToday === 'function' ? sessToday().ids || [] : [];
    const done = CHAPTERS.flatMap(c => (UNITS[c.id] || []).filter(l => S.mdone[l.id]).map(l => l.id));
    m.innerHTML = `<button class="back" onclick="nav('trainhub')">‹ S'entraîner</button>${phead('Mode audio', 'Écoute tes leçons dans le bus, en marchant ou en voiture. Les questions arrivent à l\'oral : tu réponds en touchant un gros bouton.')}
     ${auOK() ? '<div class="card"><p class="small">🔊 La voix est celle de ton téléphone ou de ton ordinateur : elle marche aussi hors ligne. Mets tes écouteurs.</p></div>' : '<div class="card"><p class="small">⚠️ Ton navigateur n\'a pas de voix de synthèse. Essaie Chrome ou l\'appli en ligne.</p></div>'}` +
     glist('Que veux-tu écouter ?', [se.length ? gi('📅', 'g', 'Ma séance du jour', `${se.length} leçon(s) prévue(s) par ta frise`, `nav('audio',{ids:${JSON.stringify(se).replace(/"/g, "'")}})`) : '', done.length ? gi('🔁', 'b', 'Révision de leçons déjà faites', '5 leçons tirées au hasard', `nav('audio',{ids:${JSON.stringify(shuffle(done).slice(0, 5)).replace(/"/g, "'")}})`) : ''].filter(Boolean)) +
     POLES.map(p => glist(p.icon + ' ' + p.name, CHAPTERS.filter(c => c.pole === p.id).map(c => gi('🎧', PCOL[p.id], c.title, `${(UNITS[c.id] || []).length} leçons`, `nav('audio',{ids:${JSON.stringify((UNITS[c.id] || []).map(l => l.id)).replace(/"/g, "'")}})`)))).join(''); return; }
  auStop(); AU.q = arg.ids.map(id => lessonById(id)).filter(Boolean).map(x => x.l); AU.li = 0; AU.si = 0; AU.ok = 0; AU.n = 0; auDraw(m); auPlay(m); }
function auDraw(m, fb) { const l = AU.q[AU.li]; if (!l) { m.innerHTML = `<div class="card center"><div class="big">🎧</div><h3>Écoute terminée</h3><p>${AU.n ? `${AU.ok}/${AU.n} bonnes réponses à l'oral.` : ''}</p><button class="btn" style="width:100%" onclick="nav('audio')">Retour</button></div>`; S.audio = (S.audio || 0) + 1; save(); sayFr(`Écoute terminée. ${AU.n ? AU.ok + ' bonnes réponses sur ' + AU.n + '.' : ''}`); return; }
  const scr = auScreens(l), s = scr[AU.si]; const isQ = s && (s.k === 'q' || s.k === 'tf');
  m.innerHTML = `<button class="back" onclick="auStop();nav('audio')">‹ Mode audio</button><div class="small">Leçon ${AU.li + 1}/${AU.q.length} · écran ${AU.si + 1}/${scr.length}</div><h2 style="margin:4px 0 10px">${l.title}</h2>
   <div class="card aucard">${s ? (isQ ? `<p class="q">${s.q}</p>` : `<p>${plain(auText(s))}</p>`) : ''}${fb || ''}</div>
   ${isQ && !fb ? `<div class="aubtns">${(s.k === 'tf' ? ['Vrai', 'Faux'] : s.o.map((o, i) => 'ABCD'[i])).map((t, i) => `<button class="aub" data-i="${i}">${t}</button>`).join('')}</div>` : ''}
   <div class="auctl"><button class="btn ghost" id="aupv">⏮</button><button class="btn" id="aupl">${AU.on ? '⏸ Pause' : '▶ Écouter'}</button><button class="btn ghost" id="aunx">⏭</button></div>
   <div class="center small">Vitesse : ${[0.85, 1, 1.2].map(r => `<button class="link${AU.rate === r ? ' on' : ''}" data-r="${r}">${r === 1 ? 'normale' : r < 1 ? 'lente' : 'rapide'}</button>`).join(' · ')}</div>`;
  $('#aupl').onclick = () => { if (AU.on) { auStop(); auDraw(m, fb); } else auPlay(m); };
  $('#aunx').onclick = () => { auStop(); auNext(); auDraw(m); auPlay(m); }; $('#aupv').onclick = () => { auStop(); AU.si = Math.max(0, AU.si - 1); auDraw(m); auPlay(m); };
  m.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { AU.rate = +b.dataset.r; auDraw(m, fb); });
  m.querySelectorAll('.aub').forEach(b => b.onclick = () => auAnswer(m, s, +b.dataset.i)); }
function auNext() { const l = AU.q[AU.li]; if (!l) return; AU.si++; if (AU.si >= auScreens(l).length) { AU.li++; AU.si = 0; } }
function auPlay(m) { const l = AU.q[AU.li]; if (!l) return auDraw(m); const s = auScreens(l)[AU.si]; AU.on = true; const tok = ++AU.tok; auDraw(m);
  const intro = AU.si === 0 ? `Leçon : ${l.title}. ` : '';
  sayFr(intro + auText(s)).then(() => { if (tok !== AU.tok) return; if (s.k === 'q' || s.k === 'tf') { AU.on = false; auDraw(m); return sayFr('À toi de répondre.'); }
    setTimeout(() => { if (tok !== AU.tok) return; auNext(); auPlay(m); }, 700); }); }
function auAnswer(m, s, i) { auStop(); const good = s.k === 'tf' ? (i === 0) === !!s.a : i === s.a; AU.n++; if (good) AU.ok++; markActive();
  const right = s.k === 'tf' ? (s.a ? 'vrai' : 'faux') : 'ABCD'[s.a] + ', ' + s.o[s.a];
  auDraw(m, `<p class="${good ? 'okt' : 'badt'}">${good ? 'Exact !' : 'Non : ' + right}</p><p class="small">${s.e || ''}</p>`); const tok = ++AU.tok; AU.on = true; $('#aupl').textContent = '⏸ Pause';
  sayFr((good ? 'Exact ! ' : 'Non. La bonne réponse était : ' + right + '. ') + (s.e || '')).then(() => { if (tok !== AU.tok) return; setTimeout(() => { if (tok !== AU.tok) return; auNext(); auPlay(m); }, 600); }); }
const _navAu = nav; nav = function (t, a) { if (t !== 'audio' && AU.on) auStop(); _navAu(t, a); };
Object.assign(LV, { audio: viewAudio }); TABOF.audio = 'trainhub';
