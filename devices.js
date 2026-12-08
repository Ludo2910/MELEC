// ==== CONFORT SUR ORDINATEUR : raccourcis clavier ====
document.addEventListener('keydown', e => {
  const tg = e.target; if (tg && (/^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName) || tg.isContentEditable)) return;
  if (e.key === 'Escape') { const s = document.querySelector('.sheetbg, .overlay'); if (s) { s.remove(); e.preventDefault(); } return; }
  if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('.sheetbg, .overlay')) return;
  if (e.key === 'Enter' || e.key === ' ') { const b = ['#mlnext', '#mlrev', '#nx', '#gnx', '#mlgo'].map(q => document.querySelector(q)).find(x => x && !x.disabled && x.offsetParent); if (b) { e.preventDefault(); b.click(); } return; }
  const k = '1234abcd'.indexOf(e.key.toLowerCase()); if (k < 0) return;
  const opts = [...document.querySelectorAll('#main .opt')].filter(o => o.offsetParent); const o = opts[k % 4]; if (o && !o.disabled) { e.preventDefault(); o.click(); }
});
const _viewMLK = viewML; viewML = function (m, id) { _viewMLK(m, id); const f = m.querySelector('.lsfoot'); if (f && !f.querySelector('.kbdhint')) f.insertAdjacentHTML('beforeend', '<p class="kbdhint">⌨️ Entrée = continuer · 1 à 4 = choisir une réponse · Échap = fermer</p>'); };

// ---- XP comptée par appareil, pour additionner correctement après une synchronisation ----
if (!S.xpBy) S.xpBy = { base: S.xp || 0 };
const _gainXPD = gainXP; gainXP = function (n, quiet) { const b = S.xp; _gainXPD(n, quiet); const d = S.xp - b; if (d > 0) { S.xpBy = S.xpBy || {}; S.xpBy[DEV] = (S.xpBy[DEV] || 0) + d; } };
