import { useEffect, useRef } from "react";
import { activeFestival } from "../utils/seasons.js";
import { site } from "../config/site.js";

// Each effect is a small particle simulation on one full-screen canvas,
// drawn behind the content. Counts are low and shapes are simple — the bar
// here is "subtle charm", never "snowstorm in a link share".

const EFFECTS = {
  snow: {
    count: 90,
    spawn: (w) => ({ x: Math.random() * w, y: -10 }),
    step: (p, w, h) => {
      p.y += p.speed;
      p.x += Math.sin(p.y / 40) * 0.4;
      if (p.y > h) return { x: Math.random() * w, y: -10 };
      return p;
    },
    draw: (ctx, p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    },
    // White flakes vanish on the light palette's near-white background, so
    // the color follows the active theme — slate in light, white in dark.
    // Re-read per frame so the theme toggle recolors without a remount.
    init: (w) => ({ speed: 0.5 + Math.random() * 1.2, size: 1 + Math.random() * 2.2, alpha: 0.35 + Math.random() * 0.45 }),
    color: (p) => {
      const dark = document.documentElement.dataset.theme === "dark";
      const alpha = dark ? p.alpha : Math.min(0.85, p.alpha + 0.2);
      return dark
        ? `rgba(255, 255, 255, ${alpha})`
        : `rgba(90, 100, 120, ${alpha})`;
    },
  },
  confetti: {
    count: 70,
    spawn: (w) => ({ x: Math.random() * w, y: -10 }),
    step: (p, w, h) => {
      p.y += p.speed;
      p.x += p.drift;
      p.angle += p.spin;
      if (p.y > h) return { x: Math.random() * w, y: -10 };
      return p;
    },
    draw: (ctx, p) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size, -p.size / 2, p.size * 2, p.size);
      ctx.restore();
    },
    init: (w, accent) => ({
      speed: 1 + Math.random() * 1.8,
      drift: (Math.random() - 0.5) * 0.8,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.15,
      size: 2.5 + Math.random() * 3.5,
      color: [accent(), "#f4c542", "#e25555", "#4ea86e", "#5b8fd9"][Math.floor(Math.random() * 5)],
    }),
  },
  hearts: {
    count: 40,
    spawn: (w) => ({ x: Math.random() * w, y: -12 }),
    step: (p, w, h) => {
      p.y += p.speed;
      p.x += Math.sin(p.y / 30) * 0.5;
      if (p.y > h) return { x: Math.random() * w, y: -12 };
      return p;
    },
    draw: (ctx, p) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.scale(p.size, p.size);
      ctx.fillStyle = `rgba(226, 85, 85, ${p.alpha})`;
      ctx.beginPath();
      ctx.moveTo(0, 3);
      ctx.bezierCurveTo(-4, -2, -1.5, -5, 0, -2);
      ctx.bezierCurveTo(1.5, -5, 4, -2, 0, 3);
      ctx.fill();
      ctx.restore();
    },
    init: (w) => ({ speed: 0.6 + Math.random() * 1, size: 0.8 + Math.random() * 1.4, alpha: 0.3 + Math.random() * 0.5 }),
  },
  embers: {
    count: 45,
    spawn: (w, h) => ({ x: Math.random() * w, y: h + 10 }),
    step: (p, w, h) => {
      p.y -= p.speed;
      p.x += Math.sin(p.y / 25) * 0.5;
      if (p.y < -10) return { x: Math.random() * w, y: h + 10 };
      return p;
    },
    draw: (ctx, p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 140, 60, ${p.alpha})`;
      ctx.fill();
    },
    init: (w) => ({ speed: 0.5 + Math.random() * 1.1, size: 1 + Math.random() * 1.8, alpha: 0.25 + Math.random() * 0.5 }),
  },
};

export default function SeasonalEffects() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const festival = activeFestival(new Date(), site.seasonalEffects);
    const spec = festival && EFFECTS[festival.effect];
    if (!spec) return undefined;
    // The same rule every other animation here follows: reduced motion wins.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const accent = () => `rgb(${getComputedStyle(document.documentElement).getPropertyValue("--color-accent").trim()})`;
    const particles = Array.from({ length: spec.count }, () => ({
      ...spec.spawn(width, height),
      ...spec.init(width, accent),
    }));

    let frame;
    function tick() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        const particle = { ...particles[i], ...spec.step(particles[i], width, height) };
        if (spec.color) particle.color = spec.color(particle);
        particles[i] = particle;
        spec.draw(ctx, particle);
      }
      frame = requestAnimationFrame(tick);
    }
    tick();

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const festival = activeFestival(new Date(), site.seasonalEffects);
  if (!festival) return null;
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none"
    />
  );
}
