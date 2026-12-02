document.documentElement.classList.add("js");

/* ---------- Mobile menu ---------- */
const menu = document.getElementById("menu");
const menuBtn = document.querySelector(".menu-btn");
menuBtn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  menu.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", false);
}));

/* ---------- Highlight current section in the navbar ---------- */
const links = [...menu.querySelectorAll("a")];
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section").forEach(s => observer.observe(s));

/* ---------- Hero agent trace: lines appear one by one ---------- */
document.querySelectorAll(".t-line").forEach((line, i) => {
  setTimeout(() => line.classList.add("show"), 400 + i * 700);
});

/* ---------- Scroll-to-top button ---------- */
const topBtn = document.getElementById("top");
window.addEventListener("scroll", () => topBtn.classList.toggle("show", window.scrollY > 500), { passive: true });
topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ---------- Message for certificate links that are not added yet ---------- */
const toast = document.getElementById("toast");
document.querySelectorAll(".cert-link").forEach(link => {
  link.addEventListener("click", e => {
    if (link.getAttribute("href") === "#") {
      e.preventDefault();
      toast.textContent = "Certificate link will be added soon.";
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 2200);
    } else {
      link.target = "_blank";
      link.rel = "noopener";
    }
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Neural network background ---------- */
const canvas = document.getElementById("net");
const ctx = canvas.getContext("2d");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const mouse = { x: -999, y: -999 };
let nodes = [];

function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  const count = Math.min(80, Math.floor(innerWidth * innerHeight / 18000));
  nodes = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35
  }));
}
window.addEventListener("resize", resize);
window.addEventListener("mousemove", e => { mouse.x = e.clientX; mouse.y = e.clientY; });

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  nodes.forEach((n, i) => {
    if (!reduce) {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
      if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
    }
    for (let j = i + 1; j < nodes.length; j++) {
      const d = Math.hypot(n.x - nodes[j].x, n.y - nodes[j].y);
      if (d < 140) {
        ctx.strokeStyle = `rgba(139,92,246,${0.25 * (1 - d / 140)})`;
        ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(nodes[j].x, nodes[j].y); ctx.stroke();
      }
    }
    const m = Math.hypot(n.x - mouse.x, n.y - mouse.y);
    if (m < 170) {
      ctx.strokeStyle = `rgba(56,189,248,${0.5 * (1 - m / 170)})`;
      ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
    }
    ctx.fillStyle = m < 170 ? "#38bdf8" : "#8b5cf6";
    ctx.beginPath(); ctx.arc(n.x, n.y, 2, 0, Math.PI * 2); ctx.fill();
  });
  if (!reduce) requestAnimationFrame(draw);
}
resize();
draw();
