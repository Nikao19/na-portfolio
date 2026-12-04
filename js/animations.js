/**
 * Orquestração de animações com GSAP, ScrollTrigger, Lenis e SplitType.
 */
export function initAnimations(reducedMotion) {
  const { gsap, ScrollTrigger, Lenis, SplitType } = window;
  if (!gsap || !ScrollTrigger) return () => {};

  gsap.registerPlugin(ScrollTrigger);

  // Navbar scroll state
  const nav = document.querySelector(".site-nav");
  const updateNav = () => {
    if (!nav) return;
    nav.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", updateNav, { passive: true });
  updateNav();

  if (reducedMotion) {
    return () => {
      window.removeEventListener("scroll", updateNav);
    };
  }

  // Lenis Smooth Scroll sincronizado com ScrollTrigger
  let lenis = null;
  if (Lenis) {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  const ctx = gsap.context(() => {
    // 1. Hero entrance + SplitType
    const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

    let splitInstance = null;
    const titleEl = document.querySelector(".split-clip");
    if (SplitType && titleEl) {
      splitInstance = new SplitType(titleEl, { types: "words" });
      heroTl.from(splitInstance.words, {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
      });
    }

    heroTl
      .from(".hero-badge", { y: 16, opacity: 0, duration: 0.5 }, 0.05)
      .from(".hero-subtitle", { y: 20, opacity: 0, duration: 0.65 }, "-=0.35")
      .from(".hero-actions > a", { y: 16, opacity: 0, duration: 0.5, stagger: 0.1, clearProps: "opacity,transform" }, "-=0.35");

    // 2. Blocos de revelação geral
    gsap.utils.toArray(".reveal-block").forEach((el) => {
      gsap.from(el, {
        y: 28,
        opacity: 0,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once: true,
        },
      });
    });

    // 3. Cards de Projetos
    gsap.from(".project-card", {
      y: 36,
      opacity: 0,
      duration: 0.75,
      stagger: 0.15,
      ease: "power2.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: "#projetos",
        start: "top 78%",
        once: true,
      },
    });

    // 4. Tecnologias (entrada escalonada)
    gsap.from(".tech-group", {
      y: 28,
      opacity: 0,
      duration: 0.65,
      stagger: 0.1,
      ease: "power2.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: "#tecnologias",
        start: "top 80%",
        once: true,
      },
    });

    // 5. Timeline Formação e Experiência
    gsap.from(".timeline-line", {
      scaleY: 0,
      duration: 0.9,
      ease: "power2.out",
      scrollTrigger: {
        trigger: "#formacao",
        start: "top 75%",
        once: true,
      },
    });

    gsap.from(".timeline-item", {
      x: -20,
      opacity: 0,
      duration: 0.65,
      stagger: 0.16,
      ease: "power2.out",
      scrollTrigger: {
        trigger: "#formacao",
        start: "top 75%",
        once: true,
      },
    });

    // 6. Contato
    gsap.from(".contact-card", {
      y: 24,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: "#contato",
        start: "top 82%",
        once: true,
      },
    });
  });

  // Âncoras suaves com Lenis
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  const onAnchorClick = (e) => {
    const href = e.currentTarget.getAttribute("href");
    if (!href || href === "#") return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    if (lenis) {
      lenis.scrollTo(target, { offset: -40 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };
  anchorLinks.forEach((a) => a.addEventListener("click", onAnchorClick));

  return () => {
    ctx.revert();
    window.removeEventListener("scroll", updateNav);
    anchorLinks.forEach((a) => a.removeEventListener("click", onAnchorClick));
    if (lenis) lenis.destroy();
  };
}
