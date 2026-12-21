/* Stor skjerm: alt vokser jevnt på store skjermer (TV, lerret, tavle).
   Sidene er laget for ca. 1300 x 840. Er skjermen større, forstørres hele siden
   med CSS zoom. Viewport-enheter skrives som var(--vh)/var(--vw) i CSS, slik at de
   ikke blir forstørret to ganger. ZM() gir gjeldende forstørrelse til skript som
   regner om fra skjermposisjoner (getBoundingClientRect, clientX) til CSS-piksler. */
(function () {
  const BASE_W = 1300, BASE_H = 840, MAX = 3;
  const root = document.documentElement;
  function fit() {
    let z = Math.min(innerWidth / BASE_W, innerHeight / BASE_H);
    z = z < 1.05 ? 1 : Math.min(MAX, Math.round(z * 100) / 100);
    root.style.setProperty("--z", z);
    root.style.zoom = z === 1 ? "" : z;
  }
  window.ZM = () => parseFloat(root.style.zoom) || 1;
  fit();
  addEventListener("resize", fit);
})();
