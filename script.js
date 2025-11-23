
// Parallax del hero en scroll
document.addEventListener("scroll", () => {
  const heroMedia = document.querySelector(".lz-hero-media");
  const scrollY = window.scrollY || window.pageYOffset;

  if (heroMedia) {
    const baseScale = 1.08;
    const extraScale = Math.min(scrollY / 2800, 0.18);
    const translateY = Math.min(scrollY / 18, 60);
    heroMedia.style.transform = `scale(${baseScale + extraScale}) translate3d(0, ${translateY}px, 0)`;
  }
});

// Reveal on scroll + panels
const revealElements = document.querySelectorAll(".reveal-on-scroll");
const panelCards = document.querySelectorAll(".lz-panel-card");

function handleReveal() {
  const triggerBottom = window.innerHeight * 0.85;

  revealElements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < triggerBottom) {
      el.classList.add("visible");
    }
  });

  panelCards.forEach((card, index) => {
    const rect = card.getBoundingClientRect();
    if (rect.top < triggerBottom) {
      setTimeout(() => {
        card.classList.add("visible");
      }, index * 90);
    }
  });
}

// Scroll FX parallax para columnas / textos
const scrollFxElements = document.querySelectorAll(".lz-scroll-fx");

function updateScrollFx() {
  const viewportHeight = window.innerHeight;

  scrollFxElements.forEach((el) => {
    const speed = parseFloat(el.dataset.speed || "0.2");
    const rect = el.getBoundingClientRect();

    const progress = Math.min(
      1,
      Math.max(0, (viewportHeight - rect.top) / (viewportHeight + rect.height))
    );

    const offset = (progress - 0.5) * 80 * speed;
    const isMobile = window.innerWidth < 800;
    const finalOffset = isMobile ? offset * 0.7 : offset;

    el.style.transform = `translate3d(0, ${finalOffset}px, 0)`;
  });
}

// Movimiento horizontal de la sección de servicios en función del scroll
const horizontalTrack = document.querySelector(".lz-horizontal-track");

function updateHorizontal() {
  if (!horizontalTrack) return;
  const rect = horizontalTrack.getBoundingClientRect();
  const viewportHeight = window.innerHeight;

  // Cuando la sección está en viewport, desplazamos un poco el carrusel
  const centerOffset = rect.top - viewportHeight * 0.4;
  const maxShift = 140; // pixels
  const clamped = Math.max(-maxShift, Math.min(maxShift, -centerOffset * 0.2));

  horizontalTrack.style.transform = `translate3d(${clamped}px, 0, 0)`;
}

// Optimizar scroll con requestAnimationFrame
let ticking = false;

function onScroll() {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      updateScrollFx();
      handleReveal();
      updateHorizontal();
      ticking = false;
    });
    ticking = true;
  }
}

window.addEventListener("scroll", onScroll);
window.addEventListener("load", () => {
  updateScrollFx();
  handleReveal();
  updateHorizontal();
});
