"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { COLORS, fontBody, fontDisplay, fontMono } from "@/lib/tokens";

/** The four layers, bottom (0) to top (3). Each links to the work that shows it best. */
export const STACK_LAYERS = [
  { key: "tokens", label: "Tokens", title: "Decided once, used everywhere", detail: "Meld's token foundation: colour, type and spacing, so every screen starts from the same values.", href: "/#work", cta: "See Meld" },
  { key: "components", label: "Components", title: "Parts that repeat", detail: "Meld's Figma component library, built on those tokens and shared across projects.", href: "/#work", cta: "See Meld" },
  { key: "flows", label: "Flows", title: "How people move through it", detail: "FactWeavers: the KPI metrics framework, onboarding and dashboard filtering.", href: "/work/factweavers", cta: "Open FactWeavers" },
  { key: "shipped", label: "Shipped UI", title: "What people actually use", detail: "Resigna, live: designed end to end and built by directing AI coding agents.", href: "/work/resigna", cta: "Open Resigna" },
] as const;

const WHITE = new THREE.Color("#ffffff");
const ACCENT = new THREE.Color(COLORS.accent);
const ACCENT_SOFT = new THREE.Color(COLORS.accentSoft);
const SIZE = 3.6;

type Props = { spread: number };

export default function Stack3D({ spread }: Props) {
  const [hover, setHover] = useState<number | null>(null);
  const [tour, setTour] = useState(3);
  const lastTouch = useRef(0);
  const active = hover ?? tour;
  const router = useRouter();

  // Light auto-tour: when nobody has touched the stack for a few seconds, step through the layers.
  useEffect(() => {
    const id = window.setInterval(() => {
      if (Date.now() - lastTouch.current < 5000) return;
      setTour((t) => (t + 3) % 4);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  const touch = (i: number | null) => {
    lastTouch.current = Date.now();
    setHover(i);
    if (i !== null) setTour(i);
  };

  const layer = STACK_LAYERS[active];

  return (
    <div className="bp-stack3d">
      <div className="bp-stack-canvas">
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        flat
        camera={{ position: [8.6, 7.4, 8.6], fov: 30, near: 0.1, far: 100 }}
        style={{ touchAction: "pan-y" }}
        onPointerMissed={() => touch(null)}
      >
        <Scene active={active} hovered={hover !== null} spread={spread} onHover={touch} onOpen={(i) => router.push(STACK_LAYERS[i].href)} />
      </Canvas>
      </div>

      {/* Legend doubles as keyboard access: each label highlights its layer and opens its work. */}
      <ol className="bp-stack-legend" aria-label="Layers of a product">
        {[...STACK_LAYERS].map((l, i) => ({ l, i })).reverse().map(({ l, i }) => (
          <li key={l.key}>
            <Link
              href={l.href}
              className={i === active ? "is-active" : undefined}
              onMouseEnter={() => touch(i)}
              onMouseLeave={() => touch(null)}
              onFocus={() => touch(i)}
              onBlur={() => touch(null)}
            >
              <span style={{ fontFamily: fontMono }}>{String(i + 1).padStart(2, "0")}</span> {l.label}
            </Link>
          </li>
        ))}
      </ol>

      <div className="bp-stack-card" aria-live="polite">
        <div style={{ fontFamily: fontMono, fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(255,255,255,0.7)" }}>
          Layer {String(active + 1).padStart(2, "0")} · {layer.label}
        </div>
        <div style={{ fontFamily: fontDisplay, fontWeight: 600, fontSize: 18, color: "#fff", margin: "6px 0 4px" }}>{layer.title}</div>
        <div style={{ fontFamily: fontBody, fontSize: 14, lineHeight: 1.5, color: "rgba(255,255,255,0.85)" }}>{layer.detail}</div>
        <div style={{ fontFamily: fontMono, fontSize: 11, color: "rgba(255,255,255,0.6)", marginTop: 10 }}>Drag to rotate · hover a layer · click to open</div>
      </div>
    </div>
  );
}

function Scene({ active, hovered, spread, onHover, onOpen }: { active: number; hovered: boolean; spread: number; onHover: (i: number | null) => void; onOpen: (i: number) => void }) {
  const root = useRef<THREE.Group>(null);
  const drag = useRef({ down: false, x: 0, y: 0, rotY: 0, rotX: 0, velY: 0 });
  const target = useRef({ rotY: 0, rotX: 0 });

  useEffect(() => {
    const up = () => (drag.current.down = false);
    window.addEventListener("pointerup", up);
    return () => window.removeEventListener("pointerup", up);
  }, []);

  useFrame((state, dt) => {
    const g = root.current;
    if (!g) return;
    const d = drag.current;
    if (!d.down) {
      // inertia, then a gentle idle sway
      d.rotY += d.velY;
      d.velY *= 0.94;
      const sway = hovered ? 0 : Math.sin(state.clock.elapsedTime * 0.35) * 0.18;
      target.current.rotY = d.rotY + sway;
    } else {
      target.current.rotY = d.rotY;
    }
    target.current.rotX = d.rotX + state.pointer.y * -0.06;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, target.current.rotY + state.pointer.x * 0.12, 5, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, target.current.rotX, 5, dt);
  });

  const onDown = (e: ThreeEvent<PointerEvent>) => {
    drag.current.down = true;
    drag.current.x = e.clientX;
    drag.current.y = e.clientY;
  };
  const onMove = (e: ThreeEvent<PointerEvent>) => {
    const d = drag.current;
    if (!d.down) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    d.x = e.clientX;
    d.y = e.clientY;
    d.rotY += dx * 0.01;
    d.velY = dx * 0.0015;
    d.rotX = THREE.MathUtils.clamp(d.rotX + dy * 0.004, -0.35, 0.3);
  };

  const gap = 0.85 + 0.55 * spread;

  return (
    <group position={[0, 0.35, 0]}>
      {/* large invisible plane catches drags anywhere on the stack */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 4, 0, 0]} onPointerDown={onDown} onPointerMove={onMove} visible={false}>
        <planeGeometry args={[30, 30]} />
        <meshBasicMaterial />
      </mesh>
      <group ref={root}>
        <Particles height={gap * 3 + 1} base={-gap * 1.5} />
        {STACK_LAYERS.map((l, i) => (
          <Layer
            key={l.key}
            index={i}
            y={(i - 1.5) * gap}
            active={i === active}
            dim={hovered && i !== active}
            onHover={onHover}
            onOpen={onOpen}
            onDown={onDown}
            onMove={onMove}
          />
        ))}
      </group>
    </group>
  );
}

function Layer({ index, y, active, dim, onHover, onOpen, onDown, onMove }: { index: number; y: number; active: boolean; dim: boolean; onHover: (i: number | null) => void; onOpen: (i: number) => void; onDown: (e: ThreeEvent<PointerEvent>) => void; onMove: (e: ThreeEvent<PointerEvent>) => void }) {
  const group = useRef<THREE.Group>(null);
  const plate = useRef<THREE.MeshBasicMaterial>(null);
  const edge = useRef<THREE.LineBasicMaterial>(null);
  const downAt = useRef({ x: 0, y: 0 });
  const top = index === 3;

  const box = useMemo(() => new THREE.BoxGeometry(SIZE, 0.05, SIZE), []);
  const edges = useMemo(() => new THREE.EdgesGeometry(box), [box]);

  useFrame((_, dt) => {
    if (!group.current || !plate.current || !edge.current) return;
    const lift = active ? 0.32 : 0;
    group.current.position.y = THREE.MathUtils.damp(group.current.position.y, y + lift, 6, dt);
    const baseOpacity = top ? 0.96 : active ? 0.22 : 0.09;
    plate.current.opacity = THREE.MathUtils.damp(plate.current.opacity, dim ? baseOpacity * 0.35 : baseOpacity, 6, dt);
    edge.current.opacity = THREE.MathUtils.damp(edge.current.opacity, dim ? 0.25 : 1, 6, dt);
  });

  return (
    <group
      ref={group}
      position={[0, y, 0]}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = "pointer";
        onHover(index);
      }}
      onPointerOut={() => {
        document.body.style.cursor = "";
        onHover(null);
      }}
      onPointerDown={(e) => {
        downAt.current = { x: e.clientX, y: e.clientY };
        onDown(e);
      }}
      onPointerMove={onMove}
      onClick={(e) => {
        e.stopPropagation();
        // only a click, not the end of a drag
        if (Math.hypot(e.clientX - downAt.current.x, e.clientY - downAt.current.y) < 6) onOpen(index);
      }}
    >
      <mesh geometry={box}>
        <meshBasicMaterial ref={plate} color={WHITE} transparent opacity={top ? 0.96 : 0.09} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial ref={edge} color={top ? WHITE : WHITE} transparent opacity={1} />
      </lineSegments>
      <LayerDetail index={index} />
    </group>
  );
}

function Outline({ w, d, position, color = WHITE, opacity = 0.9 }: { w: number; d: number; position: [number, number, number]; color?: THREE.Color; opacity?: number }) {
  const geo = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(w, 0.02, d)), [w, d]);
  return (
    <lineSegments geometry={geo} position={position}>
      <lineBasicMaterial color={color} transparent opacity={opacity} />
    </lineSegments>
  );
}

function LayerDetail({ index }: { index: number }) {
  if (index === 0) {
    // Tokens: a row of swatches
    return (
      <group position={[0, 0.06, 0]}>
        {[ACCENT, WHITE, ACCENT_SOFT, WHITE, ACCENT].map((c, i) => (
          <mesh key={i} position={[-1.2 + i * 0.6, 0, -0.6]}>
            <cylinderGeometry args={[0.18, 0.18, 0.06, 32]} />
            <meshBasicMaterial color={c} transparent opacity={0.9} />
          </mesh>
        ))}
        <Outline w={2.2} d={0.18} position={[-0.3, 0, 0.5]} opacity={0.6} />
        <Outline w={1.5} d={0.18} position={[-0.65, 0, 0.9]} opacity={0.6} />
      </group>
    );
  }
  if (index === 1) {
    // Components: repeated parts
    return (
      <group position={[0, 0.05, 0]}>
        {[
          [-0.8, -0.8],
          [0.8, -0.8],
          [-0.8, 0.6],
          [0.8, 0.6],
        ].map(([x, z], i) => (
          <Outline key={i} w={1.1} d={0.8} position={[x, 0, z]} />
        ))}
      </group>
    );
  }
  if (index === 2) {
    // Flows: screens joined by paths
    return (
      <group position={[0, 0.05, 0]}>
        <Outline w={0.9} d={1.2} position={[-1.1, 0, 0]} />
        <Outline w={0.9} d={1.2} position={[0, 0, -0.4]} />
        <Outline w={0.9} d={1.2} position={[1.1, 0, 0.4]} />
        <Outline w={0.25} d={0.02} position={[-0.53, 0, -0.2]} />
        <Outline w={0.25} d={0.02} position={[0.57, 0, 0.1]} />
      </group>
    );
  }
  // Shipped UI: the solid surface on top
  return (
    <group position={[0, 0.04, 0]}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.2, 0.03, 2.2]} />
        <meshBasicMaterial color={ACCENT} />
      </mesh>
      <mesh position={[0.2, 0.03, -0.5]}>
        <boxGeometry args={[1.2, 0.02, 0.12]} />
        <meshBasicMaterial color={ACCENT_SOFT} />
      </mesh>
      <mesh position={[-0.2, 0.03, -0.15]}>
        <boxGeometry args={[0.8, 0.02, 0.1]} />
        <meshBasicMaterial color={ACCENT_SOFT} transparent opacity={0.7} />
      </mesh>
      <mesh position={[1.4, 0.03, 1.4]}>
        <cylinderGeometry args={[0.09, 0.09, 0.03, 24]} />
        <meshBasicMaterial color={ACCENT} />
      </mesh>
    </group>
  );
}

/** Data rising from tokens to the shipped surface. */
function Particles({ height, base }: { height: number; base: number }) {
  const COUNT = 140;
  const points = useRef<THREE.Points>(null);
  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3);
    const speeds = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * SIZE * 0.85;
      positions[i * 3 + 1] = Math.random() * height;
      positions[i * 3 + 2] = (Math.random() - 0.5) * SIZE * 0.85;
      speeds[i] = 0.25 + Math.random() * 0.45;
    }
    return { positions, speeds };
  }, [height]);

  useFrame((_, dt) => {
    const p = points.current;
    if (!p) return;
    const arr = p.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < COUNT; i++) {
      arr[i * 3 + 1] += speeds[i] * dt;
      if (arr[i * 3 + 1] > height) arr[i * 3 + 1] = 0;
    }
    p.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={points} position={[0, base, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={WHITE} size={0.045} transparent opacity={0.75} depthWrite={false} />
    </points>
  );
}
