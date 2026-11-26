'use strict';
// ---------- Freundschaften zwischen den Tieren ----------
// Wer oft zusammen kuschelt, tanzt, um die Wette schwimmt, Fangen spielt oder hinterherschwimmt, sammelt Freundschaftspunkte (u.freundschaft['a|b']).
// Ab FREUNDSCHAFT.freunde Punkten sind die beiden Freunde, ab FREUNDSCHAFT.beste beste Freunde. Beste Freunde suchen sich öfter gegenseitig aus,
// kuscheln lieber, schlafen nachts nebeneinander (wenn kein Lieblingsplatz in der Nähe ist) und erzählen voneinander. Zu sehen im Album.
const FREUNDSCHAFT = { freunde: 10, beste: 25, punkte: { kuscheln: 3, tanzen: 2, rennen: 1, jagen: 1, folgen: 1 } };
const paarKey = (a, b) => [a, b].sort().join('|');
const kurzName = ref => (FIG[ref] ? FIG[ref].name.split(' ')[0] : MYTH[ref] ? MYTH[ref].name.split(' ').slice(-1)[0] : ref);
const freundPunkte = (u, a, b) => ((u.freundschaft || {})[paarKey(a, b)] || 0);
const freundStufe = p => (p >= FREUNDSCHAFT.beste ? 2 : p >= FREUNDSCHAFT.freunde ? 1 : 0);
function freundschaftPlus(u, a, b, art) {                           // Punkte für ein gemeinsames Erlebnis; meldet neue Freundschaften
  if (!a || !b || a === b) return;
  const fs = (u.freundschaft = u.freundschaft || {}), k = paarKey(a, b), alt = fs[k] || 0, neu = alt + (FREUNDSCHAFT.punkte[art] || 1);
  fs[k] = neu;
  const st0 = freundStufe(alt), st1 = freundStufe(neu);
  if (st1 > st0) {
    toast(st1 === 2 ? `${kurzName(a)} und ${kurzName(b)} sind jetzt beste Freunde!` : `${kurzName(a)} und ${kurzName(b)} sind jetzt Freunde.`, 'stern', 3800);
    TON.spiel(st1 === 2 ? 'selten' : 'perle');
    pruefeAbzeichen(u).forEach(x => toast(`Neues Abzeichen: ${BADGES[x].name}`, 'stern', 3200));
  }
  sichere();
}
function freundeVon(u, ref) {                                       // → [{ ref, punkte, stufe }] absteigend
  return Object.keys(u.freundschaft || {}).filter(k => k.split('|').indexOf(ref) >= 0)
    .map(k => { const o = k.split('|').find(x => x !== ref) || ref; const p = u.freundschaft[k]; return { ref: o, punkte: p, stufe: freundStufe(p) }; })
    .filter(x => x.stufe > 0).sort((x, y) => y.punkte - x.punkte);
}
const besterFreund = (u, ref) => { const f = freundeVon(u, ref).find(x => x.stufe === 2); return f ? f.ref : null; };
const freundBonus = (u, a, b) => [0, 25, 60][freundStufe(freundPunkte(u, a, b))];   // so viel „näher“ wirkt ein Freund bei der Partnerwahl (Einheiten)
function freundschaftHtml(ref) {                                    // für das Album
  const u = cur(), f = freundeVon(u, ref); if (!f.length) return '';
  const beste = f.filter(x => x.stufe === 2).map(x => kurzName(x.ref)), freunde = f.filter(x => x.stufe === 1).map(x => kurzName(x.ref));
  return `<p class="mut freundzeile" style="font-size:14px;margin:0 0 8px">${beste.length ? `<span class="herzchen">♥</span> Beste Freunde: <b>${esc(beste.join(', '))}</b>` : ''}${beste.length && freunde.length ? ' · ' : ''}${freunde.length ? `Freunde: <b>${esc(freunde.join(', '))}</b>` : ''}</p>`;
}
function lebenSchlafplatz(it, u) {                                   // nachts neben dem besten Freund (dessen Heimatplatz), sonst am eigenen Platz
  const bf = besterFreund(u, it.ref), o = bf && u.riff.items.find(i => (i.kind === 'fig' || i.kind === 'myth') && i.ref === bf);
  return o ? { x: o.x + (it.id < o.id ? -8 : 8), y: o.y } : { x: it.x, y: it.y };
}
