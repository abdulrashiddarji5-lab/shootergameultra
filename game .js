const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

/* ---------- CANVAS FIX (MOBILE SAFE) ---------- */
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

/* ---------- GAME STATE ---------- */
let score = 0;
let level = 1;
let ammo = 6;
let timeLeft = 60;
let paused = false;
let gameOver = false;

/* ---------- TIMER (PROPER INTERVAL) ---------- */
let lastTimerTick = null;

/* ---------- GUN ---------- */
const gun = {
  x: () => canvas.width / 2,
  y: () => canvas.height - 100,
  angle: -Math.PI / 2
};

/* ---------- TARGETS ---------- */
let targets = [];

function createTarget() {
  return {
    x: Math.random() * (canvas.width - 80) + 40,
    y: 120,
    r: 35,
    vx: (Math.random() > 0.5 ? 1 : -1) * (2 + level)
  };
}
targets.push(createTarget());

/* ---------- BULLETS ---------- */
let bullets = [];

/* ---------- INPUT ---------- */
canvas.addEventListener("touchmove", e => {
  const t = e.touches[0];
  gun.angle = Math.atan2(
    t.clientY - gun.y(),
    t.clientX - gun.x()
  );
});

canvas.addEventListener("touchstart", () => {
  if (!paused && ammo > 0 && !gameOver) shoot();
});

document.getElementById("reload").onclick = () => ammo = 6;
document.getElementById("pause").onclick = () => paused = !paused;

/* ---------- SHOOT ---------- */
function shoot() {
  ammo--;
  bullets.push({
    x: gun.x(),
    y: gun.y(),
    vx: Math.cos(gun.angle) * 15,
    vy: Math.sin(gun.angle) * 15
  });
}

/* ---------- GAME LOOP ---------- */
function update(timestamp) {
  if (!paused && !gameOver) {
    /* ---- TIMER (1 second interval) ---- */
    if (lastTimerTick === null) {
  lastTimerTick = timestamp;
}

if (timestamp - lastTimerTick >= 1000) {
  timeLeft--;
  lastTimerTick = timestamp;

  if (timeLeft <= 0) {
    timeLeft = 0;
    gameOver = true;
    document.getElementById("gameover").classList.remove("hidden");
    document.getElementById("finalScore").innerText =
      "Final Score: " + score;
  }
{
      timeLeft--;
      lastTimerTick = timestamp;

      if (timeLeft <= 0) {
        timeLeft = 0;
        gameOver = true;
        document.getElementById("gameover").classList.remove("hidden");
        document.getElementById("finalScore").innerText =
          "Final Score: " + score;
      }
    }
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  /* ---------- TARGETS ---------- */
  targets.forEach((t, ti) => {
    t.x += t.vx;
    if (t.x < t.r || t.x > canvas.width - t.r) t.vx *= -1;

    ctx.beginPath();
    ctx.arc(t.x, t.y, t.r, 0, Math.PI * 2);
    ctx.fillStyle = "#22c55e";
    ctx.fill();

    bullets.forEach((b, bi) => {
      b.x += b.vx;
      b.y += b.vy;

      ctx.beginPath();
      ctx.arc(b.x, b.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = "#facc15";
      ctx.fill();

      const dx = b.x - t.x;
      const dy = b.y - t.y;
      if (Math.sqrt(dx*dx + dy*dy) < t.r) {
        bullets.splice(bi, 1);
        targets.splice(ti, 1);
        score += 10 * level;

        if (score % 40 === 0) {
          level++;
          targets.push(createTarget());
        }
      }
    });
  });

  /* ---------- GUN ---------- */
  ctx.save();
  ctx.translate(gun.x(), gun.y());
  ctx.rotate(gun.angle);
  ctx.fillStyle = "#9ca3af";
  ctx.fillRect(0, -10, 70, 20);
  ctx.fillRect(-20, 0, 20, 35);
  ctx.restore();

  /* ---------- HUD ---------- */
  document.getElementById("score").innerText =
    `Score: ${score} | Ammo: ${ammo}`;
  document.getElementById("level").innerText =
    `Level: ${level}`;
  document.getElementById("timer").innerText =
    `Time: ${timeLeft}`;

  requestAnimationFrame(update);
}

requestAnimationFrame(update);

/* ---------- SERVICE WORKER ---------- */
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js");
    }
