const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// UI Elements
const overlay = document.getElementById('overlay');
const overlayTitle = document.getElementById('overlay-title');
const overlayDesc = document.getElementById('overlay-desc');
const overlayBtn = document.getElementById('overlay-btn');
const levelSubtitle = document.getElementById('level-subtitle');
const goalStatus = document.getElementById('goal-status');
const integrityStatus = document.getElementById('integrity-status');

// Game State Object
const gameState = {
  currentLevel: 1,
  isPlaying: false,
  integrity: 100,
  marblesSaved: 0,
  totalMarbles: 1,
  time: 0,
  draggingThimble: null,
  dragStartY: 0,
  dragStartValue: 0,
  keys: {},
  terraces: [],
  bridges: [],
  thimbles: [],
  barriers: [],
  branchKnots: [],
  marbles: [],
  goals: [],
  particles: []
};

// Level Configurations
const LEVELS = {
  1: {
    subtitle: "Level 1: Guided Starter — Single Micrometer Calibration",
    title: "Level 1: Guided Starter Stage",
    desc: "Practice calibrating a single narrow bridge using the Brass Micrometer Thimble. Drag the thimble up/down (or use Q/E keys) to match the bridge height between the left and right bonsai terraces.",
    totalMarbles: 1,
    setup: () => {
      gameState.terraces = [
        { x: 40, y: 210, w: 250, h: 26, slope: 0.04, label: "Upper Moss Terrace" },
        { x: 540, y: 260, w: 360, h: 26, slope: 0.03, label: "Zen Basin Terrace" }
      ];

      gameState.thimbles = [
        { id: 0, x: 415, y: 445, value: 0.25, min: 0.0, max: 1.0, label: "THIMBLE A [Q/E]", targetHint: 0.52 }
      ];

      gameState.bridges = [
        {
          id: 0,
          thimbleId: 0,
          x: 292,
          w: 246,
          h: 14,
          minY: 160,
          maxY: 360,
          y: 210,
          targetY: 242
        }
      ];

      gameState.barriers = [];
      gameState.branchKnots = [];

      gameState.goals = [
        { x: 855, y: 245, r: 22 }
      ];

      gameState.marbles = [
        createMarble(85, 180, 1.35, 0, "#e2e8f0")
      ];
    }
  },

  2: {
    subtitle: "Level 2: Multi-Node Terraces, Phase Barriers & Branch Knots",
    title: "Level 2: Cycling Barriers & Branch Knots",
    desc: "Calibrate two micrometer bridges while timing the Red/Amber/Cyan phase barriers. Watch out for overgrowing branch knots—click/tap pulsing knots to prune them before they block your bridge!",
    totalMarbles: 1,
    setup: () => {
      gameState.terraces = [
        { x: 30, y: 150, w: 200, h: 24, slope: 0.05, label: "High Ridge" },
        { x: 410, y: 225, w: 170, h: 24, slope: 0.04, label: "Central Node" },
        { x: 750, y: 310, w: 180, h: 24, slope: 0.03, label: "Sanctuary" }
      ];

      gameState.thimbles = [
        { id: 0, x: 320, y: 455, value: 0.2, min: 0, max: 1, label: "THIMBLE A [Q/E]" },
        { id: 1, x: 665, y: 455, value: 0.8, min: 0, max: 1, label: "THIMBLE B [A/D]" }
      ];

      gameState.bridges = [
        { id: 0, thimbleId: 0, x: 232, w: 176, h: 14, minY: 120, maxY: 310, y: 160 },
        { id: 1, thimbleId: 1, x: 582, w: 166, h: 14, minY: 190, maxY: 380, y: 330 }
      ];

      gameState.barriers = [
        { x: 495, y: 155, w: 14, h: 70, cycleOffset: 0, cycleSpeed: 0.014, phase: 'cyan' }
      ];

      gameState.branchKnots = [
        { x: 320, y: 245, baseR: 12, maxR: 46, r: 14, growSpeed: 0.045, pruningFlash: 0 },
        { x: 665, y: 215, baseR: 12, maxR: 44, r: 16, growSpeed: 0.04, pruningFlash: 0 }
      ];

      gameState.goals = [
        { x: 895, y: 295, r: 22 }
      ];

      gameState.marbles = [
        createMarble(70, 120, 1.45, 0, "#38bdf8")
      ];
    }
  },

  3: {
    subtitle: "Level 3: Expert Multi-Marble & Tri-Micrometer Synchronization",
    title: "Level 3: Expert Precision Challenge",
    desc: "Simultaneous multi-marble control! Synchronize 3 independent micrometer arrays, navigate rapid Red/Amber/Cyan barrier arrays, and prune aggressively expanding branch knots to guide BOTH marbles home.",
    totalMarbles: 2,
    setup: () => {
      gameState.terraces = [
        { x: 20, y: 130, w: 155, h: 22, slope: 0.05, label: "North Peak" },
        { x: 20, y: 330, w: 155, h: 22, slope: 0.04, label: "South Valley" },
        { x: 335, y: 220, w: 130, h: 22, slope: 0.04, label: "Junction Alpha" },
        { x: 625, y: 185, w: 125, h: 22, slope: 0.04, label: "Upper Span" },
        { x: 625, y: 335, w: 125, h: 22, slope: 0.04, label: "Lower Span" },
        { x: 865, y: 260, w: 80, h: 24, slope: 0.0, label: "Master Core" }
      ];

      gameState.thimbles = [
        { id: 0, x: 255, y: 465, value: 0.5, min: 0, max: 1, label: "ARRAY 1 [Q/E]" },
        { id: 1, x: 545, y: 465, value: 0.35, min: 0, max: 1, label: "ARRAY 2 [A/D]" },
        { id: 2, x: 805, y: 465, value: 0.65, min: 0, max: 1, label: "ARRAY 3 [Z/C]" }
      ];

      gameState.bridges = [
        { id: 0, thimbleId: 0, x: 177, w: 156, h: 13, minY: 115, maxY: 355, y: 220 },
        { id: 1, thimbleId: 1, x: 467, w: 156, h: 13, minY: 155, maxY: 365, y: 220 },
        { id: 2, thimbleId: 2, x: 752, w: 112, h: 13, minY: 165, maxY: 355, y: 260 }
      ];

      gameState.barriers = [
        { x: 398, y: 150, w: 13, h: 70, cycleOffset: 0, cycleSpeed: 0.019, phase: 'cyan' },
        { x: 685, y: 115, w: 13, h: 70, cycleOffset: 2.1, cycleSpeed: 0.021, phase: 'amber' },
        { x: 685, y: 265, w: 13, h: 70, cycleOffset: 4.2, cycleSpeed: 0.021, phase: 'red' }
      ];

      gameState.branchKnots = [
        { x: 255, y: 235, baseR: 12, maxR: 48, r: 15, growSpeed: 0.06, pruningFlash: 0 },
        { x: 545, y: 150, baseR: 12, maxR: 45, r: 14, growSpeed: 0.055, pruningFlash: 0 },
        { x: 545, y: 315, baseR: 12, maxR: 45, r: 14, growSpeed: 0.055, pruningFlash: 0 },
        { x: 805, y: 255, baseR: 11, maxR: 40, r: 12, growSpeed: 0.065, pruningFlash: 0 }
      ];

      gameState.goals = [
        { x: 905, y: 244, r: 22 }
      ];

      gameState.marbles = [
        createMarble(55, 100, 1.38, 0, "#38bdf8"),
        createMarble(45, 300, 1.28, 120, "#f472b6")
      ];
    }
  }
};

function createMarble(x, y, baseSpeed, spawnDelay, color) {
  return {
    startX: x,
    startY: y,
    x: x,
    y: y,
    vx: baseSpeed,
    vy: 0,
    baseSpeed: baseSpeed,
    r: 10,
    color: color,
    spawnDelay: spawnDelay,
    active: spawnDelay === 0,
    finished: false,
    trail: []
  };
}

function selectLevel(lvl) {
  gameState.currentLevel = lvl;
  document.querySelectorAll('.level-btns button').forEach(btn => btn.classList.remove('active'));
  document.getElementById(`btn-lvl-${lvl}`).classList.add('active');

  const cfg = LEVELS[lvl];
  levelSubtitle.textContent = cfg.subtitle;
  overlayTitle.textContent = cfg.title;
  overlayDesc.textContent = cfg.desc;
  overlayBtn.textContent = "Start Level " + lvl;
  overlay.classList.remove('hidden');

  resetStateData();
}

function resetStateData() {
  const cfg = LEVELS[gameState.currentLevel];
  gameState.isPlaying = false;
  gameState.integrity = 100;
  gameState.marblesSaved = 0;
  gameState.totalMarbles = cfg.totalMarbles;
  gameState.time = 0;
  gameState.particles = [];
  cfg.setup();
  updateHUD();
}

function resetCurrentLevel() {
  resetStateData();
  gameState.isPlaying = true;
  overlay.classList.add('hidden');
}

function startGame() {
  resetStateData();
  gameState.isPlaying = true;
  overlay.classList.add('hidden');
}

function updateHUD() {
  goalStatus.textContent = `Marbles: ${gameState.marblesSaved} / ${gameState.totalMarbles}`;
  integrityStatus.textContent = `Integrity: ${Math.max(0, Math.round(gameState.integrity))}%`;
  integrityStatus.style.color = gameState.integrity < 40 ? '#ef4444' : '#eef5f0';
}

function spawnParticles(x, y, color, count = 14) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1 + Math.random() * 3.5;
    gameState.particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1.0,
      color
    });
  }
}

canvas.addEventListener('mousedown', (e) => {
  const rect = canvas.getBoundingClientRect();
  const mx = (e.clientX - rect.left) * (canvas.width / rect.width);
  const my = (e.clientY - rect.top) * (canvas.height / rect.height);

  for (let knot of gameState.branchKnots) {
    const dist = Math.hypot(mx - knot.x, my - knot.y);
    if (dist <= knot.r + 14) {
      knot.r = knot.baseR;
      knot.pruningFlash = 1.0;
      spawnParticles(knot.x, knot.y, "#4ade80", 12);
      return;
    }
  }

  for (let t of gameState.thimbles) {
    if (Math.abs(mx - t.x) < 42 && Math.abs(my - t.y) < 35) {
      gameState.draggingThimble = t;
      gameState.dragStartY = my;
      gameState.dragStartValue = t.value;
      break;
    }
  }
});

window.addEventListener('mousemove', (e) => {
  if (!gameState.draggingThimble) return;
  const rect = canvas.getBoundingClientRect();
  const my = (e.clientY - rect.top) * (canvas.height / rect.height);
  const deltaY = my - gameState.dragStartY;
  const newVal = gameState.dragStartValue + deltaY * 0.0045;
  gameState.draggingThimble.value = Math.max(0, Math.min(1, newVal));
});

window.addEventListener('mouseup', () => {
  gameState.draggingThimble = null;
});

canvas.addEventListener('wheel', (e) => {
  e.preventDefault();
  const rect = canvas.getBoundingClientRect();
  const mx = (e.clientX - rect.left) * (canvas.width / rect.width);
  
  let nearest = null;
  let minDist = Infinity;
  for (let t of gameState.thimbles) {
    const d = Math.abs(mx - t.x);
    if (d < minDist) {
      minDist = d;
      nearest = t;
    }
  }
  if (nearest) {
    nearest.value = Math.max(0, Math.min(1, nearest.value + (e.deltaY > 0 ? 0.04 : -0.04)));
  }
}, { passive: false });

window.addEventListener('keydown', (e) => {
  gameState.keys[e.key.toLowerCase()] = true;
});

window.addEventListener('keyup', (e) => {
  gameState.keys[e.key.toLowerCase()] = false;
});

function update() {
  if (!gameState.isPlaying) return;
  gameState.time++;

  const step = 0.013;
  if (gameState.thimbles[0]) {
    if (gameState.keys['q']) gameState.thimbles[0].value = Math.max(0, gameState.thimbles[0].value - step);
    if (gameState.keys['e']) gameState.thimbles[0].value = Math.min(1, gameState.thimbles[0].value + step);
  }
  if (gameState.thimbles[1]) {
    if (gameState.keys['a']) gameState.thimbles[1].value = Math.max(0, gameState.thimbles[1].value - step);
    if (gameState.keys['d']) gameState.thimbles[1].value = Math.min(1, gameState.thimbles[1].value + step);
  }
  if (gameState.thimbles[2]) {
    if (gameState.keys['z']) gameState.thimbles[2].value = Math.max(0, gameState.thimbles[2].value - step);
    if (gameState.keys['c']) gameState.thimbles[2].value = Math.min(1, gameState.thimbles[2].value + step);
  }

  for (let b of gameState.bridges) {
    const thimble = gameState.thimbles[b.thimbleId];
    const targetY = b.minY + thimble.value * (b.maxY - b.minY);
    b.y += (targetY - b.y) * 0.25;
  }

  for (let bar of gameState.barriers) {
    const cycle = (gameState.time * bar.cycleSpeed + bar.cycleOffset) % (Math.PI * 2);
    const norm = cycle / (Math.PI * 2);
    if (norm < 0.42) {
      bar.phase = 'cyan';
    } else if (norm < 0.68) {
      bar.phase = 'amber';
    } else {
      bar.phase = 'red';
    }
  }

  for (let knot of gameState.branchKnots) {
    if (knot.r < knot.maxR) {
      knot.r += knot.growSpeed;
    }
    if (knot.pruningFlash > 0) {
      knot.pruningFlash = Math.max(0, knot.pruningFlash - 0.05);
    }
  }

  for (let m of gameState.marbles) {
    if (m.finished) continue;
    if (!m.active) {
      if (gameState.time >= m.spawnDelay) m.active = true;
      else continue;
    }

    m.trail.push({ x: m.x, y: m.y });
    if (m.trail.length > 14) m.trail.shift();

    m.vy += 0.28;
    let speedMultiplier = 1.0;

    for (let bar of gameState.barriers) {
      if (m.x + m.r > bar.x && m.x - m.r < bar.x + bar.w &&
          m.y + m.r > bar.y && m.y - m.r < bar.y + bar.h) {
        if (bar.phase === 'red') {
          m.x = bar.x - m.r - 1;
          speedMultiplier = -0.5;
          gameState.integrity -= 0.35;
          spawnParticles(m.x, m.y, "#ef4444", 3);
        } else if (bar.phase === 'amber') {
          speedMultiplier = 0.45;
        }
      }
    }

    m.vx = m.baseSpeed * speedMultiplier;
    m.x += m.vx;
    m.y += m.vy;

    for (let t of gameState.terraces) {
      if (m.x + m.r > t.x && m.x - m.r < t.x + t.w) {
        const localX = Math.max(0, Math.min(t.w, m.x - t.x));
        const surfaceY = t.y + localX * t.slope;
        if (m.y + m.r >= surfaceY && m.y - m.r < surfaceY + t.h && m.vy >= 0) {
          m.y = surfaceY - m.r;
          m.vy = 0;
        }
      }
    }

    for (let b of gameState.bridges) {
      if (m.x + m.r > b.x && m.x - m.r < b.x + b.w) {
        if (m.y + m.r >= b.y && m.y - m.r <= b.y + b.h + 6 && m.vy >= 0) {
          m.y = b.y - m.r;
          m.vy = 0;
        } else if (m.x > b.x && m.y + m.r > b.y + 8 && m.y - m.r < b.y + b.h) {
          m.x = b.x - m.r;
          m.vx = -0.8;
          gameState.integrity -= 0.4;
        }
      }
    }

    for (let knot of gameState.branchKnots) {
      const dist = Math.hypot(m.x - knot.x, m.y - knot.y);
      if (dist < m.r + knot.r) {
        const angle = Math.atan2(m.y - knot.y, m.x - knot.x);
        m.x += Math.cos(angle) * 6;
        m.y += Math.sin(angle) * 6;
        gameState.integrity -= 0.8;
        spawnParticles(m.x, m.y, "#a3e635", 5);
      }
    }

    for (let g of gameState.goals) {
      const dist = Math.hypot(m.x - g.x, m.y - g.y);
      if (dist < m.r + g.r) {
        m.finished = true;
        gameState.marblesSaved++;
        spawnParticles(g.x, g.y, "#e6b85c", 28);
        updateHUD();

        if (gameState.marblesSaved >= gameState.totalMarbles) {
          triggerLevelComplete();
        }
      }
    }

    if (m.y > canvas.height + 30 || m.x < -20) {
      gameState.integrity -= 20;
      spawnParticles(m.x, canvas.height - 20, "#ef4444", 18);
      m.x = m.startX;
      m.y = m.startY;
      m.vx = m.baseSpeed;
      m.vy = 0;
      m.trail = [];
    }
  }

  for (let i = gameState.particles.length - 1; i >= 0; i--) {
    const p = gameState.particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.life -= 0.03;
    if (p.life <= 0) gameState.particles.splice(i, 1);
  }

  updateHUD();

  if (gameState.integrity <= 0) {
    triggerGameOver();
  }
}

function triggerLevelComplete() {
  gameState.isPlaying = false;
  overlay.classList.remove('hidden');
  if (gameState.currentLevel < 3) {
    overlayTitle.textContent = `Level ${gameState.currentLevel} Calibrated!`;
    overlayDesc.textContent = "All marbles reached the Zen Basin safely. Ready for the next bonsai terrace challenge?";
    overlayBtn.textContent = `Proceed to Level ${gameState.currentLevel + 1}`;
    overlayBtn.onclick = () => {
      selectLevel(gameState.currentLevel + 1);
      startGame();
    };
  } else {
    overlayTitle.textContent = "Master Bonsai Engineer!";
    overlayDesc.textContent = "Congratulations! You synchronized all three micrometer arrays, timed the phase barriers, and pruned the wild branch knots across all terraces.";
    overlayBtn.textContent = "Play Again from Level 1";
    overlayBtn.onclick = () => {
      selectLevel(1);
      startGame();
    };
  }
}

function triggerGameOver() {
  gameState.isPlaying = false;
  overlay.classList.remove('hidden');
  overlayTitle.textContent = "Terrace Integrity Depleted";
  overlayDesc.textContent = "The marbles suffered too many collisions with misaligned bridges, red barriers, or overgrown branch knots.";
  overlayBtn.textContent = "Retry Level " + gameState.currentLevel;
  overlayBtn.onclick = () => startGame();
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawBonsaiBackground();
  drawTerraces();
  drawBridges();
  drawBarriers();
  drawBranchKnots();
  drawGoals();
  drawMarbles();
  drawMicrometerArrayPanel();
  drawParticles();
}

function drawBonsaiBackground() {
  ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
  ctx.lineWidth = 1;
  for (let x = 0; x < canvas.width; x += 60) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }
  for (let y = 0; y < canvas.height; y += 60) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }

  ctx.save();
  ctx.strokeStyle = "rgba(74, 53, 37, 0.45)";
  ctx.lineWidth = 28;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(140, 430);
  ctx.bezierCurveTo(180, 310, 80, 220, 230, 120);
  ctx.stroke();

  ctx.lineWidth = 16;
  ctx.beginPath();
  ctx.moveTo(165, 250);
  ctx.quadraticCurveTo(340, 190, 480, 130);
  ctx.stroke();

  const canopies = [
    { x: 230, y: 100, rx: 110, ry: 34 },
    { x: 480, y: 115, rx: 130, ry: 38 },
    { x: 750, y: 95, rx: 120, ry: 32 }
  ];
  ctx.fillStyle = "rgba(34, 72, 54, 0.35)";
  for (let c of canopies) {
    ctx.beginPath();
    ctx.ellipse(c.x, c.y, c.rx, c.ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawTerraces() {
  for (let t of gameState.terraces) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(t.x, t.y);
    ctx.lineTo(t.x + t.w, t.y + t.w * t.slope);
    ctx.lineTo(t.x + t.w, t.y + t.w * t.slope + t.h);
    ctx.lineTo(t.x, t.y + t.h);
    ctx.closePath();

    ctx.fillStyle = "#3b2f26";
    ctx.fill();
    ctx.strokeStyle = "#6e5847";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(t.x, t.y);
    ctx.lineTo(t.x + t.w, t.y + t.w * t.slope);
    ctx.strokeStyle = "#4ade80";
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = "#9eb5aa";
    ctx.font = "11px sans-serif";
    ctx.fillText(t.label, t.x + 8, t.y + t.h + 14);
    ctx.restore();
  }
}

function drawBridges() {
  for (let b of gameState.bridges) {
    ctx.save();
    ctx.strokeStyle = "rgba(230, 184, 92, 0.25)";
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(b.x + 12, b.minY);
    ctx.lineTo(b.x + 12, b.maxY);
    ctx.moveTo(b.x + b.w - 12, b.minY);
    ctx.lineTo(b.x + b.w - 12, b.maxY);
    ctx.stroke();
    ctx.setLineDash([]);

    if (b.targetY) {
      ctx.strokeStyle = "rgba(74, 222, 128, 0.5)";
      ctx.strokeRect(b.x, b.targetY, b.w, b.h);
      ctx.fillStyle = "#4ade80";
      ctx.font = "11px sans-serif";
      ctx.fillText("◀ Align Bridge Here", b.x + b.w / 2 - 50, b.targetY - 6);
    }

    const grad = ctx.createLinearGradient(b.x, b.y, b.x, b.y + b.h);
    grad.addColorStop(0, "#e6b85c");
    grad.addColorStop(1, "#9a6b21");
    ctx.fillStyle = grad;
    ctx.fillRect(b.x, b.y, b.w, b.h);

    ctx.strokeStyle = "#fef08a";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(b.x, b.y, b.w, b.h);
    ctx.restore();
  }
}

function drawBarriers() {
  const colors = {
    cyan: "#2dd4bf",
    amber: "#f59e0b",
    red: "#ef4444"
  };

  for (let bar of gameState.barriers) {
    const col = colors[bar.phase];
    ctx.save();
    ctx.fillStyle = col;
    ctx.shadowColor = col;
    ctx.shadowBlur = 14;
    ctx.globalAlpha = bar.phase === 'cyan' ? 0.35 : 0.85;
    ctx.fillRect(bar.x, bar.y, bar.w, bar.h);

    ctx.globalAlpha = 1;
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(bar.x - 3, bar.y - 6, bar.w + 6, 8);
    ctx.restore();
  }
}

function drawBranchKnots() {
  for (let knot of gameState.branchKnots) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(knot.x, knot.y, knot.maxR, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(239, 68, 68, 0.18)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(knot.x, knot.y, knot.r, 0, Math.PI * 2);
    ctx.fillStyle = knot.pruningFlash > 0 ? "#4ade80" : "#5c3a21";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = knot.r > knot.maxR * 0.7 ? "#ef4444" : "#855834";
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(knot.x, knot.y, knot.r * 0.5, 0, Math.PI * 1.5);
    ctx.strokeStyle = "#3a2212";
    ctx.lineWidth = 2;
    ctx.stroke();

    if (knot.r > 22) {
      ctx.fillStyle = "#fca5a5";
      ctx.font = "bold 10px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("PRUNE!", knot.x, knot.y + 3);
    }
    ctx.restore();
  }
}

function drawGoals() {
  for (let g of gameState.goals) {
    ctx.save();
    const pulse = Math.sin(gameState.time * 0.08) * 3;
    ctx.beginPath();
    ctx.arc(g.x, g.y, g.r + pulse, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(230, 184, 92, 0.2)";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(g.x, g.y, g.r - 4, 0, Math.PI * 2);
    ctx.fillStyle = "#e6b85c";
    ctx.fill();
    ctx.strokeStyle = "#fffbeb";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#101815";
    ctx.font = "bold 10px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("GOAL", g.x, g.y + 4);
    ctx.restore();
  }
}

function drawMarbles() {
  for (let m of gameState.marbles) {
    if (!m.active || m.finished) continue;

    for (let i = 0; i < m.trail.length; i++) {
      const pt = m.trail[i];
      const alpha = (i / m.trail.length) * 0.35;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, m.r * (i / m.trail.length), 0, Math.PI * 2);
      ctx.fillStyle = m.color;
      ctx.globalAlpha = alpha;
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    ctx.save();
    ctx.beginPath();
    ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
    ctx.fillStyle = m.color;
    ctx.shadowColor = m.color;
    ctx.shadowBlur = 10;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(m.x - 3, m.y - 3, 3, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.restore();
  }
}

function drawMicrometerArrayPanel() {
  ctx.fillStyle = "rgba(15, 24, 20, 0.92)";
  ctx.fillRect(0, 410, canvas.width, 130);
  ctx.strokeStyle = "#2d453b";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 410);
  ctx.lineTo(canvas.width, 410);
  ctx.stroke();

  for (let t of gameState.thimbles) {
    ctx.save();
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(t.x - 34, t.y - 16, 68, 32);
    ctx.strokeStyle = "#64748b";
    ctx.strokeRect(t.x - 34, t.y - 16, 68, 32);

    const offsetY = (t.value - 0.5) * 18;
    const brassGrad = ctx.createLinearGradient(t.x - 24, t.y - 24, t.x + 24, t.y + 24);
    brassGrad.addColorStop(0, "#facc15");
    brassGrad.addColorStop(0.5, "#ca8a04");
    brassGrad.addColorStop(1, "#854d0e");

    ctx.fillStyle = brassGrad;
    ctx.fillRect(t.x - 22, t.y - 22 + offsetY, 44, 44);
    ctx.strokeStyle = "#fef08a";
    ctx.strokeRect(t.x - 22, t.y - 22 + offsetY, 44, 44);

    ctx.strokeStyle = "#101815";
    ctx.lineWidth = 1.5;
    for (let i = -14; i <= 14; i += 7) {
      ctx.beginPath();
      ctx.moveTo(t.x - 16, t.y + i + offsetY);
      ctx.lineTo(t.x + 16, t.y + i + offsetY);
      ctx.stroke();
    }

    ctx.fillStyle = "#e6b85c";
    ctx.font = "bold 11px monospace";
    ctx.textAlign = "center";
    ctx.fillText(t.label, t.x, 426);
    ctx.fillStyle = "#94a3b8";
    ctx.fillText(`${(t.value * 25).toFixed(2)} mm`, t.x, 526);
    ctx.restore();
  }
}

function drawParticles() {
  for (let p of gameState.particles) {
    ctx.save();
    ctx.globalAlpha = p.life;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

selectLevel(1);
gameLoop();