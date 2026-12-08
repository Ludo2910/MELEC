// ==== JEUX DES MATIÈRES GÉNÉRALES + CARTES MÉMO PAR CHAPITRE ====
const GDATES = [[1945, 'Création de l’ONU'], [1945, 'Création de la Sécurité sociale'], [1947, 'Indépendance de l’Inde et du Pakistan'], [1949, 'Naissance de la Chine populaire'], [1950, 'Création du SMIG'], [1955, 'Conférence de Bandung'], [1957, 'Traité de Rome (CEE)'], [1958, 'Constitution de la Ve République'], [1962, 'Crise de Cuba'], [1962, 'Indépendance de l’Algérie'], [1968, 'Mai 68'], [1971, 'La Chine populaire au Conseil de sécurité'], [1974, 'Majorité à 18 ans'], [1975, 'Loi Veil'], [1975, 'Accords d’Helsinki'], [1982, 'Lois Auroux'], [1985, 'Création du bac professionnel'], [1989, 'Chute du mur de Berlin'], [1991, 'Fin de l’URSS'], [1992, 'Traité de Maastricht'], [2000, 'Loi sur la parité'], [2001, 'Attentats du 11 septembre'], [2005, 'Charte de l’environnement'], [2010, 'Tempête Xynthia']];
const GNOT = [
 ['Aléa', 'phénomène naturel ou technologique qui peut se produire', 'HG'], ['Vulnérabilité', 'fragilité d’une société face à un aléa', 'HG'], ['Résilience', 'capacité à se relever après une catastrophe', 'HG'], ['Conflit d’usage', 'opposition entre acteurs pour utiliser une même ressource', 'HG'], ['Non-alignement', 'refus de choisir entre les deux blocs de la guerre froide', 'HG'], ['Guerre froide', 'affrontement indirect entre États-Unis et URSS (1947-1991)', 'HG'], ['Parité', 'égal accès des femmes et des hommes aux mandats', 'HG'], ['Décentralisation', 'transfert de pouvoirs de l’État vers les collectivités', 'HG'], ['État-providence', 'État qui protège et redistribue', 'HG'], ['Démocratie participative', 'participation des citoyens aux décisions au-delà du vote', 'HG'],
 ['Valeur ajoutée', 'chiffre d’affaires moins consommations intermédiaires', 'EG'], ['Marge', 'prix de vente HT moins coût de revient', 'EG'], ['Charge fixe', 'coût qui ne varie pas avec l’activité', 'EG'], ['Productivité', 'production divisée par le facteur utilisé', 'EG'], ['RSE', 'engagement social et environnemental de l’entreprise', 'EG'], ['VAE', 'obtenir un diplôme grâce à son expérience', 'EG'], ['CDD', 'contrat pour un besoin temporaire', 'EG'], ['Salaire net', 'salaire brut moins les cotisations', 'EG'],
 ['TMS', 'atteinte des muscles, tendons et nerfs liée aux gestes', 'PS'], ['RPS', 'stress, violences, épuisement liés au travail', 'PS'], ['DLC', 'date à ne pas dépasser pour un produit frais', 'PS'], ['Protection collective', 'protection qui sert à tous, sans action de chacun', 'PS'], ['Travail réel', 'ce que l’opérateur fait vraiment', 'PS'], ['Discrimination', 'traitement défavorable fondé sur un critère interdit', 'PS'],
 ['Reformuler', 'dire la même idée avec ses propres mots', 'FR'], ['Thèse', 'idée défendue dans une argumentation', 'FR'], ['Connecteur logique', 'mot qui relie les idées (donc, cependant…)', 'FR'], ['Oisiveté', 'ne rien faire, par choix', 'FR'], ['Procrastination', 'remettre à plus tard', 'FR'], ['Hyperconnexion', 'être joignable en permanence', 'FR']];
const GWORDS = [['disjoncteur', 'circuit breaker'], ['interrupteur', 'switch'], ['prise de courant', 'socket'], ['câble', 'cable'], ['fil de terre', 'earth wire'], ['tension', 'voltage'], ['courant', 'current'], ['puissance', 'power'], ['tableau électrique', 'consumer unit'], ['tournevis', 'screwdriver'], ['pince', 'pliers'], ['gants isolants', 'insulated gloves'], ['lunettes de protection', 'safety glasses'], ['échelle', 'ladder'], ['volet roulant', 'roller shutter'], ['domotique', 'home automation'], ['panne', 'fault'], ['court-circuit', 'short circuit'], ['devis', 'quote'], ['facture', 'invoice'], ['client', 'customer'], ['stage', 'internship'], ['chantier', 'building site'], ['ampoule', 'light bulb'], ['compteur', 'meter'], ['borne de recharge', 'charging point'], ['panneau solaire', 'solar panel'], ['sous tension', 'live'], ['hors tension', 'dead'], ['vérifier', 'to check']];
const GG = {
 frise: { ic: '📅', t: 'La frise du temps', s: 'Remets 4 événements dans l’ordre chronologique', n: 4 },
 notions: { ic: '🧩', t: 'Le mot juste', s: 'Histoire-géo, éco-gestion, PSE, français : trouve la notion', n: 10 },
 pct: { ic: '💶', t: 'Pourcentages éclair', s: 'TVA, remises, évolutions : 60 secondes', n: 999 },
 words: { ic: '🇬🇧', t: 'Word match', s: 'Le vocabulaire anglais du chantier', n: 10 },
};
function gNum(x) { return (Math.round(x * 100) / 100).toLocaleString('fr-FR'); }
function pctQ() { const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1)); const t = r(0, 4); let q, a, w;
  if (t === 0) { const ht = r(2, 40) * 10; q = `Prix HT ${ht} €. Prix TTC avec TVA 20 % ?`; a = ht * 1.2; w = [ht * 1.02, ht + 20, ht * 1.1]; }
  else if (t === 1) { const p = r(1, 9) * 10, x = r(2, 20) * 10; q = `${p} % de ${x} € ?`; a = p * x / 100; w = [a + 10, a / 2, p + x / 10]; }
  else if (t === 2) { const x = r(4, 30) * 10, p = [10, 20, 25, 50][r(0, 3)]; q = `Remise de ${p} % sur ${x} €. Prix final ?`; a = x * (1 - p / 100); w = [x - p, x * p / 100, a + 10]; }
  else if (t === 3) { const v1 = r(4, 20) * 10, p = [5, 10, 20, 25, 50][r(0, 4)], v2 = v1 * (1 + p / 100); q = `Un tarif passe de ${v1} € à ${gNum(v2)} €. Évolution ?`; a = p; w = [p + 5, p * 2, v2 - v1 === p ? p + 10 : gNum(v2 - v1)]; return mkQ(q, '+' + a + ' %', w.map(x => typeof x === 'number' ? '+' + x + ' %' : x + ' %')); }
  else { const ttc = r(2, 30) * 12; q = `Prix TTC ${ttc} € (TVA 20 %). Prix HT ?`; a = ttc / 1.2; w = [ttc * 0.8, ttc - 20, ttc / 1.02]; }
  return mkQ(q, gNum(a) + ' €', [...new Set(w.map(x => gNum(x) + ' €'))].filter(x => x !== gNum(a) + ' €')); }
let GGS = null, GGT = null;
function viewGGames(m) { S.games = S.games || {};
  m.innerHTML = `<button class="back" onclick="nav('trainhub')">‹ S'entraîner</button>${phead('Jeux des matières générales', '2 minutes pour retenir les dates, les notions et le vocabulaire.')}` +
   glist('', Object.entries(GG).map(([k, g]) => gi(g.ic, 'p', g.t, g.s, `nav('ggame','${k}')`, S.games['g_' + k] !== undefined ? pill('record ' + S.games['g_' + k], 'ok') : '›'))); }
function viewGGame(m, kind) { clearInterval(GGT); const g = GG[kind]; GGS = { kind, i: 0, ok: 0, n: g.n, err: 0 };
  if (kind === 'notions') GGS.qs = shuffle(GNOT).slice(0, 10).map(([w, d, p]) => mkQ(`« ${d} »`, w, shuffle(GNOT.filter(x => x[0] !== w && x[2] === p).concat(GNOT.filter(x => x[0] !== w))).map(x => x[0]).filter((x, i, a) => a.indexOf(x) === i)));
  if (kind === 'words') GGS.qs = shuffle(GWORDS).slice(0, 10).map(([f, e]) => Math.random() < .5 ? mkQ(`Comment dit-on « ${f} » ?`, e, shuffle(GWORDS.filter(x => x[1] !== e)).map(x => x[1])) : mkQ(`Que veut dire « ${e} » ?`, f, shuffle(GWORDS.filter(x => x[0] !== f)).map(x => x[0])));
  if (kind === 'frise') { GGS.n = 4; GGS.qs = [...Array(4)].map(() => { const pool = shuffle(GDATES); const pick4 = []; for (const d of pool) { if (!pick4.some(x => x[0] === d[0])) pick4.push(d); if (pick4.length === 4) break; } return pick4; }); }
  if (kind === 'pct') { GGS.end = Date.now() + 60000; GGT = setInterval(() => { const el = $('#gtime'); if (!el) return clearInterval(GGT); const left = Math.max(0, Math.ceil((GGS.end - Date.now()) / 1000)); el.textContent = left + ' s'; if (left <= 0) { clearInterval(GGT); ggEnd(m); } }, 250); }
  ggDraw(m); }
function ggDraw(m) { const G = GGS, g = GG[G.kind];
  const head = `<button class="back" onclick="clearInterval(GGT);nav('ggames')">‹ Jeux</button><div class="testbar"><span>${g.ic} ${g.t}</span><span class="timer" id="gtime">${G.kind === 'pct' ? '60 s' : (G.i + 1) + '/' + G.n}</span></div>`;
  if (G.kind === 'frise') { const set = G.qs[G.i]; const order = set.slice().sort((a, b) => a[0] - b[0]); G.pick = []; G.err = 0;
    m.innerHTML = head + `<div class="card"><p class="q">Touche les événements <b>du plus ancien au plus récent</b></p><ol class="mlsteps" id="ordl"></ol>${shuffle(set).map(x => `<button class="opt" data-y="${x[0]}" data-t="${x[1]}">${x[1]}</button>`).join('')}<div class="fb"></div></div>`;
    m.querySelectorAll('.opt').forEach(b => b.onclick = () => { const exp = order[G.pick.length]; if (+b.dataset.y === exp[0] && b.dataset.t === exp[1]) { G.pick.push(exp); b.disabled = true; b.classList.add('good'); $('#ordl').insertAdjacentHTML('beforeend', `<li class="on"><b>${exp[0]}</b> · ${exp[1]}</li>`); sfx('ok');
        if (G.pick.length === 4) { if (!G.err) G.ok++; m.querySelectorAll('.opt').forEach(x => x.remove()); $('.fb').innerHTML = `<p class="${G.err ? 'badt' : 'okt'}">${G.err ? G.err + ' erreur(s)' : 'Parfait !'}</p><button class="btn" id="gnx">${G.i + 1 < G.n ? 'Suivant' : 'Résultat'}</button>`; $('#gnx').onclick = () => { G.i++; G.i < G.n ? ggDraw(m) : ggEnd(m); }; } }
      else { G.err++; b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); sfx('ko'); buzz(60); } }); return; }
  const q = G.kind === 'pct' ? (G.cur = pctQ()) : G.qs[G.i];
  m.innerHTML = head + `<div class="card"><p class="q">${q.q}</p>${q.o.map((t, k) => `<button class="opt" data-k="${k}"><span class="optl">${'ABCD'[k]}</span>${t}</button>`).join('')}<div class="fb"></div></div>`;
  m.querySelectorAll('.opt').forEach(b => b.onclick = () => { const good = +b.dataset.k === q.a; if (good) G.ok++; m.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add('good'); }); if (!good) b.classList.add('wrong');
    good ? sfx('ok') : (sfx('ko'), buzz(50));
    if (G.kind === 'pct') { setTimeout(() => { if (Date.now() < G.end) ggDraw(m); }, good ? 250 : 900); return; }
    setTimeout(() => { G.i++; G.i < G.n ? ggDraw(m) : ggEnd(m); }, good ? 500 : 1300); }); }
function ggEnd(m) { const G = GGS, key = 'g_' + G.kind; S.games = S.games || {}; const prev = S.games[key]; const rec = prev === undefined || G.ok > prev; if (rec) S.games[key] = G.ok; gainXP(5 + G.ok * 2); markActive(); save(); if (rec && G.ok) confetti(100);
  m.innerHTML = `<div class="endbox fadein"><div class="trophy">${rec && G.ok ? '🏆' : '🎮'}</div><h1>${G.kind === 'pct' ? G.ok + ' bonnes réponses' : G.ok + '/' + G.n}</h1><p>${rec && G.ok ? 'Nouveau record !' : 'Record : ' + prev}</p><div class="actions"><button class="btn ghost" onclick="nav('ggames')">Autres jeux</button><button class="btn" onclick="nav('ggame','${G.kind}')">Rejouer</button></div></div>`; }

// ---------- CARTES MÉMO PAR CHAPITRE (boîtes de Leitner) ----------
function chapCards(ch) { const out = [];
  (UNITS[ch] || []).forEach(l => l.s.forEach((s, k) => {
    if (s.k === 'key') out.push({ id: l.id + '.' + k, f: `<span class="small">${l.title}</span><br>${s.h || 'À retenir'}`, b: `<div class="ff">${s.f}</div>${s.p ? `<p class="small">${s.p}</p>` : ''}` });
    else if (s.k === 'trap') out.push({ id: l.id + '.' + k, f: `<span class="small">${l.title}</span><br>⚠️ Le piège : ${s.h}`, b: `<p>${s.p}</p>` });
    else if (s.k === 'q' && out.length % 3 === 0) out.push({ id: l.id + '.' + k, f: `<span class="small">${l.title}</span><br>${s.q}`, b: `<p><b>${s.o[s.a]}</b></p>${s.e ? `<p class="small">${s.e}</p>` : ''}` });
  })); return out; }
function viewCCardHub(m) { S.ccards = S.ccards || {};
  const row = c => { const cs = chapCards(c.id); if (!cs.length) return ''; const known = cs.filter(x => (S.ccards[x.id] || 1) >= 3).length; return gi(POLES.find(p => p.id === c.pole).icon, 'b', c.title, `${cs.length} cartes · ${known} sues`, `nav('ccards','${c.id}')`, known === cs.length ? pill('✓', 'ok') : '›'); };
  m.innerHTML = `<button class="back" onclick="nav('trainhub')">‹ S'entraîner</button>${phead('Cartes mémo par chapitre', 'Recto : la question. Verso : l\'essentiel. Les cartes que tu ne sais pas reviennent plus souvent.')}` +
   POLES.map(p => { const items = CHAPTERS.filter(c => c.pole === p.id).map(row).filter(Boolean); return items.length ? glist(p.icon + ' ' + p.name, items) : ''; }).join(''); }
function viewCCards(m, ch) { S.ccards = S.ccards || {}; const c = CHAPTERS.find(x => x.id === ch); const cards = chapCards(ch); const box = x => S.ccards[x.id] || 1;
  let q = cards.slice().sort((a, b) => box(a) - box(b) || Math.random() - .5), n = 0;
  const draw = () => { const cnt = [1, 2, 3].map(b => cards.filter(x => box(x) === b).length);
    if (n >= Math.min(12, q.length)) { m.innerHTML = `<div class="endbox fadein"><div class="trophy">🃏</div><h1>${cnt[2]}/${cards.length} cartes sues</h1><p class="small">Reviens demain : les cartes ratées passeront en premier.</p><div class="actions"><button class="btn ghost" onclick="nav('chapter','${ch}')">Le chapitre</button><button class="btn" onclick="nav('ccards','${ch}')">Encore 12 cartes</button></div></div>`; gainXP(4); markActive(); save(); return; }
    const x = q[n];
    m.innerHTML = `<button class="back" onclick="nav('ccardhub')">‹ Cartes mémo</button><div class="small">${c.title}</div>
    <div class="grid3"><div class="stat"><b>${cnt[0]}</b><span>à apprendre</span></div><div class="stat"><b>${cnt[1]}</b><span>en cours</span></div><div class="stat"><b>${cnt[2]}</b><span>sues</span></div></div>
    <div class="flash" id="fl"><div class="small">Carte ${n + 1}/${Math.min(12, q.length)} · touche pour retourner</div><h2>${x.f}</h2><div class="back-face">${x.b}</div></div>
    <div class="actions" id="ra" style="visibility:hidden"><button class="btn bad" id="no">À revoir</button><button class="btn good" id="yes">Je savais</button></div>`;
    $('#fl').onclick = () => { $('#fl').classList.add('on'); $('#ra').style.visibility = 'visible'; };
    const rate = ok => { S.ccards[x.id] = ok ? Math.min(3, box(x) + 1) : 1; save(); n++; draw(); };
    $('#yes').onclick = () => rate(true); $('#no').onclick = () => rate(false); };
  if (!cards.length) { m.innerHTML = `<button class="back" onclick="nav('ccardhub')">‹ Cartes mémo</button><p>Pas encore de cartes pour ce chapitre.</p>`; return; } draw(); }

// ---------- branchements ----------
Object.assign(LV, { ggames: viewGGames, ggame: viewGGame, ccardhub: viewCCardHub, ccards: viewCCards });
['ggames', 'ggame', 'ccardhub', 'ccards'].forEach(r => TABOF[r] = 'trainhub');
const _vTrainGen = viewTrainHub; viewTrainHub = function (m) { _vTrainGen(m);
  const sec = [...m.querySelectorAll('.gsec')].find(s => /Jouer/.test(s.textContent)); const gl = sec && sec.nextElementSibling;
  if (gl) gl.insertAdjacentHTML('beforeend', gi('📅', 'p', 'Jeux des matières générales', 'Dates, notions, pourcentages, anglais', "nav('ggames')") + gi('🃏', 'g', 'Cartes mémo par chapitre', 'Recto, verso : l\'essentiel de chaque chapitre', "nav('ccardhub')")); };
LV.trainhub = viewTrainHub;
const _vChapCards = viewChapter; viewChapter = function (m, id) { _vChapCards(m, id); if (!chapCards(id).length) return;
  const anchor = m.querySelector('.phead, h1, .chead'); const b = `<button class="btn ghost" style="margin:8px 0" onclick="nav('ccards','${id}')">🃏 Cartes mémo du chapitre (${chapCards(id).length})</button>`;
  const lsec = [...m.querySelectorAll('h2, .gsec')].find(x => /leçons/i.test(x.textContent)); if (lsec) lsec.insertAdjacentHTML('beforebegin', b); else if (anchor) anchor.insertAdjacentHTML('afterend', b); };
