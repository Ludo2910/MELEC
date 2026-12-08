// ==== Entrées des nouveaux outils dans les onglets ====
const _vTrainH2 = viewTrainHub; viewTrainHub = function (m) { _vTrainH2(m); const g = m.querySelector('.glist'); const h = glist('Apprendre en profondeur', [
  gi('🗣️', 'p', 'Explique-le', 'Explique une leçon avec tes mots, compare avec le cours', "nav('feyn')"), gi('❓', 'b', 'Questions « pourquoi »', 'Réponds en 2-3 phrases, puis réponse modèle', "nav('why')"),
  gi('📓', 'o', 'Mon carnet d\'erreurs', 'Pourquoi tu te trompes, et le rattrapage ciblé', "nav('errbook')"), gi('🎧', 'g', 'Mode audio', 'Les leçons lues à voix haute, questions à l\'oral', "nav('audio')")]);
  g ? ((g.previousElementSibling && g.previousElementSibling.classList.contains('gsec')) ? g.previousElementSibling : g).insertAdjacentHTML('beforebegin', h) : m.insertAdjacentHTML('beforeend', h); };
const _vPratH2 = viewPratique; viewPratique = function (m) { _vPratH2(m); const g = m.querySelector('.glist'); const h = glist('Le métier pour de vrai', [
  gi('🩺', 'o', 'Dépanneur virtuel', 'Trouve la panne avec le moins de mesures (E32)', "nav('depan')"), gi('🏠', 'g', 'Projet fil rouge : ma maison', 'Toute l\'installation, du besoin à la mise en service', "nav('fil')"),
  gi('📒', 'b', 'Mon carnet de stage', 'Ce que tu fais en entreprise, tes exemples pour l\'oral', "nav('pfmp')")]);
  g ? ((g.previousElementSibling && g.previousElementSibling.classList.contains('gsec')) ? g.previousElementSibling : g).insertAdjacentHTML('beforebegin', h) : m.insertAdjacentHTML('beforeend', h); };
const _vExamH2 = viewExamHub; viewExamHub = function (m) { _vExamH2(m); const g = m.querySelector('.glist'); const h = glist('Viser ta note', [
  gi('🗺️', 'g', 'Ma carte des compétences', 'Les 13 compétences du diplôme en vert, orange, rouge', "nav('comps')"), gi('🎯', 'o', 'Plan inverse vers ma note', 'Où gagner des points avec les coefficients', "nav('goal')")]);
  g ? ((g.previousElementSibling && g.previousElementSibling.classList.contains('gsec')) ? g.previousElementSibling : g).insertAdjacentHTML('beforebegin', h) : m.insertAdjacentHTML('beforeend', h); };
Object.assign(LV, { trainhub: viewTrainHub, pratique: viewPratique, examhub: viewExamHub });
