"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type Disposable = { dispose: () => void };

function buildStudioEnvScene() {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x060912);

  const panelGeo = new THREE.PlaneGeometry(10, 6);
  const panels: Array<{ pos: [number, number, number]; rot: [number, number, number]; color: number; intensity: number }> = [
    { pos: [0, 6, 2], rot: [Math.PI / 2, 0, 0], color: 0xf8fafc, intensity: 2.2 },
    { pos: [-7, 2, 2], rot: [0, Math.PI / 2, 0], color: 0x22d3ee, intensity: 2.6 },
    { pos: [7, -1, 1], rot: [0, -Math.PI / 2, 0], color: 0x34d399, intensity: 2.1 },
    { pos: [0, -5, 4], rot: [-Math.PI / 2.2, 0, 0], color: 0xf59e0b, intensity: 1.6 },
  ];

  const cleanups: Disposable[] = [panelGeo];
  for (const p of panels) {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(p.color).multiplyScalar(p.intensity),
      side: THREE.DoubleSide,
    });
    cleanups.push(mat);
    const mesh = new THREE.Mesh(panelGeo, mat);
    mesh.position.set(...p.pos);
    mesh.rotation.set(...p.rot);
    envScene.add(mesh);
  }

  return {
    envScene,
    dispose: () => cleanups.forEach((d) => d.dispose()),
  };
}

const AURORA_RING_VERTEX = /* glsl */ `
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const AURORA_RING_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uTheme;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying vec2 vUv;

  void main() {
    float ndotv = abs(dot(normalize(vNormalWorld), normalize(vViewDir)));
    float fresnel = pow(1.0 - ndotv, 2.2);

    float wave = 0.5 + 0.5 * sin(vUv.x * 12.56637 + uTime * 1.15 + uScroll * 4.2);
    float amberWave = 0.5 + 0.5 * cos(vUv.x * 6.28318 - uTime * 0.72 + uScroll * 2.5);

    vec3 cyan = vec3(0.133, 0.827, 0.933);
    vec3 mint = vec3(0.204, 0.827, 0.600);
    vec3 amber = vec3(0.961, 0.620, 0.043);

    vec3 col = mix(cyan, mint, wave);
    col = mix(col, amber, amberWave * (0.28 + 0.16 * uScroll));

    if (uTheme > 0.5) {
      col *= 0.72;
    }

    float rimAlpha = mix(0.26, 0.92, fresnel);
    float pulse = 0.84 + 0.16 * sin(uTime * 1.9 + vUv.x * 6.28318);
    gl_FragColor = vec4(col * (0.95 + fresnel * 0.65), rimAlpha * pulse);
  }
`;

const CORE_VERTEX = /* glsl */ `
  varying vec3 vPos;
  varying vec3 vNormalW;
  varying vec3 vViewW;

  void main() {
    vPos = position;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vViewW = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const CORE_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uTheme;
  varying vec3 vPos;
  varying vec3 vNormalW;
  varying vec3 vViewW;

  void main() {
    float fresnel = pow(1.0 - max(dot(normalize(vNormalW), normalize(vViewW)), 0.0), 2.4);
    float swirl = 0.5 + 0.5 * sin(vPos.y * 5.0 + vPos.x * 3.5 + uTime * 1.4 + uScroll * 3.0);

    vec3 cyan = vec3(0.133, 0.827, 0.933);
    vec3 mint = vec3(0.204, 0.827, 0.600);
    vec3 amber = vec3(0.961, 0.620, 0.043);

    vec3 base = mix(cyan, mint, swirl);
    base = mix(base, amber, smoothstep(0.55, 1.0, fresnel) * 0.6);

    float alpha = mix(0.28, 0.85, fresnel);
    if (uTheme > 0.5) {
      base *= 0.8;
      alpha *= 0.72;
    }

    gl_FragColor = vec4(base * (1.05 + fresnel * 0.7), alpha);
  }
`;

export function AuroraArtifactScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const disposables: Disposable[] = [];
    const track = <T extends Disposable>(item: T): T => {
      disposables.push(item);
      return item;
    };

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
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.1,
      50,
    );
    camera.position.set(0, 0, 7.2);

    // Studio reflections via PMREM + procedural aurora studio light panels
    let envTarget: THREE.WebGLRenderTarget | null = null;
    try {
      const pmrem = new THREE.PMREMGenerator(renderer);
      const studio = buildStudioEnvScene();
      envTarget = pmrem.fromScene(studio.envScene, 0.04);
      scene.environment = envTarget.texture;
      studio.dispose();
      pmrem.dispose();
    } catch {
      // Fallback to direct lights only if PMREM unavailable
    }

    // Balanced studio + aurora accent lighting
    const hemi = new THREE.HemisphereLight(0xf2f6fb, 0x0f172a, 1.1);
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 5, 6);
    const cyanRim = new THREE.DirectionalLight(0x22d3ee, 2.6);
    cyanRim.position.set(-5, 2, 2);
    const mintRim = new THREE.DirectionalLight(0x34d399, 2.0);
    mintRim.position.set(4, -3, 1);
    const amberRim = new THREE.DirectionalLight(0xf59e0b, 1.65);
    amberRim.position.set(-1, -4, -2);
    scene.add(hemi, keyLight, cyanRim, mintRim, amberRim);

    // Root artifact group (positioned via scroll waypoints)
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    // Inner interactive spin group (controlled by 360° drag + inertia)
    const spinGroup = new THREE.Group();
    stageGroup.add(spinGroup);

    // Primary sculpted iridescent liquid-metal torus knot
    const knotGeo = track(new THREE.TorusKnotGeometry(0.92, 0.24, 220, 42, 2, 3));
    const knotMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x0d1726,
        metalness: 0.34,
        roughness: 0.09,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        iridescence: 1.0,
        iridescenceIOR: 1.42,
        iridescenceThicknessMinimum: 180,
        iridescenceThicknessMaximum: 620,
        reflectivity: 1.0,
        envMapIntensity: 1.55,
      }),
    );
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    spinGroup.add(knotMesh);

    // Inner sculpted luminous energy core
    const coreUniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uTheme: { value: 0 },
    };
    const coreGeo = track(new THREE.IcosahedronGeometry(0.46, 5));
    const coreMat = track(
      new THREE.ShaderMaterial({
        vertexShader: CORE_VERTEX,
        fragmentShader: CORE_FRAGMENT,
        uniforms: coreUniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    spinGroup.add(coreMesh);

    // Inner architectural wireframe lattice around core
    const cageGeo = track(new THREE.IcosahedronGeometry(0.62, 1));
    const cageEdges = track(new THREE.EdgesGeometry(cageGeo));
    const cageMat = track(
      new THREE.LineBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.36,
      }),
    );
    const cageLines = new THREE.LineSegments(cageEdges, cageMat);
    spinGroup.add(cageLines);

    // Custom Fresnel/aurora orbital filament rings
    const ringUniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uTheme: { value: 0 },
    };
    const ringMat = track(
      new THREE.ShaderMaterial({
        vertexShader: AURORA_RING_VERTEX,
        fragmentShader: AURORA_RING_FRAGMENT,
        uniforms: ringUniforms,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
      }),
    );

    const ringGeoA = track(new THREE.TorusGeometry(1.56, 0.018, 20, 140));
    const ringA = new THREE.Mesh(ringGeoA, ringMat);
    ringA.rotation.set(Math.PI * 0.36, 0.35, 0.12);
    spinGroup.add(ringA);

    const ringGeoB = track(new THREE.TorusGeometry(1.82, 0.011, 16, 140));
    const ringB = new THREE.Mesh(ringGeoB, ringMat);
    ringB.rotation.set(-Math.PI * 0.28, -0.52, 0.4);
    spinGroup.add(ringB);

    // Restrained floating micro-particles in depth
    const particleCount = 68;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.0 + Math.random() * 2.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi) * 0.72;
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta) - 0.8;
    }
    const pGeo = track(new THREE.BufferGeometry());
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pMat = track(
      new THREE.PointsMaterial({
        color: 0x7dd3fc,
        size: 0.036,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
      }),
    );
    const dust = new THREE.Points(pGeo, pMat);
    scene.add(dust);

    // Interactive 360° drag rotation state
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let userYaw = -0.35;
    let userPitch = 0.22;
    let velYaw = 0;
    let velPitch = 0;
    let hasInteracted = false;

    let targetScroll = 0;
    let smoothScroll = 0;
    let rafId = 0;
    let accentBias = 0; // 0 = cyan, 1 = emerald, 2 = amber
    let targetAccentBias = 0;
    let cachedZoneRect: { cx: number; cy: number; h: number } | null = null;
    const startMs = performance.now();

    function getOrbitZone(): HTMLElement | null {
      return document.querySelector<HTMLElement>(".hero-orbit-zone");
    }

    function updateZoneCache() {
      const zoneEl = getOrbitZone();
      if (!zoneEl) {
        cachedZoneRect = null;
        return;
      }
      const rect = zoneEl.getBoundingClientRect();
      cachedZoneRect = {
        cx: ((rect.left + rect.width / 2) / Math.max(1, window.innerWidth)) * 2 - 1,
        cy: -(((rect.top + rect.height * 0.44) / Math.max(1, window.innerHeight)) * 2 - 1),
        h: rect.height,
      };
    }

    function readScrollProgress() {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      targetScroll = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      updateZoneCache();
    }

    function onAccentShift(e: Event) {
      const accent = (e as CustomEvent<string>).detail;
      targetAccentBias = accent === "amber" ? 2 : accent === "emerald" ? 1 : 0;
    }

    const pointer = { x: 0, y: 0 };

    function onZonePointerDown(e: PointerEvent) {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      velYaw = 0;
      velPitch = 0;
      const zone = getOrbitZone();
      zone?.classList.add("is-dragging");
      try {
        (e.currentTarget as HTMLElement)?.setPointerCapture?.(e.pointerId);
      } catch {}

      if (!hasInteracted) {
        hasInteracted = true;
        document.querySelector(".orbit-hint")?.classList.add("is-interacted");
      }
    }

    function onWindowPointerMove(e: PointerEvent) {
      pointer.x = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      pointer.y = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);

      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;

      const deltaYaw = dx * 0.0085;
      const deltaPitch = dy * 0.0075;
      userYaw += deltaYaw;
      userPitch = THREE.MathUtils.clamp(userPitch + deltaPitch, -1.35, 1.35);
      velYaw = deltaYaw;
      velPitch = deltaPitch;
    }

    function onWindowPointerUp() {
      if (!isDragging) return;
      isDragging = false;
      getOrbitZone()?.classList.remove("is-dragging");
    }

    function onResize() {
      const w = window.innerWidth;
      const h = Math.max(1, window.innerHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      updateZoneCache();
    }

    const orbitZone = getOrbitZone();
    orbitZone?.addEventListener("pointerdown", onZonePointerDown);
    window.addEventListener("pointermove", onWindowPointerMove, { passive: true });
    window.addEventListener("pointerup", onWindowPointerUp);
    window.addEventListener("pointercancel", onWindowPointerUp);
    window.addEventListener("scroll", readScrollProgress, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("portfolio-accent-shift", onAccentShift);
    readScrollProgress();

    function applyFrame(elapsed: number, p: number) {
      const isLight = document.documentElement.dataset.theme === "light";
      const vw = window.innerWidth;
      const isNarrow = vw < 980;
      const halfH = Math.tan(THREE.MathUtils.degToRad(18)) * camera.position.z;
      const halfW = halfH * camera.aspect;

      // Adapt material response cleanly to Obsidian vs Daylight
      knotMat.color.setHex(isLight ? 0x2a3b52 : 0x0b1524);
      knotMat.metalness = isLight ? 0.56 : 0.34;
      knotMat.roughness = isLight ? 0.14 : 0.09;
      knotMat.envMapIntensity = isLight ? 1.25 : 1.55;
      hemi.intensity = isLight ? 1.45 : 1.1;
      cageMat.color.setHex(isLight ? 0x0284c7 : 0x22d3ee);
      cageMat.opacity = isLight ? 0.24 : 0.36;
      pMat.color.setHex(isLight ? 0x0369a1 : 0x7dd3fc);
      pMat.opacity = isLight ? 0.18 : 0.32;

      coreUniforms.uTime.value = elapsed;
      coreUniforms.uScroll.value = p;
      coreUniforms.uTheme.value = isLight ? 1 : 0;
      ringUniforms.uTime.value = elapsed;
      ringUniforms.uScroll.value = p;
      ringUniforms.uTheme.value = isLight ? 1 : 0;

      // Smoothly modulate rim lights as scroll chapters & drawer focus shift accent
      accentBias += (targetAccentBias - accentBias) * 0.06;
      const amberWeight = THREE.MathUtils.clamp(accentBias - 1, 0, 1);
      const emeraldWeight = 1 - Math.abs(accentBias - 1);
      cyanRim.intensity = 2.5 * (1 - amberWeight * 0.5);
      mintRim.intensity = 2.0 + emeraldWeight * 1.1;
      amberRim.intensity = 1.65 + amberWeight * 1.8;

      // Scroll-linked camera waypoint mapping using cached hero rect (zero per-frame layout reads)
      let heroX = halfW * 0.48;
      let heroY = halfH * 0.22;
      let heroScale = isNarrow ? 0.52 : 0.64;

      if (cachedZoneRect) {
        heroX = cachedZoneRect.cx * halfW;
        heroY = cachedZoneRect.cy * halfH;
        const targetWorldH = (cachedZoneRect.h / Math.max(1, window.innerHeight)) * (halfH * 2);
        heroScale = THREE.MathUtils.clamp(targetWorldH / 4.2, 0.38, 0.64);
      }

      const heroFade = THREE.MathUtils.smoothstep(p, 0, 0.22);
      const footerBloom = THREE.MathUtils.smoothstep(p, 0.78, 1.0);
      const midWave = Math.sin(p * Math.PI * 1.4);

      const driftX = isNarrow
        ? Math.sin(p * Math.PI * 2) * halfW * 0.28
        : halfW * 0.82 * (midWave > 0 ? 1 : -1) * Math.abs(midWave);
      const driftY = THREE.MathUtils.lerp(0.18, -0.24, p) + Math.sin(p * Math.PI * 2) * 0.24;
      const driftZ = THREE.MathUtils.lerp(0, -1.9, heroFade);
      const driftScale = isNarrow ? 0.44 : 0.62;

      // Stay alive softly in reading sections (0.14), bloom cleanly near footer (0.48)
      const stageOpacity =
        THREE.MathUtils.lerp(1.0, 0.14, heroFade) + footerBloom * 0.34;
      if (container && container.parentElement) {
        container.parentElement.style.opacity = Math.min(1, stageOpacity).toFixed(3);
      }

      const tx = THREE.MathUtils.lerp(heroX, driftX, heroFade);
      const ty = THREE.MathUtils.lerp(heroY, driftY, heroFade);
      const tz = driftZ;
      const scale = THREE.MathUtils.lerp(heroScale, driftScale, heroFade);

      const bob = reducedMotion ? 0 : Math.sin(elapsed * 1.25) * 0.06;
      stageGroup.position.set(tx, ty + bob, tz);
      stageGroup.scale.setScalar(scale);

      // Inertia decay + slow ambient spin when idle
      if (!isDragging && !reducedMotion) {
        velYaw *= 0.94;
        velPitch *= 0.94;
        userYaw += velYaw + 0.0022;
        userPitch = THREE.MathUtils.clamp(userPitch + velPitch, -1.35, 1.35);
      }

      const parallaxYaw = reducedMotion ? 0 : pointer.x * 0.16;
      const parallaxPitch = reducedMotion ? 0 : -pointer.y * 0.12;
      spinGroup.rotation.y = userYaw + parallaxYaw + p * Math.PI * 1.3;
      spinGroup.rotation.x = userPitch + parallaxPitch + Math.sin(p * Math.PI) * 0.28;

      if (!reducedMotion) {
        coreMesh.rotation.y = -elapsed * 0.45;
        coreMesh.rotation.x = elapsed * 0.28;
        cageLines.rotation.y = elapsed * 0.22;
        cageLines.rotation.z = -elapsed * 0.18;
        ringA.rotation.z = 0.12 + elapsed * 0.22;
        ringB.rotation.z = 0.4 - elapsed * 0.16;
        dust.rotation.y = elapsed * 0.025 + p * 0.6;
        dust.position.y = p * 0.6;
      }
    }

    function onThemeChange() {
      if (reducedMotion) {
        applyFrame(0, 0);
        renderer.render(scene, camera);
      }
    }
    window.addEventListener("portfolio-theme-change", onThemeChange);

    if (reducedMotion) {
      applyFrame(0, 0);
      renderer.render(scene, camera);
    } else {
      const tick = () => {
        rafId = window.requestAnimationFrame(tick);
        const elapsed = (performance.now() - startMs) / 1000;
        smoothScroll += (targetScroll - smoothScroll) * 0.085;
        applyFrame(elapsed, smoothScroll);
        renderer.render(scene, camera);
      };
      tick();
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      orbitZone?.removeEventListener("pointerdown", onZonePointerDown);
      window.removeEventListener("pointermove", onWindowPointerMove);
      window.removeEventListener("pointerup", onWindowPointerUp);
      window.removeEventListener("pointercancel", onWindowPointerUp);
      window.removeEventListener("scroll", readScrollProgress);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("portfolio-accent-shift", onAccentShift);
      window.removeEventListener("portfolio-theme-change", onThemeChange);
      envTarget?.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div className="artifact-stage" aria-hidden="true">
      <div ref={containerRef} className="artifact-canvas-wrap" />
    </div>
  );
}
