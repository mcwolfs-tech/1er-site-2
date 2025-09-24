// Animations GSAP au chargement
window.addEventListener("load", () => {
  gsap.from("header", { duration: 1, y: -100, opacity: 0, ease: "bounce" });
  gsap.from("main h2", { duration: 1, x: -100, opacity: 0, delay: 0.5 });
  gsap.from("main p, .grid", { duration: 1, y: 50, opacity: 0, delay: 1 });
});

// Dark mode toggle
const toggle = document.getElementById("darkModeToggle");
toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
