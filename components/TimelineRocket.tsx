"use client";

import { motion, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

type Disposable = { dispose: () => void };

function buildCompactStudioEnv() {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0b1220);

  const softboxGeo = new THREE.PlaneGeometry(9, 3.2);
  const stripGeo = new THREE.PlaneGeometry(12, 1.1);
  const panels: Array<{
    geo: THREE.BufferGeometry;
    pos: [number, number, number];
    rot: [number, number, number];
    color: number;
    intensity: number;
  }> = [
    { geo: softboxGeo, pos: [0, 6.0, 3.0], rot: [Math.PI / 2.2, 0, 0], color: 0xffffff, intensity: 3.1 },
    { geo: stripGeo, pos: [-5.5, 1.0, 3.5], rot: [0, Math.PI / 2.5, 0], color: 0x34d399, intensity: 2.6 },
    { geo: stripGeo, pos: [5.5, 0.5, 3.0], rot: [0, -Math.PI / 2.5, 0], color: 0x22d3ee, intensity: 2.8 },
    { geo: softboxGeo, pos: [0, -5.5, 2.0], rot: [-Math.PI / 2.2, 0, 0], color: 0xf59e0b, intensity: 2.1 },
    { geo: stripGeo, pos: [0, 1.0, -6.5], rot: [0, 0, 0], color: 0xe0f2fe, intensity: 1.9 },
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

const FLAME_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uThrust;
  varying float vT;
  varying vec3 vNormalW;
  varying vec3 vViewW;

  void main() {
    // Flame mesh spans Blender Z [-2.02..-1.04] => Three.js Y [-2.02..-1.04]
    float t = clamp((position.y + 2.02) / 0.98, 0.0, 1.0);
    vT = t;

    vec3 pos = position;
    float flutter = sin(uTime * 34.0 + position.y * 12.0) * 0.016 + cos(uTime * 23.0) * 0.012;
    // Anchor exit edge inside nozzle (t = 1), stretch tail (t = 0) with thrust
    float tailFactor = 1.0 - t;
    pos.y -= tailFactor * (0.06 + uThrust * 0.42 + flutter * 3.0);
    pos.xz *= 1.0 + tailFactor * (uThrust * 0.22 + flutter * 1.4);

    vec4 wp = modelMatrix * vec4(pos, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vViewW = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const FLAME_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uThrust;
  uniform float uProgress;
  uniform float uTheme;
  varying float vT;
  varying vec3 vNormalW;
  varying vec3 vViewW;

  void main() {
    float ndv = abs(dot(normalize(vNormalW), normalize(vViewW)));
    float core = pow(ndv, 1.35);

    // Emerald -> Cyan -> Amber ramp matching timeline spine gradient
    vec3 emerald = vec3(0.204, 0.827, 0.600);
    vec3 cyan = vec3(0.133, 0.827, 0.933);
    vec3 amber = vec3(0.961, 0.620, 0.043);

    vec3 trailColor = mix(
      emerald,
      cyan,
      smoothstep(0.0, 0.54, uProgress)
    );
    trailColor = mix(
      trailColor,
      amber,
      smoothstep(0.46, 1.0, uProgress)
    );

    vec3 whiteHot = uTheme > 0.5 ? vec3(1.0, 0.96, 0.86) : vec3(0.94, 0.99, 1.0);
    float shimmer = 0.88 + 0.12 * sin(uTime * 38.0 - vT * 14.0);

    vec3 col = mix(trailColor, whiteHot, smoothstep(0.48, 0.96, vT) * core);
    float boost = 1.05 + uThrust * 0.65;
    if (uTheme > 0.5) {
      col *= 0.88;
    }

    float alpha = smoothstep(0.0, 0.24, vT) * (0.48 + 0.52 * core) * shimmer;
    gl_FragColor = vec4(col * boost, clamp(alpha, 0.0, 1.0));
  }
`;

function RocketSvgFallback() {
  return (
    <svg
      className="timeline-rocket-fallback"
      width="30"
      height="46"
      viewBox="0 0 30 46"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M15 2C11.5 7 11.5 12 15 16C18.5 12 18.5 7 15 2Z"
        fill="url(#rocket-flame-grad)"
      />
      <path
        d="M15 44C19.5 36 21 28 21 20C21 16.5 19.5 14 15 14C10.5 14 9 16.5 9 20C9 28 10.5 36 15 44Z"
        fill="currentColor"
      />
      <path d="M9.5 22L4 15L9.5 15.5V22Z" fill="#14b8a6" />
      <path d="M20.5 22L26 15L20.5 15.5V22Z" fill="#14b8a6" />
      <circle cx="15" cy="28" r="3" fill="#22d3ee" />
      <defs>
        <linearGradient id="rocket-flame-grad" x1="15" y1="2" x2="15" y2="16" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34d399" stopOpacity="0.2" />
          <stop offset="0.6" stopColor="#22d3ee" />
          <stop offset="1" stopColor="#ffffff" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function TimelineRocket({ progress }: { progress: MotionValue<number> }) {
  const anchorRef = useRef<HTMLDivElement | null>(null);
  const canvasWrapRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const topPercent = useTransform(progress, (v) => {
    const clamped = Math.max(0, Math.min(1, v));
    return `${(clamped * 100).toFixed(3)}%`;
  });

  useEffect(() => {
    const wrap = canvasWrapRef.current;
    const anchor = anchorRef.current;
    if (!wrap || !anchor) return;

    const width = 68;
    const height = 92;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const disposables: Disposable[] = [];
    const track = <T extends Disposable>(item: T): T => {
      disposables.push(item);
      return item;
    };

    let disposed = false;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      queueMicrotask(() => {
        if (!disposed) setWebglFailed(true);
      });
      return () => {
        disposed = true;
      };
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = `${width}px`;
    renderer.domElement.style.height = `${height}px`;
    renderer.domElement.style.display = "block";
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    wrap.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 30);
    camera.position.set(0, 0, 5.4);

    let envTarget: THREE.WebGLRenderTarget | null = null;
    try {
      const pmrem = new THREE.PMREMGenerator(renderer);
      const studio = buildCompactStudioEnv();
      envTarget = pmrem.fromScene(studio.envScene, 0.04);
      scene.environment = envTarget.texture;
      studio.dispose();
      pmrem.dispose();
    } catch {
      // Direct lights still keep the rocket crisp
    }

    const hemi = new THREE.HemisphereLight(0xf8fafc, 0x0f172a, 1.15);
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.35);
    keyLight.position.set(3.5, 2.5, 5.5);
    const fillLight = new THREE.DirectionalLight(0xcbd5e1, 1.1);
    fillLight.position.set(-4.0, -1.5, 3.0);
    const rimLight = new THREE.DirectionalLight(0x34d399, 2.4);
    rimLight.position.set(-2.5, 2.8, -3.5);
    const backWarmLight = new THREE.DirectionalLight(0xf59e0b, 1.4);
    backWarmLight.position.set(2.5, -2.5, -2.8);
    scene.add(hemi, keyLight, fillLight, rimLight, backWarmLight);

    // Orient rocket pointing downward along scroll direction
    const orientGroup = new THREE.Group();
    orientGroup.rotation.z = Math.PI;
    orientGroup.rotation.x = 0.14;
    orientGroup.position.y = -0.22;
    orientGroup.scale.setScalar(0.72);
    scene.add(orientGroup);

    const spinGroup = new THREE.Group();
    orientGroup.add(spinGroup);

    // Theme-adaptive PBR materials
    const hullMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xe8f1f8,
        metalness: 0.38,
        roughness: 0.22,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        envMapIntensity: 1.65,
      }),
    );

    const metalMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x0f1a2b,
        metalness: 0.92,
        roughness: 0.15,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        iridescence: 0.85,
        iridescenceIOR: 1.4,
        envMapIntensity: 1.85,
      }),
    );

    const accentMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x14b8a6,
        metalness: 0.78,
        roughness: 0.24,
        clearcoat: 0.9,
        clearcoatRoughness: 0.08,
        iridescence: 0.9,
        iridescenceIOR: 1.38,
        envMapIntensity: 1.7,
      }),
    );

    const glassMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xa5f3fc,
        metalness: 0.02,
        roughness: 0.04,
        transmission: 0.88,
        thickness: 0.6,
        ior: 1.48,
        clearcoat: 1.0,
        clearcoatRoughness: 0.03,
        iridescence: 0.9,
        envMapIntensity: 1.85,
        transparent: true,
        opacity: 0.95,
      }),
    );

    const flameUniforms = {
      uTime: { value: 0 },
      uThrust: { value: 0 },
      uProgress: { value: 0 },
      uTheme: { value: 0 },
    };
    const flameMat = track(
      new THREE.ShaderMaterial({
        vertexShader: FLAME_VERTEX,
        fragmentShader: FLAME_FRAGMENT,
        uniforms: flameUniforms,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
      }),
    );

    const colorEmerald = new THREE.Color(0x34d399);
    const colorCyan = new THREE.Color(0x22d3ee);
    const colorAmber = new THREE.Color(0xf59e0b);
    const scratchColor = new THREE.Color();

    function applyTheme() {
      const isLight = document.documentElement.dataset.theme === "light";
      // Keep the same white aerospace rocket in both themes; only tune flame blending for light backdrops
      hullMat.color.setHex(0xe8f1f8);
      hullMat.metalness = 0.38;
      hullMat.roughness = 0.22;
      hullMat.envMapIntensity = 1.65;
      metalMat.color.setHex(0x0f1a2b);
      metalMat.envMapIntensity = 1.85;
      accentMat.color.setHex(0x14b8a6);
      accentMat.metalness = 0.78;
      glassMat.color.setHex(0xa5f3fc);
      glassMat.transmission = 0.88;
      hemi.intensity = 1.15;
      flameMat.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
      flameUniforms.uTheme.value = isLight ? 1 : 0;
    }

    let rafId = 0;
    let isVisible = true;
    let isPageHidden = document.hidden;
    let modelLoaded = false;

    const startMs = performance.now();
    let prevProgress = Math.max(0, Math.min(1, progress.get()));
    let smoothThrust = 0;
    let spinYaw = 0;

    function updateRimColor(p: number) {
      if (p < 0.5) {
        scratchColor.lerpColors(colorEmerald, colorCyan, p / 0.5);
      } else {
        scratchColor.lerpColors(colorCyan, colorAmber, (p - 0.5) / 0.5);
      }
      rimLight.color.copy(scratchColor);
    }

    function applyFrame(elapsed: number, p: number, dt: number) {
      const clampedP = Math.max(0, Math.min(1, p));
      const deltaP = Math.abs(clampedP - prevProgress);
      prevProgress = clampedP;

      const rawVelocity = dt > 0 ? Math.min(1.0, (deltaP / dt) * 1.4) : 0;
      smoothThrust += (rawVelocity - smoothThrust) * 0.14;

      flameUniforms.uTime.value = elapsed;
      flameUniforms.uThrust.value = reducedMotion ? 0.15 : smoothThrust;
      flameUniforms.uProgress.value = clampedP;
      updateRimColor(clampedP);

      if (!reducedMotion) {
        const spinSpeed = 0.55 + smoothThrust * 3.8;
        spinYaw += spinSpeed * dt;
        spinGroup.rotation.y = spinYaw;
        orientGroup.rotation.x = 0.14 + smoothThrust * 0.14 + Math.sin(elapsed * 2.1) * 0.03;
        orientGroup.rotation.z = Math.PI + Math.sin(elapsed * 1.6) * 0.035 + (deltaP > 0 ? Math.sign(clampedP - 0.5) * smoothThrust * 0.05 : 0);
      } else {
        spinGroup.rotation.y = 0.2;
        orientGroup.rotation.x = 0.14;
        orientGroup.rotation.z = Math.PI;
      }
    }

    let lastFrameMs = performance.now();
    const tick = () => {
      if (disposed || !isVisible || isPageHidden || reducedMotion) {
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(tick);
      const now = performance.now();
      const dt = Math.min(0.05, (now - lastFrameMs) / 1000);
      lastFrameMs = now;
      const elapsed = (now - startMs) / 1000;
      applyFrame(elapsed, progress.get(), dt);
      renderer.render(scene, camera);
    };

    const ensureLoop = () => {
      if (disposed || reducedMotion || !isVisible || isPageHidden || rafId) return;
      lastFrameMs = performance.now();
      tick();
    };

    const renderStatic = () => {
      if (disposed || !modelLoaded) return;
      applyFrame(0, progress.get(), 0.016);
      renderer.render(scene, camera);
    };

    const loader = new GLTFLoader();
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
    loader.load(
      `${basePath}/models/timeline-rocket.glb?v=2026-rocket-v1`,
      (gltf) => {
        if (disposed) return;
        const root = gltf.scene;

        root.traverse((child) => {
          if (!(child instanceof THREE.Mesh)) return;
          const matName =
            child.material && "name" in child.material
              ? String((child.material as THREE.Material).name)
              : "";
          const objName = child.name;

          if (child.geometry) track(child.geometry);
          if (Array.isArray(child.material)) {
            child.material.forEach((m) => m.dispose?.());
          } else {
            child.material?.dispose?.();
          }

          if (matName.includes("RocketHull") || objName.includes("RocketBody")) {
            child.material = hullMat;
            child.renderOrder = 1;
          } else if (matName.includes("RocketAccent") || objName.includes("RocketFin")) {
            child.material = accentMat;
            child.renderOrder = 1;
          } else if (matName.includes("RocketGlass") || objName.includes("ViewportGlass")) {
            child.material = glassMat;
            child.renderOrder = 2;
          } else if (matName.includes("RocketFlameMat") || objName.includes("RocketFlame")) {
            child.material = flameMat;
            child.renderOrder = 3;
          } else {
            // RocketMetal: nose cap, collars, viewport bezel/backing, nozzle
            child.material = metalMat;
            child.renderOrder = 1;
          }
        });

        spinGroup.add(root);
        modelLoaded = true;
        applyTheme();

        if (reducedMotion) {
          renderStatic();
        } else {
          ensureLoop();
        }
      },
      undefined,
      () => {
        if (!disposed) setWebglFailed(true);
      },
    );

    applyTheme();

    const onThemeChange = () => {
      applyTheme();
      if (reducedMotion) {
        renderStatic();
      }
    };

    const onVisibilityChange = () => {
      isPageHidden = document.hidden;
      if (isPageHidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else {
        ensureLoop();
      }
    };

    const intersectionObserver =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              isVisible = entry ? entry.isIntersecting : true;
              if (!isVisible && rafId) {
                window.cancelAnimationFrame(rafId);
                rafId = 0;
              } else {
                ensureLoop();
              }
            },
            { rootMargin: "160px 0px" },
          )
        : null;
    intersectionObserver?.observe(anchor);

    const unsubProgress = reducedMotion
      ? progress.on("change", () => {
          renderStatic();
        })
      : undefined;

    window.addEventListener("portfolio-theme-change", onThemeChange);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      disposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      unsubProgress?.();
      intersectionObserver?.disconnect();
      window.removeEventListener("portfolio-theme-change", onThemeChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      envTarget?.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [progress]);

  return (
    <motion.div
      ref={anchorRef}
      className="timeline-rocket-anchor"
      style={{ top: topPercent }}
      aria-hidden="true"
    >
      {webglFailed ? (
        <RocketSvgFallback />
      ) : (
        <div ref={canvasWrapRef} className="timeline-rocket-canvas" />
      )}
    </motion.div>
  );
}
