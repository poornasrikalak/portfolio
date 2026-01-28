// ===== SCROLL REVEAL USING INTERSECTION OBSERVER =====
const animatedElements = document.querySelectorAll(
  ".section, .card, .project-card, .skills-grid span, .gallery img"
);

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.15 }
);

animatedElements.forEach(el => {
  el.classList.add("fade-up");
  observer.observe(el);
});

// ===== LIGHTBOX =====
function openLightbox(src) {
  document.getElementById("lightbox").style.display = "flex";
  document.getElementById("lightbox-img").src = src;
}

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}
