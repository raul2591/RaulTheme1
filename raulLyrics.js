(function raulLyrics() {
  const S = window.Spicetify;
  if (!S?.Player?.data || !S.CosmosAsync) return setTimeout(raulLyrics, 300);

  const style = document.createElement("style");
  style.textContent = `
  #rl{position:fixed;inset:0;z-index:2147483647;display:none;background:#0a0606;color:#fff;overflow:hidden;-webkit-app-region:no-drag}
  #rl.on{display:flex}
  .Root__now-playing-bar [data-testid="lyrics-button"]{display:none!important}
  #rl:not(:fullscreen)::before{content:"";position:absolute;top:0;left:0;right:0;height:130px;z-index:1;pointer-events:none;background:linear-gradient(#000 0,#000 45px,transparent)}
  :root:fullscreen #rl::before{display:none}
  #rl-bg{position:absolute;left:35%;top:35%;width:30%;height:30%;background-size:cover;background-position:center;transform:scale(5);will-change:transform;filter:blur(18px) brightness(.35) grayscale(1)}
  #rl-left,#rl-right{position:relative}
  #rl-left{width:42%;display:flex;flex-direction:column;justify-content:center;align-items:center}
  #rl-box{width:min(340px,80%)}
  #rl-cover{width:100%;aspect-ratio:1;object-fit:cover;border-radius:12px}
  #rl-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:22px 0 24px}
  #rl-title{font-size:20px;font-weight:700}
  #rl-artist{opacity:.7;margin-top:2px}
  #rl button{display:flex;align-items:center;justify-content:center;background:none;border:0;padding:0;color:#fff;font-size:22px;cursor:pointer}
  #rl #rl-shuf,#rl #rl-rep{opacity:.4}
  #rl #rl-shuf.active,#rl #rl-rep.active{opacity:1}
  #rl #rl-add{width:38px;height:38px;flex:none;border-radius:50%;background:transparent;border:2px solid rgba(255,255,255,.45);transition:background .2s,border-color .2s,transform .15s}
  #rl #rl-add:hover{border-color:#fff;transform:scale(1.08)}
  #rl #rl-add:active{transform:scale(.92)}
  #rl #rl-add svg{width:18px;height:18px;stroke-width:2.6}
  #rl #rl-add.saved{background:#fff;border-color:#fff;color:#111}
  #rl #rl-add.saved svg{animation:rl-pop .3s ease-out}
  @keyframes rl-pop{from{transform:scale(.3);opacity:0}60%{transform:scale(1.25)}}
  #rl input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:6px;border-radius:6px;margin:0;cursor:pointer;
    background:linear-gradient(90deg,#fff var(--p,0%),rgba(255,255,255,.2) var(--p,0%))}
  #rl input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:0;height:0}
  #rl-time{display:flex;justify-content:space-between;font-size:11px;opacity:.7;margin-top:12px}
  #rl-btns{display:flex;justify-content:center;align-items:center;gap:28px;margin:28px 0}
  #rl-btns button{transition:transform .08s,opacity .08s}
  #rl-btns button:hover{transform:scale(1.08)}
  #rl-btns button:active{transform:scale(.9)}
  #rl-btns svg{width:24px;height:24px}
  #rl #rl-play svg{width:36px;height:36px}
  #rl-volrow{display:flex;align-items:center;justify-content:center;gap:12px}
  #rl-volrow svg{width:20px;height:20px}
  #rl #rl-vol{width:170px}
  #rl-right{flex:1;overflow-y:auto;scrollbar-width:none;padding:45vh 6% 45vh 0}
  .rl-line{font-size:32px;font-weight:700;margin-bottom:34px;opacity:.28;cursor:pointer;transition:opacity .3s}
  .rl-line.now{opacity:1}
  #rl #rl-close{position:absolute;top:50px;left:24px;z-index:2}
  #rl #rl-opt{position:absolute;top:66px;right:24px;z-index:3;width:42px;height:42px;border-radius:14px;
    background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);backdrop-filter:blur(12px);
    box-shadow:0 6px 20px rgba(0,0,0,.35);color:rgba(255,255,255,.75);transition:background .2s,color .2s,transform .2s}
  #rl #rl-opt:hover{background:rgba(255,255,255,.18);color:#fff;transform:translateY(-1px)}
  #rl #rl-opt svg{width:19px;height:19px;stroke-width:1.8;transition:transform .25s}
  #rl #rl-opt:hover svg{transform:rotate(180deg)}
  #rl-panel{display:none;position:absolute;top:118px;right:24px;z-index:3;width:380px;padding:4px 18px;border-radius:14px;background:rgba(36,36,36,.96)}
  #rl-panel.on{display:block}
  .rl-row{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:13px 0;font-size:14px}
  .rl-sub{font-size:12px;color:#8c8c8c;margin-top:2px}
  #rl button.rl-sw{flex:none;position:relative;display:block;width:40px;height:23px;border-radius:23px;background:#3a3a3a}
  .rl-sw::after{content:"";position:absolute;top:3px;left:3px;width:17px;height:17px;border-radius:50%;background:#9a9a9a;transition:left .2s}
  #rl button.rl-sw.sel{background:#fff}
  .rl-sw.sel::after{left:20px;background:#111}
  #rl.anim #rl-bg{animation:rl-move 18s ease-in-out infinite alternate}
  @keyframes rl-move{from{transform:scale(5) rotate(0)}to{transform:scale(6.5) rotate(12deg)}}
  #rl.big .rl-line{font-size:44px}
  #rl.blur .rl-line:not(.now){filter:blur(2px)}
  #rl.solo #rl-right{display:none}
  #rl.solo #rl-left{width:100%}`;
  document.head.appendChild(style);

  const fill = (d) => `<svg viewBox="0 0 24 24" fill="currentColor">${d}</svg>`;
  const line = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  const playIcon = fill('<path d="M7 5v14a1 1 0 0 0 1.5.9l11-7a1 1 0 0 0 0-1.8l-11-7A1 1 0 0 0 7 5z"/>');
  const pauseIcon = fill('<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>');
  const prevIcon = fill('<rect x="4" y="5" width="2" height="14" rx="1"/><path d="M20 6v12a1 1 0 0 1-1.5.9l-10-6a1 1 0 0 1 0-1.8l10-6A1 1 0 0 1 20 6z"/>');
  const nextIcon = fill('<rect x="18" y="5" width="2" height="14" rx="1"/><path d="M4 6v12a1 1 0 0 0 1.5.9l10-6a1 1 0 0 0 0-1.8l-10-6A1 1 0 0 0 4 6z"/>');
  const shuffleIcon = line("M3 7h3c5 0 7 10 12 10h3M3 17h3c5 0 7-10 12-10h3M18 4l3 3-3 3M18 14l3 3-3 3");
  const repeatIcon = line("M17 3l3 3-3 3M4 12V9a3 3 0 0 1 3-3h13M7 21l-3-3 3-3M20 12v3a3 3 0 0 1-3 3H4");
  const volumeIcon = fill('<path d="M3 9h4l6-5v16l-6-5H3z"/><path d="M16 8.5a5 5 0 0 1 0 7z"/>');

  const el = document.createElement("div");
  el.id = "rl";
  el.innerHTML = `
    <div id="rl-bg"></div>
    <button id="rl-close">✕</button>
    <div id="rl-left"><div id="rl-box">
      <img id="rl-cover">
      <div id="rl-head">
        <div><div id="rl-title"></div><div id="rl-artist"></div></div>
        <button id="rl-add">+</button>
      </div>
      <input id="rl-seek" type="range" min="0" max="1000">
      <div id="rl-time"><span id="rl-cur"></span><span id="rl-dur"></span></div>
      <div id="rl-btns">
        <button id="rl-shuf">${shuffleIcon}</button>
        <button id="rl-prev">${prevIcon}</button>
        <button id="rl-play">${playIcon}</button>
        <button id="rl-next">${nextIcon}</button>
        <button id="rl-rep">${repeatIcon}</button>
      </div>
      <div id="rl-volrow">${volumeIcon}<input id="rl-vol" type="range" min="0" max="100"></div>
    </div></div>
    <div id="rl-right"></div>`;
  document.body.appendChild(el);
  const $ = (id) => el.querySelector("#rl-" + id);

  // ===== OPTIUNI ECRAN =====
  const options = [
    ["full", "Ecran complet", "Se aplică la următoarea deschidere.", false],
    ["color", "Fundal colorat", "Culorile vin din coperta melodiei.", true],
    ["anim", "Fundal animat", "Culorile se mișcă încet. Poate încetini.", false],
    ["big", "Versuri mari", "Text mai mare.", false],
    ["blur", "Estompează restul", "Doar versul curent rămâne clar.", false],
    ["solo", "Ascunde versurile", "Rămâne doar coperta cu butoanele.", false],
  ];
  const opts = {};
  options.forEach(([key, , , value]) => (opts[key] = value));
  try { Object.assign(opts, JSON.parse(localStorage.getItem("raul:lyrics2"))); } catch (e) {}

  const gear = document.createElement("button");
  gear.id = "rl-opt";
  gear.innerHTML = line("M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4");
  const panel = document.createElement("div");
  panel.id = "rl-panel";
  el.append(gear, panel);
  gear.onclick = () => panel.classList.toggle("on");

  function applyOptions() {
    // stilul pus direct pe element are prioritate fata de tema
    $("bg").style.filter = opts.color
      ? "blur(18px) brightness(.6) saturate(1.9)"
      : "blur(18px) brightness(.35) grayscale(1)";
    ["anim", "big", "blur", "solo"].forEach((key) => el.classList.toggle(key, opts[key]));
    try { localStorage.setItem("raul:lyrics2", JSON.stringify(opts)); } catch (e) {}
  }

  options.forEach(([key, title, sub]) => {
    const row = document.createElement("div");
    row.className = "rl-row";
    row.innerHTML = `<div><div>${title}</div><div class="rl-sub">${sub}</div></div>`;
    const sw = document.createElement("button");
    sw.className = "rl-sw" + (opts[key] ? " sel" : "");
    sw.onclick = () => {
      opts[key] = !opts[key];
      sw.classList.toggle("sel", opts[key]);
      applyOptions();
    };
    row.appendChild(sw);
    panel.appendChild(row);
  });
  applyOptions();

  let lines = [], synced = false, current = -1, request = 0, wasPlaying;
  const fmt = (ms) => Math.floor(ms / 60000) + ":" + String(Math.floor(ms / 1000) % 60).padStart(2, "0");

  function message(text) {
    const d = document.createElement("div");
    d.className = "rl-line now";
    d.textContent = text;
    $("right").replaceChildren(d);
  }

  async function load() {
    const item = S.Player.data?.item;
    if (!item) return;
    const m = item.metadata;
    const img = (m.image_xlarge_url || m.image_url || "").replace("spotify:image:", "https://i.scdn.co/image/");
    $("cover").src = img;
    $("bg").style.backgroundImage = `url("${img}")`;
    $("title").textContent = m.title;
    // toti artistii: din item.artists sau din artist_name, artist_name:1, artist_name:2...
    const fromKeys = [];
    for (let i = 0; ; i++) {
      const name = m[i ? "artist_name:" + i : "artist_name"];
      if (!name) break;
      fromKeys.push(name);
    }
    const artists = (item.artists || []).map((a) => a.name).filter(Boolean);
    $("artist").textContent = (artists.length >= fromKeys.length ? artists : fromKeys).join(", ");

    const mine = ++request;
    lines = []; current = -1;
    message("...");
    // 1. versurile din Spotify, 2. daca nu exista, baza de date gratuita LRCLIB
    let found = null;
    try {
      const id = item.uri.split(":")[2];
      const res = await S.CosmosAsync.get(
        `https://spclient.wg.spotify.com/color-lyrics/v2/track/${id}?format=json&vocalRemoval=false&market=from_token`
      );
      if (res?.lyrics?.lines?.length) found = { lines: res.lyrics.lines, synced: res.lyrics.syncType === "LINE_SYNCED" };
    } catch (e) {}
    if (!found) found = await fromLrclib(m).catch(() => null);
    if (mine !== request) return;
    if (!found) return message("Melodia asta nu are versuri disponibile");

    synced = found.synced;
    lines = found.lines;
    $("right").replaceChildren(...lines.map((l) => {
      const d = document.createElement("div");
      d.className = "rl-line";
      d.textContent = l.words || "♪";
      if (synced) d.onclick = () => S.Player.seek(Number(l.startTimeMs));
      return d;
    }));
    $("right").scrollTop = 0;
  }

  async function fromLrclib(m) {
    const query = new URLSearchParams({ track_name: m.title, artist_name: m.artist_name });
    const response = await fetch("https://lrclib.net/api/search?" + query);
    if (!response.ok) return null;
    // doar variante cu aproape aceeasi durata, ca versurile sa fie sincronizate corect
    const seconds = S.Player.getDuration() / 1000;
    const same = (await response.json()).filter((r) => Math.abs(r.duration - seconds) < 3);
    const timed = same.find((r) => r.syncedLyrics);
    if (timed) {
      const parsed = timed.syncedLyrics.split("\n").map((row) => row.match(/^\[(\d+):(\d+(?:\.\d+)?)\]\s*(.*)$/)).filter(Boolean)
        .map((x) => ({ startTimeMs: (Number(x[1]) * 60 + Number(x[2])) * 1000, words: x[3] }));
      if (parsed.length) return { lines: parsed, synced: true };
    }
    const plain = same.find((r) => r.plainLyrics);
    return plain ? { lines: plain.plainLyrics.split("\n").map((words) => ({ words })), synced: false } : null;
  }

  const holdToggle = {};
  const plusIcon = line("M12 5v14M5 12h14"), checkIcon = line("M5 12.5l4.5 4.5L19 7.5");
  let saved;
  // iconita se schimba doar cand se schimba starea, ca animatia sa nu se repete
  function showSaved(value) {
    if (value === saved) return;
    saved = value;
    $("add").classList.toggle("saved", value);
    $("add").innerHTML = value ? checkIcon : plusIcon;
    $("add").title = value ? "Salvată în bibliotecă" : "Adaugă în bibliotecă";
  }
  let drawn = -1, holdVol = 0, holdSeek = 0, dragging = false;

  // bara melodiei se redeseneaza la fiecare cadru, deci curge lin
  (function frame() {
    if (el.classList.contains("on") && !dragging && Date.now() > holdSeek) {
      const part = S.Player.getProgress() / S.Player.getDuration() || 0;
      if (Math.abs(part - drawn) > 0.001) {
        drawn = part;
        $("seek").value = part * 1000;
        $("seek").style.setProperty("--p", part * 100 + "%");
      }
    }
    requestAnimationFrame(frame);
  })();
  setInterval(() => {
    if (!el.classList.contains("on")) return;
    const pos = S.Player.getProgress(), dur = S.Player.getDuration();
    const vol = S.Player.getVolume() * 100;
    if (Date.now() > holdVol) {
      $("vol").value = vol;
      $("vol").style.setProperty("--p", vol + "%");
    }
    if (!dragging) $("cur").textContent = fmt(pos);
    $("dur").textContent = fmt(dur);
    if (!(Date.now() < holdToggle.shuf)) $("shuf").classList.toggle("active", S.Player.getShuffle());
    if (!(Date.now() < holdToggle.rep)) $("rep").classList.toggle("active", S.Player.getRepeat() > 0);
    if (!(Date.now() < holdToggle.add)) showSaved(S.Player.getHeart());

    const playing = S.Player.isPlaying();
    if (playing !== wasPlaying) {
      wasPlaying = playing;
      $("play").innerHTML = playing ? pauseIcon : playIcon;
    }

    if (!synced || !lines.length) return;
    let i = -1;
    while (i + 1 < lines.length && Number(lines[i + 1].startTimeMs) <= pos) i++;
    if (i === current) return;
    const all = $("right").children;
    all[current]?.classList.remove("now");
    current = i;
    all[i]?.classList.add("now");
    all[i]?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 200);

  const leaveFull = () => { if (document.fullscreenElement) document.exitFullscreen(); };
  const toggle = () => {
    if (el.classList.toggle("on")) {
      load();
      // ecran complet: dispar butoanele ferestrei Windows
      if (opts.full) document.documentElement.requestFullscreen().catch(() => {});
    } else leaveFull();
  };
  // F11 porneste si opreste ecranul complet
  document.addEventListener("keydown", (e) => {
    if (e.key !== "F11") return;
    e.preventDefault();
    byF11 = Date.now();
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen().catch(() => {});
  }, true);
  $("close").onclick = toggle;
  $("play").onclick = () => S.Player.togglePlay();
  $("prev").onclick = () => S.Player.back();
  $("next").onclick = () => S.Player.next();
  // apasam butonul real din bara Spotify; daca lipseste, folosim comanda din Spicetify
  const toast = document.createElement("div");
  toast.style.cssText = "position:absolute;left:50%;bottom:30px;transform:translateX(-50%);z-index:5;padding:10px 16px;border-radius:12px;background:rgba(36,36,36,.96);font-size:13px;display:none";
  el.appendChild(toast);
  let toastTimer;
  function press(testid, fallback) {
    const native = document.querySelector(`.Root__now-playing-bar [data-testid="${testid}"]`);
    if (native && (native.disabled || native.getAttribute("aria-disabled") === "true")) {
      toast.textContent = "Spotify blochează butonul pentru ce asculți acum";
      toast.style.display = "block";
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => (toast.style.display = "none"), 3000);
    } else if (native) native.click();
    else fallback();
  }
  function flip(id, testid, set) {
    const native = document.querySelector(`.Root__now-playing-bar [data-testid="${testid}"]`);
    if (native && (native.disabled || native.getAttribute("aria-disabled") === "true")) return press(testid);
    const on = !$(id).classList.contains("active");
    $(id).classList.toggle("active", on);
    holdToggle[id] = Date.now() + 1500;
    set(on);
  }
  $("shuf").onclick = () => flip("shuf", "control-button-shuffle", (on) => S.Player.setShuffle(on));
  $("rep").onclick = () => flip("rep", "control-button-repeat", (on) => S.Player.setRepeat(on ? 1 : 0));
  $("add").onclick = () => {
    holdToggle.add = Date.now() + 1500;
    showSaved(!saved);
    S.Player.toggleHeart();
  };
  // cat timp tragi, bara urmareste mouse-ul; melodia sare cand dai drumul
  $("seek").oninput = (e) => {
    dragging = true;
    drawn = -1;
    e.target.style.setProperty("--p", e.target.value / 10 + "%");
    $("cur").textContent = fmt((e.target.value / 1000) * S.Player.getDuration());
  };
  $("seek").onchange = (e) => {
    S.Player.seek(Math.round((e.target.value / 1000) * S.Player.getDuration()));
    holdSeek = Date.now() + 700;
    dragging = false;
  };
  $("vol").oninput = (e) => {
    holdVol = Date.now() + 1500;
    e.target.style.setProperty("--p", e.target.value + "%");
    S.Player.setVolume(e.target.value / 100);
  };
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { el.classList.remove("on"); leaveFull(); }
  });
  S.Player.addEventListener("songchange", () => { if (el.classList.contains("on")) load(); });

  // microfonul de jos din Spotify deschide ecranul meu
  document.addEventListener("click", (e) => {
    if (!e.target.closest('[data-testid="lyrics-button"]')) return;
    e.preventDefault();
    e.stopPropagation();
    toggle();
  }, true);

  // butonul de ecran complet din dreapta jos deschide ecranul meu in fereastra
  document.addEventListener("click", (e) => {
    if (!e.target.closest('[data-testid="fullscreen-mode-button"]')) return;
    e.preventDefault();
    e.stopPropagation();
    if (!el.classList.contains("on")) toggle();
  }, true);

  // plan B: orice ecran complet pornit de Spotify se inlocuieste cu al meu
  let byF11 = 0, autoOpened = false;
  document.addEventListener("fullscreenchange", () => {
    const full = document.fullscreenElement;
    if (full) {
      if (full !== document.documentElement && full !== el) full.appendChild(el);
      if (!el.classList.contains("on") && Date.now() - byF11 > 1500) {
        autoOpened = opts.full;
        el.classList.add("on");
        load();
        // fara optiunea "Ecran complet", ramane in fereastra
        if (!opts.full) document.exitFullscreen();
      }
    } else {
      if (el.parentElement !== document.body) document.body.appendChild(el);
      if (autoOpened) el.classList.remove("on");
      autoOpened = false;
    }
  });

  // plan B pentru microfon: daca se deschide pagina de versuri din Spotify, apare a mea
  const history = S.Platform?.History;
  history?.listen((location) => {
    if (location.pathname !== "/lyrics") return;
    setTimeout(() => history.goBack(), 0);
    if (!el.classList.contains("on")) toggle();
  });

  // ===== MUTARE =====
  // 1. fereastra Spotify se poate trage de banda de sus
  const handle = document.createElement("div");
  handle.style.cssText = "position:absolute;top:0;left:80px;right:160px;height:42px;z-index:2;-webkit-app-region:drag";
  el.appendChild(handle);

  // 2. coperta (cu butoanele) se poate trage oriunde; dublu click o pune la loc
  const box = $("box"), cover = $("cover");
  let pos = { x: 0, y: 0 }, grab = null;
  try { Object.assign(pos, JSON.parse(localStorage.getItem("raul:cover"))); } catch (e) {}
  const place = () => (box.style.transform = `translate(${pos.x}px, ${pos.y}px)`);
  const save = () => { try { localStorage.setItem("raul:cover", JSON.stringify(pos)); } catch (e) {} };
  cover.draggable = false;
  cover.style.cssText += ";cursor:grab;touch-action:none";
  cover.addEventListener("pointerdown", (e) => {
    const r = box.getBoundingClientRect();
    grab = {
      x: e.clientX - pos.x, y: e.clientY - pos.y,
      // limite, ca sa nu iasa din ecran
      minX: pos.x - r.left, maxX: pos.x + innerWidth - r.right,
      minY: pos.y - r.top, maxY: pos.y + innerHeight - r.bottom,
    };
    cover.setPointerCapture(e.pointerId);
    cover.style.cursor = "grabbing";
  });
  cover.addEventListener("pointermove", (e) => {
    if (!grab) return;
    pos.x = Math.min(grab.maxX, Math.max(grab.minX, e.clientX - grab.x));
    pos.y = Math.min(grab.maxY, Math.max(grab.minY, e.clientY - grab.y));
    place();
  });
  const drop = () => { if (!grab) return; grab = null; cover.style.cursor = "grab"; save(); };
  cover.addEventListener("pointerup", drop);
  cover.addEventListener("pointercancel", drop);
  cover.addEventListener("dblclick", () => { pos = { x: 0, y: 0 }; place(); save(); });
  place();
})();
