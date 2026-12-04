(function raulSettings() {
  const S = window.Spicetify;
  if (!S?.Playbar?.Button) return setTimeout(raulSettings, 300);

  const colors = ["#ffffff", "#faff69", "#9dff57", "#d9f7c8", "#4f8cff", "#ffc9fb", "#c8ffee", "#ff2d3f", "#8b73ff"];
  const toggles = [
    ["mini", "Bară laterală cu iconițe", "Bară îngustă în stânga, cu playlisturile tale.", true],
    ["glow", "Strălucire pe fundal", "Lumină în culoarea aleasă în panoul principal.", true],
    ["round", "Coperți foarte rotunjite", "Colțuri mai rotunde la imagini.", false],
    ["noRight", "Ascunde conținutul din dreapta", "Golește panoul cu melodia curentă.", false],
  ];

  const state = { accent: "#ffffff" };
  toggles.forEach(([key, , , value]) => (state[key] = value));
  try { Object.assign(state, JSON.parse(localStorage.getItem("raul:settings"))); } catch (e) {}

  const theme = document.createElement("style");
  const ui = document.createElement("style");
  ui.textContent = `
  #rs{position:fixed;inset:0;z-index:2147483646;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.55);backdrop-filter:blur(14px);-webkit-app-region:no-drag}
  #rs.on{display:flex}
  #rs button{font-family:inherit}
  #rs-win{display:flex;width:min(920px,92vw);height:min(600px,86vh);background:rgba(8,8,8,.96);border:1px solid #262626;border-radius:24px;padding:10px;color:#fff;box-shadow:0 30px 90px #000c;animation:rs-in .22s ease-out}
  @keyframes rs-in{from{opacity:0;transform:translateY(14px) scale(.97)}}
  #rs nav{display:flex;flex-direction:column;width:210px;padding:14px 14px 8px 6px}
  .rs-brand{font-size:19px;font-weight:700;padding:0 12px 18px}
  .rs-label{font-size:11px;color:#777;padding:0 12px 8px}
  #rs nav button{display:flex;align-items:center;gap:12px;width:100%;padding:11px 12px;margin-bottom:4px;border:0;border-radius:12px;background:none;color:#bbb;font-size:14px;cursor:pointer;transition:background .15s,color .15s}
  #rs nav button:hover{background:#151515;color:#fff}
  #rs nav button.sel{background:#1f1f1f;color:#fff}
  #rs nav button.sel svg{color:var(--ra)}
  #rs main{position:relative;flex:1;border-radius:18px;padding:28px;overflow-y:auto;background:radial-gradient(ellipse at 80% -10%,color-mix(in srgb,var(--ra) 18%,transparent),transparent 55%),#131313}
  #rs h3{font-size:22px;font-weight:700;margin:0}
  .rs-desc{font-size:13px;color:#8c8c8c;margin:4px 0 22px}
  #rs-x{position:absolute;top:20px;right:20px;width:32px;height:32px;border:0;border-radius:50%;background:#ffffff12;color:#bbb;cursor:pointer}
  #rs-x:hover{background:#ffffff24;color:#fff}
  .rs-card{background:#ffffff0d;border:1px solid #ffffff0f;border-radius:16px;padding:6px 18px;margin-bottom:14px}
  .rs-row{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 0;font-size:14px}
  .rs-row+.rs-row{border-top:1px solid #ffffff0d}
  .rs-sub{font-size:12px;color:#8c8c8c;margin-top:2px}
  .rs-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;padding:14px 0}
  .rs-color{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px 4px;border:1px solid transparent;border-radius:14px;background:#ffffff08;color:#aaa;font-size:11px;cursor:pointer;transition:transform .15s,background .15s}
  .rs-color:hover{transform:translateY(-2px);background:#ffffff14}
  .rs-color.sel{border-color:var(--ra);color:#fff}
  .rs-color i{width:30px;height:30px;border-radius:50%}
  .rs-color input{width:30px;height:30px;padding:0;border:0;border-radius:50%;cursor:pointer;appearance:none;-webkit-appearance:none;
    background:conic-gradient(red,#ff0,#0f0,#0ff,#00f,#f0f,red)}
  .rs-color input::-webkit-color-swatch-wrapper,.rs-color input::-webkit-color-swatch{opacity:0}
  .rs-sw{flex:none;width:42px;height:24px;border:0;border-radius:24px;background:#3a3a3a;position:relative;cursor:pointer;transition:background .2s}
  .rs-sw::after{content:"";position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#aaa;transition:left .2s}
  .rs-sw.sel{background:var(--ra)}
  .rs-sw.sel::after{left:21px;background:#111}`;
  document.head.append(ui, theme);

  // ===== BARA DIN STANGA =====
  const side = document.createElement("style");
  side.textContent = `
  html .Root__nav-bar{border:1px solid #1f1f1f;border-radius:18px;overflow:hidden;background:linear-gradient(180deg,#121212,#050505 45%)!important}
  html .Root__nav-bar>*,html .Root__nav-bar .main-yourLibraryX-libraryContainer{background:transparent!important}
  html .Root__nav-bar .main-yourLibraryX-listItem img,
  html .Root__nav-bar .main-yourLibraryX-listItem .x-entityImage-imageContainer{border-radius:12px!important;overflow:hidden;transition:transform .18s,box-shadow .18s}
  html .Root__nav-bar .main-yourLibraryX-listItem:hover img{transform:scale(1.09);box-shadow:0 6px 16px #000c}
  html .Root__nav-bar .main-yourLibraryX-listItem [role="group"]{border-radius:14px;background:transparent!important}
  html .Root__nav-bar .main-yourLibraryX-listItem [role="group"]:hover{background:#ffffff12!important}
  html .Root__nav-bar header button{border-radius:12px!important;transition:background .18s,transform .18s}
  html .Root__nav-bar header button:hover{background:#ffffff1a!important;transform:translateY(-1px)}
  html .Root__nav-bar .os-scrollbar{display:none}

  /* scurtaturile de pe prima pagina */
  html .view-homeShortcutsGrid-shortcut{border-radius:16px!important;overflow:hidden;padding:0;
    background:linear-gradient(135deg,#ffffff14,#ffffff08)!important;border:1px solid #ffffff12;
    transition:transform .18s,background .18s,border-color .18s,box-shadow .18s}
  html .view-homeShortcutsGrid-shortcut:hover{transform:translateY(-3px);border-color:#ffffff38;
    background:linear-gradient(135deg,#ffffff26,#ffffff10)!important;box-shadow:0 10px 24px #000a}
  /* poza mai mica decat cardul (48px), ca sa nu fie taiata */
  html .view-homeShortcutsGrid-shortcut .view-homeShortcutsGrid-imageWrapper{width:38px!important;height:38px!important;min-width:38px!important;flex:none;
    margin:0 2px 0 4px;align-self:center;border-radius:10px;overflow:hidden;box-shadow:0 4px 12px #0009}
  html .view-homeShortcutsGrid-shortcut .view-homeShortcutsGrid-imageWrapper>*,
  html .view-homeShortcutsGrid-shortcut .view-homeShortcutsGrid-imageWrapper img{width:100%!important;height:100%!important;min-width:0!important;min-height:0!important;object-fit:cover}
  html .view-homeShortcutsGrid-shortcut img[src*="equaliser" i]{filter:grayscale(1) brightness(1.8)}
  html .view-homeShortcutsGrid-shortcut .view-homeShortcutsGrid-imageWrapper .main-image-image{border-radius:0!important}
  html .view-homeShortcutsGrid-shortcut .view-homeShortcutsGrid-equaliser{filter:grayscale(1) brightness(1.8)}

  /* butoanele All / Music / Podcasts */
  html .main-home-filterChipsSection button span{border-radius:12px!important;padding:7px 16px;border:1px solid #ffffff14;transition:border-color .18s}
  html .main-home-filterChipsSection button:hover span{border-color:#ffffff45}

  /* bara de jos: simpla, ca ecranul de versuri */
  html .Root__now-playing-bar{margin:0;padding:0 8px;border:0!important;border-radius:0!important;background:#000!important}
  html .Root__now-playing-bar>*,html .Root__now-playing-bar .main-nowPlayingBar-container{background:transparent!important;border:0}
  html .Root__now-playing-bar .main-nowPlayingWidget-coverArt,
  html .Root__now-playing-bar .main-nowPlayingWidget-coverArt img{border-radius:10px!important;overflow:hidden}
  html .Root__now-playing-bar button{transition:opacity .15s,color .15s}
  html .Root__now-playing-bar .player-controls__buttons{gap:12px}
  html .Root__now-playing-bar .playback-bar,html .Root__now-playing-bar .volume-bar{--progress-bar-height:6px;--progress-bar-radius:6px}`;
  document.head.appendChild(side);

  let playbarButton, playbarShown = false;
  function syncPlaybar() {
    if (!playbarButton || playbarShown === !state.mini) return;
    playbarShown = !state.mini;
    if (playbarShown) playbarButton.register?.();
    else playbarButton.deregister?.();
  }

  function apply() {
    const a = state.accent;
    theme.textContent = `
    html:root{--ra:${a};--spice-button:${a};--spice-button-active:${a};--spice-notification:${a};
      --text-bright-accent:${a};--essential-bright-accent:${a};--background-bright-accent:${a}}
    html [data-testid="control-button-playpause"],html [data-testid="control-button-playpause"]>span{background:${a}!important;color:#000!important}
    html .Root__now-playing-bar .playback-bar,html .Root__now-playing-bar .volume-bar{--text-base:${a}!important}
    html .Root__now-playing-bar .playback-bar *,html .Root__now-playing-bar .volume-bar *{--fg-color:${a}!important}
    html .main-view-container h2{background-image:linear-gradient(90deg,#fff 40%,${a === "#ffffff" ? "#777" : a} 75%)}
    html .main-home-filterChipsSection button[aria-checked="true"] span{background:${a}!important}
    html .os-scrollbar-handle{background:${a}66!important}
    html #rl button.active{color:${a}}
    html .Root__main-view{background:${state.glow ? `radial-gradient(ellipse at 30% -10%,${a}33 0%,#0a0a0a 45%)` : "#0a0a0a"}!important}
    ${state.round ? "html .main-image-image,html .main-cardImage-image{border-radius:18px!important}" : ""}
    ${state.noRight ? "html .Root__right-sidebar aside{visibility:hidden}" : ""}`;
    document.body.classList.toggle("raul-mini", state.mini);
    syncPlaybar();
    try { localStorage.setItem("raul:settings", JSON.stringify(state)); } catch (e) {}
  }

  const names = ["Alb", "Galben", "Verde", "Mentă", "Albastru", "Roz", "Turcoaz", "Roșu", "Mov"];
  const svg = (d) => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="${d}"/></svg>`;
  const el = document.createElement("div");
  el.id = "rs";
  el.innerHTML = `<div id="rs-win">
    <nav><div class="rs-brand">Setări</div><div class="rs-label">Aspect</div>
      <button data-tab="color">${svg("M12 3s7 7 7 11a7 7 0 0 1-14 0c0-4 7-11 7-11z")}Culori</button>
      <button data-tab="ui">${svg("M4 5h16v14H4zM15 5v14")}Interfață</button></nav>
    <main><button id="rs-x">✕</button><h3></h3><div class="rs-desc"></div><div id="rs-body"></div></main></div>`;
  document.body.appendChild(el);
  let tab = "color";

  function make(tag, className, html = "") {
    const n = document.createElement(tag);
    n.className = className;
    n.innerHTML = html;
    return n;
  }

  function card(...children) {
    const c = make("div", "rs-card");
    c.append(...children);
    return c;
  }

  function set(key, value) {
    state[key] = value;
    apply();
    render();
  }

  function render() {
    el.querySelectorAll("nav button").forEach((b) => b.classList.toggle("sel", b.dataset.tab === tab));
    el.querySelector("h3").textContent = tab === "color" ? "Culori" : "Interfață";
    el.querySelector(".rs-desc").textContent = tab === "color" ? "Alege culoarea pentru butoane, bare și detalii." : "Alege ce se vede și cum arată.";
    const body = el.querySelector("#rs-body");

    if (tab === "color") {
      const grid = make("div", "rs-grid");
      colors.forEach((c, i) => {
        const b = make("button", "rs-color" + (state.accent === c ? " sel" : ""), `<i style="background:${c}"></i>${names[i]}`);
        b.onclick = () => set("accent", c);
        grid.appendChild(b);
      });
      const custom = make("label", "rs-color" + (colors.includes(state.accent) ? "" : " sel"), `<input type="color">A ta`);
      const input = custom.querySelector("input");
      input.value = state.accent;
      input.onchange = () => set("accent", input.value);
      grid.appendChild(custom);
      body.replaceChildren(card(grid));
    } else {
      body.replaceChildren(card(...toggles.map(([key, title, sub]) => {
        const row = make("div", "rs-row", `<div><div>${title}</div><div class="rs-sub">${sub}</div></div>`);
        const sw = make("button", "rs-sw" + (state[key] ? " sel" : ""));
        sw.onclick = () => set(key, !state[key]);
        row.appendChild(sw);
        return row;
      })));
    }
  }

  const toggle = () => { el.classList.toggle("on"); render(); };
  el.querySelectorAll("nav button").forEach((b) => (b.onclick = () => { tab = b.dataset.tab; render(); }));
  el.querySelector("#rs-x").onclick = toggle;
  el.onclick = (e) => { if (e.target === el) toggle(); };
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") el.classList.remove("on"); });

  apply();
  const icon = '<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M8 1a7 7 0 1 0 0 14c1 0 1.500-.700 1.500-1.400 0-.900-.800-1.100-.800-1.900 0-.600.500-1.100 1.200-1.100H11.500A3.500 3.500 0 0 0 15 7.100C15 3.700 11.900 1 8 1zM4 8.500a1.200 1.200 0 1 1 0-2.400 1.200 1.200 0 0 1 0 2.400zm2.300-3.200a1.200 1.200 0 1 1 0-2.400 1.200 1.200 0 0 1 0 2.400zm3.600 0a1.200 1.200 0 1 1 0-2.400 1.200 1.200 0 0 1 0 2.400z"/></svg>';
  playbarButton = new S.Playbar.Button("Aspect", icon, toggle, false, false, false);
  syncPlaybar();

  // ===== BARA LATERALA CU ICONITE =====
  const sideCss = document.createElement("style");
  sideCss.textContent = `
  #raul-side{display:none}
  body.raul-mini .Root__top-container{--left-sidebar-width:72px!important}
  body.raul-mini .Root__nav-bar{width:72px!important;border:0!important;border-radius:0!important;background:#000!important}
  body.raul-mini .Root__nav-bar>*:not(#raul-side){display:none!important}
  body.raul-mini #raul-side{position:relative;z-index:20;pointer-events:auto;-webkit-app-region:no-drag;display:flex;flex-direction:column;align-items:center;gap:6px;height:100%;min-height:0;padding:4px 0}
  #raul-side button{flex:none;width:44px;height:40px;padding:0;border:0;border-radius:12px;background:none;color:#a7a7a7;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background .15s,color .15s,transform .15s}
  #raul-side button:hover{color:#fff;background:#161616}
  #raul-side button.sel{color:#fff;background:#1f1f1f}
  #raul-side hr{width:28px;border:0;border-top:1px solid #262626;margin:4px 0}
  #raul-side .rs-tile{height:40px;width:40px;background:#161616;overflow:hidden}
  #raul-side .rs-tile:hover{transform:scale(1.1)}
  #raul-side .rs-liked{background:#2a2a2a;color:#fff}
  #raul-side img{width:100%;height:100%;object-fit:cover}
  #raul-list{flex:1;min-height:0;width:100%;overflow-y:auto;scrollbar-width:none;display:flex;flex-direction:column;align-items:center;gap:6px;padding:2px 0}`;
  document.head.appendChild(sideCss);

  const ico = (d) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  // iconite pline
  const solid = (d) => `<svg viewBox="0 0 24 24" width="23" height="23" fill="currentColor">${d}</svg>`;
  const homeIcon = solid('<path d="M10.7 3.3a2 2 0 0 1 2.6 0l7 6a2 2 0 0 1 .7 1.500V19a2 2 0 0 1-2 2h-3.500v-5a1.500 1.500 0 0 0-1.500-1.500h-4A1.500 1.500 0 0 0 8.500 16v5H5a2 2 0 0 1-2-2v-8.200a2 2 0 0 1 .7-1.500z"/>');

  const dock = document.createElement("div");
  dock.id = "raul-side";
  const go = (path) => {
    const current = window.Spicetify.Platform?.History;
    if (current) current.push(path);
    else S.showNotification?.("Spotify nu e gata inca, incearca din nou", true);
  };

  function sideButton(html, title, onClick, className = "") {
    const b = document.createElement("button");
    b.innerHTML = html;
    b.title = title;
    b.className = className;
    b.onclick = onClick;
    return b;
  }

  const list = document.createElement("div");
  list.id = "raul-list";
  const home = sideButton(homeIcon, "Acasă", () => go("/"));
  dock.append(
    home,
    sideButton(icon.replace('width="16" height="16"', 'width="23" height="23"'), "Aspect", toggle),
    document.createElement("hr"),
    sideButton('<svg viewBox="0 0 24 24" width="22" height="22"><circle cx="12" cy="12" r="10" fill="#fff"/><path d="M7.500 12.300l3 3 6-6.300" fill="none" stroke="#111" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"/></svg>', "Melodii apreciate", () => go("/collection/tracks"), "rs-tile rs-liked"),
    list
  );

  function imageUrl(url = "") {
    if (url.startsWith("spotify:image:")) return "https://i.scdn.co/image/" + url.slice(14);
    if (url.startsWith("spotify:mosaic:")) return "https://mosaic.scdn.co/300/" + url.slice(15).split(":").join("");
    return url;
  }

  const problems = [];

  // sursa 1: biblioteca (playlisturi, albume, artisti, si ce e in foldere)
  async function fromLibrary(folderUri, depth = 0) {
    const options = { limit: 200, offset: 0 };
    if (folderUri) options.folderUri = folderUri;
    const result = await S.Platform.LibraryAPI.getContents(options);
    const out = [];
    for (const item of result?.items || []) {
      if (item.type !== "folder") out.push(item);
      else if (depth < 3) out.push(...(await fromLibrary(item.uri, depth + 1)));
    }
    return out;
  }

  // sursa 2: lista de playlisturi
  async function fromRootlist() {
    const flat = (items = []) => items.flatMap((i) => (i.type === "folder" ? flat(i.items) : [i]));
    return flat((await S.Platform.RootlistAPI.getContents())?.items);
  }

  async function readLibrary() {
    problems.length = 0;
    for (const source of [fromLibrary, fromRootlist]) {
      try {
        const items = (await source()).filter((i) => ["playlist", "album", "artist"].includes(i.type));
        if (items.length) return items;
        problems.push(source.name + ": gol");
      } catch (e) {
        problems.push(source.name + ": " + (e?.message || e));
      }
    }
    return [];
  }

  let retries = 0;
  async function loadPlaylists() {
    const items = await readLibrary();
    const note = ico("M9 18V6l10-2v12M9 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm10-2a2 2 0 1 1-4 0 2 2 0 0 1 4 0z");
    if (!items.length) {
      if (retries++ < 10) return setTimeout(loadPlaylists, 2000);
      const info = "Nu pot citi biblioteca. " + problems.join(" | ");
      list.replaceChildren(sideButton("!", info, () => S.showNotification?.(info, true, 15000), "rs-tile"));
      return;
    }
    list.replaceChildren(...items.map((item) => {
      const b = sideButton(note, item.name, () => go("/" + item.type + "/" + item.uri.split(":").pop()), "rs-tile");
      const show = (url, retry) => {
        if (!url) return retry?.();
        const img = document.createElement("img");
        img.onload = () => b.replaceChildren(img);
        img.onerror = () => retry?.();
        img.src = imageUrl(url);
      };
      // fara poza in biblioteca: luam coperta playlistului sau a primei piese
      show(item.images?.[0]?.url, async () => {
        if (item.type !== "playlist") return;
        try {
          const api = S.Platform.PlaylistAPI;
          const meta = await api.getMetadata(item.uri);
          show(meta?.images?.[0]?.url, async () => {
            const content = await api.getContents(item.uri, { limit: 1 });
            show(content?.items?.[0]?.album?.images?.[0]?.url);
          });
        } catch (e) {
          console.warn("[raul] fara poza pentru", item.name, e);
        }
      });
      return b;
    }));
  }

  const mark = (path) => {
    home.classList.toggle("sel", path === "/");
  };
  (function watch() {
    const current = window.Spicetify.Platform?.History;
    if (!current) return setTimeout(watch, 500);
    current.listen((location) => mark(location.pathname));
    mark(current.location?.pathname || "/");
  })();

  // Spotify isi redeseneaza bara, asa ca verificam periodic ca a noastra e acolo
  const mount = () => {
    const nav = document.querySelector(".Root__nav-bar");
    if (nav && dock.parentElement !== nav) nav.appendChild(dock);
  };
  mount();
  setInterval(mount, 1000);
  loadPlaylists();
  setInterval(loadPlaylists, 60000);
})();
