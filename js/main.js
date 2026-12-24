/* =========================================================
   ENGINE 9 TRANSISI UNIK, DAFTAR ISI INTERAKTIF, PENGALAMAN,
   VIDEO PLAYER + AUTO-DUCK BGM, HYBRID AUDIO & RAF PARALLAX
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const slides = Array.from(document.querySelectorAll(".slide"));
  const taskbarTabs = document.getElementById("taskbar-tabs");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const btnStart = document.getElementById("btn-start");
  const btnBgmToggle = document.getElementById("btn-bgm-toggle");
  const bgmLabel = document.getElementById("bgm-label");

  // 9 gaya transisi berbeda — tiap slide punya karakter gerak unik
  const SLIDE_TRANSITIONS = [
    "iris",      // 0: Cover
    "fold",      // 1: Daftar Isi (Lembaran indeks turun membuka)
    "glide",     // 2: Halo (Polaroid glide)
    "slice",     // 3: Skills (Diagonal S-curve slice)
    "clipboard", // 4: Pengalaman (Papan klip meluncur masuk miring lalu lurus)
    "split",     // 5: Prestasi (Split doors)
    "mosaic",    // 6: Karya (Stage unfold)
    "ripple",    // 7: Video Proyek (Aero ripple lens)
    "unroll"     // 8: Kontak (Gingham unroll)
  ];

  const TRANSITION_DURATION = 800;
  let currentSlide = 0;
  let isTransitioning = false;
  let activeVideoEl = null;

  /* =========================================================
     1. HYBRID AUDIO ENGINE (FILE MP3 + WEB AUDIO SYNTH FALLBACK)
     ========================================================= */
  class RetroAudioEngine {
    constructor(audioConfig) {
      this.config = audioConfig;
      this.ctx = null;
      this.bgm = new Audio(audioConfig.bgm);
      this.bgm.loop = true;
      this.bgm.volume = 0;
      this.bgmPlaying = false;
      this.bgmTargetVolume = 0.34;
      this.fadeTimer = null;
      this.lastHoverAt = 0;

      this.sfxStatus = {};
      this.sfxFiles = {};

      Object.entries(audioConfig.sfx).forEach(([key, path]) => {
        const audio = new Audio(path);
        audio.preload = "auto";
        this.sfxStatus[key] = "loading";
        audio.addEventListener("canplaythrough", () => {
          this.sfxStatus[key] = "ready";
        }, { once: true });
        audio.addEventListener("error", () => {
          this.sfxStatus[key] = "fallback";
        }, { once: true });
        this.sfxFiles[key] = path;
      });
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
    }

    startBGM() {
      this.ensureContext();
      if (this.bgmPlaying) return;

      this.bgm.volume = 0;
      const playPromise = this.bgm.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            this.bgmPlaying = true;
            this.fadeVolume(this.bgmTargetVolume, 900);
            updateBgmUI(true);
          })
          .catch(() => {
            this.bgmPlaying = false;
            updateBgmUI(false);
          });
      }
    }

    stopBGM() {
      if (!this.bgmPlaying) return;
      this.fadeVolume(0, 320, () => {
        this.bgm.pause();
        this.bgmPlaying = false;
        updateBgmUI(false);
      });
    }

    duckBGM(isDucked) {
      if (!this.bgmPlaying) return;
      this.fadeVolume(isDucked ? 0.05 : this.bgmTargetVolume, 350);
    }

    toggleBGM() {
      if (this.bgmPlaying) this.stopBGM();
      else this.startBGM();
    }

    fadeVolume(target, durationMs, onDone) {
      clearInterval(this.fadeTimer);
      const startVol = this.bgm.volume;
      const steps = 20;
      const stepTime = durationMs / steps;
      let step = 0;

      this.fadeTimer = setInterval(() => {
        step++;
        const ratio = Math.min(step / steps, 1);
        this.bgm.volume = Math.max(0, Math.min(1, startVol + (target - startVol) * ratio));
        if (ratio >= 1) {
          clearInterval(this.fadeTimer);
          if (onDone) onDone();
        }
      }, stepTime);
    }

    playSFX(key) {
      if (key === "hover") {
        const now = performance.now();
        if (now - this.lastHoverAt < 95) return;
        this.lastHoverAt = now;
      }

      this.ensureContext();

      if (this.sfxStatus[key] === "ready") {
        const instance = new Audio(this.sfxFiles[key]);
        instance.volume = key === "hover" ? 0.22 : 0.45;
        instance.play().catch(() => this.playSynthFallback(key));
        return;
      }

      this.playSynthFallback(key);
    }

    playSynthFallback(key) {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;

      const tone = (freqStart, freqEnd, dur, type = "sine", vol = 0.12, delay = 0) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freqStart, now + delay);
        if (freqEnd !== freqStart) {
          osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + delay + dur);
        }
        gain.gain.setValueAtTime(0.001, now + delay);
        gain.gain.linearRampToValueAtTime(vol, now + delay + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + delay + dur);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + delay);
        osc.stop(now + delay + dur + 0.02);
      };

      switch (key) {
        case "start":
          tone(523.25, 523.25, 0.16, "triangle", 0.16, 0);
          tone(659.25, 659.25, 0.16, "triangle", 0.16, 0.08);
          tone(783.99, 783.99, 0.18, "triangle", 0.16, 0.16);
          tone(1046.5, 1046.5, 0.36, "sine", 0.18, 0.24);
          break;
        case "transition":
          tone(280, 620, 0.16, "sine", 0.09, 0);
          tone(620, 390, 0.2, "triangle", 0.07, 0.11);
          break;
        case "click":
          tone(680, 420, 0.07, "triangle", 0.11, 0);
          break;
        case "hover":
          tone(860, 1040, 0.045, "sine", 0.045, 0);
          break;
        case "pop":
        case "jump":
          tone(360, 880, 0.11, "sine", 0.13, 0);
          break;
        case "open":
        case "video":
          tone(587.33, 880, 0.14, "triangle", 0.12, 0);
          tone(880, 1174.66, 0.18, "sine", 0.12, 0.07);
          break;
        case "copy":
          tone(783.99, 783.99, 0.1, "sine", 0.13, 0);
          tone(1174.66, 1174.66, 0.24, "triangle", 0.15, 0.08);
          break;
      }
    }
  }

  const audioEngine = new RetroAudioEngine(PORTFOLIO_DATA.audio);

  function updateBgmUI(isPlaying) {
    btnBgmToggle.classList.toggle("is-playing", isPlaying);
    bgmLabel.textContent = isPlaying ? "BGM ON" : "BGM OFF";
  }
  updateBgmUI(false);

  btnBgmToggle.addEventListener("click", () => {
    audioEngine.playSFX("click");
    audioEngine.toggleBGM();
  });

  /* =========================================================
     2. INTERACTIVE SPARKLE BURST CANVAS
     ========================================================= */
  const canvas = document.getElementById("sparkle-canvas");
  const ctx2d = canvas.getContext("2d");
  let particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  function burstSparkles(x, y, count = 16) {
    const palette = ["#ffef1a", "#ff79b8", "#55d654", "#63c5ff", "#ffffff"];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const speed = 2.6 + Math.random() * 4.4;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        size: 4 + Math.random() * 5,
        color: palette[i % palette.length],
        life: 1,
        decay: 0.02 + Math.random() * 0.015,
        rot: Math.random() * Math.PI
      });
    }
  }

  function renderParticles() {
    ctx2d.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.96;
      p.vy = p.vy * 0.96 + 0.14;
      p.rot += 0.12;
      p.life -= p.decay;

      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }

      ctx2d.save();
      ctx2d.globalAlpha = p.life;
      ctx2d.translate(p.x, p.y);
      ctx2d.rotate(p.rot);
      ctx2d.fillStyle = p.color;
      ctx2d.strokeStyle = "#111";
      ctx2d.lineWidth = 1.2;

      const s = p.size * p.life;
      ctx2d.beginPath();
      ctx2d.moveTo(0, -s);
      ctx2d.lineTo(s * 0.35, -s * 0.35);
      ctx2d.lineTo(s, 0);
      ctx2d.lineTo(s * 0.35, s * 0.35);
      ctx2d.lineTo(0, s);
      ctx2d.lineTo(-s * 0.35, s * 0.35);
      ctx2d.lineTo(-s, 0);
      ctx2d.lineTo(-s * 0.35, -s * 0.35);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.stroke();
      ctx2d.restore();
    }
    requestAnimationFrame(renderParticles);
  }
  requestAnimationFrame(renderParticles);

  /* =========================================================
     3. SMART IMAGE FALLBACK & LIGHTBOX
     ========================================================= */
  function attachFallback(img, labelPath) {
    img.addEventListener("error", () => {
      const parent = img.parentElement;
      if (!parent || parent.querySelector(".missing-asset-box")) return;

      img.style.display = "none";
      const box = document.createElement("div");
      box.className = "missing-asset-box";
      box.innerHTML = `
        <strong>ISI FILE FOTO</strong>
        <code>${labelPath}</code>
      `;
      parent.appendChild(box);
    });
  }

  document.querySelectorAll("img[data-fallback]").forEach((img) => {
    attachFallback(img, img.dataset.fallback);
  });

  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbTitle = document.getElementById("lightbox-title");
  const lbCat = document.getElementById("lightbox-category");
  const lbDesc = document.getElementById("lightbox-desc");
  const lbClose = document.getElementById("lightbox-close");

  function openLightbox(item) {
    audioEngine.playSFX("open");
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbImg.parentElement.classList.toggle("is-exp-photo", item.category === "DOKUMENTASI PENGALAMAN");
    lbTitle.textContent = item.title;
    lbCat.textContent = item.category || "PREVIEW.EXE";
    lbDesc.textContent = item.desc || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    if (!lightbox.classList.contains("open")) return;
    audioEngine.playSFX("click");
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }

  lbClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  /* =========================================================
     4. RENDER DAFTAR ISI INTERAKTIF (SLIDE 2)
     ========================================================= */
  const tocList = document.getElementById("toc-list");
  PORTFOLIO_DATA.toc.forEach((entry, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "toc-item-btn";
    btn.style.setProperty("--ti", idx);
    btn.innerHTML = `
      <span class="toc-num">${entry.num}</span>
      <span class="toc-item-label">${entry.label}</span>
      <span class="toc-item-tag">${entry.tag}</span>
      <span class="toc-item-arrow" aria-hidden="true">➜</span>
    `;

    btn.addEventListener("mouseenter", () => audioEngine.playSFX("hover"));
    btn.addEventListener("click", (e) => {
      burstSparkles(e.clientX, e.clientY, 14);
      audioEngine.playSFX("jump");
      goToSlide(entry.target);
    });

    tocList.appendChild(btn);
  });

  /* =========================================================
     5. RENDER TOOLS (SLIDE 4)
     ========================================================= */
  const toolsContainer = document.getElementById("tools-container");
  PORTFOLIO_DATA.tools.forEach((tool, idx) => {
    const shell = document.createElement("div");
    shell.className = "tool-card-shell";
    shell.style.setProperty("--idx", idx);

    const card = document.createElement("div");
    card.className = "tool-card";
    card.style.setProperty("--tilt", tool.tilt);

    const starsHtml = Array.from({ length: 5 }, (_, sIdx) =>
      `<span class="${sIdx < tool.stars ? "star-on" : "star-off"}">★</span>`
    ).join("");

    card.innerHTML = `
      <span class="tool-pill">${tool.name}</span>
      <div class="tool-icon-box" style="background:${tool.bg}">
        <img src="${tool.icon}" alt="${tool.name}" />
      </div>
      <div class="tool-stars" aria-label="${tool.stars} dari 5 bintang">${starsHtml}</div>
    `;

    const toolImg = card.querySelector("img");
    toolImg.addEventListener("error", () => {
      toolImg.remove();
      card.querySelector(".tool-icon-box").textContent = tool.short;
    });

    card.addEventListener("mouseenter", () => audioEngine.playSFX("hover"));
    card.addEventListener("click", (e) => {
      audioEngine.playSFX("pop");
      burstSparkles(e.clientX, e.clientY, 12);
      card.classList.remove("is-popped");
      void card.offsetWidth;
      card.classList.add("is-popped");
    });

    shell.appendChild(card);
    toolsContainer.appendChild(shell);
  });

  /* =========================================================
     6. RENDER PENGALAMAN (SLIDE 5)
     ========================================================= */
  const expPhotos = document.getElementById("exp-photos");
  PORTFOLIO_DATA.experience.photos.forEach((photo) => {
    const shot = document.createElement("div");
    shot.className = "polaroid-shot";
    shot.innerHTML = `<img src="${photo.src}" alt="${photo.title}" />`;
    attachFallback(shot.querySelector("img"), photo.src);

    shot.addEventListener("mouseenter", () => audioEngine.playSFX("hover"));
    shot.addEventListener("click", () => {
      openLightbox({
        title: photo.title,
        category: "DOKUMENTASI PENGALAMAN",
        desc: photo.desc,
        src: photo.src
      });
    });

    expPhotos.appendChild(shot);
  });

  const expNotes = document.getElementById("exp-notes");
  PORTFOLIO_DATA.experience.notes.forEach((note, idx) => {
    const card = document.createElement("article");
    card.className = "notebook-card anim-item";
    card.style.setProperty("--d", idx + 2);
    card.style.setProperty("--ntilt", note.tilt);

    const pointsHtml = note.points.map((pt) => `<li>${pt}</li>`).join("");
    card.innerHTML = `
      <span class="note-pin" style="--pin:${note.pinColor}" aria-hidden="true"></span>
      <h3 class="note-heading">${note.title}</h3>
      <ul class="note-list">${pointsHtml}</ul>
    `;

    card.addEventListener("mouseenter", () => audioEngine.playSFX("hover"));
    expNotes.appendChild(card);
  });

  /* =========================================================
     7. RENDER PRESTASI (SLIDE 6)
     ========================================================= */
  const achList = document.getElementById("achievement-list");
  PORTFOLIO_DATA.achievements.forEach((item, index) => {
    const li = document.createElement("li");
    li.style.setProperty("--i", index);
    const title = document.createElement("strong");
    const description = document.createElement("span");
    title.textContent = item.title;
    description.textContent = item.desc;
    li.append(title, description);
    li.addEventListener("mouseenter", () => audioEngine.playSFX("hover"));
    achList.appendChild(li);
  });

  /* =========================================================
     8. RENDER KARYA & KREASI (SLIDE 7)
     ========================================================= */
  const postersGrid = document.getElementById("posters-grid");
  const creativeGrid = document.getElementById("creative-grid");

  function createWorkCard(work, orderIndex) {
    const card = document.createElement("div");
    card.className = `work-card ${work.layout || ""}`.trim();
    card.style.setProperty("--w", orderIndex);
    card.innerHTML = `
      <img src="${work.src}" alt="${work.title}" />
      <div class="work-card-caption">${work.title}</div>
    `;
    attachFallback(card.querySelector("img"), work.src);
    card.addEventListener("mouseenter", () => audioEngine.playSFX("hover"));
    card.addEventListener("click", () => openLightbox(work));
    return card;
  }

  PORTFOLIO_DATA.posters.forEach((work, i) => {
    postersGrid.appendChild(createWorkCard(work, i));
  });

  PORTFOLIO_DATA.creatives.forEach((work, i) => {
    creativeGrid.appendChild(createWorkCard(work, i + 2));
  });

  /* =========================================================
     9. RENDER VIDEO PROYEK (SLIDE 8 — RETRO OS PLAYER)
     ========================================================= */
  const videoStageTitle = document.getElementById("video-stage-title");
  const videoStageBody = document.getElementById("video-stage-body");
  const videoStageCaption = document.getElementById("video-stage-caption");
  const videoCardsWrap = document.getElementById("video-cards");
  let selectedVideoIdx = 0;

  function stopActiveVideo() {
    if (activeVideoEl) {
      activeVideoEl.pause();
      activeVideoEl = null;
      audioEngine.duckBGM(false);
    }
  }

  function renderVideoStage(index) {
    stopActiveVideo();
    const project = PORTFOLIO_DATA.videoProjects[index];
    if (!project) return;

    selectedVideoIdx = index;
    videoStageTitle.textContent = project.fileName;
    videoStageCaption.textContent = `${project.pill} — ${project.title}`;

    const btnText = project.videoSrc
      ? "▶ Putar Video"
      : project.externalUrl
        ? "▶ Tonton Proyek"
        : "▶ Lihat Pratinjau";

    videoStageBody.innerHTML = `
      <img src="${project.thumb}" alt="${project.title}" />
      <div class="video-play-overlay">
        <button id="btn-play-video" class="aero-play-btn" type="button">${btnText}</button>
        <div class="video-overlay-title">${project.title}</div>
      </div>
    `;

    attachFallback(videoStageBody.querySelector("img"), project.thumb);

    const playBtn = document.getElementById("btn-play-video");
    playBtn.addEventListener("mouseenter", () => audioEngine.playSFX("hover"));
    playBtn.addEventListener("click", (e) => {
      burstSparkles(e.clientX, e.clientY, 14);
      audioEngine.playSFX("video");

      if (project.videoSrc) {
        videoStageBody.innerHTML = `
          <video controls autoplay playsinline poster="${project.thumb}">
            <source src="${project.videoSrc}" type="video/mp4" />
          </video>
        `;
        activeVideoEl = videoStageBody.querySelector("video");
        audioEngine.duckBGM(true);
        activeVideoEl.addEventListener("ended", () => audioEngine.duckBGM(false));
        activeVideoEl.addEventListener("pause", () => audioEngine.duckBGM(false));
        activeVideoEl.addEventListener("play", () => audioEngine.duckBGM(true));
      } else if (project.externalUrl) {
        window.open(project.externalUrl, "_blank", "noopener,noreferrer");
      } else {
        openLightbox({
          title: project.title,
          category: `VIDEO PROYEK • ${project.pill}`,
          desc: project.shortDesc,
          src: project.thumb
        });
      }
    });

    // Update status kartu terpilih
    videoCardsWrap.querySelectorAll(".video-os-card").forEach((c, idx) => {
      c.classList.toggle("is-selected", idx === index);
    });
  }

  PORTFOLIO_DATA.videoProjects.forEach((proj, idx) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = `video-os-card anim-item ${idx === 0 ? "is-selected" : ""}`;
    card.style.setProperty("--d", idx + 2);

    card.innerHTML = `
      <div class="vc-bar">
        <span class="vc-pill theme-${proj.pillTheme}">${proj.pill}</span>
      </div>
      <div class="vc-body">
        <div class="vc-top">
          <span class="vc-stat">${proj.stat}</span>
          <div class="vc-text">
            <strong>${proj.title}</strong>
            <span>${proj.shortDesc}</span>
          </div>
        </div>
        <div class="vc-progress">
          <div class="vc-progress-fill" style="--pct:${proj.stat}"></div>
        </div>
      </div>
    `;

    card.addEventListener("mouseenter", () => audioEngine.playSFX("hover"));
    card.addEventListener("click", (e) => {
      burstSparkles(e.clientX, e.clientY, 10);
      audioEngine.playSFX("pop");
      renderVideoStage(idx);
    });

    videoCardsWrap.appendChild(card);
  });

  renderVideoStage(0);

  /* =========================================================
     10. TASKBAR & DUAL-SLIDE TRANSITION ENGINE (9 SLIDES)
     ========================================================= */
  slides.forEach((slide, idx) => {
    const tab = document.createElement("button");
    tab.type = "button";
    tab.className = `taskbar-tab ${idx === 0 ? "active" : ""}`;
    const num = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;
    tab.innerHTML = `${num} <span>${slide.dataset.title}</span>`;
    tab.addEventListener("click", () => {
      audioEngine.playSFX("click");
      goToSlide(idx);
    });
    taskbarTabs.appendChild(tab);
  });

  const tabs = Array.from(document.querySelectorAll(".taskbar-tab"));

  function goToSlide(targetIdx, skipTransitionSfx = false) {
    if (isTransitioning || targetIdx === currentSlide) return;
    if (targetIdx < 0) targetIdx = slides.length - 1;
    if (targetIdx >= slides.length) targetIdx = 0;

    // Hentikan video & kembalikan volume BGM jika meninggalkan halaman Video
    if (currentSlide === 7) stopActiveVideo();

    isTransitioning = true;
    if (!skipTransitionSfx) audioEngine.playSFX("transition");

    const outgoing = slides[currentSlide];
    const incoming = slides[targetIdx];
    const transMode = SLIDE_TRANSITIONS[targetIdx] || "glide";

    tabs[currentSlide].classList.remove("active");
    tabs[targetIdx].classList.add("active");
    tabs[targetIdx].scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });

    incoming.scrollTop = 0;

    outgoing.dataset.trans = transMode;
    incoming.dataset.trans = transMode;

    outgoing.classList.remove("active");
    outgoing.classList.add("is-leaving");

    incoming.classList.add("active", "is-entering");

    setTimeout(() => {
      outgoing.classList.remove("is-leaving");
      incoming.classList.remove("is-entering");
      delete outgoing.dataset.trans;
      delete incoming.dataset.trans;

      currentSlide = targetIdx;
      isTransitioning = false;
    }, TRANSITION_DURATION);
  }

  // Tombol START: nyalain BGM fade-in + sfx-start + letupan sparkle + masuk Daftar Isi (Slide 1)
  btnStart.addEventListener("click", () => {
    const rect = btnStart.getBoundingClientRect();
    burstSparkles(rect.left + rect.width / 2, rect.top + rect.height / 2, 22);
    audioEngine.playSFX("start");
    audioEngine.startBGM();
    goToSlide(1, true);
  });

  btnPrev.addEventListener("click", () => {
    audioEngine.playSFX("click");
    goToSlide(currentSlide - 1);
  });

  btnNext.addEventListener("click", () => {
    audioEngine.playSFX("click");
    goToSlide(currentSlide + 1);
  });

  // Semua tombol navigasi panah di dalam tiap halaman
  document.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.addEventListener("mouseenter", () => audioEngine.playSFX("hover"));
    btn.addEventListener("click", (e) => {
      burstSparkles(e.clientX, e.clientY, 10);
      audioEngine.playSFX("click");
      const target = btn.dataset.nav;
      if (target === "prev") goToSlide(currentSlide - 1);
      else if (target === "next") goToSlide(currentSlide + 1);
      else goToSlide(Number(target));
    });
  });

  // Navigasi Keyboard
  document.addEventListener("keydown", (e) => {
    if (lightbox.classList.contains("open")) {
      if (e.key === "Escape") closeLightbox();
      return;
    }
    if (e.key === "ArrowRight") goToSlide(currentSlide + 1);
    if (e.key === "ArrowLeft") goToSlide(currentSlide - 1);
  });

  // Navigasi Swipe di HP
  let touchStartX = 0;
  let touchFromTaskbar = false;
  document.addEventListener("touchstart", (e) => {
    touchFromTaskbar = Boolean(e.target.closest("#taskbar"));
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  document.addEventListener("touchend", (e) => {
    if (touchFromTaskbar || lightbox.classList.contains("open")) return;
    const diff = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diff) > 65) {
      if (diff < 0) goToSlide(currentSlide + 1);
      else goToSlide(currentSlide - 1);
    }
  }, { passive: true });

  /* =========================================================
     11. SMOOTH INERTIAL PARALLAX (RAF LERP CURVE)
     ========================================================= */
  let pointerTargetX = 0;
  let pointerTargetY = 0;
  let pointerCurrX = 0;
  let pointerCurrY = 0;

  document.addEventListener("mousemove", (e) => {
    pointerTargetX = (e.clientX / window.innerWidth - 0.5) * 2;
    pointerTargetY = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  document.addEventListener("mouseleave", () => {
    pointerTargetX = 0;
    pointerTargetY = 0;
  });

  function renderParallaxLoop() {
    pointerCurrX += (pointerTargetX - pointerCurrX) * 0.075;
    pointerCurrY += (pointerTargetY - pointerCurrY) * 0.075;

    const activeSlide = slides[currentSlide];
    if (activeSlide && window.innerWidth > 900) {
      const layers = activeSlide.querySelectorAll(".parallax-layer");
      layers.forEach((layer) => {
        const depth = Number(layer.dataset.depth) || 10;
        const tx = (pointerCurrX * depth).toFixed(2);
        const ty = (pointerCurrY * depth * 0.75).toFixed(2);
        layer.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      });
    }

    requestAnimationFrame(renderParallaxLoop);
  }
  requestAnimationFrame(renderParallaxLoop);

  /* =========================================================
     12. COPY EMAIL TOAST + SFX + SPARKLE (SLIDE 9)
     ========================================================= */
  const copyBtn = document.getElementById("copy-email-btn");
  const toast = document.getElementById("toast");
  let toastTimer = null;

  document.querySelectorAll(".contact-pill").forEach((pill) => {
    pill.addEventListener("mouseenter", () => audioEngine.playSFX("hover"));
  });

  copyBtn.addEventListener("click", async (e) => {
    const email = copyBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const temp = document.createElement("textarea");
      temp.value = email;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      temp.remove();
    }

    audioEngine.playSFX("copy");
    burstSparkles(e.clientX, e.clientY, 18);

    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  });
});