// ==== IA LOCALE (LM Studio) : hors de Claude, les fonctions « IA » de l'appli utilisent ton serveur LM Studio ====
// Prérequis : LM Studio > serveur local démarré, avec CORS activé (lms server start --cors). Adresse par défaut : http://localhost:1234
const LLM = () => Object.assign({ on: false, url: 'http://localhost:1234', model: '', vision: false }, S.settings.llm || {});
const blobToURL = b => typeof b === 'string' ? Promise.resolve(b) : new Promise((ok, ko) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = ko; r.readAsDataURL(b); });
const stripThink = t => String(t || '').replace(/<think>[\s\S]*?(<\/think>|$)/g, '').trim();
async function llmModel(c) { if (c.model) return c.model; const r = await fetch(c.url.replace(/\/$/, '') + '/v1/models'); const j = await r.json(); return ((j.data || [])[0] || {}).id || ''; }
function llmSample() { const c = LLM();
  const s = async (prompt, o = {}) => { const model = await llmModel(c); const imgs = o.images && o.images.length ? await Promise.all(o.images.map(blobToURL)) : [];
    const content = imgs.length ? [{ type: 'text', text: prompt }, ...imgs.map(u => ({ type: 'image_url', image_url: { url: u } }))] : prompt;
    const res = await fetch(c.url.replace(/\/$/, '') + '/v1/chat/completions', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model, messages: [{ role: 'user', content }], stream: true, temperature: 0.4 }) });
    if (!res.ok || !res.body) throw new Error('LM Studio a répondu ' + res.status);
    const rd = res.body.getReader(), dec = new TextDecoder(); let buf = '', acc = '';
    for (;;) { const { done, value } = await rd.read(); if (done) break; buf += dec.decode(value, { stream: true }); const lines = buf.split('\n'); buf = lines.pop();
      for (const ln of lines) { const d = ln.replace(/^data:\s*/, '').trim(); if (!d || d === '[DONE]') continue; try { const p = JSON.parse(d); const piece = ((p.choices || [])[0] || {}).delta; if (piece && piece.content) { acc += piece.content; o.onText && o.onText({ text: stripThink(acc) }); } } catch (e) {} } }
    return { text: stripThink(acc) }; };
  s.limits = async () => ({ images: !!c.vision }); return s; }
function speechTTS() { if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return null;
  return { speak: (t, o = {}) => new Promise(ok => { const u = new SpeechSynthesisUtterance(t); u.lang = o.language === 'en' ? 'en-GB' : 'fr-FR'; u.onend = u.onerror = () => ok(); speechSynthesis.speak(u); }), stop: () => speechSynthesis.cancel() }; }
const _capLocal = cap; cap = async function (n) { const r = await _capLocal(n); if (r) return r;
  if (n === 'sample' && LLM().on) return llmSample(); if (n === 'tts') return speechTTS(); return null; };
async function llmTest() { const c = LLM(), out = $('#llmst'); out.textContent = 'Test en cours…';
  try { const r = await fetch(c.url.replace(/\/$/, '') + '/v1/models'); const j = await r.json(); const ids = (j.data || []).map(x => x.id);
    out.innerHTML = ids.length ? `✅ Connecté. Modèle${ids.length > 1 ? 's' : ''} : <b>${ids.map(esc).join(', ')}</b>` : '⚠️ Connecté, mais aucun modèle chargé dans LM Studio.'; }
  catch (e) { out.innerHTML = '❌ Pas de réponse. Vérifie que le serveur LM Studio est démarré, avec CORS activé, et l\'adresse.'; } }
const _vMoiLlm = viewMoi; viewMoi = function (m) { _vMoiLlm(m); const c = LLM(); if (window.claude && window.claude.use) return;
  m.insertAdjacentHTML('beforeend', `<div class="gsec">IA locale (LM Studio)</div><div class="card"><label class="dsp"><input type="checkbox" id="llmon" ${c.on ? 'checked' : ''}><span class="dic">🤖</span><span><b>Utiliser mon IA locale</b><br><span class="small">Corrections, jury, « Explique-le »… avec le modèle chargé dans LM Studio</span></span></label>
   <label class="small">Adresse du serveur<input id="llmurl" value="${esc(c.url)}"></label><label class="small">Modèle (vide = le premier chargé)<input id="llmmod" value="${esc(c.model)}" placeholder="ex. qwen3.6-35b-a3b"></label>
   <label class="dsp"><input type="checkbox" id="llmvis" ${c.vision ? 'checked' : ''}><span>Mon modèle lit les images (correction de copies en photo)</span></label>
   <button class="btn ghost" style="width:100%" onclick="llmTest()">Tester la connexion</button><p class="small" id="llmst"></p>
   <p class="small">Dans LM Studio : onglet Développeur, démarre le serveur et active CORS. Bionic et LM Studio ne tournent pas en même temps : pour ces fonctions, c'est LM Studio qui doit être ouvert.</p></div>`);
  const sv = () => { S.settings.llm = { on: $('#llmon').checked, url: $('#llmurl').value.trim() || 'http://localhost:1234', model: $('#llmmod').value.trim(), vision: $('#llmvis').checked }; save(); };
  ['#llmon', '#llmurl', '#llmmod', '#llmvis'].forEach(s => $(s).onchange = sv); };
LV.moi = viewMoi;
