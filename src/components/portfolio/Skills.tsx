import { useState } from "react";
import {
  Brain,
  Cpu,
  Database,
  Globe,
  Layers,
  Server,
  Smartphone,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { SKILL_DOMAINS } from "./data";

const ICONS: Record<string, LucideIcon> = {
  globe: Globe,
  server: Server,
  database: Database,
  smartphone: Smartphone,
  brain: Brain,
  cpu: Cpu,
  wrench: Wrench,
};

export default function Skills() {
  const [active, setActive] = useState("all");
  const shown = active === "all" ? SKILL_DOMAINS : SKILL_DOMAINS.filter((d) => d.id === active);

  const filters = [
    { id: "all", label: "All Domains", Icon: Layers },
    ...SKILL_DOMAINS.map((d) => ({
      id: d.id,
      label: d.title,
      Icon: ICONS[d.icon] ?? Globe,
    })),
  ];

  return (
    <section id="skills" className="section-pad scroll-mt-20 bg-[#0a0c14]">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="reveal text-center">
          <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
            SERVICES &amp; <span className="text-violet">TECHNICAL SKILLS</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
            Specialized in end-to-end engineering across Web, Mobile, AI/ML, and IoT systems for
            businesses and individuals.
          </p>
        </div>

        <div className="reveal mt-12 flex flex-wrap justify-center gap-3">
          {filters.map((f) => {
            const on = active === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setActive(f.id)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
                  on
                    ? "bg-gradient-accent text-white shadow-[var(--shadow-glow-violet)]"
                    : "border border-border bg-surface text-foreground/80 hover:border-cyan/40 hover:text-foreground"
                }`}
              >
                <f.Icon className="h-4 w-4" />
                {f.label}
              </button>
            );
          })}
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((d) => {
            const Icon = ICONS[d.icon] ?? Globe;
            return (
              <article
                key={d.id}
                className="reveal glass-card group flex flex-col p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/30"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-xl border border-violet/30 bg-violet/10 text-violet">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-xl font-bold leading-tight">{d.title}</h3>
                      <p className="mt-1 text-[10px] tracking-[0.16em] text-muted-foreground">
                        ARCHITECTURE &amp; SYSTEMS
                      </p>
                    </div>
                  </div>
                  <span className="rounded-md border border-border bg-surface-2 px-2 py-1 text-[10px] tracking-[0.14em] text-muted-foreground">
                    {d.number}
                  </span>
                </div>

                <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                  {d.description}
                </p>

                <p className="mt-7 flex items-center gap-2 text-[10px] tracking-[0.16em] text-muted-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                  TECH STACK &amp; LIBRARIES
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {d.stack.map((s) => (
                    <span
                      key={s.name}
                      className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-2 px-3 py-1.5 text-xs"
                    >
                      <img src={s.icon} alt="" className="h-4 w-4" loading="lazy" />
                      {s.name}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-7">
                  <div className="h-px w-full bg-border" />
                  <p className="mt-5 flex items-center gap-2 text-[10px] tracking-[0.16em] text-muted-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet" />
                    KEY CAPABILITIES
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {d.capabilities.map((c) => (
                      <li key={c} className="flex items-start gap-3 text-sm text-foreground/85">
                        <span className="mt-1 grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full border border-cyan/60">
                          <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                        </span>
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
