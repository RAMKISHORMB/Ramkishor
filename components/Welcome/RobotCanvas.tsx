"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export type WelcomePhase = "entering" | "speaking" | "finishing" | "exiting";

interface RobotCanvasProps {
  isDark: boolean;
  paused: boolean;
  phase: WelcomePhase;
  speechLevelRef: React.MutableRefObject<number>;
  onContextError: () => void;
}

export default function RobotCanvas({
  isDark,
  paused,
  phase,
  speechLevelRef,
  onContextError,
}: RobotCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const onErrorRef = useRef(onContextError);
  const phaseRef = useRef<WelcomePhase>(phase);
  const pausedRef = useRef<boolean>(paused);
  const isDarkRef = useRef<boolean>(isDark);
  const ambientLightRef = useRef<THREE.HemisphereLight | null>(null);

  useEffect(() => {
    onErrorRef.current = onContextError;
  }, [onContextError]);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    isDarkRef.current = isDark;
    if (ambientLightRef.current) {
      ambientLightRef.current.intensity = isDark ? 1.15 : 1.4;
    }
  }, [isDark]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      onErrorRef.current();
      return;
    }

    const canvas = renderer.domElement;
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";

    const initialWidth = Math.max(container.clientWidth, 1);
    const initialHeight = Math.max(container.clientHeight, 1);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    renderer.setPixelRatio(dpr);
    renderer.setSize(initialWidth, initialHeight, false);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      initialWidth / initialHeight,
      0.1,
      50
    );
    camera.position.set(0, 0.55, 5.1);
    camera.lookAt(0, 0.25, 0);

    // Studio lighting for metallic white/silver + cobalt/cyan accents
    const hemiLight = new THREE.HemisphereLight(
      0xf8fafc,
      0x1e293b,
      isDarkRef.current ? 1.15 : 1.4
    );
    ambientLightRef.current = hemiLight;
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.55);
    keyLight.position.set(3.2, 4.5, 4.0);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x22d3ee, 2.2, 12);
    rimLight.position.set(-2.6, 1.8, 2.4);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0x3b82f6, 0.65);
    fillLight.position.set(2.5, -1.5, 2.5);
    scene.add(fillLight);

    // Reusable materials
    const whiteBodyMat = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      metalness: 0.28,
      roughness: 0.26,
    });
    const silverTrimMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      metalness: 0.55,
      roughness: 0.3,
    });
    const cobaltMat = new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      metalness: 0.42,
      roughness: 0.28,
    });
    const visorMat = new THREE.MeshStandardMaterial({
      color: 0x070b14,
      metalness: 0.25,
      roughness: 0.14,
    });
    const eyeMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x06b6d4,
      emissiveIntensity: 1.5,
      roughness: 0.1,
    });
    const mouthMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x22d3ee,
      emissiveIntensity: 1.4,
      roughness: 0.15,
    });
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
    });

    const disposables: Array<{ dispose: () => void }> = [
      whiteBodyMat,
      silverTrimMat,
      cobaltMat,
      visorMat,
      eyeMat,
      mouthMat,
      haloMat,
    ];

    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    // Robot Hierarchy
    const robotRoot = new THREE.Group();
    scene.add(robotRoot);

    // Base hover ring
    const haloGeo = track(new THREE.RingGeometry(0.75, 0.92, 48));
    haloGeo.rotateX(-Math.PI / 2);
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    haloMesh.position.y = -1.08;
    robotRoot.add(haloMesh);

    // Torso
    const torsoGeo = track(new THREE.CapsuleGeometry(0.62, 0.46, 12, 24));
    const torsoMesh = new THREE.Mesh(torsoGeo, whiteBodyMat);
    torsoMesh.position.y = -0.15;
    torsoMesh.scale.set(1.05, 0.95, 0.85);
    robotRoot.add(torsoMesh);

    // Chest plate & glowing reactor core
    const chestGeo = track(new THREE.BoxGeometry(0.74, 0.46, 0.16));
    const chestMesh = new THREE.Mesh(chestGeo, visorMat);
    chestMesh.position.set(0, -0.12, 0.48);
    robotRoot.add(chestMesh);

    const coreRingGeo = track(new THREE.TorusGeometry(0.14, 0.028, 12, 32));
    const coreRing = new THREE.Mesh(coreRingGeo, eyeMat);
    coreRing.position.set(0, -0.12, 0.57);
    robotRoot.add(coreRing);

    const collarGeo = track(new THREE.TorusGeometry(0.36, 0.06, 12, 32));
    collarGeo.rotateX(Math.PI / 2);
    const collarMesh = new THREE.Mesh(collarGeo, cobaltMat);
    collarMesh.position.y = 0.46;
    robotRoot.add(collarMesh);

    // Head Group
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.02, 0);
    robotRoot.add(headGroup);

    const headGeo = track(new THREE.CapsuleGeometry(0.56, 0.28, 14, 28));
    headGeo.rotateZ(Math.PI / 2);
    const headMesh = new THREE.Mesh(headGeo, whiteBodyMat);
    headMesh.scale.set(1.06, 0.96, 0.92);
    headGroup.add(headMesh);

    // Visor screen
    const visorGeo = track(new THREE.BoxGeometry(0.96, 0.54, 0.2));
    const visorMesh = new THREE.Mesh(visorGeo, visorMat);
    visorMesh.position.set(0, -0.02, 0.46);
    headGroup.add(visorMesh);

    const visorFrameGeo = track(new THREE.BoxGeometry(1.02, 0.6, 0.16));
    const visorFrame = new THREE.Mesh(visorFrameGeo, cobaltMat);
    visorFrame.position.set(0, -0.02, 0.44);
    headGroup.add(visorFrame);

    // Ear pods
    const earGeo = track(new THREE.CylinderGeometry(0.14, 0.14, 0.14, 20));
    earGeo.rotateZ(Math.PI / 2);
    const leftEar = new THREE.Mesh(earGeo, cobaltMat);
    leftEar.position.set(-0.74, 0, 0);
    headGroup.add(leftEar);

    const rightEar = new THREE.Mesh(earGeo, cobaltMat);
    rightEar.position.set(0.74, 0, 0);
    headGroup.add(rightEar);

    // Antenna
    const stemGeo = track(new THREE.CylinderGeometry(0.025, 0.035, 0.28, 12));
    const stemMesh = new THREE.Mesh(stemGeo, silverTrimMat);
    stemMesh.position.set(0, 0.64, 0);
    headGroup.add(stemMesh);

    const tipGeo = track(new THREE.SphereGeometry(0.075, 16, 16));
    const tipMesh = new THREE.Mesh(tipGeo, eyeMat);
    tipMesh.position.set(0, 0.8, 0);
    headGroup.add(tipMesh);

    // Expressive eyes
    const eyeGeo = track(new THREE.CapsuleGeometry(0.075, 0.08, 8, 16));
    const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    leftEye.position.set(-0.22, 0.06, 0.57);
    headGroup.add(leftEye);

    const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
    rightEye.position.set(0.22, 0.06, 0.57);
    headGroup.add(rightEye);

    // 5-bar synchronized LED mouth
    const mouthBars: THREE.Mesh[] = [];
    const barGeo = track(new THREE.BoxGeometry(0.055, 0.045, 0.03));
    const barWeights = [0.45, 0.8, 1.0, 0.8, 0.45];
    for (let i = 0; i < 5; i++) {
      const bar = new THREE.Mesh(barGeo, mouthMat);
      bar.position.set(-0.16 + i * 0.08, -0.15, 0.57);
      headGroup.add(bar);
      mouthBars.push(bar);
    }

    // Left Arm (resting)
    const leftArmGroup = new THREE.Group();
    leftArmGroup.position.set(-0.82, 0.24, 0);
    robotRoot.add(leftArmGroup);

    const shoulderGeo = track(new THREE.SphereGeometry(0.14, 16, 16));
    const leftShoulder = new THREE.Mesh(shoulderGeo, cobaltMat);
    leftArmGroup.add(leftShoulder);

    const armGeo = track(new THREE.CapsuleGeometry(0.11, 0.44, 10, 16));
    const leftArmMesh = new THREE.Mesh(armGeo, whiteBodyMat);
    leftArmMesh.position.set(-0.04, -0.32, 0);
    leftArmGroup.add(leftArmMesh);

    // Right Arm (friendly waving)
    const rightArmGroup = new THREE.Group();
    rightArmGroup.position.set(0.82, 0.24, 0);
    robotRoot.add(rightArmGroup);

    const rightShoulder = new THREE.Mesh(shoulderGeo, cobaltMat);
    rightArmGroup.add(rightShoulder);

    const rightArmMesh = new THREE.Mesh(armGeo, whiteBodyMat);
    rightArmMesh.position.set(0.04, -0.32, 0);
    rightArmGroup.add(rightArmMesh);

    const handGeo = track(new THREE.SphereGeometry(0.12, 16, 16));
    const rightHand = new THREE.Mesh(handGeo, eyeMat);
    rightHand.position.set(0.04, -0.62, 0);
    rightArmGroup.add(rightHand);

    // Restrained desktop gaze parallax
    let targetGazeX = 0;
    let targetGazeY = 0;
    let currentGazeX = 0;
    let currentGazeY = 0;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetGazeX = THREE.MathUtils.clamp(
        ((e.clientX - rect.left) / rect.width - 0.5) * 0.45,
        -0.25,
        0.25
      );
      targetGazeY = THREE.MathUtils.clamp(
        ((e.clientY - rect.top) / rect.height - 0.5) * 0.25,
        -0.14,
        0.14
      );
    };

    if (finePointer) {
      window.addEventListener("pointermove", handlePointerMove);
    }

    // Lifecycle & Animation loop
    let rafId: number | null = null;
    let isTabVisible = !document.hidden;
    let contextLost = false;
    const startTime = performance.now();
    let smoothedLevel = 0;
    let waveBlend = 0;

    const renderFrame = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      const currentPhase = phaseRef.current;

      // Smooth entrance scale & vertical rise
      const entranceT = Math.min(elapsed / 0.65, 1);
      const easeOut = 1 - Math.pow(1 - entranceT, 3);
      const floatY = Math.sin(elapsed * 2.1) * 0.055;
      robotRoot.position.y = (1 - easeOut) * -0.45 + floatY;
      robotRoot.scale.setScalar(0.86 + 0.14 * easeOut);

      // Head gaze + gentle conversational nod
      currentGazeX += (targetGazeX - currentGazeX) * 0.08;
      currentGazeY += (targetGazeY - currentGazeY) * 0.08;

      const speakNod =
        currentPhase === "speaking" ? Math.sin(elapsed * 3.4) * 0.05 : 0;
      const finishBow = currentPhase === "finishing" ? 0.14 : 0;
      headGroup.rotation.y = currentGazeX + Math.sin(elapsed * 1.1) * 0.05;
      headGroup.rotation.x = currentGazeY + speakNod + finishBow;
      headGroup.rotation.z =
        currentPhase === "speaking" ? Math.sin(elapsed * 1.7) * 0.045 : 0;

      // Natural eye blink every ~3.2s
      const blinkCycle = elapsed % 3.2;
      const blinkScale =
        blinkCycle > 3.05 ? Math.max(0.15, Math.abs(blinkCycle - 3.125) * 12) : 1;
      leftEye.scale.y = blinkScale;
      rightEye.scale.y = blinkScale;

      // Audio-synced mouth bars
      const targetLevel =
        currentPhase === "speaking" ? speechLevelRef.current : 0.04;
      smoothedLevel += (targetLevel - smoothedLevel) * 0.35;
      mouthBars.forEach((bar, i) => {
        const barScale =
          currentPhase === "speaking"
            ? 1 + smoothedLevel * barWeights[i] * 3.2
            : 1;
        bar.scale.y = barScale;
      });

      // Friendly waving right arm
      const wantsWave =
        currentPhase === "speaking" || currentPhase === "finishing";
      waveBlend += ((wantsWave ? 1 : 0) - waveBlend) * 0.08;
      const waveOsc = Math.sin(elapsed * 6.0) * 0.24;
      rightArmGroup.rotation.z = waveBlend * (2.35 + waveOsc);
      rightArmGroup.rotation.x = waveBlend * 0.18;
      leftArmGroup.rotation.z = Math.sin(elapsed * 1.8) * 0.04;

      // Subtle halo pulse
      haloMesh.scale.setScalar(1 + Math.sin(elapsed * 2.1) * 0.04);

      renderer?.render(scene, camera);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const startLoop = () => {
      if (rafId !== null || pausedRef.current || !isTabVisible || contextLost) {
        return;
      }
      const tick = (now: number) => {
        if (pausedRef.current || !isTabVisible || contextLost) {
          rafId = null;
          return;
        }
        renderFrame(now);
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    };

    let resizeRafId: number | null = null;
    const resizeObserver = new ResizeObserver((entries) => {
      const latest = entries[entries.length - 1];
      if (!latest) return;
      const width = Math.max(Math.floor(latest.contentRect.width), 1);
      const height = Math.max(Math.floor(latest.contentRect.height), 1);
      if (resizeRafId !== null) cancelAnimationFrame(resizeRafId);
      resizeRafId = requestAnimationFrame(() => {
        resizeRafId = null;
        renderer?.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer?.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      });
    });
    resizeObserver.observe(container);

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) startLoop();
      else stopLoop();
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      contextLost = true;
      stopLoop();
      onErrorRef.current();
    };
    canvas.addEventListener("webglcontextlost", handleContextLost);

    startLoop();

    return () => {
      ambientLightRef.current = null;
      stopLoop();
      if (resizeRafId !== null) cancelAnimationFrame(resizeRafId);
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      if (finePointer) {
        window.removeEventListener("pointermove", handlePointerMove);
      }
      for (const item of disposables) {
        item.dispose();
      }
      renderer?.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, [speechLevelRef]);

  return (
    <div
      ref={containerRef}
      className="relative size-full flex items-center justify-center overflow-hidden rounded-2xl bg-slate-100/80 dark:bg-navy-950/90 border border-slate-200 dark:border-blue-500/25"
    />
  );
}
