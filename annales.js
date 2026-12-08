// ==== VRAIS SUJETS D'EXAMEN : liens vérifiés (novembre 2026) ====
const ANNALES = [
 { g: '⚡ Domaine professionnel : E2 « Préparation des opérations » (3 h, coef. 3)', note: 'Les sujets jusqu\'en 2025 viennent de l\'ancien diplôme, mais l\'E2 garde le même format (dossier sujet + dossier technique, 3 h). Ils restent le meilleur entraînement.', l: [
   ['E2 2025 · Maison de santé (sujet)', 'https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/18483/18483-25-bcp-mee-u2-meag2-sujet-1.pdf', 'éduscol STI · officiel'],
   ['E2 2025 · Maison de santé (corrigé)', 'https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/18483/18483-25-bcp-mee-u2-meag2c-corrige-1.pdf', 'éduscol STI · officiel'],
   ['E2 2025 · Entrepôt bio (sujet)', 'https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/19017/19017-25-bcp-mee-u2-nc1-sujet-v1.pdf', 'éduscol STI · officiel'],
   ['E2 2025 · Entrepôt bio (dossier technique)', 'https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/concours-examens/19017/19017-25-bcp-mee-u2-nc1-dtr.pdf', 'éduscol STI · officiel'],
   ['E2 2019 (sujet)', 'https://bnseep.eduscol.education.fr/ressources/examens/sujets/19/400/2551000/E2/U2_SUJET.pdf', 'Base nationale des sujets · officiel'],
   ['Tous les sujets d\'examen et de concours STI', 'https://sti.eduscol.education.fr/concours_examens', 'éduscol STI · cherche « MELEC »'],
   ['Concours général des métiers MELEC 2026', 'https://sti.eduscol.education.fr/concours_examens/concours-general-des-metiers-melec-2026', 'éduscol STI · pour aller plus loin']] },
 { g: '📖 Français (3 h)', l: [
   ['Sujets 2025 et corrigés (plusieurs académies)', 'https://ent2d.ac-bordeaux.fr/disciplines/lettres-histoire/?p=38', 'académie de Bordeaux'],
   ['Sujet corrigé 2025', 'https://www.letudiant.fr/bac/corriges-du-bac/article/sujets-corriges-bac-pro-2025-epreuve-de-francais.html', 'L\'Etudiant · corrigé non officiel']] },
 { g: '🌍 Histoire-géographie-EMC (2 h 30)', l: [
   ['Sujet 2025 (métropole)', 'https://lettres-histoire.ac-versailles.fr/IMG/pdf/25-bcp-fhg-hgemc-po1-sujet.pdf', 'académie de Versailles'],
   ['Corrigé 2025 (métropole)', 'https://lettres-histoire.ac-versailles.fr/IMG/pdf/25-bcp-fhg-hgemc-po1c-corrige.pdf', 'académie de Versailles'],
   ['Sujet 2025 (La Réunion)', 'https://www.education.gouv.fr/media/227171/download', 'ministère de l\'Éducation nationale'],
   ['Tableau des sujets par thème', 'https://lettres-histoire-geographie.enseigne.ac-lyon.fr/spip/spip.php?article521', 'académie de Lyon']] },
 { g: '🩺 PSE et 💼 économie-gestion (2 h chacune)', l: [
   ['PSE 2025 : sujet corrigé', 'https://www.letudiant.fr/bac/corriges-du-bac/article/sujets-corriges-du-bac-pro-2025-epreuve-de-prevention-sante-et-environnement-pse.html', 'L\'Etudiant · corrigé non officiel'],
   ['Économie-gestion 2025 : sujet corrigé', 'https://www.letudiant.fr/bac/corriges-du-bac/article/sujets-corriges-du-bac-pro-2025-epreuve-deconomie-gestion.html', 'L\'Etudiant · corrigé non officiel'],
   ['Tous les sujets 2026 (bac pro)', 'https://www.letudiant.fr/bac/corriges-du-bac/article/sujets-corriges-du-bac-pro-2026.html', 'L\'Etudiant']] },
];
function viewAnnales(m) {
  m.innerHTML = `<button class="back" onclick="nav('examhub')">‹ Examen</button>${phead('Vrais sujets d\'examen', 'Des sujets tombés au bac, sur les sites officiels (éduscol, académies) ou corrigés par la presse.')}
   <div class="card"><b>La méthode</b><ol class="small" style="margin:6px 0 0;padding-left:18px"><li>Ouvre le sujet (et imprime-le si tu peux).</li><li>Rédige sur papier, chronomètre en main.</li><li>Photographie le sujet puis ta copie : Claude corrige.</li><li>Compare ensuite avec le corrigé officiel quand il existe.</li></ol>
   <button class="btn" style="width:100%;margin-top:10px" onclick="nav('photo','free')">📷 Faire corriger ma copie</button></div>` +
   ANNALES.map(a => `<div class="gsec">${a.g}</div>${a.note ? `<p class="small" style="margin:0 4px 6px">${a.note}</p>` : ''}<div class="glist">${a.l.map(([t, u, s]) => `<a class="gi" style="text-decoration:none;color:inherit" href="${u}" target="_blank" rel="noopener"><span class="gic" style="--ic:${/officiel|académie|ministère/.test(s) ? '#16a34a' : '#64748b'}">${/officiel|académie|ministère/.test(s) ? '🏛️' : '📰'}</span><span class="gtx"><b>${esc(t)}</b><span>${esc(s)}</span></span><span class="gend">↗</span></a>`).join('')}</div>`).join('') +
   `<p class="gnote">🏛️ = source officielle · 📰 = site de presse. Liens vérifiés en novembre 2026 : si l'un ne s'ouvre plus, cherche le titre du sujet sur le site indiqué.</p>`; }
Object.assign(LV, { annales: viewAnnales }); TABOF.annales = 'examhub';
const _viewExamHubAn = viewExamHub; viewExamHub = function (m) { _viewExamHubAn(m); const ph = [...m.querySelectorAll('.gi')].find(x => /Corriger ma copie/.test(x.textContent)); const html = gi('🏛️', 'g', 'Vrais sujets d\'examen', 'Sujets officiels E2, français, HG, PSE, éco-gestion', "nav('annales')");
  if (ph) ph.insertAdjacentHTML('afterend', html); };
LV.examhub = viewExamHub;
