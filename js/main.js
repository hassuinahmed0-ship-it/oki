const CONFIG = {
  loadingDuration: 10000,
  photoDuration: 4500,
  maxPhotos: 29,
  photoPrefix: "images/photos/photo",
  photoExt: ".jpg.jpeg",
 catImages: ["images/cats/cat1.png.jpeg", "images/cats/cat2.png.jpeg", "images/cats/cat3.png.jpeg"],
  catPositions: [
    { top: "12%", left: "8%", "--r": "-15deg" },
    { top: "15%", right: "8%", "--r": "15deg" },
    { bottom: "18%", left: "12%", "--r": "10deg" },
    { bottom: "22%", right: "10%", "--r": "-12deg" },
    { top: "42%", left: "50%", "--r": "5deg" }
  ]
};

let photos = [];
let photoIndex = 0;
let threatIndex = 0;
let finalIndex = 0;

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function initStars() {
  const canvas = document.getElementById("starfield");
  const ctx = canvas.getContext("2d");
  let stars = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    stars = Array.from({ length: 120 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      a: Math.random(),
      sp: Math.random() * 0.02 + 0.005
    }));
  }

  resize();
  window.addEventListener("resize", resize);

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      s.a += s.sp;
      const flicker = (Math.sin(s.a) + 1) / 2;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${0.2 + flicker * 0.8})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }

  draw();
}

async function loadPhotos() {
  photos = [];
  for (let i = 1; i <= CONFIG.maxPhotos; i++) {
    const src = `${CONFIG.photoPrefix}${i}${CONFIG.photoExt}`;
    const ok = await new Promise(resolve => {
      const img = new Image();
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = src;
    });
    if (ok) photos.push(src);
    else if (i > 1) break;
  }

  if (photos.length === 0) {
    for (let i = 1; i <= 5; i++) {
      photos.push(`https://picsum.photos/seed/koki${i}/600/800`);
    }
  }
}

function setupMemBg() {
  const bg = document.getElementById("mem-bg");
  const img = document.createElement("img");
  img.src = "images/bg.jpg.jpeg";
  img.className = "bg-img";
  bg.innerHTML = "";
  bg.appendChild(img);
}

function startMemories() {
  showScreen("memories");
  setupMemBg();
  AudioMgr.play("memories", false);
  photoIndex = 0;
  buildDots();
  showPhoto(0);
}

function buildDots() {
  const dots = document.getElementById("photo-dots");
  dots.innerHTML = photos.map((_, i) => `<span data-i="${i}"></span>`).join("");
}

function showPhoto(i) {
  photoIndex = i % photos.length;
  const frame = document.getElementById("photo-frame");
  const img = document.getElementById("memory-img");
  const cap = document.getElementById("photo-cap");
  const captions = getCaptions();

  frame.style.animation = "none";
  void frame.offsetWidth;
  frame.style.animation = "photo-in .7s ease";

  img.src = photos[photoIndex];
  cap.textContent = captions[photoIndex % captions.length];

  document.querySelectorAll(".photo-dots span").forEach((d, j) => {
    d.classList.toggle("on", j === photoIndex);
  });

  clearTimeout(showPhoto._t);
  showPhoto._t = setTimeout(() => {
    if (photoIndex + 1 >= photos.length) {
      AudioMgr.stop("memories");
      setTimeout(startFinal, 800);
    } else {
      showPhoto(photoIndex + 1);
    }
  }, CONFIG.photoDuration);
}

function setupFinalBg() {
  const bg = document.getElementById("final-bg");
  const img = document.createElement("img");
  img.src = "images/bg.jpg.jpeg";
  bg.innerHTML = "";
  bg.appendChild(img);
}

function updateFinalStack() {
  const front = document.getElementById("final-front");
  const left  = document.getElementById("final-left");
  const right = document.getElementById("final-right");

  if (photos[finalIndex])     front.src = photos[finalIndex];
  left.src = photos[finalIndex > 0 ? finalIndex - 1 : photos.length - 1];
  if (photos[finalIndex + 1]) right.src = photos[finalIndex + 1];
}

function startFinal() {
  showScreen("final");
  setupFinalBg();
  AudioMgr.play("final", false);
  finalIndex = 0;
  updateFinalStack();
  clearInterval(startFinal._iv);
  startFinal._iv = setInterval(() => {
    finalIndex++;
    if (finalIndex >= photos.length) {
      clearInterval(startFinal._iv);
      launchConfetti();
      return;
    }
    updateFinalStack();
  }, CONFIG.photoDuration);
}

function launchConfetti() {
  const zone = document.getElementById("confetti-zone");
  const colors = ["#ffd700", "#ff6b9d", "#4ade80", "#a78bfa", "#fff"];

  for (let i = 0; i < 60; i++) {
    const p = document.createElement("div");
    p.className = "confetti-piece";
    p.style.cssText = `
      left:${Math.random() * 100}%;
      width:${6 + Math.random() * 8}px;
      height:${6 + Math.random() * 8}px;
      background:${colors[i % colors.length]};
      border-radius:${Math.random() > 0.5 ? "50%" : "2px"};
      animation-duration:${2 + Math.random() * 3}s;
      animation-delay:${Math.random() * 2}s;
    `;
    zone.appendChild(p);
    setTimeout(() => p.remove(), 6000);
  }
}

function showThreat() {
  showScreen("threats");
  const threats = getThreats();
  const t = threats[threatIndex % threats.length];
  document.getElementById("threat-en").textContent = t.en;
  document.getElementById("threat-tr").textContent = t.tr;

  const sound = threatIndex % 2 === 0 ? "threat1" : "threat2";
  AudioMgr.play(sound);
  spawnCat();
  threatIndex++;
}

function spawnCat() {
  const zone = document.getElementById("cat-zone");
  zone.innerHTML = "";
  const pos = CONFIG.catPositions[threatIndex % CONFIG.catPositions.length];
  const el = document.createElement("img");
  el.className = "cat-emoji";
  el.src = CONFIG.catImages[threatIndex % CONFIG.catImages.length];
  el.alt = "cat";
  Object.assign(el.style, pos);
  if (pos["--r"]) el.style.setProperty("--r", pos["--r"]);
  zone.appendChild(el);
}

function onTimerEnd() {
  const overlay = document.getElementById("blur-overlay");
  overlay.classList.add("show");
  AudioMgr.play("timeout");
  setTimeout(() => overlay.classList.remove("show"), 3000);
}
function spawnGirlWithHearts(x, y) {
  const girlImgs = ["images/girlpic/girl1", "images/girlpic/girl3"];
  const ext = ".jpeg";
  const img = document.createElement("img");
  img.className = "girl-sticker";
  img.src = girlImgs[Math.floor(Math.random() * girlImgs.length)] + ext;
  img.style.left = (x - 45) + "px";
  img.style.top  = (y - 45) + "px";
  document.body.appendChild(img);

  // قلوب
  const hearts = ["❤️","💖","💕","💗","💓"];
  for (let i = 0; i < 8; i++) {
    const h = document.createElement("div");
    h.className = "heart-particle";
    h.textContent = hearts[i % hearts.length];
    const angle = (i / 8) * Math.PI * 2;
    const dist = 60 + Math.random() * 50;
    h.style.setProperty("--tx", Math.cos(angle) * dist + "px");
    h.style.setProperty("--ty", Math.sin(angle) * dist + "px");
    h.style.left = (x - 10) + "px";
    h.style.top  = (y - 10) + "px";
    h.style.animationDelay = (Math.random() * 0.2) + "s";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1500);
  }

  setTimeout(() => img.classList.add("fade-out"), 2000);
  setTimeout(() => img.remove(), 3000);
}

function bindGirlTap() {
  ["memories", "final"].forEach(id => {
    document.getElementById(id).addEventListener("click", e => {
      spawnGirlWithHearts(e.clientX, e.clientY);
    });
  });
}

function bindEvents() {
  document.getElementById("lang-toggle").onclick = () => {
    setLang(currentLang === "en" ? "tr" : "en");
  };

  document.getElementById("tap-start").onclick = () => {
    AudioMgr.unlock();
    showScreen("loading");
    AudioMgr.play("loading");
    setTimeout(() => {
      AudioMgr.stop("loading");
      showScreen("timer");
      Timer.start(onTimerEnd);
    }, CONFIG.loadingDuration);
  };

  document.getElementById("btn-start").onclick = () => {
    Timer.stop();
    startMemories();
  };

  document.getElementById("btn-start-2").onclick = () => {
    startMemories();
  };

  document.getElementById("btn-dont").onclick = () => {
    Timer.stop();
    showThreat();
  };

  document.getElementById("btn-dont-2").onclick = () => {
    showThreat();
  };

  document.addEventListener("contextmenu", e => {
    if (
      document.getElementById("memories").classList.contains("active") ||
      document.getElementById("final").classList.contains("active")
    ) {
      e.preventDefault();
    }
  });
}

async function init() {
  initStars();
  setLang(currentLang);
  bindEvents();
  bindGirlTap();   // ← السطر الجديد
  await loadPhotos();
}

init();