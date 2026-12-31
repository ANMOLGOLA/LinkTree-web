(() => {
  const config = window.PROFILE_CONFIG;
  const allWallpapers = config.wallpapers || [];

  // Mobile / slow-network speed optimization
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const isDataSaver = Boolean(
    conn && (conn.saveData || conn.effectiveType === "2g" || conn.effectiveType === "slow-2g")
  );
  const isMobileViewport = window.innerWidth <= 768;
  const wallpapers = isDataSaver
    ? []
    : isMobileViewport
      ? allWallpapers.filter((w) => !w.heavy)
      : allWallpapers;

  // ============================================================
  // AUTHENTIC FULL-COLOR OFFICIAL BRAND LOGOS (SVG)
  // ============================================================
  const ICONS = {
    linkedin: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="5" fill="#0A66C2"/><path fill="#FFFFFF" d="M7.5 9.6H5.1v8.3h2.4V9.6zm-1.2-3.8a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8zM18.9 17.9h-2.4v-4c0-1 0-2.2-1.3-2.2s-1.5 1-1.5 2.1v4.1h-2.4V9.6h2.3v1.1h.03c.32-.6 1.1-1.3 2.27-1.3 2.42 0 2.9 1.6 2.9 3.7v4.8z"/></svg>`,
    github: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11.5" fill="#181717"/><path fill="#FFFFFF" d="M12 4.3a7.8 7.8 0 0 0-2.47 15.2c.39.07.53-.17.53-.38v-1.33c-2.17.47-2.62-1.04-2.62-1.04-.35-.9-.87-1.14-.87-1.14-.7-.48.06-.47.06-.47.78.05 1.2.8 1.2.8.69 1.19 1.82.85 2.27.65.07-.5.27-.85.5-1.04-1.73-.2-3.55-.87-3.55-3.85 0-.85.3-1.55.8-2.09-.08-.2-.35-.99.08-2.06 0 0 .66-.21 2.14.8a7.4 7.4 0 0 1 3.9 0c1.49-1.01 2.14-.8 2.14-.8.43 1.07.16 1.86.08 2.06.5.54.8 1.24.8 2.09 0 2.99-1.82 3.65-3.56 3.84.28.24.53.72.53 1.45v2.15c0 .21.14.46.54.38A7.8 7.8 0 0 0 12 4.3z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="url(#igGrad)"/><rect x="4.5" y="4.5" width="15" height="15" rx="4.2" fill="none" stroke="#FFFFFF" stroke-width="1.75"/><circle cx="12" cy="12" r="3.4" fill="none" stroke="#FFFFFF" stroke-width="1.75"/><circle cx="16.4" cy="7.6" r="1.05" fill="#FFFFFF"/></svg>`,
    x: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="5.5" fill="#000000"/><path fill="#FFFFFF" d="M16.95 5.25h2.35l-5.13 5.86 6.03 7.64h-4.72l-3.7-4.84-4.23 4.84H5.2l5.49-6.27L4.9 5.25h4.84l3.34 4.42 3.87-4.42zm-.82 12.13h1.3L9.03 6.55H7.63l8.5 10.83z"/></svg>`,
    whatsapp: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#25D366"/><path fill="#FFFFFF" d="M12.04 4.4A7.54 7.54 0 0 0 5.5 15.72l-1 3.65 3.74-.98a7.54 7.54 0 0 0 11.34-6.45A7.54 7.54 0 0 0 12.04 4.4zm4.42 10.67c-.18.52-1.08.99-1.49 1.05-.38.06-.87.08-1.4-.09-.33-.1-.74-.24-1.28-.48-2.26-.98-3.74-3.25-3.85-3.4-.12-.15-.92-1.22-.92-2.34 0-1.11.58-1.66.79-1.88.21-.23.45-.28.61-.28h.43c.14 0 .33-.05.51.39.18.45.64 1.56.69 1.67.06.11.1.24.02.39-.08.15-.12.24-.23.38-.11.13-.24.3-.34.4-.12.11-.23.23-.1.46.13.23.58.95 1.24 1.54.85.76 1.57 1 1.8 1.11.23.12.36.1.49-.05.13-.15.56-.66.72-.89.15-.23.3-.19.51-.11.21.08 1.32.62 1.54.74.23.11.38.17.44.26.06.1.06.55-.12 1.07z"/></svg>`,
    whatsappCommunity: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#128C7E"/><circle cx="12" cy="9.2" r="2.5" fill="#FFFFFF"/><path fill="#FFFFFF" d="M7.6 16.9c0-2.1 2-3.6 4.4-3.6s4.4 1.5 4.4 3.6v.6H7.6v-.6z"/><circle cx="6.8" cy="10.4" r="1.75" fill="#DCF8C6"/><path fill="#DCF8C6" d="M4.1 16.5c0-1.4 1.1-2.5 2.7-2.7-.5.7-.8 1.6-.8 2.7v.6H4.1v-.6z"/><circle cx="17.2" cy="10.4" r="1.75" fill="#DCF8C6"/><path fill="#DCF8C6" d="M19.9 16.5v.6H18v-.6c0-1.1-.3-2-.8-2.7 1.6.2 2.7 1.3 2.7 2.7z"/></svg>`,
    googleDev: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#FFFFFF"/><path fill="#4285F4" d="M9.7 7.1 4.4 12l2.1 2 5.3-4.9a1.4 1.4 0 0 0-2.1-2z"/><path fill="#EA4335" d="M6.5 10l-2.1 2 5.3 4.9a1.4 1.4 0 1 0 2.1-2L6.5 10z"/><path fill="#FBBC05" d="M14.3 7.1a1.4 1.4 0 0 0-2.1 2l5.3 4.9 2.1-2-5.3-4.9z"/><path fill="#34A853" d="M17.5 10l-5.3 4.9a1.4 1.4 0 1 0 2.1 2l5.3-4.9-2.1-2z"/></svg>`,
    googleSkills: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#FFFFFF"/><path fill="#EA4335" d="M14.6 8.9h1.1l1.7-1.7.1-.7A6.2 6.2 0 0 0 6.7 9.9l.8-.2 2.6-.4s.1-.2.2-.2a3.5 3.5 0 0 1 4.3-.2z"/><path fill="#4285F4" d="M19.2 9.9a6.2 6.2 0 0 0-1.9-3.4l-1.9 1.9a3.5 3.5 0 0 1 1.3 2.8v.4a1.8 1.8 0 0 1 0 3.6h-3.6l-.4.4v2.1l.4.4h3.6a4.5 4.5 0 0 0 2.5-8.2z"/><path fill="#34A853" d="M9.6 18.1h3.5v-2.9H9.6a1.8 1.8 0 0 1-.8-.2l-.5.2-1.8 1.8-.1.5a4.5 4.5 0 0 0 3.2.6z"/><path fill="#FBBC05" d="M9.6 9.3a4.5 4.5 0 0 0-3.2 7.7l2.1-2.1a1.8 1.8 0 1 1 2.4-2.4l2.1-2.1A4.5 4.5 0 0 0 9.6 9.3z"/></svg>`,
    globe: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="url(#portGrad)"/><circle cx="12" cy="12" r="6.8" fill="none" stroke="#FFFFFF" stroke-width="1.6"/><ellipse cx="12" cy="12" rx="3.1" ry="6.8" fill="none" stroke="#FFFFFF" stroke-width="1.5"/><line x1="5.4" y1="12" x2="18.6" y2="12" stroke="#FFFFFF" stroke-width="1.5"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#FFFFFF"/><path fill="#4285F4" d="M5 17.5h2.5v-5.6L4.2 9.4v7.3c0 .44.36.8.8.8z"/><path fill="#34A853" d="M16.5 17.5H19c.44 0 .8-.36.8-.8V9.4l-3.3 2.5v5.6z"/><path fill="#FBBC05" d="M16.5 7.4v4.5l3.3-2.5V8.1c0-1-.11-1.36-1.15-.6L16.5 7.4z"/><path fill="#EA4335" d="M7.5 11.9V7.4L12 10.8l4.5-3.4v4.5L12 15.3l-4.5-3.4z"/><path fill="#C5221F" d="M4.2 8.1v1.3l3.3 2.5V7.4L5.35 6.8C4.31 6.04 4.2 6.4 4.2 8.1z"/></svg>`,
    qr: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM14 20h2M20 14h1"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    arrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" width="14" height="14"><path d="M7 17L17 7M7 7h10v10"/></svg>`,
  };

  // Self-contained SVG strings for PNG canvas export (inlines gradients)
  function getExportableSvg(iconKey) {
    let raw = ICONS[iconKey] || ICONS.globe;
    if (iconKey === "instagram") {
      raw = raw.replace(
        `<rect width="24"`,
        `<defs><radialGradient id="igGrad" cx="30%" cy="107%" r="150%"><stop offset="0%" stop-color="#fdf497"/><stop offset="45%" stop-color="#fd5949"/><stop offset="65%" stop-color="#d6249f"/><stop offset="95%" stop-color="#285AEB"/></radialGradient></defs><rect width="24"`
      );
    } else if (iconKey === "globe") {
      raw = raw.replace(
        `<rect width="24"`,
        `<defs><linearGradient id="portGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#6366F1"/><stop offset="55%" stop-color="#A855F7"/><stop offset="100%" stop-color="#EC4899"/></linearGradient></defs><rect width="24"`
      );
    }
    return raw.replace("<svg ", `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" `);
  }

  // ============================================================
  // STATE
  // ============================================================
  let activeMode = localStorage.getItem("hub_mode") || config.defaultMode || "dark";
  let activeAccent = localStorage.getItem("hub_accent") || config.defaultAccent || "violet";
  let currentSceneIndex = 0;
  let activeVideoSlot = 0;
  let sceneTimer = null;
  const SCENE_INTERVAL_MS = 6000;

  let activeCategory = "all";
  let activeView = "links";
  let currentModalItem = null;
  let githubStats = null;
  let toastTimer = null;

  const $ = (sel) => document.querySelector(sel);
  const getPublicUrl = () => config.siteUrl || window.location.href;
  const videoLayers = [$("#bg-video-a"), $("#bg-video-b")];
  const linksView = $("#linksView");
  const qrGridView = $("#qrGridView");
  const qrModal = $("#qrModal");
  const msgModal = $("#msgModal");
  const modalQrCanvas = $("#modalQrCanvas");
  let selectedMsgTopic = "Collaboration";

  // ============================================================
  // SEAMLESS DUAL-VIDEO 6-SECOND AUTO-CYCLING LIVE WALLPAPERS
  // ============================================================
  function renderSceneDots() {
    const dotsEl = $("#sceneDots");
    const dock = $(".corner-dock");
    if (!wallpapers.length) {
      if (dock) dock.classList.add("hidden");
      return;
    }
    if (!dotsEl) return;
    dotsEl.innerHTML = wallpapers
      .map(
        (wp, idx) =>
          `<button class="scene-dot ${idx === currentSceneIndex ? "active" : ""}" data-scene-idx="${idx}" type="button" title="${wp.label}" aria-label="${wp.label}"></button>`
      )
      .join("");
  }

  function syncSceneDots() {
    document.querySelectorAll(".scene-dot").forEach((dot) => {
      dot.classList.toggle("active", Number(dot.dataset.sceneIdx) === currentSceneIndex);
    });
  }

  function resetSceneTimer() {
    clearInterval(sceneTimer);
    if (wallpapers.length <= 1) return;
    sceneTimer = setInterval(() => {
      switchScene((currentSceneIndex + 1) % wallpapers.length, false);
    }, SCENE_INTERVAL_MS);
  }

  function switchScene(nextIndex, isManual = false) {
    if (!wallpapers.length) return;
    const idx = ((nextIndex % wallpapers.length) + wallpapers.length) % wallpapers.length;
    const wp = wallpapers[idx];
    currentSceneIndex = idx;
    syncSceneDots();

    const nextSlot = activeVideoSlot === 0 ? 1 : 0;
    const currentVid = videoLayers[activeVideoSlot];
    const nextVid = videoLayers[nextSlot];

    nextVid.src = wp.src;
    nextVid.load();

    const reveal = () => {
      nextVid.play().catch(() => {});
      nextVid.classList.add("is-active");
      currentVid.classList.remove("is-active");
      activeVideoSlot = nextSlot;
    };

    nextVid.addEventListener("canplay", reveal, { once: true });
    if (nextVid.readyState >= 3) {
      nextVid.removeEventListener("canplay", reveal);
      reveal();
    }

    if (isManual) {
      resetSceneTimer();
      showToast(`Live Wallpaper: ${wp.label}`);
    }
  }

  function initLiveWallpapers() {
    renderSceneDots();
    if (!wallpapers.length || !videoLayers[0]) return;
    const first = videoLayers[0];
    first.src = wallpapers[0].src;
    first.load();
    first.play().catch(() => {});
    first.classList.add("is-active");
    activeVideoSlot = 0;

    resetSceneTimer();

    if (window.matchMedia("(pointer: coarse)").matches) return;
    let cx = 0, cy = 0, tx = 0, ty = 0;
    window.addEventListener("pointermove", (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * -22;
      ty = (e.clientY / window.innerHeight - 0.5) * -14;
    });

    function tick() {
      cx += (tx - cx) * 0.05;
      cy += (ty - cy) * 0.05;
      const transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0) scale(1.08)`;
      videoLayers[0].style.transform = transform;
      videoLayers[1].style.transform = transform;
      requestAnimationFrame(tick);
    }
    tick();
  }

  // ============================================================
  // TOAST & CLIPBOARD
  // ============================================================
  function showToast(msg) {
    const toast = $("#toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  async function copyText(text, label = "Link copied!") {
    try {
      await navigator.clipboard.writeText(text);
      showToast(label);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(label);
    }
  }

  // ============================================================
  // ONE-TAP SAVE CONTACT (VCARD .VCF DOWNLOAD)
  // ============================================================
  function downloadVCard() {
    const c = config.contact || {};
    const phone = c.whatsappNumber ? `+${c.whatsappNumber.replace(/\D/g, "")}` : "";
    const portfolio = config.links.find((l) => l.id === "portfolio")?.url || window.location.href;
    const linkedin = config.links.find((l) => l.id === "linkedin")?.url || "";
    const github = config.links.find((l) => l.id === "github")?.url || "";
    const parts = (config.name || "Anmol Gola").trim().split(/\s+/);
    const firstName = parts[0] || "";
    const lastName = parts.slice(1).join(" ");

    const lines = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `N:${lastName};${firstName};;;`,
      `FN:${config.name}`,
      `TITLE:${(config.roles && config.roles[0]) || "Developer"}`,
      phone ? `TEL;TYPE=CELL,VOICE:${phone}` : "",
      c.email ? `EMAIL;TYPE=PREF,INTERNET:${c.email}` : "",
      portfolio ? `URL:${portfolio}` : "",
      linkedin ? `X-SOCIALPROFILE;TYPE=linkedin:${linkedin}` : "",
      github ? `X-SOCIALPROFILE;TYPE=github:${github}` : "",
      config.location ? `ADR;TYPE=HOME:;;;;;;${config.location}` : "",
      c.whatsappCommunityUrl
        ? `NOTE:Social Hub: ${getPublicUrl()} | WhatsApp Community: ${c.whatsappCommunityUrl}`
        : `NOTE:Social Hub: ${getPublicUrl()}`,
      "END:VCARD",
    ].filter(Boolean);

    const blob = new Blob([lines.join("\r\n")], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${config.name.replace(/\s+/g, "_")}.vcf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Contact card (.vcf) saved!");
  }

  // ============================================================
  // LIVE GITHUB STATS FETCHER (CACHED 10 MIN IN SESSIONSTORAGE)
  // ============================================================
  async function loadGitHubStats() {
    const user = config.contact?.githubUsername;
    if (!user) return;
    const cacheKey = `gh_stats_${user}`;
    try {
      const cached = JSON.parse(sessionStorage.getItem(cacheKey) || "null");
      if (cached && Date.now() - cached.ts < 10 * 60 * 1000) {
        githubStats = cached.data;
        injectGitHubStatsBadge();
        return;
      }
      const res = await fetch(`https://api.github.com/users/${encodeURIComponent(user)}`);
      if (!res.ok) return;
      const json = await res.json();
      githubStats = {
        repos: json.public_repos ?? 0,
        followers: json.followers ?? 0,
      };
      sessionStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), data: githubStats }));
      injectGitHubStatsBadge();
    } catch {
      // Silent fail offline
    }
  }

  function injectGitHubStatsBadge() {
    if (!githubStats) return;
    const slot = $("#ghStatsSlot");
    if (!slot) return;
    slot.innerHTML = `<span class="gh-live-stats"><span class="gh-dot"></span>${githubStats.repos} repos • ${githubStats.followers} followers</span>`;
  }

  // ============================================================
  // BRANDED QR CODE GENERATOR (HIGH-EC + CENTER AVATAR / LOGO)
  // ============================================================
  function renderQRCode(container, text, size = 190, brand = {}) {
    container.innerHTML = "";
    const wrap = document.createElement("div");
    wrap.className = "qr-branded-wrap";

    if (typeof window.QRCode === "function") {
      new window.QRCode(wrap, {
        text,
        width: size,
        height: size,
        colorDark: "#0f1021",
        colorLight: "#ffffff",
        correctLevel: window.QRCode.CorrectLevel.H, // 30% error recovery for center badge
      });
    } else {
      const img = document.createElement("img");
      img.width = size;
      img.height = size;
      img.alt = "QR Code";
      img.src = `https://api.qrserver.com/v1/create-qr-code/?ecc=H&size=${size}x${size}&data=${encodeURIComponent(text)}`;
      wrap.appendChild(img);
    }

    // Overlay circular avatar or official platform brand logo in center
    if (brand.useAvatar && config.avatarUrl) {
      const badge = document.createElement("div");
      badge.className = "qr-center-badge";
      badge.innerHTML = `<img src="${config.avatarUrl}" alt="" />`;
      wrap.appendChild(badge);
    } else if (brand.icon && ICONS[brand.icon] && brand.icon !== "qr") {
      const badge = document.createElement("div");
      badge.className = "qr-center-badge is-logo";
      badge.innerHTML = ICONS[brand.icon];
      wrap.appendChild(badge);
    }

    container.appendChild(wrap);
  }

  // ============================================================
  // 3D MOUSE TILT + SPOTLIGHT ENGINE FOR BENTO & QR CARDS
  // ============================================================
  function attach3DTilt(el, maxTilt = 12) {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const tiltLimit = Number(el.dataset.tiltMax || maxTilt);

    el.addEventListener("pointermove", (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotY = (px - 0.5) * (tiltLimit * 2);
      const rotX = (0.5 - py) * (tiltLimit * 2);

      el.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(6px)`;

      const mx = `${(px * 100).toFixed(1)}%`;
      const my = `${(py * 100).toFixed(1)}%`;
      el.style.setProperty("--mx", mx);
      el.style.setProperty("--my", my);
      el.querySelectorAll(".spotlight-card").forEach((s) => {
        s.style.setProperty("--mx", mx);
        s.style.setProperty("--my", my);
      });
    });

    el.addEventListener("pointerleave", () => {
      el.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
    });
  }

  function initCursorAura() {
    const aura = $("#cursorAura");
    if (!aura || window.matchMedia("(pointer: coarse)").matches) return;
    let cx = window.innerWidth / 2;
    let cy = window.innerHeight / 2;
    let tx = cx;
    let ty = cy;

    window.addEventListener("pointermove", (e) => {
      tx = e.clientX;
      ty = e.clientY;
    });

    function tick() {
      cx += (tx - cx) * 0.1;
      cy += (ty - cy) * 0.1;
      aura.style.transform = `translate3d(${cx - 210}px, ${cy - 210}px, 0)`;
      requestAnimationFrame(tick);
    }
    tick();
  }

  // ============================================================
  // TYPEWRITER ROLE & LIVE CLOCK
  // ============================================================
  function startRoleTypewriter() {
    const roles = config.roles && config.roles.length ? config.roles : ["Developer & Creator"];
    const el = $("#typedRoleText");
    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function step() {
      const current = roles[roleIdx];
      if (!deleting) {
        charIdx++;
        el.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(step, 1900);
          return;
        }
        setTimeout(step, 62);
      } else {
        charIdx--;
        el.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(step, 320);
          return;
        }
        setTimeout(step, 34);
      }
    }
    step();
  }

  function startLiveClock() {
    const el = $("#liveClock span");
    function update() {
      try {
        el.textContent = new Intl.DateTimeFormat("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
      } catch {
        el.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      }
    }
    update();
    setInterval(update, 15000);
  }

  // ============================================================
  // PROFILE & LINKS RENDERING
  // ============================================================
  function renderProfile() {
    document.title = `${config.name} • Social Hub & QR Codes`;
    $("#profileName").textContent = config.name;
    $("#profileHandle").textContent = config.handle;
    $("#profileBio").textContent = config.bio;
    $("#profileLocation span").textContent = config.location;
    $("#profileStatus").textContent = config.status;
    $("#linksCountChip").textContent = `${config.links.length} Links`;

    const avatarEl = $("#profileAvatar");
    if (config.avatarUrl) {
      avatarEl.innerHTML = `<img src="${config.avatarUrl}" alt="${config.name}" />`;
    } else {
      avatarEl.textContent = config.initials || config.name.slice(0, 2).toUpperCase();
    }

    renderQRCode($("#heroBackQr"), getPublicUrl(), 164, { useAvatar: true });

    $("#quickDock").innerHTML = config.links
      .slice(0, 7)
      .map(
        (item) => `
      <a class="dock-item" href="${item.url}" target="_blank" rel="noopener noreferrer"
         title="${item.title}" aria-label="${item.title}" style="--brand-color: ${item.color}">
        ${ICONS[item.icon] || ICONS.globe}
      </a>`
      )
      .join("");
  }

  function syncFilterPills() {
    const present = new Set(config.links.map((l) => l.category));
    document.querySelectorAll(".filter-pill").forEach((pill) => {
      const cat = pill.dataset.category;
      pill.classList.toggle("hidden", cat !== "all" && !present.has(cat));
    });
  }

  function getFilteredLinks() {
    if (activeCategory === "all") return config.links;
    return config.links.filter((l) => l.category === activeCategory);
  }

  function renderLinks() {
    const items = getFilteredLinks();
    linksView.innerHTML = items
      .map(
        (item, idx) => `
      <article class="link-card tilt-3d spotlight-card ${item.wide ? "is-wide" : ""}"
               data-tilt-max="10"
               style="--brand-color: ${item.color}; animation-delay: ${idx * 45}ms">
        <a class="link-main" href="${item.url}" target="_blank" rel="noopener noreferrer">
          <div class="link-icon-wrap">
            ${ICONS[item.icon] || ICONS.globe}
          </div>
          <div class="link-info">
            <div class="link-title-row">
              <span class="link-title">${item.title}</span>
              ${item.badge ? `<span class="link-badge">${item.badge}</span>` : ""}
            </div>
            <p class="link-subtitle">${item.subtitle}</p>
            <p class="link-handle-tag">${item.handle}</p>
            ${item.id === "github" ? `<div id="ghStatsSlot"></div>` : ""}
          </div>
        </a>
        <div class="link-footer-bar">
          <a class="open-pill" href="${item.url}" target="_blank" rel="noopener noreferrer">
            Open ${ICONS.arrow}
          </a>
          <div class="link-actions">
            <button class="icon-btn copy-trigger" type="button" data-id="${item.id}" title="Copy link" aria-label="Copy ${item.title} link">
              ${ICONS.copy}
            </button>
            <button class="icon-btn qr-trigger" type="button" data-id="${item.id}" title="Show QR Code" aria-label="Show ${item.title} QR code">
              ${ICONS.qr}
            </button>
          </div>
        </div>
      </article>`
      )
      .join("");

    linksView.querySelectorAll(".tilt-3d").forEach((card) => attach3DTilt(card, 10));
    injectGitHubStatsBadge();
  }

  function renderQrGrid() {
    const items = getFilteredLinks();
    qrGridView.innerHTML = "";
    items.forEach((item, idx) => {
      const card = document.createElement("div");
      card.className = "qr-card glass-panel tilt-3d spotlight-card";
      card.dataset.tiltMax = "12";
      card.style.setProperty("--brand-color", item.color);
      card.style.animationDelay = `${idx * 45}ms`;
      card.innerHTML = `
        <div class="qr-card-head">
          ${ICONS[item.icon] || ICONS.globe}
          <span>${item.title}</span>
        </div>
        <div class="qr-mini-box"></div>
        <div class="qr-card-handle">${item.handle}</div>
      `;
      renderQRCode(card.querySelector(".qr-mini-box"), item.url, 132, { icon: item.icon });
      card.addEventListener("click", () => openQrModal(item));
      attach3DTilt(card, 12);
      qrGridView.appendChild(card);
    });
  }

  function renderActiveView() {
    if (activeView === "links") {
      linksView.classList.remove("hidden");
      qrGridView.classList.add("hidden");
      renderLinks();
    } else {
      linksView.classList.add("hidden");
      qrGridView.classList.remove("hidden");
      renderQrGrid();
    }
  }

  // ============================================================
  // QR MODAL & BRANDED PNG DOWNLOAD
  // ============================================================
  function openQrModal(item) {
    currentModalItem = item;
    const iconBox = $("#modalIcon");
    iconBox.style.setProperty("--brand-color", item.color || "#8b5cf6");
    iconBox.innerHTML = item.useAvatar && config.avatarUrl
      ? `<img src="${config.avatarUrl}" alt="" style="width:100%;height:100%;border-radius:12px;object-fit:cover;object-position:center 18%" />`
      : (ICONS[item.icon] || ICONS.qr);
    $("#modalTitle").textContent = item.title;
    $("#modalSubtitle").textContent = item.subtitle || "Scan with your phone camera";
    $("#modalUrl").textContent = item.url;

    renderQRCode(modalQrCanvas, item.url, 204, {
      useAvatar: Boolean(item.useAvatar),
      icon: item.icon,
    });
    qrModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeQrModal() {
    qrModal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  function openPageQrModal() {
    openQrModal({
      title: `${config.name}'s Profile`,
      subtitle: "Scan to open all links & QR codes",
      handle: config.handle,
      url: getPublicUrl(),
      color: "#8B5CF6",
      icon: "qr",
      useAvatar: true,
    });
  }

  function loadImage(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  async function downloadCurrentQr() {
    if (!currentModalItem) return;
    const canvas = modalQrCanvas.querySelector("canvas");
    const img = modalQrCanvas.querySelector(".qr-branded-wrap > img");
    const filename = `${currentModalItem.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-qr.png`;

    const exportCanvas = document.createElement("canvas");
    const pad = 44;
    const qrSize = 280;
    exportCanvas.width = qrSize + pad * 2;
    exportCanvas.height = qrSize + pad * 2 + 58;
    const ctx = exportCanvas.getContext("2d");

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);

    const source = canvas || img;
    if (source) ctx.drawImage(source, pad, pad, qrSize, qrSize);

    // Draw centered avatar or official SVG logo onto exported PNG
    const badgeSize = Math.round(qrSize * 0.24);
    const cx = exportCanvas.width / 2;
    const cy = pad + qrSize / 2;

    if (currentModalItem.useAvatar && config.avatarUrl) {
      const avatarImg = await loadImage(config.avatarUrl);
      if (avatarImg) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, badgeSize / 2 + 5, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx, cy, badgeSize / 2, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(avatarImg, cx - badgeSize / 2, cy - badgeSize / 2, badgeSize, badgeSize);
        ctx.restore();
      }
    } else if (currentModalItem.icon && ICONS[currentModalItem.icon] && currentModalItem.icon !== "qr") {
      const svgUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(getExportableSvg(currentModalItem.icon))}`;
      const logoImg = await loadImage(svgUrl);
      if (logoImg) {
        const box = badgeSize + 8;
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.roundRect(cx - box / 2, cy - box / 2, box, box, 12);
        ctx.fill();
        ctx.drawImage(logoImg, cx - badgeSize / 2, cy - badgeSize / 2, badgeSize, badgeSize);
      }
    }

    ctx.fillStyle = "#11162b";
    ctx.font = "700 19px 'Space Grotesk', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(currentModalItem.title, cx, qrSize + pad + 30);

    ctx.fillStyle = "#64748b";
    ctx.font = "600 13px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(currentModalItem.handle || config.handle, cx, qrSize + pad + 51);

    const a = document.createElement("a");
    a.download = filename;
    a.href = exportCanvas.toDataURL("image/png");
    a.click();
    showToast("Branded QR PNG downloaded!");
  }

  // ============================================================
  // QUICK MESSAGE MODAL (ZERO-BACKEND: WHATSAPP / EMAIL / WEB3FORMS)
  // ============================================================
  function openMsgModal() {
    msgModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    setTimeout(() => $("#msgSenderName")?.focus(), 80);
  }

  function closeMsgModal() {
    msgModal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  function readMsgForm() {
    const name = ($("#msgSenderName")?.value || "").trim();
    const message = ($("#msgBody")?.value || "").trim();
    if (!name || !message) {
      showToast("Please enter your name and message");
      return null;
    }
    return { name, topic: selectedMsgTopic, message };
  }

  function sendQuickWhatsApp() {
    const data = readMsgForm();
    if (!data) return;
    const rawNum = (config.contact?.whatsappNumber || "").replace(/\D/g, "");
    if (!rawNum) {
      showToast("Add your WhatsApp number in config.js first");
      return;
    }
    const text = `Hi ${config.name}! I'm ${data.name} (${data.topic}).\n\n${data.message}`;
    window.open(`https://wa.me/${rawNum}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    showToast("Opening WhatsApp...");
    closeMsgModal();
  }

  async function sendQuickEmail() {
    const data = readMsgForm();
    if (!data) return;
    const web3Key = (config.contact?.web3formsKey || "").trim();

    if (web3Key) {
      const btn = $("#sendViaEmailBtn");
      btn.disabled = true;
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: web3Key,
            subject: `[${data.topic}] Message from ${data.name}`,
            from_name: data.name,
            message: data.message,
          }),
        });
        if (res.ok) {
          showToast("Message sent to Anmol's email!");
          $("#quickMsgForm").reset();
          closeMsgModal();
          return;
        }
      } catch {} finally {
        btn.disabled = false;
      }
    }

    const email = (config.contact?.email || "").trim();
    if (!email) {
      showToast("Add your email in config.js first");
      return;
    }
    const subject = `[${data.topic}] From ${data.name}`;
    const body = `Hi ${config.name},\n\n${data.message}\n\n— ${data.name}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    showToast("Opening your email app...");
    closeMsgModal();
  }

  // ============================================================
  // APPEARANCE & EVENTS
  // ============================================================
  function applyAppearance() {
    document.body.setAttribute("data-mode", activeMode);
    document.body.setAttribute("data-accent", activeAccent);
    $("#modeLabel").textContent = activeMode === "dark" ? "Dark" : "Light";

    document.querySelectorAll("[data-accent-btn]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.accentBtn === activeAccent);
    });

    localStorage.setItem("hub_mode", activeMode);
    localStorage.setItem("hub_accent", activeAccent);
  }

  function bindEvents() {
    $("#modeToggleBtn").addEventListener("click", () => {
      activeMode = activeMode === "dark" ? "light" : "dark";
      applyAppearance();
      showToast(`Switched to ${activeMode === "dark" ? "Dark" : "Light"} Mode`);
    });

    document.querySelectorAll("[data-accent-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeAccent = btn.dataset.accentBtn;
        applyAppearance();
      });
    });

    // Corner Scene Switcher
    $("#prevSceneBtn").addEventListener("click", () => switchScene(currentSceneIndex - 1, true));
    $("#nextSceneBtn").addEventListener("click", () => switchScene(currentSceneIndex + 1, true));
    $("#sceneDots").addEventListener("click", (e) => {
      const dot = e.target.closest(".scene-dot");
      if (!dot) return;
      const idx = Number(dot.dataset.sceneIdx);
      if (idx !== currentSceneIndex) switchScene(idx, true);
    });

    // Hero Save Contact + Flip Card
    const flipper = $("#heroFlipper");
    $("#saveContactBtn").addEventListener("click", downloadVCard);
    $("#heroSaveContactBtn").addEventListener("click", downloadVCard);
    $("#flipToBackBtn").addEventListener("click", () => flipper.classList.add("is-flipped"));
    $("#flipToFrontBtn").addEventListener("click", () => flipper.classList.remove("is-flipped"));
    $("#heroCopyBtn").addEventListener("click", () => copyText(getPublicUrl(), "Profile URL copied!"));
    $("#heroQrModalBtn").addEventListener("click", openPageQrModal);

    // View Tabs
    document.querySelectorAll(".view-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        activeView = tab.dataset.view;
        document.querySelectorAll(".view-tab").forEach((t) => {
          const isActive = t === tab;
          t.classList.toggle("active", isActive);
          t.setAttribute("aria-selected", String(isActive));
        });
        renderActiveView();
      });
    });

    // Category Filters
    document.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        activeCategory = pill.dataset.category;
        document.querySelectorAll(".filter-pill").forEach((p) => {
          p.classList.toggle("active", p === pill);
        });
        renderActiveView();
      });
    });

    // Bento Card Buttons (Copy / QR)
    linksView.addEventListener("click", (e) => {
      const qrBtn = e.target.closest(".qr-trigger");
      if (qrBtn) {
        const item = config.links.find((l) => l.id === qrBtn.dataset.id);
        if (item) openQrModal(item);
        return;
      }
      const copyBtn = e.target.closest(".copy-trigger");
      if (copyBtn) {
        const item = config.links.find((l) => l.id === copyBtn.dataset.id);
        if (item) copyText(item.url, `${item.title} link copied!`);
      }
    });

    // Topbar Page QR & Share
    $("#profileQrBtn").addEventListener("click", openPageQrModal);
    $("#sharePageBtn").addEventListener("click", async () => {
      const publicUrl = getPublicUrl();
      const data = { title: `${config.name} • Links`, url: publicUrl };
      if (navigator.share) {
        try {
          await navigator.share(data);
          return;
        } catch {}
      }
      copyText(publicUrl, "Profile link copied!");
    });

    // QR Modal
    $("#closeModalBtn").addEventListener("click", closeQrModal);
    qrModal.addEventListener("click", (e) => {
      if (e.target === qrModal) closeQrModal();
    });
    $("#downloadQrBtn").addEventListener("click", downloadCurrentQr);
    $("#copyModalUrlBtn").addEventListener("click", () => {
      if (currentModalItem) copyText(currentModalItem.url, "Link copied!");
    });

    // Quick Message Modal
    $("#openMsgBtn").addEventListener("click", openMsgModal);
    $("#closeMsgModalBtn").addEventListener("click", closeMsgModal);
    msgModal.addEventListener("click", (e) => {
      if (e.target === msgModal) closeMsgModal();
    });
    $("#topicChips").addEventListener("click", (e) => {
      const chip = e.target.closest(".topic-chip");
      if (!chip) return;
      selectedMsgTopic = chip.dataset.topic;
      document.querySelectorAll(".topic-chip").forEach((c) => c.classList.toggle("active", c === chip));
    });
    $("#sendViaWhatsappBtn").addEventListener("click", sendQuickWhatsApp);
    $("#sendViaEmailBtn").addEventListener("click", sendQuickEmail);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!qrModal.classList.contains("hidden")) closeQrModal();
        if (!msgModal.classList.contains("hidden")) closeMsgModal();
      }
    });
  }

  // Register PWA Service Worker + Native 1-Tap Install Button
  function registerPWA() {
    if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }

    let deferredPrompt = null;
    const installBtn = $("#installAppBtn");
    if (!installBtn) return;

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredPrompt = e;
      installBtn.classList.remove("hidden");
    });

    installBtn.addEventListener("click", async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      deferredPrompt = null;
      installBtn.classList.add("hidden");
      if (outcome === "accepted") showToast("Installing Anmol Links app...");
    });

    window.addEventListener("appinstalled", () => {
      deferredPrompt = null;
      installBtn.classList.add("hidden");
      showToast("App installed to your home screen!");
    });
  }

  // ============================================================
  // INIT
  // ============================================================
  initLiveWallpapers();
  renderProfile();
  syncFilterPills();
  renderActiveView();
  bindEvents();
  applyAppearance();
  initCursorAura();
  startRoleTypewriter();
  startLiveClock();
  loadGitHubStats();
  registerPWA();
})();
