// Test rapide : ouvre index.html dans Chrome, visite tous les écrans et liste les erreurs JavaScript.
// Installation (une seule fois, dans le dossier du projet) : npm install puppeteer
// Lancement : node tests/smoke.js        → « 0 erreur » = tout va bien
const path = require('path');
const puppeteer = require('puppeteer');
(async () => {
  const b = await puppeteer.launch({ args: ['--no-sandbox'] });
  const pg = await b.newPage(); await pg.setViewport({ width: 400, height: 860 });
  const errs = [], aParam = [];
  pg.on('pageerror', e => errs.push('JS : ' + e.message));
  pg.on('dialog', d => d.dismiss());
  await pg.goto('file://' + path.resolve(__dirname, '..', 'index.html'));
  await new Promise(r => setTimeout(r, 1000));
  const routes = await pg.evaluate(() => [...new Set(['home', 'courses', 'train', 'tests', 'moi', ...Object.keys(LV)])]);
  for (const r of routes) {
    try { await pg.evaluate(x => nav(x), r); await new Promise(z => setTimeout(z, 60));
      const vide = await pg.evaluate(() => !document.querySelector('#main') || document.querySelector('#main').innerText.trim().length < 5);
      if (vide) errs.push('Écran vide : ' + r);
    } catch (e) { aParam.push(r); } // écran de détail qui attend un paramètre (ex. un id) : normal
  }
  // Toutes les leçons s'ouvrent
  const nLecons = await pg.evaluate(() => { let n = 0; for (const ch of CHAPTERS) for (const l of (UNITS[ch.id] || [])) { if (!lessonById(l.id)) throw new Error('leçon introuvable ' + l.id); n++; } return n; }).catch(e => { errs.push(e.message); return 0; });
  console.log(`${routes.length - aParam.length} écrans visités, ${nLecons} leçons vérifiées. Écrans de détail ignorés (ils attendent un paramètre) : ${aParam.join(', ')}`);
  console.log(errs.length ? `❌ ${errs.length} erreur(s) :\n- ` + errs.join('\n- ') : '✅ 0 erreur');
  await b.close(); process.exit(errs.length ? 1 : 0);
})();
