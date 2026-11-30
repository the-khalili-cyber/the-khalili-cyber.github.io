"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

type Disposable = { dispose: () => void };

function buildCuteCompanionRig(disposables: Disposable[]) {
  const track = <T extends Disposable>(item: T): T => {
    disposables.push(item);
    return item;
  };

  // Satin pearl-ceramic shell (cute, friendly, high contrast on dark & light)
  const pearlMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xe6edf7,
      metalness: 0.12,
      roughness: 0.24,
      clearcoat: 0.75,
      clearcoatRoughness: 0.12,
    }),
  );

  const trimMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.45,
      roughness: 0.3,
    }),
  );

  // Glossy dark glass face screen
  const visorMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0x050a14,
      metalness: 0.25,
      roughness: 0.06,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
    }),
  );

  const cyanGlowMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.9,
      roughness: 0.15,
    }),
  );

  const mintGlowMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x34d399,
      emissiveIntensity: 1.75,
      roughness: 0.15,
    }),
  );

  const blushMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xf472b6,
      emissive: 0xf472b6,
      emissiveIntensity: 1.1,
      transparent: true,
      opacity: 0.55,
      roughness: 0.3,
    }),
  );

  const root = new THREE.Group();

  // Head assembly (chibi rounded proportions)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.34, 0);

  const headShellGeo = track(new THREE.SphereGeometry(0.48, 48, 36));
  const headShell = new THREE.Mesh(headShellGeo, pearlMat);
  headShell.scale.set(1.16, 0.94, 0.96);
  headGroup.add(headShell);

  // Curved obsidian face visor nested smoothly into front of helmet
  const visorGeo = track(new THREE.SphereGeometry(0.45, 48, 32));
  const visor = new THREE.Mesh(visorGeo, visorMat);
  visor.scale.set(1.03, 0.72, 0.78);
  visor.position.set(0, -0.01, 0.14);
  headGroup.add(visor);

  // Cute rounded ear-cups + glowing ring accents
  const earGeo = track(new THREE.SphereGeometry(0.14, 28, 20));
  const earRingGeo = track(new THREE.TorusGeometry(0.115, 0.016, 12, 32));
  [-0.55, 0.55].forEach((xPos) => {
    const ear = new THREE.Mesh(earGeo, trimMat);
    ear.scale.set(0.55, 1, 1);
    ear.position.set(xPos, 0, -0.02);
    headGroup.add(ear);

    const earRing = new THREE.Mesh(earRingGeo, cyanGlowMat);
    earRing.rotation.y = Math.PI / 2;
    earRing.position.set(xPos + Math.sign(xPos) * 0.04, 0, -0.02);
    headGroup.add(earRing);
  });

  // Playful little antenna nub with glowing mint orb
  const antennaGroup = new THREE.Group();
  antennaGroup.position.set(0.24, 0.42, -0.04);
  antennaGroup.rotation.z = -0.22;
  const stemGeo = track(new THREE.CylinderGeometry(0.018, 0.026, 0.22, 16));
  const stem = new THREE.Mesh(stemGeo, trimMat);
  stem.position.y = 0.08;
  const orbGeo = track(new THREE.SphereGeometry(0.058, 24, 18));
  const orb = new THREE.Mesh(orbGeo, mintGlowMat);
  orb.position.y = 0.2;
  antennaGroup.add(stem, orb);
  headGroup.add(antennaGroup);

  // Expressive rounded pill eyes + blush + smile
  const eyeGeo = track(new THREE.CapsuleGeometry(0.052, 0.055, 12, 20));
  const eyeLeft = new THREE.Mesh(eyeGeo, cyanGlowMat);
  eyeLeft.position.set(-0.155, 0.02, 0.475);
  const eyeRight = new THREE.Mesh(eyeGeo, cyanGlowMat);
  eyeRight.position.set(0.155, 0.02, 0.475);

  const cheekGeo = track(new THREE.SphereGeometry(0.032, 16, 12));
  const cheekLeft = new THREE.Mesh(cheekGeo, blushMat);
  cheekLeft.scale.set(1.2, 0.7, 0.4);
  cheekLeft.position.set(-0.25, -0.08, 0.44);
  const cheekRight = new THREE.Mesh(cheekGeo, blushMat);
  cheekRight.scale.set(1.2, 0.7, 0.4);
  cheekRight.position.set(0.25, -0.08, 0.44);

  const smileGeo = track(new THREE.TorusGeometry(0.068, 0.015, 10, 24, Math.PI));
  const smile = new THREE.Mesh(smileGeo, mintGlowMat);
  smile.rotation.z = Math.PI;
  smile.position.set(0, -0.06, 0.475);
  smile.visible = false;

  headGroup.add(eyeLeft, eyeRight, cheekLeft, cheekRight, smile);
  root.add(headGroup);

  // Compact rounded chibi torso
  const torsoGroup = new THREE.Group();
  torsoGroup.position.set(0, -0.34, 0);

  const bodyGeo = track(new THREE.SphereGeometry(0.36, 40, 32));
  const body = new THREE.Mesh(bodyGeo, pearlMat);
  body.scale.set(0.95, 1.05, 0.86);
  torsoGroup.add(body);

  // Soft collar ring
  const collarGeo = track(new THREE.TorusGeometry(0.25, 0.028, 12, 32));
  const collar = new THREE.Mesh(collarGeo, trimMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, 0.28, 0);
  torsoGroup.add(collar);

  // Glowing chest heart/status pill
  const chestCoreGeo = track(new THREE.CapsuleGeometry(0.045, 0.055, 10, 16));
  const chestCore = new THREE.Mesh(chestCoreGeo, mintGlowMat);
  chestCore.rotation.z = Math.PI / 2;
  chestCore.position.set(0, 0.06, 0.305);
  torsoGroup.add(chestCore);

  // Stubby cute rounded floating arms
  const armGeo = track(new THREE.CapsuleGeometry(0.082, 0.16, 12, 20));
  const leftArm = new THREE.Group();
  leftArm.position.set(-0.42, 0.04, 0.06);
  const leftArmMesh = new THREE.Mesh(armGeo, pearlMat);
  leftArmMesh.position.y = -0.08;
  leftArm.add(leftArmMesh);

  const rightArm = new THREE.Group();
  rightArm.position.set(0.42, 0.04, 0.06);
  const rightArmMesh = new THREE.Mesh(armGeo, pearlMat);
  rightArmMesh.position.y = -0.08;
  rightArm.add(rightArmMesh);

  torsoGroup.add(leftArm, rightArm);
  root.add(torsoGroup);

  // Subtle hover halo ring underneath base
  const thrusterGeo = track(new THREE.TorusGeometry(0.22, 0.014, 10, 32));
  const thruster = new THREE.Mesh(thrusterGeo, cyanGlowMat);
  thruster.rotation.x = Math.PI / 2;
  thruster.position.set(0, -0.78, 0);
  root.add(thruster);

  return {
    root,
    headGroup,
    torsoGroup,
    antennaGroup,
    leftArm,
    rightArm,
    eyeLeft,
    eyeRight,
    cheekLeft,
    cheekRight,
    smile,
    thruster,
    cyanGlowMat,
    mintGlowMat,
  };
}

export function SentinelScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [mobilePeek, setMobilePeek] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const disposables: Disposable[] = [];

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

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.1,
      50,
    );
    camera.position.set(0, 0, 6.5);

    // Soft friendly 3-point studio lighting
    const hemi = new THREE.HemisphereLight(0xf8fafc, 0x334155, 1.5);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.75);
    keyLight.position.set(3, 5, 5);
    const rimCyan = new THREE.DirectionalLight(0x38bdf8, 1.45);
    rimCyan.position.set(-4, 2, -2);
    const rimMint = new THREE.DirectionalLight(0x34d399, 1.15);
    rimMint.position.set(4, -2, -2);
    scene.add(hemi, keyLight, rimCyan, rimMint);

    // Subtle background pixel starfield
    const starCount = 110;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 14;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      starPositions[i * 3 + 2] = -2 - Math.random() * 5;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0x7dd3fc,
      size: 0.032,
      transparent: true,
      opacity: 0.42,
    });
    disposables.push(starGeo, starMat);
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    const rig = buildCuteCompanionRig(disposables);
    scene.add(rig.root);

    const pointer = { x: 0, y: 0 };
    let smoothScroll = 0;
    let targetScroll = 0;
    let revealedState = false;
    let mobilePeekState = false;
    let rafId = 0;
    const startMs = performance.now();

    function readScrollProgress() {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      targetScroll = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    }

    function onPointerMove(e: PointerEvent) {
      pointer.x = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      pointer.y = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
    }

    function onResize() {
      const w = window.innerWidth;
      const h = Math.max(1, window.innerHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }

    readScrollProgress();
    window.addEventListener("scroll", readScrollProgress, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize);

    function applyPose(elapsed: number, p: number) {
      const isLight = document.documentElement.dataset.theme === "light";
      const isNarrow = window.innerWidth < 860;

      starMat.color.setHex(isLight ? 0x0284c7 : 0x7dd3fc);
      starMat.opacity = isLight ? 0.24 : 0.42;
      stars.position.y = p * 0.75;

      // Exact visible viewport half-width at z = 0
      const halfW = Math.tan(THREE.MathUtils.degToRad(20)) * camera.position.z * camera.aspect;
      const halfH = Math.tan(THREE.MathUtils.degToRad(20)) * camera.position.z;

      let tx = 0;
      let ty = 0;
      let tz = 0;
      let yaw = 0;
      let roll = 0;
      let scale = isNarrow ? 0.62 : 0.78;
      let isEdgePeek = false;
      let peekSide: "right" | "left" | "none" = "none";

      // Symmetric peek depth: ensures Right & Left peeks match across iPhone & Desktop
      const peekInset = isNarrow ? -0.04 : 0.26;
      const hiddenOffset = 0.78;

      if (p < 0.32) {
        // STAGE 1: Peeking curiously from RIGHT edge at top, then ducking out
        const local = p / 0.32;
        const pop =
          local < 0.55
            ? 0.85 + Math.sin((local / 0.55) * Math.PI) * 0.15
            : Math.max(0, 0.85 * (1 - (local - 0.55) / 0.45));
        tx = halfW + hiddenOffset * (1 - pop) - peekInset * pop;
        ty = (isNarrow ? 1.02 : 0.45) - local * 0.18;
        tz = 0.2;
        yaw = -0.5;
        roll = 0.34 * pop;
        isEdgePeek = true;
        peekSide = "right";
      } else if (p < 0.76) {
        // STAGE 2: Peeking symmetrically from LEFT edge mid-page, then ducking out
        const local = (p - 0.32) / 0.44;
        let pop = 0;
        if (local < 0.22) pop = local / 0.22;
        else if (local < 0.78) pop = 1;
        else pop = 1 - (local - 0.78) / 0.22;

        tx = -(halfW + hiddenOffset * (1 - pop) - peekInset * pop);
        ty = (isNarrow ? 0.58 : 0.12) - local * 0.18;
        tz = 0.2;
        yaw = 0.5;
        roll = -0.34 * pop;
        isEdgePeek = true;
        peekSide = "left";
      } else {
        // STAGE 3: Climbing cleanly UP from the bottom edge below footer
        const local = (p - 0.76) / 0.24;
        const climbEase = 1 - Math.pow(1 - local, 3);
        tx = 0;
        ty = -(halfH + 1.05) + climbEase * (isNarrow ? 1.84 : 1.92);
        tz = 0.35;
        yaw = 0;
        roll = 0;
        scale = (isNarrow ? 0.58 : 0.82) * (0.88 + climbEase * 0.12);
      }

      const bob = reducedMotion ? 0 : Math.sin(elapsed * 2.2) * 0.045;
      rig.root.position.set(tx, ty + bob, tz);
      rig.root.scale.setScalar(scale);
      rig.root.rotation.set(0, yaw, roll);

      // Head tracks cursor gently
      const lookYaw = THREE.MathUtils.clamp(pointer.x * 0.35, -0.38, 0.38);
      const lookPitch = THREE.MathUtils.clamp(-pointer.y * 0.22, -0.22, 0.22);
      rig.headGroup.rotation.y = lookYaw;
      rig.headGroup.rotation.x = lookPitch;
      rig.antennaGroup.rotation.z = -0.22 + (reducedMotion ? 0 : Math.sin(elapsed * 3.1) * 0.08);

      // Expressive eyes + cute wave on bottom reveal
      const isBottomReveal = p >= 0.86;
      const blinkCycle = elapsed % 4.0;
      const isBlinking = !reducedMotion && blinkCycle > 3.84;

      if (isBlinking) {
        rig.eyeLeft.scale.set(1.15, 0.15, 1);
        rig.eyeRight.scale.set(1.15, 0.15, 1);
      } else if (isBottomReveal) {
        // Cheerful widened/curved eyes + visible smile!
        rig.eyeLeft.scale.set(1.12, 0.82, 1);
        rig.eyeRight.scale.set(1.12, 0.82, 1);
      } else {
        rig.eyeLeft.scale.set(1, 1, 1);
        rig.eyeRight.scale.set(1, 1, 1);
      }

      rig.smile.visible = isBottomReveal;
      rig.cheekLeft.visible = isBottomReveal || isEdgePeek;
      rig.cheekRight.visible = isBottomReveal || isEdgePeek;

      // Cute arm poses per stage
      if (isEdgePeek && peekSide === "right") {
        rig.leftArm.rotation.z = -0.65;
        rig.rightArm.rotation.z = 0.15;
      } else if (isEdgePeek && peekSide === "left") {
        rig.rightArm.rotation.z = 0.65;
        rig.leftArm.rotation.z = -0.15;
      } else if (isBottomReveal) {
        // Climbing pull-up into friendly wave!
        rig.leftArm.rotation.z = -0.22;
        rig.rightArm.rotation.z = 2.25 + (reducedMotion ? 0 : Math.sin(elapsed * 5.2) * 0.28);
      } else {
        rig.leftArm.rotation.z = -0.15;
        rig.rightArm.rotation.z = 0.15;
      }

      rig.thruster.scale.setScalar(0.95 + Math.sin(elapsed * 4) * 0.06);

      if (isBottomReveal !== revealedState) {
        revealedState = isBottomReveal;
        setRevealed(isBottomReveal);
      }
      const nextMobilePeek = isNarrow && isEdgePeek && peekSide === "left";
      if (nextMobilePeek !== mobilePeekState) {
        mobilePeekState = nextMobilePeek;
        setMobilePeek(nextMobilePeek);
      }
    }

    if (reducedMotion) {
      applyPose(0, 0.96);
      renderer.render(scene, camera);
    } else {
      const animate = () => {
        rafId = window.requestAnimationFrame(animate);
        const elapsed = (performance.now() - startMs) / 1000;
        smoothScroll += (targetScroll - smoothScroll) * 0.095;
        applyPose(elapsed, smoothScroll);
        renderer.render(scene, camera);
      };
      animate();
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", readScrollProgress);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      className={mobilePeek ? "sentinel-stage is-mobile-peek" : "sentinel-stage"}
      aria-hidden="true"
    >
      <div ref={containerRef} className="sentinel-webgl" />
      <div className={revealed ? "sentinel-badge is-visible" : "sentinel-badge"}>
        {"Hi, I'm Mister Bobot. Ready to build 🚀"}
      </div>
    </div>
  );
}
