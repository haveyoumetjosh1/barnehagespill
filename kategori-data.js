/* Kategorier og memory-par for fase 3. Brukes av kategori.html, memory.html og Lekeveien. */
(function () {
  // navnet på hver tegning, slik barna sier det
  const NAVN = {
    hund: "hund", katt: "katt", ku: "ku", gris: "gris", hest: "hest", sau: "sau", hone: "høne", and: "and", mus: "mus", kanin: "kanin",
    rev: "rev", bjorn: "bjørn", love: "løve", elefant: "elefant", sjiraff: "sjiraff", ape: "ape", pingvin: "pingvin", frosk: "frosk", fisk: "fisk", ugle: "ugle", bie: "bie",
    brod: "brød", ost: "ost", egg: "egg", melk: "melk", kake: "kake", pizza: "pizza", kjeks: "kjeks", vaffel: "vaffel", grot: "grøt", is: "is", suppe: "suppe", juice: "juice",
    sko: "sko", sokk: "sokk", hatt: "hatt", bukse: "bukse", kjole: "kjole", jakke: "jakke", lue: "lue", votter: "votter", genser: "genser", skjerf: "skjerf", stovler: "støvler",
    bil: "bil", bat: "båt", tog: "tog", fly: "fly", buss: "buss", sykkel: "sykkel", rakett: "rakett", traktor: "traktor", kano: "kano", helikopter: "helikopter", brannbil: "brannbil",
    nese: "nese", munn: "munn", hand: "hånd", tann: "tann", oye: "øye", ore: "øre", fot: "fot", arm: "arm", ben: "bein",
    seng: "seng", stol: "stol", kopp: "kopp", skje: "skje", kniv: "kniv", gaffel: "gaffel", tallerken: "tallerken", sofa: "sofa", lampe: "lampe", dusj: "dusj",
    sape: "såpe", tannborste: "tannbørste", klokke: "klokke", dor: "dør", nokkel: "nøkkel", pute: "pute",
    ball: "ball", bamse: "bamse", klosser: "klosser", botte: "bøtte og spade", tromme: "tromme", gitar: "gitar", terning: "terning",
    tre: "tre", gran: "grantre", fjell: "fjell", blad: "blad", stein: "stein", kongle: "kongle", sopp: "sopp", blomst: "blomst", tulipan: "tulipan", solsikke: "solsikke", hav: "hav",
    sol: "sol", sky: "sky", regn: "regn", sno: "snø", lyn: "lyn", regnbue: "regnbue", vind: "vind", snomann: "snømann", paraply: "paraply",
    eple: "eple", banan: "banan", paere: "pære", drue: "druer", jordbaer: "jordbær", appelsin: "appelsin", tomat: "tomat", gulrot: "gulrot", mais: "mais",
    agurk: "agurk", potet: "potet", brokkoli: "brokkoli", lok: "løk",
    bein: "kjøttbein", papir: "papir", blyant: "blyant", ski: "ski"
  };
  // fire sett med kategorier; hvert sett spilles for seg, så ingen ting hører til to kurver samtidig
  const SETT = [
    { id: "hverdag", navn: "Dyr, mat, klær og kjøretøy", kat: [
      { id: "dyr", om: "dyr", navn: "Dyr", farge: "#E8890C", ting: ["hund", "katt", "ku", "gris", "hest", "sau", "hone", "and", "mus", "kanin", "rev", "bjorn", "love", "elefant", "sjiraff", "ape", "pingvin", "frosk", "ugle"] },
      { id: "mat", om: "mat", navn: "Mat", farge: "#E8473F", ting: ["brod", "ost", "egg", "melk", "kake", "pizza", "kjeks", "vaffel", "grot", "is", "suppe", "eple", "banan", "gulrot"] },
      { id: "klaer", om: "klær", navn: "Klær", farge: "#2F6FDB", ting: ["sko", "sokk", "hatt", "bukse", "kjole", "jakke", "lue", "votter", "genser", "skjerf", "stovler"] },
      { id: "kjoretoy", om: "kjøretøy", navn: "Kjøretøy", farge: "#1F9E66", ting: ["bil", "bat", "tog", "fly", "buss", "sykkel", "rakett", "traktor", "helikopter", "brannbil"] }] },
    { id: "hjemme", navn: "Kropp, hjemme og leker", kat: [
      { id: "kropp", om: "deler av kroppen", navn: "Kroppen", farge: "#D9468F", ting: ["nese", "munn", "hand", "tann", "oye", "ore", "fot", "arm"] },
      { id: "hjem", om: "ting vi har hjemme", navn: "Hjemme", farge: "#8B5BD6", ting: ["seng", "stol", "kopp", "skje", "gaffel", "tallerken", "sofa", "lampe", "dusj", "tannborste", "klokke", "dor", "pute"] },
      { id: "leker", om: "leker", navn: "Leker", farge: "#E8890C", ting: ["ball", "bamse", "klosser", "botte", "tromme", "gitar", "terning"] }] },
    { id: "ute", navn: "Natur, vær, frukt og grønnsaker", kat: [
      { id: "natur", om: "ting fra naturen", navn: "Natur", farge: "#1F9E66", ting: ["tre", "gran", "fjell", "blad", "stein", "kongle", "sopp", "blomst", "tulipan", "solsikke"] },
      { id: "vaer", om: "vær", navn: "Vær", farge: "#2F6FDB", ting: ["sol", "sky", "regn", "sno", "lyn", "regnbue", "vind", "paraply"] },
      { id: "frukt", om: "frukt", navn: "Frukt", farge: "#E8473F", ting: ["eple", "banan", "paere", "drue", "jordbaer", "appelsin"] },
      { id: "gront", om: "grønnsaker", navn: "Grønnsaker", farge: "#3F9A3A", ting: ["tomat", "gulrot", "mais", "agurk", "potet", "brokkoli", "lok"] }] },
    { id: "former", navn: "Farger og former", former: true }
  ];
  // memory: to ting som hører sammen
  const PAR = [
    ["ape", "banan"], ["kanin", "gulrot"], ["mus", "ost"], ["katt", "fisk"], ["hund", "bein"], ["ku", "melk"], ["hone", "egg"], ["bie", "blomst"],
    ["dor", "nokkel"], ["sko", "sokk"], ["regn", "paraply"], ["sno", "ski"], ["seng", "pute"], ["tann", "tannborste"], ["blyant", "papir"],
    ["hand", "votter"], ["bat", "hav"], ["tallerken", "gaffel"]
  ];
  const EASY_PAR = ["ape", "kanin", "mus", "katt", "hund", "ku", "hone", "sko", "regn", "seng"];
  /* ---------- farger og former ---------- */
  const NEUTER = new Set(["hjerte", "rektangel"]);
  const FARGE_T = { rod: "rødt", bla: "blått", gul: "gult", gronn: "grønt", lilla: "lilla", oransje: "oransje" };
  const FARGE_PL = { rod: "røde", bla: "blå", gul: "gule", gronn: "grønne", lilla: "lilla", oransje: "oransje" };
  const FORM_PL = { sirkel: "sirkler", firkant: "firkanter", trekant: "trekanter", hjerte: "hjerter", stjerne: "stjerner", rektangel: "rektangler" };
  const isForm = k => k.startsWith("form:");
  function navn(k) {
    if (!isForm(k)) return NAVN[k] || k;
    const [, f, c] = k.split(":");
    return `${NEUTER.has(f) ? FARGE_T[c] : ART.colors[c][1]} ${ART.forms[f]}`;
  }
  const art = (k, cls = "") => { if (!isForm(k)) return ART.svg(k, cls); const [, f, c] = k.split(":"); return ART.form(f, c, cls); };
  // kategoriene i et sett; farger og former sorteres etter farge på lett/middels og etter form på vanskelig
  function cats(setId, level) {
    const s = SETT.find(x => x.id === setId) || SETT[0];
    if (!s.former) return s.kat;
    const F = Object.keys(ART.forms), C = Object.keys(ART.colors);
    if (level >= 2) return F.map(f => ({ id: "f:" + f, navn: ART.forms[f].charAt(0).toUpperCase() + ART.forms[f].slice(1), om: FORM_PL[f], form: f, farge: "#8C95A8", ting: C.map(c => `form:${f}:${c}`) }));
    return C.map(c => ({ id: "c:" + c, navn: ART.colors[c][1].charAt(0).toUpperCase() + ART.colors[c][1].slice(1), om: FARGE_PL[c], farge: ART.colors[c][0], ting: F.map(f => `form:${f}:${c}`) }));
  }
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // sortering: lett 2 kurver, middels 3, vanskelig opptil 4; tre ting i hver kurv
  function sortTask(setId, level) {
    const all = cats(setId, level), n = Math.min([2, 3, 4][level], all.length);
    const chosen = shuffle(all).slice(0, n);
    const items = shuffle(chosen.flatMap(c => shuffle(c.ting).slice(0, 3).map(k => ({ k, cat: c.id }))));
    return { cats: chosen, items };
  }
  // hva passer ikke: 3, 4 eller 5 like + én som ikke passer
  function oddTask(level, setId, avoid) {
    for (let g = 0; g < 20; g++) {
      const sid = setId || pick(SETT).id, all = cats(sid, level);
      const [main, odd] = shuffle(all);
      const same = shuffle(main.ting).slice(0, [3, 4, 5][level]), o = pick(odd.ting);
      if (o === avoid && g < 19) continue;
      return { items: shuffle([...same, o]), odd: o, main, oddCat: odd, id: o,
        say: "Hvilken passer ikke sammen med de andre?", why: `${navn(o).charAt(0).toUpperCase() + navn(o).slice(1)} passer ikke. De andre er ${main.om}.` };
    }
  }
  // memory: par som hører sammen, eller to like bilder
  function memoryPairs(level, kind) {
    const n = [6, 8, 12][level];
    if (kind === "like") {
      const pool = shuffle([...new Set(SETT.filter(s => !s.former).flatMap(s => s.kat.flatMap(c => c.ting)))]);
      return pool.slice(0, n).map(k => [k, k]);
    }
    const easy = PAR.filter(p => EASY_PAR.includes(p[0])), rest = PAR.filter(p => !EASY_PAR.includes(p[0]));
    return (level === 0 ? shuffle(easy) : shuffle(easy).concat(shuffle(rest))).slice(0, n);
  }
  window.KAT = { NAVN, SETT, PAR, EASY_PAR, navn, art, cats, sortTask, oddTask, memoryPairs, shuffle, pick };
})();
