"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface LidarCanvasProps {
  isMobile: boolean;
  isDark: boolean;
  onContextError: () => void;
}

function createSeededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const OBSTACLE_BOXES = [
  { x: -1.75, y: 0.42, z: -2.2, w: 1.05, h: 0.84, d: 1.55 },
  { x: 1.85, y: 0.36, z: -3.1, w: 0.95, h: 0.72, d: 1.25 },
  { x: 0.15, y: 0.32, z: -5.3, w: 0.85, h: 0.64, d: 0.95 },
];

interface ThemeMaterials {
  pointMaterial: THREE.ShaderMaterial;
  arcMaterial: THREE.MeshBasicMaterial;
  beamMaterial: THREE.LineBasicMaterial;
  egoMaterial: THREE.MeshBasicMaterial;
  edgeMaterials: THREE.LineBasicMaterial[];
  renderOnce: () => void;
}

export default function LidarCanvas({
  isMobile,
  isDark,
  onContextError,
}: LidarCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const onErrorRef = useRef(onContextError);
  const isDarkRef = useRef(isDark);
  const themeMaterialsRef = useRef<ThemeMaterials | null>(null);

  useEffect(() => {
    onErrorRef.current = onContextError;
  }, [onContextError]);

  useEffect(() => {
    isDarkRef.current = isDark;
    const mats = themeMaterialsRef.current;
    if (!mats) return;

    mats.pointMaterial.uniforms.uIsDark.value = isDark ? 1.0 : 0.0;
    mats.arcMaterial.color.setHex(isDark ? 0x06b6d4 : 0x0284c7);
    mats.arcMaterial.opacity = isDark ? 0.11 : 0.14;
    mats.beamMaterial.color.setHex(isDark ? 0x22d3ee : 0x0284c7);
    mats.beamMaterial.opacity = isDark ? 0.55 : 0.72;
    mats.egoMaterial.color.setHex(isDark ? 0x22d3ee : 0x1d4ed8);
    mats.egoMaterial.opacity = isDark ? 0.75 : 0.85;
    mats.edgeMaterials.forEach((mat, i) => {
      mat.color.setHex(
        isDark
          ? i === 1
            ? 0x38bdf8
            : 0x22d3ee
          : i === 1
            ? 0x1d4ed8
            : 0x0284c7
      );
      mat.opacity = isDark ? 0.68 : 0.82;
    });
    mats.renderOnce();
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

    const maxDpr = isMobile ? 1.5 : 2;
    const initialWidth = Math.max(container.clientWidth, 1);
    const initialHeight = Math.max(container.clientHeight, 1);
    let currentPixelRatio = Math.min(window.devicePixelRatio || 1, maxDpr);

    renderer.setPixelRatio(currentPixelRatio);
    renderer.setSize(initialWidth, initialHeight, false);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(canvas);

    const scene = new THREE.Scene();

    const baseCameraPos = new THREE.Vector3(0.2, 4.1, 6.2);
    const lookAtTarget = new THREE.Vector3(0, 0.2, -2.35);
    const camera = new THREE.PerspectiveCamera(
      40,
      initialWidth / initialHeight,
      0.1,
      60
    );
    camera.position.copy(baseCameraPos);
    camera.lookAt(lookAtTarget);

    // Build LiDAR point cloud geometry (<= 2,850 desktop / <= 1,250 mobile)
    const rand = createSeededRandom(20280954);
    const totalPoints = isMobile ? 1250 : 2850;
    const positions = new Float32Array(totalPoints * 3);
    const darkColors = new Float32Array(totalPoints * 3);
    const lightColors = new Float32Array(totalPoints * 3);
    const sizes = new Float32Array(totalPoints);

    // Dark mode palette (navy / electric blue / cyan)
    const darkNavyBlue = new THREE.Color("#1D4ED8");
    const darkElectricBlue = new THREE.Color("#3B82F6");
    const darkCyan = new THREE.Color("#06B6D4");
    const darkBrightCyan = new THREE.Color("#22D3EE");

    // Light mode palette (deep slate / cobalt / crisp teal-cyan)
    const lightSlate = new THREE.Color("#334155");
    const lightCobalt = new THREE.Color("#1D4ED8");
    const lightCyan = new THREE.Color("#0284C7");
    const lightDeepCyan = new THREE.Color("#0369A1");

    let index = 0;
    const pushPoint = (
      x: number,
      y: number,
      z: number,
      darkC: THREE.Color,
      lightC: THREE.Color,
      size: number
    ) => {
      if (index >= totalPoints) return;
      positions[index * 3] = x;
      positions[index * 3 + 1] = y;
      positions[index * 3 + 2] = z;
      darkColors[index * 3] = darkC.r;
      darkColors[index * 3 + 1] = darkC.g;
      darkColors[index * 3 + 2] = darkC.b;
      lightColors[index * 3] = lightC.r;
      lightColors[index * 3 + 1] = lightC.g;
      lightColors[index * 3 + 2] = lightC.b;
      sizes[index] = size;
      index++;
    };

    const sensorOrigin = new THREE.Vector3(0, 0, 1.4);
    const ringCount = isMobile ? 12 : 18;
    const pointsPerRing = isMobile ? 46 : 78;
    for (let rIdx = 1; rIdx <= ringCount; rIdx++) {
      const radius = 0.65 + rIdx * 0.45;
      for (let p = 0; p < pointsPerRing; p++) {
        const theta =
          Math.PI * 0.08 +
          (p / pointsPerRing) * (Math.PI * 0.84) +
          (rand() - 0.5) * 0.025;
        const px = sensorOrigin.x + Math.cos(theta) * radius;
        const pz = sensorOrigin.z - Math.sin(theta) * radius;
        if (Math.abs(px) > 5.8 || pz < -7.5) continue;
        const jitterY = (rand() - 0.5) * 0.03;
        const distRatio = Math.min(radius / 8.5, 1);
        const darkPt = darkNavyBlue
          .clone()
          .lerp(darkElectricBlue, 1 - distRatio * 0.55);
        const lightPt = lightSlate
          .clone()
          .lerp(lightCobalt, 1 - distRatio * 0.6);
        pushPoint(px, jitterY, pz, darkPt, lightPt, isMobile ? 2.4 : 2.2);
      }
    }

    const curbCount = isMobile ? 160 : 320;
    for (let i = 0; i < curbCount; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const z = 1.4 - rand() * 8.4;
      const laneHalfWidth = 2.65 + (rand() - 0.5) * 0.14;
      const y = rand() * 0.12;
      pushPoint(
        side * laneHalfWidth,
        y,
        z,
        darkElectricBlue.clone().lerp(darkCyan, 0.45),
        lightCobalt.clone().lerp(lightCyan, 0.45),
        isMobile ? 2.8 : 2.6
      );
    }

    const pointsPerObstacle = isMobile ? 75 : 155;
    for (const box of OBSTACLE_BOXES) {
      for (let i = 0; i < pointsPerObstacle; i++) {
        const face = rand();
        let ox = (rand() - 0.5) * box.w;
        let oy = rand() * box.h;
        let oz = (rand() - 0.5) * box.d;
        if (face < 0.45) {
          oz = box.d * 0.5 - rand() * 0.08;
        } else if (face < 0.8) {
          ox = (box.x < 0 ? 1 : -1) * (box.w * 0.5 - rand() * 0.08);
        } else {
          oy = box.h - rand() * 0.06;
        }
        const t = Math.min(oy / box.h, 1);
        const darkObs = darkCyan.clone().lerp(darkBrightCyan, t);
        const lightObs = lightDeepCyan.clone().lerp(lightCyan, t);
        pushPoint(
          box.x + ox,
          oy,
          box.z + oz,
          darkObs,
          lightObs,
          isMobile ? 3.2 : 3.0
        );
      }
    }

    while (index < totalPoints) {
      const rx = (rand() - 0.5) * 10.5;
      const rz = 1.2 - rand() * 8.6;
      const ry = rand() * 0.2;
      pushPoint(rx, ry, rz, darkNavyBlue, lightSlate, 1.8);
    }

    const pointGeometry = new THREE.BufferGeometry();
    pointGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    pointGeometry.setAttribute(
      "aColor",
      new THREE.BufferAttribute(darkColors, 3)
    );
    pointGeometry.setAttribute(
      "aLightColor",
      new THREE.BufferAttribute(lightColors, 3)
    );
    pointGeometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));

    const initialDark = isDarkRef.current;

    const pointMaterial = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uSweepAngle: { value: -Math.PI * 0.5 },
        uPixelRatio: { value: currentPixelRatio },
        uOrigin: { value: sensorOrigin },
        uIsDark: { value: initialDark ? 1.0 : 0.0 },
      },
      vertexShader: `
        attribute vec3 aColor;
        attribute vec3 aLightColor;
        attribute float aSize;
        uniform float uSweepAngle;
        uniform float uPixelRatio;
        uniform vec3 uOrigin;
        uniform float uIsDark;
        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          vec3 delta = position - uOrigin;
          float angle = atan(delta.z, delta.x);
          float diff = mod(uSweepAngle - angle + 6.2831853, 6.2831853);
          float sweepGlow = smoothstep(0.62, 0.0, diff);

          vec3 baseCol = mix(aLightColor, aColor, uIsDark);
          vec3 sweepCol = mix(vec3(0.01, 0.52, 0.78), vec3(0.45, 0.96, 1.0), uIsDark);
          vColor = mix(baseCol, sweepCol, sweepGlow * 0.78);
          vAlpha = mix(0.68 + sweepGlow * 0.32, 0.52 + sweepGlow * 0.48, uIsDark);

          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * (1.0 + sweepGlow * 0.45) * uPixelRatio * (5.8 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          float edge = smoothstep(0.5, 0.15, dist);
          gl_FragColor = vec4(vColor, vAlpha * edge);
        }
      `,
    });

    const pointsMesh = new THREE.Points(pointGeometry, pointMaterial);
    scene.add(pointsMesh);

    const sweepGroup = new THREE.Group();
    sweepGroup.position.set(sensorOrigin.x, 0.03, sensorOrigin.z);

    const arcGeometry = new THREE.RingGeometry(0.35, 7.6, 28, 1, 0, 0.42);
    arcGeometry.rotateX(-Math.PI / 2);
    const arcMaterial = new THREE.MeshBasicMaterial({
      color: initialDark ? 0x06b6d4 : 0x0284c7,
      transparent: true,
      opacity: initialDark ? 0.11 : 0.14,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const arcMesh = new THREE.Mesh(arcGeometry, arcMaterial);
    sweepGroup.add(arcMesh);

    const beamGeometry = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0.01, 0),
      new THREE.Vector3(7.6, 0.01, 0),
    ]);
    const beamMaterial = new THREE.LineBasicMaterial({
      color: initialDark ? 0x22d3ee : 0x0284c7,
      transparent: true,
      opacity: initialDark ? 0.55 : 0.72,
    });
    const beamLine = new THREE.Line(beamGeometry, beamMaterial);
    sweepGroup.add(beamLine);
    scene.add(sweepGroup);

    const egoGeometry = new THREE.RingGeometry(0.18, 0.24, 32);
    egoGeometry.rotateX(-Math.PI / 2);
    const egoMaterial = new THREE.MeshBasicMaterial({
      color: initialDark ? 0x22d3ee : 0x1d4ed8,
      transparent: true,
      opacity: initialDark ? 0.75 : 0.85,
      side: THREE.DoubleSide,
    });
    const egoMesh = new THREE.Mesh(egoGeometry, egoMaterial);
    egoMesh.position.set(sensorOrigin.x, 0.04, sensorOrigin.z);
    scene.add(egoMesh);

    const edgeMaterials: THREE.LineBasicMaterial[] = [];
    const disposables: Array<{ dispose: () => void }> = [
      pointGeometry,
      pointMaterial,
      arcGeometry,
      arcMaterial,
      beamGeometry,
      beamMaterial,
      egoGeometry,
      egoMaterial,
    ];

    OBSTACLE_BOXES.forEach((box, idx) => {
      const boxGeo = new THREE.BoxGeometry(box.w, box.h, box.d);
      const edgesGeo = new THREE.EdgesGeometry(boxGeo);
      boxGeo.dispose();
      const edgesMat = new THREE.LineBasicMaterial({
        color: initialDark
          ? idx === 1
            ? 0x38bdf8
            : 0x22d3ee
          : idx === 1
            ? 0x1d4ed8
            : 0x0284c7,
        transparent: true,
        opacity: initialDark ? 0.68 : 0.82,
      });
      const wireframe = new THREE.LineSegments(edgesGeo, edgesMat);
      wireframe.position.set(box.x, box.y, box.z);
      scene.add(wireframe);
      edgeMaterials.push(edgesMat);
      disposables.push(edgesGeo, edgesMat);
    });

    themeMaterialsRef.current = {
      pointMaterial,
      arcMaterial,
      beamMaterial,
      egoMaterial,
      edgeMaterials,
      renderOnce: () => {
        renderer?.render(scene, camera);
      },
    };

    let targetYaw = 0;
    let targetPitch = 0;
    let currentYaw = 0;
    let currentPitch = 0;

    const supportsPointerParallax =
      !isMobile && window.matchMedia("(pointer: fine)").matches;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetYaw = THREE.MathUtils.clamp(nx * 0.35, -0.35, 0.35);
      targetPitch = THREE.MathUtils.clamp(ny * 0.18, -0.18, 0.18);
    };

    const handlePointerLeave = () => {
      targetYaw = 0;
      targetPitch = 0;
    };

    if (supportsPointerParallax) {
      container.addEventListener("pointermove", handlePointerMove);
      container.addEventListener("pointerleave", handlePointerLeave);
    }

    let isInViewport = true;
    let isTabVisible = !document.hidden;
    let contextLost = false;
    let rafId: number | null = null;
    let lastTime = performance.now();
    let sweepAngle = -Math.PI * 0.5;

    const renderFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      sweepAngle = (sweepAngle - dt * 1.15) % (Math.PI * 2);
      pointMaterial.uniforms.uSweepAngle.value = sweepAngle;
      sweepGroup.rotation.y = -sweepAngle;

      if (supportsPointerParallax) {
        currentYaw += (targetYaw - currentYaw) * 0.06;
        currentPitch += (targetPitch - currentPitch) * 0.06;
        camera.position.set(
          baseCameraPos.x + currentYaw * 1.1,
          baseCameraPos.y - currentPitch * 0.75,
          baseCameraPos.z
        );
        camera.lookAt(lookAtTarget);
      }

      renderer?.render(scene, camera);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const startLoop = () => {
      if (rafId !== null || !isInViewport || !isTabVisible || contextLost) {
        return;
      }
      lastTime = performance.now();
      const tick = (now: number) => {
        if (!isInViewport || !isTabVisible || contextLost) {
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
      if (resizeRafId !== null) {
        cancelAnimationFrame(resizeRafId);
      }
      resizeRafId = requestAnimationFrame(() => {
        resizeRafId = null;
        currentPixelRatio = Math.min(window.devicePixelRatio || 1, maxDpr);
        renderer?.setPixelRatio(currentPixelRatio);
        renderer?.setSize(width, height, false);
        pointMaterial.uniforms.uPixelRatio.value = currentPixelRatio;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        if (!isInViewport || !isTabVisible) {
          renderer?.render(scene, camera);
        }
      });
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isInViewport = entry.isIntersecting;
          if (isInViewport) startLoop();
          else stopLoop();
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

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
      themeMaterialsRef.current = null;
      stopLoop();
      if (resizeRafId !== null) {
        cancelAnimationFrame(resizeRafId);
      }
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      if (supportsPointerParallax) {
        container.removeEventListener("pointermove", handlePointerMove);
        container.removeEventListener("pointerleave", handlePointerLeave);
      }
      for (const item of disposables) {
        item.dispose();
      }
      renderer?.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, [isMobile]);

  return (
    <div
      ref={containerRef}
      className="relative size-full min-h-[230px] overflow-hidden rounded-xl bg-slate-100/90 dark:bg-navy-950/90 border border-slate-200 dark:border-blue-500/20"
    />
  );
}
