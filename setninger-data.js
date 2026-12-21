/* Setninger: ord, bilder og regler for bildesetningene.
   Brukes av setninger.html (Bildesetninger og Setning med hull) og av Lekeveien.
   En setning er en liste med ord: { role: "s"|"v"|"o", key, w, who } der who er hvem som gjør handlingen. */
(function () {
  const PEOPLE = [
    { key: "gutt", w: "Gutten", easy: 1 }, { key: "jente", w: "Jenta", easy: 1 }, { key: "baby", w: "Babyen", easy: 1 },
    { key: "mamma", w: "Mamma", easy: 1 }, { key: "pappa", w: "Pappa", easy: 1 }, { key: "bestemor", w: "Bestemor" }, { key: "bestefar", w: "Bestefar" }
  ];
  // tingene, med ordet slik det står i setningen
  const THINGS = {
    banan: "bananen", eple: "eplet", kake: "kaka", brod: "brødet", is: "is", suppe: "suppe", pizza: "pizza", gulrot: "gulrota",
    jordbaer: "jordbæret", kjeks: "kjeksen", ost: "osten", vaffel: "vaffelen", paere: "pæra", grot: "grøt", egg: "egget",
    melk: "melk", vann: "vann", juice: "juice",
    bok: "boka", ball: "ballen", hus: "huset", tre: "treet", tulipan: "blomsten", hand: "hendene", kopp: "koppen",
    sko: "skoen", bil: "bilen", seng: "senga", sokk: "sokken", stol: "stolen", hatt: "hatten", nokkel: "nøkkelen", klokke: "klokka"
  };
  const EASY_THINGS = ["banan", "eple", "kake", "is", "melk", "vann", "ball", "bok", "sko", "bil", "seng", "stol"];
  // handlingene: hvilke ting som passer etter dem (tom liste = står alene: «Jenta sover»)
  const VERBS = [
    { key: "spiser", w: "spiser", easy: 1, obj: ["banan", "eple", "kake", "brod", "is", "suppe", "pizza", "gulrot", "jordbaer", "kjeks", "ost", "vaffel", "paere", "grot", "egg"] },
    { key: "drikker", w: "drikker", easy: 1, obj: ["melk", "vann", "juice"] },
    { key: "leser", w: "leser", easy: 1, obj: ["bok"] },
    { key: "kaster", w: "kaster", easy: 1, obj: ["ball"] },
    { key: "sparker", w: "sparker", obj: ["ball"] },
    { key: "maler", w: "maler", obj: ["hus", "tre", "tulipan"] },
    { key: "vasker", w: "vasker", obj: ["hand", "kopp"] },
    { key: "sover", w: "sover", easy: 1, obj: [] },
    { key: "lop", w: "løper", easy: 1, obj: [] },
    { key: "hopper", w: "hopper", easy: 1, obj: [] },
    { key: "gar", w: "går", obj: [] },
    { key: "synger", w: "synger", obj: [] },
    { key: "sykler", w: "sykler", obj: [] },
    { key: "leker", w: "leker", obj: [] }
  ];
  const BABY_CAN = ["spiser", "drikker", "sover", "leker", "synger"];
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const verb = k => VERBS.find(v => v.key === k);
  const okFor = (p, v) => p.key !== "baby" || BABY_CAN.includes(v.key);

  // lager en setning. level 0 = lett, 1 = middels, 2 = vanskelig. needObj: må ha en ting til slutt
  function make(level, needObj, avoid) {
    for (let guard = 0; guard < 50; guard++) {
      const people = PEOPLE.filter(p => level > 0 || p.easy);
      const verbs = VERBS.filter(v => (level > 0 || v.easy) && (!needObj || v.obj.length));
      const p = pick(people), v = pick(verbs.filter(x => okFor(p, x)));
      if (!v) continue;
      const objs = v.obj.filter(o => level > 0 || EASY_THINGS.includes(o) || v.obj.length < 4);
      const s = [{ role: "s", key: p.key, w: p.w }, { role: "v", key: v.key, w: v.w, who: p.key }];
      if (objs.length) { const o = pick(objs); s.push({ role: "o", key: o, w: THINGS[o] }); }
      if (avoid && text(s) === avoid) continue;
      return s;
    }
  }
  const text = s => s.map(x => x.w).join(" ");
  // bilde + ord til ett ord i setningen
  const pic = x => x.who ? ART.act(x.key, x.who) : ART.svg(x.key);
  const cardHTML = (x, cls = "") => `<div class="wcard ${cls}" data-role="${x.role}" data-key="${x.key}" data-say="${esc(x.w)}">${pic(x)}<span>${esc(x.w)}</span></div>`;
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  // valg til hullet: det riktige og noen som IKKE passer (så bare ett svar er riktig)
  function gapChoices(s, gi, n) {
    const x = s[gi];
    let wrong = [];
    if (x.role === "o") {
      const v = verb(s[1].key);
      wrong = Object.keys(THINGS).filter(k => !v.obj.includes(k)).map(k => ({ role: "o", key: k, w: THINGS[k] }));
      wrong = shuffle(wrong).sort((a, b) => EASY_THINGS.includes(b.key) - EASY_THINGS.includes(a.key));
    } else if (x.role === "v") {
      const o = s[2] && s[2].key;
      wrong = VERBS.filter(v => v.key !== x.key && !(o && v.obj.includes(o)) && (o ? true : v.obj.length)).map(v => ({ role: "v", key: v.key, w: v.w, who: x.who }));
      wrong = shuffle(wrong);
    }
    return shuffle([x, ...wrong.slice(0, n - 1)]);
  }
  // andre ord som kan stå på samme plass (for «Bytt ord»)
  function swaps(s, i) {
    const x = s[i];
    if (x.role === "s") return PEOPLE.filter(p => okFor(p, verb(s[1].key))).map(p => ({ role: "s", key: p.key, w: p.w }));
    if (x.role === "v") return VERBS.filter(v => okFor(PEOPLE.find(p => p.key === s[0].key), v) && (s[2] ? v.obj.length : !v.obj.length)).map(v => ({ role: "v", key: v.key, w: v.w, who: s[0].key }));
    return verb(s[1].key).obj.map(k => ({ role: "o", key: k, w: THINGS[k] }));
  }
  // bytt ett ord, og ordne resten så setningen fortsatt gir mening
  function swap(s, i, y) {
    s = s.map(x => ({ ...x }));
    s[i] = { ...y };
    if (y.role === "s") s[1].who = y.key;
    if (y.role === "v") {
      const v = verb(y.key);
      if (s[2] && !v.obj.includes(s[2].key)) { const o = pick(v.obj); s[2] = { role: "o", key: o, w: THINGS[o] }; }
    }
    return s;
  }
  // utskrift: setningsstrimler, to på hvert liggende A4-ark
  const STRIP_CSS = `
    #stripArea { display: none; }
    @media print {
      @page { size: A4 landscape; margin: 10mm; }
      html, body { background: #fff !important; height: auto !important; display: block !important; }
      body > *:not(#stripArea) { display: none !important; }
      #stripArea { display: block !important; }
      .strip { height: 90mm; border: 1.5px dashed #9AA4B4; border-radius: 5mm; display: flex; align-items: center; justify-content: center; gap: 10mm;
        margin-bottom: 8mm; break-inside: avoid; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .strip:nth-child(2n) { break-after: page; page-break-after: always; }
      .strip:last-child { break-after: auto; page-break-after: auto; }
      .strip .wcard { width: 62mm; text-align: center; font-size: 26pt; font-weight: bold; color: #1E2A4A; background: none; box-shadow: none; padding: 0; }
      .strip .wcard .art { width: 56mm; height: 56mm; display: block; margin: 0 auto 2mm; }
      .strip .gap { width: 56mm; height: 56mm; border: 1.5px solid #1E2A4A; border-radius: 4mm; margin: 0 auto 2mm; }
    }`;
  function printStrips(list, gapRole) {
    let area = document.getElementById("stripArea");
    if (!area) {
      area = document.createElement("div"); area.id = "stripArea"; document.body.appendChild(area);
      const st = document.createElement("style"); st.textContent = STRIP_CSS; document.head.appendChild(st);
      addEventListener("afterprint", () => { area.innerHTML = ""; });
    }
    area.innerHTML = list.map(s => `<div class="strip">${s.map(x => gapRole && x.role === gapRole
      ? `<div class="wcard"><div class="gap"></div><span>&nbsp;</span></div>` : cardHTML(x)).join("")}</div>`).join("");
    setTimeout(() => window.print(), 60);
  }
  window.SETN = { make, text, pic, cardHTML, gapChoices, swaps, swap, printStrips, shuffle, esc };
})();
