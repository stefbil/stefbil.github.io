import { useEffect, useRef } from "react";

/**
 * Page background: a small simulated sound field, fixed behind the content.
 *
 * The 2D wave equation runs on a coarse grid and is drawn as a lattice of dots.
 * The pointer is a tone source that is only audible while it moves, so fast
 * movements show the Doppler effect. Teal is positive pressure, purple negative.
 *
 * It is brightest in the hero and calmer behind the sections below. The loop
 * sleeps when the field is silent or the tab is hidden.
 */

const CELL = 14; // px between simulation points
const STRIDE = 2; // draw every n-th point
const STEP = 1 / 120; // s, fixed so the motion is the same on any display
const SPEED = 300; // wave speed, px/s
const WAVELENGTH = 125; // px
const DAMPING = 1.8; // 1/s
const EDGE_CELLS = 8; // absorbing border, prevents reflections
const DRIVE = 210; // source strength
const SHIFT = 5; // px, how far the wave pushes the dots
const SILENCE = 0.004;

const LEVELS = 12;
const REST_LEVELS = 5;

const CALM = 0.45; // visibility below the hero, relative to the hero

/** Overall visibility per theme: resting dots and wave crests. */
const STRENGTH = {
  dark: { rest: 0.2, wave: 0.75 },
  light: { rest: 0.3, wave: 0.8 },
};

const SoundField = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let prev = new Float32Array(0);
    let curr = new Float32Array(0);
    let next = new Float32Array(0);
    let loss = new Float32Array(0); // per-point damping
    let dots = new Int32Array(0); // grid index of each drawn dot
    let weight = new Float32Array(0); // visibility of each drawn dot
    let buckets: Int32Array[] = [];
    let counts = new Int32Array(0);

    let colors = { rest: "", positive: "", negative: "" };
    let strength = STRENGTH.dark;

    // Pointer: raw target, smoothed source, and loudness.
    const pointer = { x: 0, y: 0, sx: 0, sy: 0, active: false, gain: 0, phase: 0 };

    let frame = 0;
    let last = 0;
    let debt = 0;
    let redraw = 0;

    const readTheme = () => {
      const root = document.documentElement;
      const style = getComputedStyle(root);
      const color = (name: string) => `hsl(${style.getPropertyValue(name).trim()})`;
      colors = {
        rest: color("--muted-foreground"),
        positive: color("--primary"),
        negative: color("--accent"),
      };
      strength = root.classList.contains("dark") ? STRENGTH.dark : STRENGTH.light;
    };

    /** Quieter behind the hero text, and calmer overall once it has scrolled away. */
    const updateWeights = () => {
      const scroll = window.scrollY;
      const hero = Math.max(0, 1 - scroll / (height * 0.8));
      const level = CALM + (1 - CALM) * hero;
      const spread = Math.min(width * 0.5, 460);
      for (let d = 0; d < dots.length; d++) {
        const col = dots[d] % cols;
        const row = (dots[d] - col) / cols;
        const px = ((col - 1) * CELL - width / 2) / spread;
        const py = ((row - 1) * CELL + scroll - height * 0.43) / 230;
        weight[d] = level * (1 - 0.7 * Math.exp(-(px * px + py * py) * 1.3));
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === width && rect.height === height) return;
      width = rect.width;
      height = rect.height;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / CELL) + 3;
      rows = Math.ceil(height / CELL) + 3;
      const size = cols * rows;
      prev = new Float32Array(size);
      curr = new Float32Array(size);
      next = new Float32Array(size);
      loss = new Float32Array(size);

      const dotIndex: number[] = [];
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          const edge = Math.min(x, y, cols - 1 - x, rows - 1 - y);
          const sponge = Math.max(0, 1 - edge / EDGE_CELLS);
          loss[i] = (DAMPING + 14 * sponge * sponge) * STEP * 0.5;

          if (edge < 1 || x % STRIDE !== 1 || y % STRIDE !== 1) continue;
          dotIndex.push(i);
        }
      }
      dots = Int32Array.from(dotIndex);
      weight = new Float32Array(dots.length);
      updateWeights();
      const bucketCount = LEVELS * 2 + REST_LEVELS;
      buckets = Array.from({ length: bucketCount }, () => new Int32Array(dots.length));
      counts = new Int32Array(bucketCount);
    };

    /** Add pressure around a point, spread softly over a few grid cells. */
    const excite = (x: number, y: number, amount: number) => {
      const gx = x / CELL + 1;
      const gy = y / CELL + 1;
      const cx = Math.round(gx);
      const cy = Math.round(gy);
      for (let j = cy - 3; j <= cy + 3; j++) {
        if (j < 1 || j > rows - 2) continue;
        for (let i = cx - 3; i <= cx + 3; i++) {
          if (i < 1 || i > cols - 2) continue;
          const d2 = (i - gx) * (i - gx) + (j - gy) * (j - gy);
          curr[j * cols + i] += amount * Math.exp(-d2 / 2.4);
        }
      }
    };

    const courant2 = ((SPEED * STEP) / CELL) ** 2;
    const omega = (2 * Math.PI * SPEED) / WAVELENGTH;

    /** Advance the wave equation one step; returns the loudest value. */
    const step = () => {
      const follow = 1 - Math.exp(-STEP * 16);
      const dx = (pointer.x - pointer.sx) * follow;
      const dy = (pointer.y - pointer.sy) * follow;
      pointer.sx += dx;
      pointer.sy += dy;

      const speed = Math.hypot(dx, dy) / STEP;
      const target = pointer.active ? Math.min(1, speed / 500) : 0;
      pointer.gain += (target - pointer.gain) * (1 - Math.exp(-STEP * (target > pointer.gain ? 10 : 3)));
      pointer.phase = (pointer.phase + omega * STEP) % (2 * Math.PI);
      if (pointer.gain > 0.002) {
        excite(pointer.sx, pointer.sy, Math.sin(pointer.phase) * pointer.gain * DRIVE * STEP * STEP * 10);
      }

      let peak = 0;
      for (let y = 1; y < rows - 1; y++) {
        let i = y * cols + 1;
        for (let x = 1; x < cols - 1; x++, i++) {
          const c = curr[i];
          const laplacian = curr[i - 1] + curr[i + 1] + curr[i - cols] + curr[i + cols] - 4 * c;
          const l = loss[i];
          const v = (2 * c - (1 - l) * prev[i] + courant2 * laplacian) / (1 + l);
          next[i] = v;
          if (v > peak) peak = v;
          else if (-v > peak) peak = -v;
        }
      }
      const spare = prev;
      prev = curr;
      curr = next;
      next = spare;
      return peak;
    };

    const draw = (mix: number) => {
      const at = (i: number) => prev[i] + (curr[i] - prev[i]) * mix;
      ctx.clearRect(0, 0, width, height);
      counts.fill(0);

      // Group dots by colour and brightness so each group is a single fill.
      for (let d = 0; d < dots.length; d++) {
        const i = dots[d];
        const p = at(i);
        const level = Math.min(1, Math.abs(p)) * weight[d];
        const bucket =
          level < 0.04
            ? LEVELS * 2 + Math.min(REST_LEVELS - 1, Math.floor(weight[d] * REST_LEVELS))
            : (p > 0 ? 0 : LEVELS) + Math.min(LEVELS - 1, Math.floor(level * LEVELS));
        buckets[bucket][counts[bucket]++] = i;
      }

      for (let b = 0; b < buckets.length; b++) {
        const count = counts[b];
        if (!count) continue;
        const resting = b >= LEVELS * 2;
        const amount = resting ? (b - LEVELS * 2 + 0.5) / REST_LEVELS : ((b % LEVELS) + 0.5) / LEVELS;
        const radius = resting ? 0.8 : 0.8 + amount * 1.3;
        ctx.fillStyle = resting ? colors.rest : b < LEVELS ? colors.positive : colors.negative;
        ctx.globalAlpha = resting
          ? amount * strength.rest
          : Math.min(1, strength.rest * 0.6 + amount * strength.wave);
        ctx.beginPath();
        const bucket = buckets[b];
        for (let n = 0; n < count; n++) {
          const i = bucket[n];
          const col = i % cols;
          const row = (i - col) / cols;
          const x = (col - 1) * CELL + (at(i - 1) - at(i + 1)) * SHIFT;
          const y = (row - 1) * CELL + (at(i - cols) - at(i + cols)) * SHIFT;
          ctx.moveTo(x + radius, y);
          ctx.arc(x, y, radius, 0, Math.PI * 2);
        }
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      // After a stall, drop the lost time instead of catching up.
      debt += Math.min(0.05, (now - last) / 1000);
      last = now;
      let peak = 1;
      while (debt >= STEP) {
        peak = step();
        debt -= STEP;
      }
      if (peak < SILENCE && pointer.gain < 0.002) {
        prev.fill(0);
        curr.fill(0);
        frame = 0;
        draw(1);
        return;
      }
      draw(debt / STEP);
      frame = requestAnimationFrame(loop);
    };

    const wake = () => {
      if (frame || document.hidden || motionQuery.matches) return;
      last = performance.now();
      debt = 0;
      frame = requestAnimationFrame(loop);
    };

    const sleep = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return; // touch scrolls the page
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      if (!pointer.active) {
        pointer.active = true;
        pointer.sx = pointer.x;
        pointer.sy = pointer.y;
      }
      wake();
    };

    // "click" rather than "pointerdown", so swiping to scroll stays silent.
    const onClick = (event: MouseEvent) => {
      if (event.detail === 0 || motionQuery.matches) return; // keyboard activation
      excite(event.clientX, event.clientY, 0.9);
      wake();
    };

    const onScroll = () => {
      if (redraw) return;
      redraw = requestAnimationFrame(() => {
        redraw = 0;
        updateWeights();
        if (!frame) draw(1);
      });
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onVisibility = () => (document.hidden ? sleep() : wake());

    const onMotionChange = () => {
      sleep();
      prev.fill(0);
      curr.fill(0);
      draw(1);
    };

    readTheme();
    resize();
    draw(1);

    const resizeObserver = new ResizeObserver(() => {
      resize();
      draw(1);
    });
    resizeObserver.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      readTheme();
      draw(1);
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("click", onClick);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      sleep();
      resizeObserver.disconnect();
      themeObserver.disconnect();
      cancelAnimationFrame(redraw);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  // lvh keeps the size stable while mobile browser bars slide in and out.
  return (
    <canvas ref={canvasRef} aria-hidden="true" className="fixed left-0 top-0 -z-10 w-full h-lvh pointer-events-none" />
  );
};

export default SoundField;
