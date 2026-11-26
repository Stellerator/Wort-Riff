// Freundschaften zwischen den Tieren.   node tests/freunde.js
const { oeffne } = require('./fahrer');
let ok = 0, bad = 0;
const check = (n, c, e) => { if (c) ok++; else { bad++; console.log('FEHLER:', n, e === undefined ? '' : JSON.stringify(e)); } };

(async () => {
  const t = await oeffne({ heute: '2026-10-19', ansicht: 'quer' });
  const ev = s => t.page.evaluate(s);
  await ev(`(() => { neuerNutzer('Mia', 'finn'); const u = cur(); ['finn', 'mimo', 'nixi'].forEach(i => { u.owned[i] = { n: 1, stern: 1, ts: 1, neu: false }; }); window.__id = {};
    [['fig', 'finn', 30, 60], ['fig', 'mimo', 75, 62], ['fig', 'nixi', 38, 62]].forEach(([k, r, x, y]) => { const it = riffSetze(k, r); it.x = x; it.y = y; window.__id[r] = it.id; }); sichere(); gehe('riff'); })()`);
  await t.warte(900);

  check('Am Anfang: keine Freundschaft', (await ev(`freundeVon(cur(), 'finn').length`)) === 0);
  await ev(`for (let i = 0; i < 4; i++) freundschaftPlus(cur(), 'finn', 'mimo', 'kuscheln');`);
  check('Nach 4× Kuscheln (12 Punkte): Freunde, Abzeichen „Erste Freundschaft“', (await ev(`freundeVon(cur(), 'finn')[0].stufe === 1 && !!cur().badges.freunde1`)) === true);
  check('Meldung „… sind jetzt Freunde.“', /sind jetzt Freunde/.test(await ev(`document.querySelector('#toasts') ? document.querySelector('#toasts').textContent : document.body.textContent`)));
  await ev(`for (let i = 0; i < 5; i++) freundschaftPlus(cur(), 'mimo', 'finn', 'kuscheln');`);
  check('Nach 27 Punkten: beste Freunde, Abzeichen „Beste Freunde“ (Reihenfolge egal)', (await ev(`besterFreund(cur(), 'finn') === 'mimo' && besterFreund(cur(), 'mimo') === 'finn' && !!cur().badges.beste1`)) === true);
  check('Punkte je Erlebnis: Kuscheln 3, Tanzen 2, Rennen/Fangen/Folgen 1', (await ev(`FREUNDSCHAFT.punkte.kuscheln === 3 && FREUNDSCHAFT.punkte.tanzen === 2 && FREUNDSCHAFT.punkte.rennen === 1`)) === true);

  // Partnerwahl: der beste Freund wirkt näher als ein Nachbar
  const partner = await ev(`(() => { const u = cur(), it = u.riff.items.find(i => i.id === __id.finn), a = LEBEN.ag.get(__id.finn), G = riffGrenzen(riffWelt(u)), p = riffSicht(it), k = RIFF.v / RIFF.u, frei = [];
    LEBEN.ag.forEach((o, id2) => { if (id2 === it.id) return; const oi = u.riff.items.find(i => i.id === id2); const q = riffSicht(oi); frei.push({ o, oi, dd: Math.hypot(q.x - p.x, (q.y - p.y) * k) }); });
    frei.sort((x, y) => (x.dd - freundBonus(u, it.ref, x.oi.ref)) - (y.dd - freundBonus(u, it.ref, y.oi.ref)));
    return frei[0].oi.ref; })()`);
  check('Partnerwahl: Finn wählt die beste Freundin Mimo, obwohl Nixi näher ist', partner === 'mimo', partner);
  const zahlen = await ev(`(() => { window.__r0 = rand; rand = () => 0.01; const opts = []; const u = cur(), it = u.riff.items.find(i => i.id === __id.finn), a = LEBEN.ag.get(__id.finn); const frei = [{ o: LEBEN.ag.get(__id.mimo), oi: u.riff.items.find(i => i.id === __id.mimo), dd: 40 }]; lebenAktivitaet2(a, it, u, riffGrenzen(riffWelt(u)), riffSicht(it), frei, opts); rand = window.__r0; return opts.filter(o => o[1] === 'kuscheln').length; })()`);
  check('Beste Freunde kuscheln öfter (zusätzliche Kuschel-Chance)', zahlen === 2, zahlen);

  // Album
  await ev(`gehe('album'); AKT.figDetail({ dataset: { v: 'finn' } })`); await t.warte(300);
  check('Album: „Beste Freunde: Mimo“ bei Finn', /Beste Freunde:\s*Mimo/.test(await ev(`document.querySelector('.freundzeile').textContent`)));
  await t.bild('f5-album');
  await ev(`schliesseBlatt(); gehe('riff')`); await t.warte(600);

  // Gruß erzählt vom besten Freund
  await ev(`window.__r0 = rand; rand = () => 0.1; lebenGruss(cur().riff.items.find(i => i.id === __id.finn)); rand = window.__r0;`);
  check('Antippen: „Mimo ist mein bester Freund!“', /Mimo ist mein bester Freund/.test(await ev(`(document.querySelector('#rede') || {}).textContent || ''`)));

  // Nachts nebeneinander schlafen
  await ev(`cur().riff.zeit = 'nacht'; sichere(); gehe('riff');`); await t.warte(900);
  const ziel = await ev(`(() => { const a = LEBEN.ag.get(__id.finn), m = cur().riff.items.find(i => i.id === __id.mimo); return { x: a.ziel ? a.ziel.x : null, mx: m.x, modus: a.modus, danach: a.danach }; })()`);
  check('Nachts schläft Finn neben Mimo (Ziel 8 Einheiten neben ihrem Platz)', ziel.x !== null && Math.abs(Math.abs(ziel.x - ziel.mx) - 8) < 0.6 && (ziel.danach === 'schlafen' || ziel.modus === 'schlafen'), ziel);

  // Punkte durch echte Erlebnisse
  await ev(`cur().riff.zeit = 'tag'; cur().freundschaft = {}; sichere(); gehe('riff');`); await t.warte(900);
  await ev(`(() => { const u = cur(), id = __id.finn, it = u.riff.items.find(i => i.id === id), a = LEBEN.ag.get(id), G = riffGrenzen(riffWelt(u)), p = riffSicht(it), frei = [{ o: LEBEN.ag.get(__id.nixi), oi: u.riff.items.find(i => i.id === __id.nixi), dd: 8 }, { o: LEBEN.ag.get(__id.mimo), oi: u.riff.items.find(i => i.id === __id.mimo), dd: 40 }]; lebenStarte2('tanzen', a, it, G, p, frei, 1); })()`);
  check('Tanzparty gibt allen Paaren je 2 Punkte', (await ev(`[freundPunkte(cur(), 'finn', 'nixi'), freundPunkte(cur(), 'finn', 'mimo'), freundPunkte(cur(), 'mimo', 'nixi')].join()`)) === '2,2,2');
  check('Gespeichert im Lernstand', (await ev(`Object.keys(cur().freundschaft).length`)) === 3);

  check('Keine Konsolenfehler', t.fehler.length === 0, t.fehler);
  console.log(`Freundschaften: ${ok} Prüfungen bestanden, ${bad} Fehler`);
  await t.ende();
  process.exit(bad ? 1 : 0);
})().catch(e => { console.log('Abbruch:', e.message); process.exit(1); });
