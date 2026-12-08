// ==== B · LES BASES AVANT TOUT + PRÉREQUIS + « CE QUE TU DOIS RETENIR » ====
SV.atom = `<svg viewBox="0 0 320 160" class="ill"><circle cx="90" cy="80" r="16" class="ye st"/><text x="90" y="85" text-anchor="middle" class="t">+</text><ellipse cx="90" cy="80" rx="60" ry="24" class="st" style="fill:none"/><ellipse cx="90" cy="80" rx="60" ry="24" class="st" style="fill:none" transform="rotate(60 90 80)"/><circle cx="150" cy="80" r="6" class="bl"/><circle cx="60" cy="38" r="6" class="bl"/><text x="90" y="150" text-anchor="middle" class="s">noyau + électrons (bleus)</text>
 <path d="M190 80 H310" style="stroke:#d98b3a;stroke-width:22;stroke-linecap:round"/>${[0, 1, 2, 3, 4].map(k => `<circle cx="${205 + k * 24}" cy="80" r="5" class="bl"/>`).join('')}<path d="M215 50 h70" class="st"/><path d="M278 44 l8 6 -8 6" class="st" style="fill:none"/><text x="250" y="40" text-anchor="middle" class="s">les électrons avancent</text><text x="250" y="120" text-anchor="middle" class="s">dans le cuivre = courant</text></svg>`;
SV.basesch = `<svg viewBox="0 0 320 200" class="ill"><path d="M40 30 H120 M160 30 H260 V120 H40 V30" class="w"/><circle cx="40" cy="75" r="16" class="wh st"/><text x="40" y="80" text-anchor="middle" class="t">~</text><text x="64" y="80" class="s">source</text><path d="M120 30 L152 16" class="st" style="stroke-width:3"/><circle cx="120" cy="30" r="3" class="bk"/><circle cx="160" cy="30" r="3" class="bk"/><text x="140" y="52" text-anchor="middle" class="s">interrupteur</text><circle cx="260" cy="75" r="15" class="wh st"/><path d="M249 64 L271 86 M271 64 L249 86" class="st"/><text x="236" y="80" text-anchor="end" class="s">lampe</text>
 <path d="M20 134 H300" class="dash"/><path d="M30 178 H110 M70 162 V198" class="w"/><circle cx="70" cy="178" r="5" class="bk"/><text x="70" y="154" text-anchor="middle" class="s" dx="40">✅ point = reliés</text><path d="M190 178 H270 M230 162 V198" class="w"/><text x="230" y="154" text-anchor="middle" class="s" dx="30">❌ sans point = pas reliés</text></svg>`;
SV.balance = `<svg viewBox="0 0 320 150" class="ill"><path d="M160 30 V120 M110 120 H210" class="st" style="stroke-width:4"/><path d="M60 50 H260" class="st" style="stroke-width:4"/><path d="M60 50 L35 90 H85 Z M260 50 L235 90 H285 Z" class="f2 st"/><text x="60" y="84" text-anchor="middle" class="t">U</text><text x="260" y="84" text-anchor="middle" class="t">R × I</text><text x="160" y="145" text-anchor="middle" class="s">ce que tu fais d'un côté, tu le fais de l'autre</text></svg>`;

(() => { const at = CHAPTERS.findIndex(c => c.id === 'c1'); const c = { id: 'b0', pole: 'P1', title: 'Les bases avant tout', mins: 20, comp: '', quiz: [], html: '' };
UNITS.b0 = [
 L('b0a', 'C\'est quoi, l\'électricité ?', [
  { k: 'idea', e: '⚛️', h: 'Tout est fait d\'atomes', p: 'Toute matière est faite de minuscules <b>atomes</b>. Autour de leur noyau tournent des particules encore plus petites : les <b>électrons</b>.', svg: 'atom' },
  { k: 'idea', e: '🏃', h: 'Le courant, ce sont des électrons qui avancent', p: 'Dans un métal comme le <b>cuivre</b>, certains électrons peuvent passer d\'un atome à l\'autre. Quand on les pousse tous dans le même sens, ça fait un <b>courant électrique</b>.', ana: 'Comme des billes dans un tuyau rempli : si tu en pousses une à un bout, une autre sort tout de suite à l\'autre bout. C\'est pour ça que la lampe s\'allume instantanément.' },
  { k: 'key', h: 'Conducteur ou isolant ?', f: 'Conducteur : cuivre, aluminium, eau salée, corps humain · Isolant : plastique, caoutchouc, verre, air sec', p: 'Les fils sont en <b>cuivre</b> (conducteur) entouré de <b>plastique</b> (isolant) : le courant reste dans le cuivre, et on peut toucher le fil sans danger.' },
  { k: 'trap', h: 'Le corps humain conduit', p: 'C\'est pour ça que l\'électricité est dangereuse : si tu touches un fil sous tension, le courant peut passer à travers toi pour aller vers la terre.' },
  { k: 'q', q: 'Le courant électrique, c\'est :', o: ['des électrons qui se déplacent dans le même sens', 'de l\'eau dans les fils', 'de la chaleur', 'de la lumière'], a: 0, e: 'Des électrons poussés dans le même sens dans un conducteur.', w: [null, 'Il n\'y a pas d\'eau : c\'est seulement une comparaison pour comprendre.', 'La chaleur peut être un effet du courant (effet Joule), mais ce n\'est pas le courant.', 'La lumière est produite par une lampe grâce au courant.'] },
  { k: 'tf', q: 'Le plastique autour du fil de cuivre sert à laisser passer le courant.', a: false, e: 'Faux : le plastique est un isolant, il empêche le courant de sortir du cuivre.' },
 ]),
 L('b0b', 'Phase, neutre et terre : les 3 fils de la prise', [
  { k: 'idea', e: '🔌', h: 'Trois fils, trois rôles', p: 'Une prise reçoit 3 fils :<br>• la <b>phase</b> (L) : elle amène la tension, c\'est le fil dangereux ;<br>• le <b>neutre</b> (N, bleu) : il ramène le courant ;<br>• la <b>terre</b> (PE, vert-jaune) : elle protège les personnes en cas de défaut.', svg: 'socket', ana: 'Un circuit d\'eau : la phase est le tuyau qui arrive sous pression, le neutre celui qui repart. La terre, c\'est la soupape de sécurité qui évacue l\'eau si un tuyau fuit.' },
  { k: 'key', h: 'Les couleurs', f: 'vert-jaune = terre · bleu = neutre · marron, noir, gris, rouge… = phase', p: 'Le vert-jaune et le bleu ne servent <b>jamais</b> à autre chose.' },
  { k: 'idea', e: '🛡️', h: 'À quoi sert la terre ?', p: 'Si un fil de phase touche la carcasse métallique d\'un lave-linge, la carcasse devient dangereuse. Grâce au fil de terre, le courant de fuite part dans le sol, et le <b>différentiel</b> détecte la fuite et coupe.' },
  { k: 'q', q: 'Le fil bleu est :', o: ['le neutre', 'la phase', 'la terre', 'n\'importe quel fil'], a: 0, e: 'Bleu = neutre, toujours.', w: [null, 'La phase est marron, noire, grise ou rouge, jamais bleue.', 'La terre est toujours vert-jaune.', 'Non : les couleurs sont normalisées pour la sécurité.'] },
  { k: 'match', q: 'Associe chaque fil à son rôle', p: [['Phase', 'amène la tension'], ['Neutre', 'ramène le courant'], ['Terre', 'protège les personnes']], e: 'Phase = aller, neutre = retour, terre = sécurité.' },
 ]),
 L('b0c', 'Lire une formule', [
  { k: 'idea', e: '🔤', h: 'Chaque lettre a un sens', p: 'Une formule est une phrase écrite en raccourci. Dans <b>P = U × I</b>, chaque lettre remplace une grandeur : P la puissance, U la tension, I le courant.' },
  { k: 'key', h: 'Les lettres et leurs unités', f: 'U → volt (V) · I → ampère (A) · R → ohm (Ω) · P → watt (W) · W → wattheure (Wh) · t → heure (h) ou seconde (s)', p: 'Ne confonds pas la <b>lettre</b> de la grandeur et le <b>symbole</b> de l\'unité : U se mesure en V, P se mesure en W.' },
  { k: 'ex', h: 'Lire une formule à voix haute', d: '<b>P = U × I</b>', st: ['On lit : « P égale U fois I ».', 'On traduit : « la puissance est égale à la tension multipliée par le courant ».', 'On applique : avec U = 230 V et I = 2 A, P = 230 × 2 = <b>460 W</b>.'] },
  { k: 'q', q: 'Dans P = U × I, la lettre U représente :', o: ['la tension, en volts', 'le courant, en ampères', 'la puissance, en watts', 'une unité'], a: 0, e: 'U = tension (V).', w: [null, 'Le courant, c\'est I.', 'La puissance, c\'est P.', 'U est une grandeur, son unité est le volt.'] },
  { k: 'tf', q: 'Le « W » de « 2 000 W » est une unité (le watt).', a: true, e: 'Vrai : W (watt) est l\'unité de la puissance.' },
 ]),
 L('b0d', 'La règle de trois', [
  { k: 'idea', e: '🛒', h: 'Proportionnel = « tout augmente pareil »', p: 'Si 1 mètre de câble coûte 2 €, alors 2 mètres coûtent 4 €, 10 mètres coûtent 20 €. Quand une quantité double, l\'autre double aussi : c\'est la <b>proportionnalité</b>.', ana: 'Comme les ingrédients d\'une recette : pour 2 fois plus de crêpes, il faut 2 fois plus de farine.' },
  { k: 'key', h: 'La méthode', f: 'Ramener à 1, puis multiplier', p: 'Exemple : 3 m coûtent 2,40 €. Pour 1 m : 2,40 ÷ 3 = 0,80 €. Pour 10 m : 0,80 × 10 = 8 €.' },
  { k: 'ex', h: 'Exemple de chantier', d: 'Il faut <b>4 h</b> pour câbler <b>2 chambres</b>. Combien pour <b>5 chambres</b> ?', st: ['Pour 1 chambre : 4 ÷ 2 = 2 h', 'Pour 5 chambres : 2 × 5 = <b>10 h</b>'] },
  { k: 'n', q: '5 m de gaine coûtent <b>3 €</b>. Prix de <b>20 m</b> ?', a: 12, u: '€', e: '1 m = 3 ÷ 5 = 0,60 € ; 20 m = 0,60 × 20 = <b>12 €</b>.' },
  { k: 'n', q: 'Une lampe consomme <b>0,5 kWh</b> en 10 h. Combien en <b>30 h</b> ?', a: 1.5, u: 'kWh', e: '1 h = 0,05 kWh ; 30 h = <b>1,5 kWh</b>.' },
 ]),
 L('b0e', 'Isoler une lettre dans une formule', [
  { k: 'idea', e: '⚖️', h: 'Une formule, c\'est une balance', p: 'Le signe « = » est comme une balance en équilibre. Ce que tu fais d\'un côté, tu dois le faire de l\'autre pour qu\'elle reste droite.', svg: 'balance' },
  { k: 'key', h: 'La règle', f: 'Ce qui multiplie d\'un côté → divise de l\'autre', p: 'Dans U = R × I, pour avoir I tout seul, on divise les deux côtés par R : <b>I = U ÷ R</b>.' },
  { k: 'ex', h: 'Exemple guidé', d: 'On veut <b>I</b> à partir de <b>P = U × I</b>.', st: ['I est multiplié par U.', 'On divise les deux côtés par U : P ÷ U = I', 'Donc <b>I = P ÷ U</b>. Avec P = 2 300 W et U = 230 V : I = 10 A.'] },
  { k: 'q', q: 'À partir de U = R × I, on obtient R =', o: ['U ÷ I', 'U × I', 'I ÷ U', 'U − I'], a: 0, e: 'I multiplie R → on divise par I.', w: [null, 'Multiplier ne sert pas à isoler : on fait l\'opération inverse.', 'Attention à l\'ordre : c\'est U qu\'on divise.', 'On ne soustrait pas : il n\'y a pas de « + » dans la formule.'] },
  { k: 'q', q: 'À partir de W = P × t, on obtient t =', o: ['W ÷ P', 'P ÷ W', 'W × P', 'W − P'], a: 0, e: 't est multiplié par P → on divise W par P.' },
 ]),
 L('b0f', 'Grands et petits nombres, calculatrice', [
  { k: 'idea', e: '🔟', h: 'Les puissances de 10', p: '10³ = 1 000 (3 zéros). 10⁶ = 1 000 000. 10⁻³ = 0,001. Elles évitent d\'écrire plein de zéros.' },
  { k: 'key', h: 'Sur la calculatrice', f: 'touche ×10ˣ (ou EE / EXP) · 2,5 × 10³ = 2 500', p: 'Pour 0,030 A, on peut taper 30 × 10⁻³.' },
  { k: 'idea', e: '✂️', h: 'Arrondir', p: 'On garde un nombre de chiffres raisonnable : 13,0434… A → <b>13 A</b>. Pour choisir un appareil, on prend toujours la valeur <b>au-dessus</b> (un disjoncteur de 16 A pour 13 A).' },
  { k: 'q', q: '10³ vaut :', o: ['1 000', '30', '300', '10 000'], a: 0, e: '10 × 10 × 10 = 1 000.', w: [null, 'Ce n\'est pas 10 × 3 : c\'est 10 multiplié 3 fois par lui-même.', 'Non, 10³ = 10 × 10 × 10.', 'Ça, c\'est 10⁴.'] },
  { k: 'tf', q: 'Pour un besoin de 13 A, on choisit un disjoncteur de 10 A.', a: false, e: 'Faux : on prend le calibre juste au-dessus (16 A), sinon il couperait sans arrêt.' },
 ]),
 L('b0g', 'Lire un schéma : les bases', [
  { k: 'idea', e: '✏️', h: 'Un dessin avec des symboles', p: 'Un schéma électrique dessine chaque appareil avec un <b>symbole</b> normalisé, et chaque fil avec un trait. Un <b>point</b> sur un croisement veut dire que les fils sont reliés.', svg: 'basesch', ana: 'Comme un plan de métro : les stations (les appareils) sont des symboles, les lignes (les fils) les relient.' },
  { k: 'key', h: 'Les repères', f: 'Une lettre + un numéro : S1 (bouton), E1 (lampe), KM1 (contacteur)…', p: 'Touche un repère dans une leçon pour voir sa signification.' },
  { k: 'q', q: 'Deux fils qui se croisent SANS point sur le schéma sont :', o: ['non reliés', 'reliés', 'en court-circuit', 'coupés'], a: 0, e: 'Seul un point indique une connexion.' },
  { k: 'demo', lv: 'w1', h: 'Ton premier circuit', p: 'Regarde le circuit le plus simple : une source, un interrupteur, une lampe.' },
 ]),
];
CHAPTERS.splice(at < 0 ? 0 : at, 0, c); c.html = UNITS.b0.map(l => `<h3>${l.title}</h3>`).join(''); })();


(() => { const A = (id, ...x) => UNITS.b0.find(l => l.id === id).s.push(...x);
 A('b0a', { k: 'match', q: 'Conducteur ou isolant ?', p: [['Cuivre', 'conducteur'], ['Plastique', 'isolant'], ['Eau salée', 'conducteur']], e: 'Les métaux et l\'eau salée conduisent ; plastique, caoutchouc, verre et air sec isolent.' });
 A('b0b', { k: 'tf', q: 'Le fil de terre sert à faire fonctionner les appareils.', a: false, e: 'Faux : les appareils fonctionnent avec la phase et le neutre. La terre ne sert qu\'à la sécurité.' });
 A('b0c', { k: 'match', q: 'Associe chaque lettre à sa grandeur', p: [['U', 'tension'], ['I', 'courant'], ['P', 'puissance']], e: 'U tension, I courant, P puissance.' });
 A('b0d', { k: 'tf', q: 'Si 2 m de câble coûtent 4 €, alors 6 m coûtent 12 €.', a: true, e: 'Vrai : 1 m = 2 €, 6 m = 12 €.' });
 A('b0e', { k: 'tf', q: 'À partir de P = U × I, on obtient U = P ÷ I.', a: true, e: 'Vrai : I multiplie U, donc on divise P par I.' });
 A('b0f', { k: 'q', q: '0,03 s\'écrit aussi :', o: ['3 × 10⁻²', '3 × 10²', '30 × 10⁻¹', '0,3 × 10⁻³'], a: 0, e: '0,03 = 3 ÷ 100 = 3 × 10⁻².' });
 A('b0g', { k: 'tf', q: 'Sur un schéma, un point sur un croisement de fils veut dire qu\'ils sont reliés.', a: true, e: 'Vrai : le point = une connexion.' },
  { k: 'q', q: 'Sur un schéma, « E1 » désigne en général :', o: ['une lampe', 'un bouton', 'un moteur', 'un fusible'], a: 0, e: 'E = éclairage (lampe).', w: [null, 'Un bouton, c\'est S.', 'Un moteur, c\'est M.', 'Un fusible, c\'est F.'] });
})();

// ---------- prérequis de chaque chapitre ----------
const PREREQ = { c1: ['b0'], c2: ['c1'], c3: ['c2'], n6: ['c2'], c4: ['c1'], c5: ['c1'], c6: ['c4', 'c5'], n3: ['c6'], c7: ['c6'], n1: ['c1'], n2: ['n1', 'c7'], c8: ['c7', 'n1'], n4: ['c1', 'c8'], n5: ['c8'], c9: ['c8', 'b0'], c10: ['c3', 'c9'], c11: ['c2', 'c7'],
  c12: ['b0'], n8: ['c12'], c13: ['c9'], n7: ['c12'], n9: ['c12'], c14: ['c1', 'c4'], n10: ['c14'], c15: ['c4', 'c14'], c16: ['c1', 'n2'], n11: ['c8'], m2: ['m1'], m3: ['m2'], m4: ['c2'], pc1: ['c2'], pc2: ['c1'] };
function prereqHTML(id) { const pr = (PREREQ[id] || []).map(x => CHAPTERS.find(c => c.id === x)).filter(Boolean); if (!pr.length) return '';
  const ok = pr.every(c => chapDone(c.id));
  return `<div class="card prereq ${ok ? 'ok' : ''}"><b>🧱 Avant de commencer</b><p class="small">${ok ? 'Tu as tout ce qu\'il faut 👍' : 'Ce chapitre s\'appuie sur :'}</p>${pr.map(c => `<div class="row" onclick="nav('chapter','${c.id}')"><span>${chapDone(c.id) ? '✅' : '📘'} ${c.title}</span><span class="chev">›</span></div>`).join('')}</div>`; }
const _viewChapterB = viewChapter; viewChapter = function (m, id) { _viewChapterB(m, id); const h = m.querySelector('.chhead'); if (h) h.insertAdjacentHTML('afterend', prereqHTML(id)); };

// ---------- « Ce que tu dois retenir » en fin de leçon ----------
function retainPoints(l) { if (l.ret) return l.ret; const st = h => String(h || '').replace(/<br\s*\/?>/g, ' ').replace(/•/g, '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); const first = t => { const m = st(t).match(/^.*?[.!?](\s|$)/); return (m ? m[0] : st(t)).trim(); }; const pts = [];
  l.s.filter(s => s.k === 'key').forEach(s => pts.push(st(s.f) + (s.p && st(s.f).length < 40 ? ' — ' + first(s.p) : '')));
  l.s.filter(s => s.k === 'trap').forEach(s => pts.push('⚠️ ' + first(s.p)));
  if (pts.length < 3) l.s.filter(s => s.k === 'idea').forEach(s => { const f = first(s.p); if (f.length > 15) pts.push(f); });
  return [...new Set(pts)].slice(0, 3).map(x => x.length > 170 ? x.slice(0, 167) + '…' : x); }
const _mlEndB = mlEnd; mlEnd = function (m, f, c) { _mlEndB(m, f, c); if (f.ch.startsWith('_')) return; const box = m.querySelector('.endbox'); if (!box) return; const pts = retainPoints(f.l);
  const g = box.querySelector('.grid3'); if (g && pts.length) g.insertAdjacentHTML('afterend', `<div class="card retain"><b>📌 Ce que tu dois retenir</b>${pts.map(p => `<p>• ${esc(p)}</p>`).join('')}</div>`); };
(() => { const c = CHAPTERS.find(x => x.id === 'b0'); UNITS.b0.forEach(l => l.s.forEach(s => { if (s.k === 'q') c.quiz.push({ t: 'mcq', q: s.q, o: s.o, a: s.a, e: s.e }); if (s.k === 'tf') c.quiz.push({ t: 'mcq', q: 'Vrai ou faux ? ' + s.q, o: ['Vrai', 'Faux'], a: s.a ? 0 : 1, e: s.e }); })); })();
