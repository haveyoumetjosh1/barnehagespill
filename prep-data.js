/* Preposisjoner: regler og ord for «Hvor er katten?». Brukes av preposisjoner.html og Lekeveien. */
(function () {
  // dyrene, med navnet slik det står i setningen
  const ANIMALS = { katt: "katten", hund: "hunden", kanin: "kaninen", mus: "musa", gris: "grisen", and: "anda", hone: "høna", ape: "apen",
    rev: "reven", bjorn: "bjørnen", love: "løven", pingvin: "pingvinen", frosk: "frosken", ekorn: "ekornet", sau: "sauen", tiger: "tigeren" };
  const EASY_ANIMALS = ["katt", "hund", "kanin", "mus", "gris"];
  // hvilke ord som hører til hvert nivå
  const PICK_LEVELS = [["pa", "under", "i"], ["pa", "under", "i", "bak", "foran", "ved"], ["pa", "under", "i", "bak", "foran", "ved", "over", "mellom"]];
  const MOVE_LEVELS = [["pa", "under", "i"], ["pa", "under", "i", "ved", "foran"], ["pa", "under", "i", "ved", "foran", "over"]];
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const cap = t => t.charAt(0).toUpperCase() + t.slice(1);
  const refWord = (ref, prep) => ART.refWords[ref][prep === "mellom" ? 1 : 0];
  const animal = level => pick(level === 0 ? EASY_ANIMALS : Object.keys(ANIMALS));

  // «Velg bildet»: én riktig plassering og noen andre med samme ting og samme dyr
  function pickTask(level, avoid) {
    const allowed = PICK_LEVELS[level];
    let prep, ref;
    for (let g = 0; g < 30; g++) {
      prep = pick(allowed); ref = pick(Object.keys(ART.preps).filter(r => ART.preps[r].includes(prep)));
      if (prep + ref !== avoid) break;
    }
    const a = animal(level), n = [2, 3, 4][level];
    const others = shuffle(ART.preps[ref].filter(p => p !== prep && allowed.includes(p)));
    const more = shuffle(ART.preps[ref].filter(p => p !== prep && !allowed.includes(p)));
    const choices = shuffle([prep, ...others.concat(more).slice(0, n - 1)]);
    return { prep, ref, animal: a, choices, id: prep + ref,
      say: `${cap(ANIMALS[a])} er ${ART.prepWords[prep]} ${refWord(ref, prep)}.`,
      ask: `Hvor er ${ANIMALS[a]}?` };
  }
  // «Flytt dyret»: sett dyret et bestemt sted
  function moveTask(level, avoid) {
    const allowed = MOVE_LEVELS[level];
    let prep, ref;
    for (let g = 0; g < 30; g++) {
      prep = pick(allowed); ref = pick(Object.keys(ART.zones).filter(r => ART.zones[r][prep]));
      if (prep + ref !== avoid) break;
    }
    const a = animal(level);
    return { prep, ref, animal: a, id: prep + ref,
      say: prep === "over" ? `La ${ANIMALS[a]} hoppe over ${refWord(ref, prep)}.` : `Sett ${ANIMALS[a]} ${ART.prepWords[prep]} ${refWord(ref, prep)}.` };
  }
  // hvilken plassering et punkt (0–100) treffer
  function zoneAt(ref, x, y) {
    for (const [p, [x1, y1, x2, y2]] of Object.entries(ART.zones[ref])) if (x >= x1 && x <= x2 && y >= y1 && y <= y2) return p;
    return null;
  }
  window.PREP = { ANIMALS, pickTask, moveTask, zoneAt, shuffle, cap, refWord };
})();
