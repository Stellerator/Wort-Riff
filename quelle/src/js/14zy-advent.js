'use strict';
// ---------- Advents- und Weihnachtszeit im Riff (vom 1. Advent bis zum 6. Januar) ----------
// • Beim ersten Besuch im Riff stellen die Freunde einen Unterwasser-Weihnachtsbaum auf (wächst, Kugeln und Lichter erscheinen, alle schwimmen hin)
//   und legen einen Adventskranz ins Lager. Am Kranz leuchten so viele Perlen, wie Adventssonntage vorbei sind.
// • Adventskalender (1.–24. Dezember): unter dem Baum liegt ein Geschenk; jedes Türchen bringt eine Kleinigkeit, am 6., 13. und 20. ein Saison-Stück,
//   am 24. eine Schatzmuschel. Verpasste Türchen lassen sich später öffnen (kein Druck).
// • Die Freunde tragen Weihnachtsmützen (mit Perle), festliches Leuchtplankton in Gold, Rot und Grün treibt durchs Wasser.
//   Alles bleibt unter Wasser stimmig: kein Schnee, keine Flammen (der Kranz hat Leuchtperlen in Muscheln).
// Gespeichert: u.saison['advent<Jahr>'] = { baum, tuer: { Tag: true } }.
const ADVENT_TUER = { 6: { deko: 'geschenke' }, 13: { deko: 'zuckerstange' }, 20: { deko: 'glitzerkugel' }, 24: { schatz: 1 } };
function adventDaten(d) {                                           // d = 'JJJJ-MM-TT' → { an, jahr, kerzen (0–4), tag (1–24 oder 0), erster }
  const [y, m, t] = d.split('-').map(Number);
  const jahr = m === 1 ? y - 1 : y;
  const x = new Date(Date.UTC(jahr, 11, 24));
  const vierter = `${jahr}-12-${String(24 - x.getUTCDay()).padStart(2, '0')}`;  // 4. Advent: Sonntag am oder vor dem 24.12.
  const erster = addTage(vierter, -21), advente = [0, 7, 14, 21].map(k => addTage(erster, k));
  const an = (m === 1 && t <= 6) || (y === jahr && d >= erster);
  return { an, jahr, kerzen: !an ? 0 : m === 1 ? 4 : advente.filter(a => a <= d).length, tag: m === 12 && t <= 24 ? t : 0, erster };
}
const adventStand = (u, jahr) => { const s = (u.saison = u.saison || {}); return (s['advent' + jahr] = s['advent' + jahr] || { baum: false, tuer: {} }); };
function adventOffen(u, a) {                                         // Türchen, die bis heute geöffnet werden dürfen und noch zu sind
  if (!a.an) return [];
  const mon = heute().slice(5, 7), bis = a.tag || (mon === '12' || mon === '01' ? 24 : 0);       // nach Heiligabend dürfen alle 24 Türchen auf, im November noch keins
  const st = adventStand(u, a.jahr), out = [];
  for (let i = 1; i <= bis; i++) if (!st.tuer[i]) out.push(i);
  return out;
}
function adventRiff(u) {                                            // nach jedem Zeichnen des Riffs (aus lebenStart)
  const b = $('#buehne'); if (!b) return;
  const a = adventDaten(heute());
  LEBEN.advent = a.an;
  b.classList.toggle('advent', a.an);
  for (let k = 0; k <= 4; k++) b.classList.toggle('kerzen-' + k, a.an && a.kerzen === k);
  if (!a.an) return;
  const st = adventStand(u, a.jahr);
  if (!st.baum) { adventBaumAufstellen(u, st); return; }
  const offen = adventOffen(u, a);
  if (!offen.length) return;
  const W = riffWelt(u), baum = u.riff.items.find(i => i.kind === 'deko' && i.ref === 'weihnachtsbaum');
  const x = baum ? baum.x + 9 * (baum.s || 1) : 50, y = baum ? Math.min(baum.y, W.h - 2) : 92;
  const el = document.createElement('button');
  el.className = 'adventsgeschenk'; el.dataset.a = 'adventTuer'; el.setAttribute('aria-label', 'Adventskalender: Türchen öffnen');
  el.style.left = riffLeft(x, W); el.style.top = riffTop(y);
  el.innerHTML = `${paketSvg(3)}<b>${offen[0]}</b>${offen.length > 1 ? `<i>${offen.length}</i>` : ''}`;
  b.appendChild(el);
}
function adventBaumAufstellen(u, st) {                              // die Freunde stellen den Baum auf
  st.baum = true;
  u.deko.weihnachtsbaum = (u.deko.weihnachtsbaum || 0) + 1;
  u.deko.adventskranz = (u.deko.adventskranz || 0) + 1; (u.dekoNeu = u.dekoNeu || {}).adventskranz = true;
  const it = { id: uid(), kind: 'deko', ref: 'weihnachtsbaum', x: 50, y: 93, s: DEKO.weihnachtsbaum.start, flip: false };
  u.riff.items.push(it);
  sichere();
  setTimeout(() => {                                                 // erst nach dem laufenden Zeichnen neu zeichnen (keine verschachtelte Schleife)
    if (V.name !== 'riff') return;
    render();
    const el = document.querySelector(`.ritem[data-id="${it.id}"]`);
    if (el) { el.classList.add('aufbau'); setTimeout(() => el.classList.remove('aufbau'), 4500); }
  }, 0);
  TON.spiel('selten'); setTimeout(() => TON.spiel('legende'), 1900);
  setTimeout(() => { if (V.name === 'riff') { lebenLocken({ x: it.x, y: it.y - 14 }); FX.konfetti(70); } }, 900);
  toast('Frohe Adventszeit! Deine Freunde haben einen Weihnachtsbaum aufgestellt. Ein Adventskranz liegt im Lager.', 'stern', 6500);
}
AKT.adventTuer = () => {
  const u = cur(), a = adventDaten(heute()), offen = adventOffen(u, a); if (!offen.length) return;
  const tag = offen[0], st = adventStand(u, a.jahr), inhalt = ADVENT_TUER[tag] || (tag % 2 ? { perlen: 2 } : { funken: 1 });
  st.tuer[tag] = true;
  let bild = '', text = '';
  if (inhalt.deko) { u.deko[inhalt.deko] = (u.deko[inhalt.deko] || 0) + 1; (u.dekoNeu = u.dekoNeu || {})[inhalt.deko] = true; bild = dekoSvg(inhalt.deko); text = `${DEKO[inhalt.deko].name}! Es wartet im Lager.`; }
  else if (inhalt.schatz) { u.muscheln.schatz += inhalt.schatz; bild = muschelSvg('schatz'); text = 'Eine Schatzmuschel! Frohe Weihnachten!'; }
  else if (inhalt.perlen) { u.perlen += inhalt.perlen; bild = `<span class="adventgross">${PERLE}</span>`; text = `+${inhalt.perlen} Perlen`; }
  else { u.funken = funkenStand(u) + inhalt.funken; bild = `<span class="adventgross">${FUNKE}</span>`; text = `+${inhalt.funken} Korallenfunke`; }
  u.stats.advent = (u.stats.advent || 0) + 1;
  pruefeAbzeichen(u).forEach(b => toast(`Neues Abzeichen: ${BADGES[b].name}`, 'stern', 3200));
  sichere(); perlenAnzeige(u);
  TON.spiel(tag === 24 ? 'legende' : 'muschelAuf'); FX.konfetti(tag === 24 ? 160 : 50);
  zeigeBlatt(`<div class="adventblatt"><div class="tuernr">${tag}</div><h2>${tag === 24 ? 'Frohe Weihnachten!' : `Türchen ${tag}`}</h2><div class="adventbild">${bild}</div><p>${esc(text)}</p>
    <div class="zeile" style="justify-content:center"><button class="btn gruen gross" data-a="blattZu">Schön!</button></div></div>`, { breit: 420, onZu: () => { if (V.name === 'riff') render(); } });
};
