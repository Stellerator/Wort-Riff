// Adventszeit im Riff und Freischalten im Laden.   node tests/advent.js
const { oeffne } = require('./fahrer');
let ok = 0, bad = 0;
const check = (n, c, e) => { if (c) ok++; else { bad++; console.log('FEHLER:', n, e === undefined ? '' : JSON.stringify(e)); } };
const aufbau = `(() => { neuerNutzer('Mia', 'finn'); const u = cur(); u.perlen = 100; u.funken = 0; ['finn', 'mimo'].forEach(i => { u.owned[i] = { n: 1, stern: 1, ts: 1, neu: false }; });
  [['fig', 'finn', 30, 60], ['fig', 'mimo', 70, 64]].forEach(([k, r, x, y]) => { const it = riffSetze(k, r); it.x = x; it.y = y; }); sichere(); })()`;

(async () => {
  // ---------- Kalenderrechnung ----------
  let t = await oeffne({ heute: '2026-11-20', ansicht: 'quer' });
  let ev = s => t.page.evaluate(s);
  const tage = await ev(`['2026-11-28', '2026-11-29', '2026-12-05', '2026-12-06', '2026-12-13', '2026-12-20', '2026-12-24', '2026-12-31', '2027-01-06', '2027-01-07'].map(d => { const a = adventDaten(d); return [a.an ? 1 : 0, a.kerzen, a.tag].join('/'); }).join(' ')`);
  check('Kalender 2026: 1. Advent 29.11., 4. Advent 20.12., Ende 6.1.', tage === '0/0/0 1/1/0 1/1/5 1/2/6 1/3/13 1/4/20 1/4/24 1/4/0 1/4/0 0/0/0', tage);

  // ---------- Vor der Adventszeit: nichts ----------
  await ev(aufbau); await ev(`gehe('riff')`); await t.warte(1200);
  check('Vor dem 1. Advent: kein Baum, keine Mützen, kein Leuchtplankton', (await ev(`!cur().riff.items.some(i => i.ref === 'weihnachtsbaum') && !document.querySelector('#buehne.advent') && getComputedStyle(document.querySelector('.ritem.fig .muetze')).display === 'none'`)) === true);
  await ev(`AKT.laden()`); await t.warte(300);
  check('Laden ohne Lerntage: 19 Stücke frei, das nächste als Schatten', (await ev(`document.querySelectorAll('.laden .ladenkachel:not(.gesperrt)').length === 19 && document.querySelectorAll('.laden .ladenkachel.gesperrt').length === 1 && /3 weiteren Lerntagen/.test(document.querySelector('.ladenkachel.gesperrt').textContent)`)) === true);
  check('Saison-Stücke stehen nie im Laden', (await ev(`!document.querySelector('.laden').textContent.includes('Geschenkestapel') && !document.querySelector('.laden').textContent.includes('Weihnachtsbaum')`)) === true);
  await ev(`schliesseBlatt()`);
  check('Freischalten: nach 3 Lerntagen (mit je 5 Antworten) kommt das Steinmännchen', (await ev(`(() => { const u = cur(); for (let i = 1; i <= 3; i++) u.tage[addTage(heute(), -i)] = { n: 6, ok: 5 }; u.tage[addTage(heute(), -9)] = { n: 2, ok: 2 }; return freischaltPruefen(u).join(); })()`)) === 'steinturm');
  check('… und wird nur einmal gemeldet', (await ev(`freischaltPruefen(cur()).length`)) === 0);
  await ev(`AKT.laden()`); await t.warte(300);
  check('Laden: Steinmännchen mit NEU, das nächste Stück (Seeigel) als Schatten', (await ev(`(() => { const k = Array.from(document.querySelectorAll('.laden .ladenkachel')).find(e => e.textContent.includes('Steinmännchen')); return !!k && !!k.querySelector('.neuband') && document.querySelectorAll('.laden .ladenkachel:not(.gesperrt)').length === 20; })()`)) === true);
  await ev(`cur().perlen = 999; AKT.kaufen({ dataset: { v: 'steinturm' } })`); await t.warte(300);
  check('Nach dem Kauf verschwindet NEU', (await ev(`!(cur().ladenNeu || {}).steinturm`)) === true);
  check('Nach 30 Lerntagen sind alle zehn neuen Stücke frei', (await ev(`(() => { const u = cur(); for (let i = 1; i <= 30; i++) u.tage[addTage(heute(), -i)] = { n: 6, ok: 5 }; freischaltPruefen(u); return FREISCHALT.every(id => dekoOffen(u, id)); })()`)) === true);
  await t.ende();

  // ---------- Adventszeit: Baum, Kranz, Mützen, Schnee, Kalender ----------
  t = await oeffne({ heute: '2026-12-07', ansicht: 'quer' });
  ev = s => t.page.evaluate(s);
  await ev(aufbau); await ev(`gehe('riff')`);
  check('Erster Besuch im Advent: die Freunde stellen den Baum auf', await (async () => { for (let i = 0; i < 30; i++) { if (await ev(`!!document.querySelector('.ritem.d-weihnachtsbaum.aufbau')`)) return true; await t.warte(100); } return false; })());
  check('Baum steht im Riff, Adventskranz liegt im Lager', (await ev(`cur().riff.items.some(i => i.ref === 'weihnachtsbaum') && cur().deko.adventskranz === 1 && adventStand(cur(), 2026).baum`)) === true);
  await t.warte(2500);
  await t.bild('a4-baum');
  check('Riff in Adventsstimmung (zweiter Advent: zwei Kerzen)', (await ev(`!!document.querySelector('#buehne.advent.kerzen-2')`)) === true);
  check('Die Freunde tragen Weihnachtsmützen', (await ev(`getComputedStyle(document.querySelector('.ritem.fig .muetze')).display`)) !== 'none');
  check('Festliches Leuchtplankton treibt durchs Wasser (kein Schnee unter Wasser)', (await ev(`document.querySelectorAll('#teile .t-festlicht').length >= 1 && !document.querySelector('#teile .t-schnee')`)) === true);
  check('Baum blinkt: Lichter und Stern bewegt', (await ev(`getComputedStyle(document.querySelector('.d-weihnachtsbaum .licht')).animationName === 'lichtFunkeln'`)) === true);
  await ev(`(() => { const it = riffSetze('deko', 'adventskranz'); it.x = 25; it.y = 94; sichere(); render(); })()`); await t.warte(600);
  check('Adventskranz: zwei Leuchtperlen leuchten, zwei nicht (keine Flammen unter Wasser)', (await ev(`(() => { const k = document.querySelector('.d-adventskranz'), d = c => getComputedStyle(k.querySelector('.' + c)).display; return d('f1') !== 'none' && d('f2') !== 'none' && d('f3') === 'none' && d('f4') === 'none'; })()`)) === true);
  check('Kein zweiter Baum beim nächsten Besuch', (await ev(`(() => { render(); return cur().riff.items.filter(i => i.ref === 'weihnachtsbaum').length; })()`)) === 1);
  await t.warte(400);
  check('Adventskalender: Geschenk unter dem Baum (Türchen 1, sieben offen)', (await ev(`(() => { const g = document.querySelector('.adventsgeschenk'); return !!g && g.querySelector('b').textContent === '1' && g.querySelector('i').textContent === '7'; })()`)) === true);
  const p0 = await ev('cur().perlen');
  await t.page.click('.adventsgeschenk'); await t.warte(400);
  check('Türchen 1: zwei Perlen', !!(await t.page.$('.adventblatt')) && (await ev('cur().perlen')) === p0 + 2 && (await ev('!!cur().badges.advent1')) === true);
  await t.bild('a4-tuer');
  await ev(`schliesseBlatt()`); await t.warte(300);
  for (let i = 0; i < 5; i++) { await ev(`AKT.adventTuer(); schliesseBlatt();`); await t.warte(150); }
  check('Türchen 2–6 geöffnet: Perlen und Funken, am 6. der Geschenkestapel', (await ev(`(() => { const u = cur(), st = adventStand(u, 2026); return [1, 2, 3, 4, 5, 6].every(i => st.tuer[i]) && u.deko.geschenke === 1 && u.funken === 2; })()`)) === true);
  await ev(`AKT.adventTuer(); schliesseBlatt();`); await t.warte(400);
  check('Alle Türchen bis heute offen: kein Geschenk mehr im Riff', !(await t.page.$('.adventsgeschenk')));
  check('Saison-Stücke gemocht (jedes von mindestens einem Freund)', (await ev(`['weihnachtsbaum', 'adventskranz', 'geschenke', 'zuckerstange', 'glitzerkugel'].every(d => lieblingBei(d).length >= 1)`)) === true);
  check('Keine Konsolenfehler (Advent)', t.fehler.length === 0, t.fehler);
  await t.ende();

  // ---------- Heiligabend und Januar ----------
  t = await oeffne({ heute: '2026-12-24', ansicht: 'quer' });
  ev = s => t.page.evaluate(s);
  await ev(aufbau); await ev(`(() => { const st = adventStand(cur(), 2026); st.baum = true; for (let i = 1; i <= 23; i++) st.tuer[i] = true; gehe('riff'); })()`); await t.warte(800);
  const s0 = await ev('cur().muscheln.schatz');
  await ev(`AKT.adventTuer()`); await t.warte(300);
  check('24. Dezember: Schatzmuschel und „Frohe Weihnachten!“', (await ev('cur().muscheln.schatz')) === s0 + 1 && /Frohe Weihnachten/.test(await ev(`document.querySelector('.adventblatt h2').textContent`)));
  await t.bild('a4-heiligabend');
  await t.ende();
  t = await oeffne({ heute: '2027-01-03', ansicht: 'quer' });
  ev = s => t.page.evaluate(s);
  await ev(aufbau); await ev(`(() => { const st = adventStand(cur(), 2026); st.baum = true; st.tuer[1] = true; gehe('riff'); })()`); await t.warte(800);
  check('Im Januar lassen sich verpasste Türchen noch öffnen', (await ev(`document.querySelector('.adventsgeschenk b').textContent`)) === '2');
  await t.ende();

  console.log(`Advent und Laden: ${ok} Prüfungen bestanden, ${bad} Fehler`);
  process.exit(bad ? 1 : 0);
})().catch(e => { console.log('Abbruch:', e.message); process.exit(1); });
