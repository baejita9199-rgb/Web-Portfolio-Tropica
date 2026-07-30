"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { STUDIO_CONTACT_URL, STUDIO_WORK_URL } from "@/lib/studio-links";

export type StudioCreditCopy = {
  label: string;
  labelShort: string;
  expand: string;
  work: string;
  contact: string;
};

/**
 * The way back to the studio, and the standing statement that TROPICA CRISP
 * is not a real brand.
 *
 * The footer says so too, but it is the last thing on a long single-page
 * story; a visitor who reads only the hero never gets there. Collapsed by
 * default so it never competes with the product, it opens on hover for a
 * pointer and on tap for a touch screen.
 */
export default function StudioCreditPill({ copy }: { copy: StudioCreditCopy }) {
  const [open, setOpen] = useState(false);
  const [canHover, setCanHover] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setOpen(false), []);

  // เบราว์เซอร์บนมือถือยิง mouseenter ให้ก่อน click เพื่อความเข้ากันได้
  // ถ้าเปิดด้วย hover ไปแล้ว click จะสลับกลับเป็นปิดทันที = แตะเท่าไรก็ไม่กาง
  // จึงต้องผูก hover เฉพาะเครื่องที่ชี้เมาส์ได้จริง
  useEffect(() => {
    const query = window.matchMedia("(hover: hover)");
    const sync = () => setCanHover(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) close();
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [close, open]);

  return (
    <div
      ref={rootRef}
      className="studio-pill"
      data-open={open}
      onMouseEnter={canHover ? () => setOpen(true) : undefined}
      onMouseLeave={canHover ? close : undefined}
    >
      <div className="studio-pill-panel">
        <div className="studio-pill-panel-inner" id="studio-credit-actions">
          <p className="studio-pill-heading">{copy.label}</p>
          <a
            className="studio-pill-action"
            href={STUDIO_WORK_URL}
            target="_blank"
            rel="noreferrer"
          >
            <span aria-hidden="true">↗</span>
            {copy.work}
          </a>
          <a
            className="studio-pill-action"
            href={STUDIO_CONTACT_URL}
            target="_blank"
            rel="noreferrer"
          >
            <span aria-hidden="true">↗</span>
            {copy.contact}
          </a>
        </div>
      </div>

      <button
        type="button"
        className="studio-pill-toggle"
        aria-expanded={open}
        aria-controls="studio-credit-actions"
        aria-label={copy.expand}
        onClick={() => setOpen((wasOpen) => !wasOpen)}
      >
        <span aria-hidden="true" className="studio-pill-dot" />
        <span className="studio-pill-label-full">{copy.label}</span>
        <span className="studio-pill-label-short">{copy.labelShort}</span>
        <span aria-hidden="true" className="studio-pill-caret">
          ▲
        </span>
      </button>
    </div>
  );
}
