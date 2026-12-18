/* Phemous - static Blasphemous archive behaviour.
 * Same landmark early-return pattern as blood. Dossier uses history.replaceState
 * and CSS.escape on the hash. Arsenal allows at most three data-power picks.
 * Journal builds the signed-in view with createElement/replaceChildren.
 */

const root = document.body.dataset.root || "";

const INDEX = [
  ["rite", "Cvstodia", "A guide to reading the landscape.", "Cvstodia.html"],
  ["rite", "The Miracle", "How a tree becomes a shrine.", "lore/the-miracle.html"],
  ["rite", "The Penitent One", "What the helmet conceals.", "lore/the-penitent-one.html"],
  ["rite", "Mea Culpa", "Learning distance with a sword.", "lore/mea-culpa.html"],
  ["rite", "The High Wills", "Who benefits from belief?", "lore/the-high-wills.html"],
  ["rite", "Second Penance", "Reading the map through weapons.", "lore/second-penance.html"],
  ["boss", "Ten Piedad", "Watch the floor as closely as the raised foot. The roots make distance a poor guarantee of safety.", "bestiary.html#ten-piedad"],
  ["boss", "Escribar", "The change in scale asks you to look up after a game spent watching the ground for danger.", "bestiary.html#escribar"],
  ["boss", "Crisanta", "Two sword fighters share very little space. Listen for the pause between a blocked strike and the reply.", "bestiary.html#crisanta"],
  ["boss", "Orospina", "A straight thrust makes even the far end of the room feel close.", "bestiary.html#orospina"],
  ["boss", "Eviterno", "The shift in tempo between phases can make an early dodge feel like the right move a moment too soon.", "bestiary.html#eviterno"],
  ["boss", "Devotion Incarnate", "A figure seen from far away finally fills the arena. Look back at the skyline after the encounter.", "bestiary.html#devotion-incarnate"],
  ["steel", "Ruego Al Alba", "Try this sword when you want to alternate between short exchanges and a downward strike.", "arsenal.html#ruego"],
  ["steel", "Veredicto", "Leave time for the swing. The broad arc can reach enemies above you as well as those ahead.", "arsenal.html#veredicto"],
  ["steel", "Sarmiento & Centella", "Short gaps between hits reward a player who can stay close and keep moving.", "arsenal.html#sarmiento"],
  ["steel", "Embrujo", "Use the tip of the whip as a guide to the space you can control.", "arsenal.html#embrujo"],
  ["place", "Albero", "A village stop in the first game. Check the rooms below the houses before setting out again.", "map.html#albero"],
  ["place", "City of the Blessed Name", "A hub in the sequel. Mark the services you use most often before your next journey.", "map.html#blessed-name"],
  ["system", "Guilt", "After a death, look for the fragment left behind. Decide whether to retrieve it on the next run or spend some time learning a safer route.", "rites.html#guilt"],
  ["system", "Fervour", "Check the cost of a prayer against your available Fervour. Saving enough for a second cast can change how you approach the next room.", "rites.html#fervour"],
  ["keeper", "Nacimiento", "Bring Quicksilver to improve healing per flask. Consider how many separate chances to heal you want to keep.", "upgrades.html#nacimiento"],
  ["keeper", "Soledad", "A Knot of Rosary Rope lets you add another bead to your current selection.", "upgrades.html#soledad"],
  ["keeper", "Candelaria", "Check the stock at each shop. Finding one counter does not mean you have seen every item.", "upgrades.html#candelaria"],
  ["keeper", "Lady of the Six Sorrows", "Look for these encounters when you need a larger health bar to survive a difficult route.", "upgrades.html#six-sorrows"],
  ["keeper", "Besamanos", "Visit the Streets of Wakes if your current Fervour limit leaves little room for a second prayer.", "upgrades.html#besamanos"],
  ["keeper", "Casto", "Keep a reserve of Tears for the merchant in the Forlorn Patio.", "upgrades.html#casto"],
  ["keeper", "The Confessor", "Visit the city after repeated deaths if accumulated guilt is restricting your Fervour.", "upgrades.html#confessor"],
  ["keeper", "Cobijada", "Return to the sisters as you locate more of them. Their rewards make long journeys easier.", "upgrades.html#cobijada"],
  ["keeper", "Our Lady of the Chalices", "Bring an Empty Receptacle for an extra flask or an Ornate Chalice to increase maximum health.", "upgrades.html#chalices"],
];

function qs(sel, node = document) { return node.querySelector(sel); }
function qsa(sel, node = document) { return [...node.querySelectorAll(sel)]; }

/** Open/close .nav; keep aria-expanded in step with the open class. */
function setupNav() {
  const button = qs("[data-menu]");
  const nav = qs(".nav");
  if (!button || !nav) return;
  button.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    button.setAttribute("aria-expanded", String(open));
  });
}

/** Walk INDEX; same early-return if the search landmark is missing. */
function setupSearch() {
  const dialog = document.createElement("dialog");
  dialog.id = "seek-dialog";
  dialog.innerHTML = `<form method="dialog"><input type="search" placeholder="Seek a name, a wound, a blade…" aria-label="Search the chapel" autocomplete="off"><ul id="seek-results"></ul></form>`;
  document.body.append(dialog);
  const input = qs("input", dialog);
  const list = qs("#seek-results", dialog);
  let active = 0;

  function render(query) {
    const q = query.trim().toLowerCase();
    const hits = INDEX.filter((row) => !q || row.join(" ").toLowerCase().includes(q)).slice(0, 8);
    list.replaceChildren();
    hits.forEach((hit, i) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = root + hit[3];
      a.innerHTML = `<span class="meta">${hit[0]}</span><br>${hit[1]}`;
      if (i === active) a.setAttribute("aria-selected", "true");
      li.append(a);
      list.append(li);
    });
    if (!hits.length) {
      const li = document.createElement("li");
      li.className = "lede";
      li.style.padding = "0.7rem";
      li.textContent = "The chapel keeps no such name.";
      list.append(li);
    }
    return hits;
  }

  function follow(link) {
    dialog.close();
    const url = new URL(link.href);
    if (url.pathname !== location.pathname || url.search !== location.search) {
      location.assign(url.href);
      return;
    }
    if (!url.hash) { window.scrollTo(0, 0); return; }
    history.replaceState(null, "", url.hash);
    applyFragment();
  }
  list.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    follow(link);
  });

  function open() {
    active = 0;
    render("");
    input.value = "";
    dialog.showModal();
    input.focus();
  }

  qsa("[data-search]").forEach((button) => button.addEventListener("click", open));
  document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (dialog.open) dialog.close();
      else open();
    }
  });
  input.addEventListener("input", () => { active = 0; render(input.value); });
  input.addEventListener("keydown", (event) => {
    const links = qsa("a", list);
    if (event.key === "ArrowDown") { event.preventDefault(); active = Math.min(active + 1, Math.max(links.length - 1, 0)); render(input.value); }
    if (event.key === "ArrowUp") { event.preventDefault(); active = Math.max(active - 1, 0); render(input.value); }
    if (event.key === "Enter" && links[active]) { event.preventDefault(); follow(links[active]); }
  });
}

/** Fill #dossier from data-* on the button; hash uses CSS.escape. */
function applyFragment() {
  const id = decodeURIComponentSafe(location.hash.slice(1));
  if (!id) return;
  const key = CSS.escape(id);
  const boss = qs(`[data-slug="${key}"]`);
  const place = qs(`[data-place="${key}"]`);
  const weapon = qs(`[data-weapon="${key}"]`);
  if (boss) {
    if (boss.closest("[data-kind]").hidden) qs('[data-filter="all"]').click();
    boss.click();
  } else if (place) {
    place.dispatchEvent(new MouseEvent("click", { cancelable: true }));
    qs("#place").scrollIntoView({block: "nearest"});
  } else {
    const target = weapon || document.getElementById(id);
    if (!target) return;
    const card = target.closest("[data-kind]");
    if (card && card.hidden) qs('[data-filter="all"]').click();
    if (weapon && !weapon.checked && !weapon.disabled) weapon.click();
    target.scrollIntoView({block: "center"});
  }
}
function decodeURIComponentSafe(value) {
  try { return decodeURIComponent(value); } catch { return ""; }
}

function setupDossier() {
  const dialog = qs("#dossier");
  if (!dialog) return;
  const title = qs("#dossier-title", dialog);
  const body = qs("#dossier-body", dialog);
  const extra = qs("#dossier-extra", dialog);
  function openFrom(button) {
    title.textContent = button.dataset.name || "";
    body.textContent = button.dataset.summary || "";
    extra.textContent = [button.dataset.game, button.dataset.place].filter(Boolean).join(" · ");
    dialog.showModal();
    history.replaceState(null, "", `#${button.dataset.slug}`);
  }
  qsa("[data-slug]").forEach((button) => button.addEventListener("click", () => openFrom(button)));
  const match = location.hash && qs(`[data-slug="${CSS.escape(location.hash.slice(1))}"]`);
  if (match) openFrom(match);
}

function setupFilters() {
  const buttons = qsa("[data-filter]");
  if (!buttons.length || !qsa("[data-kind]").length) return;
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.setAttribute("aria-pressed", "false"));
      button.setAttribute("aria-pressed", "true");
      const kind = button.dataset.filter;
      qsa("[data-kind]").forEach((card) => { card.hidden = kind !== "all" && card.dataset.kind !== kind; });
    });
  });
}

/** At most three data-power checkboxes; rebuild compare with replaceChildren. */
function setupArsenal() {
  const board = qs("#compare-rows");
  if (!board) return;
  const boxes = qsa("[data-power]");
  function paint() {
    const picked = boxes.filter((box) => box.checked).slice(0, 3);
    boxes.forEach((box) => { box.disabled = !box.checked && picked.length >= 3; });
    board.replaceChildren();
    if (!picked.length) {
      const note = document.createElement("p");
      note.className = "lede";
      note.textContent = "Choose up to three weapons.";
      board.append(note);
      return;
    }
    picked.forEach((box) => {
      const wrap = document.createElement("div");
      wrap.innerHTML = `<p class="meta">${box.dataset.name} · power ${box.dataset.power} · haste ${box.dataset.haste}</p>
        <div class="bar" style="--w:${box.dataset.power}%"><span></span></div>`;
      board.append(wrap);
    });
    requestAnimationFrame(() => qsa(".bar > span", board).forEach((span) => span.classList.add("go")));
  }
  boxes.forEach((box) => box.addEventListener("change", paint));
  const target = location.hash && qs(`[data-weapon="${CSS.escape(location.hash.slice(1))}"]`);
  if (target) target.checked = true;
  paint();
}

function setupMap() {
  const panel = qs("#place");
  if (!panel) return;
  const places = {
    albero: ["Albero", "A village stop in the first game. Check the rooms below the houses before setting out again."],
    "mercy-dreams": ["Mercy Dreams", "An early destination for the encounter with Ten Piedad. Look for the contrast between the beds and the narrow walkways."],
    "mother-of-mothers": ["Mother of Mothers", "A useful landmark inside the cathedral. Note which routes pass through its central spaces."],
    rooftops: ["Archcathedral Rooftops", "The open sky makes the narrow footing particularly easy to see here."],
    "blessed-name": ["City of the Blessed Name", "A hub in the sequel. Mark the services you use most often before your next journey."],
    "crimson-rains": ["Crimson Rains", "The approach to Eviterno. The colour of the sky makes a useful reminder of how far you have travelled."],
    "sea-of-ink": ["Sea of Ink", "Follow the dark water at the edge of the city and look for a route towards the cathedral."],
    "choir-of-thorns": ["Choir of Thorns", "Thorns frame the walkways. Watch the edges of each route when choosing a place to land."],
  };
  function show(id) {
    const place = places[id];
    if (!place) return;
    panel.replaceChildren();
    const kicker = document.createElement("p");
    kicker.className = "meta";
    kicker.textContent = "Prie Dieu";
    const heading = document.createElement("h2");
    heading.textContent = place[0];
    const copy = document.createElement("p");
    copy.textContent = place[1];
    panel.append(kicker, heading, copy);
  }
  qsa("[data-place]").forEach((node) => node.addEventListener("click", (event) => {
    event.preventDefault();
    show(node.dataset.place);
  }));
  show(location.hash.slice(1) || "albero");
}

/** phemous.session / phemous.notes+name; signed-in DOM via createElement. */
function setupJournal() {
  const app = qs("#journal-app");
  if (!app) return;
  const live = qs("#journal-live");
  const say = (text) => { if (live) live.textContent = text; };
  function draw() {
    let name;
    try { name = localStorage.getItem("phemous.session"); } catch (error) { say("Browser storage is unavailable."); return; }
    app.replaceChildren();
    if (!name) {
      const note = document.createElement("p");
      note.className = "lede";
      note.textContent = "This confession stays in this browser. No password is kept, and nothing is sent away.";
      const form = document.createElement("form");
      form.innerHTML = `<label>Penitent name <input name="name" required autocomplete="nickname"></label><button class="text-btn" type="submit">Kneel</button>`;
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const value = String(new FormData(form).get("name")).trim();
        if (!value) { say("Enter a name."); return; }
        try { localStorage.setItem("phemous.session", value); } catch (error) { say("Could not save your name."); return; }
        say(`The candle knows you, ${value}.`);
        draw();
      });
      app.append(note, form);
      return;
    }
    let notes;
    try {
      notes = JSON.parse(localStorage.getItem(`phemous.notes.${name}`) || "[]");
      if (!Array.isArray(notes) || notes.some(n => !n || typeof n.title !== "string" || typeof n.body !== "string")) throw new Error("Invalid notes");
    } catch (error) {
      app.textContent = "Journal data could not be read. Existing data has not been overwritten.";
      say("The original is still in this browser. You can continue with another name.");
      const recover = document.createElement("button");
      recover.type = "button";
      recover.className = "text-btn";
      recover.textContent = "Back up and start again";
      recover.addEventListener("click", () => {
        const key = `phemous.notes.${name}`;
        try {
          const raw = localStorage.getItem(key);
          if (raw !== null) {
            const backup = key + ".backup." + Date.now();
            localStorage.setItem(backup, raw);
            if (localStorage.getItem(backup) !== raw) throw new Error("Backup failed");
            localStorage.setItem(key, "[]");
            say("Original saved locally under " + backup);
          }
        } catch { say("Could not reset safely. Original data retained."); return; }
        draw();
      });
      const leave = document.createElement("button");
      leave.type = "button";
      leave.className = "text-btn";
      leave.textContent = "Use another name";
      leave.addEventListener("click", () => {
        try { localStorage.removeItem("phemous.session"); } catch { say("Could not sign out."); return; }
        say(""); draw();
      });
      app.append(recover, leave);
      return;
    }
    const who = document.createElement("p");
    who.textContent = `Signed as ${name}.`;
    const leave = document.createElement("button");
    leave.className = "text-btn";
    leave.type = "button";
    leave.textContent = "Rise";
    leave.addEventListener("click", () => { try { localStorage.removeItem("phemous.session"); } catch (error) { say("Could not sign out."); return; } say("The nave releases you."); draw(); });
    const form = document.createElement("form");
    form.innerHTML = `<label>Title <input name="title" required maxlength="120"></label><label>Confession <textarea name="body" required maxlength="2000" rows="5"></textarea></label><button class="text-btn" type="submit">Keep on this machine</button>`;
    const list = document.createElement("ul");
    notes.forEach((note) => {
      const li = document.createElement("li");
      const heading = document.createElement("h2");
      const copy = document.createElement("p");
      heading.textContent = note.title;
      copy.textContent = note.body;
      li.append(heading, copy);
      list.append(li);
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      notes.unshift({ title: String(data.get("title")), body: String(data.get("body")) });
      try { localStorage.setItem(`phemous.notes.${name}`, JSON.stringify(notes)); } catch (error) { notes.shift(); say("Confession could not be saved."); return; }
      say("Confession kept.");
      draw();
    });
    app.append(who, leave, form, list);
  }
  draw();
}

setupNav();
setupSearch();
setupFilters();
setupDossier();
setupArsenal();
setupMap();
setupJournal();
