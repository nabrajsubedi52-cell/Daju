/* =========================================================
   BIRTHDAY WEBSITE — MAIN SCRIPT
   Edit the CONFIG object below to personalize everything.
========================================================= */

const CONFIG = {
  brotherName: "Butki",
  letter: `Happy Birthday to you Sanu🎂!

 You are one of the most beautiful parts of my life, my favourite smile, my sweetest happiness, and my little reason to smile every day. 🥹💕 I may not always find the perfect words to express how special you are to me, but I hope you always know how much you mean to me.

May your every dream come true, your days be filled with endless happiness, and your smile never fade. Keep shining, keep smiling, and keep being the adorable Butki you are. 🦋✨

Thank you for making my world a little more beautiful just by being in it.

Happy Birthday, Mine Butki! ❤️🫶

Lots of love, today and always. 💗♾️`,
  candleCount: 3,
};

/* ---------- helper: run once DOM is ready ---------- */
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("brother-name").innerHTML =
    `Happy Birthday, <span>${CONFIG.brotherName}!</span>`;

  setupStartOverlay();
  setupBalloons();
  setupCandles();
  setupGalleryLightbox();
  setupTypewriter();
  setupWishWall();
});

/* =========================================================
   START OVERLAY + MUSIC KICKOFF
========================================================= */
function setupStartOverlay() {
  const overlay = document.getElementById("start-overlay");
  const startBtn = document.getElementById("start-btn");
  const site = document.getElementById("site");

  startBtn.addEventListener("click", () => {
    overlay.style.transition = "opacity 0.6s ease";
    overlay.style.opacity = "0";
    setTimeout(() => (overlay.style.display = "none"), 600);

    site.style.display = "block";
    document.getElementById("music-toggle").style.display = "flex";

    launchConfetti(120);
    startMusic();
  });
}

/* =========================================================
   MUSIC — plays real mp3 if present, else synthesized tune
========================================================= */
let audioCtx = null;
let isPlaying = false;
let synthStop = null;

function startMusic() {
  const audioEl = document.getElementById("bg-music");
  const toggleBtn = document.getElementById("music-toggle");

  audioEl.volume = 0.7;
  audioEl
    .play()
    .then(() => {
      isPlaying = true;
      toggleBtn.classList.add("spin");
      toggleBtn.textContent = "🔊";
    })
    .catch(() => {
      // No real mp3 found / autoplay blocked -> synthesize a tune
      playSynthTune();
      isPlaying = true;
      toggleBtn.classList.add("spin");
      toggleBtn.textContent = "🔊";
    });

  toggleBtn.addEventListener("click", () => {
    if (isPlaying) {
      audioEl.pause();
      stopSynthTune();
      isPlaying = false;
      toggleBtn.classList.remove("spin");
      toggleBtn.textContent = "🔇";
    } else {
      audioEl
        .play()
        .then(() => {
          toggleBtn.textContent = "🔊";
        })
        .catch(() => playSynthTune());
      isPlaying = true;
      toggleBtn.classList.add("spin");
      toggleBtn.textContent = "🔊";
    }
  });
}

/* ---- Happy Birthday tune synthesized with Web Audio API ---- */
function playSynthTune() {
  audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
  const notes = [
    ["C4", 0.5], ["C4", 0.25], ["D4", 0.75], ["C4", 0.75], ["F4", 0.75], ["E4", 1.5],
    ["C4", 0.5], ["C4", 0.25], ["D4", 0.75], ["C4", 0.75], ["G4", 0.75], ["F4", 1.5],
    ["C4", 0.5], ["C4", 0.25], ["C5", 0.75], ["A4", 0.75], ["F4", 0.75], ["E4", 0.75], ["D4", 1.5],
    ["A#4", 0.5], ["A#4", 0.25], ["A4", 0.75], ["F4", 0.75], ["G4", 0.75], ["F4", 1.5],
  ];
  const freqMap = { C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, "A#4": 466.16, C5: 523.25 };

  let time = audioCtx.currentTime + 0.1;
  const nodes = [];
  notes.forEach(([note, dur]) => {
    const freq = freqMap[note];
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(0.25, time + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + dur * 0.5);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(time);
    osc.stop(time + dur * 0.5 + 0.05);
    nodes.push(osc);
    time += dur * 0.5;
  });

  const totalDuration = (time - audioCtx.currentTime) * 1000;
  synthStop = setTimeout(() => {
    if (isPlaying) playSynthTune(); // loop
  }, totalDuration);
}

function stopSynthTune() {
  if (synthStop) clearTimeout(synthStop);
  if (audioCtx) {
    audioCtx.close();
    audioCtx = null;
  }
}

/* =========================================================
   BALLOONS (ambient, continuous)
========================================================= */
function setupBalloons() {
  const container = document.getElementById("balloon-container");
  const colors = ["#ff6fa5", "#6f8fff", "#ffd166", "#06d6a0", "#ef476f", "#9b5de5"];

  function spawnBalloon() {
    const balloon = document.createElement("div");
    balloon.className = "balloon";
    balloon.style.left = Math.random() * 96 + "vw";
    balloon.style.background = colors[Math.floor(Math.random() * colors.length)];
    const duration = 9 + Math.random() * 8;
    balloon.style.animationDuration = duration + "s";
    container.appendChild(balloon);
    setTimeout(() => balloon.remove(), duration * 1000);
  }

  for (let i = 0; i < 6; i++) {
    setTimeout(spawnBalloon, i * 1200);
  }
  setInterval(spawnBalloon, 2200);
}

/* =========================================================
   CONFETTI (burst effect)
========================================================= */
function launchConfetti(count = 80) {
  const container = document.getElementById("confetti-container");
  const colors = ["#ff6fa5", "#6f8fff", "#ffd166", "#06d6a0", "#ef476f", "#9b5de5", "#fff"];

  for (let i = 0; i < count; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = 2.5 + Math.random() * 3 + "s";
    piece.style.animationDelay = Math.random() * 1.5 + "s";
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    piece.style.borderRadius = Math.random() > 0.5 ? "50%" : "0";
    container.appendChild(piece);
    setTimeout(() => piece.remove(), 7000);
  }
}

/* =========================================================
   CANDLES — click flame to blow it out
========================================================= */
function setupCandles() {
  const flames = document.querySelectorAll(".flame");
  const message = document.getElementById("cake-message");
  let blownCount = 0;

  flames.forEach((flame) => {
    flame.addEventListener("click", () => {
      if (flame.classList.contains("out")) return;
      flame.classList.add("out");
      blownCount++;
      if (blownCount === flames.length) {
        message.textContent = "🎉 Yay! Your wish will come true! 🎉";
        launchConfetti(150);
      } else {
        message.textContent = `${flames.length - blownCount} candle(s) left...`;
      }
    });
  });
}

/* =========================================================
   GALLERY LIGHTBOX
========================================================= */
function setupGalleryLightbox() {
  const cards = document.querySelectorAll(".photo-card");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      if (card.classList.contains("no-photo")) return; // nothing to zoom
      const img = card.querySelector("img");
      lightboxImg.src = img.src;
      lightboxCaption.textContent = card.dataset.caption || "";
      lightbox.classList.add("active");
    });
  });

  function closeLightbox() {
    lightbox.classList.remove("active");
    lightboxImg.src = "";
  }

  closeBtn.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
}

/* =========================================================
   TYPEWRITER EFFECT FOR THE LETTER
========================================================= */
function setupTypewriter() {
  const target = document.getElementById("letter-text");
  const text = CONFIG.letter;
  let i = 0;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && i === 0) {
          typeNext();
          observer.disconnect();
        }
      });
    },
    { threshold: 0.3 }
  );
  observer.observe(target);

  function typeNext() {
    if (i <= text.length) {
      target.textContent = text.slice(0, i);
      i++;
      setTimeout(typeNext, 18);
    }
  }
}

/* =========================================================
   WISH WALL (persisted with localStorage)
========================================================= */
function setupWishWall() {
  const input = document.getElementById("wish-input");
  const btn = document.getElementById("wish-btn");
  const wall = document.getElementById("wish-wall");
  const STORAGE_KEY = "birthdayWishes";

  function loadWishes() {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    saved.forEach((wish) => renderWish(wish, false));
  }

  function renderWish(text, animate = true) {
    const chip = document.createElement("div");
    chip.className = "wish-chip";
    chip.textContent = "💫 " + text;
    if (!animate) chip.style.animation = "none";
    wall.appendChild(chip);
  }

  function saveWish(text) {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    saved.push(text);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  }

  function addWish() {
    const value = input.value.trim();
    if (!value) return;
    renderWish(value);
    saveWish(value);
    input.value = "";
    launchConfetti(30);
  }

  btn.addEventListener("click", addWish);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addWish();
  });

  loadWishes();
}
