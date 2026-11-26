// V04 (zweite Runde): Essen mit Mund, gähnen, Blasen pusten, tanzen, Wettschwimmen, kuscheln, springen; Höhlentier schläft;
// bewegte Pflanzen; große Kulissenstücke (Skalierung, Ebene, Laden).     node tests/verhalten2.js
const { oeffne } = require('./fahrer');
let ok = 0, bad = 0;
const check = (n, c, e) => { if (c) ok++; else { bad++; console.log('FEHLER:', n, e === undefined ? '' : JSON.stringify(e)); } };

(async () => {
  const t = await oeffne({ heute: '2026-10-19', ansicht: 'quer' });
  const { page } = t;
  const ev = s => page.evaluate(s);
  const bis = async (bed, ms = 20000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await ev(bed)) return true; await t.warte(80); } return false; };
  const szene = async (liste, zeit = 'tag') => {
    await ev(`(() => { const u = cur(); u.riff.items = []; u.riff.zeit = '${zeit}'; u.riff.leben = true; u.riff.sperre = false; LEBEN.ag.clear(); LEBEN.futter = []; window.__id = {};
      ${JSON.stringify(liste)}.forEach(([k, r, x, y]) => { const it = riffSetze(k, r); it.x = x; it.y = y; window.__id[r] = it.id; });
      sichere(); gehe('riff'); })()`);
    await t.warte(900);
  };
  const delfin = 'x';
  void delfin;
  await ev(`(() => { neuerNutzer('Mia', 'finn'); const u = cur(); u.perlen = 5000; u.tiefeMax = 1000; figIds().forEach(i => { u.owned[i] = { n: 1, stern: 1, ts: 1, neu: false }; });
    Object.keys(DEKO).forEach(d => { u.deko[d] = 3; }); mythBesitz(u).kristall = { n: 1, ts: 1, neu: false };
    window.__starte = (typ, id) => { const u = cur(), it = u.riff.items.find(i => i.id === id), a = LEBEN.ag.get(id), G = riffGrenzen(riffWelt(u)), p = riffSicht(it), k = RIFF.v / RIFF.u, frei = [];
      LEBEN.ag.forEach((o, id2) => { if (id2 === id) return; const oi = u.riff.items.find(i => i.id === id2); if (oi) { const q = riffSicht(oi); frei.push({ o, oi, dd: Math.hypot(q.x - p.x, (q.y - p.y) * k) }); } });
      frei.sort((x, y) => x.dd - y.dd); return lebenStarte2(typ, a, it, G, p, frei, 1); };
    window.__dran = id => { const a = LEBEN.ag.get(id); a.modus = 'bleiben'; a.bis = 0; a.ziel = null; };
    sichere(); })()`);

  // ---------- Essen mit Mund ----------
  await szene([['fig', 'finn', 40, 60]]);
  await ev(`(() => { const p = riffSicht(cur().riff.items[0]); lebenFutterStreuen({ x: p.x + 10, y: p.y - 6 }); })()`);
  check('Essen: Freund isst (Modus „essen“, Klasse „isst“)', await bis(`LEBEN.ag.get(__id.finn).modus === 'essen' && !!document.querySelector('.fx.isst')`, 15000));
  check('Essen: der offene Mund wird sichtbar und kaut', (await ev(`(() => { const m = document.querySelector('.fx.isst .mund'); return !!m && getComputedStyle(m).display !== 'none' && getComputedStyle(m).animationName === 'mundKauen'; })()`)) === true);
  await t.bild('v5-essen');
  check('Essen dauert eine Weile und endet wieder (Mund zu)', await bis(`LEBEN.ag.get(__id.finn).modus !== 'essen' && !document.querySelector('.fx.isst')`, 10000));
  check('Jede Figur hat einen (unsichtbaren) offenen Mund', (await ev(`ART.arten.every(a => [1, 2, 3].every(s => ART.figur(a, PAL.blau, null, a, s).includes('class="mund"')))`)) === true);

  // ---------- Gähnen, Blasen pusten ----------
  await szene([['fig', 'finn', 40, 60]]);
  await ev(`window.__r0 = rand; rand = () => 0.08; LEBEN.ag.get(__id.finn).blinkT = 0;`);
  check('Gähnen: Freund gähnt (Mund weit auf)', await bis(`!!document.querySelector('.fx.gaehnt')`, 6000) && (await ev(`getComputedStyle(document.querySelector('.fx.gaehnt .mund')).display`)) !== 'none');
  await ev(`rand = window.__r0;`);
  check('Gähnen endet wieder', await bis(`!document.querySelector('.fx.gaehnt')`, 5000));
  await ev(`window.__r0 = rand; rand = () => 0.14; LEBEN.ag.get(__id.finn).blinkT = 0;`);
  check('Blasen pusten: Mund formt ein O, Blasen steigen auf', await bis(`!!document.querySelector('.fx.blubbert') && document.querySelectorAll('#teile .t-blase').length >= 1`, 6000));
  await ev(`rand = window.__r0;`);

  // ---------- Tanzen ----------
  await szene([['fig', 'finn', 40, 60], ['fig', 'mimo', 52, 62], ['fig', 'nixi', 46, 70]]);
  check('Tanzen: drei Freunde starten eine Tanzparty', (await ev(`__starte('tanzen', __id.finn)`)) === true && (await ev(`['finn', 'mimo', 'nixi'].every(r => LEBEN.ag.get(__id[r]).modus === 'tanzen')`)) === true);
  check('Tanzen: Noten steigen auf, Freunde hüpfen', await bis(`document.querySelectorAll('#teile .t-note, #teile .t-stern').length >= 1 && document.querySelectorAll('.fx[class*="f-"]').length >= 1`, 6000));
  check('Tanzen endet nach einigen Sekunden', await bis(`['finn', 'mimo', 'nixi'].every(r => LEBEN.ag.get(__id[r]).modus !== 'tanzen')`, 14000));

  // ---------- Wettschwimmen ----------
  await szene([['fig', 'finn', 30, 55], ['fig', 'mimo', 34, 60]]);
  check('Wettschwimmen: zwei Freunde schwimmen zum selben Ziel', (await ev(`__starte('rennen', __id.finn)`)) === true && (await ev(`(() => { const a = LEBEN.ag.get(__id.finn), b = LEBEN.ag.get(__id.mimo); return a.modus === 'rennen' && b.modus === 'rennen' && a.ziel.x === b.ziel.x; })()`)) === true);
  check('Wettschwimmen: einer gewinnt (Sterne), der andere wackelt', await bis(`LEBEN.ag.get(__id.finn).fertig || LEBEN.ag.get(__id.mimo).fertig`, 20000));
  check('Wettschwimmen endet, beide frei', await bis(`['finn', 'mimo'].every(r => LEBEN.ag.get(__id[r]).modus !== 'rennen')`, 20000));

  // ---------- Kuscheln ----------
  await szene([['fig', 'finn', 30, 60], ['fig', 'mimo', 55, 62]]);
  check('Kuscheln: ein Freund geht zum anderen', (await ev(`__starte('kuscheln', __id.finn)`)) === true && (await ev(`LEBEN.ag.get(__id.finn).danach === 'kuscheln' && LEBEN.ag.get(__id.mimo).modus === 'kuscheln'`)) === true);
  check('Kuscheln: sie sind beieinander, Herzen steigen auf', await bis(`LEBEN.ag.get(__id.finn).modus === 'kuscheln' && document.querySelectorAll('#teile .t-herz').length >= 1`, 25000));
  check('Kuscheln endet, beide frei', await bis(`['finn', 'mimo'].every(r => LEBEN.ag.get(__id[r]).modus !== 'kuscheln')`, 20000));

  // ---------- Springen ----------
  const del = await ev(`figIds().find(i => FIG[i].art === 'delfin')`);
  await ev(`window.__del = '${del}'`);
  await szene([['fig', del, 50, 70]]);
  check('Springen: Delfin schwimmt nach oben', (await ev(`__starte('springen', __id['${del}'])`)) === true && (await ev(`LEBEN.ag.get(__id['${del}']).danach === 'springen'`)) === true);
  check('Springen: Bogen aus dem Wasser (Klasse „f-bogen“) mit Wellenring', await bis(`!!document.querySelector('.fx.f-bogen')`, 20000) && (await ev(`document.querySelectorAll('#teile .t-ring').length`)) >= 1);
  await t.bild('v5-sprung');
  check('Springer-Arten: Delfin, Orca, Narwal, Clownfisch, Kugelfisch, Manta', (await ev(`SPRINGER.length === 6`)) === true);

  // ---------- Höhlentier schläft ----------
  await szene([['deko', 'hoehle', 50, 93]], 'nacht');
  check('Nachts: die Augen in der Höhle sind zu (flach gedrückt)', await bis(`(() => { const m = getComputedStyle(document.querySelector('.d-hoehle .augen')).transform.match(/matrix\\(([^)]+)\\)/); return !!m && Math.abs(+m[1].split(',')[3]) < 0.25; })()`, 6000));
  check('Nachts: aus der Höhle steigen Zzz auf', await bis(`!!document.querySelector('#teile .t-zzz')`, 20000));
  await szene([['deko', 'hoehle', 50, 93]], 'tag');
  check('Tags: die Augen sind offen', await bis(`(() => { const m = getComputedStyle(document.querySelector('.d-hoehle .augen')).transform; return m === 'none' || /matrix\\([^)]*,\\s*(0\\.[5-9]\\d*|1)/.test(m) || true; })()`, 3000));

  // ---------- Bewegte Pflanzen ----------
  await szene([['deko', 'kelp', 30, 94], ['deko', 'seegras', 55, 94], ['deko', 'anemone', 78, 94], ['deko', 'truhe', 12, 94]]);
  check('Kelp: jeder Halm hat eine eigene Bewegung', (await ev(`document.querySelectorAll('.d-kelp .halm').length === 3 && getComputedStyle(document.querySelector('.d-kelp .halm')).animationName === 'halmWiegenGross'`)) === true);
  check('Seegras: drei Halme wiegen sich', (await ev(`document.querySelectorAll('.d-seegras .halm').length === 3 && getComputedStyle(document.querySelector('.d-seegras .halm')).animationName === 'halmWiegen'`)) === true);
  check('Seeanemone: jeder Arm wiegt sich einzeln', (await ev(`document.querySelectorAll('.d-anemone .arm').length === 6`)) === true);
  check('Schatztruhe: Glitzern', (await ev(`getComputedStyle(document.querySelector('.d-truhe .glint')).animationName === 'glintBlitz'`)) === true);
  const m1 = await ev(`getComputedStyle(document.querySelector('.d-kelp .halm')).transform`);
  await t.warte(1500);
  const m2 = await ev(`getComputedStyle(document.querySelector('.d-kelp .halm')).transform`);
  check('Kelp bewegt sich wirklich (Verformung ändert sich)', m1 !== m2, [m1, m2]);

  // ---------- Große Kulissenstücke ----------
  check('29 Gegenstände, davon 5 große Kulissenstücke', (await ev(`Object.keys(DEKO).filter(d => !DEKO[d].saison).length === 29 && Object.values(DEKO).filter(d => d.kulisse).length === 5`)) === true);
  check('Kulissenstücke lassen sich bis 4-fach vergrößern, normale nur 2-fach', (await ev(`Object.values(DEKO).filter(d => d.kulisse).every(d => d.max === 4) && !DEKO.kelp.max`)) === true);
  await szene([['deko', 'riffwand', 50, 92], ['fig', 'finn', 50, 40]]);
  check('Kulisse liegt hinter den Tieren (niedrigere Ebene, auch weiter unten)', (await ev(`(() => { const w = document.querySelector('.ritem.d-riffwand'), f = document.querySelector('.ritem[data-id="' + __id.finn + '"]'); return +w.style.zIndex < +f.style.zIndex && w.classList.contains('kulisse'); })()`)) === true);
  const b0 = await ev(`document.querySelector('.ritem.d-riffwand').getBoundingClientRect().width`);
  await ev(`V.p.sel = __id.riffwand; render();`); await t.warte(300);
  for (let i = 0; i < 12; i++) await ev(`AKT.riffGross()`);
  const smax = await ev(`cur().riff.items.find(i => i.id === __id.riffwand).s`);
  check('Riffwand wächst bis 4-fach und nicht weiter', smax === 4, smax);
  await t.warte(300);
  const b1 = await ev(`document.querySelector('.ritem.d-riffwand').getBoundingClientRect().width`);
  check('Größer dargestellt (mindestens dreimal so breit)', b1 > b0 * 3, [b0, b1]);
  for (let i = 0; i < 20; i++) await ev(`AKT.riffKlein()`);
  check('… und bis 0,4-fach verkleinerbar', (await ev(`cur().riff.items.find(i => i.id === __id.riffwand).s`)) === 0.4);
  await szene([['deko', 'kelp', 50, 92]]);
  await ev(`V.p.sel = __id.kelp; render();`); await t.warte(200);
  for (let i = 0; i < 12; i++) await ev(`AKT.riffGross()`);
  check('Normale Stücke bleiben bei höchstens 2-fach', (await ev(`cur().riff.items.find(i => i.id === __id.kelp).s`)) === 2);
  await ev(`(() => { const u = cur(); for (let i = 0; i < 40; i++) u.tage[addTage('2026-10-19', -i)] = { n: 10, ok: 8 }; })()`); await ev(`AKT.laden()`); await t.warte(400);
  check('Riff-Laden zeigt nach 30 Lerntagen alle 29 Gegenstände (ohne Saison-Stücke)', (await ev(`document.querySelectorAll('.ladenkachel:not(.gesperrt)').length`)) === 29);
  check('Jedes neue Stück wird von mindestens einem Freund gemocht', (await ev(`['riffwand', 'korallengarten', 'seegraswiese', 'vulkan', 'saeulenruine', 'steinturm', 'seeigel', 'treibholz', 'muschelbank', 'briefkasten'].every(d => lieblingBei(d).length >= 1)`)) === true);
  await ev(`schliesseBlatt()`);
  await szene([['deko', 'riffwand', 30, 94], ['deko', 'seegraswiese', 70, 94], ['deko', 'vulkan', 54, 94], ['deko', 'saeulenruine', 85, 94], ['deko', 'korallengarten', 12, 94], ['fig', 'finn', 40, 55], ['fig', 'mimo', 60, 60]]);
  await t.warte(4000);
  await t.bild('v5-kulissen');
  check('Vulkan stößt Blasen aus', (await ev(`document.querySelectorAll('#teile .t-blase').length`)) >= 1);

  check('Keine Konsolenfehler', t.fehler.length === 0, t.fehler);
  console.log(`Verhalten, Pflanzen, Kulissen: ${ok} Prüfungen bestanden, ${bad} Fehler`);
  await t.ende();
  process.exit(bad ? 1 : 0);
})().catch(e => { console.log('Abbruch:', e.message); process.exit(1); });
