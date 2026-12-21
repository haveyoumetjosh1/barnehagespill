/* Kunst: egne tegninger for spillene, laget som SVG (ingen emojier).
   Stil: myk, flat tegnestil uten streker. Flate farger, en mørkere skygge nede til høyre,
   store hoder, små runde kropper og en myk skygge på bakken.
   Bruk: ART.svg("rev") gir en <svg>, ART.animals er lista over dyr (brukes også som avatarer). */
(function () {
  const wrap = (inner, cls = "") => `<svg class="art ${cls}" viewBox="0 0 100 100" aria-hidden="true">${inner}</svg>`;
  /* ================= NY STIL: myk, flat, uten streker =================
     Hver form tegnes i en mørkere skyggefarge, og den lyse fargen legges oppå litt opp og til venstre,
     klippet til formen. Da blir det en myk skygge-halvmåne nede til høyre, slik som i forbildet. */
  let uid = 0;
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const dk = (h, a = .13) => { if (/^#[0-9a-f]{3}$/i.test(h)) h = "#" + [...h.slice(1)].map(c => c + c).join(""); if (!/^#[0-9a-f]{6}$/i.test(h)) return h; const [r, g, b] = hex(h), t = [0x24, 0x34, 0x5F];
    return "#" + [r, g, b].map((v, i) => Math.round(v * (1 - a) + t[i] * a).toString(16).padStart(2, "0")).join(""); };
  const sh = (shape, light, dx = -5, dy = -4.5) => { const id = "a" + (++uid);
    return `<clipPath id="${id}">${shape("#000")}</clipPath><g clip-path="url(#${id})">${shape(dk(light))}<g transform="translate(${dx} ${dy})">${shape(light)}</g></g>`; };
  const clip = (shape, inner) => { if (!inner) return ""; const id = "k" + (++uid); return `<clipPath id="${id}">${shape("#000")}</clipPath><g clip-path="url(#${id})">${inner}</g>`; };
  const el = (cx, cy, rx, ry, rot) => f => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}"${rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : ""}/>`;
  const ci = (cx, cy, r) => el(cx, cy, r, r);
  const rr = (x, y, w, h, r) => f => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
  const pa = d => f => `<path d="${d}" fill="${f}"/>`;
  const multi = (...s) => f => s.map(x => x(f)).join("");
  const DARK = "#2B2E3B";
  const ground = (cx = 52, cy = 93, rx = 36) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${(rx * .13).toFixed(1)}" fill="#1E3C78" opacity=".15"/>`;
  const eye = (x, y, s = 1) => `<ellipse cx="${x}" cy="${y}" rx="${(6.5 * s).toFixed(2)}" ry="${(8 * s).toFixed(2)}" fill="${DARK}"/><circle cx="${(x + 2 * s).toFixed(2)}" cy="${(y - 3 * s).toFixed(2)}" r="${(2.5 * s).toFixed(2)}" fill="#fff"/>`;
  const eyeW = (x, y, s = 1) => `<ellipse cx="${x}" cy="${y}" rx="${(8 * s).toFixed(2)}" ry="${(9 * s).toFixed(2)}" fill="#fff"/>` + eye(x + .5 * s, y + .8 * s, s * .68);
  const blush = (x, y, s = 1) => `<ellipse cx="${x}" cy="${y}" rx="${4.6 * s}" ry="${2.7 * s}" fill="#F7A3A7" opacity=".75"/>`;
  const line = (d, c, w = 2.2) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const fill = (d, c) => `<path d="${d}" fill="${c}"/>`;
  const bumpShape = (cx, cy, R, r, n) => { const s = [ci(cx, cy, R + r * .25)];
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; s.push(ci(+(cx + Math.cos(a) * R).toFixed(1), +(cy + Math.sin(a) * R).toFixed(1), r)); } return multi(...s); };
  const mirrorX = (d, m = 76) => d.replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g, (_, x, y) => `${+(m - x).toFixed(2)} ${y}`);

  /* ---------- firbeinte: samme oppskrift, ulike detaljer ---------- */
  const HEAD = el(38, 44, 27, 24), BODY = el(62, 70, 25, 15.5);
  const EARS = {
    round: (c, inn) => sh(ci(18, 24, 9), c) + sh(ci(58, 24, 9), c) + (inn ? `<circle cx="18" cy="24" r="4.5" fill="${inn}"/><circle cx="58" cy="24" r="4.5" fill="${inn}"/>` : ""),
    pointy: (c, inn) => sh(pa("M12 36 Q11 14 17 8 Q26 11 35 22Z"), c) + sh(pa(mirrorX("M12 36 Q11 14 17 8 Q26 11 35 22Z")), c) +
      (inn ? fill("M17 30 Q17 18 19 14 Q24 17 29 23Z", inn) + fill(mirrorX("M17 30 Q17 18 19 14 Q24 17 29 23Z"), inn) : ""),
    side: (c, inn) => sh(el(11, 38, 11, 6, -25), c) + sh(el(65, 38, 11, 6, 25), c) +
      (inn ? `<ellipse cx="12" cy="38" rx="6.5" ry="3.2" fill="${inn}" transform="rotate(-25 12 38)"/><ellipse cx="64" cy="38" rx="6.5" ry="3.2" fill="${inn}" transform="rotate(25 64 38)"/>` : ""),
    long: (c, inn) => sh(el(28, 17, 6.5, 15, -8), c) + sh(el(48, 17, 6.5, 15, 8), c) +
      `<ellipse cx="28" cy="18" rx="3" ry="10" fill="${inn}" transform="rotate(-8 28 18)"/><ellipse cx="48" cy="18" rx="3" ry="10" fill="${inn}" transform="rotate(8 48 18)"/>`,
    mouse: (c, inn) => sh(ci(14, 24, 13), c) + sh(ci(62, 24, 13), c) + `<circle cx="14" cy="24" r="8" fill="${inn}"/><circle cx="62" cy="24" r="8" fill="${inn}"/>`,
    big: (c, inn) => sh(el(12, 47, 14, 19), c) + sh(el(64, 47, 14, 19), c) + `<ellipse cx="13" cy="47" rx="8" ry="12" fill="${inn}"/><ellipse cx="63" cy="47" rx="8" ry="12" fill="${inn}"/>`,
    monkey: (c, inn) => sh(ci(12, 46, 8), c) + sh(ci(64, 46, 8), c) + `<circle cx="12" cy="46" r="4.5" fill="${inn}"/><circle cx="64" cy="46" r="4.5" fill="${inn}"/>`,
    none: () => ""
  };
  const FLOPPY = c => sh(el(14, 47, 8, 15, 18), c) + sh(el(62, 47, 8, 15, -18), c);
  const TAILS = {
    thin: (c, tuft) => line("M83 66 Q94 62 92 50", dk(c), 3.4) + (tuft ? `<ellipse cx="92" cy="48" rx="3.4" ry="5" fill="${tuft}"/>` : ""),
    long: (c, tuft) => line("M84 68 Q99 62 93 44", c, 4) ,
    fluffy: (c, tuft) => sh(pa("M80 72 Q102 68 97 44 Q93 32 83 39 Q90 56 77 64Z"), c) + (tuft ? fill("M97 44 Q93 32 83 39 Q86 44 88 49 Q93 49 97 44Z", tuft) : ""),
    curly: c => line("M85 66 q7 -1 6 -7 q-1 -5 -6 -2 q-2 3 2 4", dk(c, .25), 2.6),
    puff: c => sh(ci(86, 66, 6.5), c),
    hair: (c, tuft) => sh(pa("M82 63 Q98 64 95 88 Q88 78 80 72Z"), tuft || c),
    squirrel: (c, tuft) => sh(pa("M76 80 Q104 72 96 34 Q90 16 72 25 Q88 44 74 64Z"), c) + (tuft ? fill("M96 34 Q90 16 72 25 Q78 30 82 34 Q90 32 96 34Z", tuft) : ""),
    none: () => ""
  };
  function quad(o) {
    const B = o.body, H = o.head || B, L = o.legs || B, hoof = o.hoof ? (x, y = 88) => `<rect x="${x}" y="${y}" width="9" height="5.5" rx="2.6" fill="${o.hoof}"/>` : () => "";
    let s = ground();
    s += (TAILS[o.tail || "thin"])(o.tailColor || B, o.tuft);
    [66, 76].forEach(x => s += `<rect x="${x}" y="76" width="9" height="17" rx="4.5" fill="${dk(L, .2)}"/>` + hoof(x));
    s += sh(BODY, B, -6, -5);
    if (o.belly) s += clip(BODY, `<ellipse cx="60" cy="83" rx="19" ry="9" fill="${o.belly}"/>`);
    s += clip(BODY, o.onBody);
    [43, 54].forEach(x => s += sh(rr(x, 77, 9, 16, 4.5), L, -3, -2) + hoof(x));
    s += o.behind || "";
    s += (EARS[o.ears || "round"])(o.earColor || H, o.earIn);
    if (o.headFn) s += o.headFn();
    else {
      s += sh(HEAD, H, -6, -5);
      s += clip(HEAD, o.onHead);
      if (o.floppy) s += FLOPPY(o.floppy);
      s += o.afterHead || "";
      const [mx, my, mrx, mry] = o.muzzlePos || [38, 55.5, 13, 9.5];
      if (o.muzzle) s += sh(el(mx, my, mrx, mry), o.muzzle, -3, -3);
      const nose = o.nose || "dot";
      if (nose === "dot") s += `<ellipse cx="38" cy="${my - 4.5}" rx="4.4" ry="3.1" fill="${o.noseColor || DARK}"/>` + line(`M34 ${my + .5} Q38 ${my + 4} 42 ${my + .5}`, dk(o.muzzle || H, .4), 1.8);
      if (nose === "pink") s += `<path d="M35 ${my - 5} L41 ${my - 5} L38 ${my - 1.5}Z" fill="#E8738A"/>` + line(`M34 ${my + .5} Q36 ${my + 2.5} 38 ${my - 1.5} Q40 ${my + 2.5} 42 ${my + .5}`, dk(o.muzzle || H, .4), 1.6);
      if (nose === "nostrils") s += `<ellipse cx="${mx - 5}" cy="${my - 1}" rx="2.2" ry="1.6" fill="${dk(o.muzzle, .45)}"/><ellipse cx="${mx + 5}" cy="${my - 1}" rx="2.2" ry="1.6" fill="${dk(o.muzzle, .45)}"/>` +
        line(`M${mx - 4} ${my + 4} Q${mx} ${my + 6.5} ${mx + 4} ${my + 4}`, dk(o.muzzle, .45), 1.8);
      if (o.whiskers) s += line("M22 55 L12 53 M22 59 L12 61 M54 55 L64 53 M54 59 L64 61", "#fff", 1.3);
      s += o.eyes || (eye(28.5, 42.5, .72) + eye(47.5, 42.5, .72));
      if (!o.noBlush) s += blush(21, 52) + blush(55, 52);
    }
    return s + (o.front || "");
  }

  /* ---------- dyrene (samme nøkler og rekkefølge som før) ---------- */
  const A = {
    hund: () => quad({ body: "#E3A462", belly: "#FFF3E2", muzzle: "#FFF3E2", ears: "none", floppy: "#9A5E34", tail: "thin",
      onHead: `<ellipse cx="49" cy="38" rx="9" ry="8" fill="#FFF3E2"/>` }),
    katt: () => quad({ body: "#F4A259", belly: "#FFF3E2", muzzle: "#FFF3E2", muzzlePos: [38, 55, 10, 7.5], ears: "pointy", earIn: "#F7B6C2", nose: "pink", whiskers: true, tail: "long",
      onHead: line("M32 22 L33 29 M38 21 L38 28 M44 22 L43 29", "#DC8A3E", 2.6), onBody: line("M66 56 Q70 63 66 70 M76 57 Q80 64 77 70", "#DC8A3E", 3) }),
    ku: () => quad({ body: "#FFFFFF", muzzle: "#F7A9AD", muzzlePos: [38, 56, 15, 10.5], nose: "nostrils", ears: "side", earIn: "#F5A5A8", hoof: "#3A3E4D", tail: "thin", tuft: DARK,
      behind: fill("M25 26 Q18 14 23 6 Q31 15 34 23Z", "#F2A33A") + fill("M51 23 Q58 14 53 6 Q45 15 42 23Z", "#F2A33A"),
      onHead: fill("M10 40 Q12 22 28 22 Q34 32 26 42 Q16 48 10 40Z", DARK), onBody: fill("M66 55 Q80 54 84 64 Q80 74 68 70 Q60 62 66 55Z M46 72 Q54 70 56 78 Q52 86 44 82Z", DARK) }),
    gris: () => quad({ body: "#F7B3C0", ears: "pointy", earColor: "#F29CAE", muzzle: "#F28FA4", muzzlePos: [38, 54, 9.5, 7], nose: "nostrils", hoof: "#E58FA0", tail: "curly" }),
    hest: () => quad({ body: "#B97A4A", muzzle: "#E3B48A", muzzlePos: [38, 57, 14, 10.5], nose: "nostrils", ears: "pointy", earIn: "#8E5A34", hoof: "#4A3329", tail: "hair", tuft: "#5A3A28",
      afterHead: fill("M22 24 Q36 12 54 20 Q46 22 42 31 Q36 22 22 24Z", "#5A3A28") }),
    sau: () => {
      const WOOL = "#F6F1E7", wool = bumpShape(60, 64, 20, 11, 10), head = el(30, 50, 14, 16);
      return ground() + `<rect x="66" y="80" width="8" height="13" rx="4" fill="#3A3E4D"/><rect x="76" y="78" width="8" height="14" rx="4" fill="#3A3E4D"/>` +
        sh(wool, WOOL, -6, -6) + `<rect x="44" y="80" width="8" height="13" rx="4" fill="#4A4E5E"/><rect x="54" y="81" width="8" height="12" rx="4" fill="#4A4E5E"/>` +
        sh(el(13, 46, 9, 5, -20), "#4A4E5E") + sh(el(47, 46, 9, 5, 20), "#4A4E5E") +
        sh(head, "#4A4E5E", -4, -4) + sh(bumpShape(30, 34, 8, 6, 6), WOOL, -3, -3) +
        eyeW(25, 50, .58) + eyeW(36, 50, .58) + `<ellipse cx="30.5" cy="59" rx="3" ry="2" fill="#F5A5A8"/>`;
    },
    hone: () => ground(52, 92, 30) + line("M44 82 L44 91 M60 82 L60 91", "#F2A33A", 3.4) +
      sh(pa("M74 52 Q94 36 92 60 Q88 70 78 66Z"), "#FFFFFF") +
      fill("M37 22 Q36 11 44 14 Q47 5 54 14 Q61 10 59 24Z", "#EE5A4A") +
      sh(el(52, 58, 29, 27), "#FFFFFF", -6, -5) + sh(el(64, 64, 12, 8, -15), "#F1F3F7", -3, -3) +
      eye(38, 48, .6) + eye(54, 48, .6) + fill("M42 54 L51 54 L46.5 60Z", "#F2A33A") + `<ellipse cx="46.5" cy="63.5" rx="3" ry="4.5" fill="#EE5A4A"/>` + blush(32, 57) + blush(60, 57),
    and: () => ground(54, 92, 30) + `<ellipse cx="46" cy="90" rx="7" ry="3.5" fill="#F2902A"/><ellipse cx="62" cy="90" rx="7" ry="3.5" fill="#F2902A"/>` +
      sh(pa("M80 62 L94 52 L90 70Z"), "#F7D23E") + sh(el(58, 70, 28, 19), "#F7D23E", -6, -5) + sh(el(66, 70, 12, 8, -12), "#F2C12E", -3, -3) +
      sh(ci(38, 42, 20), "#F7D23E", -5, -4) + eye(31, 39, .62) + eye(46, 39, .62) + sh(el(38, 52, 10, 5), "#F2902A", -2, -2) + blush(26, 48) + blush(51, 48),
    mus: () => quad({ body: "#B8C0CE", belly: "#E4E8EF", ears: "mouse", earIn: "#F7B6C2", muzzle: "#E4E8EF", muzzlePos: [38, 55, 10, 7.5], nose: "dot", noseColor: "#E8738A", whiskers: true, tail: "long", tailColor: "#F2A7B5" }),
    kanin: () => quad({ body: "#FFFFFF", ears: "long", earIn: "#F7B6C2", muzzle: "#F4F6FA", muzzlePos: [38, 55, 10, 7.5], nose: "pink", tail: "puff",
      afterHead: "", front: `<rect x="35.5" y="58" width="5" height="4.5" rx="1.2" fill="#fff" opacity=".9"/>` }),
    rev: () => quad({ body: "#F28C38", belly: "#FFF6EC", legs: "#5A3D30", ears: "pointy", earIn: "#4A3329", tail: "fluffy", tuft: "#FFF6EC",
      onHead: fill("M8 46 Q24 50 34 62 L38 72 L20 66 Q8 58 8 46Z", "#FFF6EC") + fill(mirrorX("M8 46 Q24 50 34 62 L38 72 L20 66 Q8 58 8 46Z"), "#FFF6EC") }),
    bjorn: () => quad({ body: "#A86B42", ears: "round", earIn: "#D9A27A", muzzle: "#E3B48A", tail: "none" }),
    ulv: () => quad({ body: "#9AA3B5", belly: "#E6EAF1", ears: "pointy", earIn: "#E6EAF1", muzzle: "#E6EAF1", tail: "fluffy", tuft: "#E6EAF1" }),
    love: () => quad({ body: "#F2B54A", ears: "round", earIn: "#E0973A", muzzle: "#FBE3A6", noseColor: "#7A4A2A", tail: "thin", tuft: "#C9772E",
      behind: sh(bumpShape(38, 44, 25, 10, 12), "#D9822E", -5, -5) }),
    tiger: () => quad({ body: "#F2902A", belly: "#FFFFFF", muzzle: "#FFFFFF", ears: "round", earIn: "#FFFFFF", noseColor: "#E8738A", tail: "thin", tuft: DARK,
      onHead: fill("M36 20 L38 28 L40 20Z M28 22 L32 29 L33 22Z M44 22 L44 29 L48 22Z M10 40 L20 43 L11 46Z M66 40 L56 43 L65 46Z", "#3A2E2A"),
      onBody: fill("M64 54 L67 64 L71 54Z M74 55 L76 64 L80 56Z M84 60 L80 68 L87 66Z", "#3A2E2A") }),
    elefant: () => quad({ body: "#A7B2C6", ears: "big", earIn: "#F0C4CF", tail: "thin", nose: "none", noBlush: true,
      afterHead: sh(pa("M31 48 Q27 70 36 82 Q44 90 49 82 Q41 72 45 49Z"), "#B8C2D3", -2, -2) + line("M33 62 L41 61 M34 70 L42 68 M37 77 L44 75", "#8E9AB0", 1.8) + blush(22, 50) + blush(54, 50) }),
    sjiraff: () => quad({ body: "#F5C04A", tail: "thin", tuft: "#8A5A3B", hoof: "#8A5A3B", ears: "none",
      onBody: fill("M66 58 Q72 56 73 62 Q68 66 64 62Z M78 64 Q84 62 84 68 Q78 72 76 67Z M54 70 Q60 68 60 74 Q55 78 52 73Z", "#D9893A"),
      headFn: () => sh(pa("M42 74 L32 30 L46 28 L56 70Z"), "#F5C04A", -3, -2) + clip(pa("M42 74 L32 30 L46 28 L56 70Z"), fill("M40 44 Q45 42 46 47 Q42 51 39 48Z M44 60 Q49 58 50 63 Q46 67 43 64Z", "#D9893A")) +
        line("M33 12 L31 4 M45 12 L47 4", "#C9893A", 3) + `<circle cx="31" cy="4" r="3" fill="#8A5A3B"/><circle cx="47" cy="4" r="3" fill="#8A5A3B"/>` +
        sh(el(23, 18, 8, 4, -25), "#F5C04A") + sh(el(55, 18, 8, 4, 25), "#F5C04A") +
        sh(el(39, 22, 17, 14), "#F5C04A", -4, -4) + sh(el(39, 30, 11, 7), "#E9B072", -2, -2) +
        `<ellipse cx="35" cy="29" rx="1.8" ry="1.3" fill="#9A6A40"/><ellipse cx="43" cy="29" rx="1.8" ry="1.3" fill="#9A6A40"/>` + eye(32, 19, .55) + eye(46, 19, .55) + blush(26, 25, .8) + blush(52, 25, .8) }),
    ape: () => quad({ body: "#8A5A3B", ears: "monkey", earIn: "#F3C9A0", tail: "curly", nose: "none", noBlush: true,
      onHead: sh(pa("M38 36 Q48 28 56 36 Q62 48 54 62 Q38 72 22 62 Q14 48 20 36 Q28 28 38 36Z"), "#F3C9A0", -3, -3),
      afterHead: `<ellipse cx="35" cy="53" rx="1.8" ry="1.4" fill="#9A6A40"/><ellipse cx="41" cy="53" rx="1.8" ry="1.4" fill="#9A6A40"/>` + line("M32 58 Q38 62 44 58", "#9A6A40", 2) + blush(24, 52) + blush(52, 52) }),
    pingvin: () => ground(50, 93, 28) + `<ellipse cx="40" cy="90" rx="8" ry="4" fill="#F2902A"/><ellipse cx="60" cy="90" rx="8" ry="4" fill="#F2902A"/>` +
      sh(el(22, 62, 7, 15, 20), "#2C3550") + sh(el(78, 62, 7, 15, -20), "#2C3550") +
      sh(el(50, 56, 27, 33), "#34405F", -6, -5) + clip(el(50, 56, 27, 33), sh(multi(el(50, 66, 19, 24), ci(41, 40, 11), ci(59, 40, 11)), "#FFFFFF", -4, -4)) +
      eye(42, 40, .6) + eye(58, 40, .6) + fill("M45 47 L55 47 L50 53Z", "#F2A33A") + blush(36, 49) + blush(64, 49),
    frosk: () => ground(50, 92, 36) + sh(el(20, 80, 12, 8, -15), "#5DB33F") + sh(el(80, 80, 12, 8, 15), "#5DB33F") +
      sh(multi(el(50, 64, 34, 24), ci(32, 38, 13), ci(68, 38, 13)), "#6CC24A", -6, -5) + clip(el(50, 64, 34, 24), `<ellipse cx="50" cy="80" rx="22" ry="12" fill="#CDEFB0"/>`) +
      eye(32, 38, .85) + eye(68, 38, .85) + line("M34 60 Q50 72 66 60", "#3E8A2C", 2.6) + blush(25, 56, 1.1) + blush(75, 56, 1.1) +
      sh(el(36, 86, 8, 4.5), "#6CC24A", -2, -2) + sh(el(64, 86, 8, 4.5), "#6CC24A", -2, -2),
    skilpadde: () => ground(50, 90, 40) + sh(el(28, 82, 8, 7), "#8FD07C") + sh(el(70, 82, 8, 7), "#8FD07C") + sh(el(16, 74, 7, 4), "#8FD07C") +
      sh(ci(84, 56, 12), "#8FD07C", -3, -3) + eye(86, 53, .55) + line("M83 61 Q87 63.5 91 60", "#5E9E4C", 1.8) + blush(80, 61, .7) +
      sh(pa("M14 76 Q16 34 50 34 Q84 34 86 76Z"), "#4FA35F", -6, -5) +
      clip(pa("M14 76 Q16 34 50 34 Q84 34 86 76Z"), fill("M38 52 L50 44 L62 52 L58 66 L42 66Z M20 66 L30 58 L36 70Z M80 66 L70 58 L64 70Z", "#6DBE6F")) +
      sh(rr(10, 72, 80, 9, 4.5), "#8FD07C", -2, -2),
    fisk: () => sh(pa("M70 52 L92 34 Q96 52 92 70Z"), "#F28C2A") + sh(pa("M36 34 Q48 18 62 34Z"), "#F28C2A") + sh(pa("M44 70 Q52 82 60 70Z"), "#F28C2A") +
      sh(el(44, 52, 32, 22), "#F7A63A", -6, -5) + clip(el(44, 52, 32, 22), fill("M50 30 Q58 52 50 74 L58 74 Q66 52 58 30Z", "#FFF3E2")) +
      eye(28, 47, .8) + line("M14 58 Q18 61 22 57", "#C9701E", 2.2) + blush(30, 59),
    hai: () => sh(pa("M74 50 L95 30 L91 52 L95 74Z"), "#7D8EAA") + sh(pa("M40 36 L52 10 L64 36Z"), "#7D8EAA") +
      sh(pa("M4 54 Q16 30 50 30 Q74 30 86 50 Q74 72 50 72 Q16 72 4 54Z"), "#8C9DB8", -6, -5) +
      clip(pa("M4 54 Q16 30 50 30 Q74 30 86 50 Q74 72 50 72 Q16 72 4 54Z"), fill("M4 54 Q30 64 56 64 Q72 64 86 52 L86 74 L4 74Z", "#FFFFFF")) +
      sh(pa("M44 62 L52 78 L60 62Z"), "#7D8EAA") + eye(25, 46, .7) + line("M12 57 Q22 63 32 57", "#5E6F8C", 2.2) + blush(33, 53),
    hval: () => line("M46 26 Q42 14 34 14 M50 25 L50 8 M54 26 Q58 14 66 14", "#7CC6F0", 3.4) +
      sh(pa("M76 56 Q90 38 98 44 Q92 56 98 68 Q88 70 76 62Z"), "#3576C8") +
      sh(pa("M4 60 Q6 30 48 30 Q78 30 84 58 Q82 80 48 80 Q8 80 4 60Z"), "#3F86D8", -6, -5) +
      clip(pa("M4 60 Q6 30 48 30 Q78 30 84 58 Q82 80 48 80 Q8 80 4 60Z"), fill("M4 64 Q30 74 56 72 Q74 70 84 60 L84 82 L4 82Z", "#C5E6FA")) +
      eye(25, 51, .75) + line("M14 63 Q22 67 30 63", "#2A5FA8", 2.2) + blush(33, 58),
    delfin: () => sh(pa("M44 34 Q52 16 62 34Z"), "#5AA8DE") + sh(pa("M78 50 L96 38 L91 55 L96 70Z"), "#5AA8DE") +
      sh(pa("M2 58 L16 52 Q26 32 54 32 Q76 34 84 52 Q76 68 50 68 Q30 68 16 64Z"), "#6EB7E8", -6, -5) +
      clip(pa("M2 58 L16 52 Q26 32 54 32 Q76 34 84 52 Q76 68 50 68 Q30 68 16 64Z"), fill("M2 60 Q30 64 50 62 Q70 60 84 52 L84 70 L2 70Z", "#E0F2FD")) +
      sh(pa("M44 64 Q46 78 56 78 Q53 70 56 64Z"), "#5AA8DE") + eye(30, 46, .65) + line("M7 58 Q13 61 18 58", "#3F86C0", 2) + blush(36, 53),
    ugle: () => ground(50, 93, 28) + `<ellipse cx="42" cy="90" rx="6" ry="3.5" fill="#F2A33A"/><ellipse cx="58" cy="90" rx="6" ry="3.5" fill="#F2A33A"/>` +
      sh(multi(el(50, 58, 30, 32), pa("M22 40 L22 14 L40 30Z"), pa("M78 40 L78 14 L60 30Z")), "#A86B42", -6, -5) +
      sh(el(22, 62, 8, 16, 15), "#8E5634") + sh(el(78, 62, 8, 16, -15), "#8E5634") +
      clip(el(50, 58, 30, 32), `<ellipse cx="50" cy="74" rx="18" ry="16" fill="#E9C49A"/>` + line("M42 70 l3 3 l3 -3 M52 70 l3 3 l3 -3 M47 78 l3 3 l3 -3", "#C9955E", 2)) +
      `<circle cx="38" cy="46" r="12" fill="#fff"/><circle cx="62" cy="46" r="12" fill="#fff"/>` + eye(39, 47, .8) + eye(61, 47, .8) + fill("M45 55 L55 55 L50 62Z", "#F2A33A"),
    bie: () => ground(50, 92, 26) + `<ellipse cx="36" cy="28" rx="12" ry="16" fill="#DDF0FF" opacity=".9" transform="rotate(-25 36 28)"/><ellipse cx="64" cy="28" rx="12" ry="16" fill="#DDF0FF" opacity=".9" transform="rotate(25 64 28)"/>` +
      line("M43 36 Q39 22 33 19 M57 36 Q61 22 67 19", DARK, 2.4) + `<circle cx="33" cy="19" r="3.5" fill="${DARK}"/><circle cx="67" cy="19" r="3.5" fill="${DARK}"/>` +
      fill("M50 86 L46 80 L54 80Z", DARK) +
      sh(el(50, 60, 28, 24), "#F7D23E", -6, -5) + clip(el(50, 60, 28, 24), fill("M20 64 Q50 72 80 64 L80 72 Q50 80 20 72Z M24 78 Q50 86 76 78 L76 90 L24 90Z", DARK)) +
      eye(41, 50, .65) + eye(59, 50, .65) + line("M45 57 Q50 61 55 57", "#C99A10", 2) + blush(33, 57) + blush(67, 57),
    sommerfugl: () => sh(pa("M50 50 Q22 6 10 30 Q6 54 50 54Z"), "#9B6BE0") + sh(pa("M50 50 Q78 6 90 30 Q94 54 50 54Z"), "#9B6BE0") +
      sh(pa("M50 54 Q16 56 22 80 Q38 92 50 58Z"), "#E86FA8") + sh(pa("M50 54 Q84 56 78 80 Q62 92 50 58Z"), "#E86FA8") +
      `<circle cx="26" cy="32" r="5.5" fill="#fff" opacity=".85"/><circle cx="74" cy="32" r="5.5" fill="#fff" opacity=".85"/><circle cx="32" cy="72" r="4" fill="#FFD35C"/><circle cx="68" cy="72" r="4" fill="#FFD35C"/>` +
      line("M47 28 Q42 15 36 13 M53 28 Q58 15 64 13", DARK, 2.2) + sh(rr(45, 28, 10, 50, 5), "#3A3E54", -2, -2) + `<circle cx="50" cy="27" r="7" fill="#3A3E54"/>` + `<circle cx="47.5" cy="26" r="1.4" fill="#fff"/><circle cx="52.5" cy="26" r="1.4" fill="#fff"/>`,
    snegle: () => ground(52, 86, 40) + sh(pa("M8 84 Q10 70 30 70 L68 70 Q74 52 84 47 Q95 50 92 62 Q88 84 70 84Z"), "#B5DC6E", -4, -4) +
      line("M82 49 L80 34 M88 50 L92 35", "#9CC95A", 2.6) + `<circle cx="80" cy="33" r="4.5" fill="#fff"/><circle cx="92" cy="34" r="4.5" fill="#fff"/>` + eye(80.5, 33.5, .42) + eye(92.5, 34.5, .42) +
      line("M82 60 Q86 63 90 60", "#7EA84A", 2) + blush(80, 57, .7) +
      sh(ci(44, 50, 25), "#E08A4A", -5, -5) + line("M44 50 a5 5 0 1 1 5 5 a11 11 0 1 1 -11 -11 a17 17 0 1 1 17 17", "#F6B47E", 3),
    krabbe: () => ground(50, 90, 36) + line("M26 66 L12 74 M27 73 L14 84 M74 66 L88 74 M73 73 L86 84", "#D9483A", 3.4) +
      sh(pa("M24 54 Q6 48 8 30 Q16 22 25 30 L19 36 Q21 44 30 47Z"), "#EE5A4A") + sh(pa(mirrorX("M24 54 Q6 48 8 30 Q16 22 25 30 L19 36 Q21 44 30 47Z", 100)), "#EE5A4A") +
      line("M42 50 L40 34 M58 50 L60 34", "#D9483A", 3) + `<circle cx="40" cy="30" r="6.5" fill="#fff"/><circle cx="60" cy="30" r="6.5" fill="#fff"/>` + eye(40.5, 31, .55) + eye(60.5, 31, .55) +
      sh(el(50, 64, 29, 19), "#EE5A4A", -6, -5) + line("M43 66 Q50 71 57 66", "#B8382C", 2.2) + blush(35, 63) + blush(65, 63),
    krokodille: () => ground(50, 88, 44) + sh(el(28, 82, 7, 5), "#4FA34C") + sh(el(70, 82, 7, 5), "#4FA34C") +
      sh(pa("M6 60 Q6 48 26 48 L60 46 Q66 26 80 28 Q94 32 93 50 Q94 76 70 76 L16 76 Q6 76 6 60Z"), "#5DB55A", -5, -5) +
      clip(pa("M6 60 Q6 48 26 48 L60 46 Q66 26 80 28 Q94 32 93 50 Q94 76 70 76 L16 76 Q6 76 6 60Z"), fill("M6 66 L94 66 L94 80 L6 80Z", "#A6DB8C")) +
      fill("M14 62 L18 67 L22 62 L26 67 L30 62 L34 67 L38 62 L42 67 L46 62Z", "#FFFFFF") + line("M10 61 L56 61", "#3E8A3C", 2) +
      `<circle cx="13" cy="53" r="1.8" fill="${DARK}"/>` + sh(ci(76, 32, 10), "#5DB55A", -2, -2) + eye(77, 32, .65) +
      `<circle cx="50" cy="45" r="3" fill="#4C9E49"/><circle cx="62" cy="43" r="3" fill="#4C9E49"/>` + blush(68, 52),
    sebra: () => quad({ body: "#FFFFFF", muzzle: "#5A5F70", muzzlePos: [38, 57, 14, 10.5], nose: "nostrils", ears: "pointy", earIn: "#5A5F70", hoof: DARK, tail: "thin", tuft: DARK,
      afterHead: fill("M22 24 Q36 12 54 20 Q46 22 42 31 Q36 22 22 24Z", DARK),
      onHead: fill("M10 38 L22 40 L11 43Z M66 38 L54 40 L65 43Z M12 48 L22 49 L13 52Z M64 48 L54 49 L63 52Z", DARK),
      onBody: fill("M60 54 L64 66 L68 54Z M70 55 L73 66 L77 56Z M80 58 L80 68 L86 62Z M50 62 L56 70 L52 60Z", DARK) }),
    pinnsvin: () => ground(52, 92, 36) + `<rect x="34" y="80" width="8" height="12" rx="4" fill="#C99A72"/><rect x="66" y="80" width="8" height="12" rx="4" fill="#B5865F"/>` +
      sh(pa("M24 70 L16 52 L30 52 L26 34 L40 42 L46 24 L56 38 L66 24 L70 42 L84 34 L82 52 L94 54 L86 72 Q60 88 30 82Z"), "#7A4A2A", -5, -5) +
      sh(el(36, 64, 22, 18), "#E9C9A3", -4, -4) + sh(el(22, 70, 8, 6), "#F3DCC0", -2, -2) + `<circle cx="15" cy="70" r="3.4" fill="${DARK}"/>` +
      eye(30, 60, .6) + eye(44, 60, .6) + blush(38, 70),
    ekorn: () => quad({ body: "#E07B39", belly: "#FBE3C7", muzzle: "#FBE3C7", muzzlePos: [38, 55, 10, 7.5], ears: "pointy", earIn: "#FBE3C7", tail: "squirrel", tuft: "#F0A060" }),
    elg: () => quad({ body: "#8A5A3B", legs: "#7A4E32", muzzle: "#6B4430", muzzlePos: [38, 58, 15, 11], nose: "nostrils", ears: "side", earIn: "#B98060", hoof: "#3A2A22", tail: "none",
      behind: sh(pa("M26 26 Q12 24 7 10 L13 13 L13 4 L19 11 L22 3 L26 13 L31 11Z"), "#E3C48A") + sh(pa(mirrorX("M26 26 Q12 24 7 10 L13 13 L13 4 L19 11 L22 3 L26 13 L31 11Z")), "#E3C48A") })
  };
  // nye dyr som også brukes som ord i Stav ordet
  const N = {
    geit: () => quad({ body: "#F3EDE0", muzzle: "#F7C4C4", muzzlePos: [38, 57, 11, 8], nose: "nostrils", ears: "side", earIn: "#F5B5B5", hoof: "#8A7A66", tail: "puff",
      behind: fill("M28 26 Q20 12 8 14 Q20 18 24 30Z", "#B8A98E") + fill(mirrorX("M28 26 Q20 12 8 14 Q20 18 24 30Z"), "#B8A98E"),
      front: fill("M34 64 L38 76 L42 64Z", "#E3D6BE") }),
    panda: () => quad({ body: "#FFFFFF", legs: DARK, ears: "round", earColor: DARK, muzzle: "#FFFFFF", muzzlePos: [38, 56, 10, 7.5], tail: "none",
      onBody: `<ellipse cx="46" cy="70" rx="9" ry="17" fill="${DARK}"/>`,
      eyes: `<ellipse cx="28" cy="43" rx="7" ry="8.5" fill="${DARK}" transform="rotate(25 28 43)"/><ellipse cx="48" cy="43" rx="7" ry="8.5" fill="${DARK}" transform="rotate(-25 48 43)"/>` +
        `<circle cx="28.5" cy="42.5" r="3.4" fill="#fff"/><circle cx="29" cy="43" r="2" fill="${DARK}"/><circle cx="47.5" cy="42.5" r="3.4" fill="#fff"/><circle cx="48" cy="43" r="2" fill="${DARK}"/>` }),
    fugl: () => ground(52, 92, 26) + line("M46 80 L44 91 M58 80 L60 91", "#F2902A", 3) + sh(pa("M28 58 L6 46 L10 68Z"), "#3F86D8") +
      sh(ci(52, 56, 26), "#5FB0E8", -6, -5) + clip(ci(52, 56, 26), `<ellipse cx="56" cy="72" rx="18" ry="12" fill="#DDF0FF"/>`) +
      sh(pa("M30 56 Q44 42 60 60 Q44 72 30 56Z"), "#3F86D8", -3, -3) + fill("M76 46 L94 52 L76 58Z", "#F2A33A") + eye(66, 44, .7) + blush(70, 56),
    orn: () => ground(50, 93, 30) + line("M42 82 L42 91 M58 82 L58 91", "#F2C14E", 3.4) +
      sh(el(22, 66, 9, 20, 15), "#6E452C") + sh(el(78, 66, 9, 20, -15), "#6E452C") + sh(el(50, 66, 24, 24), "#8A5A3B", -5, -5) +
      sh(ci(50, 38, 19), "#FFFFFF", -4, -4) + eye(42, 36, .62) + eye(58, 36, .62) + line("M35 27 L45 30 M65 27 L55 30", DARK, 2.4) +
      sh(pa("M44 42 Q50 38 58 42 Q58 54 50 58 Q50 50 44 47Z"), "#F2C14E", -2, -2),
    sel: () => ground(50, 90, 42) + sh(pa("M16 82 L2 72 L6 92Z"), "#8C9AB2") +
      sh(pa("M12 84 Q6 70 20 62 Q36 54 44 40 Q48 20 66 20 Q86 20 86 40 Q86 56 76 66 Q66 84 40 86 Q22 88 12 84Z"), "#9AA8BF", -6, -5) +
      clip(pa("M12 84 Q6 70 20 62 Q36 54 44 40 Q48 20 66 20 Q86 20 86 40 Q86 56 76 66 Q66 84 40 86 Q22 88 12 84Z"), `<ellipse cx="54" cy="80" rx="22" ry="10" fill="#C9D2E0"/>`) +
      sh(pa("M48 76 Q54 90 66 88 Q60 80 58 72Z"), "#7D8BA3") + eye(60, 36, .65) + eye(77, 36, .65) +
      `<ellipse cx="68.5" cy="45" rx="4.5" ry="3" fill="${DARK}"/>` + line("M60 48 L50 46 M60 52 L51 54 M77 48 L87 46 M77 52 L86 54", "#fff", 1.3) + blush(56, 47) + blush(82, 47),
    orm: () => ground(48, 86, 38) + `<path d="M10 74 Q24 52 38 72 Q52 92 66 72 Q74 60 78 52" fill="none" stroke="${dk("#F49AB0")}" stroke-width="13" stroke-linecap="round"/>` +
      `<path d="M10 72 Q24 50 38 70 Q52 90 66 70 Q74 58 77 51" fill="none" stroke="#F49AB0" stroke-width="10" stroke-linecap="round"/>` +
      sh(ci(80, 44, 13), "#F49AB0", -3, -3) + eye(76, 41, .45) + eye(86, 41, .45) + line("M78 48.5 Q81 51 84 48.5", "#D86F7A", 1.8) + blush(73, 47, .7) + blush(89, 47, .7),
    slange: () => ground(50, 90, 40) + `<path d="M12 86 Q34 72 54 86 Q72 98 86 82 Q94 66 74 60 Q54 54 40 44 Q30 36 38 28" fill="none" stroke="${dk("#6CC24A")}" stroke-width="15" stroke-linecap="round"/>` +
      `<path d="M12 84 Q34 70 54 84 Q72 96 85 80 Q92 66 73 59 Q53 53 39 43 Q30 35 37 27" fill="none" stroke="#6CC24A" stroke-width="12" stroke-linecap="round"/>` +
      line("M52 30 L62 34 M62 34 L68 30 M62 34 L68 38", "#EE5A4A", 2) + sh(el(42, 24, 15, 12), "#6CC24A", -3, -3) + eye(36, 21, .55) + eye(48, 21, .55) +
      line("M38 28 Q42 31 46 28", "#3E8A2C", 1.8) + blush(32, 29, .8) + `<circle cx="60" cy="88" r="2.4" fill="#F7D23E"/><circle cx="82" cy="78" r="2.4" fill="#F7D23E"/><circle cx="62" cy="60" r="2.4" fill="#F7D23E"/>`,
    svane: () => line("M4 92 Q16 86 28 92 Q40 98 52 92 Q64 86 76 92 Q88 98 98 92", "#7CC6F0", 3) +
      sh(pa("M84 62 L96 48 L92 70Z"), "#FFFFFF") + `<path d="M30 64 Q20 44 28 30 Q34 20 28 14" fill="none" stroke="${dk("#FFFFFF")}" stroke-width="10" stroke-linecap="round"/>` +
      `<path d="M29 63 Q19 44 27 30 Q33 20 27 14" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round"/>` +
      sh(pa("M16 62 Q16 54 28 56 Q44 60 60 58 Q80 54 90 60 Q94 82 60 86 Q24 88 16 62Z"), "#FFFFFF", -5, -5) + sh(pa("M42 62 Q62 52 82 64 Q62 76 42 62Z"), "#F1F3F7", -3, -3) +
      sh(ci(26, 15, 8.5), "#FFFFFF", -2, -2) + fill("M18 13 L4 20 L18 21Z", "#F2902A") + eye(26, 13, .4),
    maur: () => ground(52, 86, 38) + line("M44 62 L36 82 M50 64 L50 86 M56 62 L64 82 M44 56 L34 42 M56 56 L66 42", "#7A3A2E", 2.8) +
      line("M20 40 Q14 24 6 22 M30 38 Q32 22 26 14", "#7A3A2E", 2.4) +
      sh(el(76, 60, 17, 13), "#C0503F", -4, -4) + sh(el(50, 58, 10, 8), "#C0503F", -2, -2) + sh(ci(26, 52, 15), "#CF5E4C", -4, -4) +
      eye(21, 49, .5) + eye(31, 49, .5) + line("M22 57 Q26 60 30 57", "#8E3A2E", 1.8) + blush(17, 56, .7) + blush(35, 56, .7),
    drage: () => ground(50, 93, 34) + `<path d="M30 78 Q8 78 10 58" fill="none" stroke="${dk("#5BBF5A")}" stroke-width="9" stroke-linecap="round"/>` + fill("M10 60 L1 50 L12 43 L19 54Z", "#E8762A") +
      sh(pa("M40 48 Q30 18 12 20 Q20 28 16 34 Q26 34 24 42 Q32 40 40 54Z"), "#9B6BE0") +
      sh(el(36, 91, 9, 4.5), "#5BBF5A") + sh(el(60, 91, 9, 4.5), "#5BBF5A") +
      sh(el(47, 70, 24, 20), "#5BBF5A", -5, -5) + clip(el(47, 70, 24, 20), fill("M54 54 Q70 64 64 86 Q54 90 46 86 Q52 72 54 54Z", "#F7D23E")) +
      fill("M46 34 L42 26 L50 28 L50 20 L56 24 L56 30Z", "#E8762A") + fill("M60 22 L56 4 L68 18Z", "#F7D23E") +
      sh(ci(66, 38, 20), "#5BBF5A", -4, -4) + sh(el(82, 46, 13, 10), "#6CC86A", -2, -2) + `<circle cx="90" cy="42" r="2" fill="${DARK}"/>` +
      eye(66, 34, .75) + line("M76 51 Q80 54 84 51", "#3E8A2C", 2) + blush(60, 47)
  };
  const ANIMAL_NAMES = {
    hund: "HUND", katt: "KATT", ku: "KU", gris: "GRIS", hest: "HEST", sau: "SAU", hone: "HØNE", and: "AND", mus: "MUS", kanin: "KANIN",
    rev: "REV", bjorn: "BJØRN", ulv: "ULV", love: "LØVE", tiger: "TIGER", elefant: "ELEFANT", sjiraff: "SJIRAFF", ape: "APE",
    pingvin: "PINGVIN", frosk: "FROSK", skilpadde: "SKILPADDE", fisk: "FISK", hai: "HAI", hval: "HVAL", delfin: "DELFIN", ugle: "UGLE",
    bie: "BIE", sommerfugl: "SOMMERFUGL", snegle: "SNEGLE", krabbe: "KRABBE", krokodille: "KROKODILLE", sebra: "SEBRA",
    pinnsvin: "PINNSVIN", ekorn: "EKORN", elg: "ELG"
  };


  /* ---------- pynt på brettet (står på bakken: bunnen er nederst i bildet) ---------- */
  const tri = (x, y, w, h) => pa(`M${x} ${y} Q${x + w / 2} ${y - h - 3} ${x + w} ${y} Q${x + w / 2 + 2} ${y + 4} ${x + w / 2} ${y + 4} Q${x + w / 2 - 2} ${y + 4} ${x} ${y}Z`);
  const P = {
    tre: () => ground(50, 94, 26) + sh(rr(44, 58, 12, 37, 5), "#A06E48", -3, -2) + sh(bumpShape(50, 40, 19, 14, 7), "#6FC64B", -7, -7) +
      `<circle cx="38" cy="30" r="5" fill="#9BDD7C"/><circle cx="62" cy="44" r="3" fill="#9BDD7C"/>`,
    gran: () => ground(50, 94, 26) + sh(rr(45, 76, 10, 19, 4), "#A06E48", -3, -2) +
      sh(pa("M50 6 Q56 6 70 32 Q72 36 66 36 L62 36 Q78 56 80 60 Q81 64 76 64 L72 64 Q88 82 89 84 Q90 88 84 88 L16 88 Q10 88 11 84 Q12 82 28 64 L24 64 Q19 64 20 60 Q22 56 38 36 L34 36 Q28 36 30 32 Q44 6 50 6Z"), "#3FA45B", -6, -5) +
      `<circle cx="42" cy="30" r="3" fill="#7FCF8F"/><circle cx="36" cy="56" r="3" fill="#7FCF8F"/>`,
    hus: () => ground(50, 94, 42) + `<rect x="66" y="16" width="10" height="20" rx="2" fill="#C94634"/>` +
      sh(rr(17, 42, 66, 52, 4), "#FFEBCB", -7, -5) + sh(pa("M8 48 L50 12 L92 48 Q93 53 87 53 L13 53 Q7 53 8 48Z"), "#F2654F", -6, -5) +
      `<rect x="42" y="66" width="17" height="28" rx="7" fill="#8A5A3B"/><circle cx="54" cy="81" r="1.8" fill="#F2C14E"/>` +
      `<rect x="23" y="60" width="13" height="13" rx="3" fill="#8FD3F5"/><rect x="64" y="60" width="13" height="13" rx="3" fill="#8FD3F5"/><rect x="23" y="60" width="5" height="13" rx="2.5" fill="#B9E6FB"/><rect x="64" y="60" width="5" height="13" rx="2.5" fill="#B9E6FB"/>`,
    gulthus: () => ground(50, 94, 40) + `<rect x="62" y="18" width="9" height="18" rx="2" fill="#C94634"/>` +
      sh(rr(19, 44, 62, 50, 4), "#FFD35C", -7, -5) + sh(pa("M10 50 L50 14 L90 50 Q91 55 85 55 L15 55 Q9 55 10 50Z"), "#3E7FE0", -6, -5) +
      `<rect x="43" y="68" width="15" height="26" rx="6" fill="#FFFFFF"/><rect x="25" y="62" width="12" height="12" rx="3" fill="#8FD3F5"/><rect x="64" y="62" width="12" height="12" rx="3" fill="#8FD3F5"/>`,
    tulipan: () => ground(50, 94, 18) + line("M50 94 L50 50", "#4FA837", 4.5) + sh(pa("M50 84 Q32 76 30 58 Q46 62 50 76Z"), "#6FC64B") + sh(pa("M50 78 Q66 70 70 54 Q56 58 50 70Z"), "#6FC64B") +
      sh(pa("M32 22 L41 32 L50 16 L59 32 L68 22 Q74 54 50 56 Q26 54 32 22Z"), "#F2654F", -5, -4),
    solsikke: () => ground(50, 94, 18) + line("M50 94 L50 52", "#4FA837", 4.5) + sh(pa("M50 78 Q64 66 72 62 Q68 76 50 82Z"), "#6FC64B") +
      sh(bumpShape(50, 36, 17, 10, 10), "#FFD35C", -4, -4) + sh(ci(50, 36, 12), "#9A6A40", -3, -3) + `<circle cx="46" cy="33" r="1.8" fill="#6E4A2C"/><circle cx="54" cy="38" r="1.8" fill="#6E4A2C"/><circle cx="52" cy="31" r="1.5" fill="#6E4A2C"/>`,
    kuen: () => A.ku(),
    sauen: () => A.sau(),
    fjell: () => ground(50, 94, 46) + sh(pa("M60 92 L76 50 Q78 46 80 50 L98 92Z"), "#7E8DA8", -4, -3) +
      sh(pa("M2 92 L40 24 Q43 19 46 24 L84 92Z"), "#97A6C0", -9, -5) + fill("M33 37 L40 24 Q43 19 46 24 L53 37 Q48 42 44 37 Q40 43 33 37Z", "#FFFFFF"),
    flagg: () => ground(30, 95, 12) + `<rect x="27" y="10" width="5" height="85" rx="2.5" fill="#B8C0CE"/><circle cx="29.5" cy="9" r="4" fill="#F2B227"/>` +
      clip(pa("M32 14 Q58 10 84 16 L84 50 Q58 44 32 48Z"), `<rect x="30" y="8" width="60" height="50" fill="#EE4F45"/><path d="M30 31 L90 31 M48 6 L48 56" stroke="#fff" stroke-width="11"/><path d="M30 31 L90 31 M48 6 L48 56" stroke="#2F4FA8" stroke-width="5.5"/><path d="M70 8 L90 8 L90 58 L70 58Z" fill="#000" opacity=".08"/>`)
  };

  /* ---------- ikoner (rutene og knappene) ---------- */
  const STAR = "M50 6 L62 34 Q63 36 66 36 L94 38 L72 58 Q70 60 71 62 L79 92 L53 76 Q50 74 47 76 L21 92 L29 62 Q30 60 28 58 L6 38 L34 36 Q37 36 38 34Z";
  const star2 = (a = "#FFD35C", b = "#F2B227") => `<path d="${STAR}" fill="${b}"/>` + clip(pa(STAR), `<rect x="0" y="0" width="50" height="100" fill="${a}"/>`);
  const HEART = "M50 88 Q14 64 10 40 Q8 16 30 15 Q44 15 50 28 Q56 15 70 15 Q92 16 90 40 Q86 64 50 88Z";
  const block = (c, inner) => sh(rr(12, 14, 76, 76, 18), c, -6, -6) + `<rect x="20" y="18" width="40" height="8" rx="4" fill="#fff" opacity=".25"/>` + inner;
  const medal = (band, disc, inner) => sh(pa("M30 6 L44 6 L54 36 L42 40Z"), band, -2, -1) + sh(pa("M70 6 L56 6 L46 36 L58 40Z"), dk(band, .1), -2, -1) +
    sh(ci(50, 62, 27), disc, -6, -6) + `<circle cx="50" cy="62" r="18" fill="${dk(disc, .1)}"/>` + inner;
  const I = {
    bokstav: () => line("M31 84 L50 20 L69 84 M38 63 L62 63", "#000", 13).replace('stroke="#000"', 'stroke="#000" opacity=".15" transform="translate(3 4)"') + line("M31 84 L50 20 L69 84 M38 63 L62 63", "#fff", 13),
    tall: () => [["#000", ' opacity=".15" transform="translate(3 4)"'], ["#fff", ""]].map(([c, x]) => line("M14 34 L28 22 L28 82 M50 38 Q52 22 67 22 Q84 22 84 38 Q84 52 52 82 L88 82", c, 12).replace("/>", x + "/>")).join(""),
    blyant: () => `<g transform="rotate(45 50 50)">` + sh(rr(40, 14, 20, 54, 3), "#FFC93C", -4, 0) + `<rect x="46" y="16" width="3" height="50" fill="#FFE07A"/>` +
      `<path d="M40 68 L60 68 L50 90Z" fill="#F7D9B4"/><path d="M46.4 82 L53.6 82 L50 90Z" fill="${DARK}"/>` +
      sh(rr(40, 4, 20, 14, 5), "#F5A5A8", -3, 0) + `<rect x="40" y="14" width="20" height="5" fill="#B8C0CE"/></g>`,
    pote: () => sh(multi(el(50, 66, 20, 17), el(25, 44, 8, 10, -15), el(40, 29, 8, 10, -5), el(60, 29, 8, 10, 5), el(75, 44, 8, 10, 15)), "#FFFFFF", -3, -3),
    stjerne: () => star2(),
    stjerneTom: () => star2("#E9EEF5", "#D7DEE9"),
    stjerneHvit: () => star2("#FFFFFF", "#F3EBD6"),
    terning: () => sh(rr(14, 14, 72, 72, 18), "#FFFFFF", -6, -6) + [[34, 34], [50, 50], [66, 66]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6.5" fill="${DARK}"/>`).join(""),
    hjerte: () => sh(pa(HEART), "#F2565A", -7, -6) + `<ellipse cx="28" cy="32" rx="6" ry="4" fill="#fff" opacity=".45" transform="rotate(-35 28 32)"/>`,
    hjerteTom: () => sh(pa(HEART), "#E9EEF5", -7, -6),
    pokal: () => ground(50, 93, 26) + line("M28 26 Q12 26 15 40 Q18 50 32 50 M72 26 Q88 26 85 40 Q82 50 68 50", "#E9A21F", 5.5) +
      sh(pa("M24 16 L76 16 L72 46 Q68 64 50 66 Q32 64 28 46Z"), "#FFC93C", -7, -5) + sh(rr(44, 64, 12, 12, 2), "#F2B227", -2, 0) +
      sh(rr(28, 76, 44, 14, 5), "#9A6A40", -4, -3) + star2("#fff", "#fff").replace(/<path/, `<path transform="translate(39 26) scale(.22)"`).replace(/<clipPath[\s\S]*$/, ""),
    mal: () => ground(26, 95, 12) + `<rect x="21" y="8" width="6" height="87" rx="3" fill="#B8C0CE"/>` +
      clip(pa("M27 12 Q55 6 84 14 L84 52 Q55 44 27 50Z"), `<rect x="20" y="4" width="70" height="56" fill="#FFFFFF"/>` +
        [0, 1, 2, 3].map(r => [0, 1, 2, 3].map(c => (r + c) % 2 ? "" : `<rect x="${27 + c * 14.5}" y="${8 + r * 11}" width="14.5" height="11" fill="${DARK}"/>`).join("")).join("") +
        `<path d="M60 4 L90 4 L90 60 L60 60Z" fill="#000" opacity=".1"/>`),
    medalje1: () => medal("#3E7FE0", "#FFC93C", line("M44 54 L52 49 L52 74", "#fff", 6)),
    medalje2: () => medal("#F2565A", "#D5DCE6", line("M42 55 Q43 48 51 48 Q58 48 58 55 Q58 61 44 74 L59 74", "#fff", 5.5)),
    medalje3: () => medal("#2DB077", "#E5A16E", line("M42 52 Q46 47 51 48 Q58 49 57 56 Q56 61 50 61 Q58 62 58 68 Q57 75 50 75 Q44 75 42 71", "#fff", 5.5)),
    medalje: () => medal("#8E63DC", "#FFC93C", `<path d="${STAR}" fill="#fff" transform="translate(37 49) scale(.26)"/>`),
    fest: () => sh(pa("M10 92 L30 38 L64 72Z"), "#FFC93C", -4, -3) + clip(pa("M10 92 L30 38 L64 72Z"), line("M14 74 L42 86 M22 56 L54 70", "#F2565A", 6)) +
      line("M44 32 Q50 18 44 8 M60 44 Q76 36 90 42 M54 34 Q66 20 78 22", "#8E63DC", 3.5) +
      `<circle cx="40" cy="20" r="4.5" fill="#3E7FE0"/><circle cx="70" cy="10" r="4.5" fill="#6FC64B"/><circle cx="90" cy="26" r="4.5" fill="#F2565A"/><circle cx="84" cy="60" r="4.5" fill="#E86FA8"/>` +
      `<rect x="58" y="24" width="8" height="4" rx="2" fill="#F09A2A" transform="rotate(-40 62 26)"/><rect x="74" y="50" width="8" height="4" rx="2" fill="#F09A2A" transform="rotate(20 78 52)"/>`,
    regnbue: () => [["#F2565A", 44], ["#FFC93C", 35], ["#6FC64B", 26], ["#3E7FE0", 17]].map(([c, r]) => `<path d="M${50 - r} 76 A${r} ${r} 0 0 1 ${50 + r} 76" fill="none" stroke="${c}" stroke-width="9.5"/>`).join("") +
      sh(multi(ci(14, 76, 10), ci(26, 72, 12), rr(4, 74, 36, 12, 6)), "#FFFFFF", -3, -3) + sh(multi(ci(86, 76, 10), ci(74, 72, 12), rr(60, 74, 36, 12, 6)), "#FFFFFF", -3, -3),
    hus: () => P.hus()
  };

  /* ---------- ting og ord til Stav ordet ---------- */
  const SKIN = "#F6CBA4", SKIN2 = "#E9AE84";
  const face = (y = 54, dx = 9, s = .6) => eye(50 - dx, y, s) + eye(50 + dx, y, s) + line(`M${46} ${y + 8} Q50 ${y + 11} 54 ${y + 8}`, "#C9704A", 2) + blush(50 - dx - 7, y + 7) + blush(50 + dx + 7, y + 7);
  const wheel = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#3A3E4D"/><circle cx="${x}" cy="${y}" r="${r * .42}" fill="#C9D1DE"/>`;
  const O = {
    sol: () => [...Array(8)].map((_, i) => `<g transform="rotate(${i * 45} 50 50)"><path d="M44 20 L50 5 L56 20Z" fill="#F7A93A"/></g>`).join("") +
      sh(ci(50, 50, 27), "#FFD24A", -6, -6) + face(47, 9, .62),
    bil: () => ground(50, 86, 44) + sh(pa("M8 70 L8 58 Q8 51 15 50 L26 49 L35 35 Q37 31 43 31 L62 31 Q67 31 70 35 L78 49 Q90 50 92 58 L92 70 Q92 75 87 75 L13 75 Q8 75 8 70Z"), "#F2654F", -6, -5) +
      `<path d="M39 36 L33 47 L48 47 L48 36Z M54 36 L54 47 L72 47 L66 36Z" fill="#A9E0FA"/><path d="M39 36 L33 47 L38 47 L43 36Z" fill="#D3F0FD"/><ellipse cx="89" cy="59" rx="2.4" ry="3.4" fill="#FFD35C"/>` + wheel(28, 75, 10) + wheel(72, 75, 10),
    bat: () => line("M4 90 Q16 84 28 90 Q40 96 52 90 Q64 84 76 90 Q88 96 98 90", "#6EB7E8", 3.5) + `<rect x="47" y="12" width="4" height="54" rx="2" fill="#9A6A40"/>` +
      sh(pa("M54 16 Q80 40 82 60 L54 60Z"), "#FFFFFF", -4, -3) + sh(pa("M44 22 Q26 44 24 60 L44 60Z"), "#FFD35C", -3, -3) + fill("M51 12 L64 16 L51 20Z", "#F2565A") +
      sh(pa("M8 64 L92 64 Q90 72 80 82 Q76 86 70 86 L30 86 Q24 86 20 82 Q10 72 8 64Z"), "#3E7FE0", -5, -5) + `<circle cx="34" cy="73" r="3.4" fill="#fff"/><circle cx="50" cy="73" r="3.4" fill="#fff"/><circle cx="66" cy="73" r="3.4" fill="#fff"/>`,
    tog: () => ground(50, 92, 44) + `<rect x="6" y="84" width="88" height="5" rx="2.5" fill="#B8C0CE"/>` + sh(rr(22, 10, 12, 30, 3), "#4A4E5E", -2, 0) + `<rect x="19" y="8" width="18" height="6" rx="3" fill="#4A4E5E"/>` +
      sh(rr(10, 36, 60, 38, 8), "#F2565A", -6, -5) + sh(rr(56, 18, 34, 56, 7), "#3E7FE0", -6, -5) + `<rect x="63" y="26" width="20" height="16" rx="4" fill="#A9E0FA"/>` +
      `<rect x="4" y="62" width="10" height="10" rx="3" fill="#FFC93C"/>` + wheel(26, 80, 9) + wheel(50, 80, 9) + wheel(76, 80, 9),
    fly: () => sh(pa("M42 52 L22 86 Q20 90 26 90 L34 90 L64 56Z"), "#3E7FE0", -4, -3) + sh(pa("M78 48 L88 22 Q90 18 94 20 L94 50Z"), "#F2565A") +
      sh(pa("M8 56 Q4 44 20 42 L84 42 Q96 42 96 52 Q96 62 84 62 L20 62 Q8 62 8 56Z"), "#FFFFFF", -5, -5) + `<path d="M8 54 Q8 46 16 44 L22 44 Q20 52 22 54Z" fill="#A9E0FA"/>` +
      [34, 46, 58, 70].map(x => `<circle cx="${x}" cy="50" r="3.6" fill="#A9E0FA"/>`).join("") + sh(pa("M44 50 L26 18 Q24 14 30 14 L38 14 L66 50Z"), "#3E7FE0", -4, -3),
    sko: () => ground(50, 84, 42) + sh(pa("M10 70 Q8 50 16 40 Q22 34 30 38 Q40 46 52 46 Q62 46 70 52 Q86 56 90 66 L90 72 L10 72Z"), "#F2565A", -5, -5) +
      sh(rr(8, 68, 84, 10, 5), "#FFFFFF", -3, -2) + line("M36 44 L44 38 M42 48 L50 42 M48 50 L56 44", "#fff", 3) + `<path d="M18 40 Q22 34 30 38 L26 46Z" fill="#fff" opacity=".35"/>`,
    bok: () => ground(50, 92, 32) + sh(rr(24, 14, 54, 74, 6), "#3E7FE0", -6, -5) + `<rect x="24" y="14" width="9" height="74" rx="4" fill="${dk("#3E7FE0", .2)}"/>` +
      `<rect x="72" y="18" width="7" height="66" rx="2" fill="#FFFFFF"/><rect x="42" y="30" width="26" height="14" rx="4" fill="#FFFFFF"/>` + star2().replace(/<path/, `<path transform="translate(48 54) scale(.16)"`).replace(/<clipPath[\s\S]*$/, ""),
    egg: () => ground(50, 90, 24) + sh(el(50, 56, 25, 32), "#FFF1D8", -7, -6) + `<ellipse cx="40" cy="40" rx="5" ry="8" fill="#fff" transform="rotate(20 40 40)"/>`,
    ost: () => ground(50, 88, 40) + sh(pa("M10 50 L60 22 Q62 21 64 22 L90 38 L90 50Z"), "#FFE07A", -3, -3) +
      sh(pa("M10 50 L90 38 L90 76 Q90 82 84 82 L16 82 Q10 82 10 76Z"), "#FFC93C", -6, -5) +
      clip(pa("M10 50 L90 38 L90 76 Q90 82 84 82 L16 82 Q10 82 10 76Z"), `<circle cx="30" cy="62" r="6" fill="#E9A21F"/><circle cx="62" cy="58" r="4" fill="#E9A21F"/><circle cx="74" cy="72" r="5" fill="#E9A21F"/><circle cx="46" cy="78" r="4" fill="#E9A21F"/><circle cx="90" cy="54" r="5" fill="#E9A21F"/>`),
    sky: () => sh(multi(ci(30, 58, 16), ci(52, 44, 22), ci(72, 56, 15), rr(14, 54, 72, 20, 10)), "#E3F1FD", -6, -6),
    sno: () => ground(50, 94, 26) + sh(ci(50, 72, 22), "#F1F6FD", -6, -6) + sh(ci(50, 38, 16), "#F1F6FD", -4, -4) +
      `<rect x="34" y="12" width="32" height="6" rx="3" fill="#4A4E5E"/><rect x="39" y="0" width="22" height="16" rx="3" fill="#4A4E5E"/>` +
      eye(44, 36, .45) + eye(56, 36, .45) + fill("M49 41 L64 44 L49 46Z", "#F09A2A") + sh(rr(32, 50, 36, 7, 3.5), "#F2565A", -2, -1) +
      `<circle cx="50" cy="66" r="2.6" fill="${DARK}"/><circle cx="50" cy="76" r="2.6" fill="${DARK}"/>`,
    hav: () => sh(pa("M4 44 Q16 34 28 44 Q40 54 52 44 Q64 34 76 44 Q88 54 96 44 L96 86 Q96 92 90 92 L10 92 Q4 92 4 86Z"), "#3F8EE0", -5, -5) +
      fill("M4 64 Q16 56 28 64 Q40 72 52 64 Q64 56 76 64 Q88 72 96 64 L96 70 Q88 78 76 70 Q64 62 52 70 Q40 78 28 70 Q16 62 4 70Z", "#7CC6F0") +
      `<circle cx="30" cy="40" r="3" fill="#fff"/><circle cx="76" cy="40" r="3" fill="#fff"/>`,
    ore: () => sh(pa("M36 22 Q46 8 62 12 Q80 18 78 40 Q76 54 66 62 Q58 68 58 78 Q56 92 44 90 Q32 88 34 76 Q36 64 30 56 Q22 40 36 22Z"), SKIN, -6, -5) +
      line("M46 30 Q56 24 64 32 Q68 42 60 50 Q54 54 54 62", SKIN2, 4.5),
    oye: () => sh(pa("M6 52 Q50 8 94 52 Q50 94 6 52Z"), "#FFFFFF", -5, -5) + `<circle cx="50" cy="52" r="18" fill="#4F9BE0"/><circle cx="50" cy="52" r="9" fill="${DARK}"/><circle cx="56" cy="46" r="4.5" fill="#fff"/>` +
      line("M22 34 L16 24 M36 24 L33 13 M50 21 L50 10 M64 24 L67 13 M78 34 L84 24", DARK, 3),
    fot: () => ground(52, 90, 40) + sh(pa("M20 12 L42 12 L42 56 Q66 54 82 62 Q94 68 90 78 Q88 84 78 84 L26 84 Q18 84 18 76Z"), SKIN, -6, -5) +
      `<circle cx="88" cy="68" r="5" fill="${SKIN2}"/><circle cx="80" cy="62" r="4" fill="${SKIN2}"/><circle cx="72" cy="59" r="3.5" fill="${SKIN2}"/>`,
    ben: () => sh(pa("M30 6 L56 6 L58 26 Q60 32 58 60 L58 70 Q72 72 80 78 Q86 86 78 90 L40 90 Q34 90 34 84 L32 60 Q28 30 30 6Z"), SKIN, -6, -5) +
      sh(rr(26, 4, 36, 24, 6), "#3E7FE0", -4, -3) + line("M38 50 Q46 54 52 50", SKIN2, 2.6),
    arm: () => sh(pa("M8 64 Q30 52 54 58 L62 40 Q60 26 68 20 Q78 12 86 20 Q94 30 86 42 L84 64 Q82 88 60 88 L8 88Z"), SKIN, -6, -5) +
      sh(rr(2, 58, 22, 32, 6), "#2DB077", -3, -3) + line("M64 44 Q72 50 80 42", SKIN2, 2.6),
    dor: () => ground(50, 95, 34) + sh(rr(24, 6, 52, 89, 8), "#B97A4A", -6, -4) + `<rect x="32" y="16" width="36" height="28" rx="5" fill="${dk("#B97A4A", .12)}"/><rect x="32" y="54" width="36" height="32" rx="5" fill="${dk("#B97A4A", .12)}"/>` +
      `<circle cx="66" cy="52" r="4" fill="#FFC93C"/>`,
    lok: () => ground(50, 92, 28) + line("M44 20 Q40 8 34 4 M50 18 L50 4 M56 20 Q62 8 68 6", "#6FC64B", 4) +
      sh(pa("M50 18 Q86 40 76 70 Q68 90 50 90 Q32 90 24 70 Q14 40 50 18Z"), "#F2B68A", -6, -6) + line("M50 24 Q34 50 44 86 M50 24 Q66 50 56 86", "#E59A6A", 2.4),
    lys: () => ground(50, 94, 22) + `<ellipse cx="50" cy="20" rx="16" ry="22" fill="#FFE07A" opacity=".35"/>` + sh(pa("M50 4 Q62 18 58 28 Q55 34 50 34 Q45 34 42 28 Q38 18 50 4Z"), "#FFB23E", -2, -2) +
      `<path d="M50 16 Q55 24 52 29 Q50 31 48 29 Q45 24 50 16Z" fill="#FFE58A"/>` + `<rect x="49" y="32" width="2" height="6" fill="${DARK}"/>` +
      sh(rr(38, 38, 24, 52, 5), "#F2565A", -5, -2) + fill("M44 38 L44 48 Q47 52 50 48 L50 38Z", "#FFFFFF") + sh(el(50, 90, 22, 5), "#FFC93C"),
    lyn: () => sh(pa("M62 4 L22 54 Q20 57 24 57 L46 57 L36 94 Q36 98 40 94 L80 42 Q82 39 78 39 L56 39 L70 8 Q71 4 66 4Z"), "#FFD24A", -6, -5),
    ris: () => line("M60 40 L90 12 M66 44 L96 20", "#C98B5A", 4) + sh(bumpShape(50, 46, 17, 9, 9), "#FFFFFF", -4, -4) +
      sh(pa("M10 50 L90 50 Q88 80 64 86 L36 86 Q12 80 10 50Z"), "#3E7FE0", -6, -5) + `<rect x="10" y="50" width="80" height="6" rx="3" fill="${dk("#3E7FE0", .2)}"/>` + line("M30 66 L70 66", "#fff", 3),
    bad: () => line("M84 46 L84 20 Q84 12 76 12 L68 12 L68 20", "#B8C0CE", 5) + `<circle cx="34" cy="36" r="7" fill="#E3F1FD"/><circle cx="48" cy="30" r="5" fill="#E3F1FD"/><circle cx="58" cy="40" r="6" fill="#E3F1FD"/>` +
      ground(50, 94, 40) + `<rect x="20" y="80" width="7" height="12" rx="3" fill="#B8C0CE"/><rect x="73" y="80" width="7" height="12" rx="3" fill="#B8C0CE"/>` +
      sh(pa("M6 46 L94 46 L90 70 Q86 84 70 84 L30 84 Q14 84 10 70Z"), "#FFFFFF", -6, -5) + `<rect x="6" y="44" width="88" height="7" rx="3.5" fill="#7CC6F0"/>` + fill("M30 46 Q30 36 40 38 Q46 32 52 40 L52 46Z", "#FFC93C"),
    ski: () => ground(50, 95, 30) + sh(pa("M28 94 L28 20 Q28 6 37 8 L40 94Z"), "#F2565A", -3, -2) + sh(pa("M60 94 L60 20 Q60 6 69 8 L72 94Z"), "#3E7FE0", -3, -2) +
      `<rect x="25" y="50" width="18" height="7" rx="2" fill="#4A4E5E"/><rect x="57" y="50" width="18" height="7" rx="2" fill="#4A4E5E"/>`,
    oks: () => sh(rr(46, 14, 10, 82, 4), "#B97A4A", -3, 0) + sh(pa("M48 14 Q18 10 12 30 Q10 42 16 48 Q30 38 48 40Z"), "#C9D1DE", -5, -4) + fill("M12 30 Q10 42 16 48 L20 44 Q16 38 17 30Z", "#FFFFFF"),
    eple: () => ground(50, 92, 28) + line("M50 24 Q50 14 56 8", "#8A5A3B", 4) + sh(pa("M54 16 Q66 6 78 12 Q70 24 54 20Z"), "#6FC64B") +
      sh(pa("M50 26 Q66 14 80 28 Q92 44 84 66 Q76 90 60 88 Q54 86 50 88 Q46 86 40 88 Q24 90 16 66 Q8 44 20 28 Q34 14 50 26Z"), "#F2565A", -7, -6) + `<ellipse cx="32" cy="40" rx="5" ry="9" fill="#fff" opacity=".4" transform="rotate(25 32 40)"/>`,
    kake: () => ground(50, 92, 40) + sh(rr(12, 46, 76, 44, 8), "#F7C4CE", -6, -4) + `<rect x="12" y="64" width="76" height="8" fill="#E8738A"/>` +
      fill("M12 52 Q12 44 20 44 L80 44 Q88 44 88 52 Q84 60 78 54 Q72 62 66 54 Q60 62 54 54 Q48 62 42 54 Q36 62 30 54 Q24 62 18 54 Q14 58 12 52Z", "#FFFFFF") +
      sh(rr(46, 20, 8, 24, 3), "#3E7FE0", -2, 0) + `<path d="M50 6 Q57 14 54 18 Q50 21 46 18 Q43 14 50 6Z" fill="#FFB23E"/>` + `<circle cx="30" cy="80" r="3" fill="#fff"/><circle cx="50" cy="82" r="3" fill="#fff"/><circle cx="70" cy="80" r="3" fill="#fff"/>`,
    brod: () => ground(50, 88, 42) + sh(pa("M10 50 Q10 26 50 26 Q90 26 90 50 Q90 62 82 64 L82 78 Q82 84 76 84 L24 84 Q18 84 18 78 L18 64 Q10 62 10 50Z"), "#E3A462", -6, -5) +
      line("M34 34 L40 50 M50 32 L56 48 M66 34 L72 50", "#FFE3B8", 4),
    melk: () => ground(50, 94, 26) + sh(pa("M28 28 L50 10 L72 28Z"), "#E3F1FD", -3, -2) + sh(rr(28, 28, 44, 66, 4), "#FFFFFF", -6, -3) +
      `<rect x="28" y="50" width="44" height="26" fill="#3E7FE0"/>` + fill("M38 62 Q44 56 50 62 Q56 68 62 62", "none") + line("M38 64 Q44 58 50 64 Q56 70 62 64", "#fff", 3),
    rose: () => line("M50 96 L50 50", "#4FA837", 4.5) + sh(pa("M50 80 Q34 74 30 62 Q44 62 50 72Z"), "#6FC64B") + sh(pa("M50 70 Q66 64 70 52 Q56 54 50 62Z"), "#6FC64B") +
      sh(bumpShape(50, 30, 15, 11, 6), "#F2565A", -5, -5) + line("M50 22 Q60 26 56 34 Q50 40 44 32 Q44 26 50 26", "#C9364A", 3),
    mane: () => sh(pa("M60 8 Q30 16 28 50 Q30 84 62 92 Q36 92 22 72 Q8 48 22 26 Q36 8 60 8Z"), "#FFD24A", -5, -4) + `<circle cx="34" cy="40" r="3.4" fill="#F2B227"/><circle cx="30" cy="62" r="4.4" fill="#F2B227"/>` +
      `<path d="M74 30 L77 38 L85 40 L77 42 L74 50 L71 42 L63 40 L71 38Z" fill="#FFE07A"/>`,
    regn: () => sh(multi(ci(30, 34, 14), ci(52, 24, 19), ci(72, 34, 13), rr(16, 30, 70, 18, 9)), "#B8C9E0", -5, -5) +
      [[28, 62], [50, 70], [72, 60], [38, 84], [62, 86]].map(([x, y]) => `<path d="M${x} ${y - 10} Q${x + 6} ${y - 2} ${x + 5} ${y + 2} Q${x + 4} ${y + 6} ${x} ${y + 6} Q${x - 4} ${y + 6} ${x - 5} ${y + 2} Q${x - 6} ${y - 2} ${x} ${y - 10}Z" fill="#4F9BE0"/>`).join(""),
    nese: () => sh(pa("M46 10 Q58 10 58 30 Q60 50 72 62 Q84 74 70 82 Q60 88 50 82 Q40 88 30 82 Q18 74 32 62 Q42 50 40 30 Q38 10 46 10Z"), SKIN, -6, -5) +
      `<ellipse cx="38" cy="74" rx="5" ry="3.4" fill="${SKIN2}"/><ellipse cx="62" cy="74" rx="5" ry="3.4" fill="${SKIN2}"/>`,
    munn: () => sh(pa("M8 42 Q30 34 50 40 Q70 34 92 42 Q82 86 50 86 Q18 86 8 42Z"), "#F2565A", -5, -5) + fill("M18 46 Q50 42 82 46 Q74 76 50 76 Q26 76 18 46Z", "#8A2E3A") +
      `<rect x="26" y="46" width="48" height="10" rx="4" fill="#fff"/>` + `<ellipse cx="50" cy="70" rx="14" ry="6" fill="#F28FA4"/>`,
    hand: () => sh(pa("M30 92 L28 58 Q20 50 14 40 Q10 32 16 30 Q22 28 28 38 L32 44 L32 16 Q32 10 38 10 Q44 10 44 16 L44 40 L46 10 Q46 4 52 4 Q58 4 58 10 L58 40 L60 14 Q60 8 66 8 Q72 8 72 14 L72 44 L74 26 Q74 20 80 20 Q86 20 86 26 L84 60 Q82 78 70 92Z"), SKIN, -6, -5) +
      line("M44 40 L44 50 M58 40 L58 50", SKIN2, 2.4),
    tann: () => ground(50, 94, 24) + sh(pa("M24 18 Q36 6 50 16 Q64 6 76 18 Q86 30 80 50 Q76 62 74 80 Q72 92 64 90 Q58 88 56 72 Q54 62 50 62 Q46 62 44 72 Q42 88 36 90 Q28 92 26 80 Q24 62 20 50 Q14 30 24 18Z"), "#FFFFFF", -6, -5) +
      eye(40, 38, .5) + eye(60, 38, .5) + line("M45 48 Q50 52 55 48", "#C9D1DE", 2.2) + blush(33, 46, .8) + blush(67, 46, .8),
    saks: () => sh(pa("M44 50 L82 8 Q86 6 86 10 L52 56Z"), "#C9D1DE", -3, -2) + sh(pa("M56 50 L18 8 Q14 6 14 10 L48 56Z"), "#E3E8EF", -3, -2) +
      `<circle cx="34" cy="76" r="15" fill="#F2565A"/><circle cx="34" cy="76" r="7" fill="#fff"/><circle cx="66" cy="76" r="15" fill="#F2565A"/><circle cx="66" cy="76" r="7" fill="#fff"/>` +
      `<circle cx="50" cy="52" r="3.5" fill="#4A4E5E"/>`,
    ball: () => ground(50, 94, 28) + sh(ci(50, 52, 36), "#F2565A", -7, -7) + clip(ci(50, 52, 36), `<path d="M14 52 Q50 36 86 52 L86 64 Q50 48 14 64Z" fill="#FFFFFF"/><path d="M44 16 Q58 52 44 90 L56 90 Q70 52 56 16Z" fill="#FFD24A"/>`),
    hatt: () => ground(50, 84, 44) + sh(el(50, 74, 44, 10), "#4A4E5E", -4, -3) + sh(pa("M24 74 L28 30 Q30 20 50 20 Q70 20 72 30 L76 74Z"), "#4A4E5E", -6, -4) +
      `<rect x="26" y="58" width="48" height="10" fill="#F2565A"/>`,
    gave: () => ground(50, 94, 38) + sh(rr(14, 40, 72, 54, 6), "#8E63DC", -6, -4) + sh(rr(10, 30, 80, 16, 5), "#A67BEA", -3, -2) +
      `<rect x="44" y="30" width="12" height="64" fill="#FFC93C"/>` + sh(pa("M50 30 Q30 10 26 22 Q24 32 50 30Z"), "#FFC93C", -2, -2) + sh(pa("M50 30 Q70 10 74 22 Q76 32 50 30Z"), "#FFC93C", -2, -2),
    seng: () => ground(50, 94, 46) + sh(rr(6, 28, 14, 66, 5), "#B97A4A", -3, -2) + sh(rr(82, 48, 12, 46, 5), "#B97A4A", -3, -2) +
      sh(rr(14, 58, 74, 24, 6), "#3E7FE0", -5, -4) + sh(rr(18, 46, 26, 16, 8), "#FFFFFF", -3, -3) + sh(rr(40, 52, 48, 16, 6), "#7CC6F0", -3, -2),
    stol: () => ground(50, 95, 30) + sh(rr(26, 10, 10, 84, 4), "#B97A4A", -3, 0) + sh(rr(26, 50, 50, 10, 4), "#E3A462", -3, -2) +
      sh(rr(66, 58, 9, 36, 4), "#B97A4A", -3, 0) + sh(rr(26, 10, 36, 26, 6), "#E3A462", -3, -3),
    kopp: () => ground(46, 90, 32) + line("M64 44 Q86 44 84 58 Q82 72 64 70", "#F2565A", 7) + sh(pa("M16 36 L72 36 L66 76 Q64 86 54 86 L34 86 Q24 86 22 76Z"), "#F2565A", -6, -4) +
      `<ellipse cx="44" cy="36" rx="28" ry="5" fill="#8A5A3B"/>` + line("M34 26 Q30 18 34 10 M50 26 Q46 18 50 10", "#C9D1DE", 3) + `<circle cx="44" cy="58" r="7" fill="#fff"/>`,
    skje: () => sh(el(50, 28, 17, 23), "#C9D1DE", -5, -5) + sh(rr(45, 46, 10, 50, 5), "#C9D1DE", -3, 0) + `<ellipse cx="44" cy="22" rx="4" ry="8" fill="#fff" opacity=".7"/>`,
    kniv: () => sh(pa("M44 6 Q62 10 60 52 L42 52Z"), "#E3E8EF", -4, -3) + sh(rr(40, 52, 20, 44, 8), "#B97A4A", -3, 0) + `<circle cx="50" cy="66" r="2.4" fill="#FFE3B8"/><circle cx="50" cy="82" r="2.4" fill="#FFE3B8"/>`,
    paere: () => ground(50, 94, 24) + line("M50 20 Q50 12 54 6", "#8A5A3B", 4) + sh(pa("M54 14 Q64 6 74 10 Q68 20 54 18Z"), "#6FC64B") +
      sh(pa("M50 18 Q64 18 62 40 Q80 52 78 70 Q74 92 50 92 Q26 92 22 70 Q20 52 38 40 Q36 18 50 18Z"), "#B6DC52", -7, -6) + `<ellipse cx="38" cy="58" rx="4" ry="8" fill="#fff" opacity=".4" transform="rotate(20 38 58)"/>`,
    drue: () => line("M50 18 Q50 10 56 4", "#8A5A3B", 4) + sh(pa("M54 14 Q66 6 76 12 Q68 22 54 18Z"), "#6FC64B") +
      [[38, 28], [62, 28], [50, 30], [30, 46], [50, 48], [70, 46], [40, 64], [60, 64], [50, 80]].map(([x, y]) => sh(ci(x, y, 11), "#8E63DC", -3, -3)).join("") +
      [[36, 25], [60, 25], [28, 43], [48, 45], [68, 43], [38, 61], [58, 61], [48, 77]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="#fff" opacity=".45"/>`).join(""),
    mais: () => sh(pa("M50 8 Q68 10 66 50 Q64 80 50 88 Q36 80 34 50 Q32 10 50 8Z"), "#FFD24A", -5, -4) +
      clip(pa("M50 8 Q68 10 66 50 Q64 80 50 88 Q36 80 34 50 Q32 10 50 8Z"), [...Array(8)].map((_, r) => [-1, 0, 1].map(c => `<circle cx="${50 + c * 9 + (r % 2) * 4}" cy="${16 + r * 9}" r="3" fill="#F2B227"/>`).join("")).join("")) +
      sh(pa("M50 96 Q22 80 24 46 Q36 66 50 82Z"), "#6FC64B", -3, -2) + sh(pa("M50 96 Q78 80 76 46 Q64 66 50 82Z"), "#5DB33F", -3, -2),
    sopp: () => ground(50, 92, 28) + sh(pa("M36 56 L64 56 L66 84 Q66 90 58 90 L42 90 Q34 90 34 84Z"), "#FFF1D8", -4, -3) +
      sh(pa("M8 56 Q8 16 50 14 Q92 16 92 56 Q92 62 84 62 L16 62 Q8 62 8 56Z"), "#F2565A", -6, -5) +
      `<circle cx="30" cy="36" r="6" fill="#fff"/><circle cx="54" cy="26" r="5" fill="#fff"/><circle cx="72" cy="44" r="6" fill="#fff"/><circle cx="46" cy="48" r="4" fill="#fff"/>`,
    grot: () => line("M40 24 Q36 16 40 8 M56 24 Q52 16 56 8", "#C9D1DE", 4) + line("M66 46 L90 16", "#C9D1DE", 5) +
      `<ellipse cx="50" cy="46" rx="40" ry="10" fill="#F7E7C6"/><circle cx="40" cy="44" r="3" fill="#F2565A"/><circle cx="52" cy="46" r="3" fill="#F2565A"/><circle cx="60" cy="43" r="3" fill="#F2565A"/>` +
      sh(pa("M8 46 L92 46 Q90 80 64 88 L36 88 Q10 80 8 46Z"), "#FFC93C", -6, -5),
    dusj: () => line("M20 94 L20 22 Q20 12 30 12 L56 12 Q66 12 66 20 L66 28", "#C9D1DE", 5) + sh(pa("M50 28 L82 28 L78 38 L54 38Z"), "#C9D1DE", -2, -2) +
      [[56, 48], [66, 54], [76, 48], [60, 66], [72, 70], [66, 86], [56, 80], [78, 84]].map(([x, y]) => `<path d="M${x} ${y - 6} Q${x + 4} ${y} ${x} ${y + 3} Q${x - 4} ${y} ${x} ${y - 6}Z" fill="#4F9BE0"/>`).join(""),
    sape: () => `<circle cx="72" cy="28" r="12" fill="#E3F1FD"/><circle cx="52" cy="20" r="7" fill="#E3F1FD"/><circle cx="86" cy="50" r="6" fill="#E3F1FD"/><circle cx="34" cy="28" r="5" fill="#E3F1FD"/>` +
      `<circle cx="68" cy="24" r="3" fill="#fff"/>` + ground(50, 88, 40) + sh(rr(12, 44, 76, 40, 14), "#F7A3C0", -6, -5) + `<rect x="24" y="52" width="30" height="6" rx="3" fill="#fff" opacity=".5"/>`,
    kano: () => line("M4 86 Q16 80 28 86 Q40 92 52 86 Q64 80 76 86 Q88 92 98 86", "#6EB7E8", 3.5) + line("M58 26 L34 84", "#9A6A40", 4) + sh(el(31, 88, 5, 9, 22), "#9A6A40") +
      sh(pa("M4 58 Q20 76 50 76 Q80 76 96 58 Q90 52 84 60 Q50 64 16 60 Q10 52 4 58Z"), "#F2654F", -4, -4),
    telt: () => ground(50, 92, 44) + sh(pa("M50 12 L92 90 L8 90Z"), "#F09A2A", -6, -3) + fill("M50 40 L66 90 L34 90Z", "#7A4A2A") + line("M50 12 L50 4", "#9A6A40", 4) + fill("M50 4 L62 8 L50 12Z", "#F2565A"),
    sokk: () => sh(pa("M30 6 L62 6 L62 54 Q84 60 86 74 Q86 92 66 92 L44 92 Q28 92 28 76Z"), "#F2565A", -6, -5) + `<rect x="28" y="6" width="34" height="14" fill="#FFFFFF"/>` +
      `<rect x="28" y="30" width="34" height="8" fill="#FFC93C"/>` + clip(pa("M30 6 L62 6 L62 54 Q84 60 86 74 Q86 92 66 92 L44 92 Q28 92 28 76Z"), `<circle cx="80" cy="84" r="14" fill="#FFFFFF"/>`),
    buss: () => ground(50, 92, 46) + sh(rr(4, 24, 92, 56, 10), "#FFC93C", -6, -5) + [12, 32, 52, 72].map(x => `<rect x="${x}" y="32" width="15" height="16" rx="3" fill="#A9E0FA"/>`).join("") +
      `<rect x="4" y="56" width="92" height="5" fill="#F09A2A"/><circle cx="90" cy="68" r="3" fill="#fff"/>` + wheel(24, 80, 9) + wheel(76, 80, 9),
    baby: () => sh(ci(18, 56, 7), SKIN) + sh(ci(82, 56, 7), SKIN) + sh(ci(50, 56, 34), SKIN, -7, -7) + fill("M42 24 Q44 14 52 16 Q58 18 54 24", "#E3A462") +
      eye(38, 54, .6) + eye(62, 54, .6) + blush(30, 66) + blush(70, 66) + sh(ci(50, 72, 7), "#7CC6F0", -2, -2) + `<rect x="47" y="72" width="6" height="8" rx="3" fill="#7CC6F0"/>`,
    gutt: () => ground(50, 95, 24) + sh(rr(34, 66, 32, 26, 10), "#3E7FE0", -4, -3) + `<rect x="38" y="88" width="10" height="7" rx="3" fill="#4A4E5E"/><rect x="52" y="88" width="10" height="7" rx="3" fill="#4A4E5E"/>` +
      sh(ci(50, 40, 26), SKIN, -6, -6) + fill("M24 38 Q22 12 50 12 Q78 12 76 38 Q70 26 56 26 Q58 20 50 20 Q46 28 24 38Z", "#9A6A40") + face(44, 9, .55),
    jente: () => ground(50, 95, 26) + fill("M20 40 Q16 72 28 78 L72 78 Q84 72 80 40Z", "#E3A462") + sh(pa("M32 64 L68 64 L78 92 L22 92Z"), "#E86FA8", -4, -3) +
      sh(ci(50, 40, 26), SKIN, -6, -6) + fill("M24 40 Q22 12 50 12 Q78 12 76 40 Q72 26 50 24 Q34 26 24 40Z", "#E3A462") + `<circle cx="72" cy="20" r="6" fill="#F2565A"/>` + face(44, 9, .55),
    banan: () => ground(50, 88, 36) + sh(pa("M14 34 Q18 74 52 80 Q82 82 92 58 Q94 52 88 54 Q76 66 54 64 Q30 60 24 32 Q22 26 18 26 Q12 28 14 34Z"), "#FFD24A", -5, -5) +
      `<rect x="14" y="22" width="7" height="8" rx="2" fill="#8A5A3B"/>`,
    tomat: () => ground(50, 92, 28) + sh(pa("M50 22 Q86 18 88 54 Q88 88 50 88 Q12 88 12 54 Q14 18 50 22Z"), "#F2565A", -7, -6) +
      fill("M50 26 L40 16 L48 22 L44 10 L52 20 L60 12 L56 22 L66 18 L58 28Z", "#4FA837") + `<ellipse cx="30" cy="44" rx="5" ry="8" fill="#fff" opacity=".4" transform="rotate(30 30 44)"/>`,
    krone: () => ground(50, 90, 40) + sh(pa("M10 78 L10 30 Q12 26 15 29 L30 50 L47 16 Q50 12 53 16 L70 50 L85 29 Q88 26 90 30 L90 78Z"), "#FFC93C", -6, -5) +
      sh(rr(8, 68, 84, 16, 5), "#F2B227", -3, -2) + `<circle cx="30" cy="76" r="4" fill="#F2565A"/><circle cx="50" cy="76" r="4" fill="#3E7FE0"/><circle cx="70" cy="76" r="4" fill="#2DB077"/>`,
    bukse: () => sh(pa("M22 10 L78 10 L84 90 Q84 94 80 94 L60 94 Q56 94 56 90 L50 40 L44 90 Q44 94 40 94 L20 94 Q16 94 16 90Z"), "#3E7FE0", -6, -4) + `<rect x="22" y="10" width="56" height="9" fill="${dk("#3E7FE0", .2)}"/><circle cx="50" cy="14.5" r="2.6" fill="#FFC93C"/>`,
    kjole: () => sh(pa("M36 6 L44 6 Q50 14 56 6 L64 6 L66 34 L90 90 Q90 94 86 94 L14 94 Q10 94 10 90 L34 34Z"), "#E86FA8", -6, -4) + `<rect x="33" y="32" width="34" height="8" rx="3" fill="#FFC93C"/>` +
      `<circle cx="36" cy="66" r="4" fill="#fff"/><circle cx="56" cy="76" r="4" fill="#fff"/><circle cx="70" cy="60" r="3.4" fill="#fff"/><circle cx="28" cy="84" r="3.4" fill="#fff"/>`,
    jakke: () => sh(pa("M34 8 L66 8 L88 22 L96 74 L82 76 L78 44 L78 94 L22 94 L22 44 L18 76 L4 74 L12 22Z"), "#2DB077", -6, -4) + fill("M40 8 L50 22 L60 8Z", "#fff") +
      line("M50 22 L50 94", dk("#2DB077", .25), 3) + `<circle cx="44" cy="40" r="2.6" fill="#fff"/><circle cx="44" cy="58" r="2.6" fill="#fff"/><circle cx="44" cy="76" r="2.6" fill="#fff"/>`,
    gitar: () => sh(rr(46, 4, 9, 50, 3), "#9A6A40", -2, 0) + sh(rr(42, 2, 17, 12, 4), "#7A4A2A", -2, 0) +
      sh(pa("M50 34 Q70 34 68 52 Q66 58 72 64 Q84 76 72 88 Q62 98 50 96 Q38 98 28 88 Q16 76 28 64 Q34 58 32 52 Q30 34 50 34Z"), "#F09A2A", -6, -5) +
      `<circle cx="50" cy="66" r="8" fill="#7A4A2A"/><rect x="40" y="82" width="20" height="5" rx="2" fill="#7A4A2A"/>`,
    pizza: () => sh(pa("M50 94 L12 18 Q50 2 88 18Z"), "#FFC93C", -5, -3) + sh(pa("M12 18 Q50 2 88 18 L84 26 Q50 12 16 26Z"), "#E3A462", -2, -2) +
      `<circle cx="42" cy="38" r="7" fill="#F2565A"/><circle cx="62" cy="44" r="6" fill="#F2565A"/><circle cx="50" cy="64" r="6" fill="#F2565A"/><circle cx="56" cy="30" r="2.4" fill="#4FA837"/><circle cx="38" cy="54" r="2.4" fill="#4FA837"/>`,
    kjeks: () => ground(50, 92, 32) + sh(ci(50, 52, 36), "#E3A462", -7, -6) + [[38, 36], [62, 40], [42, 60], [66, 64], [52, 76], [28, 54]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#6E4A2C"/>`).join(""),
    sykkel: () => ground(50, 88, 46) + `<circle cx="24" cy="66" r="18" fill="none" stroke="#3A3E4D" stroke-width="6"/><circle cx="76" cy="66" r="18" fill="none" stroke="#3A3E4D" stroke-width="6"/>` +
      line("M24 66 L42 40 L70 40 L76 66 M42 40 L52 66 L70 40 M52 66 L24 66", "#F2565A", 5) + line("M70 40 L66 26 L76 24", "#4A4E5E", 4) + `<rect x="34" y="32" width="16" height="6" rx="3" fill="#4A4E5E"/>` +
      `<circle cx="24" cy="66" r="3" fill="#3A3E4D"/><circle cx="76" cy="66" r="3" fill="#3A3E4D"/>`,
    rakett: () => sh(pa("M50 4 Q72 22 70 62 L30 62 Q28 22 50 4Z"), "#F1F3F7", -6, -4) + sh(pa("M30 48 L14 70 L30 66Z"), "#F2565A") + sh(pa("M70 48 L86 70 L70 66Z"), "#F2565A") +
      fill("M38 22 Q50 2 62 22Z", "#F2565A") + `<circle cx="50" cy="38" r="8" fill="#7CC6F0"/><circle cx="48" cy="36" r="2.5" fill="#fff"/>` +
      sh(pa("M36 62 L64 62 Q62 80 50 96 Q38 80 36 62Z"), "#FFB23E", -2, -2) + fill("M42 62 L58 62 Q56 74 50 84 Q44 74 42 62Z", "#FFE07A"),
    klokke: () => sh(ci(22, 20, 10), "#F2565A") + sh(ci(78, 20, 10), "#F2565A") + line("M24 86 L18 94 M76 86 L82 94", "#4A4E5E", 5) +
      sh(ci(50, 54, 36), "#F2565A", -6, -6) + `<circle cx="50" cy="54" r="28" fill="#FFFFFF"/>` + line("M50 54 L50 36 M50 54 L62 60", DARK, 4.5) + `<circle cx="50" cy="54" r="3.5" fill="${DARK}"/>`,
    gulrot: () => sh(pa("M42 26 Q22 6 28 2 Q40 4 48 20 Q52 2 62 4 Q64 14 54 26Z"), "#6FC64B", -2, -2) +
      sh(pa("M30 30 Q50 20 70 30 Q66 62 52 92 Q50 96 48 92 Q34 62 30 30Z"), "#F7902E", -5, -4) + line("M38 44 L46 44 M54 56 L62 56 M42 68 L50 68", "#DC7224", 3),
    nokkel: () => sh(ci(30, 34, 22), "#FFC93C", -5, -5) + `<circle cx="30" cy="34" r="9" fill="#fff"/>` + sh(pa("M44 46 L88 90 L80 96 L72 88 L66 94 L60 88 L64 82 L38 56Z"), "#FFC93C", -4, -4),
    traktor: () => ground(50, 92, 46) + sh(rr(8, 46, 58, 26, 6), "#2DB077", -5, -4) + sh(rr(46, 18, 36, 46, 6), "#2DB077", -5, -4) + `<rect x="53" y="25" width="22" height="20" rx="4" fill="#A9E0FA"/>` +
      `<rect x="16" y="30" width="7" height="18" rx="2" fill="#4A4E5E"/>` + `<circle cx="68" cy="72" r="20" fill="#3A3E4D"/><circle cx="68" cy="72" r="9" fill="#FFC93C"/>` + `<circle cx="22" cy="78" r="13" fill="#3A3E4D"/><circle cx="22" cy="78" r="6" fill="#FFC93C"/>`,
    tromme: () => line("M20 6 L44 30 M80 6 L56 30", "#E3A462", 5) + `<circle cx="20" cy="6" r="5" fill="#E3A462"/><circle cx="80" cy="6" r="5" fill="#E3A462"/>` + ground(50, 94, 40) +
      sh(pa("M12 38 L88 38 L88 84 Q50 96 12 84Z"), "#F2565A", -6, -4) + line("M12 44 L30 80 L50 44 L70 80 L88 44", "#FFC93C", 3.5) + sh(el(50, 38, 38, 10), "#F1F3F7", -3, -2),
    vaffel: () => {
      const H = "M50 54 Q29 40 32 22 Q37 11 50 20 Q63 11 68 22 Q71 40 50 54Z";
      const hearts = multi(...[0, 1, 2, 3, 4].map(i => f => `<path d="${H}" fill="${f}" transform="rotate(${i * 72} 50 54)"/>`));
      let grid = ""; for (let v = 4; v < 100; v += 8) grid += `M${v} 0 L${v} 100 M0 ${v} L100 ${v} `;
      return ground(50, 96, 30) + sh(hearts, "#F5BE5E", -4, -4) + clip(hearts, `<path d="${grid}" stroke="#D9963A" stroke-width="2" opacity=".55"/>`);
    },
    briller: () => line("M20 44 L4 36 M80 44 L96 36 M40 50 Q50 42 60 50", "#4A4E5E", 4.5) +
      `<circle cx="28" cy="52" r="17" fill="#4A4E5E"/><circle cx="72" cy="52" r="17" fill="#4A4E5E"/><circle cx="28" cy="52" r="12" fill="#A9E0FA"/><circle cx="72" cy="52" r="12" fill="#A9E0FA"/>` +
      line("M22 48 L28 42 M66 48 L72 42", "#fff", 3),
    paraply: () => line("M50 30 L50 82 Q50 92 42 92 Q34 92 34 84", "#4A4E5E", 4.5) +
      sh(pa("M6 52 Q8 10 50 8 Q92 10 94 52 Q86 44 78 52 Q70 44 64 52 Q56 44 50 52 Q44 44 36 52 Q30 44 22 52 Q14 44 6 52Z"), "#8E63DC", -5, -5) +
      clip(pa("M6 52 Q8 10 50 8 Q92 10 94 52 Q86 44 78 52 Q70 44 64 52 Q56 44 50 52 Q44 44 36 52 Q30 44 22 52 Q14 44 6 52Z"), fill("M36 0 L64 0 L56 60 L44 60Z", "#FFC93C")),
    jordbaer: () => ground(50, 92, 22) + sh(pa("M50 30 Q82 24 82 46 Q82 70 52 90 Q50 92 48 90 Q18 70 18 46 Q18 24 50 30Z"), "#F2565A", -6, -5) +
      fill("M50 32 L36 20 L46 24 L44 12 L52 22 L60 12 L58 24 L68 20Z", "#4FA837") + [[36, 46], [50, 44], [64, 46], [42, 60], [58, 60], [50, 74], [30, 56], [70, 56]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.6" ry="2.4" fill="#FFE07A"/>`).join("")
  };

  // ordene i Stav ordet (og Lekeveien): [ord, tegning]
  const WORDS = [
    ["SOL","sol"],["BIL","bil"],["BÅT","bat"],["HUS","hus"],["MUS","mus"],["ULV","ulv"],["ØRN","orn"],["TOG","tog"],["FLY","fly"],["SKO","sko"],
    ["BOK","bok"],["EGG","egg"],["OST","ost"],["TRE","tre"],["SKY","sky"],["SNØ","sno"],["HAV","hav"],["ØRE","ore"],["ØYE","oye"],["FOT","fot"],
    ["BEN","ben"],["ARM","arm"],["DØR","dor"],["LØK","lok"],["SAU","sau"],["AND","and"],["REV","rev"],["APE","ape"],["SEL","sel"],["HAI","hai"],
    ["BIE","bie"],["ORM","orm"],["LYS","lys"],["LYN","lyn"],["RIS","ris"],["BAD","bad"],["SKI","ski"],["ØKS","oks"],
    ["KATT","katt"],["HUND","hund"],["GRIS","gris"],["HEST","hest"],["GEIT","geit"],["HØNE","hone"],["LØVE","love"],["HVAL","hval"],["MAUR","maur"],
    ["UGLE","ugle"],["FUGL","fugl"],["FISK","fisk"],["EPLE","eple"],["KAKE","kake"],["BRØD","brod"],["MELK","melk"],["ROSE","rose"],["MÅNE","mane"],
    ["REGN","regn"],["NESE","nese"],["MUNN","munn"],["HÅND","hand"],["TANN","tann"],["SAKS","saks"],["BALL","ball"],["HATT","hatt"],["GAVE","gave"],
    ["SENG","seng"],["STOL","stol"],["KOPP","kopp"],["SKJE","skje"],["KNIV","kniv"],["PÆRE","paere"],["DRUE","drue"],["MAIS","mais"],["SOPP","sopp"],
    ["GRØT","grot"],["DUSJ","dusj"],["SÅPE","sape"],["KANO","kano"],["TELT","telt"],["SOKK","sokk"],["BUSS","buss"],["BABY","baby"],["GUTT","gutt"],
    ["BJØRN","bjorn"],["TIGER","tiger"],["KANIN","kanin"],["PANDA","panda"],["FROSK","frosk"],["SNEGL","snegle"],["SVANE","svane"],["DRAGE","drage"],
    ["BANAN","banan"],["TOMAT","tomat"],["FJELL","fjell"],["KRONE","krone"],["BUKSE","bukse"],["KJOLE","kjole"],["JAKKE","jakke"],["GITAR","gitar"],
    ["PIZZA","pizza"],["KJEKS","kjeks"],["JENTE","jente"],
    ["ELEFANT","elefant"],["SYKKEL","sykkel"],["RAKETT","rakett"],["KLOKKE","klokke"],["GULROT","gulrot"],["STJERNE","stjerne"],["PINGVIN","pingvin"],
    ["SLANGE","slange"],["KRABBE","krabbe"],["NØKKEL","nokkel"],["TRAKTOR","traktor"],["BLYANT","blyant"],["TROMME","tromme"],["VAFFEL","vaffel"],
    ["BRILLER","briller"],["PARAPLY","paraply"],["SJIRAFF","sjiraff"],["JORDBÆR","jordbaer"],["SOMMERFUGL","sommerfugl"]
  ];

  /* ---------- bildesetninger: personer, handlinger og noen flere ting ---------- */
  const SHOE = "#3A3E4D";
  /* utseendet til den som gjør handlingen: «Jenta leser» viser jenta, «Pappa drikker» viser pappa */
  const LOOKS = {
    gutt: { hair: "#9A6A40", style: "short", shirt: "#3E7FE0", pants: "#4A4E5E" },
    jente: { hair: "#E3A462", style: "long", bow: "#F2565A", shirt: "#E86FA8", pants: "#C2508A", skirt: 1 },
    baby: { hair: "#E3A462", style: "curl", shirt: "#7CC6F0", pants: "#7CC6F0", baby: 1 },
    mamma: { hair: "#6B4330", style: "long", shirt: "#8B5BD6", pants: "#3E5BA8", earring: "#FFC93C" },
    pappa: { hair: "#3A2A22", style: "short", beard: "#3A2A22", shirt: "#F09A2A", pants: "#3E5BA8" },
    bestemor: { hair: "#D5D9E2", style: "bun", glasses: "#6B4F9A", shirt: "#E86FA8", pants: "#8B5BD6", skirt: 1 },
    bestefar: { hair: "#D5D9E2", style: "bald", glasses: "#3A3E4D", tache: "#D5D9E2", shirt: "#4F9BE0", pants: "#4A4E5E" }
  };
  LOOKS.barn = { hair: "#8A5A3B", style: "short", shirt: "#2DB077", pants: "#3E5BA8" };
  let W = LOOKS.barn;
  const pts = p => "M" + p.map(q => q.join(" ")).join(" L");
  const hand = ([x, y], r = 4.3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${SKIN}"/>`;
  const armL = (p, c) => line(pts(p), c || W.shirt, 7) + hand(p[p.length - 1]);
  const legL = p => { const [x, y] = p[p.length - 1], [px] = p[p.length - 2]; const dir = x >= px ? 1 : -1;
    return line(pts(p), W.pants, 8.5) + `<ellipse cx="${x + dir * 2.5}" cy="${y + 1}" rx="6" ry="3.8" fill="${W.baby ? W.pants : SHOE}"/>`; };
  const zz = (x, y, s, c = "#8B5BD6") => line(`M${x} ${y} h${s} l${-s} ${s} h${s}`, c, s / 4.5);
  const note = (x, y, c) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="4" fill="${c}" transform="rotate(-20 ${x} ${y})"/>` + line(`M${x + 4.5} ${y - 1} L${x + 4.5} ${y - 18} Q${x + 10} ${y - 15} ${x + 12} ${y - 9}`, c, 2.6);
  const speed = (x, ys, len = 14) => ys.map(y => line(`M${x} ${y} h${len}`, "#B8C0CE", 3)).join("");
  const body = (x, y, w = 22, h = 26) => sh(rr(x, y, w, h, 9), W.shirt, -3, -3);
  // hår bak hodet (langt hår) og hår oppå hodet, etter hvem det er
  const hairBack = (hx, hy) => W.style === "long" ? fill(`M${hx - 15} ${hy} Q${hx - 18} ${hy + 20} ${hx - 9} ${hy + 22} L${hx + 9} ${hy + 22} Q${hx + 18} ${hy + 20} ${hx + 15} ${hy}Z`, W.hair) : "";
  function headTop(hx, hy, r = 14) {
    const head = ci(hx, hy, r); let s = "";
    if (W.style === "short" || W.style === "long") s += clip(head, fill(`M${hx - 16} ${hy} Q${hx - 8} ${hy - 9} ${hx} ${hy - 6} Q${hx + 8} ${hy - 10} ${hx + 16} ${hy - 1} L${hx + 16} ${hy - 20} L${hx - 16} ${hy - 20}Z`, W.hair));
    if (W.style === "short") s += fill(`M${hx - 3} ${hy - 13} Q${hx} ${hy - 20} ${hx + 5} ${hy - 17} Q${hx + 2} ${hy - 15} ${hx + 2} ${hy - 12}Z`, W.hair);
    if (W.style === "bun") s += clip(head, fill(`M${hx - 16} ${hy - 1} Q${hx} ${hy - 9} ${hx + 16} ${hy - 1} L${hx + 16} ${hy - 20} L${hx - 16} ${hy - 20}Z`, W.hair)) + `<circle cx="${hx}" cy="${hy - 15}" r="5.5" fill="${W.hair}"/>`;
    if (W.style === "bald") s += `<ellipse cx="${hx - 13}" cy="${hy - 1}" rx="3.5" ry="6" fill="${W.hair}"/><ellipse cx="${hx + 13}" cy="${hy - 1}" rx="3.5" ry="6" fill="${W.hair}"/>`;
    if (W.style === "curl") s += line(`M${hx - 2} ${hy - 13} q3 -5 6 -1`, W.hair, 2.6);
    if (W.bow) s += `<circle cx="${hx + 10}" cy="${hy - 11}" r="4" fill="${W.bow}"/>`;
    if (W.beard) s += clip(head, fill(`M${hx - 15} ${hy + 3} Q${hx - 12} ${hy + 16} ${hx} ${hy + 16} Q${hx + 12} ${hy + 16} ${hx + 15} ${hy + 3} Q${hx + 9} ${hy + 10} ${hx} ${hy + 10} Q${hx - 9} ${hy + 10} ${hx - 15} ${hy + 3}Z`, W.beard));
    if (W.earring) s += `<circle cx="${hx - 13.5}" cy="${hy + 6}" r="1.8" fill="${W.earring}"/><circle cx="${hx + 13.5}" cy="${hy + 6}" r="1.8" fill="${W.earring}"/>`;
    return s;
  }
  const headFront = (hx, ey) => (W.glasses ? `<circle cx="${hx - 5}" cy="${ey}" r="4.3" fill="none" stroke="${W.glasses}" stroke-width="1.5"/><circle cx="${hx + 5}" cy="${ey}" r="4.3" fill="none" stroke="${W.glasses}" stroke-width="1.5"/>` : "") +
    (W.tache ? fill(`M${hx - 5} ${ey + 6} Q${hx - 2} ${ey + 3.5} ${hx} ${ey + 5.5} Q${hx + 2} ${ey + 3.5} ${hx + 5} ${ey + 6} Q${hx} ${ey + 8} ${hx - 5} ${ey + 6}Z`, W.tache) : "");
  // en person i hel figur: armer og bein er lister med punkter, hode i (hx, hy)
  function kid(o) {
    const hx = o.hx ?? 50, hy = o.hy ?? 28, head = ci(hx, hy, 14);
    let s = o.noGround ? "" : ground(o.gx ?? hx, 93, 22);
    s += o.back || "";
    s += hairBack(hx, hy);
    if (o.arms && o.arms[0]) s += armL(o.arms[0], dk(W.shirt, .18));
    (o.legs || [[[hx - 4, hy + 38], [hx - 5, 86]], [[hx + 4, hy + 38], [hx + 5, 86]]]).forEach(l => s += legL(l));
    s += o.torso ? o.torso() : body(hx - 11, hy + 14);
    if (W.skirt && !o.torso) s += sh(pa(`M${hx - 11} ${hy + 30} L${hx + 11} ${hy + 30} L${hx + 16} ${hy + 44} L${hx - 16} ${hy + 44}Z`), W.shirt, -2, -2);
    if (o.arms && o.arms[1]) s += armL(o.arms[1]);
    s += o.mid || "";
    s += sh(head, SKIN, -4, -4) + headTop(hx, hy);
    const ey = hy + (o.look === "down" ? 4 : 2);
    if (o.eyes === "closed") s += line(`M${hx - 8} ${ey} q3 3 6 0 M${hx + 2} ${ey} q3 3 6 0`, DARK, 2);
    else s += eye(hx - 5, ey, .42) + eye(hx + 5, ey, .42);
    s += blush(hx - 9, hy + 7, .6) + blush(hx + 9, hy + 7, .6);
    const m = o.mouth || "smile";
    if (m === "smile") s += line(`M${hx - 3} ${hy + 8} Q${hx} ${hy + 10.5} ${hx + 3} ${hy + 8}`, W.beard ? "#fff" : "#C9704A", 1.8);
    if (m === "open") s += `<path d="M${hx - 4} ${hy + 7.5} Q${hx} ${hy + 15} ${hx + 4} ${hy + 7.5}Z" fill="#9E3B3B"/>`;
    if (m === "o") s += `<ellipse cx="${hx}" cy="${hy + 9.5}" rx="2.8" ry="3.6" fill="#9E3B3B"/>`;
    s += headFront(hx, ey);
    return s + (o.front || "");
  }
  // voksne og besteforeldre: brystbilde som GUTT og JENTE, men bredere kropp
  const adult = (shirt, hairBack, hairTop, extra = "") => ground(50, 96, 30) + (hairBack || "") + sh(rr(22, 66, 56, 32, 16), shirt, -5, -4) +
    `<rect x="45" y="62" width="10" height="8" fill="${SKIN2}"/>` + sh(ci(50, 40, 24), SKIN, -6, -6) + (hairTop || "") + face(44, 8.5, .52) + extra;
  const glasses = c => `<circle cx="41.5" cy="44" r="6.5" fill="none" stroke="${c}" stroke-width="2"/><circle cx="58.5" cy="44" r="6.5" fill="none" stroke="${c}" stroke-width="2"/>` + line("M48 44 L52 44", c, 2);
  const S = {
    mamma: () => adult("#8B5BD6", fill("M24 40 Q20 76 30 82 L70 82 Q80 76 76 40Z", "#6B4330"),
      fill("M26 42 Q24 14 50 14 Q76 14 74 42 Q66 26 48 26 Q40 32 26 42Z", "#6B4330"), `<circle cx="27" cy="52" r="2.6" fill="#FFC93C"/><circle cx="73" cy="52" r="2.6" fill="#FFC93C"/>`),
    pappa: () => adult("#F09A2A", "", fill("M27 38 Q26 14 50 14 Q74 14 73 38 Q70 26 60 24 Q50 28 40 24 Q30 26 27 38Z", "#3A2A22"),
      fill("M32 48 Q34 66 50 68 Q66 66 68 48 Q64 58 50 59 Q36 58 32 48Z", "#3A2A22") + line("M46 54 Q50 56.5 54 54", "#C9704A", 2)),
    bestemor: () => adult("#E86FA8", "", sh(ci(50, 13, 8), "#D5D9E2", -2, -2) + fill("M26 40 Q24 16 50 16 Q76 16 74 40 Q68 28 50 28 Q32 28 26 40Z", "#D5D9E2"), glasses("#6B4F9A")),
    bestefar: () => adult("#4F9BE0", "", fill("M26 44 Q24 30 30 26 L34 40Z M74 44 Q76 30 70 26 L66 40Z", "#D5D9E2"),
      glasses("#3A3E4D") + fill("M41 53 Q46 49 50 52 Q54 49 59 53 Q54 56 50 54 Q46 56 41 53Z", "#D5D9E2")),
    is: () => sh(pa("M30 46 L70 46 L52 94 Q50 97 48 94Z"), "#E8B068", -4, -3) + line("M36 54 L56 78 M44 50 L60 64 M64 54 L44 78 M56 50 L40 66", "#C98A44", 2) +
      sh(ci(40, 40, 14), "#F7A3C0", -4, -4) + sh(ci(60, 40, 14), "#FFF1D6", -4, -4) + sh(ci(50, 24, 14), "#8A5A3B", -4, -4) + `<circle cx="50" cy="10" r="4" fill="#F2565A"/>`,
    vann: () => ground(50, 92, 28) + `<path d="M28 14 L72 14 L66 88 Q65 92 60 92 L40 92 Q35 92 34 88Z" fill="#DDF0FB"/>` +
      `<path d="M31 40 L69 40 L66 88 Q65 92 60 92 L40 92 Q35 92 34 88Z" fill="#7CC6F0"/>` + `<rect x="36" y="20" width="5" height="62" rx="2.5" fill="#fff" opacity=".7"/>`,
    juice: () => ground(50, 92, 28) + line("M58 30 L70 4 L82 6", "#F2565A", 4) + `<path d="M28 22 L72 22 L66 88 Q65 92 60 92 L40 92 Q35 92 34 88Z" fill="#FFF1D6"/>` +
      `<path d="M30 36 L70 36 L66 88 Q65 92 60 92 L40 92 Q35 92 34 88Z" fill="#F7A93A"/>` + `<circle cx="72" cy="26" r="11" fill="#F7A93A"/><circle cx="72" cy="26" r="7" fill="#FFD27A"/>` +
      `<rect x="36" y="28" width="5" height="54" rx="2.5" fill="#fff" opacity=".6"/>`,
    suppe: () => line("M38 30 Q32 22 38 14 Q44 6 38 2 M54 30 Q48 22 54 14 Q60 6 54 2", "#C9D1DE", 3.5) + line("M68 40 L88 14", "#C9D1DE", 5) +
      `<ellipse cx="50" cy="48" rx="40" ry="10" fill="#F2654F"/><circle cx="38" cy="47" r="3.4" fill="#FFC93C"/><circle cx="56" cy="49" r="3" fill="#6FC64B"/><circle cx="64" cy="46" r="3" fill="#FFC93C"/>` +
      sh(pa("M8 48 L92 48 Q90 82 64 90 L36 90 Q10 82 8 48Z"), "#4F9BE0", -6, -5),

    // ikoner til Lekeveien-rutene (hvite, ligger på farget rute)
    ikonHull: () => `<rect x="4" y="34" width="28" height="32" rx="6" fill="#fff"/><rect x="36" y="34" width="28" height="32" rx="6" fill="#fff"/>` +
      `<rect x="69.5" y="35.5" width="25" height="29" rx="5" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="5 4"/><text x="82" y="58" font-size="20" font-weight="bold" text-anchor="middle" fill="#fff" font-family="sans-serif">?</text>`,
    ikonRekke: () => [["4", "3"], ["36", "1"], ["68", "2"]].map(([x, n]) => `<rect x="${x}" y="34" width="28" height="32" rx="6" fill="#fff"/><text x="${+x + 14}" y="58" font-size="20" font-weight="bold" text-anchor="middle" fill="#3B4A8C" font-family="sans-serif">${n}</text>`).join("") +
      `<path d="M30 80 Q50 92 70 80" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M64 76 L71 80 L65 86" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
    // handlinger
    spiser: () => kid({ mouth: "open",
      arms: [[[41, 48], [35, 58], [42, 62]], [[59, 48], [68, 56], [59, 42]]],
      front: line("M58 42 L53 38", "#B8C0CE", 3) + `<ellipse cx="52" cy="37.5" rx="3.6" ry="2.6" fill="#B8C0CE"/>` +
        `<path d="M30 60 L58 60 Q56 74 44 74 Q32 74 30 60Z" fill="#F2565A"/><ellipse cx="44" cy="60" rx="14" ry="3.4" fill="#FFC93C"/>` + hand([42, 62]) }),
    drikker: () => kid({ mouth: "none",
      arms: [[[41, 48], [37, 58], [38, 68]], [[59, 48], [68, 50], [61, 40]]],
      front: `<g transform="rotate(-28 55 36)"><rect x="48" y="28" width="14" height="17" rx="3" fill="#3E7FE0"/><rect x="48" y="28" width="14" height="4" rx="2" fill="#A9E0FA"/>` +
        `<path d="M62 32 q7 0 7 6 q0 6 -7 6" fill="none" stroke="#3E7FE0" stroke-width="3"/></g>` + hand([61, 40]) }),
    sover: () => ground(50, 92, 44) + `<rect x="6" y="40" width="8" height="48" rx="3" fill="#9A6A40"/><rect x="86" y="62" width="8" height="26" rx="3" fill="#9A6A40"/>` +
      sh(rr(8, 66, 86, 14, 5), "#C98A56", -2, -2) + sh(el(30, 62, 20, 8), "#FFFFFF", -2, -2) +
      hairBack(30, 50) + sh(ci(30, 50, 13), SKIN, -3, -3) + headTop(30, 50, 13) +
      line("M22 52 q3 3 6 0 M32 52 q3 3 6 0", DARK, 2) + blush(21, 57, .6) + blush(39, 57, .6) + (W.tache ? headFront(30, 52).replace(/<circle[^>]*>/g, "") : "") +
      sh(pa("M40 52 Q40 46 48 46 L88 46 Q94 46 94 54 L94 68 L40 68Z"), W.shirt, -3, -3) +
      `<circle cx="56" cy="56" r="3" fill="#A9E0FA"/><circle cx="70" cy="60" r="3" fill="#A9E0FA"/><circle cx="82" cy="54" r="3" fill="#A9E0FA"/>` +
      zz(52, 16, 12) + zz(70, 6, 8) + zz(40, 30, 7),
    lop: () => kid({ hx: 54, mouth: "open", gx: 52,
      torso: () => `<g transform="rotate(10 54 54)">${body(43, 42)}</g>`,
      arms: [[[46, 48], [37, 56], [30, 50]], [[62, 50], [70, 58], [77, 50]]],
      legs: [[[51, 66], [42, 74], [32, 72]], [[57, 66], [66, 75], [64, 87]]],
      back: speed(4, [40, 52, 64], 16) }),
    gar: () => kid({ mouth: "smile",
      arms: [[[41, 48], [36, 58], [33, 66]], [[59, 48], [64, 57], [68, 64]]],
      legs: [[[46, 66], [40, 76], [34, 86]], [[54, 66], [60, 76], [66, 86]]],
      back: [[8, 90], [20, 86], [12, 80]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4.5" ry="2.4" fill="#C9D1DE"/>`).join("") }),
    hopper: () => ground(50, 95, 16) + line("M30 88 Q50 80 70 88", "#B8C0CE", 3) + kid({ hy: 18, mouth: "open", noGround: true,
      arms: [[[41, 37], [32, 25], [27, 13]], [[59, 37], [68, 25], [73, 13]]],
      legs: [[[46, 56], [38, 64], [43, 73]], [[54, 56], [62, 64], [57, 73]]] }),
    leser: () => kid({ look: "down", mouth: "smile",
      arms: [[[41, 48], [34, 58], [33, 63]], [[59, 48], [66, 58], [67, 63]]],
      front: `<path d="M50 54 L30 50 L30 70 L50 74 L70 70 L70 50Z" fill="#F2565A"/>` +
        `<path d="M50 56 Q40 51 32 53 L32 69 Q40 67 50 72Z" fill="#FFFFFF"/><path d="M50 56 Q60 51 68 53 L68 69 Q60 67 50 72Z" fill="#F1F3F7"/>` +
        line("M36 58 L46 60 M36 62 L46 64 M54 60 L64 58 M54 64 L64 62", "#B8C0CE", 1.6) + hand([33, 63]) + hand([67, 63]) }),
    kaster: () => kid({ mouth: "open",
      arms: [[[41, 48], [32, 54], [25, 50]], [[59, 48], [66, 38], [70, 26]]],
      legs: [[[46, 66], [40, 86]], [[54, 66], [60, 86]]],
      front: line("M76 24 Q82 18 86 16", "#B8C0CE", 2.5) + line("M74 30 Q80 26 84 24", "#B8C0CE", 2.5) +
        sh(ci(88, 12, 7.5), "#F2565A", -2, -2) + line("M82 8 Q88 12 94 8", "#fff", 2) }),
    sparker: () => kid({ mouth: "open",
      arms: [[[41, 48], [32, 50], [24, 46]], [[59, 48], [68, 44], [75, 38]]],
      legs: [[[46, 66], [44, 86]], [[54, 66], [62, 74], [72, 72]]],
      front: line("M76 60 Q81 57 84 59 M78 66 Q82 64 84 65", "#B8C0CE", 2.5) + sh(ci(88, 66, 8.5), "#FFFFFF", -2, -2) +
        `<circle cx="88" cy="66" r="8.5" fill="none" stroke="#C9D1DE" stroke-width="1.2"/><path d="M88 61 L92 64 L90.5 69 L85.5 69 L84 64Z" fill="#3A3E4D"/>` }),
    synger: () => kid({ mouth: "o",
      arms: [[[41, 48], [36, 58], [44, 60]], [[59, 48], [70, 44], [78, 34]]],
      front: note(80, 24, "#8B5BD6") + note(20, 30, "#3E7FE0") + note(84, 54, "#E86FA8") }),
    maler: () => line("M70 90 L78 30 M92 90 L84 30 M81 92 L81 30", "#9A6A40", 3.5) + sh(rr(62, 18, 36, 40, 3), "#FFFFFF", -2, -2) +
      `<circle cx="72" cy="30" r="5" fill="#FFC93C"/><path d="M64 52 L74 40 L80 48 L86 42 L96 52Z" fill="#6FC64B"/>` +
      kid({ hx: 36, mouth: "smile", gx: 40,
        arms: [[[27, 48], [22, 58], [20, 64]], [[45, 48], [54, 50], [62, 42]]],
        front: line("M62 42 L68 36", "#9A6A40", 3) + `<ellipse cx="69.5" cy="34.5" rx="2.6" ry="3.6" fill="#F2565A" transform="rotate(45 69.5 34.5)"/>` +
          `<ellipse cx="18" cy="66" rx="9" ry="5" fill="#E8B068"/><circle cx="14" cy="65" r="1.8" fill="#F2565A"/><circle cx="19" cy="63.5" r="1.8" fill="#3E7FE0"/><circle cx="23" cy="66" r="1.8" fill="#FFC93C"/>` + hand([20, 64]) }),
    vasker: () => kid({ mouth: "smile", look: "down",
      arms: [[[41, 48], [40, 58], [47, 63]], [[59, 48], [60, 58], [53, 63]]],
      front: line("M84 68 L84 46 Q84 40 78 40 L66 40", "#9AA4B4", 5) + `<path d="M66 43 q-2.5 7 0 10 q2.5 -3 0 -10Z" fill="#4F9BE0"/>` +
        [[40, 60, 4.5], [61, 59, 4], [34, 66, 3.5], [66, 66, 3.5], [50, 57, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#7CC6F0" stroke-width="1.6"/>`).join("") +
        sh(pa("M14 68 L88 68 Q86 90 51 90 Q16 90 14 68Z"), "#E7EBF2", -3, -3) }),
    sykler: () => wheel(24, 76, 15) + wheel(78, 76, 15) +
      line("M24 76 L48 76 L40 52 M48 76 L70 54 L78 76 M40 52 L70 54 M70 54 L72 44 M67 44 L77 44", "#F2565A", 4) + `<ellipse cx="40" cy="50" rx="7" ry="3" fill="#3A3E4D"/>` +
      kid({ hx: 50, hy: 14, mouth: "smile", noGround: true,
        torso: () => `<g transform="rotate(16 46 38)">${body(35, 28, 22, 24)}</g>`,
        arms: [[[46, 34], [60, 40], [70, 44]], [[50, 34], [64, 40], [74, 44]]],
        legs: [[[42, 50], [54, 60], [50, 72]], [[44, 50], [54, 64], [44, 80]]] }) + speed(0, [44, 56], 10),
    leker: () => kid({ hx: 34, gx: 50, mouth: "open",
      arms: [[[25, 48], [20, 58], [22, 66]], [[43, 48], [54, 46], [60, 40]]],
      front: [[58, 70, "#F2565A", "A"], [76, 70, "#3E7FE0", "B"], [67, 52, "#FFC93C", "C"], [70, 32, "#2DB077", ""]].map(([x, y, c, t]) =>
        sh(rr(x - 8, y - 8, 16, 16, 3), c, -2, -2) + (t ? `<text x="${x}" y="${y + 4.5}" font-size="12" font-weight="bold" text-anchor="middle" fill="#fff" font-family="sans-serif">${t}</text>` : "")).join("") + hand([60, 40]) })
  };


  /* ---------- preposisjoner: et dyr på, under, i, bak, foran, ved siden av, over og mellom ting ---------- */
  const put = (key, x, y, w, flip) => `<svg x="${x}" y="${y}" width="${w}" height="${w}" viewBox="0 0 100 100" overflow="visible">${flip ? `<g transform="translate(100 0) scale(-1 1)">${ALL[key]()}</g>` : ALL[key]()}</svg>`;
  const at = (dx, s, inner) => `<g transform="translate(${dx} 0) translate(55 90) scale(${s}) translate(-55 -90)">${inner}</g>`;
  // eske: baksiden (åpningen) og forsiden tegnes hver for seg, så dyret kan sitte I eska
  const boxBack = () => `<ellipse cx="57" cy="91" rx="34" ry="3.5" fill="#1E3C78" opacity=".15"/>` + fill("M33 46 L37 34 L83 34 L85 46Z", "#E8B57A") + fill("M25 55 L35 45 L85 45 L75 55Z", "#7A4B2A");
  const boxFront = () => fill("M75 55 L85 45 L85 80 L75 90Z", "#B97E45") + sh(rr(25, 55, 50, 35, 2), "#E2A868", -3, -3) +
    `<rect x="45" y="55" width="10" height="12" fill="#F3CF95"/>` + fill("M25 55 L75 55 L71 61 L21 61Z", "#D3955A");
  // lukket eske (alt annet enn «i»): lokket er igjen, med tape
  const boxLid = () => fill("M25 55 L35 45 L85 45 L75 55Z", "#EDBE84") + fill("M47 55 L57 45 L63 45 L53 55Z", "#F6D7A4");
  const eske = (dx = 0, s = 1) => at(dx, s, `<ellipse cx="57" cy="91" rx="34" ry="3.5" fill="#1E3C78" opacity=".15"/>` + boxFront() + boxLid());
  const bord = (dx = 0, s = 1) => at(dx, s, `<ellipse cx="50" cy="91" rx="42" ry="3.5" fill="#1E3C78" opacity=".15"/>` +
    `<rect x="16" y="56" width="7" height="34" rx="3" fill="#A86E40"/><rect x="77" y="56" width="7" height="34" rx="3" fill="#A86E40"/>` +
    `<rect x="30" y="56" width="5" height="30" rx="2.5" fill="#8E5A33"/><rect x="65" y="56" width="5" height="30" rx="2.5" fill="#8E5A33"/>` + sh(rr(8, 47, 84, 11, 4), "#C98A56", -3, -3));
  const jumpArc = (x1, x2, y) => line(`M${x1} ${y} Q${(x1 + x2) / 2} ${y - 16} ${x2} ${y}`, "#B8C0CE", 2.4).replace("/>", ' stroke-dasharray="4 4"/>');
  const PREP = {
    eske: {
      pa: a => eske() + put(a, 32, 8, 42),
      i: a => boxBack() + put(a, 31, 22, 44) + boxFront(),
      bak: a => put(a, 46, 34, 50, true) + eske(-12, .9),
      foran: a => eske(10, .85) + put(a, 2, 40, 52),
      ved: a => eske(-24, .85) + put(a, 56, 44, 46),
      over: a => eske() + put(a, 32, -8, 38) + jumpArc(18, 44, 40) + jumpArc(72, 94, 34),
      mellom: a => eske(-33, .5) + eske(23, .5) + put(a, 33, 54, 36)
    },
    bord: {
      pa: a => bord() + put(a, 29, 8, 42),
      under: a => bord() + put(a, 31, 57, 34),
      foran: a => bord(10, .85) + put(a, 0, 40, 52),
      ved: a => bord(-24, .74) + put(a, 56, 44, 46)
    }
  };
  const PREP_WORDS = { pa: "på", under: "under", i: "i", bak: "bak", foran: "foran", ved: "ved siden av", over: "over", mellom: "mellom" };
  const REF_WORDS = { eske: ["eska", "eskene"], bord: ["bordet", "bordene"] };
  Object.assign(S, { eske: () => eske(), bord: () => bord() });
  /* «Flytt dyret»: tingen står fast midt på, med plass rundt, og dyret settes på plass */
  const SHADOW = `<ellipse cx="57" cy="91" rx="34" ry="3.5" fill="#1E3C78" opacity=".15"/>`;
  const eO = () => at(0, .72, boxBack()), eF = () => at(0, .72, boxFront()), eC = () => at(0, .72, SHADOW + boxFront() + boxLid());
  const tb = () => bord(8, .66);
  const MOVE = {
    eske: {
      base: (open) => open ? eO() + eF() : eC(),
      pa: a => eC() + put(a, 39, 27, 32),
      i: a => eO() + put(a, 38, 39, 32) + eF(),
      foran: a => eC() + put(a, 22, 52, 40),
      ved: a => eC() + put(a, 1, 59, 31),
      over: a => eC() + put(a, 39, 0, 30) + jumpArc(22, 44, 46) + jumpArc(70, 90, 40),
      bak: a => put(a, 52, 42, 36, true) + eC()
    },
    bord: {
      base: () => tb(),
      pa: a => tb() + put(a, 44, 32, 30),
      under: a => tb() + put(a, 47, 69, 22),
      ved: a => tb() + put(a, 0, 59, 31),
      foran: a => tb() + put(a, 28, 50, 42)
    }
  };
  // hvor på bildet barnet kan slippe dyret for hver plassering: [x1, y1, x2, y2] i 0–100
  const ZONES = {
    eske: { over: [20, 0, 92, 27], pa: [28, 27, 82, 57.5], i: [34, 57.5, 76, 67], foran: [31, 67, 80, 100], ved: [0, 35, 31, 100] },
    bord: { pa: [26, 15, 92, 61], under: [36, 69, 86, 100], ved: [0, 35, 30, 100] }
  };
  /* ikon til Lekeveien-ruta: en eske med en ball oppå og en pil */
  S.ikonPrep = () => `<rect x="18" y="50" width="52" height="38" rx="6" fill="#fff"/><rect x="18" y="50" width="52" height="9" rx="4" fill="#fff" opacity=".7"/>` +
    `<circle cx="44" cy="30" r="12" fill="#fff"/>` + line("M84 14 L84 62", "#fff", 5) + line("M76 54 L84 64 L92 54", "#fff", 5);
  /* ================= FASE 3: kategorier og memory ================= */
  const knit = (y, w, x = 50, c = "#fff") => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="4" rx="2" fill="${c}" opacity=".55"/>`;
  Object.assign(S, {
    /* klær */
    lue: () => ground(50, 88, 36) + sh(pa("M14 70 Q14 22 50 22 Q86 22 86 70Z"), "#3E7FE0", -6, -5) + knit(40, 56) + knit(52, 66) +
      sh(rr(10, 64, 80, 20, 9), "#2E63C2", -3, -3) + sh(bumpShape(50, 16, 8, 5, 8), "#FFFFFF", -3, -3),
    votter: () => ground(50, 94, 44) + [[8, 10, -25], [58, 90, 25]].map(([x, tx, r]) => sh(el(tx, 54, 6.5, 12, r), "#F2565A", -2, -2) +
      sh(pa(`M${x} 86 L${x} 42 Q${x} 18 ${x + 17} 18 Q${x + 34} 18 ${x + 34} 42 L${x + 34} 86Z`), "#F2565A", -4, -4) +
      `<rect x="${x - 1}" y="74" width="36" height="14" rx="4" fill="#FFFFFF"/>` + knit(40, 22, x + 17) + knit(52, 22, x + 17)).join(""),
    genser: () => sh(pa("M34 10 L66 10 L88 22 L96 72 L82 74 L78 44 L78 92 L22 92 L22 44 L18 74 L4 72 L12 22Z"), "#F2A43A", -6, -4) +
      fill("M38 10 Q50 22 62 10Z", "#D4862A") + [40, 54, 68].map(y => knit(y, 52)).join("") + `<rect x="22" y="84" width="56" height="8" fill="#D4862A"/>`,
    skjerf: () => sh(rr(26, 40, 17, 50, 4), "#8E63DC", -3, -2) + sh(rr(48, 40, 17, 44, 4), "#8E63DC", -3, -2) +
      [54, 68].map(y => `<rect x="26" y="${y}" width="17" height="6" fill="#FFC93C"/><rect x="48" y="${y}" width="17" height="6" fill="#FFC93C"/>`).join("") +
      [28, 33, 38].map(x => `<rect x="${x}" y="89" width="3" height="8" rx="1.5" fill="#6F48B8"/>`).join("") + [50, 55, 60].map(x => `<rect x="${x}" y="83" width="3" height="8" rx="1.5" fill="#6F48B8"/>`).join("") +
      sh(rr(12, 18, 76, 26, 13), "#8E63DC", -4, -4) + `<rect x="30" y="18" width="6" height="26" fill="#FFC93C"/><rect x="64" y="18" width="6" height="26" fill="#FFC93C"/>`,
    stovler: () => ground(50, 92, 44) + [0, 42].map(dx => sh(pa(`M${10 + dx} 14 L${38 + dx} 14 L${38 + dx} 66 L${52 + dx} 70 Q${58 + dx} 74 ${56 + dx} 88 L${10 + dx} 88Z`), "#FFC93C", -4, -3) +
      `<rect x="${10 + dx}" y="80" width="${46}" height="8" rx="3" fill="#C98B2A"/><rect x="${8 + dx}" y="12" width="32" height="7" rx="3" fill="#E8A92A"/>`).join(""),
    /* kjøretøy */
    helikopter: () => ground(46, 94, 34) + line("M14 18 L84 18", "#4A4E5E", 4) + `<rect x="46" y="18" width="5" height="12" fill="#4A4E5E"/>` +
      sh(pa("M60 50 L94 44 L96 52 L62 62Z"), "#F2565A", -3, -3) + line("M92 38 L96 56", "#4A4E5E", 3) +
      sh(el(44, 54, 28, 22), "#F2565A", -6, -5) + fill("M44 38 Q66 40 68 56 L44 56Z", "#A9E0FA") + line("M24 78 L24 86 M56 78 L56 86", "#4A4E5E", 3) + line("M14 88 L66 88", "#4A4E5E", 4),
    brannbil: () => ground(50, 92, 46) + sh(rr(4, 40, 64, 40, 6), "#E8473F", -5, -4) + sh(pa("M66 80 L66 34 L84 34 Q94 34 96 46 L96 80Z"), "#E8473F", -5, -4) +
      `<rect x="72" y="40" width="16" height="14" rx="3" fill="#A9E0FA"/>` + line("M6 32 L64 22", "#C9D1DE", 4) + line("M6 40 L64 30", "#C9D1DE", 4) +
      [12, 24, 36, 48].map(x => line(`M${x} ${33 - x / 6 + 1} L${x} ${41 - x / 6 + 1}`, "#C9D1DE", 3)).join("") + `<rect x="74" y="26" width="10" height="8" rx="2" fill="#3E7FE0"/>` +
      `<rect x="10" y="56" width="50" height="5" fill="#FFF"/>` + wheel(22, 82, 10) + wheel(78, 82, 10),
    /* hjemme */
    gaffel: () => sh(rr(45, 46, 10, 50, 5), "#C9D1DE", -3, 0) + sh(pa("M30 8 L36 8 L36 30 L42 30 L42 8 L48 8 L48 30 L52 30 L52 8 L58 8 L58 30 L64 30 L64 8 L70 8 L70 36 Q70 50 50 50 Q30 50 30 36Z"), "#C9D1DE", -3, -3),
    tallerken: () => ground(50, 84, 44) + sh(el(50, 62, 44, 22), "#E3F1FD", -4, -4) + `<ellipse cx="50" cy="60" rx="28" ry="13" fill="#C9DDF2"/>` + `<ellipse cx="50" cy="62" rx="44" ry="22" fill="none" stroke="#3E7FE0" stroke-width="2" stroke-dasharray="3 4" opacity=".6"/>`,
    sofa: () => ground(50, 92, 46) + sh(rr(12, 26, 76, 40, 12), "#2DB077", -5, -4) + sh(rr(6, 52, 88, 30, 10), "#2DB077", -5, -4) +
      sh(rr(4, 44, 18, 38, 8), "#1F9E66", -3, -3) + sh(rr(78, 44, 18, 38, 8), "#1F9E66", -3, -3) + line("M50 56 L50 80", "#1F8A58", 2.5) +
      `<rect x="10" y="82" width="7" height="9" rx="2" fill="#8A5A3B"/><rect x="83" y="82" width="7" height="9" rx="2" fill="#8A5A3B"/>`,
    tannborste: () => `<g transform="rotate(-35 50 50)">` + sh(rr(14, 46, 72, 11, 5.5), "#3E7FE0", -3, -2) + sh(rr(62, 32, 22, 15, 3), "#FFFFFF", -2, -2) +
      [64, 69, 74, 79].map(x => `<rect x="${x}" y="32" width="3" height="14" fill="#BFE7F9"/>`).join("") + fill("M62 34 Q66 22 72 28 Q78 20 84 30Z", "#7FD3F5") + `</g>`,
    lampe: () => ground(50, 94, 26) + sh(rr(46, 44, 8, 46, 4), "#8A5A3B", -2, 0) + sh(el(50, 90, 22, 5), "#6B4430", -2, -2) +
      `<ellipse cx="50" cy="52" rx="34" ry="14" fill="#FFE07A" opacity=".35"/>` + sh(pa("M30 14 L70 14 L84 48 L16 48Z"), "#FFC93C", -5, -4),
    /* leker */
    bamse: () => ground(50, 94, 34) + sh(ci(28, 20, 9), "#B97A4A") + sh(ci(72, 20, 9), "#B97A4A") + `<circle cx="28" cy="20" r="4.5" fill="#E3A462"/><circle cx="72" cy="20" r="4.5" fill="#E3A462"/>` +
      sh(el(50, 70, 26, 22), "#B97A4A", -5, -5) + `<ellipse cx="50" cy="72" rx="14" ry="13" fill="#E3A462"/>` + sh(ci(24, 60, 9), "#B97A4A") + sh(ci(76, 60, 9), "#B97A4A") +
      sh(ci(34, 88, 10), "#B97A4A") + sh(ci(66, 88, 10), "#B97A4A") + sh(ci(50, 36, 22), "#B97A4A", -5, -5) + `<ellipse cx="50" cy="44" rx="10" ry="8" fill="#E3A462"/>` +
      eye(41, 32, .55) + eye(59, 32, .55) + `<ellipse cx="50" cy="40" rx="4" ry="3" fill="${DARK}"/>` + line("M46 46 Q50 49 54 46", DARK, 1.8),
    klosser: () => ground(50, 94, 42) + [[12, 62, "#F2565A", "A"], [48, 62, "#3E7FE0", "B"], [30, 30, "#FFC93C", "C"]].map(([x, y, c, t]) =>
      sh(rr(x, y, 32, 32, 5), c, -4, -4) + `<text x="${x + 14}" y="${y + 25}" font-family="Comic Sans MS, sans-serif" font-weight="bold" font-size="22" text-anchor="middle" fill="#fff">${t}</text>`).join(""),
    botte: () => ground(46, 92, 34) + line("M26 34 Q46 4 66 34", "#4A4E5E", 4) + sh(pa("M18 34 L74 34 L66 88 L26 88Z"), "#2DB077", -6, -4) + `<rect x="16" y="30" width="60" height="8" rx="4" fill="#1F9E66"/>` +
      sh(rr(78, 20, 7, 48, 3.5), "#FFC93C", -2, 0) + sh(pa("M72 64 L92 64 L90 84 Q82 92 74 84Z"), "#F2565A", -3, -3),
    /* natur og vær */
    blad: () => sh(pa("M50 6 Q86 24 82 58 Q78 84 50 92 Q22 84 18 58 Q14 24 50 6Z"), "#6FC64B", -6, -4) + line("M50 14 L50 96", "#3F9A3A", 3) +
      line("M50 40 L68 28 M50 56 L72 46 M50 40 L32 28 M50 56 L28 46 M50 72 L66 64 M50 72 L34 64", "#3F9A3A", 2.2),
    stein: () => ground(50, 88, 40) + sh(pa("M14 80 Q8 56 26 42 Q40 28 62 32 Q86 36 90 60 Q94 82 70 86 L28 86 Q16 86 14 80Z"), "#A3ABBB", -6, -6) +
      `<ellipse cx="40" cy="50" rx="7" ry="4" fill="#C9D1DE"/><ellipse cx="66" cy="68" rx="5" ry="3" fill="#8C95A8"/>`,
    kongle: () => ground(50, 94, 22) + sh(el(50, 54, 22, 36), "#A0643A", -4, -4) +
      [[50, 26], [40, 40], [60, 40], [32, 56], [50, 54], [68, 56], [40, 70], [60, 70], [50, 84]].map(([x, y]) => `<path d="M${x - 7} ${y} Q${x} ${y + 8} ${x + 7} ${y}" fill="none" stroke="#6E3F22" stroke-width="2.4" stroke-linecap="round"/>`).join("") +
      line("M50 18 L50 8", "#6E3F22", 3),
    snomann: () => ground(50, 95, 32) + sh(ci(50, 72, 23), "#FFFFFF", -5, -5) + sh(ci(50, 38, 16), "#FFFFFF", -4, -4) +
      `<rect x="36" y="14" width="28" height="7" rx="2" fill="#4A4E5E"/><rect x="40" y="2" width="20" height="16" rx="2" fill="#4A4E5E"/>` +
      eye(44, 35, .45) + eye(56, 35, .45) + fill("M50 40 L64 43 L50 45Z", "#F2862A") + [62, 72, 82].map(y => `<circle cx="50" cy="${y}" r="2.6" fill="${DARK}"/>`).join("") +
      line("M30 64 L12 50 M70 64 L88 50", "#8A5A3B", 3) + sh(rr(34, 50, 32, 7, 3.5), "#F2565A", -2, -2),
    vind: () => line("M8 30 L62 30 Q78 30 78 18 Q78 8 68 8 Q60 8 60 16", "#7FB8E8", 6) + line("M8 52 L80 52 Q94 52 94 64 Q94 76 82 76 Q72 76 72 66", "#7FB8E8", 6) + line("M8 74 L48 74", "#7FB8E8", 6) +
      sh(el(60, 86, 8, 4, -20), "#6FC64B", -2, -2) + sh(el(32, 90, 7, 3.5, 25), "#F2A43A", -2, -2),
    /* frukt og grønnsaker */
    appelsin: () => ground(50, 92, 30) + sh(ci(50, 54, 34), "#F2932A", -7, -6) + sh(el(60, 18, 10, 5, -25), "#6FC64B", -2, -2) +
      [[38, 42], [56, 36], [66, 56], [44, 66], [30, 56]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#D9771A"/>`).join(""),
    agurk: () => ground(50, 88, 42) + `<g transform="rotate(-20 50 55)">` + sh(rr(8, 40, 84, 28, 14), "#3F9A3A", -5, -4) +
      [22, 40, 58, 76].map(x => `<ellipse cx="${x}" cy="48" rx="2.4" ry="1.6" fill="#8ED16F"/>`).join("") + `</g>`,
    potet: () => ground(50, 88, 38) + sh(pa("M14 58 Q12 34 38 30 Q62 24 80 36 Q94 48 86 68 Q76 86 48 84 Q16 82 14 58Z"), "#D9A86A", -6, -6) +
      [[34, 46], [60, 40], [70, 64], [42, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#A97A44"/>`).join(""),
    brokkoli: () => ground(50, 94, 26) + sh(pa("M42 56 L58 56 L60 90 L40 90Z"), "#9ED97A", -3, -2) +
      sh(bumpShape(50, 40, 18, 13, 7), "#3F9A3A", -5, -5) + [[40, 34], [58, 30], [50, 46], [64, 44], [34, 48]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#57B04A"/>`).join(""),
    /* til memory */
    bein: () => ground(50, 84, 40) + `<g transform="rotate(-20 50 55)">` + sh(multi(rr(22, 46, 56, 16, 6), ci(20, 46, 10), ci(20, 62, 10), ci(80, 46, 10), ci(80, 62, 10)), "#F6EBD6", -4, -4) + `</g>`,
    papir: () => ground(50, 94, 34) + sh(rr(20, 6, 60, 84, 4), "#FFFFFF", -4, -3) + [24, 36, 48, 60, 72].map(y => `<rect x="28" y="${y}" width="44" height="2.5" rx="1" fill="#BFE7F9"/>`).join(""),
    pute: () => ground(50, 84, 44) + sh(pa("M8 36 Q8 22 22 24 Q50 30 78 24 Q92 22 92 36 L92 64 Q92 78 78 76 Q50 70 22 76 Q8 78 8 64Z"), "#BFE7F9", -5, -5) + line("M30 50 L70 50", "#8FCFEF", 2),
    blomst: () => ground(50, 94, 20) + line("M50 52 L50 92", "#3F9A3A", 5) + sh(el(62, 76, 10, 5, -30), "#6FC64B", -2, -2) +
      [0, 72, 144, 216, 288].map(a => { const r = a * Math.PI / 180; return sh(ci(+(50 + Math.cos(r) * 15).toFixed(1), +(36 + Math.sin(r) * 15).toFixed(1), 11), "#F271A8", -2, -2); }).join("") + sh(ci(50, 36, 9), "#FFC93C", -2, -2),
    /* sorteringskurv */
    kurv: () => kurvArt("#C98B5A"),
    /* ikon til Lekeveien: tre like og én som ikke passer */
    ikonPasser: () => `<rect x="10" y="10" width="34" height="34" rx="7" fill="#fff"/><rect x="56" y="10" width="34" height="34" rx="7" fill="#fff"/><rect x="10" y="56" width="34" height="34" rx="7" fill="#fff"/>` +
      `<circle cx="73" cy="73" r="17" fill="#fff" opacity=".55"/>` + line("M64 64 L82 82 M82 64 L64 82", "#fff", 5)
  });
  function kurvArt(c) {
    return ground(50, 94, 46) + sh(pa("M8 40 L92 40 L82 88 Q80 92 74 92 L26 92 Q20 92 18 88Z"), c, -6, -4) +
      [52, 64, 76].map(y => line(`M${10 + (y - 40) / 5} ${y} L${90 - (y - 40) / 5} ${y}`, dk(c, .3), 2.2)).join("") +
      [30, 50, 70].map(x => line(`M${x} 42 L${x + (50 - x) * .14} 90`, dk(c, .3), 2.2)).join("") + sh(rr(4, 34, 92, 10, 5), dk(c, .1), -2, -2);
  }
  /* former i farger, til «Farger og former» */
  const FORMS = {
    sirkel: ci(50, 52, 36),
    firkant: rr(16, 18, 68, 68, 8),
    trekant: pa("M50 12 Q54 12 56 16 L90 80 Q92 88 84 88 L16 88 Q8 88 10 80 L44 16 Q46 12 50 12Z"),
    hjerte: pa("M50 88 Q10 62 10 38 Q10 16 30 16 Q44 16 50 30 Q56 16 70 16 Q90 16 90 38 Q90 62 50 88Z"),
    stjerne: pa("M50 8 L61 36 L92 38 L68 58 L76 90 L50 72 L24 90 L32 58 L8 38 L39 36Z"),
    rektangel: rr(8, 30, 84, 46, 8)
  };
  const FARGER = { rod: ["#F2565A", "rød"], bla: ["#3E7FE0", "blå"], gul: ["#FFC93C", "gul"], gronn: ["#2DB077", "grønn"], lilla: ["#8E63DC", "lilla"], oransje: ["#F2932A", "oransje"] };
  const FORM_NAVN = { sirkel: "sirkel", firkant: "firkant", trekant: "trekant", hjerte: "hjerte", stjerne: "stjerne", rektangel: "rektangel" };
  const ALL = Object.assign({}, A, N, P, I, O, S);
  window.ART = {
    svg(key, cls = "") { const f = ALL[key]; return f ? wrap(f(), cls) : ""; },
    has: key => !!ALL[key],
    // preposisjoner: ART.prep("under", "bord", "katt")
    prep(prep, ref, animal = "katt", cls = "") { const f = PREP[ref] && PREP[ref][prep]; return f ? wrap(f(animal), cls) : ""; },
    preps: Object.fromEntries(Object.entries(PREP).map(([r, o]) => [r, Object.keys(o)])),
    prepWords: PREP_WORDS, refWords: REF_WORDS,
    // «Flytt dyret»: ART.scene("bord", "under", "katt"), eller prep = null for bare tingen
    scene(ref, prep, animal = "katt", open) { const m = MOVE[ref]; if (!m) return ""; return wrap(prep ? m[prep](animal) : m.base(open)); },
    movePreps: Object.fromEntries(Object.entries(ZONES).map(([r, z]) => [r, Object.keys(z)])),
    zones: ZONES,
    // fase 3: ART.form("trekant", "bla"), ART.kurv("#3E7FE0")
    form(f, farge, cls = "") { const F = FORMS[f], c = FARGER[farge]; return F && c ? wrap(ground(50, 95, 34) + sh(F, c[0], -6, -5), cls) : ""; },
    forms: FORM_NAVN, colors: FARGER,
    kurv: (c = "#C98B5A", cls = "") => wrap(kurvArt(c), cls),
    // handling gjort av en bestemt person: ART.act("leser", "jente")
    act(key, who, cls = "") { const f = ALL[key]; if (!f) return ""; const keep = W; W = LOOKS[who] || LOOKS.barn; try { return wrap(f(), cls); } finally { W = keep; } },
    actions: ["spiser", "drikker", "sover", "lop", "gar", "hopper", "leser", "kaster", "sparker", "synger", "maler", "vasker", "sykler", "leker"],
    people: Object.keys(LOOKS).filter(k => k !== "barn"),
    animals: Object.keys(A).map(key => ({ key, name: ANIMAL_NAMES[key] })),
    props: Object.keys(P),
    words: WORDS,
    // gamle emoji-avatarer blir oversatt til tegningene
    fromEmoji: { "🦊": "rev", "🐻": "bjorn", "🐨": "bjorn", "🐼": "bjorn", "🐯": "tiger", "🦁": "love", "🐸": "frosk", "🐵": "ape", "🐰": "kanin",
      "🐱": "katt", "🐶": "hund", "🐷": "gris", "🐮": "ku", "🐔": "hone", "🐧": "pingvin", "🐙": "krabbe", "🦖": "krokodille", "🐢": "skilpadde",
      "🐬": "delfin", "🦋": "sommerfugl", "🐝": "bie", "🐞": "bie", "🦉": "ugle", "🐳": "hval", "🦕": "krokodille", "🦒": "sjiraff", "🐘": "elefant",
      "🦔": "pinnsvin", "🐿️": "ekorn", "🦄": "hest" }
  };
})();
