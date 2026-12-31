"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

type MaterialMode = "obsidian" | "wireframe" | "chrome";

const MODES: { id: MaterialMode; label: string }[] = [
  { id: "obsidian", label: "OBSIDIAN SILK" },
  { id: "chrome", label: "LIQUID CHROME" },
  { id: "wireframe", label: "ARCHITECTURAL MESH" },
];

interface ThreeAtelierStageProps {
  scrollProgressRef?: React.MutableRefObject<number>;
}

/**
 * Interactive Three.js WebGL 3D Fabric & Chrome Atelier Sculpture.
 * - Real-time multi-octave cloth wave simulation responding to pointer & scroll
 * - Scroll-coupled camera dolly arc & orbiting brushed-chrome rail ring
 * - Pauses automatically when scrolled out of view (IntersectionObserver)
 */
export function ThreeAtelierStage({
  scrollProgressRef,
}: ThreeAtelierStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef<MaterialMode>("obsidian");
  const [mode, setMode] = useState<MaterialMode>("obsidian");
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.1,
      50
    );
    camera.position.set(0, 0.2, 6.2);

    // Studio three-point + pointer-tracked neon rim lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf5f5f2, 2.2);
    keyLight.position.set(3.5, 4.5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd4d4d8, 1.3);
    rimLight.position.set(-4.5, -2.5, 3);
    scene.add(rimLight);

    const neonLight = new THREE.PointLight(0xededea, 14, 14, 1.6);
    neonLight.position.set(2.2, 1.2, 2.4);
    scene.add(neonLight);

    // Main sculptural group
    const group = new THREE.Group();
    scene.add(group);

    // 1. Sculpted heavyweight cloth plane
    const clothGeo = new THREE.PlaneGeometry(6.8, 4.1, 68, 42);
    const basePositions = new Float32Array(
      clothGeo.attributes.position.array.length
    );
    basePositions.set(clothGeo.attributes.position.array);

    const clothMat = new THREE.MeshPhysicalMaterial({
      color: 0x161618,
      roughness: 0.28,
      metalness: 0.35,
      clearcoat: 0.75,
      clearcoatRoughness: 0.22,
      side: THREE.DoubleSide,
    });
    const clothMesh = new THREE.Mesh(clothGeo, clothMat);
    clothMesh.rotation.x = -0.18;
    group.add(clothMesh);

    // 2. Orbiting brushed-chrome garment rail ring
    const ringGeo = new THREE.TorusGeometry(2.15, 0.045, 24, 120);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xe6e6e3,
      metalness: 0.94,
      roughness: 0.14,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.set(0.55, -0.35, 0.12);
    group.add(ringMesh);

    // 3. Precision neon accent halo
    const haloGeo = new THREE.TorusGeometry(2.42, 0.012, 12, 120);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xededea,
      transparent: true,
      opacity: 0.45,
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    haloMesh.rotation.set(-0.48, 0.4, 0.25);
    group.add(haloMesh);

    // 4. Subtle floating studio dust motes
    const particleCount = 70;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 9;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 5.5;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(pPositions, 3)
    );
    const particleMat = new THREE.PointsMaterial({
      color: 0xededea,
      size: 0.032,
      transparent: true,
      opacity: 0.45,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Pointer interaction
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.targetX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.targetY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    const onPointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };
    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave, { passive: true });

    // ResizeObserver for crisp responsive rendering
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // Pause when scrolled off-screen
    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = reducedMotion ? 0.5 : clock.getElapsedTime();

      // Smooth pointer lerp
      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;

      // Scroll-coupled camera dolly & wave energy (0 -> 1 across Manifesto section)
      const sp = scrollProgressRef?.current ?? 0.5;
      if (!reducedMotion) {
        camera.position.z = 6.75 - sp * 1.15;
        camera.position.y = 0.48 - sp * 0.72;
        camera.lookAt(0, 0, 0);
      }

      // Apply active material mode dynamically
      const currentMode = modeRef.current;
      if (currentMode === "wireframe") {
        clothMat.wireframe = true;
        clothMat.color.setHex(0xededea);
        clothMat.metalness = 0.2;
        clothMat.roughness = 0.4;
      } else if (currentMode === "chrome") {
        clothMat.wireframe = false;
        clothMat.color.setHex(0xd8d8d4);
        clothMat.metalness = 0.92;
        clothMat.roughness = 0.14;
      } else {
        clothMat.wireframe = false;
        clothMat.color.setHex(0x161618);
        clothMat.metalness = 0.35;
        clothMat.roughness = 0.28;
      }

      // Deform cloth vertices with fluid multi-octave silk waves + pointer ripple
      const posAttr = clothGeo.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      const scrollBoost = 1 + Math.abs(sp - 0.5) * 0.35;
      for (let i = 0; i < arr.length; i += 3) {
        const bx = basePositions[i];
        const by = basePositions[i + 1];
        const wave1 = Math.sin(bx * 1.15 + t * 1.05 + sp * 1.8) * 0.26 * scrollBoost;
        const wave2 = Math.cos(by * 1.45 - t * 0.85) * 0.18;
        const wave3 = Math.sin((bx + by) * 0.85 + t * 0.7) * 0.12;
        const dx = bx - pointer.x * 3.0;
        const dy = by - pointer.y * 1.8;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const ripple = Math.exp(-dist * 0.65) * 0.45 * Math.cos(dist * 2.4 - t * 2.5);
        arr[i + 2] = wave1 + wave2 + wave3 + ripple;
      }
      posAttr.needsUpdate = true;
      clothGeo.computeVertexNormals();

      // Tilt sculpture & orbit chrome rings with scroll coupling
      group.rotation.y = pointer.x * 0.24 + (sp - 0.5) * 0.36 + Math.sin(t * 0.25) * 0.06;
      group.rotation.x = -pointer.y * 0.14 + (sp - 0.5) * 0.12;

      ringMesh.rotation.z = t * 0.18 + sp * 1.4;
      ringMesh.rotation.y = -0.35 + Math.sin(t * 0.32) * 0.18 + sp * 0.45;
      haloMesh.rotation.z = -t * 0.12 - sp * 1.1;
      haloMesh.rotation.x = -0.48 + Math.cos(t * 0.28) * 0.15;

      particles.rotation.y = t * 0.04;

      neonLight.position.x = pointer.x * 3.2 + Math.cos(t * 0.6) * 0.8;
      neonLight.position.y = pointer.y * 2.0 + Math.sin(t * 0.5) * 0.6;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      clothGeo.dispose();
      clothMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      data-cursor="DRAG 3D"
      className="relative h-[420px] w-full overflow-hidden border border-white/12 bg-[#0b0b0c] sm:h-[480px]"
    >
      {webglFailed ? (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#161618] to-[#080809] p-8 text-center">
          <p className="font-ui-micro text-white/60">
            ATELIER 3D FABRIC STUDY — JOURNEY BEGINS
          </p>
        </div>
      ) : (
        <div ref={containerRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
      )}

      {/* Overlay HUD: Atelier 3D Telemetry + Material Mode Switcher */}
      <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2">
        <span className="h-2 w-2 animate-pulse rounded-full bg-[#EDEDEA]" />
        <span className="font-ui-micro text-[10px] text-white/75">
          THREE.JS · LIVE 3D TEXTILE STUDY
        </span>
      </div>

      <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-3">
        <span className="font-ui-micro hidden text-[10px] text-white/45 sm:inline">
          MOVE POINTER TO RIPPLE FABRIC
        </span>
        <div
          role="group"
          aria-label="3D textile material mode"
          className="inline-flex flex-wrap gap-1.5"
        >
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={mode === m.id}
              onClick={() => setMode(m.id)}
              className={`font-ui-micro cursor-pointer border px-3 py-1.5 text-[10px] transition-colors ${
                mode === m.id
                  ? "border-[#FFFFFF] bg-[#FFFFFF] font-bold text-[#111111]"
                  : "border-white/20 bg-black/50 text-white/75 backdrop-blur-xs hover:border-white/60"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
