/* Lyd: publikum som klapper og jubler når konfettien smeller.
   Alt lages med Web Audio, så det trengs ingen lydfiler.
   Legges inn nederst på hver side; den pakker inn sidens egen confetti(n, from). */
(function () {
  const KEY = "jubelLyd";
  let on = localStorage.getItem(KEY) !== "0";
  let ac = null, noise = null, lastAt = 0, lastEnd = 0;

  function ctx() {
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ac = new AC();
      // to sekunder hvit støy, brukes til både klapp og jubel
      noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
      const d = noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ac.state === "suspended") ac.resume();
    return ac;
  }
  const rnd = (a, b) => a + Math.random() * (b - a);

  // ett håndklapp: en kort, skarp støystøt gjennom et båndpassfilter
  function clap(t, gain, out) {
    const src = ac.createBufferSource(); src.buffer = noise;
    const bp = ac.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = rnd(900, 2200); bp.Q.value = rnd(.8, 1.6);
    const g = ac.createGain();
    g.gain.setValueAtTime(0, t);
    // et klapp er egentlig to-tre bitte små smell rett etter hverandre
    g.gain.linearRampToValueAtTime(gain, t + .002);
    g.gain.exponentialRampToValueAtTime(gain * .3, t + .012);
    g.gain.linearRampToValueAtTime(gain * .8, t + .016);
    g.gain.exponentialRampToValueAtTime(.0005, t + rnd(.07, .12));
    src.connect(bp).connect(g).connect(out);
    src.start(t, rnd(0, 1.8), .14);
  }

  // jubel: et sus av mange stemmer, og noen «jippi» som glir opp
  function cheer(t, dur, level, out) {
    const src = ac.createBufferSource(); src.buffer = noise; src.loop = true;
    const bp = ac.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 1100; bp.Q.value = .6;
    const lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 3200;
    const g = ac.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(level * .22, t + .25);
    g.gain.setValueAtTime(level * .22, t + dur * .55);
    g.gain.exponentialRampToValueAtTime(.0005, t + dur);
    src.connect(bp).connect(lp).connect(g).connect(out);
    src.start(t); src.stop(t + dur + .05);
    const voices = Math.round(3 + level * 4);
    for (let i = 0; i < voices; i++) {
      const s = t + rnd(0, .5), len = rnd(.5, 1.1), f0 = rnd(260, 520);
      const o = ac.createOscillator(); o.type = "sawtooth";
      o.frequency.setValueAtTime(f0, s); o.frequency.exponentialRampToValueAtTime(f0 * rnd(1.4, 1.9), s + len * .6);
      o.frequency.exponentialRampToValueAtTime(f0 * 1.2, s + len);
      const vib = ac.createOscillator(), vg = ac.createGain(); vib.frequency.value = rnd(5, 7); vg.gain.value = f0 * .02;
      vib.connect(vg).connect(o.frequency);
      const f1 = ac.createBiquadFilter(); f1.type = "bandpass"; f1.frequency.value = rnd(700, 1000); f1.Q.value = 4;
      const vgain = ac.createGain();
      vgain.gain.setValueAtTime(0, s); vgain.gain.linearRampToValueAtTime(level * .05, s + .08);
      vgain.gain.exponentialRampToValueAtTime(.0005, s + len);
      o.connect(f1).connect(vgain).connect(out);
      o.start(s); o.stop(s + len + .05); vib.start(s); vib.stop(s + len + .05);
    }
  }

  // n = hvor mye konfetti: lite konfetti gir litt klapping, mye gir hele salen
  function play(n) {
    if (!on) return;
    if (typeof state !== "undefined" && state && state.sound === "off") return; // Lykkehjulets egen lydbryter
    if (matchMedia("(prefers-reduced-motion: reduce)").matches && n < 100) return;
    const now = performance.now();
    if (now - lastAt < 900 && now < lastEnd) return; // ikke dobbel jubel når flere konfetti-smell kommer samtidig
    if (!ctx()) return;
    const big = n >= 150, mid = n >= 60;
    const dur = big ? 2.8 : mid ? 1.9 : 1.2;
    const clappers = big ? 26 : mid ? 14 : 7;
    const level = big ? 1 : mid ? .7 : .45;
    lastAt = now; lastEnd = now + dur * 1000;
    const out = ac.createGain(); out.gain.value = 2.2;
    const comp = ac.createDynamicsCompressor(); out.connect(comp).connect(ac.destination);
    const t0 = ac.currentTime + .03;
    for (let c = 0; c < clappers; c++) {
      const rate = rnd(3.6, 5.6), start = rnd(0, .25), stop = dur * rnd(.75, 1);
      for (let t = start; t < stop; t += 1 / rate + rnd(-.02, .02)) {
        const fade = Math.min(1, t / .2) * Math.max(0, 1 - Math.pow(t / stop, 3));
        clap(t0 + t, .16 * level * fade * rnd(.5, 1), out);
      }
    }
    if (mid) cheer(t0, dur, level, out);
  }

  // pakk inn sidens confetti, så lyden kommer samtidig
  if (typeof window.confetti === "function") {
    const orig = window.confetti;
    window.confetti = function (n) { try { play(n || 100); } catch (e) {} return orig.apply(this, arguments); };
  }

  // liten bryter i menylinja: Jubel på/av
  const nav = document.querySelector("nav.tabs");
  if (nav) {
    const b = document.createElement("button");
    b.className = "jubel-btn"; b.type = "button";
    const label = () => { b.textContent = on ? "Jubel: på" : "Jubel: av"; b.setAttribute("aria-pressed", on); b.title = "Klapping og jubel når noen klarer det"; };
    b.onclick = () => { on = !on; localStorage.setItem(KEY, on ? "1" : "0"); label(); if (on) play(80); };
    label(); nav.appendChild(b);
  }
  window.Jubel = { play };
})();
