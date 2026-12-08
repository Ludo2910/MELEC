// ==== SAUVEGARDE ET SYNCHRONISATION ENTRE APPAREILS ====
// 1) Compte Claude : synchronisation automatique et en temps réel (téléphone, tablette, ordinateur)
// 2) Fichier / code de progression : pour la version hors ligne ou tout autre appareil
// Les progressions sont FUSIONNÉES (jamais écrasées) : on garde le meilleur des deux appareils.
const CLOUD = { st: 'local', ref: null, busy: false, dirty: false, timer: null, last: 0, lastSeen: 0, unsub: null, size: 0 };
const DEV = (() => { try { let d = localStorage.getItem('melec-dev'); if (!d) { d = Math.random().toString(36).slice(2, 10); localStorage.setItem('melec-dev', d); } return d; } catch (e) { return 'x' + Math.random().toString(36).slice(2, 8); } })();
S.savedAt = S.savedAt || 0;
function save() {
  S.savedAt = Date.now(); if (S.tests && S.tests.length > 300) S.tests = S.tests.slice(-300); if (S.wexam && S.wexam.length > 60) S.wexam = S.wexam.slice(-60);
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  if (CLOUD.ref) { CLOUD.dirty = true; clearTimeout(CLOUD.timer); CLOUD.timer = setTimeout(cloudPush, 3000); }
}
// ---------- compression (gzip si le navigateur sait faire, sinon texte simple) ----------
const b64e = u8 => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); };
const b64d = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function pack(obj) { const txt = JSON.stringify(obj);
  if (window.CompressionStream) { try { const cs = new Blob([txt]).stream().pipeThrough(new CompressionStream('gzip')); const buf = new Uint8Array(await new Response(cs).arrayBuffer()); return { enc: 'gz', z: b64e(buf) }; } catch (e) {} }
  return { enc: 'b64', z: b64e(new TextEncoder().encode(txt)) }; }
async function unpack(o) { if (!o) return null; if (o.json) return JSON.parse(o.json);
  const bytes = b64d(o.z); if (o.enc === 'gz') { const ds = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')); return JSON.parse(await new Response(ds).text()); }
  return JSON.parse(new TextDecoder().decode(bytes)); }
// ---------- fusion de deux progressions ----------
const NEWER_KEYS = ['settings', 'sbx', 'name', 'plan'];
const testSig = t => [t.date, t.mode, t.title, Math.round((t.note || 0) * 10)].join('|');
const frStamp = d => { const m = String(d || '').match(/(\d{2})\/(\d{2})\/(\d{4})(?:\D+(\d{2}):(\d{2}))?/); return m ? +new Date(+m[3], +m[2] - 1, +m[1], +(m[4] || 0), +(m[5] || 0)) : 0; };
function mergeVal(x, y, yNewer, key) {
  if (x === undefined || x === null) return y; if (y === undefined || y === null) return x;
  if (Array.isArray(x) && Array.isArray(y)) { if (['tests', 'wexam', 'ccf'].includes(key)) { const seen = new Set(), out = []; x.concat(y).forEach(t => { const k = key === 'ccf' ? t.d + '|' + t.l : testSig(t); if (!seen.has(k)) { seen.add(k); out.push(t); } }); if (key !== 'ccf') out.sort((a, b) => frStamp(a.date) - frStamp(b.date)); return out; } return yNewer ? y : x; }
  if (typeof x === 'number' && typeof y === 'number') return Math.max(x, y);
  if (typeof x === 'boolean' || typeof y === 'boolean') return !!(x || y);
  if (typeof x === 'object' && typeof y === 'object') {
    if (key === 'qs') { const o = Object.assign({}, x); Object.entries(y).forEach(([k, v]) => { const a = o[k]; o[k] = !a || v.n > a.n || (v.n === a.n && (v.due || 0) > (a.due || 0)) ? v : a; }); return o; }
    if (NEWER_KEYS.includes(key)) return yNewer ? Object.assign({}, x, y) : Object.assign({}, y, x);
    const o = {}; new Set(Object.keys(x).concat(Object.keys(y))).forEach(k => { o[k] = mergeVal(x[k], y[k], yNewer, k); }); return o; }
  return yNewer ? y : x; }
function mergeState(local, remote) { const yNewer = (remote.savedAt || 0) > (local.savedAt || 0); const m = mergeVal(local, remote, yNewer, ''); m.savedAt = Math.max(local.savedAt || 0, remote.savedAt || 0);
  if (m.xpBy) { const sum = () => Object.values(m.xpBy).reduce((a, b) => a + (+b || 0), 0); const leg = Math.max(local.xpBy ? 0 : local.xp || 0, remote.xpBy ? 0 : remote.xp || 0);
    if (leg > sum()) m.xpBy.base = (m.xpBy.base || 0) + (leg - sum()); m.xp = sum(); } return m; }
const sig = o => { const c = Object.assign({}, o); delete c.savedAt; return JSON.stringify(c); };
function applyState(obj) {
  const keep = S; S = Object.assign({}, DEF, obj); S.settings = Object.assign({}, DEF.settings, obj.settings || {}); S.pomo = Object.assign({ log: {}, sessions: 0 }, obj.pomo || {});
  ['qs', 'grades', 'daily', 'chap', 'wire', 'wdiag', 'cases', 'exo', 'cards', 'read', 'quiz', 'days', 'labs', 'plan', 'badges', 'writings', 'mdone', 'mdate', 'lprog', 'ldone', 'brief', 'games', 'revDone', 'rooms', 'xpDay'].forEach(k => { S[k] = S[k] || {}; });
  S.wexam = S.wexam || []; S.tests = S.tests || []; S.xp = S.xp || 0; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} return keep;
}
const SAFE_VIEWS = ['home', 'plus', 'courses', 'chapter', 'save', 'badges', 'bilan', 'train', 'tests', 'bulletin', 'wire', 'plan', 'labs', 'games', 'maison', 'lex', 'fiches', 'e2list', 'writs', 'orals', 'pomo'];
function absorb(remote, why) { const before = sig(S); const merged = mergeState(S, remote); const localChanged = sig(merged) !== before; const needPush = sig(merged) !== sig(remote);
  if (localChanged) { applyState(merged); if (typeof updChip === 'function') updChip(); if (SAFE_VIEWS.includes(current) && current !== 'chapter') nav(current); if (why) toast(why); }
  if (needPush) save(); return localChanged; }
// ---------- envoi / réception ----------
function cloudBadge() { const el = $('#cloud'); if (!el) return; el.textContent = { local: '📱', sync: '☁️…', ok: '☁️✓', err: '☁️!' }[CLOUD.st] || '📱'; el.title = { local: 'Sauvegarde sur cet appareil seulement', sync: 'Synchronisation…', ok: 'Synchronisé avec ton compte', err: 'Synchronisation momentanément indisponible' }[CLOUD.st]; }
function cloudSet(st) { CLOUD.st = st; cloudBadge(); const s = document.getElementById('syncst'); if (s && current === 'save') s.innerHTML = syncStatusHTML(); }
async function cloudPush() {
  if (!CLOUD.ref || CLOUD.busy || !CLOUD.dirty) return; CLOUD.busy = true; CLOUD.dirty = false; cloudSet('sync');
  try { let st = S; let p = await pack(st); if (p.z.length > 240000) { st = Object.assign({}, S, { tests: S.tests.slice(-100) }); p = await pack(st); }
    CLOUD.size = p.z.length; await CLOUD.ref.set({ v: 2, enc: p.enc, z: p.z, savedAt: S.savedAt, dev: DEV }); CLOUD.last = Date.now(); CLOUD.lastSeen = Math.max(CLOUD.lastSeen, S.savedAt); cloudSet('ok'); }
  catch (e) { cloudSet('err'); CLOUD.dirty = true; setTimeout(cloudPush, 5000 + Math.random() * 3000); }
  CLOUD.busy = false; if (CLOUD.dirty && CLOUD.st === 'ok') { clearTimeout(CLOUD.timer); CLOUD.timer = setTimeout(cloudPush, 2000); }
}
async function cloudPull(why) { if (!CLOUD.ref) return false; try { const snap = await CLOUD.ref.get(); const d = snap.exists ? snap.data() : null; if (!d) return false; CLOUD.lastSeen = Math.max(CLOUD.lastSeen, d.savedAt || 0);
  const remote = await unpack(d); const ch = absorb(remote, why || 'Progression mise à jour ☁️'); if (CLOUD.dirty) { clearTimeout(CLOUD.timer); cloudPush(); } else cloudSet('ok'); return ch; } catch (e) { cloudSet('err'); return false; } }
(async function cloudInit() {
  try {
    if (!window.claude || !window.claude.use) return;
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    CLOUD.ref = db.collection('data/users/' + id).doc('melec'); cloudSet('sync');
    const t = setTimeout(() => { if (CLOUD.st === 'sync') cloudSet('err'); }, 10000);
    await cloudPull('Progression récupérée depuis ton compte ☁️'); clearTimeout(t);
    CLOUD.dirty = true; await cloudPush();
    // temps réel : si un autre appareil enregistre, on fusionne tout de suite
    try { if (CLOUD.ref.onSnapshot) CLOUD.unsub = CLOUD.ref.onSnapshot(async snap => { const d = snap && snap.exists ? snap.data() : null; if (!d || d.dev === DEV || (d.savedAt || 0) <= CLOUD.lastSeen) return; CLOUD.lastSeen = d.savedAt;
      try { absorb(await unpack(d), 'Progression synchronisée depuis un autre appareil ☁️'); } catch (e) {} }, () => {}); } catch (e) {}
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { if (CLOUD.dirty) cloudPush(); } else cloudPull(); });
    window.addEventListener('pagehide', () => { if (CLOUD.dirty) cloudPush(); });
  } catch (e) { cloudSet('err'); }
})();
// ---------- fichier et code de progression ----------
async function exportCode() { const p = await pack(S); return 'MELEC2:' + p.enc + ':' + p.z; }
async function readCode(code) { const c = String(code || '').trim().replace(/\s+/g, '');
  if (c.startsWith('MELEC1:')) return JSON.parse(decodeURIComponent(escape(atob(c.slice(7)))));
  const m = c.match(/^MELEC2:(gz|b64):(.+)$/); if (!m) throw new Error('Code invalide'); return unpack({ enc: m[1], z: m[2] }); }
async function importCode(code, replace) { const obj = await readCode(code); if (!obj || typeof obj !== 'object') throw new Error('Code invalide');
  applyState(replace ? obj : mergeState(S, obj)); save(); if (CLOUD.ref) { CLOUD.dirty = true; cloudPush(); } }
async function downloadFile(filename, data, fallbackText) {
  try { const d = window.claude && await claude.use('downloads'); if (d) { await d.save({ filename, data }); return true; } } catch (e) { if (e && e.code && e.code !== 'not_granted') toast('Téléchargement refusé'); return false; }
  try { const url = URL.createObjectURL(new Blob([data], { type: filename.endsWith('.html') ? 'text/html' : 'text/plain' })); const a = document.createElement('a'); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000); return true; } catch (e) {}
  try { await navigator.clipboard.writeText(fallbackText || data); toast('Copié dans le presse-papiers'); } catch (e) { toast('Téléchargement indisponible ici'); } return false;
}
function syncStatusHTML() { const ago = t => { const s = Math.round((Date.now() - t) / 1000); return s < 60 ? 'à l\'instant' : s < 3600 ? 'il y a ' + Math.round(s / 60) + ' min' : 'à ' + new Date(t).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }); };
  return { ok: `☁️✓ <b>Synchronisé</b> ${CLOUD.last ? ago(CLOUD.last) : ''}`, sync: '☁️ <b>Synchronisation…</b>', err: '⚠️ <b>Synchronisation momentanément indisponible</b> : ta progression est gardée sur cet appareil et partira dès que possible.', local: '📱 <b>Sauvegarde sur cet appareil seulement</b>' }[CLOUD.st]; }
function viewSave(m) {
  const n = Object.keys(S.mdone || {}).length;
  m.innerHTML = `<button class="back" onclick="nav('plus')">‹ Plus</button><h1>💾 Ma progression</h1>
  <div class="card"><p id="syncst" class="mlp" style="margin:0">${syncStatusHTML()}</p><p class="small">${n} leçons terminées · ${S.xp || 0} XP · ${(S.tests || []).length} notes</p>
   ${CLOUD.ref ? `<div class="actions"><span></span><button class="btn ghost" id="syncnow">🔄 Synchroniser maintenant</button></div>` : ''}</div>
  <h2>Sur quel appareil es-tu ?</h2>
  <div class="card"><h3>📱💻 Téléphone, tablette, ordinateur (appli Claude ou claude.ai)</h3>
   <p class="small">${CLOUD.ref ? '<b>C\'est automatique.</b> ' : ''}Ouvre MELEC Studio avec <b>le même compte Claude</b> : ta progression te suit partout, et elle se met à jour en direct si tu passes d'un appareil à l'autre. Si tu as travaillé sur deux appareils, les deux progressions sont <b>fusionnées</b> (rien n'est perdu).</p></div>
  <div class="card"><h3>📴 Version hors ligne ou autre appareil</h3>
   <p class="small"><b>1.</b> Sur l'appareil qui a ta progression : <b>Enregistrer ma progression</b> (un petit fichier).<br><b>2.</b> Sur l'autre appareil : <b>Charger une progression</b> et choisis ce fichier. Elle est fusionnée avec ce qui s'y trouve déjà.</p>
   <div class="actions"><button class="btn" id="dlprog">⬇️ Enregistrer ma progression</button><button class="btn ghost" id="ldprog">⬆️ Charger une progression</button></div>
   <input type="file" id="fileprog" accept=".melec,.txt,text/plain" style="display:none"></div>
  <details class="card"><summary><b>🔑 Par code (copier-coller)</b></summary><p class="small">Pratique pour s'envoyer sa progression par mail ou messagerie.</p>
   <textarea id="code" rows="3" readonly placeholder="Génération du code…"></textarea><div class="actions"><span></span><button class="btn ghost" id="cpcode">📋 Copier le code</button></div>
   <textarea id="imp" rows="3" placeholder="Colle ici un code MELEC1:… ou MELEC2:…"></textarea>
   <div class="actions"><label class="small"><input type="checkbox" id="repl"> Remplacer au lieu de fusionner</label><button class="btn ghost" id="impbtn">♻️ Restaurer</button></div></details>`;
  exportCode().then(c => { const t = $('#code'); if (t) t.value = c; });
  if ($('#syncnow')) $('#syncnow').onclick = async () => { cloudSet('sync'); const ch = await cloudPull('Progression mise à jour ☁️'); CLOUD.dirty = true; await cloudPush(); toast(ch ? 'Progression fusionnée et synchronisée ✓' : 'Tout est à jour ✓'); viewSave(m); };
  $('#dlprog').onclick = async () => { const c = await exportCode(); const ok = await downloadFile(`melec-progression-${today()}.melec`, c, c); if (ok) toast('Progression enregistrée ✓'); };
  $('#ldprog').onclick = () => $('#fileprog').click();
  $('#fileprog').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { await importCode(await f.text(), false); toast('Progression chargée et fusionnée ✓'); nav('home'); } catch (err) { toast('Ce fichier n\'est pas une progression MELEC Studio'); } };
  $('#cpcode').onclick = () => { const v = $('#code').value; navigator.clipboard.writeText(v).then(() => toast('Code copié ✓')).catch(() => { $('#code').select(); toast('Sélectionné : copie-le'); }); };
  $('#impbtn').onclick = async () => { try { await importCode($('#imp').value, $('#repl').checked); toast('Progression restaurée ✓'); nav('home'); } catch (e) { toast('Code invalide'); } };
}
