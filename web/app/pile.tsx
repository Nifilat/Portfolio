"use client";

import { useEffect, useRef } from "react";
import { skills } from "./content";

/** Skills drop into a pile that can be thrown around. Without motion they sit in a simple wrapped list. */
export default function Pile() {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const box = ref.current;
    if (!box || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop = () => {};
    let cancelled = false;

    const start = async () => {
      const { default: M } = await import("matter-js");
      if (cancelled) return;
      const items = [...box.children] as HTMLElement[];
      box.classList.add("live");
      const W = box.clientWidth;
      const H = box.clientHeight;
      const engine = M.Engine.create();
      const wall = (x: number, y: number, w: number, h: number) => M.Bodies.rectangle(x, y, w, h, { isStatic: true });
      M.Composite.add(engine.world, [wall(W / 2, H + 50, W * 3, 100), wall(-50, 0, 100, H * 6), wall(W + 50, 0, 100, H * 6)]);

      const bodies = items.map((el, i) => {
        const w = el.offsetWidth;
        const h = el.offsetHeight;
        const x = w / 2 + Math.random() * (W - w);
        const options = { restitution: 0.45, friction: 0.3, angle: (Math.random() - 0.5) * 0.9 };
        const y = -h - i * 70;
        return el.dataset.shape === "round"
          ? M.Bodies.circle(x, y, w / 2, options)
          : M.Bodies.rectangle(x, y, w, h, { ...options, chamfer: { radius: el.dataset.shape === "pill" ? h / 2 : 14 } });
      });
      M.Composite.add(engine.world, bodies);

      let held: { body: Matter.Body; pin: Matter.Constraint } | null = null;
      const point = (e: PointerEvent) => {
        const r = box.getBoundingClientRect();
        return { x: e.clientX - r.left, y: e.clientY - r.top };
      };
      const down = (e: PointerEvent) => {
        const i = items.indexOf((e.target as HTMLElement).closest("li") as HTMLElement);
        if (i < 0) return;
        const body = bodies[i];
        if (e.pointerType !== "mouse") {
          // On touch a tap kicks the shape, so dragging still scrolls the page.
          M.Body.setVelocity(body, { x: (Math.random() - 0.5) * 14, y: -15 });
          return;
        }
        const p = point(e);
        const pin = M.Constraint.create({ pointA: p, bodyB: body, pointB: { x: p.x - body.position.x, y: p.y - body.position.y }, stiffness: 0.15, damping: 0.1, length: 0 });
        M.Composite.add(engine.world, pin);
        held = { body, pin };
        e.preventDefault();
      };
      const move = (e: PointerEvent) => { if (held) held.pin.pointA = point(e); };
      const up = () => { if (held) M.Composite.remove(engine.world, held.pin); held = null; };
      box.addEventListener("pointerdown", down);
      addEventListener("pointermove", move);
      addEventListener("pointerup", up);

      let frame = 0;
      const tick = () => {
        M.Engine.update(engine, 1000 / 60);
        bodies.forEach((b, i) => {
          if (b.position.y > H + 200 || b.position.x < -200 || b.position.x > W + 200) {
            M.Body.setPosition(b, { x: W / 2, y: -100 });
            M.Body.setVelocity(b, { x: 0, y: 0 });
          }
          // Cap the speed, or a hard throw leaves the screen and takes ages to fall back.
          const speed = Math.hypot(b.velocity.x, b.velocity.y);
          if (speed > 18) M.Body.setVelocity(b, { x: (b.velocity.x / speed) * 18, y: (b.velocity.y / speed) * 18 });
          const el = items[i];
          el.style.transform = `translate(${b.position.x - el.offsetWidth / 2}px, ${b.position.y - el.offsetHeight / 2}px) rotate(${b.angle}rad)`;
        });
        frame = requestAnimationFrame(tick);
      };
      const seen = new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(frame);
        if (entry.isIntersecting) frame = requestAnimationFrame(tick);
      });
      seen.observe(box);
      stop = () => {
        seen.disconnect();
        cancelAnimationFrame(frame);
        box.removeEventListener("pointerdown", down);
        removeEventListener("pointermove", move);
        removeEventListener("pointerup", up);
        M.Engine.clear(engine);
        box.classList.remove("live");
        items.forEach((el) => { el.style.transform = ""; });
      };
    };

    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      start();
    }, { threshold: 0.25 });
    near.observe(box);

    let width = innerWidth;
    let timer = 0;
    const resize = () => {
      if (innerWidth === width) return;
      width = innerWidth;
      clearTimeout(timer);
      timer = window.setTimeout(() => { if (box.classList.contains("live")) { stop(); start(); } }, 250);
    };
    addEventListener("resize", resize);
    return () => { cancelled = true; near.disconnect(); removeEventListener("resize", resize); clearTimeout(timer); stop(); };
  }, []);

  const shapes = ["pill", "round", "box"];
  return (
    <ul className="pile" ref={ref}>
      {skills.map((skill, i) => <li key={skill} data-shape={shapes[i % 3]}>{skill}</li>)}
    </ul>
  );
}
