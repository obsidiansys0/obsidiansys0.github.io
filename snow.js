window.addEventListener("DOMContentLoaded", () => {
  const sc = document.createElement("canvas");
  sc.id = "snowCanvas";
  document.body.insertBefore(sc, document.body.firstChild);
  const ctx = sc.getContext("2d");
  let w, h, flakes = [];
  function resize() { w = sc.width = window.innerWidth; h = sc.height = window.innerHeight; }
  window.addEventListener("resize", resize); resize();
  for (let i = 0; i < 110; i++) {
    flakes.push({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 4.2 + 2.0,
      vy: Math.random() * 1.1 + 0.45,
      vx: (Math.random() - 0.5) * 0.65,
      alpha: Math.random() * 0.4 + 0.6
    });
  }
  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      f.y += f.vy; f.x += f.vx + Math.sin(f.y * 0.015) * 0.25;
      if (f.y > h) { f.y = -8; f.x = Math.random() * w; }
      if (f.x > w) f.x = 0; if (f.x < 0) f.x = w;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
      ctx.shadowColor = "rgba(255, 255, 255, 0.95)";
      ctx.shadowBlur = 10;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  draw();
});
