/* Stor skjerm: alt vokser jevnt på store skjermer (TV, lerret, tavle).
   Sidene er laget for ca. 1300 x 840. Er skjermen større, forstørres hele siden
   med CSS zoom. Blir siden da høyere enn skjermen, krymper forstørrelsen litt til
   alt får plass uten å rulle (aldri under 1). Viewport-enheter skrives som
   var(--vh)/var(--vw) i CSS, slik at de ikke blir forstørret to ganger. ZM() gir
   gjeldende forstørrelse til skript som regner om fra skjermposisjoner
   (getBoundingClientRect, clientX) til CSS-piksler. */
(function () {
  const BASE_W = 1300, BASE_H = 840, MAX = 3;
  const root = document.documentElement;
  function set(z) {
    root.style.setProperty("--z", z);
    root.style.zoom = z === 1 ? "" : z;
  }
  function fit() {
    let z = Math.min(innerWidth / BASE_W, innerHeight / BASE_H);
    z = z < 1.05 ? 1 : Math.min(MAX, Math.round(z * 100) / 100);
    set(z);
    // krymp til innholdet får plass i høyden (noen få runder, siden noe er målt i --vh)
    for (let i = 0; i < 4 && z > 1; i++) {
      const h = root.scrollHeight;
      if (h <= innerHeight + 2) break;
      z = Math.max(1, Math.floor(z * (innerHeight / h) * 100) / 100);
      set(z);
    }
  }
  window.ZM = () => parseFloat(root.style.zoom) || 1;
  fit();
  addEventListener("resize", fit);
  // nytt innhold (ny runde, åpnet meny) kan gjøre siden høyere: tilpass igjen
  let t = 0, lastH = 0;
  function later() {
    clearTimeout(t);
    t = setTimeout(() => { const h = root.scrollHeight; if (h !== lastH) { fit(); lastH = root.scrollHeight; } }, 120);
  }
  addEventListener("load", later);
  document.addEventListener("DOMContentLoaded", () => {
    if (window.ResizeObserver) new ResizeObserver(later).observe(document.body);
    later();
  });
})();
