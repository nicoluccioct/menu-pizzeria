/*
  MENU-LIBRO · comportamento
  1. Preparazione          4. Sfogliare (frecce, clic, tastiera, swipe)
  2. Creare le pagine      5. L'ordine (carrello + WhatsApp)
  3. Il libro              6. Avvio
*/
(() => {
  "use strict";

  /* ---------- 1. Preparazione ---------- */
  const { info, allergeni, categorie, extra } = MENU;
  const euro = new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR" });
  // Una pagina alla volta: telefoni (fino a 760px) e tablet tenuti in verticale (fino a 1100px).
  // In orizzontale i tablet mostrano il libro aperto a due pagine.
  const phoneLayout = matchMedia("(max-width: 760px), (orientation: portrait) and (max-width: 1100px)");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const FLIP_MS = 900;      // uguale a --flip in style.css
  const STAGGER_MS = 110;   // ritardo tra un foglio e l'altro quando si saltano più pagine

  const $ = (sel) => document.querySelector(sel);
  const book = $("#book");

  // Tutte le voci ordinabili (pizze + bevande e dolci), cercabili per id
  const items = new Map();
  categorie.forEach((c) => c.pizze.forEach((p) => items.set(p.id, p)));
  extra.gruppi.forEach((g) => g.voci.forEach((v) => items.set(v.id, v)));

  // Evita problemi se un testo contiene caratteri speciali come < o &
  const esc = (s) => String(s).replace(/[&<>"']/g, (ch) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
  const icon = (name, extraClass = "") =>
    `<svg class="icon ${extraClass}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const photo = (id, w, h = w) =>
    `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format&q=70`;

  /* ---------- 2. Creare le pagine ----------
     Ogni pagina è un oggetto { kind, title, render }.
     Prima le metto tutte in fila, poi numero quelle interne, e solo alla fine
     creo l'HTML: così l'indice conosce già il numero di pagina di ogni sezione. */
  const pages = [];
  const sections = []; // voci dell'indice: { title, pageIndex }

  pages.push({ kind: "cover", title: "Copertina", render: renderCover });
  pages.push({ kind: "inner", title: "Benvenuti", render: renderIntro });
  pages.push({ kind: "inner", title: "Indice", render: renderIndex });

  categorie.forEach((cat) => {
    // Massimo 3 pizze per pagina, divise in parti uguali (4 pizze = 2 + 2, non 3 + 1)
    const nPages = Math.ceil(cat.pizze.length / 3);
    const perPage = Math.ceil(cat.pizze.length / nPages);
    for (let i = 0; i < nPages; i++) {
      const slice = cat.pizze.slice(i * perPage, (i + 1) * perPage);
      if (i === 0) sections.push({ title: cat.titolo, pageIndex: pages.length });
      pages.push({
        kind: "inner",
        title: cat.titolo,
        render: (p) => renderDishes(p, cat, slice, i === 0),
      });
    }
  });

  sections.push({ title: extra.titolo, pageIndex: pages.length });
  pages.push({ kind: "inner", title: extra.titolo, render: renderExtra });
  sections.push({ title: "Dove siamo e orari", pageIndex: pages.length });
  pages.push({ kind: "inner", title: "Dove siamo e orari", render: renderInfo });
  pages.push({ kind: "back", title: "Retro", render: renderBack });

  let counter = 0;
  pages.forEach((p) => { if (p.kind === "inner") p.num = ++counter; });
  const innerCount = counter;
  const indexPage = 2;
  pages.forEach((p) => { p.html = p.render(p); });

  function folio(p) {
    return `<span class="folio" aria-hidden="true">${p.num}</span>`;
  }

  function renderCover() {
    const [first, ...rest] = info.nome.split(" ");
    return `<div class="page cover">
      ${icon("forno", "cover-mark")}
      <h2 class="cover-name">${esc(first)} <em>${esc(rest.join(" "))}</em></h2>
      <p class="cover-sub">${esc(info.sottotitolo)} · ${esc(info.citta)}</p>
      <hr class="cover-rule">
      <p class="cover-menu">Il menu</p>
      <p class="cover-hint">Tocca per aprire</p>
    </div>`;
  }

  function renderIntro(p) {
    return `<div class="page intro">
      <figure class="intro-photo">
        <img src="${photo(info.fotoBenvenuto, 720, 540)}" alt="Un pizzaiolo prepara le pizze sul banco" width="720" height="540" decoding="async">
      </figure>
      <h2 class="intro-title">Benvenuti.</h2>
      <p>Il nostro impasto riposa 48 ore e usa farine macinate a pietra. Lo cuociamo nel forno a legna a 450 °C, per un cornicione alto e leggero.</p>
      <p>Pomodoro, latticini e verdure arrivano ogni mattina da piccoli produttori del Sud.</p>
      <p class="sign">Marta e Davide, i pizzaioli</p>
      ${folio(p)}
    </div>`;
  }

  function renderIndex(p) {
    const rows = sections.map((s) => `
      <li><button type="button" data-goto="${s.pageIndex}">
        <span class="toc-name">${esc(s.title)}</span>
        <span class="toc-num"><span class="sr-only">pagina </span>${pages[s.pageIndex].num}</span>
      </button></li>`).join("");
    const legend = Object.entries(allergeni).map(([key, label]) =>
      `<li class="is-${key}">${icon(key)}${esc(label)}</li>`).join("");
    return `<div class="page">
      <p class="eyebrow">Sommario</p>
      <h2 class="page-title">Indice</h2>
      <ul class="toc">${rows}</ul>
      <div class="legend">
        <h3>Legenda</h3>
        <ul class="tags-legend">${legend}</ul>
        <p class="tip">Premi + per aggiungere al tuo ordine, poi invialo su WhatsApp.</p>
      </div>
      ${folio(p)}
    </div>`;
  }

  function tags(item) {
    const list = [...(item.etichette || []), ...(item.allergeni || [])];
    if (!list.length) return "";
    return `<ul class="tags" aria-label="Allergeni e caratteristiche">${list.map((k) =>
      `<li class="is-${k}" title="${esc(allergeni[k])}">${icon(k)}<span class="sr-only">${esc(allergeni[k])}</span></li>`
    ).join("")}</ul>`;
  }

  function modButton(pizza) {
    return `<button type="button" class="mod-btn" data-custom="${pizza.id}" aria-haspopup="dialog" aria-label="Modifica ${esc(pizza.nome)}: togli o aggiungi ingredienti">Modifica</button>`;
  }

  function addButton(item) {
    return `<span class="qty" data-qty="${item.id}"></span>
      <button type="button" class="add-btn" data-add="${item.id}" aria-label="Aggiungi ${esc(item.nome)} all'ordine">${icon("piu")}</button>`;
  }

  function renderDishes(p, cat, slice, isFirst) {
    const head = isFirst
      ? `<p class="eyebrow">Pizze</p>
         <h2 class="page-title">${esc(cat.titolo)}</h2>
         <p class="page-sub">${esc(cat.sottotitolo)}</p>`
      : `<p class="eyebrow">Pizze · continua</p>
         <h2 class="page-title continued">${esc(cat.titolo)}</h2>`;
    const dishes = slice.map((d) => `
      <article class="dish">
        <div class="dish-photo">
          <img src="${photo(d.foto, 360)}" alt="Pizza ${esc(d.nome)}" width="360" height="360" loading="lazy" decoding="async">
        </div>
        <div class="dish-body">
          <div class="dish-head">
            <h3 class="dish-name">${esc(d.nome)}</h3>
            <span class="leader" aria-hidden="true"></span>
            <span class="price">${euro.format(d.prezzo)}</span>
          </div>
          <p class="dish-desc">${esc(d.descrizione)}</p>
          <div class="dish-foot">${tags(d)}${modButton(d)}${addButton(d)}</div>
        </div>
      </article>`).join("");
    return `<div class="page">${head}<div class="dishes">${dishes}</div>${folio(p)}</div>`;
  }

  function renderExtra(p) {
    const groups = extra.gruppi.map((g) => `
      <section class="extra-group">
        <h3>${esc(g.titolo)}</h3>
        <ul class="extra-list">${g.voci.map((v) => `
          <li class="extra-item">
            <div>
              <div class="dish-head"><h4 class="dish-name">${esc(v.nome)}</h4></div>
              <div class="dish-desc">${esc(v.descrizione)} ${tags(v)}</div>
            </div>
            <div class="dish-foot">
              <span class="price">${euro.format(v.prezzo)}</span>
              ${addButton(v)}
            </div>
          </li>`).join("")}
        </ul>
      </section>`).join("");
    return `<div class="page">
      <p class="eyebrow">Bevande e dolci</p>
      <h2 class="page-title">${esc(extra.titolo)}</h2>
      ${groups}
      ${folio(p)}
    </div>`;
  }

  function renderInfo(p) {
    const hours = info.orari.map(([d, h]) => `<dt>${esc(d)}</dt><dd>${esc(h)}</dd>`).join("");
    return `<div class="page">
      <p class="eyebrow">Informazioni</p>
      <h2 class="page-title">Ci trovi qui</h2>
      <div class="info-block"><h3>Indirizzo</h3><p>${esc(info.indirizzo)}</p></div>
      <div class="info-block"><h3>Orari</h3><dl class="hours">${hours}</dl></div>
      <div class="info-block"><h3>Telefono</h3><p>${esc(info.telefono)}</p></div>
      <button type="button" class="info-cta" data-open-order>${icon("chat")} Ordina su WhatsApp</button>
      <p class="info-note">Asporto e ritiro al banco. Per tavoli da più di 8 persone chiamaci.</p>
      ${folio(p)}
    </div>`;
  }

  function renderBack() {
    return `<div class="page back-cover">
      ${icon("forno", "cover-mark")}
      <h2 class="cover-name">Grazie, e buon appetito.</h2>
      <hr class="cover-rule">
      <p>${esc(info.nome)} · ${esc(info.indirizzo)}</p>
      <p class="demo">Progetto dimostrativo: la pizzeria è inventata. Foto da Unsplash.</p>
    </div>`;
  }

  /* ---------- 3. Il libro ----------
     Computer ("double"): ogni foglio ha una pagina davanti e una dietro,
       quindi le pagine vanno a coppie: [copertina, p1], [p2, p3], ...
     Telefono ("single"): ogni foglio ha una sola pagina, il retro è bianco.
     state = quanti fogli sono già stati girati. */
  let mode = "";
  let leaves = [];
  let state = 0;
  let flipToken = 0; // serve a ignorare le pulizie di un'animazione vecchia

  function faceHTML(page, side) {
    if (!page) return `<div class="face ${side} blank" aria-hidden="true"></div>`;
    const isCover = page.kind !== "inner";
    return `<section class="face ${side}${isCover ? " is-cover" : ""}" aria-label="${esc(page.title)}">${page.html}</section>`;
  }

  function build() {
    mode = phoneLayout.matches ? "single" : "double";
    book.className = `book ${mode}`;

    const groups = [];
    if (mode === "double") {
      for (let i = 0; i < pages.length; i += 2) groups.push([pages[i], pages[i + 1]]);
    } else {
      pages.forEach((p) => groups.push([p, null]));
    }

    book.innerHTML = groups.map((g) =>
      `<div class="leaf">${faceHTML(g[0], "front")}${faceHTML(g[1], "back")}</div>`).join("");
    leaves = [...book.querySelectorAll(".leaf")];
  }

  // Ultimo stato possibile: sul computer si può chiudere il libro sul retro,
  // sul telefono l'ultima pagina (il retro) resta visibile.
  const maxState = () => (mode === "double" ? leaves.length : leaves.length - 1);

  // Da numero di pagina (posizione in "pages") a stato del libro, e viceversa
  const stateForPage = (i) => (mode === "double" ? Math.ceil(i / 2) : i);
  const firstVisiblePage = () => (mode === "double" ? Math.max(0, state * 2 - 1) : state);

  function restingZ(i) {
    // Fogli girati: l'ultimo girato sta sopra. Fogli da girare: il primo sta sopra.
    return i < state ? i + 1 : leaves.length - i;
  }

  function render({ animate = true, moving = [] } = {}) {
    const motion = animate && !reducedMotion.matches;
    if (!motion) book.classList.add("no-anim");

    leaves.forEach((leaf, i) => {
      const order = moving.indexOf(i);
      if (motion && order >= 0) {
        // Il foglio che gira deve stare sopra a tutti finché non ha finito
        leaf.style.zIndex = 100 + order;
        leaf.style.transitionDelay = `${order * STAGGER_MS}ms`;
        leaf.classList.add("flipping");
      } else {
        leaf.style.zIndex = restingZ(i);
      }
      leaf.classList.toggle("turned", i < state);
    });

    book.classList.toggle("at-start", state === 0);
    book.classList.toggle("at-end", mode === "double" && state === leaves.length);
    updateVisibility();
    updateControls();

    const token = ++flipToken;
    const total = motion ? FLIP_MS + Math.max(0, moving.length - 1) * STAGGER_MS : 0;
    setTimeout(() => {
      if (token !== flipToken) return;
      leaves.forEach((leaf, i) => {
        leaf.style.zIndex = restingZ(i);
        leaf.style.transitionDelay = "";
        leaf.classList.remove("flipping");
      });
      book.classList.remove("no-anim");
    }, total + 30);
  }

  // Solo le pagine visibili si possono usare con tastiera e screen reader:
  // "inert" rende il resto non cliccabile e non raggiungibile col tasto Tab.
  function updateVisibility() {
    const visible = new Set();
    if (mode === "double") {
      if (state > 0) visible.add(leaves[state - 1].querySelector(".back"));
      if (state < leaves.length) visible.add(leaves[state].querySelector(".front"));
    } else {
      visible.add(leaves[state].querySelector(".front"));
    }
    book.querySelectorAll(".face").forEach((f) => { f.inert = !visible.has(f); });
  }

  function currentLabel() {
    if (mode === "double") {
      if (state === 0) return "Copertina";
      if (state === leaves.length) return "Retro";
      const left = pages[state * 2 - 1];
      const right = pages[state * 2];
      if (left.num && right && right.num) return `Pagine ${left.num}–${right.num} di ${innerCount}`;
      return `Pagina ${left.num || right.num} di ${innerCount}`;
    }
    const p = pages[state];
    return p.num ? `Pagina ${p.num} di ${innerCount}` : p.title;
  }

  function updateControls() {
    $("#prev").disabled = state === 0;
    $("#next").disabled = state === maxState();
    const label = currentLabel();
    $("#page-label").textContent = label;
    $("#announce").textContent = label;
  }

  /* ---------- 4. Sfogliare ---------- */
  function goTo(target) {
    target = Math.max(0, Math.min(maxState(), target));
    if (target === state) return;
    const moving = [];
    if (target > state) for (let i = state; i < target; i++) moving.push(i);   // avanti
    else for (let i = state - 1; i >= target; i--) moving.push(i);            // indietro
    state = target;
    render({ moving });
  }
  const next = () => goTo(state + 1);
  const prev = () => goTo(state - 1);
  const goToPage = (pageIndex) => goTo(stateForPage(pageIndex));

  $("#next").addEventListener("click", next);
  $("#prev").addEventListener("click", prev);
  $("#to-index").addEventListener("click", () => goToPage(indexPage));

  // Un solo ascoltatore per tutto il libro ("event delegation"):
  // guarda cosa è stato cliccato e decide cosa fare.
  book.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    if (add) return addToOrder(add.dataset.add, add);
    const jump = e.target.closest("[data-goto]");
    if (jump) return goToPage(Number(jump.dataset.goto));
    const mod = e.target.closest("[data-custom]");
    if (mod) return openCustom(mod.dataset.custom);
    if (e.target.closest("[data-open-order]")) return openOrder();
    if (e.target.closest("button, a, input, textarea")) return;

    const face = e.target.closest(".face");
    if (!face || face.classList.contains("blank")) return;
    if (mode === "double") {
      face.classList.contains("front") ? next() : prev();
    } else {
      // Telefono: tocco sul terzo sinistro = indietro, altrove = avanti
      const r = face.getBoundingClientRect();
      (e.clientX - r.left < r.width / 3) ? prev() : next();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (document.querySelector("dialog[open]") || e.target.closest("textarea, input")) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); next(); }
    else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); prev(); }
    else if (e.key === "Home") { e.preventDefault(); goTo(0); }
    else if (e.key === "End") { e.preventDefault(); goTo(maxState()); }
  });

  // Swipe col dito: trascinamento orizzontale di almeno 45px
  let touchStart = null;
  book.addEventListener("touchstart", (e) => {
    const t = e.changedTouches[0];
    touchStart = { x: t.clientX, y: t.clientY };
  }, { passive: true });
  book.addEventListener("touchend", (e) => {
    if (!touchStart) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStart.x;
    const dy = t.clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      dx < 0 ? next() : prev();
      // Evita che lo stesso tocco venga letto anche come "clic" sulla pagina
      book.addEventListener("click", (ev) => ev.stopPropagation(), { capture: true, once: true });
    }
  }, { passive: true });

  // Se la finestra passa da computer a telefono (o il contrario) ricostruisco il libro
  // restando sulla stessa pagina.
  phoneLayout.addEventListener("change", () => {
    const page = firstVisiblePage();
    build();
    state = Math.min(stateForPage(page), maxState());
    render({ animate: false });
    applyOrderToPages();
    fitPages();
  });

  /* "Rete di sicurezza" per il testo:
     se su uno schermo particolare il contenuto di una pagina esce dal bordo,
     riduco il carattere di quella sola pagina, mezzo pixel alla volta, finché ci sta.
     Tutte le misure dentro la pagina sono in "em", quindi si riduce tutto in proporzione. */
  function fitPages() {
    book.querySelectorAll(".page").forEach((page) => {
      page.style.fontSize = ""; // riparto dalla misura del CSS
      let size = parseFloat(getComputedStyle(page).fontSize);
      while (page.scrollHeight > page.clientHeight + 1 && size > 8) {
        size -= 0.5;
        page.style.fontSize = `${size}px`;
      }
    });
  }

  // Ricontrollo quando cambia la misura del libro (rotazione del telefono, finestra ridimensionata)
  let fitFrame = 0;
  new ResizeObserver(() => {
    cancelAnimationFrame(fitFrame);
    fitFrame = requestAnimationFrame(fitPages);
  }).observe(book);
  // ...e quando arrivano i caratteri da Google Fonts, che hanno misure diverse da quelli di riserva
  document.fonts?.ready.then(fitPages);

  /* ---------- 5. L'ordine ----------
     Ogni riga del carrello è { id, mods, qty }.
     mods dice cosa è cambiato, per esempio { funghi: "senza", olive: "doppio", rucola: "aggiunto" }.
     Due pizze uguali con modifiche diverse sono righe diverse: la "chiave" della riga
     unisce id e modifiche, es. "capricciosa|funghi:senza,olive:doppio". */
  const STORAGE_KEY = "forno-lieve-ordine-v2";
  const ING = MENU.ingredienti;
  const order = new Map(); // chiave -> { id, mods, qty }

  const lineKey = (id, mods) =>
    id + "|" + Object.keys(mods).sort().map((k) => `${k}:${mods[k]}`).join(",");
  const lowerFirst = (s) => s.charAt(0).toLowerCase() + s.slice(1);
  const upperFirst = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const priceTag = (n) => (n ? `+${euro.format(n)}` : "gratis");

  // Togliere non abbassa il prezzo; doppio e aggiunte costano il loro "extra"
  function unitPrice(id, mods) {
    let price = items.get(id).prezzo;
    for (const [k, v] of Object.entries(mods)) if (v !== "senza") price += ING[k].extra;
    return price;
  }

  // Testo leggibile: "senza funghi, olive in più, con rucola"
  function describeMods(mods) {
    const rank = { senza: 0, doppio: 1, aggiunto: 2 };
    return Object.entries(mods)
      .sort((a, b) => rank[a[1]] - rank[b[1]])
      .map(([k, v]) => {
        const name = lowerFirst(ING[k].nome);
        if (v === "senza") return `senza ${name}`;
        if (v === "doppio") return `${name} in più`;
        return `con ${name}`;
      })
      .join(", ");
  }

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    saved.forEach(({ id, mods = {}, qty }) => {
      const valid = items.has(id) && qty > 0 && Object.keys(mods).every((k) => ING[k]);
      if (valid) order.set(lineKey(id, mods), { id, mods, qty });
    });
  } catch { /* se il salvataggio è rovinato si riparte da zero */ }

  const dialog = $("#order");
  const list = $("#order-list");
  const notes = $("#order-notes");
  const sendLink = $("#order-send");
  const fab = $("#open-order");

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...order.values()])); } catch { /* navigazione privata */ }
  }

  function changeQty(key, delta) {
    const line = order.get(key);
    if (!line) return;
    line.qty += delta;
    if (line.qty <= 0) order.delete(key);
    save();
    refreshOrder();
  }

  function addLine(id, mods) {
    const key = lineKey(id, mods);
    const line = order.get(key);
    if (line) line.qty += 1;
    else order.set(key, { id, mods, qty: 1 });
    save();
    refreshOrder();
    return order.get(key);
  }

  let toastTimer;
  function addToOrder(id, button, mods = {}) {
    const line = addLine(id, mods);
    const detail = describeMods(mods);
    const label = items.get(id).nome + (detail ? ` (${detail})` : "");
    const toast = $("#toast");
    toast.textContent = `Aggiunto all'ordine: ${label}`;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
    $("#announce").textContent = `Aggiunto all'ordine: ${label}. Quantità: ${line.qty}.`;
    fab.classList.remove("bump");
    void fab.offsetWidth; // fa ripartire l'animazione
    fab.classList.add("bump");
    button?.focus();
  }

  const lines = () => [...order.entries()];
  const totalCount = () => lines().reduce((sum, [, l]) => sum + l.qty, 0);
  const totalPrice = () => lines().reduce((sum, [, l]) => sum + unitPrice(l.id, l.mods) * l.qty, 0);
  const countForItem = (id) => lines().reduce((sum, [, l]) => sum + (l.id === id ? l.qty : 0), 0);

  function applyOrderToPages() {
    book.querySelectorAll("[data-qty]").forEach((el) => {
      const q = countForItem(el.dataset.qty);
      el.textContent = q ? `×${q}` : "";
    });
    book.querySelectorAll("[data-add]").forEach((btn) => {
      btn.classList.toggle("has-items", countForItem(btn.dataset.add) > 0);
    });
  }

  function whatsappMessage() {
    const out = [`Ciao ${info.nome}! Vorrei ordinare:`];
    order.forEach(({ id, mods, qty }) => {
      const detail = describeMods(mods);
      out.push(`• ${qty}× ${items.get(id).nome}${detail ? `: ${detail}` : ""} (${euro.format(unitPrice(id, mods) * qty)})`);
    });
    out.push(`Totale: ${euro.format(totalPrice())}`);
    const n = notes.value.trim();
    if (n) out.push(`Note: ${n}`);
    return out.join("\n");
  }

  function refreshOrder() {
    const count = totalCount();
    const empty = count === 0;

    // Pulsante fisso
    const badge = $("#badge");
    badge.hidden = empty;
    badge.textContent = count;
    fab.setAttribute("aria-label", empty ? "Ordina su WhatsApp" : `Il tuo ordine: ${count} ${count === 1 ? "articolo" : "articoli"}`);

    // Pannello
    dialog.classList.toggle("is-empty", empty);
    $("#order-empty").hidden = !empty;
    list.innerHTML = lines().map(([key, { id, mods, qty }]) => {
      const it = items.get(id);
      const detail = describeMods(mods);
      const unit = unitPrice(id, mods);
      return `<li>
        <span class="order-item-name">${esc(it.nome)}
          ${detail ? `<span class="order-item-mods">${esc(upperFirst(detail))}</span>` : ""}
          <span class="order-item-price">${euro.format(unit)} cad.</span>
        </span>
        <span class="stepper">
          <button type="button" data-step="-1" data-key="${esc(key)}" aria-label="Togli una ${esc(it.nome)}">${icon("meno")}</button>
          <output aria-live="polite">${qty}</output>
          <button type="button" data-step="1" data-key="${esc(key)}" aria-label="Aggiungi una ${esc(it.nome)}">${icon("piu")}</button>
        </span>
        <span class="order-line-total">${euro.format(unit * qty)}</span>
      </li>`;
    }).join("");
    $("#order-total").textContent = euro.format(totalPrice());

    // Link WhatsApp: wa.me/NUMERO?text=MESSAGGIO (il testo va "codificato" per stare in un link)
    const text = empty ? `Ciao ${info.nome}! Vorrei qualche informazione.` : whatsappMessage();
    sendLink.href = `https://wa.me/${info.whatsapp}?text=${encodeURIComponent(text)}`;
    $("#order-send-text").textContent = empty ? "Scrivici su WhatsApp" : `Invia ordine · ${euro.format(totalPrice())}`;

    applyOrderToPages();
  }

  list.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-step]");
    if (!btn) return;
    const { key, step } = btn.dataset;
    changeQty(key, Number(step));
    // Dopo il ridisegno rimetto il focus sullo stesso pulsante (se la riga esiste ancora)
    const again = list.querySelector(`[data-key="${CSS.escape(key)}"][data-step="${step}"]`);
    (again || $("#order-close")).focus();
  });
  notes.addEventListener("input", refreshOrder);

  function openOrder() {
    // Il primo elemento attivo è il pulsante principale (WhatsApp)
    sendLink.autofocus = true;
    dialog.showModal();
  }
  fab.addEventListener("click", openOrder);

  /* --- Pannello "Personalizza" --- */
  const custom = $("#custom");
  const customIngs = $("#custom-ings");
  const customExtras = $("#custom-extras");
  let customId = null;

  function openCustom(id) {
    customId = id;
    const pizza = items.get(id);
    $("#custom-title").textContent = pizza.nome;

    // Ingredienti della pizza: Senza · Normale · Doppio (radio button veri: si usano anche con le frecce)
    customIngs.innerHTML = pizza.ingredienti.map((k) => {
      const ing = ING[k];
      const hint = ing.fisso ? `Non si può togliere · doppio ${priceTag(ing.extra)}` : `Doppio ${priceTag(ing.extra)}`;
      const options = ["senza", "normale", "doppio"].map((v) => `
        <label><input type="radio" name="ing-${k}" value="${v}" data-ing="${k}"
          ${v === "normale" ? "checked" : ""} ${v === "senza" && ing.fisso ? "disabled" : ""}><span>${upperFirst(v)}</span></label>`).join("");
      return `<div class="ing-row" role="radiogroup" aria-labelledby="ing-${k}">
        <span><span class="ing-name" id="ing-${k}">${esc(ing.nome)}</span><span class="ing-hint">${hint}</span></span>
        <span class="seg">${options}</span>
      </div>`;
    }).join("");

    // Tutti gli altri ingredienti si possono aggiungere
    customExtras.innerHTML = Object.keys(ING)
      .filter((k) => !pizza.ingredienti.includes(k))
      .map((k) => `<label class="chip"><input type="checkbox" data-extra="${k}"><span>${esc(ING[k].nome)} <small>${priceTag(ING[k].extra)}</small></span></label>`)
      .join("");

    updateCustom();
    customIngs.querySelector("input:checked").autofocus = true;
    custom.querySelector(".custom-scroll").scrollTop = 0;
    custom.showModal();
  }

  function readMods() {
    const mods = {};
    customIngs.querySelectorAll("input:checked").forEach((r) => {
      if (r.value !== "normale") mods[r.dataset.ing] = r.value;
    });
    customExtras.querySelectorAll("input:checked").forEach((c) => { mods[c.dataset.extra] = "aggiunto"; });
    return mods;
  }

  function updateCustom() {
    const mods = readMods();
    const detail = describeMods(mods);
    $("#custom-summary").textContent = detail ? upperFirst(detail) : "Nessuna modifica";
    $("#custom-add").textContent = `Aggiungi all'ordine · ${euro.format(unitPrice(customId, mods))}`;
  }
  custom.addEventListener("change", updateCustom);

  $("#custom-add").addEventListener("click", () => {
    const mods = readMods();
    custom.close(); // il browser rimette il focus sul pulsante "Modifica"
    addToOrder(customId, null, mods);
  });

  // Chiudere cliccando fuori dove "closedby" non esiste ancora (es. Safari)
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    document.querySelectorAll('dialog[closedby="any"]').forEach((dlg) => {
      const outside = (e) => {
        const r = dlg.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dlg.addEventListener("pointerdown", (e) => { pressedOutside = outside(e); });
      dlg.addEventListener("pointerup", (e) => { if (pressedOutside && outside(e)) dlg.close(); });
    });
  }

  /* ---------- 6. Avvio ---------- */
  build();
  render({ animate: false });
  fitPages();
  refreshOrder();
})();
