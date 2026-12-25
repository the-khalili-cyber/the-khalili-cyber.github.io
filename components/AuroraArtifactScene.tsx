"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

type Disposable = { dispose: () => void };

function buildLiquidStudioEnvScene() {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x070b14);

  const softboxGeo = new THREE.PlaneGeometry(12, 4.2);
  const stripGeo = new THREE.PlaneGeometry(16, 1.3);
  const panels: Array<{
    geo: THREE.BufferGeometry;
    pos: [number, number, number];
    rot: [number, number, number];
    color: number;
    intensity: number;
  }> = [
    // Overhead architectural softboxes for crisp liquid-glass specular ribbons
    { geo: softboxGeo, pos: [0, 7.5, 2.5], rot: [Math.PI / 2, 0, 0], color: 0xffffff, intensity: 3.0 },
    { geo: stripGeo, pos: [0, 4.2, 7.0], rot: [Math.PI / 3.4, 0, 0], color: 0xe6f6ff, intensity: 2.8 },
    { geo: stripGeo, pos: [0, -3.5, 7.2], rot: [-Math.PI / 3.2, 0, 0], color: 0xf8fafc, intensity: 1.6 },
    // Aurora caustic edge panels (cyan, bioluminescent mint, warm amber)
    { geo: softboxGeo, pos: [-8.0, 2.0, 1.5], rot: [0, Math.PI / 2.2, 0], color: 0x22d3ee, intensity: 3.2 },
    { geo: softboxGeo, pos: [8.0, -0.5, 1.2], rot: [0, -Math.PI / 2.2, 0], color: 0x34d399, intensity: 2.7 },
    { geo: softboxGeo, pos: [-1.2, -6.5, -1.5], rot: [-Math.PI / 2.1, 0, 0], color: 0xf59e0b, intensity: 2.1 },
    { geo: stripGeo, pos: [0, 0.5, -8.0], rot: [0, 0, 0], color: 0x99f6e4, intensity: 1.9 },
  ];

  const cleanups: Disposable[] = [softboxGeo, stripGeo];
  for (const p of panels) {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(p.color).multiplyScalar(p.intensity),
      side: THREE.DoubleSide,
    });
    cleanups.push(mat);
    const mesh = new THREE.Mesh(p.geo, mat);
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
    float fresnel = pow(1.0 - ndotv, 2.0);

    float wave = 0.5 + 0.5 * sin(vUv.x * 12.56637 + uTime * 1.1 + uScroll * 4.0);
    float amberWave = 0.5 + 0.5 * cos(vUv.x * 6.28318 - uTime * 0.68 + uScroll * 2.4);

    vec3 cyan = vec3(0.133, 0.827, 0.933);
    vec3 mint = vec3(0.204, 0.827, 0.600);
    vec3 amber = vec3(0.961, 0.620, 0.043);

    vec3 col = mix(cyan, mint, wave);
    col = mix(col, amber, amberWave * (0.28 + 0.2 * uScroll));

    if (uTheme > 0.5) {
      col *= 0.68;
    }

    float rimAlpha = mix(0.28, 0.9, fresnel);
    float pulse = 0.86 + 0.14 * sin(uTime * 1.8 + vUv.x * 6.28318);
    gl_FragColor = vec4(col * (0.95 + fresnel * 0.6), rimAlpha * pulse);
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
    float ndv = max(dot(normalize(vNormalW), normalize(vViewW)), 0.0);
    float fresnel = pow(1.0 - ndv, 2.2);
    float swirl = 0.5 + 0.5 * sin(vPos.y * 5.2 + vPos.x * 3.8 + uTime * 1.4 + uScroll * 3.2);

    vec3 cyan = vec3(0.133, 0.827, 0.933);
    vec3 mint = vec3(0.204, 0.827, 0.600);
    vec3 amber = vec3(0.961, 0.620, 0.043);

    vec3 base = mix(cyan, mint, swirl);
    base = mix(base, amber, smoothstep(0.48, 1.0, fresnel) * 0.65);

    if (uTheme > 0.5) {
      base *= 0.78;
    }

    gl_FragColor = vec4(base * (1.15 + fresnel * 0.85), 0.96);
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

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      34,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.1,
      50,
    );
    camera.position.set(0, 0, 7.6);

    // Studio reflections via PMREM + high-contrast liquid-glass softbox scene
    let envTarget: THREE.WebGLRenderTarget | null = null;
    try {
      const pmrem = new THREE.PMREMGenerator(renderer);
      const studio = buildLiquidStudioEnvScene();
      envTarget = pmrem.fromScene(studio.envScene, 0.03);
      scene.environment = envTarget.texture;
      studio.dispose();
      pmrem.dispose();
    } catch {
      // Fallback to direct lights if PMREM unavailable
    }

    const hemi = new THREE.HemisphereLight(0xf8fafc, 0x0f172a, 1.2);
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(4, 6, 7);
    const cyanRim = new THREE.DirectionalLight(0x22d3ee, 2.6);
    cyanRim.position.set(-5, 2, 2);
    const mintRim = new THREE.DirectionalLight(0x34d399, 2.1);
    mintRim.position.set(4, -3, 1);
    const amberRim = new THREE.DirectionalLight(0xf59e0b, 1.75);
    amberRim.position.set(-1, -4, -2);
    scene.add(hemi, keyLight, cyanRim, mintRim, amberRim);

    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    const spinGroup = new THREE.Group();
    stageGroup.add(spinGroup);

    // Shared theme-adaptive Liquid Glass shell + Iridescent Obsidian Chrome heart
    const glassMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xdcf4ff,
        metalness: 0.02,
        roughness: 0.04,
        transmission: 0.9,
        thickness: 1.6,
        ior: 1.48,
        dispersion: 0.7,
        clearcoat: 1.0,
        clearcoatRoughness: 0.03,
        iridescence: 0.95,
        iridescenceIOR: 1.38,
        iridescenceThicknessMinimum: 180,
        iridescenceThicknessMaximum: 600,
        attenuationColor: new THREE.Color(0x0c4a6e),
        attenuationDistance: 2.6,
        envMapIntensity: 1.9,
        transparent: true,
        opacity: 1.0,
      }),
    );

    const metalMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x0b1524,
        metalness: 0.9,
        roughness: 0.14,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        iridescence: 1.0,
        iridescenceIOR: 1.42,
        iridescenceThicknessMinimum: 200,
        iridescenceThicknessMaximum: 620,
        envMapIntensity: 1.75,
      }),
    );

    const coreUniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uTheme: { value: 0 },
    };
    const coreMat = track(
      new THREE.ShaderMaterial({
        vertexShader: CORE_VERTEX,
        fragmentShader: CORE_FRAGMENT,
        uniforms: coreUniforms,
        transparent: true,
        depthWrite: true,
      }),
    );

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

    // Subtle floating ambient dust motes
    const particleCount = 54;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.1 + Math.random() * 2.8;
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
        color: 0x99f6e4,
        size: 0.032,
        transparent: true,
        opacity: 0.28,
        depthWrite: false,
      }),
    );
    const dust = new THREE.Points(pGeo, pMat);
    scene.add(dust);

    // Load Blender-authored Liquid Glass Exploding Monolith (.glb)
    let disposed = false;
    let mixer: THREE.AnimationMixer | null = null;
    let explodeAction: THREE.AnimationAction | null = null;
    let clipDuration = 4.0;
    let loadedRoot: THREE.Object3D | null = null;

    const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
    const modelUrl = `${basePath}/models/obsidian-monolith.glb?v=2026-knot-v2`;

    const loader = new GLTFLoader();
    loader.load(
      modelUrl,
      (gltf) => {
        if (disposed) return;
        loadedRoot = gltf.scene;

        loadedRoot.traverse((child) => {
          if (!(child instanceof THREE.Mesh)) return;
          const matName =
            child.material && "name" in child.material
              ? String((child.material as THREE.Material).name)
              : "";

          if (child.geometry) track(child.geometry);
          if (Array.isArray(child.material)) {
            child.material.forEach((m) => m.dispose?.());
          } else {
            child.material?.dispose?.();
          }

          if (matName.includes("LiquidGlassShell") || child.name.includes("LiquidGlass")) {
            child.material = glassMat;
            child.renderOrder = 2;
          } else if (matName.includes("MachinedMetal") || child.name.includes("ObsidianCore")) {
            child.material = metalMat;
            child.renderOrder = 1;
          } else if (matName.includes("EnergyCoreMat") || child.name.includes("EnergyCore")) {
            child.material = coreMat;
            child.renderOrder = 0;
          } else if (matName.includes("AuroraRingMat") || child.name.includes("OrbitRing")) {
            child.material = ringMat;
            child.renderOrder = 3;
          }
        });

        spinGroup.add(loadedRoot);

        if (gltf.animations && gltf.animations.length > 0) {
          // Pick the longest animation clip exported from Blender
          const clip = gltf.animations.reduce((best, cur) =>
            cur.duration > best.duration ? cur : best,
          );
          clipDuration = Math.max(0.01, clip.duration);
          mixer = new THREE.AnimationMixer(loadedRoot);
          explodeAction = mixer.clipAction(clip);
          explodeAction.play();
          explodeAction.paused = true;
          explodeAction.time = 0;
          mixer.update(0);
        }

        if (reducedMotion) {
          applyFrame(0, 0);
          renderer.render(scene, camera);
        }
      },
      undefined,
      () => {
        // Silently degrade if model fetch fails (page stays fully usable)
      },
    );

    // Interactive 360° drag rotation state
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let userYaw = -0.52;
    let userPitch = 0.24;
    let velYaw = 0;
    let velPitch = 0;
    let hasInteracted = false;

    const pointer = { x: 0, y: 0 };
    let targetScroll = 0;
    let smoothScroll = 0;
    let rafId = 0;
    let accentBias = 0;
    let targetAccentBias = 0;
    let cachedZone: { docTop: number; cx: number; h: number } | null = null;
    let cachedMaxScroll = 1;
    let lastStageOpacity = -1;
    let lastMixerScroll = -1;
    let isPageHidden = document.hidden;
    const startMs = performance.now();

    function getOrbitZone(): HTMLElement | null {
      return document.querySelector<HTMLElement>(".hero-orbit-zone");
    }

    function updateZoneCache() {
      cachedMaxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const zoneEl = getOrbitZone();
      if (!zoneEl) {
        cachedZone = null;
        return;
      }
      const rect = zoneEl.getBoundingClientRect();
      cachedZone = {
        docTop: rect.top + window.scrollY + rect.height * 0.44,
        cx: ((rect.left + rect.width / 2) / Math.max(1, window.innerWidth)) * 2 - 1,
        h: rect.height,
      };
    }

    function readScrollProgress() {
      targetScroll = Math.max(0, Math.min(1, window.scrollY / cachedMaxScroll));
    }

    function onAccentShift(e: Event) {
      const accent = (e as CustomEvent<string>).detail;
      targetAccentBias = accent === "amber" ? 2 : accent === "emerald" ? 1 : 0;
    }

    function onZonePointerDown(e: PointerEvent) {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      velYaw = 0;
      velPitch = 0;
      const zoneEl = getOrbitZone();
      zoneEl?.classList.add("is-dragging");
      try {
        (e.currentTarget as HTMLElement)?.setPointerCapture?.(e.pointerId);
      } catch {}

      if (!hasInteracted) {
        hasInteracted = true;
        zoneEl?.setAttribute("data-interacted", "true");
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

    function applyThemeMaterials() {
      const isLight = document.documentElement.dataset.theme === "light";
      // Adapt Liquid Glass tint & Obsidian Chrome depth for Northern Lights (Obsidian) vs Mesh Sunset (Daylight)
      if (isLight) {
        glassMat.color.setHex(0xfff6ee);
        glassMat.attenuationColor.setHex(0xc2785c);
        glassMat.transmission = 0.86;
        glassMat.envMapIntensity = 1.5;
        metalMat.color.setHex(0x2a2433);
        metalMat.metalness = 0.86;
        hemi.intensity = 1.55;
        pMat.color.setHex(0xb45309);
        pMat.opacity = 0.14;
        ringMat.blending = THREE.NormalBlending;
      } else {
        glassMat.color.setHex(0xd8f3ff);
        glassMat.attenuationColor.setHex(0x164e63);
        glassMat.transmission = 0.9;
        glassMat.envMapIntensity = 1.9;
        metalMat.color.setHex(0x0d1b26);
        metalMat.metalness = 0.92;
        hemi.intensity = 1.15;
        pMat.color.setHex(0x7dd3fc);
        pMat.opacity = 0.22;
        ringMat.blending = THREE.AdditiveBlending;
      }
      coreUniforms.uTheme.value = isLight ? 1 : 0;
      ringUniforms.uTheme.value = isLight ? 1 : 0;
    }

    const orbitZone = getOrbitZone();
    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            updateZoneCache();
            readScrollProgress();
          })
        : null;
    resizeObserver?.observe(document.body);

    orbitZone?.addEventListener("pointerdown", onZonePointerDown);
    window.addEventListener("pointermove", onWindowPointerMove, { passive: true });
    window.addEventListener("pointerup", onWindowPointerUp);
    window.addEventListener("pointercancel", onWindowPointerUp);
    window.addEventListener("scroll", readScrollProgress, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("portfolio-accent-shift", onAccentShift);
    applyThemeMaterials();
    updateZoneCache();
    readScrollProgress();

    function applyFrame(elapsed: number, p: number) {
      const vw = window.innerWidth;
      const vh = Math.max(1, window.innerHeight);
      const isNarrow = vw < 980;
      const halfH = Math.tan(THREE.MathUtils.degToRad(17)) * camera.position.z;
      const halfW = halfH * camera.aspect;

      coreUniforms.uTime.value = elapsed;
      coreUniforms.uScroll.value = p;
      ringUniforms.uTime.value = elapsed;
      ringUniforms.uScroll.value = p;

      // Scrub the Blender-exported explosion animation directly from scroll progress
      if (mixer && explodeAction && (lastMixerScroll < 0 || Math.abs(p - lastMixerScroll) >= 0.0002)) {
        lastMixerScroll = p;
        const animTime = THREE.MathUtils.clamp(p, 0, 1) * (clipDuration - 0.001);
        explodeAction.time = animTime;
        mixer.update(0);
      }

      // Smoothly modulate aurora rim lights
      accentBias += (targetAccentBias - accentBias) * 0.06;
      const amberWeight = THREE.MathUtils.clamp(accentBias - 1, 0, 1);
      const emeraldWeight = 1 - Math.abs(accentBias - 1);
      cyanRim.intensity = 2.6 * (1 - amberWeight * 0.5);
      mintRim.intensity = 2.1 + emeraldWeight * 1.1;
      amberRim.intensity = 1.75 + amberWeight * 1.8;

      // Position & scale inside .hero-orbit-zone using document-relative cached coordinates
      let heroX = halfW * 0.48;
      let heroY = halfH * 0.22;
      let heroScale = isNarrow ? 0.62 : 0.86;

      if (cachedZone) {
        const viewCy = -(((cachedZone.docTop - window.scrollY) / vh) * 2 - 1);
        heroX = cachedZone.cx * halfW;
        heroY = viewCy * halfH;
        const targetWorldH = (cachedZone.h / vh) * (halfH * 2);
        heroScale = THREE.MathUtils.clamp(targetWorldH / 3.9, 0.44, 0.68);
      }

      const heroFade = THREE.MathUtils.smoothstep(p, 0, 0.22);
      const footerBloom = THREE.MathUtils.smoothstep(p, 0.78, 1.0);
      const midWave = Math.sin(p * Math.PI * 1.4);

      const driftX = isNarrow
        ? Math.sin(p * Math.PI * 2) * halfW * 0.28
        : halfW * 0.82 * (midWave > 0 ? 1 : -1) * Math.abs(midWave);
      const driftY = THREE.MathUtils.lerp(0.18, -0.22, p) + Math.sin(p * Math.PI * 2) * 0.24;
      const driftZ = THREE.MathUtils.lerp(0, -1.8, heroFade);
      const driftScale = isNarrow ? 0.48 : 0.66;

      const stageOpacity = Math.min(
        1,
        THREE.MathUtils.lerp(1.0, 0.16, heroFade) + footerBloom * 0.36,
      );
      if (
        container &&
        container.parentElement &&
        Math.abs(stageOpacity - lastStageOpacity) > 0.002
      ) {
        lastStageOpacity = stageOpacity;
        container.parentElement.style.opacity = stageOpacity.toFixed(3);
      }

      const tx = THREE.MathUtils.lerp(heroX, driftX, heroFade);
      const ty = THREE.MathUtils.lerp(heroY, driftY, heroFade);
      const tz = driftZ;
      const scale = THREE.MathUtils.lerp(heroScale, driftScale, heroFade);

      const bob = reducedMotion ? 0 : Math.sin(elapsed * 1.25) * 0.05;
      stageGroup.position.set(tx, ty + bob, tz);
      stageGroup.scale.setScalar(scale);

      if (!isDragging && !reducedMotion) {
        velYaw *= 0.94;
        velPitch *= 0.94;
        userYaw += velYaw + 0.0024;
        userPitch = THREE.MathUtils.clamp(userPitch + velPitch, -1.35, 1.35);
      }

      const parallaxYaw = reducedMotion ? 0 : pointer.x * 0.16;
      const parallaxPitch = reducedMotion ? 0 : -pointer.y * 0.12;
      spinGroup.rotation.y = userYaw + parallaxYaw + p * Math.PI * 0.9;
      spinGroup.rotation.x = userPitch + parallaxPitch + Math.sin(p * Math.PI) * 0.22;

      if (!reducedMotion) {
        dust.rotation.y = elapsed * 0.02 + p * 0.5;
        dust.position.y = p * 0.5;
      }
    }

    function onThemeChange() {
      applyThemeMaterials();
      if (reducedMotion || isPageHidden) {
        applyFrame(0, targetScroll);
        renderer.render(scene, camera);
      }
    }
    window.addEventListener("portfolio-theme-change", onThemeChange);

    const tick = () => {
      if (disposed || isPageHidden) {
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(tick);
      const elapsed = (performance.now() - startMs) / 1000;
      smoothScroll += (targetScroll - smoothScroll) * 0.085;
      applyFrame(elapsed, smoothScroll);
      renderer.render(scene, camera);
    };

    function onVisibilityChange() {
      isPageHidden = document.hidden;
      if (isPageHidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!isPageHidden && !reducedMotion && !rafId && !disposed) {
        tick();
      }
    }
    document.addEventListener("visibilitychange", onVisibilityChange);

    if (reducedMotion) {
      applyFrame(0, 0);
      renderer.render(scene, camera);
    } else if (!isPageHidden) {
      tick();
    }

    return () => {
      disposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      mixer?.stopAllAction();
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
