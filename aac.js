/* ASK-støtte (alternativ og supplerende kommunikasjon) for bildespillene:
   - trykk på et bilde med data-say, så sier maskinen ordet (norsk stemme i nettleseren)
   - fargekoder etter ordklasse, som på vanlige ASK-tavler: hvem gul, gjør grønn, hva oransje, hvor lilla
   - «Les høyt»: leser en setning ord for ord mens bildet til hvert ord lyser opp
   - knappen «Tale» i verktøylinja slår stemmen av og på (huskes) */
(function () {
  const KEY = "aacTale";
  let on = localStorage.getItem(KEY) !== "0";
  const synth = window.speechSynthesis;
  let voice = null, token = 0;

  function findVoice() {
    if (!synth) return;
    const vs = synth.getVoices();
    voice = vs.find(v => /^nb/i.test(v.lang)) || vs.find(v => /^no/i.test(v.lang)) || vs.find(v => /^nn/i.test(v.lang)) || null;
  }
  if (synth) { findVoice(); synth.addEventListener && synth.addEventListener("voiceschanged", findVoice); }

  // ett ord eller en setning; svarer med et løfte som blir ferdig når stemmen er ferdig
  function say(text, rate = .85) {
    return new Promise(res => {
      if (!on || !synth || !text) return res();
      const u = new SpeechSynthesisUtterance(String(text));
      u.lang = voice ? voice.lang : "nb-NO";
      if (voice) u.voice = voice;
      u.rate = rate; u.pitch = 1.05;
      let done = false; const end = () => { if (!done) { done = true; res(); } };
      u.onend = end; u.onerror = end;
      // reserve: noen nettlesere glemmer å si fra når de er ferdige
      setTimeout(end, 900 + String(text).length * 160);
      synth.speak(u);
    });
  }
  function stop() { token++; if (synth) synth.cancel(); document.querySelectorAll(".aac-now").forEach(x => x.classList.remove("aac-now")); }
  function speakNow(text) { stop(); return say(text); }

  // les kortene i rekkefølge: hvert kort lyser mens ordet sies. Kort uten ord (hull) lyser bare litt.
  async function readCards(cards) {
    stop(); const my = token;
    if (!on) return;
    for (const c of cards) {
      if (my !== token) return;
      c.classList.add("aac-now");
      const w = c.dataset && c.dataset.say;
      if (w) await say(w, .8); else await new Promise(r => setTimeout(r, 650));
      c.classList.remove("aac-now");
      if (my !== token) return;
      await new Promise(r => setTimeout(r, 120));
    }
  }
  function readText(text) { return speakNow(text); }

  // trykk på et bilde: si ordet (spillet selv gjør det det pleier i tillegg)
  document.addEventListener("click", ev => {
    const el = ev.target.closest("[data-say]");
    if (!el || !on) return;
    speakNow(el.dataset.say);
    el.classList.remove("aac-tap"); void el.offsetWidth; el.classList.add("aac-tap");
  }, true);

  // fargeforklaring som kan settes inn over et spill
  const ROLES = { s: ["Hvem", "#F6C453"], v: ["Gjør", "#3DBE6E"], o: ["Hva", "#F28C28"], p: ["Hvor", "#9B6BD6"] };
  const legend = roles => `<div class="aac-legend" aria-hidden="true">${roles.map(r => `<span style="--ac:${ROLES[r][1]}"><i></i>${ROLES[r][0]}</span>`).join("")}</div>`;

  // «Tale»-knapp i verktøylinja og «Les høyt» ved teksten den voksne skal lese
  function setup() {
    const tb = document.querySelector(".toolbar");
    if (tb && !document.getElementById("aacTale")) {
      const b = document.createElement("button");
      b.className = "btn"; b.id = "aacTale";
      const paint = () => {
        const loaded = synth && synth.getVoices().length > 0, missing = on && loaded && !voice;
        b.textContent = on ? (missing ? "Tale: på (ingen norsk stemme)" : "Tale: på") : "Tale: av";
        b.classList.toggle("on", on);
        b.title = !synth ? "Denne nettleseren kan ikke snakke"
          : missing ? "Denne maskinen har ingen norsk stemme. Åpne siden i Microsoft Edge, eller legg til norsk tale i Windows: Innstillinger, Tid og språk, Tale."
          : "Trykk på et bilde for å høre ordet";
      };
      if (synth && synth.addEventListener) synth.addEventListener("voiceschanged", () => setTimeout(paint, 50));
      b.onclick = () => { on = !on; localStorage.setItem(KEY, on ? "1" : "0"); if (!on) stop(); paint(); };
      paint();
      if (synth) setTimeout(paint, 1200);
      tb.insertBefore(b, tb.querySelector("#printBtn") || null);
    }
    document.querySelectorAll(".prompt").forEach(p => {
      const s = p.querySelector("#say");
      if (!s || p.querySelector(".aac-read")) return;
      const b = document.createElement("button");
      b.className = "btn aac-read"; b.type = "button"; b.textContent = "Les høyt";
      b.onclick = () => readText(s.textContent);
      p.appendChild(b);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup); else setup();

  window.AAC = { say: speakNow, readCards, readText, stop, legend, ROLES, get on() { return on; } };
})();
