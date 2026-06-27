import * as THREE from 'three';
import { createIcons, Boxes, Mail, Send } from 'lucide';
import './styles.css';

createIcons({
  icons: {
    Boxes,
    Mail,
    Send,
  },
});

// Scroll animations with Intersection Observer
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px',
};

const fadeInObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
      entry.target.classList.remove('fade-out');
    }
  });
}, observerOptions);

// Add scroll animation classes to elements
document.querySelectorAll('.section, .project-card, .hero-panel').forEach((el) => {
  el.classList.add('scroll-animate');
  el.classList.add('fade-out');
  fadeInObserver.observe(el);
});

// Add CSS for scroll animations
const style = document.createElement('style');
style.textContent = `
  .scroll-animate {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }

  .fade-in {
    opacity: 1;
    transform: translateY(0);
  }

  .fade-out {
    opacity: 0;
    transform: translateY(30px);
  }

  @media (prefers-reduced-motion: reduce) {
    .scroll-animate {
      opacity: 1;
      transform: none;
      transition: none;
    }
  }

  .typing-text {
    display: inline-block;
    overflow: hidden;
    border-right: 2px solid var(--teal);
    white-space: nowrap;
    animation: typing 3s steps(30) 1s forwards, blink 0.75s step-end infinite;
  }

  @keyframes typing {
    from { width: 0; }
    to { width: 100%; }
  }

  @keyframes blink {
    from, to { border-color: transparent; }
    50% { border-color: var(--teal); }
  }

  .gradient-text {
    background: linear-gradient(90deg, var(--teal), var(--coral), var(--gold));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    background-size: 200% auto;
    animation: gradientMove 5s ease-in-out infinite;
  }

  @keyframes gradientMove {
    0%, 100% { background-position: 0% center; }
    50% { background-position: 100% center; }
  }

  @media (prefers-reduced-motion: reduce) {
    .typing-text {
      animation: none;
      border-right: none;
      white-space: normal;
    }

    .gradient-text {
      animation: none;
    }
  }
`;
document.head.appendChild(style);

// Apply gradient text to eyebrow
const eyebrow = document.querySelector('.eyebrow');
if (eyebrow) {
  eyebrow.classList.add('gradient-text');
}

// Add cursor glow effect
const cursorGlow = document.createElement('div');
cursorGlow.style.cssText = `
  position: fixed;
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(155, 244, 223, 0.15) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
  z-index: 1;
  transform: translate(-50%, -50%);
  transition: opacity 0.3s ease;
  opacity: 0;
`;
document.body.appendChild(cursorGlow);

document.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top = e.clientY + 'px';
  cursorGlow.style.opacity = '1';
});

document.addEventListener('mouseleave', () => {
  cursorGlow.style.opacity = '0';
});

// Reduce motion for cursor glow
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reducedMotion) {
  cursorGlow.style.display = 'none';
}

const canvas = document.querySelector('#portfolio-scene');
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
  powerPreference: 'high-performance',
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setClearColor(0x000000, 0);

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x09110f, 0.038);

const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 120);
camera.position.set(0, 1.8, 12);

const root = new THREE.Group();
scene.add(root);

const ambientLight = new THREE.AmbientLight(0xf5efe4, 1.6);
scene.add(ambientLight);

const keyLight = new THREE.DirectionalLight(0x9bf4df, 3);
keyLight.position.set(-4, 7, 6);
scene.add(keyLight);

const rimLight = new THREE.PointLight(0xff6b4a, 16, 28);
rimLight.position.set(5, 2, 5);
scene.add(rimLight);

const coreGeometry = new THREE.IcosahedronGeometry(1.85, 2);
const coreMaterial = new THREE.MeshStandardMaterial({
  color: 0x12211d,
  roughness: 0.28,
  metalness: 0.72,
  emissive: 0x0c3a34,
  emissiveIntensity: 0.28,
});
const core = new THREE.Mesh(coreGeometry, coreMaterial);
root.add(core);

const wireMaterial = new THREE.MeshBasicMaterial({
  color: 0x9bf4df,
  wireframe: true,
  transparent: true,
  opacity: 0.28,
});
const wireShell = new THREE.Mesh(new THREE.IcosahedronGeometry(2.05, 2), wireMaterial);
root.add(wireShell);

const ringMaterial = new THREE.MeshStandardMaterial({
  color: 0xf36c4f,
  roughness: 0.34,
  metalness: 0.55,
  emissive: 0x37130d,
  emissiveIntensity: 0.2,
});

const rings = [];
for (let i = 0; i < 4; i += 1) {
  const ring = new THREE.Mesh(new THREE.TorusGeometry(3.2 + i * 0.58, 0.018, 16, 144), ringMaterial);
  ring.rotation.x = Math.PI / 2 + i * 0.28;
  ring.rotation.y = i * 0.42;
  ring.userData.speed = 0.0018 + i * 0.00065;
  rings.push(ring);
  root.add(ring);
}

const nodeGeometry = new THREE.SphereGeometry(0.08, 16, 16);
const nodeMaterial = new THREE.MeshStandardMaterial({
  color: 0xf4d48d,
  roughness: 0.24,
  metalness: 0.45,
  emissive: 0x46390d,
  emissiveIntensity: 0.42,
});

const nodes = new THREE.Group();
const nodeCount = 42;
for (let i = 0; i < nodeCount; i += 1) {
  const mesh = new THREE.Mesh(nodeGeometry, nodeMaterial);
  const angle = (i / nodeCount) * Math.PI * 2;
  const radius = 4.8 + Math.sin(i * 1.7) * 0.9;
  mesh.position.set(Math.cos(angle) * radius, Math.sin(i * 0.87) * 1.7, Math.sin(angle) * radius);
  mesh.userData = {
    baseY: mesh.position.y,
    phase: i * 0.37,
  };
  nodes.add(mesh);
}
root.add(nodes);

const lineMaterial = new THREE.LineBasicMaterial({
  color: 0x91d6c7,
  transparent: true,
  opacity: 0.2,
});
const linePositions = new Float32Array(nodeCount * 3);
for (let i = 0; i < nodeCount; i += 1) {
  const node = nodes.children[i];
  linePositions[i * 3] = node.position.x;
  linePositions[i * 3 + 1] = node.position.y;
  linePositions[i * 3 + 2] = node.position.z;
}
const lineGeometry = new THREE.BufferGeometry();
lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
const constellation = new THREE.LineLoop(lineGeometry, lineMaterial);
root.add(constellation);

const starGeometry = new THREE.BufferGeometry();
const starCount = 650;
const starPositions = new Float32Array(starCount * 3);
for (let i = 0; i < starCount; i += 1) {
  const radius = 16 + Math.random() * 34;
  const theta = Math.random() * Math.PI * 2;
  const phi = Math.acos(2 * Math.random() - 1);
  starPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
  starPositions[i * 3 + 1] = radius * Math.cos(phi) * 0.55;
  starPositions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
}
starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
const stars = new THREE.Points(
  starGeometry,
  new THREE.PointsMaterial({
    color: 0xc9f5eb,
    size: 0.045,
    transparent: true,
    opacity: 0.48,
    depthWrite: false,
  }),
);
scene.add(stars);

// Add floating particles
const particleGeometry = new THREE.BufferGeometry();
const particleCount = 120;
const particlePositions = new Float32Array(particleCount * 3);
const particleSizes = new Float32Array(particleCount);

for (let i = 0; i < particleCount; i += 1) {
  const radius = 6 + Math.random() * 8;
  const theta = Math.random() * Math.PI * 2;
  const phi = Math.acos(2 * Math.random() - 1);
  particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
  particlePositions[i * 3 + 1] = radius * Math.cos(phi) * 0.3;
  particlePositions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
  particleSizes[i] = 0.05 + Math.random() * 0.08;
}

particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
particleGeometry.setAttribute('size', new THREE.BufferAttribute(particleSizes, 1));

const particleMaterial = new THREE.PointsMaterial({
  color: 0xff6b4a,
  size: 0.06,
  transparent: true,
  opacity: 0.6,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
});

const particles = new THREE.Points(particleGeometry, particleMaterial);
scene.add(particles);

const pointer = {
  x: 0,
  y: 0,
  targetX: 0,
  targetY: 0,
};

function updatePointer(event) {
  const x = event.clientX ?? event.touches?.[0]?.clientX ?? window.innerWidth / 2;
  const y = event.clientY ?? event.touches?.[0]?.clientY ?? window.innerHeight / 2;
  pointer.targetX = (x / window.innerWidth - 0.5) * 2;
  pointer.targetY = (y / window.innerHeight - 0.5) * 2;
}

window.addEventListener('pointermove', updatePointer, { passive: true });

function resize() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.position.z = width < 760 ? 14 : 12;
  camera.position.x = width < 900 ? 0 : 1.8;
  root.scale.setScalar(width < 760 ? 0.75 : 1);
  particles.scale.setScalar(width < 760 ? 0.6 : 1);
  camera.updateProjectionMatrix();
}

window.addEventListener('resize', resize);
resize();

const clock = new THREE.Clock();

function animate() {
  const elapsed = clock.getElapsedTime();
  pointer.x += (pointer.targetX - pointer.x) * 0.04;
  pointer.y += (pointer.targetY - pointer.y) * 0.04;

  const motion = reducedMotion ? 0.25 : 1;
  root.rotation.y = elapsed * 0.12 * motion + pointer.x * 0.18;
  root.rotation.x = Math.sin(elapsed * 0.18) * 0.08 * motion - pointer.y * 0.1;
  core.rotation.y = elapsed * 0.22 * motion;
  core.rotation.z = Math.sin(elapsed * 0.2) * 0.1;
  wireShell.rotation.x = elapsed * 0.16 * motion;
  wireShell.rotation.y = -elapsed * 0.2 * motion;
  stars.rotation.y = elapsed * 0.008 * motion;

  // Animate particles
  particles.rotation.y = elapsed * 0.03 * motion;
  particles.rotation.x = Math.sin(elapsed * 0.15) * 0.05 * motion;

  rings.forEach((ring, index) => {
    ring.rotation.z += ring.userData.speed * motion;
    ring.rotation.x += Math.sin(elapsed * 0.35 + index) * 0.0008 * motion;
  });

  nodes.children.forEach((node, index) => {
    node.position.y = node.userData.baseY + Math.sin(elapsed * 0.9 + node.userData.phase) * 0.12 * motion;
    linePositions[index * 3] = node.position.x;
    linePositions[index * 3 + 1] = node.position.y;
    linePositions[index * 3 + 2] = node.position.z;
  });
  lineGeometry.attributes.position.needsUpdate = true;

  camera.lookAt(pointer.x * 0.8, 0.3 - pointer.y * 0.35, 0);
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

animate();
