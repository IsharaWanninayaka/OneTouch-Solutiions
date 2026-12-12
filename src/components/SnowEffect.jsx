import React, { useEffect, useRef } from "react";

/* ------------------------------------------------------------------ */
/* Sprite builders (pre-rendered once, animation only uses drawImage) */
/* ------------------------------------------------------------------ */

/** Round snow "ball": soft white core with a faint icy halo (visible on light bg). */
function createBallSprite(px) {
  const c = document.createElement("canvas");
  c.width = px;
  c.height = px;
  const g = c.getContext("2d");
  if (!g) return c;
  const h = px / 2;

  // faint ice-blue halo so it reads on white sections
  const halo = g.createRadialGradient(h, h, h * 0.35, h, h, h);
  halo.addColorStop(0, "rgba(147, 197, 253, 0.28)");
  halo.addColorStop(1, "rgba(147, 197, 253, 0)");
  g.fillStyle = halo;
  g.fillRect(0, 0, px, px);

  // white body
  const body = g.createRadialGradient(h, h, 0, h, h, h * 0.82);
  body.addColorStop(0, "rgba(255, 255, 255, 1)");
  body.addColorStop(0.55, "rgba(255, 255, 255, 0.95)");
  body.addColorStop(0.85, "rgba(240, 247, 255, 0.55)");
  body.addColorStop(1, "rgba(255, 255, 255, 0)");
  g.fillStyle = body;
  g.beginPath();
  g.arc(h, h, h * 0.82, 0, Math.PI * 2);
  g.fill();

  return c;
}

/** Out-of-focus bokeh ball for the nearest layer (big, soft, translucent). */
function createBokehSprite(px) {
  const c = document.createElement("canvas");
  c.width = px;
  c.height = px;
  const g = c.getContext("2d");
  if (!g) return c;
  const h = px / 2;

  const grad = g.createRadialGradient(h, h, 0, h, h, h);
  grad.addColorStop(0, "rgba(255, 255, 255, 0.85)");
  grad.addColorStop(0.5, "rgba(255, 255, 255, 0.55)");
  grad.addColorStop(0.8, "rgba(219, 234, 254, 0.25)");
  grad.addColorStop(1, "rgba(255, 255, 255, 0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, px, px);

  return c;
}

/** Crisp 6-armed snowflake crystal. */
function createCrystalSprite(px, variant = 0) {
  const c = document.createElement("canvas");
  c.width = px;
  c.height = px;
  const g = c.getContext("2d");
  if (!g) return c;

  const half = px / 2;
  const armLen = half * 0.8;

  g.translate(half, half);
  g.lineCap = "round";
  g.lineJoin = "round";

  const branch = (pos, len) => {
    g.beginPath();
    g.moveTo(0, -pos);
    g.lineTo(-len * 0.7, -pos - len * 0.7);
    g.moveTo(0, -pos);
    g.lineTo(len * 0.7, -pos - len * 0.7);
    g.stroke();
  };

  const draw = (stroke, width) => {
    g.strokeStyle = stroke;
    g.lineWidth = width;
    for (let i = 0; i < 6; i++) {
      g.save();
      g.rotate((i * Math.PI) / 3);
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(0, -armLen);
      g.stroke();
      branch(armLen * 0.45, armLen * (variant === 0 ? 0.28 : 0.24));
      branch(armLen * 0.74, armLen * (variant === 0 ? 0.2 : 0.24));
      g.restore();
    }
  };

  draw("rgba(96, 165, 250, 0.55)", Math.max(2, px * 0.085));
  draw("rgba(255, 255, 255, 0.97)", Math.max(1.1, px * 0.045));

  // tiny bright center
  g.fillStyle = "rgba(255,255,255,1)";
  g.beginPath();
  g.arc(0, 0, px * 0.04, 0, Math.PI * 2);
  g.fill();

  return c;
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const lerp = (a, b, t) => a + (b - a) * t;
const rand = (a, b) => a + Math.random() * (b - a);

/**
 * Realistic canvas snowfall overlay.
 *  - 3 depth layers (far / mid / near) with parallax speed, size and opacity
 *  - mix of round snow balls, tiny dots, soft bokeh and tumbling crystals
 *  - slowly changing wind with random gusts
 *  - frame-rate independent (delta time)
 *
 * Toggle globally from App.js via ENABLE_SNOW. `density` scales particle count.
 */
function SnowEffect({ enabled = true, density = 1 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!enabled) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let lastTime = 0;
    let time = 0;

    /* ---------- sprites (rendered at device resolution) ---------- */
    let ballSprite, bokehSprite, crystalSprites;
    const buildSprites = () => {
      ballSprite = createBallSprite(Math.round(32 * dpr));
      bokehSprite = createBokehSprite(Math.round(64 * dpr));
      crystalSprites = [
        createCrystalSprite(Math.round(56 * dpr), 0),
        createCrystalSprite(Math.round(56 * dpr), 1),
      ];
    };

    /* ---------- particles ---------- */
    const targetCount = () => {
      const base = Math.round((width * height) / 14000);
      const capped = Math.min(width < 768 ? 70 : 140, Math.max(40, base));
      return Math.round(capped * density);
    };

    const makeFlake = (initial) => {
      // depth: 0 = far, 1 = near (skewed so most flakes are far/mid)
      const z = Math.pow(Math.random(), 1.35);
      const r = Math.random();

      let kind;
      if (z > 0.9) kind = "bokeh";
      else if (r < 0.2 && z > 0.35) kind = "crystal";
      else kind = "ball";

      let size;
      if (kind === "bokeh") size = rand(16, 28);
      else if (kind === "crystal") size = lerp(12, 24, z);
      else size = lerp(2.5, 9, z) * rand(0.85, 1.15);

      return {
        kind,
        z,
        size,
        x: Math.random() * (width + 200) - 100,
        y: initial ? Math.random() * height : -size - Math.random() * 60,
        // px per second
        fall: lerp(28, 120, z) * rand(0.85, 1.15),
        swayAmp: lerp(8, 26, z) * rand(0.6, 1.2),
        swaySpeed: rand(0.6, 1.6),
        phase: Math.random() * Math.PI * 2,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 1.2,
        tumble: Math.random() * Math.PI * 2,
        tumbleSpeed: rand(0.8, 2.2),
        alpha:
          kind === "bokeh"
            ? rand(0.25, 0.45)
            : lerp(0.4, 0.95, z) * rand(0.8, 1),
        sprite:
          kind === "crystal"
            ? crystalSprites[Math.floor(Math.random() * crystalSprites.length)]
            : kind === "bokeh"
              ? bokehSprite
              : ballSprite,
      };
    };

    let flakes = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const newDpr = Math.min(window.devicePixelRatio || 1, 2);
      const dprChanged = newDpr !== dpr;
      dpr = newDpr;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (dprChanged || !ballSprite) {
        buildSprites();
        flakes = Array.from({ length: targetCount() }, () => makeFlake(true));
        return;
      }

      const want = targetCount();
      if (flakes.length < want) {
        while (flakes.length < want) flakes.push(makeFlake(true));
      } else if (flakes.length > want) {
        flakes.length = want;
      }
    };

    resize();

    /* ---------- wind: slow drift + occasional gusts ---------- */
    let gust = 0;
    let gustTarget = 0;
    let nextGust = rand(4, 9);

    const getWind = (dt) => {
      nextGust -= dt;
      if (nextGust <= 0) {
        gustTarget = rand(-30, 45);
        nextGust = rand(5, 12);
      }
      // ease toward target, then relax back to 0 between gusts
      gust += (gustTarget - gust) * Math.min(1, dt * 0.6);
      gustTarget *= Math.max(0, 1 - dt * 0.25);

      const base =
        Math.sin(time * 0.12) * 10 + Math.sin(time * 0.31 + 1.7) * 6 + 8;
      return base + gust; // px/s
    };

    /* ---------- loop ---------- */
    const draw = (now) => {
      if (!lastTime) lastTime = now;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      time += dt;

      const wind = getWind(dt);

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];

        f.phase += f.swaySpeed * dt;
        f.tumble += f.tumbleSpeed * dt;

        // vertical fall with tiny speed wobble (air resistance feel)
        f.y += f.fall * (1 + Math.sin(f.phase * 0.7) * 0.08) * dt;

        // horizontal: wind (stronger on near flakes) + sinusoidal sway
        const sway = Math.cos(f.phase) * f.swayAmp * f.swaySpeed;
        f.x += (wind * (0.35 + f.z * 0.9) + sway) * dt;

        if (f.kind === "crystal") {
          f.angle += (f.spin + sway * 0.01) * dt;
        }

        // wrap / respawn
        if (f.y > height + f.size) {
          const nf = makeFlake(false);
          flakes[i] = nf;
          continue;
        }
        if (f.x > width + 80) f.x = -80;
        else if (f.x < -80) f.x = width + 80;

        const s = f.size;
        ctx.globalAlpha = f.alpha;

        if (f.kind === "crystal") {
          // 3D flip illusion: squash on X as the flake tumbles
          const flip = 0.4 + 0.6 * Math.abs(Math.cos(f.tumble));
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.rotate(f.angle);
          ctx.scale(flip, 1);
          ctx.drawImage(f.sprite, -s / 2, -s / 2, s, s);
          ctx.restore();
        } else if (f.kind === "ball") {
          // slight twinkle so balls feel alive
          const tw = 0.88 + 0.12 * Math.sin(f.tumble * 1.5);
          ctx.globalAlpha = f.alpha * tw;
          ctx.drawImage(f.sprite, f.x - s / 2, f.y - s / 2, s, s);
        } else {
          // bokeh
          ctx.drawImage(f.sprite, f.x - s / 2, f.y - s / 2, s, s);
        }
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(draw);
    };

    const start = () => {
      if (!rafId) {
        lastTime = 0; // avoid a huge dt after tab was hidden
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const stop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    start();

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [enabled, density]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[60] pointer-events-none select-none"
    />
  );
}

export default SnowEffect;