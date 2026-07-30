"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
} from "react";
import * as THREE from "three";

type StageProps = {
  accent: string;
  flavorName: string;
  ariaLabel: string;
};

type PouchProps = {
  accent: string;
  flavorName: string;
  reducedMotion: boolean;
  keyRotation: number;
  scrollProgress: MutableRefObject<number>;
};

function makeLabel(flavorName: string, accent: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 1024;
  const context = canvas.getContext("2d");
  if (!context) return new THREE.CanvasTexture(canvas);

  context.fillStyle = "#F7F1E8";
  context.beginPath();
  context.roundRect(30, 30, 708, 964, 60);
  context.fill();

  context.fillStyle = accent;
  context.beginPath();
  context.ellipse(384, 278, 208, 170, -0.18, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = "#286447";
  context.font = "600 37px monospace";
  context.textAlign = "center";
  context.letterSpacing = "4px";
  context.fillText("TROPICA CRISP", 384, 100);

  context.strokeStyle = "rgba(33,26,22,.22)";
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(92, 148);
  context.lineTo(676, 148);
  context.stroke();

  context.fillStyle = "#211A16";
  context.font = "800 76px Arial, sans-serif";
  context.letterSpacing = "-2px";
  const words = flavorName.toUpperCase().split(" ");
  if (words.length > 1) {
    context.fillText(words.slice(0, -1).join(" "), 384, 610);
    context.fillText(words.at(-1) ?? "", 384, 696);
  } else {
    context.fillText(words[0], 384, 650);
  }

  context.font = "500 24px monospace";
  context.letterSpacing = "3px";
  context.fillText("FREEZE-DRIED · 40 g", 384, 892);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function FloatingFruit({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!group.current || reducedMotion) return;
    const time = clock.getElapsedTime();
    group.current.rotation.y = time * 0.09;
    group.current.position.y = Math.sin(time * 0.7) * 0.06;
  });

  return (
    <group ref={group}>
      <mesh position={[-1.65, 1.05, -0.2]} rotation={[0.25, 0.1, -0.5]}>
        <icosahedronGeometry args={[0.34, 1]} />
        <meshStandardMaterial color="#EF665B" roughness={0.55} />
      </mesh>
      <mesh position={[1.6, 0.9, -0.15]} rotation={[0.4, 0, 0.25]}>
        <torusGeometry args={[0.3, 0.11, 16, 42]} />
        <meshStandardMaterial color="#F4C542" roughness={0.5} />
      </mesh>
      <mesh position={[-1.55, -1.1, 0.15]} scale={[1.35, 0.8, 0.7]}>
        <sphereGeometry args={[0.3, 24, 16, 0, Math.PI]} />
        <meshStandardMaterial color="#F5A623" roughness={0.55} />
      </mesh>
      <mesh position={[1.58, -1.2, 0]} rotation={[0.4, 0.2, 0.7]}>
        <octahedronGeometry args={[0.29, 0]} />
        <meshStandardMaterial color="#F5A623" roughness={0.52} />
      </mesh>
      <mesh position={[1.05, -1.85, -0.35]} rotation={[0.2, 0, -0.3]}>
        <icosahedronGeometry args={[0.19, 0]} />
        <meshStandardMaterial color="#EF665B" roughness={0.52} />
      </mesh>
    </group>
  );
}

function Pouch({
  accent,
  flavorName,
  reducedMotion,
  keyRotation,
  scrollProgress,
}: PouchProps) {
  const pouch = useRef<THREE.Group>(null);
  const targetRotation = useRef(0);
  const dragging = useRef(false);
  const previousX = useRef(0);
  const { invalidate } = useThree();
  const label = useMemo(() => makeLabel(flavorName, accent), [flavorName, accent]);

  useEffect(() => () => label.dispose(), [label]);

  useEffect(() => {
    targetRotation.current = keyRotation;
    invalidate();
  }, [keyRotation, invalidate]);

  useFrame(({ clock, pointer }) => {
    if (!pouch.current) return;
    const time = clock.getElapsedTime();
    const idle = reducedMotion ? 0 : Math.sin(time * 0.35) * 0.08;
    const pointerTurn = reducedMotion ? 0 : pointer.x * 0.18;
    const scrollTurn = reducedMotion ? 0 : scrollProgress.current * 1.15;
    const target = targetRotation.current + idle + pointerTurn + scrollTurn;
    pouch.current.rotation.y = THREE.MathUtils.lerp(pouch.current.rotation.y, target, 0.08);
    pouch.current.rotation.x = THREE.MathUtils.lerp(
      pouch.current.rotation.x,
      reducedMotion ? 0 : -pointer.y * 0.08 + scrollProgress.current * 0.08,
      0.06,
    );
    pouch.current.position.y = reducedMotion
      ? 0
      : Math.sin(time * 0.6) * 0.035 - scrollProgress.current * 0.2;
  });

  return (
    <>
      <group
        ref={pouch}
        onPointerDown={(event) => {
          event.stopPropagation();
          dragging.current = true;
          previousX.current = event.clientX;
          event.target.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!dragging.current) return;
          event.stopPropagation();
          targetRotation.current += (event.clientX - previousX.current) * 0.009;
          previousX.current = event.clientX;
          invalidate();
        }}
        onPointerUp={(event) => {
          event.stopPropagation();
          dragging.current = false;
          event.target.releasePointerCapture(event.pointerId);
        }}
        onPointerCancel={() => {
          dragging.current = false;
        }}
      >
        <RoundedBox args={[2.18, 3.1, 0.54]} radius={0.3} smoothness={10}>
          <meshPhysicalMaterial
            color={accent}
            roughness={0.38}
            metalness={0.18}
            clearcoat={0.45}
            sheen={0.4}
          />
        </RoundedBox>
        <RoundedBox position={[0, 1.46, 0.26]} args={[1.98, 0.17, 0.12]} radius={0.04} smoothness={4}>
          <meshStandardMaterial color="#211A16" roughness={0.7} />
        </RoundedBox>
        <mesh position={[0, 0.02, 0.292]}>
          <planeGeometry args={[1.55, 2.06]} />
          <meshBasicMaterial map={label} toneMapped={false} />
        </mesh>
        <mesh position={[0, -1.43, 0.285]}>
          <planeGeometry args={[1.72, 0.11]} />
          <meshBasicMaterial color="#211A16" transparent opacity={0.22} />
        </mesh>
      </group>
      <FloatingFruit reducedMotion={reducedMotion} />
    </>
  );
}

export default function ProductStage({ accent, flavorName, ariaLabel }: StageProps) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [keyRotation, setKeyRotation] = useState(0);
  const scrollProgress = useRef(0);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(query.matches);
    const update = () => setReducedMotion(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const update = () => {
      const rect = stage.current?.getBoundingClientRect();
      if (!rect) return;
      const total = window.innerHeight + rect.height;
      scrollProgress.current = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / total));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [reducedMotion]);

  return (
    <div
      ref={stage}
      className="canvas-wrap"
      role="img"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          setKeyRotation((value) => value - 0.35);
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          setKeyRotation((value) => value + 0.35);
        }
      }}
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ fov: 34, position: [0, 0.05, 7.2] }}
        gl={{
          antialias: true,
          alpha: true,
          preserveDrawingBuffer: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          outputColorSpace: THREE.SRGBColorSpace,
        }}
        frameloop={reducedMotion ? "demand" : "always"}
      >
        <hemisphereLight args={[0xfff6e6, 0xd8c6ab, 1.35]} />
        <directionalLight intensity={2.5} position={[3.2, 4.4, 5.2]} />
        <directionalLight color={0xffe6bd} intensity={1.2} position={[-4.2, 1.4, -3.4]} />
        <Pouch
          accent={accent}
          flavorName={flavorName}
          reducedMotion={reducedMotion}
          keyRotation={keyRotation}
          scrollProgress={scrollProgress}
        />
      </Canvas>
    </div>
  );
}
