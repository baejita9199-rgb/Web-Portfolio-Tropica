"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

type StageProps = {
  accent: string;
  flavorName: string;
  imageSrc: string;
  ariaLabel: string;
};

export default function ProductStage({
  accent,
  flavorName,
  imageSrc,
  ariaLabel,
}: StageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const previousX = useRef(0);
  const [rotation, setRotation] = useState({ x: 0, y: -2 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const updateFromPointer = (clientX: number, clientY: number) => {
    if (reducedMotion || dragging.current) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((clientY - rect.top) / rect.height - 0.5) * 2;
    setRotation({ x: y * -3.5, y: x * 5 });
  };

  return (
    <div
      ref={stageRef}
      className="product-image-stage"
      role="img"
      aria-label={ariaLabel}
      tabIndex={0}
      style={{ "--stage-accent": accent } as CSSProperties}
      onPointerMove={(event) => {
        if (dragging.current) {
          const delta = event.clientX - previousX.current;
          previousX.current = event.clientX;
          setRotation((value) => ({
            x: value.x,
            y: Math.max(-15, Math.min(15, value.y + delta * 0.08)),
          }));
        } else {
          updateFromPointer(event.clientX, event.clientY);
        }
      }}
      onPointerDown={(event) => {
        dragging.current = true;
        previousX.current = event.clientX;
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerUp={(event) => {
        dragging.current = false;
        event.currentTarget.releasePointerCapture(event.pointerId);
      }}
      onPointerCancel={() => {
        dragging.current = false;
      }}
      onPointerLeave={() => {
        if (!dragging.current && !reducedMotion) setRotation({ x: 0, y: -2 });
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          setRotation((value) => ({ ...value, y: Math.max(-15, value.y - 3) }));
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          setRotation((value) => ({ ...value, y: Math.min(15, value.y + 3) }));
        }
      }}
    >
      <span className="stage-orbit orbit-one" aria-hidden="true" />
      <span className="stage-orbit orbit-two" aria-hidden="true" />
      <div
        key={imageSrc}
        className="product-render"
        style={{
          transform: reducedMotion
            ? "none"
            : `perspective(1100px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(1.035)`,
        }}
      >
        <img src={imageSrc} alt={`${flavorName} TROPICA CRISP pouch`} />
      </div>
      <span className="stage-product-name" lang="en">{flavorName}</span>
      <span className="stage-interaction-note">INTERACTIVE PRODUCT STUDY</span>
    </div>
  );
}
