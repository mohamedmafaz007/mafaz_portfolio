import { useMemo, useEffect, useState } from "react";
import { PROFILE } from "./data";

function Stars() {
  const stars = useMemo(
    () =>
      Array.from({ length: 90 }, (_, i) => ({
        id: i,
        top: `${(i * 37) % 100}%`,
        left: `${(i * 61) % 100}%`,
        size: (i % 3) + 1,
        delay: `${(i % 10) * 0.6}s`,
      })),
    [],
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {stars.map((s) => (
        <span
          key={s.id}
          className="absolute rounded-full bg-foreground/70"
          style={{
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            animation: `twinkle 4s ease-in-out ${s.delay} infinite`,
          }}
        />
      ))}
    </div>
  );
}

function Robot() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const headOffsetX = mousePos.x * 12;
  const headOffsetY = mousePos.y * 12;
  const eyeOffsetX = mousePos.x * 18;
  const eyeOffsetY = mousePos.y * 18;
  const antennaeRotateLeft = -24 + mousePos.x * 15;
  const antennaeRotateRight = 24 + mousePos.x * 15;

  return (
    <div className="animate-float-slow relative h-[420px] w-[340px] sm:h-[520px] sm:w-[420px]">
      {/* antennae */}
      <span
        className="absolute left-[16%] top-0 h-28 w-3 origin-bottom rounded-full bg-linear-to-b from-violet to-violet/40 transition-transform duration-100 ease-out"
        style={{ transform: `rotate(${antennaeRotateLeft}deg)` }}
      />
      <span
        className="absolute right-[16%] top-0 h-28 w-3 origin-bottom rounded-full bg-linear-to-b from-violet to-violet/40 transition-transform duration-100 ease-out"
        style={{ transform: `rotate(${antennaeRotateRight}deg)` }}
      />
      {/* head */}
      <div
        className="absolute inset-x-[8%] top-[22%] h-[52%] rounded-[28px] bg-linear-to-b from-[#0f4c81] to-[#0a3358] shadow-[0_0_80px_-20px_rgba(56,189,248,0.6)] transition-transform duration-100 ease-out"
        style={{ transform: `translate(${headOffsetX}px, ${headOffsetY}px)` }}
      >
        <div className="absolute inset-x-[8%] top-[16%] flex h-[46%] items-center justify-center gap-12 rounded-2xl bg-black">
          <span
            className="h-9 w-9 rounded-full bg-[#8fe3cf] shadow-[0_0_24px_rgba(143,227,207,0.9)] transition-transform duration-100 ease-out"
            style={{ transform: `translate(${eyeOffsetX}px, ${eyeOffsetY}px)` }}
          />
          <span
            className="h-9 w-9 rounded-full bg-[#8fe3cf] shadow-[0_0_24px_rgba(143,227,207,0.9)] transition-transform duration-100 ease-out"
            style={{ transform: `translate(${eyeOffsetX}px, ${eyeOffsetY}px)` }}
          />
        </div>
      </div>
      {/* neck + body */}
      <div className="absolute inset-x-[34%] top-[72%] h-[10%] bg-linear-to-b from-[#2b3550] to-[#232c44]" />
      <div className="absolute inset-x-[4%] bottom-0 h-[22%] rounded-t-[50%] bg-linear-to-b from-[#2b3550] to-[#1a2136]" />
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] w-full flex-col overflow-hidden bg-linear-to-b from-[#050505] via-[#080b16] to-[#0a0e1c]">
      <Stars />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan/10 blur-[140px]" />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pt-24 text-center">
        <p className="text-sm font-bold tracking-[0.32em] text-cyan sm:text-base">
          {PROFILE.eyebrow}
        </p>
        <h1 className="mt-4 text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
          {PROFILE.name}
        </h1>
        <p className="mt-6 text-base text-muted-foreground sm:text-lg">{PROFILE.tagline}</p>
      </div>

      <div className="relative mt-auto flex w-full justify-center opacity-90">
        <Robot />
      </div>
    </section>
  );
}
