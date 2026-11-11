import { useEffect, useRef } from "react";
import "./background.css";

function HomepageBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context) return undefined;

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
    const config = {
      spacing: 26,
      dotSize: 1.15,
      influenceRadius: 170,
      pushStrength: 48,
    };

    function resizeCanvas() {
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      dots = [];
      for (let y = 10; y < height; y += config.spacing) {
        for (let x = 10; x < width; x += config.spacing) {
          dots.push({ x, y, baseX: x, baseY: y, glow: 0 });
        }
      }
    }

    function updateMouse(event) {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = event.clientX - rect.left;
      mouse.targetY = event.clientY - rect.top;
      mouse.active = true;
    }

    function resetMouse() {
      mouse.active = false;
    }

    function animate() {
      context.clearRect(0, 0, width, height);
      mouse.x += (mouse.targetX - mouse.x) * 0.2;
      mouse.y += (mouse.targetY - mouse.y) * 0.2;
      mouse.energy += ((mouse.active ? 1 : 0) - mouse.energy) * 0.055;

      dots.forEach((dot) => {
        let targetX = dot.baseX;
        let targetY = dot.baseY;
        let targetGlow = 0;

        if (mouse.energy > 0.01) {
          const dx = dot.baseX - mouse.x;
          const dy = dot.baseY - mouse.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < config.influenceRadius) {
            const force =
              (1 - distance / config.influenceRadius) * mouse.energy;
            const angle = Math.atan2(dy, dx);
            const push = force * force * config.pushStrength;

            targetX += Math.cos(angle) * push;
            targetY += Math.sin(angle) * push;
            targetGlow = force * force;
          }
        }

        dot.x += (targetX - dot.x) * 0.16;
        dot.y += (targetY - dot.y) * 0.16;
        dot.glow += (targetGlow - dot.glow) * 0.12;

        const size = config.dotSize + dot.glow * 2.1;
        const opacity = 0.22 + dot.glow * 0.78;

        if (dot.glow > 0.015) {
          context.beginPath();
          context.arc(dot.x, dot.y, size * 5.5, 0, Math.PI * 2);
          context.fillStyle = `rgba(96, 165, 250, ${dot.glow * 0.16})`;
          context.fill();
        }

        context.beginPath();
        context.arc(dot.x, dot.y, size, 0, Math.PI * 2);
        context.fillStyle = `rgba(96, 165, 250, ${opacity})`;
        context.fill();
      });

      animationId = window.requestAnimationFrame(animate);
    }

    canvas.addEventListener("pointermove", updateMouse);
    canvas.addEventListener("pointerleave", resetMouse);
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
    animate();

    return () => {
      window.cancelAnimationFrame(animationId);
      canvas.removeEventListener("pointermove", updateMouse);
      canvas.removeEventListener("pointerleave", resetMouse);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return <canvas ref={canvasRef} id="dots" aria-hidden="true" />;
}

export default HomepageBackground;
