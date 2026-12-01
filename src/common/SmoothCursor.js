import React, { useEffect, useRef } from "react";

/*
 * A drawn cursor that glides after the mouse.
 * - eases toward the pointer instead of snapping to it
 * - while moving, the arrow turns so its tip leads the way, then settles back
 * - over anything clickable it swaps to a hand; on press it squeezes a little
 * Only runs for a real mouse and when reduced motion is off; otherwise the
 * plain CSS cursors from index.css stay in charge.
 */

const CLICKABLE = 'a, button, [role="tab"], [role="button"], label[for], summary';
const TEXT = 'input:not([type="submit"]):not([type="button"]), textarea, select, iframe';

// tip of the drawn arrow points up-left, about 45° left of straight up
const ARROW_TILT = -45;
const FOLLOW = 0.28; // share of the remaining distance covered each frame
const TURN = 0.18; // same for rotation

const shortest = (from, to) => ((((to - from) % 360) + 540) % 360) - 180;

// first colour in a CSS colour or gradient string, as [r, g, b, a]
const firstColour = (value) => {
  const m = value.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const [r, g, b, a = 1] = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
  return [r, g, b, a];
};

// is the painted background at this screen point dark?
const isDarkAt = (x, y) => {
  let el = document.elementFromPoint(x, y);
  while (el && el !== document.documentElement) {
    const s = getComputedStyle(el);
    const c =
      (s.backgroundImage !== "none" && firstColour(s.backgroundImage)) ||
      firstColour(s.backgroundColor);
    if (c && c[3] > 0.5) {
      const lum = (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255;
      return lum < 0.45;
    }
    el = el.parentElement;
  }
  return false;
};

const SmoothCursor = () => {
  const root = useRef(null);
  const arrow = useRef(null);

  useEffect(() => {
    if (!window.matchMedia) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm) return;

    const html = document.documentElement;
    html.classList.add("has-smooth-cursor");

    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    const vel = { x: 0, y: 0 }; // smoothed speed of the drawn cursor, px/frame
    let angle = 0;
    let seen = false;
    let frame = 0;
    let count = 0;
    let last = performance.now();

    // what's under the drawn tip decides colour and arrow/hand, so they change
    // exactly when the cursor you see crosses an edge, not when the mouse does
    const probe = () => {
      const c = root.current.classList;
      const el = document.elementFromPoint(pos.x, pos.y);
      c.toggle("is-hand", !!el?.closest?.(CLICKABLE));
      c.toggle("is-dark", isDarkAt(pos.x, pos.y));
    };

    const tick = (now) => {
      // frame-rate independent easing, so uneven frames don't stutter
      const dt = Math.min(64, now - last) / 16.67;
      last = now;
      const follow = 1 - Math.pow(1 - FOLLOW, dt);
      const turn = 1 - Math.pow(1 - TURN, dt);

      const px = pos.x;
      const py = pos.y;
      pos.x += (target.x - pos.x) * follow;
      pos.y += (target.y - pos.y) * follow;

      // smooth the velocity so tiny wobbles don't swing the arrow around
      vel.x += ((pos.x - px) / dt - vel.x) * 0.25;
      vel.y += ((pos.y - py) / dt - vel.y) * 0.25;
      const speed = Math.hypot(vel.x, vel.y);

      // lean toward the direction of travel in proportion to speed:
      // full turn when moving fast, easing back to rest as it slows
      const heading = (Math.atan2(vel.x, -vel.y) * 180) / Math.PI - ARROW_TILT;
      const lean = Math.min(1, Math.max(0, (speed - 0.5) / 6));
      const want = shortest(0, heading) * lean;
      angle += shortest(angle, want) * turn;

      root.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      arrow.current.style.transform = `rotate(${angle}deg)`;

      // every other frame; also catches content scrolling under a still mouse
      if (seen && count++ % 2 === 0) probe();
      frame = requestAnimationFrame(tick);
    };

    // text fields and videos show the system cursor right under the real
    // mouse, so hiding ours follows the mouse, not the drawn tip
    const setHidden = (el) =>
      root.current.classList.toggle("is-hidden", !!el?.closest?.(TEXT));

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!seen) {
        // first move: appear right under the mouse, no glide in from the corner
        seen = true;
        pos.x = target.x;
        pos.y = target.y;
        probe();
      }
      root.current.classList.add("is-visible");
      setHidden(e.target);
    };
    const onOver = (e) => setHidden(e.target);
    const onLeave = (e) => {
      if (!e.relatedTarget) root.current.classList.remove("is-visible");
    };
    const onDown = () => root.current.classList.add("is-down");
    const onUp = () => root.current.classList.remove("is-down");

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onLeave);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    frame = requestAnimationFrame(tick);

    return () => {
      html.classList.remove("has-smooth-cursor");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onLeave);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={root} className="smooth-cursor" aria-hidden="true">
      <span ref={arrow} className="smooth-cursor__spin">
        <svg className="smooth-cursor__arrow" width="32" height="32" viewBox="0 0 32 32">
          <path
            d="M4.5 3.5 L28 13.5 Q29.5 14.3 28 15 L17.5 17.5 L14.8 28 Q14 29.5 13.2 28 Z"
            fill="var(--cursor-fill)"
            stroke="var(--cursor-line)"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <svg className="smooth-cursor__hand" width="32" height="32" viewBox="0 0 32 32">
        <path
          d="M11 15 V4.5 a2.5 2.5 0 0 1 5 0 V12 a1.8 1.8 0 0 1 3.6 0 V13 a1.8 1.8 0 0 1 3.6 0 V14.5 a1.8 1.8 0 0 1 3.6 0 V21 c0 4.5 -3 8 -8 8 h-3 c-2.6 0 -4.4 -1.2 -6 -3 L4.6 19.6 a2.2 2.2 0 0 1 3.2 -3 L11 19.5 Z"
          fill="var(--cursor-fill)"
          stroke="var(--cursor-line)"
          strokeWidth="2.2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

export default SmoothCursor;
