/* ==========================================================
   hero-3d.js — Three.js floating food orb scene
   Requires: THREE (loaded globally via CDN script tag)
   ========================================================== */
export function initHeroScene() {
  const canvas = document.getElementById('hero-3d');
  if (!canvas || !window.THREE) return;
  const THREE = window.THREE;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 8;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Lighting
  const ambient = new THREE.AmbientLight(0xffe8c0, 0.4);
  scene.add(ambient);
  const key = new THREE.PointLight(0xf5d28b, 1.5, 20);
  key.position.set(5, 5, 5);
  scene.add(key);
  const rim = new THREE.PointLight(0xd4a661, 0.8, 20);
  rim.position.set(-5, -3, 4);
  scene.add(rim);

  // Floating orbs (food-toned)
  const orbs = [];
  const colors = [0xd4a661, 0xb8893c, 0x8a4a2a, 0xc8853a, 0xf5d28b];
  const positions = [
    [-4, 2, -2], [4.5, -1, -1], [-3, -2, 0],
    [3, 2.5, -3], [0, -3, -4], [5, 1, -5]
  ];
  positions.forEach((pos, i) => {
    const geo = new THREE.IcosahedronGeometry(0.4 + Math.random() * 0.5, 1);
    const mat = new THREE.MeshStandardMaterial({
      color: colors[i % colors.length],
      roughness: 0.3,
      metalness: 0.6,
      emissive: colors[i % colors.length],
      emissiveIntensity: 0.08,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...pos);
    mesh.userData = {
      basePos: [...pos],
      speed: 0.3 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.01,
    };
    scene.add(mesh);
    orbs.push(mesh);
  });

  // Central torus (the "hero food")
  const heroGeo = new THREE.TorusGeometry(1.2, 0.4, 16, 64);
  const heroMat = new THREE.MeshStandardMaterial({
    color: 0xd4a661,
    roughness: 0.2,
    metalness: 0.8,
    emissive: 0xd4a661,
    emissiveIntensity: 0.15,
  });
  const hero = new THREE.Mesh(heroGeo, heroMat);
  hero.position.set(-2, 0.5, -3);
  scene.add(hero);

  // Mouse-driven parallax
  let mx = 0, my = 0;
  window.addEventListener('mousemove', (e) => {
    mx = (e.clientX / window.innerWidth) * 2 - 1;
    my = -(e.clientY / window.innerHeight) * 2 + 1;
  });
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const t0 = performance.now();
  function animate() {
    const t = (performance.now() - t0) / 1000;
    orbs.forEach(o => {
      const [bx, by] = o.userData.basePos;
      o.position.y = by + Math.sin(t * o.userData.speed + o.userData.phase) * 0.3;
      o.position.x = bx + Math.cos(t * o.userData.speed * 0.7 + o.userData.phase) * 0.2;
      o.rotation.x += o.userData.rotSpeed;
      o.rotation.y += o.userData.rotSpeed * 0.7;
    });
    hero.rotation.y = t * 0.3;
    hero.rotation.x = Math.sin(t * 0.4) * 0.3;
    camera.position.x += (mx * 0.5 - camera.position.x) * 0.04;
    camera.position.y += (my * 0.3 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();

  // Subtle parallax on scroll
  window.addEventListener('scroll', () => {
    canvas.style.transform = `translateY(${window.scrollY * 0.3}px)`;
  });
}
