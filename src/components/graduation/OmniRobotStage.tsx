"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RotateCcw } from "lucide-react";

export type OmniPolicyId = "walk" | "sit" | "balance" | "kick" | "greet" | "recovery";

export type OmniShellId = "ink" | "bone" | "crimson" | "ash";

export const OMNI_POLICIES: {
  id: OmniPolicyId;
  label: string;
  ar: string;
  file: string;
  desc: string;
  hz: string;
}[] = [
  {
    id: "walk",
    label: "Walk",
    ar: "مشي متوازن",
    file: "omni_walk_v2.onnx",
    desc: "Velocity-tracking biped gait trained in MuJoCo with smooth hip/knee coordination.",
    hz: "50 Hz",
  },
  {
    id: "sit",
    label: "Sit & Stand",
    ar: "جلوس ووقوف",
    file: "omni_squat_v1.onnx",
    desc: "Controlled knee crouch into desk-rest stance and clean vertical recovery.",
    hz: "50 Hz",
  },
  {
    id: "balance",
    label: "Balance",
    ar: "توازن نشط",
    file: "omni_imu_stab.onnx",
    desc: "Active dual-IMU sway compensation with horizon-locked head tracking.",
    hz: "50 Hz",
  },
  {
    id: "kick",
    label: "Kick",
    ar: "ركلة ديناميكية",
    file: "omni_kick_v1.onnx",
    desc: "Single-leg weight transfer, rear wind-up and crisp forward strike.",
    hz: "50 Hz",
  },
  {
    id: "greet",
    label: "Greet",
    ar: "تحية وتفاعل",
    file: "omni_express_v2.onnx",
    desc: "Expressive head tilt, twin-antenna bob and playful double-hop greeting.",
    hz: "50 Hz",
  },
  {
    id: "recovery",
    label: "Get Back Up",
    ar: "نهوض تلقائي",
    file: "omni_recover_v1.onnx",
    desc: "Self-righting recovery policy after a fall — tucks legs and pops upright.",
    hz: "50 Hz",
  },
];

export const OMNI_SHELLS: {
  id: OmniShellId;
  name: string;
  swatch: string;
  body: number;
  secondary: number;
  joint: number;
  accent: number;
  visor: number;
}[] = [
  {
    id: "ink",
    name: "Phantom Ink",
    swatch: "#15151b",
    body: 0x16161d,
    secondary: 0x262630,
    joint: 0x0b0b0e,
    accent: 0xe10d0d,
    visor: 0x050507,
  },
  {
    id: "bone",
    name: "Bone Studio",
    swatch: "#f1f1f4",
    body: 0xf1f1f4,
    secondary: 0xd8d8e0,
    joint: 0x1c1c22,
    accent: 0xe10d0d,
    visor: 0x09090d,
  },
  {
    id: "crimson",
    name: "Crimson Core",
    swatch: "#e10d0d",
    body: 0xd81010,
    secondary: 0x16161c,
    joint: 0x0d0d12,
    accent: 0xf4f4f6,
    visor: 0x060609,
  },
  {
    id: "ash",
    name: "Ash Alloy",
    swatch: "#8b8b93",
    body: 0x8b8b95,
    secondary: 0x2c2c34,
    joint: 0x17171d,
    accent: 0xe10d0d,
    visor: 0x07070a,
  },
];

export function OmniRobotStage({
  policy: controlledPolicy,
  onPolicyChange,
  shell: controlledShell,
  onShellChange,
  compact = false,
  showControls = true,
  heightClass = "h-[430px] sm:h-[500px]",
}: {
  policy?: OmniPolicyId;
  onPolicyChange?: (p: OmniPolicyId) => void;
  shell?: OmniShellId;
  onShellChange?: (s: OmniShellId) => void;
  compact?: boolean;
  showControls?: boolean;
  heightClass?: string;
}) {
  const [internalPolicy, setInternalPolicy] = useState<OmniPolicyId>("walk");
  const [internalShell, setInternalShell] = useState<OmniShellId>("bone");
  const [telemetry, setTelemetry] = useState({ pitch: "0.4°", roll: "-0.2°", torque: "1.8 Nm" });

  const policy = controlledPolicy ?? internalPolicy;
  const shell = controlledShell ?? internalShell;

  const setPolicy = (p: OmniPolicyId) => {
    setInternalPolicy(p);
    onPolicyChange?.(p);
  };
  const setShell = (s: OmniShellId) => {
    setInternalShell(s);
    onShellChange?.(s);
  };

  const policyRef = useRef<OmniPolicyId>(policy);
  const shellRef = useRef<OmniShellId>(shell);
  const policyTimeRef = useRef(0);
  const orbitRef = useRef({ yaw: 0.42, pitch: 0.18, targetYaw: 0.42, targetPitch: 0.18, dragging: false, lastX: 0, lastY: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const matsRef = useRef<{
    body?: THREE.MeshStandardMaterial;
    secondary?: THREE.MeshStandardMaterial;
    joint?: THREE.MeshStandardMaterial;
    accent?: THREE.MeshStandardMaterial;
  }>({});

  useEffect(() => {
    policyRef.current = policy;
    policyTimeRef.current = 0;
  }, [policy]);

  useEffect(() => {
    shellRef.current = shell;
    const cfg = OMNI_SHELLS.find((s) => s.id === shell) ?? OMNI_SHELLS[0];
    if (matsRef.current.body) matsRef.current.body.color.setHex(cfg.body);
    if (matsRef.current.secondary) matsRef.current.secondary.color.setHex(cfg.secondary);
    if (matsRef.current.joint) matsRef.current.joint.color.setHex(cfg.joint);
    if (matsRef.current.accent) {
      matsRef.current.accent.color.setHex(cfg.accent);
      matsRef.current.accent.emissive.setHex(cfg.accent);
    }
  }, [shell]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(36, el.clientWidth / el.clientHeight, 0.1, 40);
    camera.position.set(0, 1.35, 3.7);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    el.innerHTML = "";
    el.appendChild(renderer.domElement);

    // Studio Lighting
    const hemi = new THREE.HemisphereLight(0xffffff, 0x16161d, 1.15);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(3.2, 5.2, 3.5);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 14;
    key.shadow.camera.left = -2.2;
    key.shadow.camera.right = 2.2;
    key.shadow.camera.top = 2.4;
    key.shadow.camera.bottom = -1.6;
    key.shadow.bias = -0.0005;
    scene.add(key);

    const rim = new THREE.DirectionalLight(0xe10d0d, 1.5);
    rim.position.set(-3.4, 2.4, -2.6);
    scene.add(rim);

    const fill = new THREE.PointLight(0xffffff, 0.9, 10);
    fill.position.set(-2.2, 1.6, 2.6);
    scene.add(fill);

    // Floor Grid + Soft Shadow Plane
    const shadowFloor = new THREE.Mesh(
      new THREE.CircleGeometry(3.2, 48),
      new THREE.ShadowMaterial({ opacity: 0.34 }),
    );
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.receiveShadow = true;
    scene.add(shadowFloor);

    const grid = new THREE.GridHelper(6, 24, 0xe10d0d, 0x2c2c36);
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = 0.28;
    grid.position.y = 0.002;
    scene.add(grid);

    const ringGeo = new THREE.RingGeometry(0.78, 0.81, 64);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xe10d0d, side: THREE.DoubleSide, transparent: true, opacity: 0.55 });
    const floorRing = new THREE.Mesh(ringGeo, ringMat);
    floorRing.rotation.x = -Math.PI / 2;
    floorRing.position.y = 0.004;
    scene.add(floorRing);

    // Materials
    const initialShell = OMNI_SHELLS.find((s) => s.id === shellRef.current) ?? OMNI_SHELLS[1];
    const bodyMat = new THREE.MeshStandardMaterial({
      color: initialShell.body,
      roughness: 0.34,
      metalness: 0.14,
    });
    const secondaryMat = new THREE.MeshStandardMaterial({
      color: initialShell.secondary,
      roughness: 0.48,
      metalness: 0.28,
    });
    const jointMat = new THREE.MeshStandardMaterial({
      color: initialShell.joint,
      roughness: 0.42,
      metalness: 0.62,
    });
    const visorMat = new THREE.MeshStandardMaterial({
      color: initialShell.visor,
      roughness: 0.12,
      metalness: 0.85,
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: initialShell.accent,
      emissive: initialShell.accent,
      emissiveIntensity: 0.9,
      roughness: 0.25,
      metalness: 0.2,
    });
    const eyeMat = new THREE.MeshStandardMaterial({
      color: 0xff2222,
      emissive: 0xe10d0d,
      emissiveIntensity: 2.2,
      roughness: 0.1,
    });

    matsRef.current = { body: bodyMat, secondary: secondaryMat, joint: jointMat, accent: accentMat };

    // Build Articulated OMNI Biped Robot (~25cm scale mapped to ~1.45 scene units)
    const robot = new THREE.Group();
    scene.add(robot);

    // Pelvis / Torso root
    const pelvis = new THREE.Group();
    pelvis.position.set(0, 0.72, 0);
    robot.add(pelvis);

    // Torso shell (compact rounded industrial pod inspired by Microduck)
    const torsoShell = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.44, 0.42), bodyMat);
    torsoShell.position.set(0, 0.14, 0);
    torsoShell.castShadow = true;
    torsoShell.receiveShadow = true;
    pelvis.add(torsoShell);

    // Rounded bevel top/bottom caps on torso
    const torsoCap = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.27, 0.12, 24), secondaryMat);
    torsoCap.position.set(0, 0.39, 0);
    torsoCap.castShadow = true;
    pelvis.add(torsoCap);

    // Chest optical sensor / status bar
    const chestPlate = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.14, 0.04), visorMat);
    chestPlate.position.set(0, 0.16, 0.21);
    pelvis.add(chestPlate);

    const chestLed = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.032, 0.045), accentMat);
    chestLed.position.set(0, 0.16, 0.215);
    pelvis.add(chestLed);

    // Rear battery / LiDAR compute backpack
    const backpack = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.3, 0.14), secondaryMat);
    backpack.position.set(0, 0.16, -0.25);
    backpack.castShadow = true;
    pelvis.add(backpack);

    const packStripe = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.025, 0.02), accentMat);
    packStripe.position.set(0, 0.24, -0.325);
    pelvis.add(packStripe);

    // Neck & Expressive Head (duck/companion-inspired forward snout + wide visor + twin expressive ears/antennas)
    const neck = new THREE.Group();
    neck.position.set(0, 0.46, 0.03);
    pelvis.add(neck);

    const neckPost = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.1, 0.14, 20), jointMat);
    neckPost.position.set(0, 0.06, 0);
    neck.add(neckPost);

    const head = new THREE.Group();
    head.position.set(0, 0.18, 0.04);
    neck.add(head);

    // Main cranium
    const headMain = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.32, 0.44), bodyMat);
    headMain.position.set(0, 0.11, 0);
    headMain.castShadow = true;
    headMain.receiveShadow = true;
    head.add(headMain);

    // Playful Microduck-inspired sculpted front beak/chin sensor bar
    const chinPod = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.085, 0.22), accentMat);
    chinPod.position.set(0, -0.02, 0.22);
    chinPod.castShadow = true;
    head.add(chinPod);

    // Glossy wrap-around visor
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.17, 0.06), visorMat);
    visor.position.set(0, 0.13, 0.21);
    head.add(visor);

    // Expressive glowing eyes (two crisp rounded lenses)
    const leftEye = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.03, 20), eyeMat);
    leftEye.rotation.x = Math.PI / 2;
    leftEye.position.set(-0.11, 0.13, 0.235);
    head.add(leftEye);

    const rightEye = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.03, 20), eyeMat);
    rightEye.rotation.x = Math.PI / 2;
    rightEye.position.set(0.11, 0.13, 0.235);
    head.add(rightEye);

    // Top LiDAR dome
    const lidarBase = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.06, 24), jointMat);
    lidarBase.position.set(0, 0.3, -0.03);
    head.add(lidarBase);

    const lidarRing = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.014, 12, 32), accentMat);
    lidarRing.rotation.x = Math.PI / 2;
    lidarRing.position.set(0, 0.31, -0.03);
    head.add(lidarRing);

    // Twin expressive side ear-antennas
    const makeEar = (side: -1 | 1) => {
      const ear = new THREE.Group();
      ear.position.set(side * 0.29, 0.2, -0.02);
      const mount = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.06, 16), jointMat);
      mount.rotation.z = Math.PI / 2;
      ear.add(mount);

      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.24, 0.09), bodyMat);
      fin.position.set(side * 0.04, 0.11, 0);
      fin.castShadow = true;
      ear.add(fin);

      const tip = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.045, 0.095), accentMat);
      tip.position.set(side * 0.04, 0.23, 0);
      ear.add(tip);

      head.add(ear);
      return ear;
    };
    const leftEar = makeEar(-1);
    const rightEar = makeEar(1);

    // Articulated Biped Legs helper
    const makeLeg = (side: -1 | 1) => {
      const hip = new THREE.Group();
      hip.position.set(side * 0.24, -0.04, 0);
      pelvis.add(hip);

      // Hip servo drum
      const hipServo = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.11, 20), jointMat);
      hipServo.rotation.z = Math.PI / 2;
      hipServo.position.set(side * 0.03, 0, 0);
      hipServo.castShadow = true;
      hip.add(hipServo);

      const hipCap = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.125, 16), accentMat);
      hipCap.rotation.z = Math.PI / 2;
      hipCap.position.set(side * 0.03, 0, 0);
      hip.add(hipCap);

      // Thigh link
      const thigh = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.34, 0.13), bodyMat);
      thigh.position.set(side * 0.05, -0.17, 0);
      thigh.castShadow = true;
      hip.add(thigh);

      // Knee group
      const knee = new THREE.Group();
      knee.position.set(side * 0.05, -0.34, 0);
      hip.add(knee);

      const kneeDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.13, 18), jointMat);
      kneeDrum.rotation.z = Math.PI / 2;
      kneeDrum.castShadow = true;
      knee.add(kneeDrum);

      // Shin link
      const shin = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.32, 0.11), secondaryMat);
      shin.position.set(0, -0.16, -0.01);
      shin.castShadow = true;
      knee.add(shin);

      // Ankle & wide biped foot
      const ankle = new THREE.Group();
      ankle.position.set(0, -0.32, 0);
      knee.add(ankle);

      const ankleJoint = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.11, 16), jointMat);
      ankleJoint.rotation.z = Math.PI / 2;
      ankle.add(ankleJoint);

      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.055, 0.34), bodyMat);
      foot.position.set(0, -0.035, 0.06);
      foot.castShadow = true;
      foot.receiveShadow = true;
      ankle.add(foot);

      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.018, 0.35), jointMat);
      sole.position.set(0, -0.068, 0.06);
      ankle.add(sole);

      const toeStrip = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.025, 0.04), accentMat);
      toeStrip.position.set(0, -0.03, 0.22);
      ankle.add(toeStrip);

      return { hip, knee, ankle };
    };

    const leftLeg = makeLeg(-1);
    const rightLeg = makeLeg(1);

    // Drag to orbit handlers
    const canvas = renderer.domElement;
    canvas.style.cursor = "grab";

    const onPointerDown = (e: PointerEvent) => {
      orbitRef.current.dragging = true;
      orbitRef.current.lastX = e.clientX;
      orbitRef.current.lastY = e.clientY;
      canvas.style.cursor = "grabbing";
      canvas.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!orbitRef.current.dragging) return;
      const dx = e.clientX - orbitRef.current.lastX;
      const dy = e.clientY - orbitRef.current.lastY;
      orbitRef.current.lastX = e.clientX;
      orbitRef.current.lastY = e.clientY;
      orbitRef.current.targetYaw -= dx * 0.0085;
      orbitRef.current.targetPitch = Math.max(-0.08, Math.min(0.68, orbitRef.current.targetPitch + dy * 0.006));
    };
    const onPointerUp = (e: PointerEvent) => {
      orbitRef.current.dragging = false;
      canvas.style.cursor = "grab";
      if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);

    // Resize observer
    const ro = new ResizeObserver(() => {
      if (!el) return;
      const w = Math.max(1, el.clientWidth);
      const h = Math.max(1, el.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(el);

    // Animation loop
    let raf = 0;
    let lastNow = performance.now();
    let telemetryAcc = 0;

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;
      policyTimeRef.current += dt;
      const t = policyTimeRef.current;

      // Smooth orbit + gentle auto-rotate when not dragging
      if (!orbitRef.current.dragging) {
        orbitRef.current.targetYaw += dt * 0.14;
      }
      orbitRef.current.yaw += (orbitRef.current.targetYaw - orbitRef.current.yaw) * 0.08;
      orbitRef.current.pitch += (orbitRef.current.targetPitch - orbitRef.current.pitch) * 0.08;

      const radius = 3.55;
      const cy = 0.92 + Math.sin(orbitRef.current.pitch) * 1.45;
      camera.position.set(
        Math.sin(orbitRef.current.yaw) * Math.cos(orbitRef.current.pitch) * radius,
        cy,
        Math.cos(orbitRef.current.yaw) * Math.cos(orbitRef.current.pitch) * radius,
      );
      camera.lookAt(0, 0.78, 0);

      // Reset default pose targets
      let pelvisY = 0.77;
      let pelvisZ = 0;
      let pelvisRotX = 0;
      let pelvisRotY = 0;
      let pelvisRotZ = 0;
      let headRotX = 0;
      let headRotY = 0;
      let headRotZ = 0;
      let lHipX = 0;
      let lKneeX = 0;
      let lAnkleX = 0;
      let rHipX = 0;
      let rKneeX = 0;
      let rAnkleX = 0;
      let earAngle = 0.08;
      let torqueVal = 1.6;

      const active = policyRef.current;

      if (active === "walk") {
        const w = t * 5.2;
        const s = Math.sin(w);
        const c = Math.cos(w);
        pelvisY = 0.75 + Math.abs(c) * 0.055;
        pelvisRotX = 0.07;
        pelvisRotZ = s * 0.075;
        pelvisRotY = -s * 0.08;
        lHipX = -s * 0.44 - 0.1;
        lKneeX = Math.max(0, c) * 0.58 + 0.18;
        lAnkleX = -lHipX * 0.45 - lKneeX * 0.5;
        rHipX = s * 0.44 - 0.1;
        rKneeX = Math.max(0, -c) * 0.58 + 0.18;
        rAnkleX = -rHipX * 0.45 - rKneeX * 0.5;
        headRotY = Math.sin(w * 0.5) * 0.14;
        headRotZ = -pelvisRotZ * 0.7;
        earAngle = 0.08 + Math.abs(s) * 0.16;
        torqueVal = 2.1 + Math.abs(s) * 0.9;
      } else if (active === "sit") {
        // Cycle smoothly: stand -> crouch/sit -> look around -> stand
        const phase = (Math.sin(t * 1.45 - Math.PI / 2) + 1) * 0.5;
        const squat = Math.pow(phase, 1.3);
        pelvisY = 0.77 - squat * 0.28;
        pelvisRotX = squat * 0.18;
        lHipX = -squat * 0.95;
        lKneeX = squat * 1.65;
        lAnkleX = -squat * 0.7;
        rHipX = -squat * 0.95;
        rKneeX = squat * 1.65;
        rAnkleX = -squat * 0.7;
        headRotY = Math.sin(t * 2.1) * 0.34 * squat;
        headRotX = -squat * 0.16;
        earAngle = 0.1 + squat * 0.3;
        torqueVal = 1.4 + squat * 1.8;
      } else if (active === "balance") {
        const sway = Math.sin(t * 2.6);
        const lift = (Math.sin(t * 1.3) + 1) * 0.5;
        pelvisY = 0.76 + lift * 0.04;
        pelvisRotZ = -0.14 * lift + sway * 0.06;
        pelvisRotX = Math.cos(t * 2.6) * 0.06;
        rHipX = -lift * 0.58;
        rKneeX = lift * 0.98;
        rAnkleX = -lift * 0.25;
        lHipX = -0.08;
        lKneeX = 0.16;
        lAnkleX = -0.08;
        headRotZ = -pelvisRotZ * 1.1;
        headRotY = sway * 0.2;
        earAngle = 0.25 + Math.abs(sway) * 0.25;
        torqueVal = 2.4 + lift * 0.8;
      } else if (active === "kick") {
        const cyc = (t * 1.1) % 1;
        let kickSwing = 0;
        let kneeFold = 0;
        if (cyc < 0.35) {
          // wind up
          const p = cyc / 0.35;
          kickSwing = p * 0.55;
          kneeFold = p * 0.8;
        } else if (cyc < 0.55) {
          // snap forward kick!
          const p = (cyc - 0.35) / 0.2;
          kickSwing = 0.55 - p * 1.55;
          kneeFold = (1 - p) * 0.8 + 0.08;
        } else {
          // smooth return
          const p = (cyc - 0.55) / 0.45;
          kickSwing = -1.0 * (1 - p);
          kneeFold = 0.08 + Math.sin(p * Math.PI) * 0.35;
        }
        pelvisY = 0.76;
        pelvisRotZ = -0.14;
        pelvisRotX = -kickSwing * 0.12;
        rHipX = kickSwing;
        rKneeX = kneeFold;
        rAnkleX = -0.2;
        lHipX = -0.06;
        lKneeX = 0.12;
        lAnkleX = -0.06;
        headRotX = -0.06;
        headRotY = -kickSwing * 0.16;
        earAngle = 0.18 + Math.abs(kickSwing) * 0.22;
        torqueVal = 1.9 + Math.abs(kickSwing) * 2.1;
      } else if (active === "greet") {
        const hop = Math.max(0, Math.sin(t * 6.4));
        const tilt = Math.sin(t * 3.2);
        pelvisY = 0.75 + hop * 0.15;
        pelvisRotZ = tilt * 0.08;
        lHipX = -0.18 - hop * 0.22;
        lKneeX = 0.36 + hop * 0.44;
        lAnkleX = -0.18 - hop * 0.12;
        rHipX = -0.18 - hop * 0.22;
        rKneeX = 0.36 + hop * 0.44;
        rAnkleX = -0.18 - hop * 0.12;
        headRotZ = tilt * 0.32;
        headRotY = Math.cos(t * 3.2) * 0.26;
        headRotX = -0.12 - hop * 0.1;
        earAngle = 0.12 + hop * 0.42;
        torqueVal = 1.7 + hop * 1.4;
      } else if (active === "recovery") {
        const cyc = (t * 0.42) % 1;
        if (cyc < 0.3) {
          // tip back
          const p = Math.sin((cyc / 0.3) * (Math.PI / 2));
          pelvisY = 0.76 - p * 0.46;
          pelvisZ = -p * 0.18;
          pelvisRotX = -p * 1.25;
          lHipX = -p * 0.75;
          rHipX = -p * 0.75;
          lKneeX = p * 0.9;
          rKneeX = p * 0.9;
        } else if (cyc < 0.7) {
          // tuck & push up!
          const p = (cyc - 0.3) / 0.4;
          const ease = p * p * (3 - 2 * p);
          pelvisY = 0.3 + ease * 0.47;
          pelvisZ = -0.18 * (1 - ease);
          pelvisRotX = -1.25 * (1 - ease) + Math.sin(ease * Math.PI) * 0.35;
          lHipX = -0.75 - Math.sin(ease * Math.PI) * 0.5 + ease * 0.75;
          rHipX = lHipX;
          lKneeX = 0.9 + Math.sin(ease * Math.PI) * 0.75 - ease * 0.78;
          rKneeX = lKneeX;
          lAnkleX = -lKneeX * 0.45;
          rAnkleX = lAnkleX;
        } else {
          // settled upright celebratory nod
          const p = (cyc - 0.7) / 0.3;
          pelvisY = 0.77;
          headRotX = Math.sin(p * Math.PI * 2) * 0.18;
          earAngle = 0.35 * Math.sin(p * Math.PI);
        }
        torqueVal = 2.8 + Math.abs(pelvisRotX) * 1.1;
      }

      // Natural eye blink every ~3.4s
      const blinkWave = t % 3.4;
      const blinkScale = blinkWave > 3.24 ? Math.max(0.12, Math.abs(Math.cos(((blinkWave - 3.24) / 0.16) * Math.PI))) : 1;
      leftEye.scale.set(1, 1, blinkScale);
      rightEye.scale.set(1, 1, blinkScale);

      // Apply smooth transforms
      pelvis.position.y += (pelvisY - pelvis.position.y) * 0.22;
      pelvis.position.z += (pelvisZ - pelvis.position.z) * 0.22;
      pelvis.rotation.x += (pelvisRotX - pelvis.rotation.x) * 0.22;
      pelvis.rotation.y += (pelvisRotY - pelvis.rotation.y) * 0.22;
      pelvis.rotation.z += (pelvisRotZ - pelvis.rotation.z) * 0.22;

      head.rotation.x += (headRotX - head.rotation.x) * 0.2;
      head.rotation.y += (headRotY - head.rotation.y) * 0.2;
      head.rotation.z += (headRotZ - head.rotation.z) * 0.2;

      leftEar.rotation.z = earAngle;
      rightEar.rotation.z = -earAngle;

      leftLeg.hip.rotation.x += (lHipX - leftLeg.hip.rotation.x) * 0.24;
      leftLeg.knee.rotation.x += (lKneeX - leftLeg.knee.rotation.x) * 0.24;
      leftLeg.ankle.rotation.x += (lAnkleX - leftLeg.ankle.rotation.x) * 0.24;

      rightLeg.hip.rotation.x += (rHipX - rightLeg.hip.rotation.x) * 0.24;
      rightLeg.knee.rotation.x += (rKneeX - rightLeg.knee.rotation.x) * 0.24;
      rightLeg.ankle.rotation.x += (rAnkleX - rightLeg.ankle.rotation.x) * 0.24;

      // Pulse floor ring slightly
      floorRing.scale.setScalar(1 + Math.sin(t * 2.4) * 0.025);

      renderer.render(scene, camera);

      // Throttled telemetry readout (~6 Hz UI update)
      telemetryAcc += dt;
      if (telemetryAcc > 0.16) {
        telemetryAcc = 0;
        const pitchDeg = (pelvis.rotation.x * (180 / Math.PI)).toFixed(1);
        const rollDeg = (pelvis.rotation.z * (180 / Math.PI)).toFixed(1);
        setTelemetry({
          pitch: `${pitchDeg}°`,
          roll: `${rollDeg}°`,
          torque: `${torqueVal.toFixed(1)} Nm`,
        });
      }
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      renderer.dispose();
    };
  }, []);

  const activePolicy = OMNI_POLICIES.find((p) => p.id === policy) ?? OMNI_POLICIES[0];
  const activeShell = OMNI_SHELLS.find((s) => s.id === shell) ?? OMNI_SHELLS[1];

  const resetOrbit = () => {
    orbitRef.current.targetYaw = 0.42;
    orbitRef.current.targetPitch = 0.18;
  };

  return (
    <div className="ink relative overflow-hidden rounded-[var(--r-lg)] border border-line-strong">
      {/* Top Telemetry Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <span className="red-dot pulse-dot" />
          <span className="mono text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-fg">
            OMNI · SIM2REAL DIGITAL TWIN
          </span>
          <span className="mono hidden rounded-full border border-line bg-surface px-2.5 py-0.5 text-[0.58rem] uppercase tracking-[0.16em] text-muted sm:inline">
            {activePolicy.file}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="mono hidden text-[0.6rem] uppercase tracking-[0.18em] text-muted md:inline">
            LOOP {activePolicy.hz} · DRAG TO ORBIT
          </span>
          <button
            type="button"
            onClick={resetOrbit}
            aria-label="Reset camera view"
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-muted transition hover:border-fg hover:text-fg"
          >
            <RotateCcw size={11} />
            Reset
          </button>
        </div>
      </div>

      {/* 3D Canvas Viewport */}
      <div
        className={`relative w-full ${heightClass}`}
        style={{
          background:
            "radial-gradient(ellipse 75% 68% at 50% 42%, rgba(225,13,13,0.14) 0%, rgba(14,14,19,0.96) 58%, #050505 100%)",
        }}
      >
        <div ref={containerRef} className="h-full w-full touch-none" />

        {/* Live Telemetry HUD Overlay */}
        <div className="pointer-events-none absolute left-4 top-4 flex flex-col gap-1.5 sm:left-5 sm:top-5">
          <div className="rounded-xl border border-white/10 bg-black/55 px-3 py-2 backdrop-blur-md">
            <div className="mono text-[0.54rem] uppercase tracking-[0.22em] text-muted">Active Policy</div>
            <div className="font-display mt-0.5 flex items-baseline gap-2 text-sm font-bold text-white">
              <span>{activePolicy.label}</span>
              <span className="ar text-xs font-medium text-white/65">{activePolicy.ar}</span>
            </div>
          </div>
          {!compact && (
            <div className="hidden gap-2 sm:flex">
              {[
                ["IMU PITCH", telemetry.pitch],
                ["IMU ROLL", telemetry.roll],
                ["PEAK TORQUE", telemetry.torque],
              ].map(([k, v]) => (
                <div key={k} className="rounded-lg border border-white/10 bg-black/50 px-2.5 py-1.5 backdrop-blur-md">
                  <div className="mono text-[0.5rem] uppercase tracking-[0.18em] text-muted">{k}</div>
                  <div className="mono mt-0.5 text-[0.68rem] font-semibold text-white">{v}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Shell Colourway Switcher Overlay (Top Right) */}
        <div className="absolute right-4 top-4 flex flex-col items-end gap-2 sm:right-5 sm:top-5">
          <div className="flex items-center gap-1.5 rounded-full border border-white/12 bg-black/60 p-1.5 backdrop-blur-md">
            {OMNI_SHELLS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setShell(s.id)}
                title={s.name}
                aria-label={`Select ${s.name} shell`}
                className={`relative h-5 w-5 rounded-full border transition ${
                  shell === s.id
                    ? "scale-110 border-white ring-2 ring-red"
                    : "border-white/25 opacity-75 hover:opacity-100"
                }`}
                style={{ backgroundColor: s.swatch }}
              />
            ))}
          </div>
          <span className="mono rounded-full bg-black/55 px-2.5 py-0.5 text-[0.54rem] uppercase tracking-[0.18em] text-white/75 backdrop-blur-md">
            Shell · {activeShell.name}
          </span>
        </div>

        {/* Bottom Caption */}
        <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-end justify-between gap-4 sm:bottom-4 sm:left-5 sm:right-5">
          <p className="max-w-md text-xs leading-relaxed text-white/75">
            {activePolicy.desc}
          </p>
          <span className="mono hidden shrink-0 text-[0.56rem] uppercase tracking-[0.2em] text-white/50 sm:inline">
            25 cm · 15 DoF · MuJoCo RL
          </span>
        </div>
      </div>

      {/* Policy Trigger Bar */}
      {showControls && (
        <div className="border-t border-line bg-bg px-4 py-3.5 sm:px-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="mono text-[0.6rem] uppercase tracking-[0.22em] text-muted">
              Trigger RL Policy
            </span>
            <div className="flex flex-wrap gap-1.5">
              {OMNI_POLICIES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPolicy(p.id)}
                  className={`rounded-full border px-3.5 py-1.5 text-[0.64rem] font-bold uppercase tracking-[0.14em] transition ${
                    policy === p.id
                      ? "border-red bg-red text-white"
                      : "border-line bg-surface text-muted hover:border-fg hover:text-fg"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
