import { Briefcase } from "lucide-react";
import { EXPERIENCE } from "./data";

export default function Experience() {
  return (
    <section id="experience" className="section-pad scroll-mt-20 bg-background">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="reveal text-center">
          <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
            PROFESSIONAL <span className="text-cyan">JOURNEY</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
            Professional roles, engineering experience, and technical milestones shaping my software
            journey.
          </p>
        </div>

        <div className="relative mt-20">
          <span className="absolute left-4 top-0 h-full w-px bg-border lg:left-1/2 lg:-translate-x-1/2" />

          <div className="space-y-14">
            {EXPERIENCE.map((e, i) => {
              const left = i % 2 === 0;
              return (
                <div
                  key={e.role + e.period}
                  className="relative grid gap-6 pl-14 lg:grid-cols-2 lg:gap-16 lg:pl-0"
                >
                  <span
                    className={`absolute left-0 top-2 grid h-8 w-8 place-items-center rounded-full border bg-background lg:left-1/2 lg:-translate-x-1/2 ${
                      e.current ? "border-violet text-violet" : "border-cyan text-cyan"
                    }`}
                  >
                    <Briefcase className="h-3.5 w-3.5" />
                  </span>

                  <article
                    className={`reveal glass-card p-7 ${
                      left ? "lg:col-start-1" : "lg:col-start-2"
                    } ${e.current ? "border-violet/40 shadow-[var(--shadow-glow-violet)]" : ""}`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <p
                        className={`text-xs font-bold tracking-[0.06em] ${
                          e.current ? "text-violet" : "text-cyan"
                        }`}
                      >
                        {e.period}
                      </p>
                      {e.current && (
                        <span className="rounded-full border border-violet/40 bg-violet/10 px-3 py-1 text-[10px] font-bold tracking-[0.12em] text-violet">
                          CURRENT ROLE
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 text-xl font-bold">{e.role}</h3>
                    <p className="mt-1 text-muted-foreground">{e.company}</p>
                    <ul className="mt-5 space-y-3 border-l border-border pl-4">
                      {e.points.map((p) => (
                        <li key={p} className="text-sm leading-relaxed text-muted-foreground">
                          {p}
                        </li>
                      ))}
                    </ul>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
