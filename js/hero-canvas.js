/**
 * Cena Three.js leve para o Hero: malha geométrica tecnológica + partículas discretas.
 * Pausa automaticamente fora da viewport e respeita prefers-reduced-motion.
 */
export async function initHeroCanvas(reducedMotion) {
  const canvas = document.getElementById("hero-canvas");
  if (!canvas || reducedMotion) return () => {};

  const THREE = await import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js");

  const container = canvas.parentElement;
  const scene = new THREE.Scene();

  const width = container.clientWidth || 400;
  const height = container.clientHeight || 400;

  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
  camera.position.z = 4.2;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height, false);

  // Objeto geométrico principal (Icosaedro wireframe)
  const geometry = new THREE.IcosahedronGeometry(1.25, 1);
  const wireframeMat = new THREE.MeshBasicMaterial({
    color: 0x3b82f6,
    wireframe: true,
    transparent: true,
    opacity: 0.45,
  });
  const mesh = new THREE.Mesh(geometry, wireframeMat);
  scene.add(mesh);

  // Núcleo interno sutil
  const coreGeo = new THREE.OctahedronGeometry(0.62, 0);
  const coreMat = new THREE.MeshBasicMaterial({
    color: 0x22d3ee,
    wireframe: true,
    transparent: true,
    opacity: 0.35,
  });
  const core = new THREE.Mesh(coreGeo, coreMat);
  scene.add(core);

  // Partículas discretas ao redor
  const particleCount = 60;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 4.5;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 4.5;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 3.0;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0x22d3ee,
    size: 0.035,
    transparent: true,
    opacity: 0.65,
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  let pointerX = 0;
  let pointerY = 0;
  let isVisible = true;
  let rafId = null;

  const onPointerMove = (e) => {
    const rect = container.getBoundingClientRect();
    pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.5;
    pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.5;
  };

  container.addEventListener("pointermove", onPointerMove, { passive: true });

  const observer = new IntersectionObserver(
    ([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible && !rafId) animate();
    },
    { threshold: 0.05 }
  );
  observer.observe(container);

  const onResize = () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };
  window.addEventListener("resize", onResize, { passive: true });

  const animate = () => {
    if (!isVisible) {
      rafId = null;
      return;
    }
    rafId = requestAnimationFrame(animate);

    mesh.rotation.y += 0.0035;
    mesh.rotation.x += 0.0018;
    core.rotation.y -= 0.005;
    core.rotation.z += 0.003;
    particles.rotation.y += 0.001;

    mesh.rotation.y += (pointerX - mesh.rotation.y * 0.1) * 0.02;
    mesh.rotation.x += (pointerY - mesh.rotation.x * 0.1) * 0.02;

    renderer.render(scene, camera);
  };

  animate();

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    observer.disconnect();
    container.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("resize", onResize);
    geometry.dispose();
    wireframeMat.dispose();
    coreGeo.dispose();
    coreMat.dispose();
    particleGeo.dispose();
    particleMat.dispose();
    renderer.dispose();
  };
}
