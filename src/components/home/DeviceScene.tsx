"use client";

import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type DeviceLayerId = "screen" | "software" | "ai" | "sensors" | "board";

export const DEVICE_LAYERS: {
  id: DeviceLayerId;
  code: string;
  label: string;
  detail: string;
}[] = [
  { id: "screen", code: "01", label: "Screen", detail: "Beveled glass & anodized frame" },
  { id: "software", code: "02", label: "Software", detail: "Real-time OS & interface layer" },
  { id: "ai", code: "03", label: "AI Chip", detail: "On-device neural compute NPU" },
  { id: "sensors", code: "04", label: "Sensors", detail: "LiDAR, IMU, thermal & audio array" },
  { id: "board", code: "05", label: "Board", detail: "Multi-layer PCB & CNC enclosure" },
];

function createSoftwareTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 320;
  const ctx = c.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#08080b";
  ctx.fillRect(0, 0, c.width, c.height);

  // Subtle UI grid
  ctx.strokeStyle = "rgba(244,244,246,0.06)";
  ctx.lineWidth = 1;
  for (let x = 32; x < c.width; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, c.height);
    ctx.stroke();
  }
  for (let y = 32; y < c.height; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(c.width, y);
    ctx.stroke();
  }

  // Header bar
  ctx.fillStyle = "rgba(244,244,246,0.06)";
  ctx.fillRect(20, 18, c.width - 40, 34);
  ctx.fillStyle = "#E10D0D";
  ctx.beginPath();
  ctx.arc(38, 35, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#F4F4F6";
  ctx.font = "700 13px ui-monospace, monospace";
  ctx.fillText("PHANTOMS OS // EDGE RUNTIME", 54, 40);
  ctx.fillStyle = "#8B8B93";
  ctx.font = "600 11px ui-monospace, monospace";
  ctx.fillText("LIVE · 60HZ", c.width - 104, 40);

  // Telemetry waveform card
  ctx.strokeStyle = "rgba(244,244,246,0.14)";
  ctx.strokeRect(20, 68, 310, 136);
  ctx.strokeStyle = "#E10D0D";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (let i = 0; i <= 48; i++) {
    const px = 32 + (i / 48) * 286;
    const py = 136 + Math.sin(i * 0.42) * 24 + Math.cos(i * 0.95) * 10;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();

  // Secondary bone waveform
  ctx.strokeStyle = "rgba(244,244,246,0.45)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  for (let i = 0; i <= 48; i++) {
    const px = 32 + (i / 48) * 286;
    const py = 152 + Math.cos(i * 0.35) * 14;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();

  // Right metrics cards
  const metrics = [
    ["NPU LOAD", "38%"],
    ["SENSORS", "ONLINE"],
    ["LATENCY", "4.2ms"],
  ];
  metrics.forEach(([k, v], i) => {
    const y = 68 + i * 48;
    ctx.fillStyle = "rgba(244,244,246,0.05)";
    ctx.fillRect(344, y, 148, 40);
    ctx.strokeStyle = "rgba(244,244,246,0.12)";
    ctx.lineWidth = 1;
    ctx.strokeRect(344, y, 148, 40);
    ctx.fillStyle = "#8B8B93";
    ctx.font = "600 9px ui-monospace, monospace";
    ctx.fillText(k, 354, y + 15);
    ctx.fillStyle = i === 0 ? "#E10D0D" : "#F4F4F6";
    ctx.font = "700 14px ui-monospace, monospace";
    ctx.fillText(v, 354, y + 32);
  });

  // Bottom bar segments
  for (let i = 0; i < 4; i++) {
    const x = 20 + i * 120;
    ctx.fillStyle = i === 0 ? "rgba(225,13,13,0.22)" : "rgba(244,244,246,0.05)";
    ctx.fillRect(x, 220, 112, 76);
    ctx.strokeStyle = i === 0 ? "#E10D0D" : "rgba(244,244,246,0.12)";
    ctx.strokeRect(x, 220, 112, 76);
    ctx.fillStyle = "#F4F4F6";
    ctx.font = "700 11px ui-monospace, monospace";
    ctx.fillText(["CORE", "VISION", "MESH", "SYNC"][i], x + 12, 248);
    ctx.fillStyle = "#8B8B93";
    ctx.font = "600 10px ui-monospace, monospace";
    ctx.fillText(["READY", "ACTIVE", "ENCRYPTED", "LOCAL"][i], x + 12, 272);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createChipTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#16161a";
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = "rgba(244,244,246,0.18)";
  ctx.lineWidth = 3;
  ctx.strokeRect(18, 18, 220, 220);

  // Subtle etched neural grid
  ctx.strokeStyle = "rgba(225,13,13,0.25)";
  ctx.lineWidth = 1;
  for (let i = 44; i <= 212; i += 24) {
    ctx.beginPath();
    ctx.moveTo(i, 36);
    ctx.lineTo(i, 220);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(36, i);
    ctx.lineTo(220, i);
    ctx.stroke();
  }

  ctx.fillStyle = "#101014";
  ctx.fillRect(58, 86, 140, 84);
  ctx.strokeStyle = "#E10D0D";
  ctx.lineWidth = 2;
  ctx.strokeRect(58, 86, 140, 84);

  ctx.fillStyle = "#F4F4F6";
  ctx.font = "800 22px ui-monospace, monospace";
  ctx.textAlign = "center";
  ctx.fillText("PH-AI", 128, 124);
  ctx.fillStyle = "#8B8B93";
  ctx.font = "600 12px ui-monospace, monospace";
  ctx.fillText("NEURAL NPU", 128, 150);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPcbTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 320;
  const ctx = c.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#0b0b0e";
  ctx.fillRect(0, 0, 512, 320);

  // Bus traces
  const drawTrace = (pts: [number, number][], color: string, width = 2) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.stroke();
    const last = pts[pts.length - 1];
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(last[0], last[1], width + 1.5, 0, Math.PI * 2);
    ctx.fill();
  };

  for (let i = 0; i < 8; i++) {
    const y = 38 + i * 34;
    drawTrace(
      [
        [34, y],
        [120 + i * 10, y],
        [156 + i * 10, y + (i % 2 === 0 ? 14 : -14)],
        [248, y + (i % 2 === 0 ? 14 : -14)],
      ],
      i === 2 || i === 5 ? "#E10D0D" : "rgba(244,244,246,0.22)",
      i === 2 || i === 5 ? 2.4 : 1.4,
    );
    drawTrace(
      [
        [478, y],
        [370 - i * 8, y],
        [340 - i * 8, y + (i % 2 === 0 ? -12 : 12)],
        [264, y + (i % 2 === 0 ? -12 : 12)],
      ],
      i === 3 ? "#E10D0D" : "rgba(244,244,246,0.18)",
      i === 3 ? 2.4 : 1.4,
    );
  }

  // Copper mounting pads in corners
  [
    [24, 24],
    [488, 24],
    [24, 296],
    [488, 296],
  ].forEach(([x, y]) => {
    ctx.strokeStyle = "#8B8B93";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, 8, 0, Math.PI * 2);
    ctx.stroke();
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function SmartDeviceRig({
  progressRef,
  activeLayer,
  isLight,
}: {
  progressRef: MutableRefObject<number>;
  activeLayer: DeviceLayerId | null;
  isLight: boolean;
}) {
  const root = useRef<THREE.Group>(null);
  const screenRef = useRef<THREE.Group>(null);
  const softwareRef = useRef<THREE.Group>(null);
  const aiRef = useRef<THREE.Group>(null);
  const sensorsRef = useRef<THREE.Group>(null);
  const boardRef = useRef<THREE.Group>(null);
  const ledRef = useRef<THREE.MeshStandardMaterial>(null);

  const smoothP = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });

  const textures = useMemo(() => {
    return {
      software: createSoftwareTexture(),
      chip: createChipTexture(),
      pcb: createPcbTexture(),
    };
  }, []);

  useEffect(() => {
    return () => {
      textures.software?.dispose();
      textures.chip?.dispose();
      textures.pcb?.dispose();
    };
  }, [textures]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointer.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const targetP = activeLayer ? Math.max(progressRef.current, 0.88) : progressRef.current;
    smoothP.current = THREE.MathUtils.lerp(smoothP.current, targetP, 1 - Math.exp(-dt * 7));
    const p = smoothP.current;
    const t = state.clock.elapsedTime;

    if (root.current) {
      // Assembled: calm low-profile hero angle; Exploded: crisp isometric teardown angle
      const targetRotX = THREE.MathUtils.lerp(0.56, 0.44, p) + pointer.current.y * 0.08;
      const targetRotY =
        THREE.MathUtils.lerp(-0.18, -0.52, p) +
        Math.sin(t * 0.45) * 0.08 +
        pointer.current.x * 0.14;
      const targetRotZ = THREE.MathUtils.lerp(0.02, 0.12, p);

      root.current.rotation.x = THREE.MathUtils.lerp(root.current.rotation.x, targetRotX, dt * 6);
      root.current.rotation.y = THREE.MathUtils.lerp(root.current.rotation.y, targetRotY, dt * 6);
      root.current.rotation.z = THREE.MathUtils.lerp(root.current.rotation.z, targetRotZ, dt * 6);

      // Fit cleanly on both 360px mobile and 1440px desktop viewports
      const fit = Math.min(1, state.viewport.width / 4.35);
      const restY = fit < 0.75 ? -1.08 : -1.2;
      // Rise from subtle lower-center position at p=0 into full center stage as it explodes
      root.current.position.y =
        THREE.MathUtils.lerp(restY, -0.02, p) + Math.sin(t * 1.1) * 0.04;
      const sc = THREE.MathUtils.lerp(0.84, 0.94, p) * fit;
      root.current.scale.setScalar(sc);
    }

    // Explode the 5 layers smoothly along vertical stack
    const spread = THREE.MathUtils.smoothstep(p, 0.08, 0.92);
    const bump = (id: DeviceLayerId) => (activeLayer === id ? 0.24 : 0);

    if (screenRef.current) {
      screenRef.current.position.y = THREE.MathUtils.lerp(0.24, 1.52, spread) + bump("screen");
      screenRef.current.position.z = THREE.MathUtils.lerp(0, 0.22, spread);
    }
    if (softwareRef.current) {
      softwareRef.current.position.y = THREE.MathUtils.lerp(0.2, 0.8, spread) + bump("software");
      softwareRef.current.position.z = THREE.MathUtils.lerp(0, 0.1, spread);
    }
    if (aiRef.current) {
      aiRef.current.position.y = THREE.MathUtils.lerp(0.01, 0.08, spread) + bump("ai");
    }
    if (sensorsRef.current) {
      sensorsRef.current.position.y = THREE.MathUtils.lerp(-0.06, -0.64, spread) + bump("sensors");
      sensorsRef.current.position.z = THREE.MathUtils.lerp(0, -0.08, spread);
    }
    if (boardRef.current) {
      boardRef.current.position.y = THREE.MathUtils.lerp(-0.15, -1.36, spread) + bump("board");
      boardRef.current.position.z = THREE.MathUtils.lerp(0, -0.18, spread);
    }

    if (ledRef.current) {
      ledRef.current.emissiveIntensity = 1.1 + Math.sin(t * 2.8) * 0.45;
    }
  });

  const chassisColor = isLight ? "#24242c" : "#2c2c35";
  const rimColor = isLight ? "#5b5b66" : "#6f6f7d";
  const accentFrame = isLight ? "#383842" : "#3a3a46";

  const highlight = (id: DeviceLayerId) => activeLayer === id;

  return (
    <group ref={root}>
      {/* 01 — SCREEN & MACHINED BEZEL RING (open glass window so OLED UI shines through) */}
      <group ref={screenRef}>
        {/* Four machined bezel rails forming an authentic open display frame */}
        {[
          { pos: [0, 0, -1.07] as [number, number, number], args: [3.44, 0.08, 0.14] as [number, number, number] },
          { pos: [0, 0, 1.07] as [number, number, number], args: [3.44, 0.08, 0.14] as [number, number, number] },
          { pos: [-1.65, 0, 0] as [number, number, number], args: [0.14, 0.08, 2.0] as [number, number, number] },
          { pos: [1.65, 0, 0] as [number, number, number], args: [0.14, 0.08, 2.0] as [number, number, number] },
        ].map((rail, i) => (
          <mesh key={`bezel-${i}`} position={rail.pos}>
            <boxGeometry args={rail.args} />
            <meshStandardMaterial
              color={highlight("screen") ? "#5e1515" : chassisColor}
              metalness={0.45}
              roughness={0.32}
              emissive={highlight("screen") ? "#E10D0D" : "#18181f"}
              emissiveIntensity={highlight("screen") ? 0.45 : 0.25}
            />
          </mesh>
        ))}
        {/* Crisp machined outer chamfer edge */}
        <mesh position={[0, 0.042, -1.12]}>
          <boxGeometry args={[3.44, 0.014, 0.025]} />
          <meshStandardMaterial color={highlight("screen") ? "#E10D0D" : rimColor} metalness={0.5} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.042, 1.12]}>
          <boxGeometry args={[3.44, 0.014, 0.025]} />
          <meshStandardMaterial color={highlight("screen") ? "#E10D0D" : rimColor} metalness={0.5} roughness={0.25} />
        </mesh>
        {/* Translucent cover glass pane */}
        <mesh position={[0, 0.02, 0]}>
          <boxGeometry args={[3.16, 0.018, 1.98]} />
          <meshStandardMaterial
            color={highlight("screen") ? "#E10D0D" : "#d8d8e0"}
            metalness={0.2}
            roughness={0.1}
            transparent
            opacity={highlight("screen") ? 0.24 : 0.14}
          />
        </mesh>
        {/* Red edge power indicator */}
        <mesh position={[1.42, 0.05, 1.07]}>
          <boxGeometry args={[0.28, 0.022, 0.05]} />
          <meshStandardMaterial
            ref={ledRef}
            color="#E10D0D"
            emissive="#E10D0D"
            emissiveIntensity={1.4}
          />
        </mesh>
      </group>

      {/* 02 — SOFTWARE INTERFACE LAYER */}
      <group ref={softwareRef}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[3.04, 1.88]} />
          <meshStandardMaterial
            map={textures.software ?? undefined}
            emissive="#ffffff"
            emissiveMap={textures.software ?? undefined}
            emissiveIntensity={highlight("software") ? 1.25 : 0.92}
            transparent
            opacity={0.96}
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* Slim luminous UI border frame */}
        <mesh position={[0, -0.015, 0]}>
          <boxGeometry args={[3.1, 0.016, 1.94]} />
          <meshStandardMaterial
            color={highlight("software") ? "#E10D0D" : rimColor}
            emissive={highlight("software") ? "#E10D0D" : "#7A0606"}
            emissiveIntensity={highlight("software") ? 0.95 : 0.35}
            wireframe
          />
        </mesh>
      </group>

      {/* 03 — AI COMPUTE CHIP (NPU) */}
      <group ref={aiRef}>
        {/* Interposer carrier */}
        <mesh>
          <boxGeometry args={[1.72, 0.065, 1.38]} />
          <meshStandardMaterial color="#2a2a33" metalness={0.42} roughness={0.36} />
        </mesh>
        {/* Silicon heat spreader with PH-AI laser etch */}
        <mesh position={[0, 0.07, 0]}>
          <boxGeometry args={[1.12, 0.095, 1.12]} />
          <meshStandardMaterial
            map={textures.chip ?? undefined}
            metalness={0.35}
            roughness={0.28}
            emissive="#ffffff"
            emissiveMap={textures.chip ?? undefined}
            emissiveIntensity={highlight("ai") ? 0.85 : 0.42}
          />
        </mesh>
        {/* Gold/metallic micro-pin rows around package */}
        {[-0.66, 0.66].map((x) => (
          <mesh key={`px-${x}`} position={[x, 0.03, 0]}>
            <boxGeometry args={[0.08, 0.03, 1.04]} />
            <meshStandardMaterial color="#d9b25f" metalness={0.55} roughness={0.28} emissive="#5c4617" emissiveIntensity={0.25} />
          </mesh>
        ))}
        {[-0.56, 0.56].map((z) => (
          <mesh key={`pz-${z}`} position={[0, 0.03, z]}>
            <boxGeometry args={[1.24, 0.03, 0.08]} />
            <meshStandardMaterial color="#d9b25f" metalness={0.55} roughness={0.28} emissive="#5c4617" emissiveIntensity={0.25} />
          </mesh>
        ))}
        {/* Pulsing neural core beacon */}
        <mesh position={[0, 0.125, 0.38]}>
          <boxGeometry args={[0.28, 0.02, 0.05]} />
          <meshStandardMaterial color="#E10D0D" emissive="#E10D0D" emissiveIntensity={1.6} />
        </mesh>
      </group>

      {/* 04 — SENSOR ARRAY MODULE */}
      <group ref={sensorsRef}>
        {/* Precision sensor bridge plate */}
        <mesh>
          <boxGeometry args={[2.86, 0.055, 1.66]} />
          <meshStandardMaterial
            color={highlight("sensors") ? "#4a1b1f" : accentFrame}
            metalness={0.42}
            roughness={0.34}
            emissive={highlight("sensors") ? "#7A0606" : "#15151b"}
            emissiveIntensity={highlight("sensors") ? 0.45 : 0.2}
          />
        </mesh>
        {/* Optical / LiDAR lens housing */}
        <group position={[-0.86, 0.09, 0]}>
          <mesh>
            <cylinderGeometry args={[0.34, 0.38, 0.14, 28]} />
            <meshStandardMaterial color="#2a2a33" metalness={0.45} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0.075, 0]}>
            <cylinderGeometry args={[0.24, 0.24, 0.03, 28]} />
            <meshStandardMaterial
              color="#E10D0D"
              emissive="#E10D0D"
              emissiveIntensity={highlight("sensors") ? 1.6 : 0.9}
              metalness={0.3}
              roughness={0.1}
            />
          </mesh>
        </group>
        {/* MEMS IMU + Thermal block */}
        <mesh position={[0.12, 0.08, -0.26]}>
          <boxGeometry args={[0.62, 0.11, 0.44]} />
          <meshStandardMaterial color="#4a4a56" metalness={0.45} roughness={0.3} />
        </mesh>
        <mesh position={[0.12, 0.08, 0.32]}>
          <boxGeometry args={[0.62, 0.09, 0.36]} />
          <meshStandardMaterial color="#34343f" metalness={0.45} roughness={0.35} />
        </mesh>
        {/* Dual ultrasonic / acoustic transducers */}
        {[-0.36, 0.36].map((z) => (
          <mesh key={`us-${z}`} position={[0.96, 0.08, z]}>
            <cylinderGeometry args={[0.2, 0.2, 0.12, 22]} />
            <meshStandardMaterial color="#a6a6b0" metalness={0.5} roughness={0.25} />
          </mesh>
        ))}
      </group>

      {/* 05 — MAIN PCB BOARD & CNC BASE CHASSIS */}
      <group ref={boardRef}>
        {/* Main multi-layer PCB */}
        <mesh position={[0, 0.04, 0]}>
          <boxGeometry args={[3.26, 0.06, 2.06]} />
          <meshStandardMaterial
            map={textures.pcb ?? undefined}
            metalness={0.28}
            roughness={0.45}
            emissive="#ffffff"
            emissiveMap={textures.pcb ?? undefined}
            emissiveIntensity={highlight("board") ? 0.72 : 0.42}
          />
        </mesh>
        {/* CNC anodized bottom enclosure */}
        <mesh position={[0, -0.05, 0]}>
          <boxGeometry args={[3.46, 0.11, 2.26]} />
          <meshStandardMaterial color={chassisColor} metalness={0.48} roughness={0.32} />
        </mesh>
        {/* Lower aluminum bevel highlight */}
        <mesh position={[0, -0.105, 1.12]}>
          <boxGeometry args={[3.46, 0.015, 0.025]} />
          <meshStandardMaterial color={highlight("board") ? "#E10D0D" : rimColor} metalness={0.5} roughness={0.25} />
        </mesh>
        {/* SMD component banks */}
        {[-1.18, -0.58, 0.58, 1.18].map((x) => (
          <mesh key={`smd-${x}`} position={[x, 0.1, -0.68]}>
            <boxGeometry args={[0.32, 0.07, 0.22]} />
            <meshStandardMaterial color="#42424e" metalness={0.45} roughness={0.35} />
          </mesh>
        ))}
        {/* GPIO header strip */}
        {Array.from({ length: 8 }).map((_, i) => (
          <mesh key={`pin-${i}`} position={[-1.05 + i * 0.3, 0.11, 0.78]}>
            <boxGeometry args={[0.06, 0.1, 0.06]} />
            <meshStandardMaterial color="#e0bc66" metalness={0.55} roughness={0.22} emissive="#5c4617" emissiveIntensity={0.25} />
          </mesh>
        ))}
        {/* USB-C power/data port */}
        <mesh position={[1.72, -0.02, 0]}>
          <boxGeometry args={[0.08, 0.09, 0.36]} />
          <meshStandardMaterial color="#b2b2bc" metalness={0.55} roughness={0.22} />
        </mesh>
      </group>
    </group>
  );
}

function canCreateWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") || c.getContext("webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function DeviceScene({
  progressRef,
  activeLayer,
  isLight,
}: {
  progressRef: MutableRefObject<number>;
  activeLayer: DeviceLayerId | null;
  isLight: boolean;
}) {
  const [webglReady, setWebglReady] = useState<boolean | null>(null);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setWebglReady(canCreateWebGL());
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  if (webglReady === false) {
    // Graceful no-WebGL architectural fallback
    return (
      <div className="pointer-events-none grid h-full w-full place-items-center opacity-50">
        <div className="flex flex-col items-center gap-3">
          {DEVICE_LAYERS.map((l, i) => (
            <div
              key={l.id}
              className="mono flex w-64 items-center justify-between rounded-full border border-line bg-surface px-4 py-2 text-[0.65rem] uppercase tracking-[0.16em] text-muted"
              style={{ transform: `translateY(${(i - 2) * 4}px)` }}
            >
              <span>{l.code}</span>
              <span className="text-fg">{l.label}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full" aria-hidden="true">
      {webglReady && (
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.7, 6.4], fov: 36, near: 0.1, far: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          style={{ width: "100%", height: "100%", background: "transparent" }}
        >
          <ambientLight intensity={isLight ? 1.5 : 1.15} />
          <hemisphereLight args={["#F4F4F6", "#1a1a22", isLight ? 1.1 : 0.85]} />
          <directionalLight position={[4, 7, 6]} intensity={isLight ? 2.8 : 2.6} color="#F4F4F6" />
          <directionalLight position={[-6, 3, -3]} intensity={1.9} color="#E10D0D" />
          <pointLight position={[0, 2.5, 4.5]} intensity={1.35} color="#F4F4F6" />
          <SmartDeviceRig
            progressRef={progressRef}
            activeLayer={activeLayer}
            isLight={isLight}
          />
        </Canvas>
      )}
    </div>
  );
}
