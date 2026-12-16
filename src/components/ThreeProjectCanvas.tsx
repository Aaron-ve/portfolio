import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ThreeProjectCanvasProps {
  projectId: 'optiscio' | 'frugace' | 'pawlity';
}

export function ThreeProjectCanvas({ projectId }: ThreeProjectCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 256;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 5.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(
      projectId === 'optiscio' ? 0x34d399 : projectId === 'frugace' ? 0xf59e0b : 0x38bdf8,
      3.4,
      14
    );
    rimLight.position.set(-3, -2, 3);
    scene.add(rimLight);

    const root = new THREE.Group();
    scene.add(root);

    // Subtle background orbital particles
    const particleGeo = new THREE.BufferGeometry();
    const particleCount = 65;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 1.8 + Math.random() * 1.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;
      pPositions[i * 3] = r * Math.cos(theta) * Math.cos(phi);
      pPositions[i * 3 + 1] = r * Math.sin(phi);
      pPositions[i * 3 + 2] = r * Math.sin(theta) * Math.cos(phi);
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: projectId === 'frugace' ? 0xfbbf24 : projectId === 'optiscio' ? 0x34d399 : 0x38bdf8,
      size: 0.055,
      transparent: true,
      opacity: 0.75,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    root.add(particles);

    if (projectId === 'optiscio') {
      // Sculpted 3D 3-petal Optiscio nutrition emblem + glowing core + orbital ring
      const petalColors = [0x4ade80, 0xf43f5e, 0x22d3ee];
      petalColors.forEach((hex, idx) => {
        const petalGeo = new THREE.SphereGeometry(0.62, 32, 32);
        petalGeo.scale(0.68, 1.32, 0.34);
        const petalMat = new THREE.MeshStandardMaterial({
          color: hex,
          metalness: 0.35,
          roughness: 0.22,
          emissive: hex,
          emissiveIntensity: 0.18,
        });
        const petal = new THREE.Mesh(petalGeo, petalMat);
        const angle = (idx * Math.PI * 2) / 3 + Math.PI / 6;
        petal.position.set(Math.cos(angle) * 0.62, Math.sin(angle) * 0.62, 0);
        petal.rotation.z = angle - Math.PI / 2;
        root.add(petal);
      });

      const coreGeo = new THREE.OctahedronGeometry(0.32, 1);
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.85,
        roughness: 0.1,
      });
      root.add(new THREE.Mesh(coreGeo, coreMat));

      const ringGeo = new THREE.TorusGeometry(1.52, 0.025, 16, 80);
      const ringMat = new THREE.MeshStandardMaterial({
        color: 0x34d399,
        emissive: 0x34d399,
        emissiveIntensity: 0.5,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 3;
      root.add(ring);
    } else if (projectId === 'frugace') {
      // 3D Isometric Glowing Crate + Orbiting Deal Satellites
      const boxGeo = new THREE.BoxGeometry(1.35, 1.25, 1.35);
      const boxMat = new THREE.MeshStandardMaterial({
        color: 0xd97706,
        metalness: 0.5,
        roughness: 0.25,
      });
      const crate = new THREE.Mesh(boxGeo, boxMat);
      root.add(crate);

      const wireGeo = new THREE.EdgesGeometry(boxGeo);
      const wireMat = new THREE.LineBasicMaterial({ color: 0xfde68a });
      crate.add(new THREE.LineSegments(wireGeo, wireMat));

      // Floating glowing price prism above crate
      const prismGeo = new THREE.OctahedronGeometry(0.45, 0);
      const prismMat = new THREE.MeshStandardMaterial({
        color: 0xfbbf24,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.55,
        metalness: 0.6,
        roughness: 0.15,
      });
      const prism = new THREE.Mesh(prismGeo, prismMat);
      prism.position.y = 1.22;
      root.add(prism);

      const ringGeo = new THREE.TorusGeometry(1.58, 0.024, 16, 80);
      const ringMat = new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.45,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = 1.1;
      root.add(ring);
    } else {
      // Pawlity: 3D Metallic Medallion Crest + Paw Relief + 4 Surface Orbiters
      const discGeo = new THREE.CylinderGeometry(1.18, 1.18, 0.22, 48);
      const discMat = new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        metalness: 0.78,
        roughness: 0.22,
      });
      const disc = new THREE.Mesh(discGeo, discMat);
      disc.rotation.x = Math.PI / 2;
      root.add(disc);

      const rimGeo = new THREE.TorusGeometry(1.22, 0.08, 20, 64);
      const goldMat = new THREE.MeshStandardMaterial({
        color: 0xfbbf24,
        metalness: 0.88,
        roughness: 0.18,
        emissive: 0xd97706,
        emissiveIntensity: 0.18,
      });
      root.add(new THREE.Mesh(rimGeo, goldMat));

      // Paw pad relief on front & back
      const padGeo = new THREE.SphereGeometry(0.32, 24, 24);
      padGeo.scale(1.1, 0.9, 0.45);
      const padFront = new THREE.Mesh(padGeo, goldMat);
      padFront.position.set(0, -0.15, 0.12);
      root.add(padFront);

      const toeOffsets = [
        [-0.36, 0.3],
        [-0.12, 0.44],
        [0.12, 0.44],
        [0.36, 0.3],
      ];
      toeOffsets.forEach(([tx, ty]) => {
        const toe = new THREE.Mesh(new THREE.SphereGeometry(0.13, 18, 18), goldMat);
        toe.scale.set(1, 1.15, 0.55);
        toe.position.set(tx, ty, 0.14);
        root.add(toe);
      });

      const outerRing = new THREE.Mesh(
        new THREE.TorusGeometry(1.62, 0.02, 16, 80),
        new THREE.MeshStandardMaterial({
          color: 0x38bdf8,
          emissive: 0x38bdf8,
          emissiveIntensity: 0.5,
        })
      );
      outerRing.rotation.y = 0.55;
      root.add(outerRing);
    }

    // Drag-to-orbit physics with inertia
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let velX = 0.008;
    let velY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      container.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      velX = dx * 0.012;
      velY = dy * 0.012;
      root.rotation.y += velX;
      root.rotation.x += velY;
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      if (container.hasPointerCapture(e.pointerId)) {
        container.releasePointerCapture(e.pointerId);
      }
    };

    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointercancel', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 380;
      const h = container.clientHeight || 256;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();
      if (!isDragging) {
        root.rotation.y += velX;
        root.rotation.x += velY;
        // Ease velocity back toward gentle idle spin
        velX = THREE.MathUtils.lerp(velX, 0.0065, 0.04);
        velY = THREE.MathUtils.lerp(velY, 0, 0.06);
        root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, Math.sin(t * 0.8) * 0.14, 0.03);
      }
      root.position.y = Math.sin(t * 1.4) * 0.07;
      particles.rotation.y = -t * 0.18;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointercancel', onPointerUp);
      renderer.dispose();
    };
  }, [projectId]);

  return (
    <div
      ref={containerRef}
      className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
    />
  );
}
