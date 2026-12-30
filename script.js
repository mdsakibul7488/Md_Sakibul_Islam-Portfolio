const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

/* ============================================
   THREE.JS 3D BACKGROUND
   ============================================ */
(function initThree() {
  const canvas = document.getElementById("three-canvas");
  if (!canvas || typeof THREE === "undefined") return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 30;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Create floating geometric shapes
  const shapes = [];
  const geometries = [
    new THREE.IcosahedronGeometry(1, 0),
    new THREE.OctahedronGeometry(1, 0),
    new THREE.TetrahedronGeometry(1, 0),
    new THREE.TorusGeometry(0.8, 0.3, 8, 16),
    new THREE.DodecahedronGeometry(0.8, 0),
  ];

  const materials = [
    new THREE.MeshBasicMaterial({ color: 0x65a8ff, wireframe: true, transparent: true, opacity: 0.3 }),
    new THREE.MeshBasicMaterial({ color: 0xa78bfa, wireframe: true, transparent: true, opacity: 0.25 }),
    new THREE.MeshBasicMaterial({ color: 0x65e0d1, wireframe: true, transparent: true, opacity: 0.2 }),
  ];

  const isMobile = window.innerWidth < 768;
  const shapeCount = isMobile ? 8 : 20;

  for (let i = 0; i < shapeCount; i++) {
    const geo = geometries[Math.floor(Math.random() * geometries.length)];
    const mat = materials[Math.floor(Math.random() * materials.length)];
    const mesh = new THREE.Mesh(geo, mat);

    mesh.position.x = (Math.random() - 0.5) * 60;
    mesh.position.y = (Math.random() - 0.5) * 40;
    mesh.position.z = (Math.random() - 0.5) * 20 - 10;

    mesh.rotation.x = Math.random() * Math.PI * 2;
    mesh.rotation.y = Math.random() * Math.PI * 2;

    const scale = Math.random() * 0.8 + 0.3;
    mesh.scale.setScalar(scale);

    mesh.userData = {
      rotSpeedX: (Math.random() - 0.5) * 0.005,
      rotSpeedY: (Math.random() - 0.5) * 0.005,
      floatSpeed: Math.random() * 0.01 + 0.005,
      floatOffset: Math.random() * Math.PI * 2,
      originalY: mesh.position.y
    };

    scene.add(mesh);
    shapes.push(mesh);
  }

  // Mouse parallax
  let mouseX = 0, mouseY = 0;
  document.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
  });

  // Scroll effect
  let scrollY = 0;
  window.addEventListener("scroll", () => {
    scrollY = window.scrollY;
  }, { passive: true });

  let time = 0;
  function animate() {
    requestAnimationFrame(animate);
    time += 0.01;

    shapes.forEach((shape) => {
      shape.rotation.x += shape.userData.rotSpeedX;
      shape.rotation.y += shape.userData.rotSpeedY;
      shape.position.y = shape.userData.originalY + Math.sin(time * shape.userData.floatSpeed * 10 + shape.userData.floatOffset) * 1.5;
    });

    camera.position.x += (mouseX * 3 - camera.position.x) * 0.03;
    camera.position.y += (mouseY * 2 - camera.position.y) * 0.03;
    camera.position.z = 30 + scrollY * 0.01;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
})();

/* ============================================
   GSAP ANIMATIONS
   ============================================ */
if (typeof gsap !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);

  // Hero entrance animation
  const heroTl = gsap.timeline({ delay: 0.3 });
  heroTl
    .to(".eyebrow", { opacity: 1, duration: 0.6, stagger: 0.1 })
    .to(".intro-label", { opacity: 1, duration: 0.5 }, "-=0.3")
    .to(".hero h1", { opacity: 1, y: 0, duration: 1, ease: "power3.out" }, "-=0.2")
    .to(".hero h2", { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, "-=0.5")
    .to(".hero-text", { opacity: 1, y: 0, duration: 0.7 }, "-=0.4")
    .to(".hero-actions", { opacity: 1, y: 0, duration: 0.6 }, "-=0.3")
    .to(".hero-links", { opacity: 1, y: 0, duration: 0.5 }, "-=0.2");

  // Profile card entrance
  gsap.from(".profile-card", {
    opacity: 0,
    scale: 0.9,
    y: 30,
    duration: 1,
    delay: 0.8,
    ease: "back.out(1.5)"
  });

  // Section headings scroll trigger
  document.querySelectorAll(".section-heading").forEach((heading) => {
    gsap.from(heading, {
      opacity: 0,
      y: 50,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: heading,
        start: "top 85%",
        toggleActions: "play none none none"
      }
    });
  });

  // About section
  gsap.from(".about-lead", {
    opacity: 0,
    x: -40,
    duration: 0.8,
    scrollTrigger: { trigger: ".about-section", start: "top 75%" }
  });
  gsap.from(".about-detail p", {
    opacity: 0,
    y: 25,
    duration: 0.6,
    stagger: 0.15,
    scrollTrigger: { trigger: ".about-detail", start: "top 80%" }
  });
  gsap.from(".quick-facts div", {
    opacity: 0,
    y: 20,
    duration: 0.5,
    stagger: 0.1,
    scrollTrigger: { trigger: ".quick-facts", start: "top 90%" }
  });

  // Experience card
  gsap.from(".experience-card", {
    opacity: 0,
    y: 50,
    duration: 0.9,
    ease: "power2.out",
    scrollTrigger: { trigger: ".experience-card", start: "top 80%" }
  });
  gsap.from(".experience-points div", {
    opacity: 0,
    x: -20,
    duration: 0.4,
    stagger: 0.08,
    scrollTrigger: { trigger: ".experience-points", start: "top 85%" }
  });

  // Skill cards stagger
  gsap.from(".skill-card", {
    opacity: 0,
    y: 40,
    scale: 0.95,
    duration: 0.6,
    stagger: 0.1,
    ease: "back.out(1.2)",
    scrollTrigger: { trigger: ".skills-grid", start: "top 80%" }
  });

  // Project cards stagger
  gsap.from(".project-card", {
    opacity: 0,
    y: 50,
    duration: 0.7,
    stagger: 0.12,
    ease: "power2.out",
    scrollTrigger: { trigger: ".project-grid", start: "top 80%" }
  });

  // Achievement panel
  gsap.from(".achievement-panel", {
    opacity: 0,
    scale: 0.95,
    duration: 0.8,
    scrollTrigger: { trigger: ".achievement-panel", start: "top 82%" }
  });
  gsap.from(".achievement-number", {
    opacity: 0,
    scale: 0.5,
    duration: 1,
    ease: "elastic.out(1, 0.5)",
    scrollTrigger: { trigger: ".achievement-number", start: "top 85%" }
  });

  // Education card
  gsap.from(".education-card", {
    opacity: 0,
    x: -40,
    duration: 0.7,
    scrollTrigger: { trigger: ".education-card", start: "top 82%" }
  });

  // Contact section
  gsap.from(".contact-section h2", {
    opacity: 0,
    y: 40,
    duration: 0.8,
    scrollTrigger: { trigger: ".contact-section", start: "top 78%" }
  });
  gsap.from(".contact-copy", {
    opacity: 0,
    y: 25,
    duration: 0.6,
    scrollTrigger: { trigger: ".contact-copy", start: "top 88%" }
  });
  gsap.from(".email-link", {
    opacity: 0,
    scale: 0.9,
    duration: 0.5,
    scrollTrigger: { trigger: ".email-link", start: "top 90%" }
  });
  gsap.from(".contact-actions .button", {
    opacity: 0,
    y: 20,
    duration: 0.5,
    stagger: 0.1,
    scrollTrigger: { trigger: ".contact-actions", start: "top 92%" }
  });

  // Floating chips entrance
  gsap.from(".floating-chip", {
    opacity: 0,
    scale: 0,
    duration: 0.6,
    stagger: 0.2,
    delay: 1.2,
    ease: "back.out(2)"
  });

  // Scroll cue bounce
  gsap.to(".scroll-cue", {
    y: 8,
    duration: 1,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"
  });
}

/* ============================================
   SCROLL REVEAL (fallback if GSAP fails)
   ============================================ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* ===== STAGGER PROJECT CARDS ===== */
const staggerObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const cards = entry.target.querySelectorAll(".stagger");
      cards.forEach((card, i) => {
        setTimeout(() => card.classList.add("visible"), i * 120);
      });
      staggerObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".project-grid").forEach((grid) => staggerObserver.observe(grid));

/* ===== NAVBAR SCROLL EFFECT ===== */
const header = document.querySelector(".header");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 50);
}, { passive: true });

/* ===== MOUSE GLOW ===== */
const mouseGlow = document.getElementById("mouseGlow");
let glowX = 0, glowY = 0, targetX = 0, targetY = 0;

document.addEventListener("mousemove", (e) => {
  targetX = e.clientX;
  targetY = e.clientY;
});

function animateGlow() {
  glowX += (targetX - glowX) * 0.08;
  glowY += (targetY - glowY) * 0.08;
  mouseGlow.style.left = glowX + "px";
  mouseGlow.style.top = glowY + "px";
  requestAnimationFrame(animateGlow);
}
animateGlow();

/* ===== PARTICLES ===== */
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let particles = [];
const isMobile = window.innerWidth < 768;
const particleCount = isMobile ? 20 : 50;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createParticles() {
  particles = [];
  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 1.5 + 0.5,
      speedX: (Math.random() - 0.5) * 0.3,
      speedY: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.4 + 0.1,
      color: Math.random() > 0.5 ? "101,168,255" : "167,139,250"
    });
  }
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${p.color},${p.opacity})`;
    ctx.fill();

    p.x += p.speedX;
    p.y += p.speedY;

    if (p.x < 0) p.x = canvas.width;
    if (p.x > canvas.width) p.x = 0;
    if (p.y < 0) p.y = canvas.height;
    if (p.y > canvas.height) p.y = 0;
  });

  if (!isMobile) {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(101,168,255,${0.06 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  requestAnimationFrame(drawParticles);
}

resizeCanvas();
createParticles();
drawParticles();

window.addEventListener("resize", () => {
  resizeCanvas();
  createParticles();
});
