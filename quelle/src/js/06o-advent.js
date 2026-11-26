'use strict';
// ---------- Advent und Weihnachten: Gegenstände der Saison (nicht im Riff-Laden) ----------
// Weihnachtsbaum und Adventskranz stellen die Freunde zu Beginn der Adventszeit selbst auf, Geschenke, Zuckerstangen-Koralle und Glitzerkugel
// stecken im Adventskalender (14zy-advent). Sie gehören danach dauerhaft zum Riff. saison: 'advent' blendet sie im Laden aus.
(() => {
  const T = ART.T;
  const W = b => `<svg class="dk" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round">${b}</g></svg>`;
  const kugeln = [[40, 92, '#E5484D'], [78, 90, '#4FB5DD'], [50, 72, '#FFD25A'], [70, 70, '#B58CFF'], [58, 52, '#E5484D'], [66, 34, '#4FB5DD'], [30, 98, '#FFD25A'], [88, 98, '#B58CFF']];
  const lichter = [[34, 90], [46, 86], [60, 84], [74, 86], [86, 90], [42, 66], [54, 62], [66, 62], [78, 66], [50, 44], [62, 42], [70, 46]];
  // statt Kerzen (Flammen gibt es unter Wasser nicht): vier Muscheln mit Perlen, die zu jedem Adventssonntag zu leuchten beginnen
  const kerze = (x, y, n) => `<path d="M${x - 11} ${y + 22}C${x - 12} ${y + 6} ${x + 12} ${y + 6} ${x + 11} ${y + 22}Z" fill="#FFB38A"/><path d="M${x} ${y + 22}V${y + 10}M${x - 6} ${y + 22}L${x - 7} ${y + 13}M${x + 6} ${y + 22}L${x + 7} ${y + 13}" fill="none" stroke="#E0784A" stroke-width="2"/>
    <circle cx="${x}" cy="${y + 4}" r="7" fill="#E9E4F2" stroke-width="2.500"/>
    <g class="leuchte f${n}" display="none"><circle cx="${x}" cy="${y + 4}" r="15" fill="#FFE27A" fill-opacity=".4" stroke="none"/><circle cx="${x}" cy="${y + 4}" r="7" fill="#FFF3B0" stroke-width="2.500"/><circle cx="${x - 2.500}" cy="${y + 1.500}" r="2.200" fill="#fff" stroke="none"/></g>`;
  const neu = [
    ['weihnachtsbaum', 'Unterwasser-Weihnachtsbaum', 300, { saison: 'advent', breit: 22, max: 3, start: 1.3 }, W(`
      <path d="M50 112V98H70V112Z" fill="#A06A3C"/><path d="M38 114C42 106 78 106 82 114Z" fill="#9FB3C8"/>
      <path d="M16 102C30 94 40 92 46 86L60 54L74 86C80 92 90 94 104 102Z" fill="#2FA66A"/>
      <path d="M24 80C34 74 42 72 48 66L60 38L72 66C78 72 86 74 96 80Z" fill="#3FBF7F"/>
      <path d="M34 58C42 54 48 50 52 46L60 22L68 46C72 50 78 54 86 58Z" fill="#5CD08F"/>
      <path d="M26 96Q60 84 94 96M32 74Q60 64 88 74M42 54Q60 46 78 54" fill="none" stroke="#FFD866" stroke-width="2.500"/>
      ${lichter.map(([x, y], i) => `<circle class="licht" cx="${x}" cy="${y}" r="2.600" fill="${['#FFF3A8', '#FFB3D0', '#B8F0FF'][i % 3]}" stroke="none" style="animation-delay:-${(i * 0.37).toFixed(2)}s"/>`).join('')}
      ${kugeln.map(([x, y, c], i) => `<circle class="kugel" cx="${x}" cy="${y}" r="5" fill="${c}" stroke-width="2.500" style="--i:${i}"/>`).join('')}
      <path class="spitze" d="${ART.star(60, 16, 11, 4.500, 5)}" fill="#FFD23D" stroke-width="3"/>`)],
    ['adventskranz', 'Adventskranz', 200, { saison: 'advent' }, W(`
      <ellipse cx="60" cy="98" rx="50" ry="15" fill="#2FA66A"/><ellipse cx="60" cy="96" rx="30" ry="7" fill="#1E8764"/><path d="M14 98C24 90 30 104 40 96C50 88 56 104 66 96C76 88 84 104 94 96C100 92 104 96 106 98" fill="none" stroke="#5CD08F" stroke-width="3"/>
      <path d="M16 96l6 -4M28 104l4 -6M44 108l2 -6M76 108l-2 -6M92 104l-4 -6M104 96l-6 -4M24 90l6 2M96 90l-6 2" fill="none" stroke="#5CD08F" stroke-width="3"/>
      <circle cx="22" cy="100" r="3.500" fill="#E5484D" stroke-width="2"/><circle cx="98" cy="100" r="3.500" fill="#E5484D" stroke-width="2"/><circle cx="60" cy="111" r="3.500" fill="#E5484D" stroke-width="2"/>
      ${kerze(26, 70, 1)}${kerze(48, 62, 2)}${kerze(72, 62, 3)}${kerze(94, 70, 4)}`)],
    ['geschenke', 'Geschenkestapel', 120, { saison: 'advent' }, W(`
      <rect x="20" y="70" width="52" height="42" rx="5" fill="#E5484D"/><rect x="41" y="70" width="10" height="42" fill="#FFD866"/>
      <rect x="66" y="82" width="40" height="30" rx="5" fill="#4FB5DD"/><rect x="82" y="82" width="8" height="30" fill="#fff"/>
      <rect x="34" y="48" width="30" height="22" rx="4" fill="#3FBF7F"/><rect x="46" y="48" width="7" height="22" fill="#E5484D"/>
      <path d="M49 48C40 36 30 42 38 48ZM49 48C58 36 68 42 60 48Z" fill="#E5484D"/><path d="M86 82C78 72 70 78 78 82ZM86 82C94 72 102 78 94 82Z" fill="#fff"/>`)],
    ['zuckerstange', 'Zuckerstangen-Koralle', 90, { saison: 'advent' }, W(`
      ${T('M66 112V44C66 22 38 22 38 40', 14, '#FFFFFF')}<path d="M66 112V44C66 22 38 22 38 40" fill="none" stroke="#E5484D" stroke-width="14" stroke-dasharray="7 9"/>
      ${T('M86 112V78C86 66 74 66 74 76', 9, '#FFFFFF')}<path d="M86 112V78C86 66 74 66 74 76" fill="none" stroke="#3FBF7F" stroke-width="9" stroke-dasharray="5 6"/>
      <circle cx="26" cy="96" r="5" fill="#E3F7FF" stroke-width="3"/><circle cx="32" cy="82" r="3.500" fill="#E3F7FF" stroke-width="2.500"/>`)],
    ['glitzerkugel', 'Glitzerkugel', 160, { saison: 'advent' }, W(`
      <path d="M30 94H90L84 112H36Z" fill="#C98F5A"/><rect x="32" y="90" width="56" height="8" rx="3" fill="#FFD866"/>
      <circle cx="60" cy="56" r="36" fill="#CFF3FF" fill-opacity=".75"/>
      ${T('M50 86V70M50 78L42 70', 5, '#FF6B5E')}<path d="M64 86C62 76 70 70 76 74C80 78 78 86 76 86Z" fill="#FFD25A"/><path d="M56 60C60 54 70 54 74 60C70 66 60 66 56 60ZM74 60L80 55V65Z" fill="#FF9A2B" stroke-width="2.500"/>
      ${[[44, 34], [62, 28], [76, 42], [40, 54], [82, 60], [52, 46]].map(([x, y], i) => `<circle class="glitzer-k" cx="${x}" cy="${y}" r="2.200" fill="#FFE27A" stroke="none" style="animation-delay:-${(i * 0.6).toFixed(1)}s"/>`).join('')}
      <path d="M38 40A26 26 0 0 1 56 24" fill="none" stroke="#fff" stroke-width="4"/>
      <circle cx="60" cy="56" r="36" fill="none"/>`)]
  ];
  neu.forEach(([id, name, preis, opt, svg]) => { DEKO[id] = Object.assign({ id, name, preis, svg }, opt); });
  const mag = { weihnachtsbaum: ['finn', 'lumi', 'wobbel'], adventskranz: ['tilda', 'perla', 'glimmer'], geschenke: ['mimo', 'nixi'], zuckerstange: ['pip', 'brisa'], glitzerkugel: ['glimmer', 'aurelia'] };
  Object.keys(mag).forEach(d => mag[d].forEach(f => { if (LIEBLING[f] && LIEBLING[f].indexOf(d) < 0) LIEBLING[f].push(d); }));
})();
