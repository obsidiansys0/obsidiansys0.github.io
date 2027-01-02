window.addEventListener("DOMContentLoaded", () => {
  const sc = document.createElement("canvas");
  sc.id = "snowCanvas";
  document.body.insertBefore(sc, document.body.firstChild);
  const ctx = sc.getContext("2d");
  let w, h, flakes = [];
  function resize() { w = sc.width = window.innerWidth; h = sc.height = window.innerHeight; }
  window.addEventListener("resize", resize); resize();
  for (let i = 0; i < 70; i++) {
    flakes.push({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 3.4 + 1.5, vy: Math.random() * 0.8 + 0.35, vx: (Math.random() - 0.5) * 0.45 });
  }
  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      f.y += f.vy; f.x += f.vx;
      if (f.y > h) { f.y = -5; f.x = Math.random() * w; }
      if (f.x > w) f.x = 0; if (f.x < 0) f.x = w;
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
      ctx.shadowColor = "rgba(2, 132, 199, 0.45)"; ctx.shadowBlur = 9; ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  draw();
});
