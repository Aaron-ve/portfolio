import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export interface DepartureUniformState {
  enginePower: number; // 0..1
  warpIntensity: number; // 0..1
  shipLiftY: number; // normalized offset
}

interface DepartureShaderCanvasProps {
  active: boolean;
  uniformStateRef: React.MutableRefObject<DepartureUniformState>;
}

const HYPERSPACE_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const HYPERSPACE_FRAGMENT = `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uEnginePower;
  uniform float uWarpIntensity;
  uniform vec2 uResolution;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(1.0, uResolution.y), 1.0);
    vec2 centered = (vUv - 0.5) * aspect;
    float dist = length(centered);
    float angle = atan(centered.y, centered.x);

    // Custom radial hyperspace tunnel rays (paced for smooth readable light passage)
    float rayIndex = floor((angle + 3.14159265) * 42.0);
    float raySeed = hash(vec2(rayIndex, 7.3));
    float rayPhase = fract(raySeed * 13.7 + uTime * (0.72 + raySeed * 1.05) * (0.25 + uWarpIntensity * 1.1));
    float rayStreak = smoothstep(0.18, 0.0, abs(dist - rayPhase * 1.35)) * smoothstep(0.05, 0.45, dist);
    float angularMask = pow(abs(sin(angle * 42.0 + raySeed * 6.28)), 6.0);

    vec3 warpColor = mix(vec3(0.05, 0.55, 0.98), vec3(0.75, 0.96, 1.0), raySeed);
    vec3 tunnel = warpColor * rayStreak * angularMask * uWarpIntensity * 1.45;

    // Central hyperspace core bloom
    float core = exp(-dist * (5.2 - uWarpIntensity * 3.1)) * uWarpIntensity * 0.95;
    tunnel += vec3(0.45, 0.88, 1.0) * core;

    // Atmospheric engine spill glow across the lower/center horizon during ignition
    float engineAura = exp(-dist * 2.6) * uEnginePower * 0.32;
    tunnel += vec3(0.15, 0.72, 1.0) * engineAura;

    float alpha = clamp(length(tunnel), 0.0, 0.95);
    gl_FragColor = vec4(tunnel, alpha);
  }
`;

export function DepartureShaderCanvas({
  active,
  uniformStateRef,
}: DepartureShaderCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeRef = useRef(active);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(68, width / height, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // 1. Custom GLSL Hyperspace & Engine Atmospheric Shader Plane
    const shaderUniforms = {
      uTime: { value: 0 },
      uEnginePower: { value: 0 },
      uWarpIntensity: { value: 0 },
      uResolution: { value: new THREE.Vector2(width, height) },
    };

    const quadGeo = new THREE.PlaneGeometry(2, 2);
    const quadMat = new THREE.ShaderMaterial({
      vertexShader: HYPERSPACE_VERTEX,
      fragmentShader: HYPERSPACE_FRAGMENT,
      uniforms: shaderUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const shaderMesh = new THREE.Mesh(quadGeo, quadMat);
    shaderMesh.frustumCulled = false;
    scene.add(shaderMesh);

    // 2. 3D Hyperspace Star Light-Trails (LineSegments stretching along Z)
    const starCount = 460;
    const linePositions = new Float32Array(starCount * 6);
    const lineColors = new Float32Array(starCount * 6);
    const starMeta = Array.from({ length: starCount }, () => ({
      x: (Math.random() - 0.5) * 42,
      y: (Math.random() - 0.5) * 28,
      z: -Math.random() * 140,
      speed: 0.6 + Math.random() * 1.1,
    }));

    const palette = [
      new THREE.Color('#ffffff'),
      new THREE.Color('#67e8f9'),
      new THREE.Color('#38bdf8'),
      new THREE.Color('#bae6fd'),
    ];

    for (let i = 0; i < starCount; i++) {
      const c = palette[i % palette.length];
      lineColors[i * 6] = c.r;
      lineColors[i * 6 + 1] = c.g;
      lineColors[i * 6 + 2] = c.b;
      lineColors[i * 6 + 3] = c.r * 0.2;
      lineColors[i * 6 + 4] = c.g * 0.6;
      lineColors[i * 6 + 5] = c.b;
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    lineGeo.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));

    const lineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
    });
    const starTrails = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(starTrails);

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      shaderUniforms.uResolution.value.set(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      const dt = Math.min(0.05, clock.getDelta());
      const elapsed = clock.getElapsedTime();
      const state = uniformStateRef.current;

      shaderUniforms.uTime.value = elapsed;
      shaderUniforms.uEnginePower.value = state.enginePower;
      shaderUniforms.uWarpIntensity.value = state.warpIntensity;

      const trailFactor = state.enginePower * 0.35 + state.warpIntensity * 1.4;
      lineMat.opacity = activeRef.current ? Math.min(0.95, trailFactor) : 0;

      if (activeRef.current && trailFactor > 0.01) {
        const posAttr = lineGeo.getAttribute('position') as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;
        const speedMult = 8 + state.enginePower * 18 + state.warpIntensity * 72;
        const tailLen = 0.7 + state.enginePower * 4.5 + state.warpIntensity * 24;

        // Cinematic camera FOV kick during hyperspace acceleration
        const targetFov = 68 + state.warpIntensity * 28;
        if (Math.abs(camera.fov - targetFov) > 0.1) {
          camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, 0.06);
          camera.updateProjectionMatrix();
        }

        for (let i = 0; i < starCount; i++) {
          const s = starMeta[i];
          s.z += s.speed * speedMult * dt;
          if (s.z > 6) {
            s.z = -140;
            s.x = (Math.random() - 0.5) * 42;
            s.y = (Math.random() - 0.5) * 28;
          }
          const idx = i * 6;
          arr[idx] = s.x;
          arr[idx + 1] = s.y - state.shipLiftY * 4;
          arr[idx + 2] = s.z;
          arr[idx + 3] = s.x;
          arr[idx + 4] = s.y - state.shipLiftY * 4;
          arr[idx + 5] = s.z - tailLen * s.speed;
        }
        posAttr.needsUpdate = true;
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      quadGeo.dispose();
      quadMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      renderer.dispose();
    };
  }, [uniformStateRef]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[25] transition-opacity duration-300 ${
        active ? 'opacity-100' : 'opacity-0'
      }`}
    />
  );
}
