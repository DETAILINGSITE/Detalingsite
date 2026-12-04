"use client";
/**
 * Procedural 3D car hero. No downloaded model or licence: the car is built from an extruded
 * side-profile (lower body) plus a tinted-glass greenhouse, wheels, and head/tail lights, all
 * finished in deep-blue metallic clear-coat and lit by a baked studio light tunnel — the
 * reflections of a freshly detailed panel. Scroll turns the car and sweeps the studio lights
 * across the paint while the "Gloss" meter fills.
 *
 * Same guard rails as the model hero (hero-canvas.tsx): DPR clamp, renders only while on
 * screen (frameloop="demand"), FPS guard, error boundary, context-loss fallback, shaders
 * compiled async before the cross-fade, and every resource disposed on unmount.
 */
import { Environment, Lightformer } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Component, Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";

class CanvasBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { failed: boolean }
> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override componentDidCatch(err: unknown) {
    console.warn("[hero-3d] disabled:", err);
    this.props.onError();
  }
  override render() {
    return this.state.failed ? null : this.props.children;
  }
}

/** Scroll progress of the hero (0 at top → 1 when its pinned distance is scrolled). */
function useHeroProgress() {
  const progress = useRef(0);
  const invalidateRef = useRef<() => void>(() => {});
  useEffect(() => {
    const el = document.querySelector<HTMLElement>("[data-hero]");
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const distance = Math.max(1, el.offsetHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, -rect.top / distance));
      if (Math.abs(p - progress.current) > 0.0005) {
        progress.current = p;
        invalidateRef.current();
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return { progress, invalidateRef };
}

const BODY_DEPTH = 1.72;
const GLASS_DEPTH = 1.5;

/** A smooth car side-profile (lower body only; the cabin is the separate glass greenhouse). */
function bodyShape() {
  const s = new THREE.Shape();
  s.moveTo(-2.0, 0.42);
  s.lineTo(-1.96, 0.6);
  s.quadraticCurveTo(-1.84, 0.8, -1.6, 0.82); // hood front
  s.lineTo(-0.98, 0.85); // cowl / windshield base
  s.lineTo(0.98, 0.87); // belt line under the greenhouse
  s.lineTo(1.78, 0.78); // decklid
  s.quadraticCurveTo(1.98, 0.72, 2.0, 0.58);
  s.lineTo(2.0, 0.42);
  s.lineTo(1.5, 0.3);
  s.lineTo(-1.5, 0.3);
  s.closePath();
  return s;
}

/** The glossy greenhouse that sits on the belt line. */
function glassShape() {
  const s = new THREE.Shape();
  s.moveTo(-0.92, 0.86);
  s.quadraticCurveTo(-0.66, 1.16, -0.46, 1.18); // A-pillar
  s.lineTo(0.46, 1.2); // roof
  s.quadraticCurveTo(0.74, 1.18, 0.92, 0.87); // C-pillar
  s.closePath();
  return s;
}

function CarModel({ progress, mobile }: { progress: { current: number }; mobile: boolean }) {
  const group = useRef<THREE.Group>(null);
  const smooth = useRef(0);
  const meter = useRef<{ fill: HTMLElement | null; pct: HTMLElement | null; last: number }>({
    fill: null,
    pct: null,
    last: -1,
  });
  useEffect(() => {
    meter.current.fill = document.querySelector<HTMLElement>("[data-polish-fill]");
    meter.current.pct = document.querySelector<HTMLElement>("[data-polish-pct]");
  }, []);

  const extrude = {
    bevelEnabled: true,
    bevelThickness: 0.045,
    bevelSize: 0.045,
    bevelSegments: 2,
    steps: 1,
    curveSegments: 8,
  };
  const bodyGeo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(bodyShape(), { ...extrude, depth: BODY_DEPTH });
    g.translate(0, 0, -BODY_DEPTH / 2);
    g.computeVertexNormals();
    return g;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const glassGeo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(glassShape(), { ...extrude, depth: GLASS_DEPTH });
    g.translate(0, 0, -GLASS_DEPTH / 2);
    g.computeVertexNormals();
    return g;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const tireGeo = useMemo(() => new THREE.CylinderGeometry(0.44, 0.44, 0.3, 32), []);
  const hubGeo = useMemo(() => new THREE.CylinderGeometry(0.27, 0.27, 0.33, 24), []);
  const headGeo = useMemo(() => new THREE.BoxGeometry(0.08, 0.13, 0.26), []);
  const tailGeo = useMemo(() => new THREE.BoxGeometry(0.06, 0.12, 0.3), []);

  const paintMat = useMemo(
    () =>
      // Partly dielectric so the deep-blue base reads against a dark studio instead of going
      // black, with a full clear coat for the gloss streak of a freshly detailed panel.
      new THREE.MeshPhysicalMaterial({
        color: "#1d4aa6",
        metalness: 0.55,
        roughness: 0.3,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        envMapIntensity: 1.5,
      }),
    [],
  );
  const glassMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#0b0f16",
        metalness: 0.1,
        roughness: 0.07,
        clearcoat: 1,
        clearcoatRoughness: 0.04,
        envMapIntensity: 1.7,
      }),
    [],
  );
  const tireMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#0b0b0d", roughness: 0.85, metalness: 0.1 }),
    [],
  );
  const hubMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#cfd4da", metalness: 1, roughness: 0.28 }),
    [],
  );
  const headMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#eaf4ff",
        emissive: new THREE.Color("#bcd8ff"),
        emissiveIntensity: 1.5,
        roughness: 0.3,
      }),
    [],
  );
  const tailMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#3a0b0b",
        emissive: new THREE.Color("#ff2a2a"),
        emissiveIntensity: 1.3,
        roughness: 0.4,
      }),
    [],
  );

  useEffect(
    () => () => {
      [bodyGeo, glassGeo, tireGeo, hubGeo, headGeo, tailGeo].forEach((g) => g.dispose());
      [paintMat, glassMat, tireMat, hubMat, headMat, tailMat].forEach((m) => m.dispose());
    },
    [
      bodyGeo,
      glassGeo,
      tireGeo,
      hubGeo,
      headGeo,
      tailGeo,
      paintMat,
      glassMat,
      tireMat,
      hubMat,
      headMat,
      tailMat,
    ],
  );

  const wheelX = 1.28;
  const wheelZ = BODY_DEPTH / 2 - 0.02;
  const wheels: [number, number][] = [
    [-wheelX, wheelZ],
    [-wheelX, -wheelZ],
    [wheelX, wheelZ],
    [wheelX, -wheelZ],
  ];
  const lightZ = BODY_DEPTH / 2 - 0.22;

  useFrame((state, delta) => {
    // Ease toward the scroll target so wheel steps feel smooth; keep requesting frames only
    // while still moving (frameloop="demand").
    const target = progress.current;
    smooth.current = THREE.MathUtils.damp(smooth.current, target, 6, delta);
    const p = smooth.current;
    // Turntable: the car turns from a front three-quarter to a side profile as the hero is
    // scrolled, while the camera eases in a touch. Framing is validated so the whole car stays
    // in view — on desktop offset to the right, clear of the headline; on mobile centred.
    if (group.current)
      group.current.rotation.y = (mobile ? 0.0 : -0.15) + p * (mobile ? 0.5 : 0.75);
    const angle = mobile ? 0.68 : 0.72;
    const radius = (mobile ? 12.5 : 11.2) - p * (mobile ? 0.4 : 0.8);
    const height = 2.0 + p * (mobile ? 0.25 : 0.3);
    state.camera.position.set(Math.sin(angle) * radius, height, Math.cos(angle) * radius);
    state.camera.lookAt(mobile ? 0 : -1.7, mobile ? 0.5 : 0.55, 0);
    // Sweep the baked studio lights across the paint as the car turns.
    (state.scene as THREE.Scene & { environmentRotation: THREE.Euler }).environmentRotation.set(
      0,
      p * Math.PI * 1.5,
      0,
    );
    // "Gloss" meter in the hero copy fills with progress.
    const m = meter.current;
    const pct = Math.round(p * 100);
    if (pct !== m.last) {
      m.last = pct;
      if (m.fill) m.fill.style.transform = `scaleX(${(pct / 100).toFixed(2)})`;
      if (m.pct) m.pct.textContent = String(pct).padStart(2, "0");
    }
    if (Math.abs(target - p) > 0.0005) state.invalidate();
  });

  return (
    <group ref={group} position={[0, 0, 0]} scale={mobile ? 0.9 : 1}>
      <mesh geometry={bodyGeo} material={paintMat} />
      <mesh geometry={glassGeo} material={glassMat} />
      {wheels.map(([x, z], i) => (
        <group key={i} position={[x, 0.44, z]} rotation-x={Math.PI / 2}>
          <mesh geometry={tireGeo} material={tireMat} />
          <mesh geometry={hubGeo} material={hubMat} />
        </group>
      ))}
      <mesh geometry={headGeo} material={headMat} position={[-1.93, 0.64, lightZ]} />
      <mesh geometry={headGeo} material={headMat} position={[-1.93, 0.64, -lightZ]} />
      <mesh geometry={tailGeo} material={tailMat} position={[1.98, 0.62, lightZ]} />
      <mesh geometry={tailGeo} material={tailMat} position={[1.98, 0.62, -lightZ]} />
    </group>
  );
}

function FpsGuard({ onSlow }: { onSlow: () => void }) {
  const frames = useRef<number[]>([]);
  const tripped = useRef(false);
  useFrame((_, delta) => {
    if (tripped.current || frames.current.length >= 60) return;
    frames.current.push(delta);
    if (frames.current.length === 60) {
      const avg = frames.current.slice(10).reduce((a, b) => a + b, 0) / 50;
      if (avg > 0.05) {
        tripped.current = true;
        onSlow();
      }
    }
  });
  return null;
}

function Ready({ onReady }: { onReady: () => void }) {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera);
  useEffect(() => {
    const r = gl as THREE.WebGLRenderer & {
      compileAsync?: (s: THREE.Object3D, c: THREE.Camera) => Promise<unknown>;
    };
    (r.compileAsync ? r.compileAsync(scene, camera) : Promise.resolve()).then(() =>
      requestAnimationFrame(onReady),
    );
  }, [gl, scene, camera, onReady]);
  return null;
}

export default function CarCanvas() {
  const wrapper = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const mobile = useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches,
    [],
  );
  const { progress, invalidateRef } = useHeroProgress();

  useEffect(() => {
    const el = wrapper.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(Boolean(entry?.isIntersecting)), {
      rootMargin: "100px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.dataset.hero3d = disabled ? "off:failed" : ready ? "on" : "loading";
  }, [ready, disabled]);

  if (disabled) return null;

  return (
    <div
      ref={wrapper}
      aria-hidden="true"
      data-testid="hero-canvas"
      className="absolute inset-0 transition-opacity duration-[1400ms] ease-[cubic-bezier(0.32,0.72,0,1)]"
      style={{ opacity: ready ? 1 : 0 }}
    >
      <CanvasBoundary onError={() => setDisabled(true)}>
        <Canvas
          dpr={[1, mobile ? 1.5 : 2]}
          frameloop={visible ? "demand" : "never"}
          camera={{ fov: 32, near: 0.1, far: 60, position: [7.4, 2, 8.4] }}
          gl={{ antialias: !mobile, powerPreference: "high-performance", alpha: true }}
          onCreated={({ gl, invalidate }) => {
            gl.toneMapping = THREE.ACESFilmicToneMapping;
            gl.toneMappingExposure = 1.1;
            gl.outputColorSpace = THREE.SRGBColorSpace;
            invalidateRef.current = invalidate;
            gl.domElement.addEventListener("webglcontextlost", () => setDisabled(true));
          }}
        >
          <Suspense fallback={null}>
            {/* Studio light tunnel, baked once into the environment map — the source of the paint reflections. */}
            <Environment resolution={256} frames={1}>
              <Lightformer
                form="rect"
                intensity={5}
                position={[0, 4, -3]}
                rotation-x={Math.PI / 2.4}
                scale={[12, 0.6, 1]}
                color="#f2f8ff"
              />
              <Lightformer
                form="rect"
                intensity={3}
                position={[0, 2.2, -4]}
                scale={[12, 0.25, 1]}
                color="#ffffff"
              />
              <Lightformer
                form="rect"
                intensity={2.4}
                position={[-5, 1.5, 1]}
                rotation-y={Math.PI / 2}
                scale={[10, 0.5, 1]}
                color="#cfe6ff"
              />
              <Lightformer
                form="rect"
                intensity={2.4}
                position={[5, 1.5, 1]}
                rotation-y={-Math.PI / 2}
                scale={[10, 0.4, 1]}
                color="#8cc4ff"
              />
              <Lightformer
                form="ring"
                intensity={1.6}
                position={[2, 3, 5]}
                scale={2.4}
                color="#4da3ff"
              />
              {/* Floor bounce so the lower body catches light instead of going black. */}
              <Lightformer
                form="rect"
                intensity={1.1}
                position={[0, -4, 1]}
                rotation-x={-Math.PI / 2}
                scale={[8, 3, 1]}
                color="#2b6cff"
              />
            </Environment>
            {/* Soft fill so the deep-blue base colour reads, plus a cool key for form. */}
            <hemisphereLight args={["#9fc4ff", "#0a0c12", 0.55]} />
            <directionalLight color="#dfeeff" intensity={0.6} position={[-4, 6, 5]} />
            <CarModel progress={progress} mobile={mobile} />
            {/* Dark studio floor the paint and chrome reflect into. */}
            <mesh rotation-x={-Math.PI / 2} position-y={-0.001}>
              <circleGeometry args={[7, 48]} />
              <meshStandardMaterial color="#0b0c0e" roughness={0.35} metalness={0.25} />
            </mesh>
            <Ready onReady={() => setReady(true)} />
            <FpsGuard onSlow={() => setDisabled(true)} />
          </Suspense>
        </Canvas>
      </CanvasBoundary>
    </div>
  );
}
