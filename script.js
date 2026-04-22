const data = {
  sunlight: {
    icon: "☀️", step: "Step 1 of 5", title: "Sunlight",
    desc: "Sunlight is the primary energy source for photosynthesis. Plants capture light energy using pigments found in their leaves.",
    facts: [
      "🌈 Plants absorb mostly red and blue wavelengths of light.",
      "💚 Green light is reflected — that's why plants look green.",
      "🌑 Without sunlight, photosynthesis cannot begin.",
      "⚡ Light energy is measured in photons."
    ]
  },
  absorption: {
    icon: "🍃", step: "Step 2 of 5", title: "Light Absorption",
    desc: "Chlorophyll and other pigments in the chloroplasts absorb sunlight. This happens mainly in the thylakoid membranes.",
    facts: [
      "🟢 Chlorophyll a and b are the main pigments.",
      "🔬 Chloroplasts are the organelles where this occurs.",
      "🟠 Carotenoids assist in capturing additional light wavelengths.",
      "📡 Pigments act like antennas collecting light energy."
    ]
  },
  "light-reaction": {
    icon: "⚡", step: "Step 3 of 5", title: "Light Reactions",
    desc: "Absorbed light energy is converted into ATP and NADPH. Water molecules are split, releasing oxygen as a byproduct.",
    facts: [
      "🏗️ Occurs in the thylakoid membranes.",
      "🔋 Produces ATP, NADPH, and O₂.",
      "💧 Water (H₂O) is split in a process called photolysis.",
      "🌬️ Oxygen released here is what we breathe!"
    ]
  },
  calvin: {
    icon: "🔄", step: "Step 4 of 5", title: "Calvin Cycle",
    desc: "ATP and NADPH from the light reactions convert CO₂ into glucose. This cycle does not directly require light.",
    facts: [
      "🌿 Also called the Carbon Fixation or Dark Reactions cycle.",
      "🧫 Occurs in the stroma of the chloroplast.",
      "3️⃣ 3 turns of the cycle produce 1 molecule of G3P.",
      "🔗 CO₂ is 'fixed' into organic molecules."
    ]
  },
  glucose: {
    icon: "🍬", step: "Step 5 of 5", title: "Glucose + O₂ Output",
    desc: "The end product is glucose (C₆H₁₂O₆), which the plant uses for energy, growth, and food storage. Oxygen is released.",
    facts: [
      "⚙️ Glucose is used in cellular respiration for energy.",
      "📦 Excess glucose is stored as starch.",
      "💨 Oxygen (O₂) is released as a byproduct.",
      "🧪 Overall: 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂"
    ]
  }
};

// stage map: which SVG group to show per step
const stageMap = {
  sunlight:        ["stage-roots"],
  absorption:      ["stage-roots", "stage-stem"],
  "light-reaction":["stage-roots", "stage-stem", "stage-leaves"],
  calvin:          ["stage-roots", "stage-stem", "stage-leaves", "stage-bud"],
  glucose:         ["stage-roots", "stage-stem", "stage-leaves", "stage-flower"]
};

const progressLabels = {
  sunlight:         "🌱 Roots forming — energy absorbed!",
  absorption:       "🌿 Stem growing — light captured!",
  "light-reaction": "🍃 Leaves sprouting — reactions firing!",
  calvin:           "🌼 Bud forming — cycle spinning!",
  glucose:          "🌸 Full bloom — glucose produced!"
};

const modal      = document.getElementById("modal");
const modalIcon  = document.getElementById("modalIcon");
const modalTitle = document.getElementById("modalTitle");
const modalDesc  = document.getElementById("modalDesc");
const modalFacts = document.getElementById("modalFacts");

const infoPanel  = document.getElementById("infoPanel");
const infoIcon   = document.getElementById("infoIcon");
const infoTitle  = document.getElementById("infoTitle");
const infoStep   = document.getElementById("infoStep");
const infoDesc   = document.getElementById("infoDesc");
const infoFacts  = document.getElementById("infoFacts");

const progressFill  = document.getElementById("progressFill");
const progressLabel = document.getElementById("progressLabel");
const hub           = document.querySelector(".hub");
const sunCanvas     = document.getElementById("sunCanvas");
const ctx           = sunCanvas.getContext("2d");

// resize canvas to window
function resizeCanvas() {
  sunCanvas.width  = window.innerWidth;
  sunCanvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// ── Sunlight beam animation ──
function fireSunbeams() {
  const sr = document.querySelector('.node[data-id="sunlight"]').getBoundingClientRect();
  const hr = hub.getBoundingClientRect();
  const sx = sr.left + sr.width / 2,  sy = sr.top + sr.height / 2;
  const tx = hr.left + hr.width / 2,  ty = hr.top  + hr.height / 2;
  const angles = Array.from({ length: 8 }, (_, i) => (i / 8) * Math.PI * 2);

  document.body.classList.remove("sun-flash");
  void document.body.offsetWidth;
  document.body.classList.add("sun-flash");
  setTimeout(() => document.body.classList.remove("sun-flash"), 600);

  let start = null;
  function draw(ts) {
    if (!start) start = ts;
    const p = Math.min((ts - start) / 700, 1);
    ctx.clearRect(0, 0, sunCanvas.width, sunCanvas.height);
    angles.forEach(a => {
      const len = 60 * Math.sin(p * Math.PI);
      ctx.beginPath(); ctx.moveTo(sx, sy);
      ctx.lineTo(sx + Math.cos(a) * len, sy + Math.sin(a) * len);
      ctx.strokeStyle = `rgba(249,168,37,${0.8 * Math.sin(p * Math.PI)})`;
      ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.stroke();
    });
    if (p > 0.1) {
      const bp = Math.min((p - 0.1) / 0.9, 1);
      const bx = sx + (tx - sx) * bp, by = sy + (ty - sy) * bp;
      const grad = ctx.createLinearGradient(sx, sy, bx, by);
      grad.addColorStop(0, "rgba(255,235,59,0)");
      grad.addColorStop(1, `rgba(255,255,100,${0.9 * Math.sin(p * Math.PI)})`);
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(bx, by);
      ctx.strokeStyle = grad; ctx.lineWidth = 5; ctx.stroke();
      const glow = ctx.createRadialGradient(bx, by, 0, bx, by, 18);
      glow.addColorStop(0, `rgba(255,255,150,${0.9 * Math.sin(p * Math.PI)})`);
      glow.addColorStop(1, "rgba(255,235,59,0)");
      ctx.beginPath(); ctx.arc(bx, by, 18, 0, Math.PI * 2);
      ctx.fillStyle = glow; ctx.fill();
    }
    p < 1 ? requestAnimationFrame(draw) : ctx.clearRect(0, 0, sunCanvas.width, sunCanvas.height);
  }
  requestAnimationFrame(draw);
}

// ── Light Absorption: green energy waves from node → hub ──
function fireAbsorption() {
  const nr = document.querySelector('.node[data-id="absorption"]').getBoundingClientRect();
  const hr = hub.getBoundingClientRect();
  const sx = nr.left + nr.width / 2, sy = nr.top + nr.height / 2;
  const tx = hr.left + hr.width / 2, ty = hr.top  + hr.height / 2;
  const waves = 4;
  let start = null;
  function draw(ts) {
    if (!start) start = ts;
    const elapsed = ts - start;
    ctx.clearRect(0, 0, sunCanvas.width, sunCanvas.height);
    for (let w = 0; w < waves; w++) {
      const p = Math.min(((elapsed - w * 120) / 600), 1);
      if (p <= 0) continue;
      const bx = sx + (tx - sx) * p, by = sy + (ty - sy) * p;
      const alpha = Math.sin(p * Math.PI);
      // wave circle at tip
      ctx.beginPath();
      ctx.arc(bx, by, 10 + p * 8, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(102,187,106,${alpha * 0.8})`;
      ctx.lineWidth = 2.5; ctx.stroke();
      // trail
      const grad = ctx.createLinearGradient(sx, sy, bx, by);
      grad.addColorStop(0, "rgba(102,187,106,0)");
      grad.addColorStop(1, `rgba(102,187,106,${alpha * 0.5})`);
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(bx, by);
      ctx.strokeStyle = grad; ctx.lineWidth = 3; ctx.stroke();
    }
    if (elapsed < waves * 120 + 600) requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, sunCanvas.width, sunCanvas.height);
  }
  requestAnimationFrame(draw);
}

// ── Light Reactions: electric sparks/lightning ──
function fireLightReaction() {
  const nr = document.querySelector('.node[data-id="light-reaction"]').getBoundingClientRect();
  const hr = hub.getBoundingClientRect();
  const sx = nr.left + nr.width / 2, sy = nr.top + nr.height / 2;
  const tx = hr.left + hr.width / 2, ty = hr.top  + hr.height / 2;
  let start = null;
  const bolts = 5;
  function zigzag(x1, y1, x2, y2, segs) {
    const pts = [[x1, y1]];
    for (let i = 1; i < segs; i++) {
      const t = i / segs;
      const mx = x1 + (x2 - x1) * t + (Math.random() - 0.5) * 30;
      const my = y1 + (y2 - y1) * t + (Math.random() - 0.5) * 30;
      pts.push([mx, my]);
    }
    pts.push([x2, y2]);
    return pts;
  }
  const boltPaths = Array.from({ length: bolts }, () => zigzag(sx, sy, tx, ty, 6));
  function draw(ts) {
    if (!start) start = ts;
    const p = Math.min((ts - start) / 600, 1);
    ctx.clearRect(0, 0, sunCanvas.width, sunCanvas.height);
    boltPaths.forEach((pts, bi) => {
      const delay = bi * 80;
      const bp = Math.max(0, Math.min(((ts - start - delay) / 400), 1));
      if (bp <= 0) return;
      const endIdx = Math.floor(bp * (pts.length - 1));
      ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i <= endIdx; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      const alpha = Math.sin(bp * Math.PI);
      ctx.strokeStyle = `rgba(255,235,59,${alpha})`;
      ctx.lineWidth = 2; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
      // glow
      ctx.strokeStyle = `rgba(255,255,255,${alpha * 0.4})`;
      ctx.lineWidth = 5; ctx.stroke();
    });
    // flash at hub
    if (p > 0.6) {
      const fa = Math.sin((p - 0.6) / 0.4 * Math.PI);
      const g = ctx.createRadialGradient(tx, ty, 0, tx, ty, 30);
      g.addColorStop(0, `rgba(255,255,100,${fa * 0.9})`);
      g.addColorStop(1, "rgba(255,235,59,0)");
      ctx.beginPath(); ctx.arc(tx, ty, 30, 0, Math.PI * 2);
      ctx.fillStyle = g; ctx.fill();
    }
    p < 1 ? requestAnimationFrame(draw) : ctx.clearRect(0, 0, sunCanvas.width, sunCanvas.height);
  }
  requestAnimationFrame(draw);
}

// ── Calvin Cycle: spinning orbit particles ──
function fireCalvin() {
  const hr = hub.getBoundingClientRect();
  const cx = hr.left + hr.width / 2, cy = hr.top + hr.height / 2;
  let start = null;
  const particles = Array.from({ length: 8 }, (_, i) => ({
    angle: (i / 8) * Math.PI * 2,
    radius: 55 + Math.random() * 15,
    color: `hsl(${120 + i * 15},60%,50%)`
  }));
  function draw(ts) {
    if (!start) start = ts;
    const elapsed = ts - start;
    const p = Math.min(elapsed / 1200, 1);
    ctx.clearRect(0, 0, sunCanvas.width, sunCanvas.height);
    const spin = elapsed / 1200 * Math.PI * 2;
    particles.forEach((pt, i) => {
      const a = pt.angle + spin;
      const px = cx + Math.cos(a) * pt.radius;
      const py = cy + Math.sin(a) * pt.radius;
      const alpha = Math.sin(p * Math.PI);
      // orbit trail
      ctx.beginPath();
      ctx.arc(cx, cy, pt.radius, a - 0.5, a);
      ctx.strokeStyle = `rgba(102,187,106,${alpha * 0.3})`;
      ctx.lineWidth = 2; ctx.stroke();
      // particle dot
      const g = ctx.createRadialGradient(px, py, 0, px, py, 8);
      g.addColorStop(0, `rgba(102,187,106,${alpha})`);
      g.addColorStop(1, "rgba(102,187,106,0)");
      ctx.beginPath(); ctx.arc(px, py, 8, 0, Math.PI * 2);
      ctx.fillStyle = g; ctx.fill();
    });
    // CO2 label floating in
    if (p > 0.2) {
      ctx.font = "bold 13px Segoe UI";
      ctx.fillStyle = `rgba(46,125,50,${Math.sin((p-0.2)/0.8 * Math.PI)})`;
      ctx.fillText("CO₂ → G3P", cx - 28, cy - 65);
    }
    p < 1 ? requestAnimationFrame(draw) : ctx.clearRect(0, 0, sunCanvas.width, sunCanvas.height);
  }
  requestAnimationFrame(draw);
}

// ── Glucose: sugar + oxygen bubbles float up ──
function fireGlucose() {
  const hr = hub.getBoundingClientRect();
  const cx = hr.left + hr.width / 2, cy = hr.top + hr.height / 2;
  const bubbles = Array.from({ length: 14 }, (_, i) => ({
    x: cx + (Math.random() - 0.5) * 60,
    y: cy + 20,
    r: 6 + Math.random() * 8,
    speed: 0.6 + Math.random() * 0.6,
    label: i % 3 === 0 ? "O₂" : i % 3 === 1 ? "🍬" : "",
    color: i % 3 === 0 ? "rgba(100,181,246," : "rgba(255,213,79,",
    delay: i * 60
  }));
  let start = null;
  function draw(ts) {
    if (!start) start = ts;
    const elapsed = ts - start;
    ctx.clearRect(0, 0, sunCanvas.width, sunCanvas.height);
    let anyAlive = false;
    bubbles.forEach(b => {
      const t = elapsed - b.delay;
      if (t <= 0) { anyAlive = true; return; }
      const progress = t / 1000;
      if (progress > 1.4) return;
      anyAlive = true;
      const bx = b.x + Math.sin(progress * 3) * 10;
      const by = b.y - progress * 80 * b.speed;
      const alpha = progress < 1 ? progress : Math.max(0, 1.4 - progress) / 0.4;
      ctx.beginPath(); ctx.arc(bx, by, b.r, 0, Math.PI * 2);
      ctx.strokeStyle = `${b.color}${alpha * 0.9})`;
      ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = `${b.color}${alpha * 0.25})`;
      ctx.fill();
      if (b.label) {
        ctx.font = `${b.r}px Segoe UI`;
        ctx.fillStyle = `rgba(30,80,30,${alpha})`;
        ctx.textAlign = "center";
        ctx.fillText(b.label, bx, by + b.r * 0.4);
      }
    });
    if (anyAlive) requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, sunCanvas.width, sunCanvas.height);
  }
  requestAnimationFrame(draw);
}

const animationMap = {
  sunlight:        fireSunbeams,
  absorption:      fireAbsorption,
  "light-reaction": fireLightReaction,
  calvin:          fireCalvin,
  glucose:         fireGlucose
};

let activeNode = null;

// ── Plant animation ──
function growPlant(id) {
  const stages   = stageMap[id];
  const stageNum = parseInt(document.querySelector(`.node[data-id="${id}"]`).dataset.stage);

  // reset all stages first
  document.querySelectorAll(".plant-stage").forEach(g => g.classList.remove("grown"));
  hub.classList.remove("bloomed");

  // re-grow up to this stage with stagger
  stages.forEach((sid, i) => {
    const el = document.getElementById(sid);
    if (!el) return;
    setTimeout(() => el.classList.add("grown"), i * 150);
  });

  // progress bar
  progressFill.style.width = (stageNum / 5) * 100 + "%";
  progressLabel.textContent = progressLabels[id];

  // light up progress emoji steps
  document.querySelectorAll(".ps").forEach(ps => {
    ps.classList.toggle("lit", parseInt(ps.dataset.s) <= stageNum);
  });

  // mark done nodes
  document.querySelectorAll(".node").forEach(n => {
    n.classList.toggle("done", parseInt(n.dataset.stage) < stageNum);
  });

  // bloom effect on final step
  if (id === "glucose") {
    setTimeout(() => {
      hub.classList.add("bloomed");
      spawnParticles();
    }, stages.length * 150);
  }
}

function spawnParticles() {
  const emojis = ["🌸","✨","🌼","💛","🌿","⭐"];
  const rect = hub.getBoundingClientRect();
  for (let i = 0; i < 10; i++) {
    setTimeout(() => {
      const p = document.createElement("div");
      p.className = "particle";
      p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      p.style.left = (rect.left + rect.width / 2 + (Math.random() - 0.5) * 80) + "px";
      p.style.top  = (rect.top  + rect.height / 2 + (Math.random() - 0.5) * 40) + "px";
      p.style.animationDelay = (Math.random() * 0.3) + "s";
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 1400);
    }, i * 80);
  }
}

// ── Helpers ──
function clearActive() {
  document.querySelectorAll(".node").forEach(n => n.classList.remove("active"));
  document.querySelectorAll(".flow-path").forEach(p => {
    p.classList.remove("active");
    if (p.id === "path-glucose") {
      p.setAttribute("marker-start", "url(#dot-default)");
      p.setAttribute("marker-end", "url(#arr-default)");
    }
  });
}

function triggerRipple(node) {
  node.classList.remove("ripple");
  void node.offsetWidth;
  node.classList.add("ripple");
  setTimeout(() => node.classList.remove("ripple"), 500);
}

function showInfoPanel(id) {
  const info = data[id];
  infoFacts.innerHTML   = "";
  infoIcon.textContent  = info.icon;
  infoTitle.textContent = info.title;
  infoStep.textContent  = info.step;
  infoDesc.textContent  = info.desc;

  infoPanel.classList.add("visible");
  requestAnimationFrame(() => requestAnimationFrame(() => {
    infoPanel.classList.add("show");
    infoFacts.innerHTML = info.facts.map(f => `<li>${f}</li>`).join("");
  }));
}

function hideInfoPanel() {
  infoPanel.classList.remove("show");
  setTimeout(() => infoPanel.classList.remove("visible"), 350);
}

// ── Node click ──
document.querySelectorAll(".node").forEach(node => {
  node.addEventListener("click", e => {
    const id = node.dataset.id;

    if (activeNode === node) {
      clearActive();
      hideInfoPanel();
      activeNode = null;
      return;
    }

    clearActive();
    activeNode = node;
    node.classList.add("active");
    triggerRipple(node);

    const path = document.getElementById(`path-${id}`);
    if (path) {
      path.classList.add("active");
      if (id === "glucose") {
        path.setAttribute("marker-start", "url(#dot-active)");
        path.setAttribute("marker-end", "url(#arr-active)");
      }
    }

    growPlant(id);
    if (animationMap[id]) animationMap[id]();
    showInfoPanel(id);
  });
});


document.getElementById("closeModal").addEventListener("click", () => modal.classList.remove("active"));
modal.addEventListener("click", e => { if (e.target === modal) modal.classList.remove("active"); });

document.getElementById("infoClose").addEventListener("click", () => {
  clearActive();
  hideInfoPanel();
  activeNode = null;
});
