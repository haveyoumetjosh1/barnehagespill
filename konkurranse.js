/* Konkurranse: alle mot alle (2–30 spillere) eller lag. Spillerne/lagene bytter på, én runde hver om gangen.
   Klart = 1 poeng, ikke klart / gi opp = 0 poeng. Til slutt vises en rangering.
   Siden som bruker dette kaller Comp.init({...}) og Comp.roundOver(klart) når en runde er ferdig. */
(function () {
  const TEAM_COLORS = ["#E8473F", "#2F6FDB", "#1F9E66", "#E8890C"];
  const TEAM_NAMES = ["Lag Rød", "Lag Blå", "Lag Grønn", "Lag Oransje"];
  const $ = id => document.getElementById(id);
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const txt = t => [...String(t).toUpperCase()].map(ch => window.letterHTML ? letterHTML(ch) : esc(ch)).join("");

  let opts = null;
  let setup = load();
  let match = null; // { sides:[{name,color,members,points}], turn, total, rounds }

  const MAX_PLAYERS = 30;

  /* ---------- avatarer: et dyr/emoji, eller et eget bilde ---------- */
  const AVATARS = ART.animals.map(a => a.key); // egne tegninger (kunst.js)
  let avatars = {};
  try { avatars = JSON.parse(localStorage.getItem("compAvatars")) || {}; } catch (e) {}
  const avKey = name => String(name).trim().toLowerCase();
  // fast standard-dyr ut fra navnet, så samme barn får samme dyr hver gang
  function defaultAv(name) { let h = 0; for (const c of avKey(name)) h = (h * 31 + c.codePointAt(0)) >>> 0; return AVATARS[h % 30]; }
  function avatarOf(name) {
    const a = avatars[avKey(name)];
    if (!a) return defaultAv(name);
    if (a.startsWith("data:") || ART.has(a)) return a;
    return ART.fromEmoji[a] || defaultAv(name); // gamle emoji-valg blir til tegninger
  }
  function avHTML(a, cls = "") {
    return a.startsWith("data:") ? `<img class="av ${cls}" src="${a}" alt="">` : `<span class="av ${cls}">${ART.svg(ART.has(a) ? a : "rev")}</span>`;
  }
  function saveAvatars() {
    try { localStorage.setItem("compAvatars", JSON.stringify(avatars)); return true; }
    catch (e) { alert("Det er ikke plass til flere bilder. Fjern noen bilder først."); return false; }
  }
  // gjør et bilde om til en liten, firkantet rute (sparer plass)
  function shrinkPicture(file) {
    return new Promise((ok, fail) => {
      const url = URL.createObjectURL(file), img = new Image();
      img.onload = () => {
        const S = 160, c = document.createElement("canvas"); c.width = c.height = S;
        const side = Math.min(img.width, img.height);
        c.getContext("2d").drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, S, S);
        URL.revokeObjectURL(url);
        ok(c.toDataURL("image/jpeg", 0.8));
      };
      img.onerror = () => { URL.revokeObjectURL(url); fail(); };
      img.src = url;
    });
  }
  // farger til mange spillere: går rundt hjulet så naboer ikke får lik farge
  const playerColor = i => ["#E8473F", "#2F6FDB", "#1F9E66", "#E8890C", "#8B5BD6", "#D9468F", "#0E8A9A", "#A0522D"][i % 8];

  function load() {
    let s = null;
    try { s = JSON.parse(localStorage.getItem("compSetup")); } catch (e) {}
    if (!s || !s.type) {
      // start med navnene fra Bokstavtrekning, hvis de finnes
      let kids = "";
      const DEFAULT = ["OLA", "KARI", "PER", "LIV", "NOA", "EMMA", "JONAS", "SARA", "ELI", "TOR", "MIA"];
      try { kids = (JSON.parse(localStorage.getItem("letterDrawNames")) || DEFAULT).join("\n"); } catch (e) { kids = DEFAULT.join("\n"); }
      s = { type: "players", names: kids, teams: 2, teamNames: TEAM_NAMES.slice(), members: ["", "", "", ""], rounds: 3 };
    }
    if (s.type === "1v1") { s.type = "players"; s.names = (s.players || []).filter(Boolean).join("\n"); } // eldre oppsett
    if (typeof s.names !== "string") s.names = "";
    return s;
  }
  const nameList = () => setup.names.split(/[,\n]/).map(x => x.trim()).filter(Boolean).slice(0, MAX_PLAYERS);
  function saveSetup() { localStorage.setItem("compSetup", JSON.stringify(setup)); }

  /* ---------- oppsett i siden ---------- */
  function build() {
    // Øving / Konkurranse foran de andre innstillingene
    const set = document.createElement("div");
    set.className = "setting";
    set.innerHTML = `Spill <div class="seg" id="compMode"><button data-m="0" class="on">Øving</button><button data-m="1">Konkurranse</button></div>`;
    opts.toolbar.prepend(set);
    set.querySelectorAll("button").forEach(b => b.onclick = () => (b.dataset.m === "1" ? openSetup() : askStop()));

    // poengtavle under innstillingene
    const board = document.createElement("div");
    board.className = "scoreboard hidden-board";
    board.id = "compBoard";
    opts.toolbar.after(board);

    document.body.insertAdjacentHTML("beforeend", `
<div class="dialog" id="compDlg"><div class="panel">
  <div class="panel-head"><h2>Konkurranse</h2><button class="btn" id="compCancel">Lukk</button></div>
  <div class="comp-row"><span>Hvem spiller?</span>
    <div class="seg" id="compType"><button data-t="players">Hver for seg</button><button data-t="teams">Lag</button></div></div>
  <div id="compPlayers" class="comp-fields"></div>
  <div class="comp-row"><span>Runder hver</span>
    <div class="seg" id="compRounds"><button data-r="1">1</button><button data-r="3">3</button><button data-r="5">5</button><button data-r="10">10</button></div></div>
  <div class="comp-row"><span>Vanskelighet</span>
    <div class="seg" id="compDiff"><button data-d="fixed">Som valgt</button><button data-d="up">Blir vanskeligere</button><button data-d="random">Tilfeldig</button></div></div>
  <div class="av-pick" id="avPick">
    <div class="av-pick-head"><span id="avFor"></span><button class="btn" id="avClose">Ferdig</button></div>
    <div class="av-grid" id="avGrid"></div>
    <div class="actions">
      <label class="btn" for="avFile">Eget bilde</label>
      <input type="file" id="avFile" accept="image/*" hidden>
      <button class="btn" id="avReset">Tilbake til standard</button>
    </div>
  </div>
  <p class="comp-msg" id="compMsg"></p>
  <p>Dere bytter på. Klart = 1 poeng. I konkurranse har alle 5 feil per runde, og «Hjelp meg» er av, så det blir rettferdig.</p>
  <div class="actions"><button class="btn primary" id="compStart">Start konkurransen</button></div>
</div></div>
<div class="dialog" id="compEnd"><div class="panel comp-end">
  <h2 id="compWinner"></h2>
  <ol class="ranking" id="compRanking"></ol>
  <div class="actions"><button class="btn primary" id="compAgain">Spill igjen</button><button class="btn" id="compDone">Ferdig</button></div>
</div></div>
<div class="turn" id="compTurn" title="Trykk for å starte"><div class="turn-who" id="compTurnWho"></div><div class="turn-av" id="compTurnAv"></div><div class="turn-name" id="compTurnName"></div><div class="turn-sub" id="compTurnSub"></div></div>`);

    $("compCancel").onclick = () => $("compDlg").classList.remove("open");
    $("avGrid").innerHTML = AVATARS.map(a => `<button data-a="${a}" title="${ART.animals.find(x => x.key === a).name}">${ART.svg(a)}</button>`).join("");
    $("avGrid").querySelectorAll("button").forEach(b => b.onclick = () => setAv(b.dataset.a));
    $("avClose").onclick = closePicker;
    $("avReset").onclick = () => { delete avatars[avKey(picking)]; saveAvatars(); refreshAvs(); };
    $("avFile").onchange = async () => {
      const f = $("avFile").files[0]; $("avFile").value = "";
      if (!f) return;
      try { setAv(await shrinkPicture(f)); } catch (e) { alert("Klarte ikke å lese bildet. Prøv et annet."); }
    };
    $("compType").querySelectorAll("button").forEach(b => b.onclick = () => { readFields(); setup.type = b.dataset.t; saveSetup(); renderSetup(); });
    $("compRounds").querySelectorAll("button").forEach(b => b.onclick = () => { setup.rounds = +b.dataset.r; saveSetup(); renderSetup(); });
    $("compDiff").querySelectorAll("button").forEach(b => b.onclick = () => { readFields(); setup.diff = b.dataset.d; saveSetup(); renderSetup(); });
    $("compStart").onclick = () => {
      readFields(); saveSetup();
      if (setup.type === "players" && nameList().length < 2) { $("compMsg").textContent = "Skriv minst 2 navn."; return; }
      $("compDlg").classList.remove("open"); start();
    };
    $("compAgain").onclick = () => { $("compEnd").classList.remove("open"); start(); };
    $("compDone").onclick = () => { $("compEnd").classList.remove("open"); stop(); };
    $("compTurn").onclick = hideTurn;
    document.addEventListener("keydown", e => {
      if (!$("compTurn").classList.contains("show")) return;
      e.stopImmediatePropagation(); // ingen bokstaver teller før turen har startet
      if (["Enter", " ", "Escape"].includes(e.key)) { e.preventDefault(); hideTurn(); }
    }, true);
  }

  /* én rad per spiller: rundt bilde til venstre, navn, og ✕ for å fjerne */
  let rows = null;
  function syncRows() { setup.names = rows.map(r => r.trim()).filter(Boolean).join("\n"); saveSetup(); }
  function parkPicker() { $("compMsg").before($("avPick")); closePicker(); } // ut av lista før den bygges på nytt

  function renderSetup() {
    $("compType").querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.t === setup.type));
    $("compRounds").querySelectorAll("button").forEach(b => b.classList.toggle("on", +b.dataset.r === setup.rounds));
    if (!setup.diff) setup.diff = "up";
    $("compDiff").querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.d === setup.diff));
    parkPicker();
    if (!rows) { rows = nameList(); }
    while (rows.length < 2) rows.push("");
    let html = "";
    if (setup.type === "players") {
      html = `<div class="comp-sub">Trykk på bildet for å velge dyr eller eget bilde.</div>
        <div class="p-rows" id="pRows"></div>
        <div class="p-foot"><button class="btn add-row" id="addRow">＋ Legg til spiller</button><span class="comp-count" id="compCount"></span></div>`;
    } else {
      html = `<div class="comp-row"><span>Antall lag</span><div class="seg" id="compTeams">` +
        [2, 3, 4].map(n => `<button data-n="${n}" class="${n === setup.teams ? "on" : ""}">${n}</button>`).join("") + `</div></div>` +
        Array.from({ length: setup.teams }, (_, i) => `<div class="comp-team" style="--sc:${TEAM_COLORS[i]}">
          <div class="p-row team-row"><button class="av-btn" data-team="${i}" title="Velg bilde for laget"></button>
          <input type="text" id="compT${i}" maxlength="16" value="${esc(setup.teamNames[i] || TEAM_NAMES[i])}"></div>
          <input type="text" class="comp-members" id="compM${i}" placeholder="Hvem er på laget? F.eks. Ola, Kari (kan stå tomt)" value="${esc(setup.members[i] || "")}">
          <div class="av-list" id="compAvs${i}"></div>
        </div>`).join("");
    }
    $("compPlayers").innerHTML = html;
    if (setup.type === "players") {
      renderRows();
      $("addRow").onclick = () => addRow(rows.length);
    } else {
      renderTeamAvs();
      let t;
      $("compPlayers").querySelectorAll("input").forEach(el => el.addEventListener("input", () => {
        clearTimeout(t); t = setTimeout(() => { readFields(); saveSetup(); renderTeamAvs(); }, 250);
      }));
      $("compTeams").querySelectorAll("button").forEach(b => b.onclick = () => { readFields(); setup.teams = +b.dataset.n; saveSetup(); renderSetup(); });
    }
  }

  function rowAv(n) { return n.trim() ? avHTML(avatarOf(n)) : `<span class="av empty">＋</span>`; }
  function renderRows(focus) {
    parkPicker();
    $("pRows").innerHTML = rows.map((n, i) => `<div class="p-row" style="--sc:${playerColor(i)}">
      <button class="av-btn" data-i="${i}" title="Velg bilde">${rowAv(n)}</button>
      <input type="text" class="p-name" data-i="${i}" maxlength="16" placeholder="Spiller ${i + 1}" value="${esc(n)}">
      <button class="p-del" data-i="${i}" title="Fjern spiller" aria-label="Fjern spiller">✕</button></div>`).join("");
    $("pRows").querySelectorAll(".p-name").forEach(inp => {
      const i = +inp.dataset.i;
      inp.oninput = () => {
        rows[i] = inp.value; syncRows(); updateCount(); $("compMsg").textContent = "";
        inp.parentElement.querySelector(".av-btn").innerHTML = rowAv(inp.value);
      };
      inp.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); addRow(i + 1); } };
    });
    $("pRows").querySelectorAll(".av-btn").forEach(b => b.onclick = () => {
      const n = rows[+b.dataset.i].trim();
      if (!n) { $("compMsg").textContent = "Skriv navnet først, så kan du velge bilde."; b.nextElementSibling.focus(); return; }
      openPicker(n, b.parentElement);
    });
    $("pRows").querySelectorAll(".p-del").forEach(b => b.onclick = () => {
      rows.splice(+b.dataset.i, 1);
      if (!rows.length) rows.push("");
      syncRows(); renderRows();
    });
    updateCount();
    if (focus != null) { const f = $("pRows").querySelector(`.p-name[data-i="${focus}"]`); if (f) { f.focus(); f.scrollIntoView({ block: "nearest" }); } }
  }
  function addRow(at) {
    if (rows.length >= MAX_PLAYERS) { $("compMsg").textContent = `Høyst ${MAX_PLAYERS} spillere.`; return; }
    rows.splice(at, 0, "");
    renderRows(at);
  }
  function updateCount() {
    const n = nameList().length;
    $("compCount").textContent = `${n} ${n === 1 ? "spiller" : "spillere"}`;
    $("addRow").disabled = rows.length >= MAX_PLAYERS;
  }

  function renderTeamAvs() {
    parkPicker();
    for (let i = 0; i < setup.teams; i++) {
      const team = setup.teamNames[i] || TEAM_NAMES[i];
      const btn = $("compPlayers").querySelector(`.av-btn[data-team="${i}"]`);
      btn.innerHTML = avHTML(avatarOf(team));
      btn.onclick = () => openPicker(setup.teamNames[i] || TEAM_NAMES[i], btn.parentElement);
      const members = (setup.members[i] || "").split(/[,\n]/).map(x => x.trim()).filter(Boolean);
      const box = $("compAvs" + i);
      box.innerHTML = members.map(n =>
        `<button class="av-chip" data-n="${esc(n)}" title="Velg bilde for ${esc(n)}">${avHTML(avatarOf(n))}<span>${esc(n)}</span></button>`).join("");
      box.querySelectorAll(".av-chip").forEach(b => b.onclick = () => openPicker(b.dataset.n, box));
    }
  }

  function readFields() {
    if (setup.type === "players") { if (rows) syncRows(); }
    else for (let i = 0; i < setup.teams; i++) {
      if ($("compT" + i)) setup.teamNames[i] = $("compT" + i).value.trim() || TEAM_NAMES[i];
      if ($("compM" + i)) setup.members[i] = $("compM" + i).value.trim();
    }
  }

  function openSetup() { rows = null; renderSetup(); $("compDlg").classList.add("open"); }

  let picking = "";
  function openPicker(name, anchor) {
    picking = name;
    $("compMsg").textContent = "";
    $("avFor").innerHTML = `Velg bilde for <b>${esc(name)}</b>`;
    const cur = avatarOf(name);
    $("avGrid").querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.a === cur));
    anchor.after($("avPick")); // rett under raden
    $("avPick").classList.add("open");
    $("avPick").scrollIntoView({ block: "nearest" });
  }
  function closePicker() { $("avPick").classList.remove("open"); }
  function refreshAvs() { if (setup.type === "players") renderRows(); else renderTeamAvs(); }
  function setAv(a) {
    const before = avatars[avKey(picking)];
    avatars[avKey(picking)] = a;
    if (!saveAvatars()) { if (before) avatars[avKey(picking)] = before; else delete avatars[avKey(picking)]; return; }
    refreshAvs();
  }

  /* ---------- selve konkurransen ---------- */
  function start() {
    const sides = setup.type === "players"
      ? nameList().map((name, i) => ({ name, color: playerColor(i), members: [], points: 0 }))
      : Array.from({ length: setup.teams }, (_, i) => ({
          name: setup.teamNames[i] || TEAM_NAMES[i], color: TEAM_COLORS[i], points: 0,
          members: (setup.members[i] || "").split(/[,\n]/).map(s => s.trim()).filter(Boolean)
        }));
    match = { sides, turn: 0, rounds: setup.rounds, total: setup.rounds * sides.length, team: setup.type === "teams", diff: setup.diff || "up" };
    // tilfeldig: én vanskelighet per runde, lik for alle i den runden (rettferdig)
    const n = opts.levels.length;
    match.roundLevels = Array.from({ length: match.rounds }, () => Math.floor(Math.random() * n));
    document.body.classList.toggle("auto-level", match.diff !== "fixed");
    mark(true);
    opts.lock(true);
    renderBoard();
    opts.startRound(levelFor(match.turn));
    showTurn();
  }

  /* hvilken vanskelighet en tur skal ha (null = det som er valgt på siden) */
  function levelFor(t) {
    if (!match || match.diff === "fixed") return null;
    const n = opts.levels.length, r = roundOf(t);
    if (match.diff === "random") return match.roundLevels[r - 1];
    // blir vanskeligere: rundene deles i like store biter, lett → middels → vanskelig
    return match.rounds === 1 ? 0 : Math.min(n - 1, Math.floor((r - 1) * n / match.rounds));
  }
  const levelName = t => { const l = levelFor(t); return l == null ? "" : opts.levels[l]; };

  function stop() {
    match = null;
    mark(false);
    document.body.classList.remove("auto-level");
    opts.lock(false);
    renderBoard();
    opts.startRound(null);
  }

  function askStop() {
    if (!match) return mark(false);
    if (confirm("Avslutte konkurransen? Poengene blir borte.")) stop(); else mark(true);
  }

  function mark(on) {
    $("compMode").querySelectorAll("button").forEach(b => b.classList.toggle("on", (b.dataset.m === "1") === on));
    document.body.classList.toggle("competing", on);
  }

  const sideOf = t => t % match.sides.length;
  const roundOf = t => Math.floor(t / match.sides.length) + 1;
  function memberOf(t) {
    const s = match.sides[sideOf(t)];
    return s.members.length ? s.members[(roundOf(t) - 1) % s.members.length] : "";
  }

  function renderBoard() {
    const b = $("compBoard");
    if (!match) { b.classList.add("hidden-board"); b.innerHTML = ""; return; }
    b.classList.remove("hidden-board");
    b.classList.toggle("many", match.sides.length > 6);
    const cur = sideOf(match.turn);
    b.innerHTML = match.sides.map((s, i) =>
      `<div class="side-chip${i === cur ? " now" : ""}" style="--sc:${s.color}">${avHTML(avatarOf(s.name))}<span class="nm">${txt(s.name)}</span><b>${s.points}</b></div>`).join("") +
      `<span class="round-no">Runde ${Math.min(roundOf(match.turn), match.rounds)} av ${match.rounds}` +
      (match.turn < match.total && levelName(match.turn) ? ` · ${levelName(match.turn)}` : "") + `</span>`;
    const now = b.querySelector(".now");
    if (now) now.scrollIntoView({ block: "nearest", inline: "center" });
  }

  let turnTimer;
  function showTurn() {
    const s = match.sides[sideOf(match.turn)], m = memberOf(match.turn);
    const t = $("compTurn");
    t.style.setProperty("--sc", s.color);
    $("compTurnWho").textContent = "Din tur!";
    $("compTurnName").innerHTML = txt(m || s.name);
    // lagmedlem med eget bilde vises med det, ellers lagets bilde
    $("compTurnAv").innerHTML = avHTML(m && avatars[avKey(m)] ? avatars[avKey(m)] : avatarOf(s.name), "big");
    const nxt = match.turn + 1 < match.total ? match.sides[sideOf(match.turn + 1)] : null;
    const nextName = nxt ? (memberOf(match.turn + 1) || nxt.name) : "";
    const lv = levelName(match.turn);
    $("compTurnSub").textContent = (m ? s.name + "  ·  " : "") + `Runde ${roundOf(match.turn)} av ${match.rounds}` + (lv ? ` (${lv})` : "") + (nextName ? `  ·  Neste: ${nextName}` : "");
    t.classList.add("show");
    clearTimeout(turnTimer);
    turnTimer = setTimeout(hideTurn, 2600);
  }
  function hideTurn() { clearTimeout(turnTimer); $("compTurn").classList.remove("show"); }

  function roundOver(solved) {
    if (!match) return false;
    if (solved) match.sides[sideOf(match.turn)].points++;
    match.turn++;
    renderBoard();
    if (match.turn >= match.total) { finish(); return true; }
    opts.startRound(levelFor(match.turn));
    showTurn();
    return true;
  }

  function finish() {
    hideTurn();
    const list = match.sides.map(s => ({ ...s })).sort((a, b) => b.points - a.points);
    let place = 0;
    list.forEach((s, i) => { if (i === 0 || s.points < list[i - 1].points) place = i + 1; s.place = place; });
    const top = list.filter(s => s.place === 1);
    $("compWinner").innerHTML = top.length > 1 ? (list.length === 2 ? "Uavgjort!" : `Delt førsteplass! ${top.length} på toppen`) : `<span class="ico">${ART.svg("pokal")}</span> ${txt(top[0].name)} vinner!`;
    const medal = p => p <= 3 ? `<span class="ico">${ART.svg("medalje" + p)}</span>` : `${p}.`;
    $("compRanking").innerHTML = list.map(s =>
      `<li style="--sc:${s.color}"><span class="medal">${medal(s.place)}</span>${avHTML(avatarOf(s.name))}<span class="nm">${txt(s.name)}` +
      (s.members.length ? `<small>${esc(s.members.join(", "))}</small>` : "") +
      `</span><b>${s.points} ${s.points === 1 ? "poeng" : "poeng"}</b></li>`).join("");
    $("compRanking").classList.toggle("many", list.length > 6);
    $("compEnd").classList.add("open");
    if (window.confetti) { confetti(260); setTimeout(() => confetti(180), 600); }
  }

  window.Comp = {
    init(o) { opts = o; build(); },
    get active() { return !!match; },
    roundOver
  };
})();
