(() => {
  "use strict";

  // Safe browser fallback no-ops when running outside the Electron desktop wrapper
  if (!window.stemDesktop) {
    window.stemDesktop = {
      isDesktop: false,
      getUsername: async () => "Player",
      shakeWindow: async () => ({ ok: false, reason: "web-browser" }),
      dropNoteFile: async () => ({ ok: false, reason: "web-browser" }),
    };
  }

  const PATHS = {
    backgrounds: "./Backgrounds/",
    images: "./Images/",
    audio: "./Audio/",
  };

  const STORAGE_KEY_SAVES = "stem_tuplets_saves_v1";
  const STORAGE_KEY_SETTINGS = "stem_tuplets_settings_v1";

  const TEXT_SPEEDS = {
    1: { label: "Slow", delay: 48, glitchDelay: 56 },
    2: { label: "Relaxed", delay: 34, glitchDelay: 40 },
    3: { label: "Normal", delay: 24, glitchDelay: 30 },
    4: { label: "Fast", delay: 12, glitchDelay: 16 },
    5: { label: "Instant", delay: 0, glitchDelay: 0 },
  };

  // ---------- DOM REFERENCES ----------
  const stage = document.getElementById("stage");
  const bgA = document.getElementById("bg-a");
  const bgB = document.getElementById("bg-b");
  const slots = {
    left: document.getElementById("slot-left"),
    center: document.getElementById("slot-center"),
    right: document.getElementById("slot-right"),
  };

  const glitchOverlay = document.getElementById("glitch-overlay");
  const glitchTextEl = document.getElementById("glitch-text");
  const eerieVignette = document.getElementById("eerie-vignette");

  const trackNameEl = document.getElementById("track-name");
  const btnMute = document.getElementById("btn-mute");
  const muteIcon = document.getElementById("mute-icon");
  const volumeSlider = document.getElementById("volume-slider");
  const btnFullscreen = document.getElementById("btn-fullscreen");
  const fullscreenIcon = document.getElementById("fullscreen-icon");
  const fullscreenLabel = document.getElementById("fullscreen-label");

  const choicesOverlay = document.getElementById("choices-overlay");
  const dialogueWrap = document.getElementById("dialogue-wrap");
  const dialogueBox = document.getElementById("dialogue-box");
  const speakerBadge = document.getElementById("speaker-badge");
  const speakerNameEl = document.getElementById("speaker-name");
  const dialogueTextEl = document.getElementById("dialogue-text");
  const nextIndicator = document.getElementById("next-indicator");

  const btnLog = document.getElementById("btn-log");
  const btnAuto = document.getElementById("btn-auto");
  const btnSkip = document.getElementById("btn-skip");
  const btnSave = document.getElementById("btn-save");
  const btnLoadIngame = document.getElementById("btn-load-ingame");
  const btnSettingsOpen = document.getElementById("btn-settings-open");
  const btnRestart = document.getElementById("btn-restart");
  const modeIndicator = document.getElementById("mode-indicator");
  const toastEl = document.getElementById("toast-notification");

  const titleOverlay = document.getElementById("title-overlay");
  const btnStart = document.getElementById("btn-start");
  const btnLoad = document.getElementById("btn-load");
  const btnSettings = document.getElementById("btn-settings");
  const btnCredits = document.getElementById("btn-credits");

  const saveloadModal = document.getElementById("saveload-modal");
  const saveloadTitle = document.getElementById("saveload-title");
  const saveloadHint = document.getElementById("saveload-hint");
  const saveSlotsGrid = document.getElementById("save-slots-grid");

  const settingsModal = document.getElementById("settings-modal");
  const creditsModal = document.getElementById("credits-modal");
  const logModal = document.getElementById("log-modal");
  const logEntries = document.getElementById("log-entries");
  const btnCloseLog = document.getElementById("btn-close-log");

  const modalVolumeSlider = document.getElementById("modal-volume-slider");
  const modalVolumePct = document.getElementById("modal-volume-pct");
  const btnModalMute = document.getElementById("btn-modal-mute");
  const textSpeedSlider = document.getElementById("text-speed-slider");
  const textSpeedLabel = document.getElementById("text-speed-label");
  const gfxButtons = document.querySelectorAll(".gfx-btn");
  const gfxQualityDesc = document.getElementById("gfx-quality-desc");
  const bgmPreviewGrid = document.getElementById("bgm-preview-grid");
  const voicePreviewGrid = document.getElementById("voice-preview-grid");

  const endOverlay = document.getElementById("end-overlay");
  const endTitle = document.getElementById("end-title");
  const endSubtitle = document.getElementById("end-subtitle");
  const btnReplay = document.getElementById("btn-replay");
  const btnEndTitle = document.getElementById("btn-end-title");

  // ---------- SCRIPT DATA ----------
  const CHARACTERS = window.CHARACTERS || {};
  const SCRIPT = window.SCRIPT || [];
  const BGM_LABELS = window.BGM_LABELS || {};
  const GAME_META = window.GAME_META || {};

  const labelIndex = new Map();
  SCRIPT.forEach((scene, idx) => {
    if (scene.id) labelIndex.set(scene.id, idx);
  });

  // ---------- PERSISTED SETTINGS ----------
  function loadSettings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_SETTINGS);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  const GFX_PRESETS = {
    low: "Performance mode — disables blur, particles, idle motion, and heavy shakes for locked 60 FPS.",
    medium: "Balanced mode — lighter blur, fewer particles, smooth animations, and crisp glitch FX.",
    high: "Full blur, floating STEM particles, idle animations, and glitch/shake effects.",
  };

  function saveSettings() {
    try {
      localStorage.setItem(
        STORAGE_KEY_SETTINGS,
        JSON.stringify({
          masterVolume: state.masterVolume,
          muted: state.muted,
          textSpeed: state.textSpeed,
          graphicsQuality: state.graphicsQuality,
        })
      );
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  const savedSettings = loadSettings();

  // ---------- GAME STATE ----------
  const state = {
    started: false,
    ended: false,
    index: -1,
    activeBgLayer: "a",
    currentBgFile: null,
    currentSprites: { left: null, center: null, right: null },
    isTyping: false,
    fullText: "",
    charCursor: 0,
    typingTimer: null,
    autoMode: false,
    skipMode: false,
    autoTimer: null,
    skipTimer: null,
    awaitingChoice: false,
    modalOpen: false,
    saveloadMode: "load",
    history: [],
    masterVolume:
      typeof savedSettings.masterVolume === "number"
        ? savedSettings.masterVolume
        : parseFloat(volumeSlider.value) || 0.78,
    muted: Boolean(savedSettings.muted),
    textSpeed:
      savedSettings.textSpeed && TEXT_SPEEDS[savedSettings.textSpeed]
        ? savedSettings.textSpeed
        : 3,
    graphicsQuality:
      savedSettings.graphicsQuality && GFX_PRESETS[savedSettings.graphicsQuality]
        ? savedSettings.graphicsQuality
        : "high",
    lastVoiceTime: 0,
    glitchTimer: null,
    eerieHold: false,
    toastTimer: null,
    menuBgmPendingGesture: false,
  };

  // ---------- HELPERS ----------
  function assetUrl(folder, filename) {
    if (!filename) return "";
    // Encode each path segment separately so nested subfolder paths (e.g. "Home/Bedroom_Day.png") stay valid
    const encodedPath = String(filename)
      .split("/")
      .map((seg) => encodeURIComponent(seg))
      .join("/");
    return folder + encodedPath;
  }

  function prettifyTrackName(filename) {
    if (!filename) return "No Track";
    if (BGM_LABELS[filename]) return BGM_LABELS[filename];
    return filename
      .replace(/\.(mp3|ogg|wav|m4a)$/i, "")
      .replace(/[_-]+/g, " ")
      .replace(/\b\w/g, (m) => m.toUpperCase());
  }

  function showToast(msg) {
    if (!toastEl) return;
    if (state.toastTimer) clearTimeout(state.toastTimer);
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    state.toastTimer = setTimeout(() => {
      toastEl.classList.add("hidden");
    }, 1800);
  }

  function resolveCharacter(speakerKey) {
    if (!speakerKey) return null;
    if (CHARACTERS[speakerKey]) return { key: speakerKey, ...CHARACTERS[speakerKey] };
    const lower = String(speakerKey).toLowerCase();
    for (const [key, data] of Object.entries(CHARACTERS)) {
      if (key.toLowerCase() === lower || (data.name && data.name.toLowerCase() === lower)) {
        return { key, ...data };
      }
    }
    return {
      key: lower,
      name: String(speakerKey),
      color: "#ff7fb8",
      voicePitch: 360,
      voiceWave: "triangle",
      voiceChirp: 0.04,
      voiceJitter: 0.09,
      voiceDuration: 0.046,
      voiceGain: 0.24,
      spritePrefix: lower,
    };
  }

  function spriteBelongsToSpeaker(filename, charObj) {
    if (!filename || !charObj) return false;
    const f = filename.toLowerCase();
    const prefixes = [];
    if (charObj.spritePrefix) {
      if (Array.isArray(charObj.spritePrefix)) prefixes.push(...charObj.spritePrefix);
      else prefixes.push(charObj.spritePrefix);
    }
    prefixes.push(charObj.key);
    return prefixes.some((p) => p && f.startsWith(p.toLowerCase()));
  }

  // ---------- WEB AUDIO API (UNDERTALE-STYLE VOICE BLIPS & SFX) ----------
  let audioCtx = null;

  function ensureAudioContext() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function unlockAudioGesture() {
    ensureAudioContext();
    if (!state.started && state.menuBgmPendingGesture) {
      state.menuBgmPendingGesture = false;
      playMenuTheme();
    }
  }
  document.addEventListener("pointerdown", unlockAudioGesture, { capture: true });
  document.addEventListener("keydown", unlockAudioGesture, { capture: true });

  function effectiveVolume() {
    return state.muted ? 0 : state.masterVolume;
  }

  function playVoiceBlip(ch, charObj, options = {}) {
    const vol = effectiveVolume();
    if (vol <= 0.001) return;
    if (!ch || !/[a-zA-Z0-9?!]/.test(ch)) return;

    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const minInterval = 0.028;
    if (!options.force && now - state.lastVoiceTime < minInterval) return;
    state.lastVoiceTime = now;

    const basePitch = options.voicePitch || (charObj && charObj.voicePitch) || 340;
    const wave = options.voiceWave || (charObj && charObj.voiceWave) || "triangle";
    const jitter = charObj && charObj.voiceJitter != null ? charObj.voiceJitter : 0.12;
    const dur = charObj && charObj.voiceDuration != null ? charObj.voiceDuration : 0.048;
    const rawGain = charObj && charObj.voiceGain != null ? charObj.voiceGain : 0.25;
    const voiceGainVal = Math.min(0.36, rawGain * vol);
    const chirp = charObj && charObj.voiceChirp != null ? charObj.voiceChirp : 0.05;
    const glitchy = Boolean(options.isGlitch || (charObj && charObj.glitchVoice));

    const charHash = ((ch.charCodeAt(0) % 9) - 4) * 0.032;
    const rand = (Math.random() * 2 - 1) * jitter;
    let freq = Math.max(68, basePitch * (1 + charHash + rand));
    if (ch === "?") freq *= 1.2;
    if (ch === "!") freq *= 1.11;

    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = glitchy ? (Math.random() > 0.42 ? "sawtooth" : "square") : wave;
    osc.frequency.setValueAtTime(freq, now);

    if (glitchy) {
      osc.frequency.setValueAtTime(freq * (0.58 + Math.random() * 1.05), now + dur * 0.42);
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(55, freq * (0.45 + Math.random() * 0.7)),
        now + dur
      );
    } else if (chirp !== 0) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(62, freq * (1 + chirp)), now + dur);
    }

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(
      wave === "square" ? 3100 : wave === "sawtooth" ? 2100 : 4400,
      now
    );

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(voiceGainVal, now + 0.0045);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0001, voiceGainVal * 0.52), now + dur * 0.55);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + dur + 0.015);

    if (glitchy) {
      const osc2 = ctx.createOscillator();
      const g2 = ctx.createGain();
      osc2.type = "sawtooth";
      osc2.frequency.setValueAtTime(freq * 1.4142, now);
      osc2.frequency.linearRampToValueAtTime(freq * 0.72, now + dur);
      g2.gain.setValueAtTime(voiceGainVal * 0.48, now);
      g2.gain.exponentialRampToValueAtTime(0.0001, now + dur * 0.95);
      osc2.connect(g2);
      g2.connect(ctx.destination);
      osc2.start(now);
      osc2.stop(now + dur + 0.015);
    }
  }

  function playVoiceSample(charKey) {
    const charObj = resolveCharacter(charKey);
    const word = "eepeep!";
    [...word].forEach((ch, idx) => {
      setTimeout(() => playVoiceBlip(ch, charObj, { force: true, isGlitch: charKey === "math" }), idx * 55);
    });
  }

  function playUiChime(pitch = 620) {
    const vol = effectiveVolume();
    if (vol <= 0.001) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(pitch * 1.32, now + 0.09);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.11 * vol, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  function playGlitchBurst(durationSec = 0.46) {
    const vol = effectiveVolume();
    if (vol <= 0.001) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const bufSize = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
    const buffer = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (i % 64 < 28 ? 1 : 0.28);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const bandpass = ctx.createBiquadFilter();
    bandpass.type = "bandpass";
    bandpass.frequency.setValueAtTime(1150, now);
    bandpass.Q.setValueAtTime(2.5, now);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.2 * vol, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);
    noise.connect(bandpass);
    bandpass.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + durationSec + 0.02);

    [185, 261.6].forEach((hz) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(hz, now);
      osc.frequency.linearRampToValueAtTime(hz * 0.8, now + durationSec);
      g.gain.setValueAtTime(0.08 * vol, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + durationSec + 0.03);
    });
  }

  // ---------- BGM CROSSFADE PLAYER ----------
  const bgm = {
    currentFile: null,
    activeAudio: null,
    fadeIntervals: new Set(),
    baseGain: 0.44,
  };

  function clearBgmFades() {
    bgm.fadeIntervals.forEach((id) => clearInterval(id));
    bgm.fadeIntervals.clear();
  }

  function targetBgmVolume() {
    return Math.max(0, Math.min(1, effectiveVolume() * bgm.baseGain));
  }

  function fadeAudio(audio, fromVol, toVol, durationMs, onDone) {
    const steps = 28;
    const stepTime = Math.max(16, durationMs / steps);
    let step = 0;
    audio.volume = Math.max(0, Math.min(1, fromVol));
    const id = setInterval(() => {
      step++;
      const val = fromVol + (toVol - fromVol) * (step / steps);
      audio.volume = Math.max(0, Math.min(1, val));
      if (step >= steps) {
        clearInterval(id);
        bgm.fadeIntervals.delete(id);
        if (onDone) onDone();
      }
    }, stepTime);
    bgm.fadeIntervals.add(id);
  }

  function syncBgmVolume() {
    if (!bgm.activeAudio) return;
    clearBgmFades();
    bgm.activeAudio.volume = targetBgmVolume();
  }

  function switchBgm(filename, options = {}) {
    if (filename === undefined) return;
    if (filename === bgm.currentFile && !(options.retry && bgm.activeAudio && bgm.activeAudio.paused)) {
      return;
    }

    clearBgmFades();
    const oldAudio = bgm.activeAudio;
    if (oldAudio && filename !== bgm.currentFile) {
      fadeAudio(oldAudio, oldAudio.volume, 0, 850, () => oldAudio.pause());
    }
    if (!filename) {
      bgm.currentFile = null;
      bgm.activeAudio = null;
      trackNameEl.textContent = "Silent";
      return;
    }

    if (filename === bgm.currentFile && bgm.activeAudio && bgm.activeAudio.paused) {
      const existing = bgm.activeAudio;
      existing
        .play()
        .then(() => {
          trackNameEl.textContent = prettifyTrackName(filename);
          state.menuBgmPendingGesture = false;
          if (bgm.activeAudio === existing) fadeAudio(existing, 0, targetBgmVolume(), 900);
        })
        .catch(() => {
          state.menuBgmPendingGesture = true;
          trackNameEl.textContent = prettifyTrackName(filename) + " (click audio)";
        });
      return;
    }

    bgm.currentFile = filename;
    trackNameEl.textContent = prettifyTrackName(filename);

    const nextAudio = new Audio(assetUrl(PATHS.audio, filename));
    nextAudio.loop = true;
    nextAudio.preload = "auto";
    nextAudio.volume = 0;
    bgm.activeAudio = nextAudio;

    nextAudio
      .play()
      .then(() => {
        state.menuBgmPendingGesture = false;
        if (bgm.activeAudio === nextAudio) fadeAudio(nextAudio, 0, targetBgmVolume(), 1050);
      })
      .catch(() => {
        if (options.isMenu) state.menuBgmPendingGesture = true;
        trackNameEl.textContent = prettifyTrackName(filename) + " (click audio)";
      });
  }

  function playMenuTheme() {
    const menuTrack = GAME_META.menuBgm || "menu_theme.mp3";
    switchBgm(menuTrack, { isMenu: true, retry: true });
  }

  // ---------- BACKGROUNDS ----------
  function setBackground(filename) {
    if (!filename) return;
    if (filename === "black" || filename === "__black__") {
      if (state.currentBgFile === "__black__") return;
      state.currentBgFile = "__black__";
      bgA.classList.remove("active");
      bgB.classList.remove("active");
      return;
    }
    if (filename === state.currentBgFile) return;
    state.currentBgFile = filename;
    const url = assetUrl(PATHS.backgrounds, filename);
    const incoming = state.activeBgLayer === "a" ? bgB : bgA;
    const outgoing = state.activeBgLayer === "a" ? bgA : bgB;

    const img = new Image();
    const swap = () => {
      incoming.style.backgroundImage = `url("${url}")`;
      incoming.classList.add("active");
      outgoing.classList.remove("active");
      state.activeBgLayer = state.activeBgLayer === "a" ? "b" : "a";
    };
    img.onload = swap;
    img.onerror = swap;
    img.src = url;
  }

  // ---------- DIRECT TRANSPARENT PNG SPRITES ----------
  function setSlotSprite(slotKey, filename) {
    const slotEl = slots[slotKey];
    if (!slotEl) return;
    const frontImg = slotEl.querySelector(".sprite-front");
    const ghostImg = slotEl.querySelector(".sprite-ghost");
    const prevFile = state.currentSprites[slotKey];

    if (!filename) {
      state.currentSprites[slotKey] = null;
      slotEl.classList.remove("visible", "speaking", "dimmed", "neutral-lit", "enter-pop", "fallen-pose");
      return;
    }
    const isFallen = /fallen|dead/i.test(filename);
    slotEl.classList.toggle("fallen-pose", isFallen);
    if (prevFile === filename) {
      slotEl.classList.add("visible");
      return;
    }

    const wasHidden = !prevFile;
    state.currentSprites[slotKey] = filename;
    const nextUrl = assetUrl(PATHS.images, filename);

    const imgPreload = new Image();
    imgPreload.onload = () => {
      if (state.currentSprites[slotKey] !== filename) return;
      if (!wasHidden && frontImg.getAttribute("src")) {
        ghostImg.src = frontImg.getAttribute("src");
        ghostImg.style.opacity = "1";
      }
      frontImg.src = nextUrl;
      if (wasHidden) {
        slotEl.classList.remove("enter-pop");
        void slotEl.offsetWidth;
        slotEl.classList.add("visible", "enter-pop");
      } else {
        slotEl.classList.add("visible");
        requestAnimationFrame(() => { ghostImg.style.opacity = "0"; });
      }
    };
    imgPreload.onerror = () => {
      if (state.currentSprites[slotKey] !== filename) return;
      frontImg.src = nextUrl;
      slotEl.classList.add("visible");
    };
    imgPreload.src = nextUrl;
  }

  function applySprites(spritesSpec, speakerChar, hopSpeaker, clearFirst = false) {
    if (clearFirst || spritesSpec === null) {
      ["left", "center", "right"].forEach((k) => setSlotSprite(k, null));
    }
    if (spritesSpec && typeof spritesSpec === "object") {
      ["left", "center", "right"].forEach((k) => {
        if (Object.prototype.hasOwnProperty.call(spritesSpec, k)) setSlotSprite(k, spritesSpec[k]);
      });
    }

    const activeSlots = ["left", "center", "right"].filter((k) => state.currentSprites[k]);
    const matchedSpeaker =
      speakerChar && activeSlots.some((k) => spriteBelongsToSpeaker(state.currentSprites[k], speakerChar));

    activeSlots.forEach((k) => {
      const slotEl = slots[k];
      slotEl.classList.remove("speaking", "dimmed", "neutral-lit", "hop");
      if (!speakerChar || !matchedSpeaker) {
        slotEl.classList.add("neutral-lit");
      } else if (spriteBelongsToSpeaker(state.currentSprites[k], speakerChar)) {
        slotEl.classList.add("speaking");
        if (hopSpeaker) {
          void slotEl.offsetWidth;
          slotEl.classList.add("hop");
        }
      } else {
        slotEl.classList.add("dimmed");
      }
    });
  }

  // ---------- GLITCH / FOURTH-WALL FX ----------
  function triggerGlitch(glitchSpec) {
    if (state.glitchTimer) {
      clearTimeout(state.glitchTimer);
      state.glitchTimer = null;
    }
    if (!glitchSpec) {
      glitchOverlay.classList.remove("active");
      stage.classList.remove("shake-mild", "shake-heavy", "glitch-rgb");
      dialogueBox.classList.remove("glitch-box");
      if (!state.eerieHold) eerieVignette.classList.remove("active");
      return;
    }

    const cfg =
      typeof glitchSpec === "object"
        ? glitchSpec
        : {
            intensity: glitchSpec === "mild" ? "mild" : "heavy",
            duration: glitchSpec === "mild" ? 500 : 1000,
            text: glitchSpec === "mild" ? "" : "JUST_MATH.EXE",
          };
    const isHeavy = cfg.intensity !== "mild";
    const duration = cfg.duration || (isHeavy ? 1000 : 500);

    if (cfg.vignette === true) state.eerieHold = true;
    if (cfg.vignette === false) state.eerieHold = false;

    eerieVignette.classList.add("active");
    glitchTextEl.textContent = cfg.text !== undefined ? cfg.text : isHeavy ? "JUST_MATH.EXE" : "";
    glitchOverlay.classList.add("active");
    dialogueBox.classList.add("glitch-box");

    stage.classList.remove("shake-mild", "shake-heavy", "glitch-rgb");
    if (state.graphicsQuality !== "low") {
      void stage.offsetWidth;
      stage.classList.add(isHeavy ? "shake-heavy" : "shake-mild");
      if (isHeavy) stage.classList.add("glitch-rgb");
    }

    playGlitchBurst(Math.min(0.7, duration / 1350));

    state.glitchTimer = setTimeout(() => {
      glitchOverlay.classList.remove("active");
      stage.classList.remove("shake-mild", "shake-heavy", "glitch-rgb");
      if (!cfg.persistBox) dialogueBox.classList.remove("glitch-box");
      if (!state.eerieHold && !cfg.keepVignette) eerieVignette.classList.remove("active");
    }, duration);
  }

  // ---------- TYPEWRITER & DIALOGUE ----------
  function clearTimers() {
    if (state.typingTimer) { clearTimeout(state.typingTimer); state.typingTimer = null; }
    if (state.autoTimer) { clearTimeout(state.autoTimer); state.autoTimer = null; }
    if (state.skipTimer) { clearTimeout(state.skipTimer); state.skipTimer = null; }
  }

  function finishTyping(scene) {
    if (state.typingTimer) { clearTimeout(state.typingTimer); state.typingTimer = null; }
    state.isTyping = false;
    state.charCursor = state.fullText.length;
    dialogueTextEl.textContent = state.fullText;

    if (scene && scene.choices && scene.choices.length > 0) {
      nextIndicator.classList.add("hidden");
      showChoices(scene.choices);
    } else {
      nextIndicator.classList.remove("hidden");
      scheduleAutoOrSkip();
    }
  }

  function typeNextChar(scene, charObj, options) {
    if (state.charCursor >= state.fullText.length) {
      finishTyping(scene);
      return;
    }
    const ch = state.fullText[state.charCursor++];
    dialogueTextEl.textContent = state.fullText.slice(0, state.charCursor);

    if (!state.skipMode) playVoiceBlip(ch, charObj, options);

    const speedCfg = TEXT_SPEEDS[state.textSpeed] || TEXT_SPEEDS[3];
    let delay = state.skipMode ? 6 : options.isGlitch ? speedCfg.glitchDelay : speedCfg.delay;
    if (!state.skipMode && speedCfg.delay > 0) {
      const pauseScale = speedCfg.delay / 24;
      if (ch === "." || ch === "!" || ch === "?") delay = Math.round(190 * pauseScale);
      else if (ch === "," || ch === ";" || ch === ":") delay = Math.round(105 * pauseScale);
      else if (ch === "—" || ch === "…") delay = Math.round(160 * pauseScale);
    }
    state.typingTimer = setTimeout(() => typeNextChar(scene, charObj, options), Math.max(1, delay));
  }

  function startTyping(scene, charObj) {
    clearTimers();
    choicesOverlay.classList.add("hidden");
    choicesOverlay.innerHTML = "";
    state.awaitingChoice = false;

    state.fullText = scene.text || "";
    state.charCursor = 0;
    state.isTyping = true;
    dialogueTextEl.textContent = "";
    nextIndicator.classList.add("hidden");

    const options = {
      voicePitch: scene.voicePitch,
      voiceWave: scene.voiceWave,
      isGlitch: Boolean(scene.glitch),
    };
    dialogueBox.classList.toggle("glitch-box", Boolean(scene.glitch));
    dialogueBox.classList.toggle("terminal-box", Boolean(scene.terminal));

    const speedCfg = TEXT_SPEEDS[state.textSpeed] || TEXT_SPEEDS[3];
    if (speedCfg.delay === 0 && !state.skipMode) {
      finishTyping(scene);
      return;
    }
    typeNextChar(scene, charObj, options);
  }

  function scheduleAutoOrSkip() {
    if (state.awaitingChoice || state.modalOpen || state.ended || !state.started) return;
    if (state.skipMode) {
      state.skipTimer = setTimeout(() => advanceScene(), 110);
      return;
    }
    if (state.autoMode) {
      const readMs = Math.max(1200, Math.min(4400, state.fullText.length * 42 + 950));
      state.autoTimer = setTimeout(() => advanceScene(), readMs);
    }
  }

  // ---------- CHOICES ----------
  function showChoices(choices) {
    if (state.skipMode) toggleSkip(false);
    if (state.autoMode) toggleAuto(false);
    state.awaitingChoice = true;
    choicesOverlay.innerHTML = "";

    choices.forEach((choice, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn" + (choice.glitch ? " glitch-choice" : "");
      btn.style.animationDelay = `${idx * 0.06}s`;
      btn.textContent = choice.label;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        playUiChime(choice.glitch ? 280 : 640);
        choicesOverlay.classList.add("hidden");
        choicesOverlay.innerHTML = "";
        state.awaitingChoice = false;
        logChoice(choice.label);
        if (choice.goto && labelIndex.has(choice.goto)) renderScene(labelIndex.get(choice.goto));
        else renderScene(state.index + 1);
      });
      choicesOverlay.appendChild(btn);
    });
    choicesOverlay.classList.remove("hidden");
  }

  // ---------- SAVE / LOAD SYSTEM (localStorage) ----------
  function readSaves() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_SAVES);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function writeSaves(list) {
    try {
      localStorage.setItem(STORAGE_KEY_SAVES, JSON.stringify(list));
      return true;
    } catch {
      return false;
    }
  }

  function saveToSlot(slotIdx) {
    if (!state.started || state.index < 0 || state.index >= SCRIPT.length) return;
    const saves = readSaves();
    const scene = SCRIPT[state.index];
    const charObj = scene.speaker ? resolveCharacter(scene.speaker) : null;
    saves[slotIdx] = {
      index: state.index,
      bg: state.currentBgFile,
      bgm: bgm.currentFile,
      sprites: { ...state.currentSprites },
      eerieHold: state.eerieHold,
      speakerName: charObj ? charObj.name : "Narrator",
      preview: (scene.text || "").slice(0, 120),
      history: state.history.slice(-80),
      timestamp: new Date().toLocaleString([], {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    writeSaves(saves);
    playUiChime(740);
    renderSaveSlots();
    showToast(`Saved to Slot ${slotIdx + 1}!`);
  }

  function loadFromSlot(slotIdx) {
    const saves = readSaves();
    const data = saves[slotIdx];
    if (!data || typeof data.index !== "number") return;

    playUiChime(680);
    closeAllModals();
    clearTimers();
    toggleAuto(false);
    toggleSkip(false);

    state.started = true;
    state.ended = false;
    state.history = Array.isArray(data.history) ? data.history.slice() : [];
    state.eerieHold = Boolean(data.eerieHold);
    state.menuBgmPendingGesture = false;

    eerieVignette.classList.toggle("active", state.eerieHold);
    titleOverlay.classList.add("hidden");
    endOverlay.classList.add("hidden");

    if (data.bg) setBackground(data.bg);
    if (data.bgm !== undefined) switchBgm(data.bgm);
    ["left", "center", "right"].forEach((k) => {
      setSlotSprite(k, (data.sprites && data.sprites[k]) || null);
    });

    renderScene(data.index);
    showToast(`Loaded Slot ${slotIdx + 1}!`);
    stage.focus();
  }

  function deleteSlot(slotIdx) {
    const saves = readSaves();
    saves[slotIdx] = null;
    writeSaves(saves);
    renderSaveSlots();
  }

  function renderSaveSlots() {
    if (!saveSlotsGrid) return;
    const saves = readSaves();
    const isSaveMode = state.saveloadMode === "save";
    saveloadTitle.textContent = isSaveMode ? "Save Game" : "Load Game";
    saveloadHint.textContent = isSaveMode
      ? "Click any slot to save your current progress."
      : "Choose a saved slot to continue your story.";
    saveSlotsGrid.innerHTML = "";

    for (let i = 0; i < 3; i++) {
      const slot = saves[i];
      const card = document.createElement("div");
      card.className = "save-slot-card" + (slot ? "" : " empty");
      card.setAttribute("role", "button");
      card.tabIndex = 0;

      const head = document.createElement("div");
      head.className = "slot-head";
      const label = document.createElement("span");
      label.textContent = `Slot ${i + 1}`;
      const time = document.createElement("span");
      time.className = "slot-time";
      time.textContent = slot ? slot.timestamp : "Empty";
      head.appendChild(label);
      head.appendChild(time);

      const preview = document.createElement("div");
      preview.className = "slot-preview";
      preview.textContent = slot
        ? `${slot.speakerName ? slot.speakerName + ": " : ""}${slot.preview}`
        : isSaveMode
        ? "Click to save here"
        : "No saved data";

      card.appendChild(head);
      card.appendChild(preview);

      if (slot) {
        const actions = document.createElement("div");
        actions.className = "slot-actions";
        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "ctrl-btn";
        delBtn.textContent = "Delete";
        delBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          deleteSlot(i);
        });
        actions.appendChild(delBtn);
        card.appendChild(actions);
      }

      const activate = () => {
        if (isSaveMode) saveToSlot(i);
        else if (slot) loadFromSlot(i);
        else showToast(`Slot ${i + 1} is empty.`);
      };
      card.addEventListener("click", activate);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate();
        }
      });

      saveSlotsGrid.appendChild(card);
    }
  }

  function openSaveLoad(mode) {
    state.saveloadMode = mode;
    renderSaveSlots();
    openModal(saveloadModal);
  }

  // ---------- MODALS ----------
  const ALL_MODALS = [saveloadModal, settingsModal, creditsModal, logModal];

  function closeAllModals() {
    ALL_MODALS.forEach((m) => m && m.classList.add("hidden"));
    state.modalOpen = false;
  }

  function openModal(modalEl) {
    if (!modalEl) return;
    closeAllModals();
    ensureAudioContext();
    playUiChime(600);
    modalEl.classList.remove("hidden");
    state.modalOpen = true;
  }

  function logLine(speakerName, speakerColor, text) {
    if (!text) return;
    state.history.push({ speakerName, speakerColor, text });
    if (state.history.length > 200) state.history.shift();
  }

  function logChoice(label) {
    state.history.push({ speakerName: "Choice", speakerColor: "#d94c8f", text: `▸ ${label}` });
  }

  function openLog() {
    if (!state.started) return;
    logEntries.innerHTML = "";
    state.history.forEach((entry) => {
      const row = document.createElement("div");
      row.className = "log-entry";
      const sp = document.createElement("div");
      sp.className = "log-speaker";
      sp.style.color = entry.speakerColor || "#d94c8f";
      sp.textContent = entry.speakerName || "Narrator";
      const tx = document.createElement("div");
      tx.className = "log-line";
      tx.textContent = entry.text;
      row.appendChild(sp);
      row.appendChild(tx);
      logEntries.appendChild(row);
    });
    openModal(logModal);
    logEntries.scrollTop = logEntries.scrollHeight;
  }

  // Populate Audio Settings preview buttons
  function buildAudioPreviews() {
    bgmPreviewGrid.innerHTML = "";
    Object.entries(BGM_LABELS).forEach(([file, label]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mini-pill-btn";
      btn.textContent = `♪ ${label}`;
      btn.addEventListener("click", () => {
        ensureAudioContext();
        switchBgm(file, { retry: true });
      });
      bgmPreviewGrid.appendChild(btn);
    });

    voicePreviewGrid.innerHTML = "";
    Object.entries(CHARACTERS).forEach(([key, data]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mini-pill-btn";
      btn.style.borderColor = data.color;
      btn.textContent = data.name;
      btn.addEventListener("click", () => {
        ensureAudioContext();
        playVoiceSample(key);
      });
      voicePreviewGrid.appendChild(btn);
    });
  }

  // ---------- RENDER SCENE ----------
  function renderScene(idx) {
    if (idx < 0 || idx >= SCRIPT.length) {
      showEnding();
      return;
    }
    const scene = SCRIPT[idx];
    state.index = idx;
    state.ended = false;
    endOverlay.classList.add("hidden");
    dialogueWrap.classList.remove("hidden");

    if (scene.background) setBackground(scene.background);
    if (Object.prototype.hasOwnProperty.call(scene, "bgm")) switchBgm(scene.bgm);

    if (scene.vignette === true) {
      state.eerieHold = true;
      eerieVignette.classList.add("active");
    } else if (scene.vignette === false) {
      state.eerieHold = false;
      eerieVignette.classList.remove("active");
    }

    const charObj = scene.speaker ? resolveCharacter(scene.speaker) : null;
    if (charObj) {
      speakerNameEl.textContent = charObj.name;
      speakerBadge.style.setProperty("--badge-bg", charObj.color || "#ff7fb8");
      speakerBadge.classList.remove("hidden");
    } else {
      speakerBadge.classList.add("hidden");
    }

    applySprites(scene.sprites, charObj, Boolean(scene.hop), Boolean(scene.clearSprites));

    if (scene.glitch) {
      triggerGlitch(scene.glitch);
    } else {
      glitchOverlay.classList.remove("active");
      stage.classList.remove("shake-mild", "shake-heavy", "glitch-rgb");
    }

    logLine(charObj ? charObj.name : "Narrator", charObj ? charObj.color : "#765a6e", scene.text);
    startTyping(scene, charObj);
  }

  function advanceScene() {
    if (!state.started || state.ended || state.modalOpen || state.awaitingChoice) return;
    const currentScene = SCRIPT[state.index];
    if (state.isTyping) { finishTyping(currentScene); return; }
    if (currentScene && currentScene.end) { showEnding(currentScene.end); return; }
    playUiChime(540);
    if (currentScene && currentScene.next && labelIndex.has(currentScene.next)) {
      renderScene(labelIndex.get(currentScene.next));
    } else {
      renderScene(state.index + 1);
    }
  }

  function showEnding(meta) {
    clearTimers();
    toggleAuto(false);
    toggleSkip(false);
    state.ended = true;
    endTitle.textContent =
      (meta && meta.title) || "Chapter 1 Complete — To Be Continued in Chapter 2...";
    endSubtitle.textContent =
      (meta && meta.subtitle) || "Thank you for playing The Quintessential STEM-tuplets!";
    endOverlay.classList.remove("hidden");
  }

  // ---------- FULLSCREEN ----------
  function syncFullscreenUi() {
    const isFs = Boolean(document.fullscreenElement);
    btnFullscreen.classList.toggle("active", isFs);
    fullscreenIcon.textContent = isFs ? "✕" : "⛶";
    fullscreenLabel.textContent = isFs ? "Exit" : "Fullscreen";
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
    else document.exitFullscreen().catch(() => {});
  }

  document.addEventListener("fullscreenchange", syncFullscreenUi);

  // ---------- AUDIO, TEXT SPEED & MODE CONTROLS ----------
  function syncVolumeUi() {
    volumeSlider.value = String(state.masterVolume);
    modalVolumeSlider.value = String(state.masterVolume);
    modalVolumePct.textContent = `${Math.round(state.masterVolume * 100)}%`;
    const isMuted = state.muted || state.masterVolume === 0;
    muteIcon.textContent = isMuted ? "🔇" : "🔊";
    btnModalMute.textContent = isMuted ? "Unmute" : "Mute";
    syncBgmVolume();
    saveSettings();
  }

  function syncTextSpeedUi() {
    const cfg = TEXT_SPEEDS[state.textSpeed] || TEXT_SPEEDS[3];
    if (textSpeedSlider) textSpeedSlider.value = String(state.textSpeed);
    if (textSpeedLabel) textSpeedLabel.textContent = cfg.label;
    saveSettings();
  }

  function syncGraphicsQualityUi() {
    const q = GFX_PRESETS[state.graphicsQuality] ? state.graphicsQuality : "high";
    state.graphicsQuality = q;
    document.body.classList.remove("gfx-low", "gfx-medium", "gfx-high");
    document.body.classList.add(`gfx-${q}`);
    gfxButtons.forEach((btn) => {
      const active = btn.dataset.gfx === q;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-checked", active ? "true" : "false");
    });
    if (gfxQualityDesc) gfxQualityDesc.textContent = GFX_PRESETS[q];
    saveSettings();
  }

  function updateModeIndicator() {
    if (state.skipMode) {
      modeIndicator.textContent = "SKIP ▸▸";
      modeIndicator.classList.remove("hidden");
    } else if (state.autoMode) {
      modeIndicator.textContent = "AUTO ▸";
      modeIndicator.classList.remove("hidden");
    } else {
      modeIndicator.classList.add("hidden");
    }
  }

  function toggleAuto(force) {
    const next = typeof force === "boolean" ? force : !state.autoMode;
    state.autoMode = next;
    btnAuto.classList.toggle("active", next);
    if (next && state.skipMode) toggleSkip(false);
    updateModeIndicator();
    if (next && !state.isTyping && !state.awaitingChoice) scheduleAutoOrSkip();
    else if (!next && state.autoTimer) { clearTimeout(state.autoTimer); state.autoTimer = null; }
  }

  function toggleSkip(force) {
    const next = typeof force === "boolean" ? force : !state.skipMode;
    state.skipMode = next;
    btnSkip.classList.toggle("active", next);
    if (next && state.autoMode) toggleAuto(false);
    updateModeIndicator();
    if (next && !state.isTyping && !state.awaitingChoice) scheduleAutoOrSkip();
    else if (!next && state.skipTimer) { clearTimeout(state.skipTimer); state.skipTimer = null; }
  }

  function toggleMute() {
    state.muted = !state.muted;
    syncVolumeUi();
  }

  function startGameAt(sceneIndex = 0) {
    const ctx = ensureAudioContext();
    if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
    playUiChime(660);

    closeAllModals();
    state.started = true;
    state.ended = false;
    state.menuBgmPendingGesture = false;
    state.history = [];
    state.eerieHold = false;
    eerieVignette.classList.remove("active");
    titleOverlay.classList.add("hidden");
    endOverlay.classList.add("hidden");

    ["left", "center", "right"].forEach((k) => setSlotSprite(k, null));
    renderScene(sceneIndex);
    stage.focus();
  }

  function backToTitle() {
    clearTimers();
    closeAllModals();
    toggleAuto(false);
    toggleSkip(false);
    state.started = false;
    state.ended = false;
    state.awaitingChoice = false;
    state.eerieHold = false;
    eerieVignette.classList.remove("active");
    choicesOverlay.classList.add("hidden");
    dialogueWrap.classList.add("hidden");
    endOverlay.classList.add("hidden");
    titleOverlay.classList.remove("hidden");
    ["left", "center", "right"].forEach((k) => setSlotSprite(k, null));
    if (GAME_META.titleBackground) setBackground(GAME_META.titleBackground);
    playMenuTheme();
  }

  // ---------- EVENTS ----------
  btnStart.addEventListener("click", (e) => { e.stopPropagation(); startGameAt(0); });
  btnLoad.addEventListener("click", (e) => { e.stopPropagation(); openSaveLoad("load"); });
  btnSettings.addEventListener("click", (e) => { e.stopPropagation(); openModal(settingsModal); });
  btnCredits.addEventListener("click", (e) => { e.stopPropagation(); openModal(creditsModal); });

  document.querySelectorAll(".modal-close").forEach((btn) => {
    btn.addEventListener("click", closeAllModals);
  });

  ALL_MODALS.forEach((modal) => {
    if (!modal) return;
    modal.addEventListener("click", (e) => {
      e.stopPropagation();
      if (e.target === modal) closeAllModals();
    });
  });

  btnReplay.addEventListener("click", (e) => { e.stopPropagation(); startGameAt(0); });
  btnEndTitle.addEventListener("click", (e) => { e.stopPropagation(); backToTitle(); });

  btnMute.addEventListener("click", (e) => { e.stopPropagation(); ensureAudioContext(); toggleMute(); });
  btnModalMute.addEventListener("click", () => { ensureAudioContext(); toggleMute(); });
  btnFullscreen.addEventListener("click", (e) => { e.stopPropagation(); toggleFullscreen(); });

  const onVolumeChange = (val) => {
    ensureAudioContext();
    state.masterVolume = parseFloat(val);
    if (state.masterVolume > 0 && state.muted) state.muted = false;
    syncVolumeUi();
  };
  volumeSlider.addEventListener("input", (e) => { e.stopPropagation(); onVolumeChange(volumeSlider.value); });
  modalVolumeSlider.addEventListener("input", (e) => { e.stopPropagation(); onVolumeChange(modalVolumeSlider.value); });

  if (textSpeedSlider) {
    textSpeedSlider.addEventListener("input", (e) => {
      e.stopPropagation();
      state.textSpeed = parseInt(textSpeedSlider.value, 10) || 3;
      syncTextSpeedUi();
    });
  }

  gfxButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const nextGfx = btn.dataset.gfx;
      if (!GFX_PRESETS[nextGfx]) return;
      playUiChime(nextGfx === "high" ? 720 : nextGfx === "medium" ? 600 : 480);
      state.graphicsQuality = nextGfx;
      syncGraphicsQualityUi();
    });
  });

  document.getElementById("hud-top").addEventListener("click", (e) => e.stopPropagation());
  document.querySelector(".dialogue-controls").addEventListener("click", (e) => e.stopPropagation());

  btnLog.addEventListener("click", openLog);
  btnCloseLog.addEventListener("click", closeAllModals);
  btnAuto.addEventListener("click", () => toggleAuto());
  btnSkip.addEventListener("click", () => toggleSkip());
  btnSave.addEventListener("click", () => openSaveLoad("save"));
  btnLoadIngame.addEventListener("click", () => openSaveLoad("load"));
  btnSettingsOpen.addEventListener("click", () => openModal(settingsModal));
  btnRestart.addEventListener("click", backToTitle);
  nextIndicator.addEventListener("click", (e) => { e.stopPropagation(); advanceScene(); });

  stage.addEventListener("click", () => {
    ensureAudioContext();
    if (!state.started || state.ended || state.modalOpen || state.awaitingChoice) return;
    if (state.skipMode) { toggleSkip(false); return; }
    advanceScene();
  });

  document.addEventListener("keydown", (e) => {
    ensureAudioContext();
    if (e.key === "Escape" && state.modalOpen) { closeAllModals(); return; }
    if (e.key === "m" || e.key === "M") { toggleMute(); return; }
    if (e.key === "f" || e.key === "F") { toggleFullscreen(); return; }
    if (!state.started) {
      if ((e.key === "Enter" || e.key === " ") && !state.modalOpen) {
        e.preventDefault();
        startGameAt(0);
      }
      return;
    }
    if (e.key === "l" || e.key === "L") { state.modalOpen ? closeAllModals() : openLog(); return; }
    if (state.modalOpen || state.ended) return;
    if (e.key === "a" || e.key === "A") { toggleAuto(); return; }
    if (e.key === "s" || e.key === "S") { toggleSkip(); return; }
    if ((e.key === " " || e.key === "Enter") && !state.awaitingChoice) {
      e.preventDefault();
      advanceScene();
    }
  });

  let ctrlSkipping = false;
  document.addEventListener("keydown", (e) => {
    if (e.key === "Control" && state.started && !state.awaitingChoice && !state.modalOpen && !ctrlSkipping) {
      ctrlSkipping = true;
      toggleSkip(true);
    }
  });
  document.addEventListener("keyup", (e) => {
    if (e.key === "Control" && ctrlSkipping) {
      ctrlSkipping = false;
      toggleSkip(false);
    }
  });

  // ---------- INIT ----------
  const initialBg = GAME_META.titleBackground || (SCRIPT[0] && SCRIPT[0].background);
  if (initialBg) setBackground(initialBg);
  buildAudioPreviews();
  syncVolumeUi();
  syncTextSpeedUi();
  syncGraphicsQualityUi();
  syncFullscreenUi();
  playMenuTheme();
})();
