import { initI18n } from "./i18n.js";
import { initAnimations } from "./animations.js";
import { initHeroCanvas } from "./hero-canvas.js";

document.addEventListener("DOMContentLoaded", async () => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Inicializa ícones Lucide
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Inicializa tradução PT | EN
  initI18n();

  // Inicializa animações GSAP + ScrollTrigger + Lenis + SplitType
  const cleanupAnimations = initAnimations(reducedMotion);

  // Inicializa cena Three.js leve no Hero
  const cleanupCanvas = await initHeroCanvas(reducedMotion);

  window.addEventListener("beforeunload", () => {
    cleanupAnimations();
    cleanupCanvas();
  });
});
