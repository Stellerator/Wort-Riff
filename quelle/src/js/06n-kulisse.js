'use strict';
// ---------- Weitere Riff-Gegenstände (V04): fünf große Kulissenstücke und fünf kleine Stücke ----------
// Kulissenstücke (kulisse: true) sind groß (breit = Grundbreite in Einheiten), lassen sich bis max-fach vergrößern (start = Anfangsgröße)
// und liegen im Riff immer hinter den Tieren und kleinen Stücken. Alles bewegt sich: Halme (.halm), Lava, Runen, Flagge, …
// Neues Stück: Eintrag in `neu` (Id, Name, Preis, Zeichnung, Optionen) und mindestens eine Figur in LIEBLING (unten), die es mag.
(() => {
  const T = ART.T;
  const W = b => `<svg class="dk" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round">${b}</g></svg>`;
  const halme = [[10, 70, '#3FBF7F', 1], [22, 48, '#2FA66A', 2], [34, 64, '#5CD08F', 3], [46, 34, '#3FBF7F', 4], [58, 58, '#2FA66A', 5], [70, 40, '#5CD08F', 1], [82, 66, '#3FBF7F', 2], [94, 50, '#2FA66A', 3], [106, 72, '#5CD08F', 4]];
  const schale = (cx, cy, s, fill) => `<path d="M${cx - 14 * s} ${cy}C${cx - 14 * s} ${cy - 20 * s} ${cx + 14 * s} ${cy - 20 * s} ${cx + 14 * s} ${cy}Z" fill="${fill}"/><path d="M${cx} ${cy}V${cy - 15 * s}M${cx - 7 * s} ${cy}L${cx - 9 * s} ${cy - 12 * s}M${cx + 7 * s} ${cy}L${cx + 9 * s} ${cy - 12 * s}" fill="none" stroke-width="2.5" stroke-opacity=".5"/>`;
  const neu = [
    ['riffwand', 'Riffwand', 260, { kulisse: true, breit: 34, max: 4, start: 1.2 }, W(`
      <path d="M0 114C2 78 12 48 28 36C38 22 56 14 70 22C84 16 100 30 108 54C116 72 118 96 120 114Z" fill="#8FA2B8"/>
      <path d="M18 74C26 66 34 66 40 72M70 40C80 38 88 44 90 52M88 92H100M24 100H34M52 52H62" fill="none" stroke="#6F849C" stroke-width="3.5"/>
      <path d="M44 114C44 90 52 78 62 78C72 78 80 90 80 114Z" fill="#0F1830"/>
      <path d="M10 92C16 86 24 88 26 96C20 94 14 96 10 92Z" fill="#5CC98A"/><path d="M92 72C98 66 106 70 106 78C100 74 96 76 92 72Z" fill="#5CC98A"/>
      <g class="halm h1">${T('M30 40C28 30 32 24 30 16', 6, '#FF6B5E')}<circle cx="30" cy="14" r="4.500" fill="#FF9A8F"/></g>
      <g class="halm h2">${T('M84 26C86 18 82 12 86 6', 6, '#3FBF7F')}</g>
      <g class="halm h3">${T('M104 58C108 50 104 44 108 38', 5, '#FF8FC0')}</g>`)],
    ['korallengarten', 'Korallengarten', 320, { kulisse: true, breit: 32, max: 4, start: 1.2 }, W(`
      <path d="M0 114C8 100 112 100 120 114Z" fill="#F0D79C"/>
      <g class="halm h1">${T('M30 106V70M30 88L16 70M30 80L44 62', 9, '#FF8A5B')}</g>
      <g class="halm h2">${T('M62 106V44M62 80L40 52M62 66L84 40M84 40L90 24M40 52L36 34', 9, '#FF6B9A')}<circle cx="36" cy="30" r="5" fill="#FFC0D8"/><circle cx="90" cy="20" r="5" fill="#FFC0D8"/></g>
      <g class="halm h3">${T('M96 106V76M96 90L108 72', 8, '#B58CFF')}</g>
      <g class="halm h4">${T('M12 108V88M20 108V94', 7, '#4FB5DD')}</g>
      <path d="M44 108C44 88 56 80 66 82C74 84 80 96 78 108Z" fill="#FFD25A"/><path d="M50 100C50 92 58 88 64 92M60 106C58 98 66 94 72 100" fill="none" stroke="#E0A100" stroke-width="3"/>`)],
    ['seegraswiese', 'Seegraswiese', 180, { kulisse: true, breit: 34, max: 4, start: 1.2 }, W(halme.map(([x, h, c, n]) => `<g class="halm h${n}">${T(`M${x} 114C${x - 8} ${114 - h * 0.4} ${x + 8} ${114 - h * 0.7} ${x + 2} ${114 - h}`, 8, c)}</g>`).join(''))],
    ['vulkan', 'Unterwasser-Vulkan', 420, { kulisse: true, breit: 28, max: 4, start: 1.2 }, W(`
      <path d="M2 114C14 96 28 62 42 34H78C92 62 106 96 118 114Z" fill="#6B5B73"/>
      <path d="M30 80C36 70 42 66 48 64M86 86C80 76 74 72 70 70M20 104H34M88 104H102" fill="none" stroke="#4D3F57" stroke-width="3.5"/>
      <ellipse class="lava" cx="60" cy="34" rx="20" ry="6" fill="#FF7A3D"/>
      <path class="lava s" d="M54 38C52 54 60 66 56 84" fill="none" stroke="#FF9A2B" stroke-width="5"/><path class="lava s" d="M68 38C72 50 66 60 70 72" fill="none" stroke="#FF7A3D" stroke-width="4"/>
      <circle class="lava" cx="56" cy="30" r="4" fill="#FFD866" stroke="none"/>`)],
    ['saeulenruine', 'Säulenruine', 360, { kulisse: true, breit: 32, max: 4, start: 1.2 }, W(`
      <path d="M2 114H118V104H2Z" fill="#B5C0CC"/>
      <rect x="12" y="38" width="24" height="66" fill="#C9D3DD"/><path d="M8 38H40V30H8Z" fill="#AEBBC8"/>
      <path d="M48 104V60L56 52L62 62L72 56V104Z" fill="#C9D3DD"/>
      <rect x="82" y="32" width="24" height="72" fill="#C9D3DD"/><path d="M78 32H110V24H78Z" fill="#AEBBC8"/>
      <path d="M20 54V90M28 62V84M90 48V96M98 56V80M54 70V96" fill="none" stroke="#9FB0C0" stroke-width="3"/>
      <path d="M12 84C18 78 26 80 28 88C22 86 16 88 12 84Z" fill="#5CC98A"/><path d="M84 40C90 36 98 38 100 46C94 44 88 46 84 40Z" fill="#5CC98A"/>
      <circle class="rune" cx="24" cy="64" r="5" fill="none" stroke="#7DF9FF" stroke-width="3"/><path class="rune" d="M95 64l6 6m0 -6l-6 6" fill="none" stroke="#7DF9FF" stroke-width="3"/>`)],
    ['steinturm', 'Steinmännchen', 45, {}, W(`
      <ellipse cx="60" cy="102" rx="34" ry="12" fill="#8E8A86"/><ellipse cx="60" cy="82" rx="26" ry="10" fill="#A8A29C"/><ellipse cx="60" cy="64" rx="19" ry="8" fill="#BDB7B0"/>
      <ellipse cx="60" cy="49" rx="13" ry="6.500" fill="#8E8A86"/><ellipse cx="60" cy="38" rx="8" ry="5" fill="#A8A29C"/>
      <path d="M44 98q6 -3 12 0M52 80q5 -3 10 0" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>`)],
    ['seeigel', 'Seeigel-Gruppe', 60, {}, W(`
      <path d="${ART.star(40, 84, 28, 14, 12)}" fill="#7A4FB5"/><circle cx="40" cy="84" r="12" fill="#9A6FD5"/>
      <path d="${ART.star(86, 92, 22, 11, 11)}" fill="#C0509A"/><circle cx="86" cy="92" r="9" fill="#E070BA"/>
      <path d="${ART.star(66, 54, 18, 9, 10)}" fill="#4F8FD0"/><circle cx="66" cy="54" r="7.500" fill="#7FB5EA"/>`)],
    ['treibholz', 'Treibholz', 70, {}, W(`
      <g transform="rotate(-10 60 80)"><rect x="8" y="66" width="104" height="26" rx="13" fill="#A06A3C"/><ellipse cx="108" cy="79" rx="5" ry="11" fill="#C98F5A"/>
      <circle cx="40" cy="78" r="5" fill="#8A5A30"/><circle cx="70" cy="84" r="3.500" fill="#8A5A30"/><circle cx="22" cy="74" r="3" fill="#E8DCC8"/><circle cx="90" cy="72" r="3" fill="#E8DCC8"/></g>
      <g class="halm h2">${T('M30 90C26 100 34 106 30 114', 5, '#3FBF7F')}</g><g class="halm h3">${T('M82 84C86 96 78 104 84 114', 5, '#5CD08F')}</g>`)],
    ['muschelbank', 'Muschelbank', 85, {}, W(`
      <path d="M4 114C12 102 108 102 116 114Z" fill="#F0D79C"/>
      ${schale(26, 104, 1, '#FFB38A')}${schale(94, 104, 1, '#FFD866')}${schale(60, 98, 1.4, '#FF9DC2')}${schale(42, 112, 0.8, '#B58CFF')}${schale(80, 112, 0.8, '#7FD9EA')}
      <circle cx="60" cy="96" r="5" fill="#FFF7EC" stroke-width="3"/>`)],
    ['briefkasten', 'Unterwasser-Briefkasten', 100, {}, W(`
      <rect x="54" y="52" width="12" height="62" fill="#A06A3C"/>
      <path d="M26 54V34C26 22 94 22 94 34V54Z" fill="#4FA3D8"/><rect x="34" y="40" width="40" height="6" rx="3" fill="#2D78B0"/><rect x="42" y="42" width="24" height="9" fill="#fff" stroke-width="3"/>
      <g class="fahne"><rect x="92" y="28" width="4" height="28" fill="#E5484D"/><path d="M96 28H110V38H96Z" fill="#E5484D"/></g>
      <circle cx="44" cy="14" r="4" fill="#E3F7FF" stroke-width="3"/><circle cx="52" cy="6" r="3" fill="#E3F7FF" stroke-width="2.500"/>`)]
  ];
  neu.forEach(([id, name, preis, opt, svg]) => { DEKO[id] = Object.assign({ id, name, preis, svg }, opt); });
  // Wer mag was? (jede Figur mag mindestens ein Stück; neue Stücke bekommen Liebhaber)
  const mag = { riffwand: ['okko', 'basalt', 'abyss'], korallengarten: ['kora', 'stella', 'tilda'], seegraswiese: ['pip', 'tuck', 'corvin'], vulkan: ['zacko', 'kai'], saeulenruine: ['thalor', 'tidalia', 'nero'],
    steinturm: ['mokka', 'rocco'], seeigel: ['knips', 'bubbo'], treibholz: ['perla', 'finn'], muschelbank: ['tilda', 'perla'], briefkasten: ['blubb', 'lenni', 'wella'] };
  Object.keys(mag).forEach(d => mag[d].forEach(f => { if (LIEBLING[f] && LIEBLING[f].indexOf(d) < 0) LIEBLING[f].push(d); }));
})();

// ---------- Nach und nach freischalten: die neuen Stücke kommen mit der Zeit in den Riff-Laden ----------
// Reihenfolge FREISCHALT; Stück Nr. k (ab 1) erscheint nach k × FREISCHALT_TAGE Lerntagen (Tage mit mindestens 5 Antworten).
// Der Laden zeigt das nächste gesperrte Stück als Schatten mit „Kommt nach … Lerntagen“; Neues ist dort mit NEU markiert, bis man es kauft.
const FREISCHALT = ['steinturm', 'seeigel', 'treibholz', 'muschelbank', 'briefkasten', 'seegraswiese', 'riffwand', 'korallengarten', 'saeulenruine', 'vulkan'];
const FREISCHALT_TAGE = 3;
const lerntageZahl = u => Object.values(u.tage || {}).filter(t => (t.n || 0) >= 5).length;
const freischaltTage = id => (FREISCHALT.indexOf(id) + 1) * FREISCHALT_TAGE;
const dekoOffen = (u, id) => FREISCHALT.indexOf(id) < 0 || lerntageZahl(u) >= freischaltTage(id);
function freischaltPruefen(u) {                                     // → neu freigeschaltete Stücke (je Stück nur einmal gemeldet)
  const g = (u.freiGemeldet = u.freiGemeldet || []), neu = FREISCHALT.filter(id => dekoOffen(u, id) && g.indexOf(id) < 0);
  neu.forEach(id => { g.push(id); (u.ladenNeu = u.ladenNeu || {})[id] = true; });
  return neu;
}
function ladenVorschau(u) {                                         // das nächste gesperrte Stück als Schatten im Laden
  const id = FREISCHALT.find(i => !dekoOffen(u, i)); if (!id) return '';
  const noch = freischaltTage(id) - lerntageZahl(u);
  return `<div class="ladenkachel gesperrt"><div class="b" style="filter:brightness(0) opacity(.22)">${dekoSvg(id)}</div>???<div class="mut" style="font:500 13px Inter">Kommt nach ${noch} ${noch === 1 ? 'weiteren Lerntag' : 'weiteren Lerntagen'}</div><span class="chip klein">${ico('schloss')} bald</span></div>`;
}
