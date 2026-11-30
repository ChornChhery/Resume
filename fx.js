/* Scroll and 3D effects. Uses GSAP + ScrollTrigger and vanilla-tilt (files in assets/vendor).
   Everything is skipped for people who prefer reduced motion. */
(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  // Project cards rise up with a small 3D turn, then their text follows line by line
  gsap.utils.toArray(".project-card").forEach((card) => {
    gsap.from(card, { opacity: 0, y: 60, rotationX: 8, transformPerspective: 1100,
      transformOrigin: "50% 100%", duration: 0.9, ease: "power3.out",
      scrollTrigger: { trigger: card, start: "top 85%", once: true } });
  });

  // 3D tilt that follows the mouse (desktop only)
  if (window.VanillaTilt && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    VanillaTilt.init(document.querySelectorAll(".project-card"),
      { max: 4, speed: 500, glare: true, "max-glare": 0.12, perspective: 1400, scale: 1.005 });
  }

  window.addEventListener("load", () => ScrollTrigger.refresh());
})();
