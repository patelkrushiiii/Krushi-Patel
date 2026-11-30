(() => {
  const hero = document.querySelector(".hero");
  const pieces = document.querySelectorAll("[data-motion]");
  const allowMotion = window.matchMedia("(prefers-reduced-motion: no-preference)");
  let pendingFrame = 0;

  const clamp = (value) => Math.max(0, Math.min(1, value));

  function layoutTop(element) {
    // Layout offsets stay fixed while the element is visually translated.
    let top = 0;
    for (let node = element; node; node = node.offsetParent) {
      top += node.offsetTop;
    }
    return top;
  }

  function setProgress(element, property, value) {
    const progress = value.toFixed(3);
    if (element.style.getPropertyValue(property) !== progress) {
      element.style.setProperty(property, progress);
    }
  }

  function updateMotion() {
    pendingFrame = 0;
    if (!allowMotion.matches) return;

    const viewport = window.innerHeight;
    const scroll = window.scrollY;
    const enter = viewport * 1.06;
    const settle = viewport * 0.56;
    const heroProgress = hero ? clamp(scroll / (0.68 * Math.min(hero.offsetHeight, viewport))) : 0;
    const reveals = Array.from(pieces, (element) => {
      const position = layoutTop(element) - scroll;
      const step = clamp((enter - position) / (enter - settle));
      return step * step * (3 - 2 * step);
    });

    if (hero) setProgress(hero, "--hero-progress", heroProgress);
    pieces.forEach((element, index) => setProgress(element, "--reveal-progress", reveals[index]));
  }

  function requestUpdate() {
    if (allowMotion.matches && !pendingFrame) {
      pendingFrame = window.requestAnimationFrame(updateMotion);
    }
  }

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  window.addEventListener("load", requestUpdate);
  window.addEventListener("pageshow", requestUpdate);
  allowMotion.addEventListener("change", requestUpdate);
  requestUpdate();
})();
