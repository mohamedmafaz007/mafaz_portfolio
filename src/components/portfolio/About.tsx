import photo from "@/assets/mafaz.png";
import { PROFILE } from "./data";

export default function About() {
  return (
    <section id="about" className="section-pad relative scroll-mt-20 bg-background">
      <div className="mx-auto grid max-w-[1280px] items-center gap-16 px-6 lg:grid-cols-2">
        {/* ID badge */}
        <div className="reveal flex justify-center lg:justify-start">
          <div className="relative pt-24">
            {/* lanyard */}
            <span className="absolute left-1/2 top-2 h-9 w-14 -translate-x-1/2 rounded-lg border-4 border-[#111] bg-[#1a1a1a]" />
            <span className="absolute left-1/2 top-10 h-16 w-3 -translate-x-1/2 rounded-b-full border-x-2 border-b-2 border-[#111]" />
            <span className="absolute left-1/2 top-10 -z-10 h-[2px] w-[420px] origin-left -translate-x-1/2 -rotate-[35deg] bg-linear-to-r from-transparent to-[#101010]" />
            <div className="animate-float-slow w-[300px] overflow-hidden rounded-2xl border border-border bg-surface-2 p-2 shadow-[0_30px_80px_-30px_rgba(0,0,0,1)]">
              <img
                src={photo}
                alt={`${PROFILE.name} — Software Developer portrait`}
                className="h-[380px] w-full rounded-xl object-cover object-top"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* copy */}
        <div className="reveal">
          <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
            ABOUT <span className="text-cyan">ME</span>
          </h2>

          <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
            Hi, I&apos;m a <span className="font-semibold text-foreground">Software Developer</span>{" "}
            experienced in building complete{" "}
            <span className="text-cyan">web, mobile, AI, and IoT-based solutions</span> for
            businesses and individual clients.
          </p>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Whether joining an existing codebase or developing from scratch, I manage requirements,
            architecture, frontend/backend engineering, API &amp; database integrations, debugging,
            and production deployment.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-5">
            <div className="rounded-xl border border-border bg-surface px-6 py-5">
              <div className="text-2xl font-bold">{PROFILE.cgpa}</div>
              <div className="mt-1 text-xs tracking-[0.14em] text-muted-foreground">CGPA</div>
            </div>
            <div className="rounded-xl border border-border bg-surface px-6 py-5">
              <div className="text-2xl font-bold">{PROFILE.graduation}</div>
              <div className="mt-1 text-xs tracking-[0.14em] text-muted-foreground">GRADUATION</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
