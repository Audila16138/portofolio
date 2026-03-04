// ============================================
//   AUDILA KHASNA NAUROH — Portfolio Scripts
// ============================================

// ---------- SCROLL FADE-IN ANIMATION ----------
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
);

document.querySelectorAll(".fade-in").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 0.1}s`;
  observer.observe(el);
});

// ---------- NAV SCROLL EFFECT ----------
window.addEventListener("scroll", () => {
  const nav = document.querySelector("nav");
  if (window.scrollY > 60) {
    nav.style.padding = "14px 60px";
    nav.style.boxShadow = "0 1px 20px rgba(26,23,20,0.06)";
  } else {
    nav.style.padding = "20px 60px";
    nav.style.boxShadow = "none";
  }
});
