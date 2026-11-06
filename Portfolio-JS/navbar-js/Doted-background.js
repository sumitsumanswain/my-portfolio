
export function initDotsAnimation() {
  const canvas = document.getElementById("dots");

  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dots = [];
  let pixelRatio = 1;
  let animationId;

  const mouse = {
    x: -1000,
    y: -1000,
    targetX: -1000,
    targetY: -1000,
    energy: 0,
    active: false,
  };

  const CONFIG = {
    spacing: 26,
    dotSize: 1.15,
    influenceRadius: 170,
    pushStrength: 48,
  };

  // Resize canvas
  function resizeCanvas() {
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    width = canvas.clientWidth;
    height = canvas.clientHeight;

    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);

    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    dots = [];

    for (let y = 10; y < height; y += CONFIG.spacing) {
      for (let x = 10; x < width; x += CONFIG.spacing) {
        dots.push({
          x,
          y,
          baseX: x,
          baseY: y,
          glow: 0,
        });
      }
    }
  }

  // Track mouse movement
  function updateMouse(event) {
    const rect = canvas.getBoundingClientRect();

    mouse.targetX = event.clientX - rect.left;
    mouse.targetY = event.clientY - rect.top;
    mouse.active = true;
  }

  // Reset mouse interaction
  function resetMouse() {
    mouse.active = false;
  }

  // Animation loop
  function animate() {
    ctx.clearRect(0, 0, width, height);

    mouse.x += (mouse.targetX - mouse.x) * 0.2;
    mouse.y += (mouse.targetY - mouse.y) * 0.2;

    mouse.energy += (
      (mouse.active ? 1 : 0) - mouse.energy
    ) * 0.055;

    dots.forEach((dot) => {
      let targetX = dot.baseX;
      let targetY = dot.baseY;
      let targetGlow = 0;

      if (mouse.energy > 0.01) {
        const dx = dot.baseX - mouse.x;
        const dy = dot.baseY - mouse.y;

        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < CONFIG.influenceRadius) {
          const force =
            (1 - distance / CONFIG.influenceRadius) *
            mouse.energy;

          const angle = Math.atan2(dy, dx);
          const push =
            force * force * CONFIG.pushStrength;

          targetX += Math.cos(angle) * push;
          targetY += Math.sin(angle) * push;

          targetGlow = force * force;
        }
      }

      dot.x += (targetX - dot.x) * 0.16;
      dot.y += (targetY - dot.y) * 0.16;
      dot.glow += (targetGlow - dot.glow) * 0.12;

      const size = CONFIG.dotSize + dot.glow * 2.1;
      const opacity = 0.22 + dot.glow * 0.78;

      // Glow effect
      if (dot.glow > 0.015) {
        ctx.beginPath();
        ctx.arc(
          dot.x,
          dot.y,
          size * 5.5,
          0,
          Math.PI * 2
        );

        ctx.fillStyle =
          `rgba(255, 239, 145, ${dot.glow * 0.16})`;

        ctx.fill();
      }

      // Main dot
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, size, 0, Math.PI * 2);

      ctx.fillStyle =
        `rgba(255, 246, 190, ${opacity})`;

      ctx.fill();
    });

    animationId = requestAnimationFrame(animate);
  }

  // Event listeners
  canvas.addEventListener("pointermove", updateMouse);
  canvas.addEventListener("pointerleave", resetMouse);
  window.addEventListener("resize", resizeCanvas);

  // Initialize animation
  resizeCanvas();
  animate();

  // Cleanup function
  return () => {
    cancelAnimationFrame(animationId);

    canvas.removeEventListener("pointermove", updateMouse);
    canvas.removeEventListener("pointerleave", resetMouse);
    window.removeEventListener("resize", resizeCanvas);
  };
}
