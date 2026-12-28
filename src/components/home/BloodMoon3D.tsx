"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import * as THREE from "three";

type Props = {
  scrollProgressRef: MutableRefObject<number>;
  className?: string;
};

// Deterministic PRNG so the Moon's craters & maria are identical on every render
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Tileable 2D value noise in equirectangular space for lunar highlands & maria
function buildNoiseGrid(size: number, rand: () => number) {
  const grid = new Float32Array(size * size);
  for (let i = 0; i < grid.length; i++) grid[i] = rand();
  return (u: number, v: number) => {
    const x = ((u % 1) + 1) % 1 * size;
    const y = Math.min(Math.max(v, 0), 0.9999) * size;
    const x0 = Math.floor(x) % size;
    const y0 = Math.floor(y) % size;
    const x1 = (x0 + 1) % size;
    const y1 = Math.min(y0 + 1, size - 1);
    const fx = x - Math.floor(x);
    const fy = y - Math.floor(y);
    const sx = fx * fx * (3 - 2 * fx);
    const sy = fy * fy * (3 - 2 * fy);
    const n00 = grid[y0 * size + x0];
    const n10 = grid[y0 * size + x1];
    const n01 = grid[y1 * size + x0];
    const n11 = grid[y1 * size + x1];
    const nx0 = n00 + (n10 - n00) * sx;
    const nx1 = n01 + (n11 - n01) * sx;
    return nx0 + (nx1 - nx0) * sy;
  };
}

function createLunarTextures() {
  const W = 1024;
  const H = 512;
  const rand = mulberry32(20260409);

  const n1 = buildNoiseGrid(8, rand);
  const n2 = buildNoiseGrid(18, rand);
  const n3 = buildNoiseGrid(42, rand);
  const n4 = buildNoiseGrid(96, rand);

  // Height buffer in [0, 1]
  const height = new Float32Array(W * H);
  const maria = new Float32Array(W * H);

  for (let y = 0; y < H; y++) {
    const v = y / H;
    for (let x = 0; x < W; x++) {
      const u = x / W;
      const base =
        n1(u, v) * 0.5 +
        n2(u, v) * 0.28 +
        n3(u, v) * 0.14 +
        n4(u, v) * 0.08;
      // Large dark lunar maria basins (Sea of Tranquility style patches)
      const mVal = n1(u + 0.17, v + 0.09) * 0.68 + n2(u + 0.4, v + 0.3) * 0.32;
      const mMask = Math.max(0, Math.min(1, (mVal - 0.48) * 3.2));
      maria[y * W + x] = mMask;
      height[y * W + x] = base * (1 - mMask * 0.32);
    }
  }

  // Stamp realistic 3D impact craters (dark recessed floor + bright raised rim)
  type Crater = { cx: number; cy: number; r: number; depth: number; ray: boolean };
  const craters: Crater[] = [];
  // Hero large craters
  for (let i = 0; i < 18; i++) {
    craters.push({
      cx: rand(),
      cy: 0.16 + rand() * 0.68,
      r: 0.024 + rand() * 0.044,
      depth: 0.34 + rand() * 0.22,
      ray: i < 5,
    });
  }
  // Medium craters
  for (let i = 0; i < 55; i++) {
    craters.push({
      cx: rand(),
      cy: 0.1 + rand() * 0.8,
      r: 0.009 + rand() * 0.018,
      depth: 0.26 + rand() * 0.2,
      ray: false,
    });
  }
  // Micro pockmarks
  for (let i = 0; i < 140; i++) {
    craters.push({
      cx: rand(),
      cy: 0.06 + rand() * 0.88,
      r: 0.003 + rand() * 0.007,
      depth: 0.18 + rand() * 0.14,
      ray: false,
    });
  }

  for (const c of craters) {
    const latScale = Math.max(0.35, Math.sin(c.cy * Math.PI));
    const rx = (c.r / latScale) * W;
    const ry = c.r * H;
    const minY = Math.max(0, Math.floor(c.cy * H - ry * 1.45));
    const maxY = Math.min(H - 1, Math.ceil(c.cy * H + ry * 1.45));
    const minX = Math.floor(c.cx * W - rx * 1.45);
    const maxX = Math.ceil(c.cx * W + rx * 1.45);

    for (let y = minY; y <= maxY; y++) {
      const dy = (y - c.cy * H) / ry;
      for (let gx = minX; gx <= maxX; gx++) {
        const x = ((gx % W) + W) % W;
        const dx = (gx - c.cx * W) / rx;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d > 1.45) continue;

        const idx = y * W + x;
        if (d < 0.78) {
          // Concave crater bowl
          const t = d / 0.78;
          const bowl = (t * t - 1) * c.depth;
          // Subtle central peak on large craters
          const peak = c.r > 0.036 && d < 0.16 ? (1 - d / 0.16) * 0.14 : 0;
          height[idx] = Math.max(0.02, Math.min(1, height[idx] + bowl + peak));
        } else {
          // Raised crater rim sloping smoothly into surrounding regolith
          const t = (d - 0.78) / 0.67;
          const rim = Math.sin(t * Math.PI) * (1 - t * 0.6) * c.depth * 0.62;
          height[idx] = Math.max(0.02, Math.min(1, height[idx] + rim));
        }
      }
    }
  }

  const albedoCanvas = document.createElement("canvas");
  albedoCanvas.width = W;
  albedoCanvas.height = H;
  const aCtx = albedoCanvas.getContext("2d")!;
  const aImg = aCtx.createImageData(W, H);

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = W;
  bumpCanvas.height = H;
  const bCtx = bumpCanvas.getContext("2d")!;
  const bImg = bCtx.createImageData(W, H);

  for (let i = 0; i < W * H; i++) {
    const h = height[i];
    const m = maria[i];
    // Cool bone-silver regolith (#e6e6ee) with dark basalt maria (#636370)
    // and ultra-subtle warm tint so Phantom Red rim lighting harmonizes cleanly
    const tone = Math.max(0.24, Math.min(0.96, 0.44 + h * 0.46 - m * 0.28));
    const r = Math.round(tone * 238);
    const g = Math.round(tone * 235);
    const b = Math.round(tone * 240);

    const p = i * 4;
    aImg.data[p] = r;
    aImg.data[p + 1] = g;
    aImg.data[p + 2] = b;
    aImg.data[p + 3] = 255;

    const bh = Math.round(Math.max(0, Math.min(1, h)) * 255);
    bImg.data[p] = bh;
    bImg.data[p + 1] = bh;
    bImg.data[p + 2] = bh;
    bImg.data[p + 3] = 255;
  }

  aCtx.putImageData(aImg, 0, 0);
  bCtx.putImageData(bImg, 0, 0);

  const colorMap = new THREE.CanvasTexture(albedoCanvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.wrapS = THREE.RepeatWrapping;
  colorMap.needsUpdate = true;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.needsUpdate = true;

  return { colorMap, bumpMap };
}

export function BloodMoon3D({ scrollProgressRef, className }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const canvas = renderer.domElement;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    host.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, 4.35);

    const { colorMap, bumpMap } = createLunarTextures();

    // 1. Real 3D Cratered Moon Sphere
    const moonGeo = new THREE.SphereGeometry(1.06, 64, 64);
    const moonMat = new THREE.MeshStandardMaterial({
      map: colorMap,
      bumpMap,
      bumpScale: 0.055,
      roughness: 0.92,
      metalness: 0.02,
    });
    const moon = new THREE.Mesh(moonGeo, moonMat);
    moon.rotation.set(0.14, -0.55, 0.06);
    scene.add(moon);

    // 2. Crimson Eclipse Fresnel Atmospheric Rim Shell (like theseif.com halo, in Phantom Red)
    const atmoGeo = new THREE.SphereGeometry(1.28, 64, 64);
    const atmoMat = new THREE.ShaderMaterial({
      uniforms: {
        uColorInner: { value: new THREE.Color("#E10D0D") },
        uColorOuter: { value: new THREE.Color("#7A0606") },
      },
      vertexShader: /* glsl */ `
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColorInner;
        uniform vec3 uColorOuter;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          // BackSide normals point outward; -vNormal faces camera, so dot is 0 at outer edge (soft zero-edge falloff)
          float intensity = clamp(dot(-vNormal, vViewDir), 0.0, 1.0);
          float glow = pow(intensity, 3.8) * 1.55;
          vec3 col = mix(uColorOuter, uColorInner, smoothstep(0.18, 0.85, intensity));
          gl_FragColor = vec4(col, clamp(glow, 0.0, 0.9));
        }
      `,
      side: THREE.BackSide,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const atmosphere = new THREE.Mesh(atmoGeo, atmoMat);
    scene.add(atmosphere);

    // 3. Subtle Front Crimson Rim Fresnel on the Moon's Dark Edge
    const rimGeo = new THREE.SphereGeometry(1.066, 64, 64);
    const rimMat = new THREE.ShaderMaterial({
      uniforms: {
        uRim: { value: new THREE.Color("#E10D0D") },
      },
      vertexShader: /* glsl */ `
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uRim;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          float fresnel = pow(1.0 - max(dot(vNormal, vViewDir), 0.0), 3.6);
          gl_FragColor = vec4(uRim, fresnel * 0.72);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const rimMesh = new THREE.Mesh(rimGeo, rimMat);
    scene.add(rimMesh);

    // 4. Cinematic Three-Point Lunar Lighting
    // Key light from upper-left creates realistic lunar crescent shadow on lower-right
    const keyLight = new THREE.DirectionalLight("#f4f4f8", 2.75);
    keyLight.position.set(-2.6, 1.75, 2.5);
    scene.add(keyLight);

    // Crimson rim backlight catches deep craters along the shadow terminator
    const redRimLight = new THREE.DirectionalLight("#E10D0D", 2.2);
    redRimLight.position.set(2.4, -1.2, -1.6);
    scene.add(redRimLight);

    // Deep subtle ambient fill so the shadowed lunar hemisphere stays dimensional
    const ambient = new THREE.AmbientLight("#23181c", 0.42);
    scene.add(ambient);

    const resize = () => {
      const w = host.clientWidth || host.getBoundingClientRect().width;
      const h = host.clientHeight || host.getBoundingClientRect().height;
      const size = Math.max(360, Math.round(Math.min(w, h)));
      renderer.setSize(size, size, false);
      camera.aspect = 1;
      camera.updateProjectionMatrix();
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(host);

    // Subtle cursor light parallax
    let targetPx = 0;
    let targetPy = 0;
    let px = 0;
    let py = 0;
    const onPointerMove = (e: PointerEvent) => {
      targetPx = (e.clientX / window.innerWidth - 0.5) * 2;
      targetPy = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 },
    );
    io.observe(host);

    let rafId = 0;
    let drift = 0;

    const renderFrame = () => {
      const scrollP = scrollProgressRef.current || 0;
      if (!reduceMotion) {
        drift += 0.0014;
      }
      px += (targetPx - px) * 0.05;
      py += (targetPy - py) * 0.05;

      // 3D lunar rotation driven by continuous drift + GSAP ScrollTrigger scrub + subtle cursor tilt
      moon.rotation.y = -0.55 + drift + scrollP * 1.9 + px * 0.16;
      moon.rotation.x = 0.14 + scrollP * 0.24 + py * 0.1;

      // Subtle key-light shift across craters as you scroll
      keyLight.position.x = -2.6 + scrollP * 1.4 - px * 0.5;
      keyLight.position.y = 1.75 - scrollP * 0.5 - py * 0.4;

      renderer.render(scene, camera);
    };

    // Always draw first frame immediately (including under prefers-reduced-motion)
    renderFrame();

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (!inView) return;
      renderFrame();
    };
    if (!reduceMotion) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      moonGeo.dispose();
      moonMat.dispose();
      atmoGeo.dispose();
      atmoMat.dispose();
      rimGeo.dispose();
      rimMat.dispose();
      colorMap.dispose();
      bumpMap.dispose();
      renderer.dispose();
      if (canvas.parentElement === host) host.removeChild(canvas);
    };
  }, [scrollProgressRef]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={className}
      style={{
        filter:
          "drop-shadow(0 0 28px rgba(225,13,13,0.48)) drop-shadow(0 0 72px rgba(122,6,6,0.34))",
      }}
    />
  );
}
