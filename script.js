// generate the menu icon button  feature

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

// active the nav bar link feature change-4
function setActiveLink(activeLink) {
  siteNav.querySelectorAll("a").forEach((link) => {
    const isActive = link === activeLink;
    link.classList.toggle("active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
  siteNav.classList.toggle("is-open", !isOpen);
});

siteNav.addEventListener("click", (event) => {
  // change-2 in nav bar active
  const link = event.target instanceof Element ? event.target.closest("a") : null;
  if (!link || !siteNav.contains(link)) {
    return;
  }

  setActiveLink(link);

  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open menu");
  siteNav.classList.remove("is-open");
});
// change-3 in nav bar active
const currentLink = [...siteNav.querySelectorAll("a")].find(
  (link) => link.hash === window.location.hash,
);
if (currentLink) {
  setActiveLink(currentLink);
}

// background animation for the dots

const canvas = document.getElementById("dots");
const ctx = canvas.getContext("2d");
let width, height;
let dots = [];
let pixelRatio = 1;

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

function updateMouse(e) {
  const rect = canvas.getBoundingClientRect();
  mouse.targetX = e.clientX - rect.left;
  mouse.targetY = e.clientY - rect.top;
  mouse.active = true;
}

canvas.addEventListener("pointermove", updateMouse);
canvas.addEventListener("pointerleave", () => {
  mouse.active = false;
});

function animate() {
  ctx.clearRect(0, 0, width, height);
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

      if (distance < CONFIG.influenceRadius) {
        const force = (1 - distance / CONFIG.influenceRadius) * mouse.energy;
        const angle = Math.atan2(dy, dx);
        const push = force * force * CONFIG.pushStrength;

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

    if (dot.glow > 0.015) {
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, size * 5.5, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 239, 145, ${dot.glow * 0.16})`;
      ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(dot.x, dot.y, size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 246, 190, ${opacity})`;
    ctx.fill();
  });

  requestAnimationFrame(animate);
}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
animate();
