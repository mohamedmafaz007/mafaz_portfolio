import { useState } from "react";
import { Code2, ExternalLink, Github, Layers, Cpu, Brain } from "lucide-react";
import { PROFILE, PROJECTS, type Project } from "./data";

const FILTERS = [
  { id: "all", label: "All Projects", Icon: Layers },
  { id: "Web", label: "Web Dev", Icon: Code2 },
  { id: "IoT", label: "IoT & Robotics", Icon: Cpu },
  { id: "AI", label: "AI & ML", Icon: Brain },
];

function Thumb({ p }: { p: Project }) {
  return (
    <div className="relative h-56 w-full overflow-hidden rounded-t-2xl bg-surface-2">
      {p.live ? (
        <iframe
          src={p.live}
          title={p.title}
          loading="lazy"
          tabIndex={-1}
          className="pointer-events-none h-[1000px] w-[1600px] origin-top-left scale-[0.26] border-0"
        />
      ) : (
        <img
          src={p.image}
          alt={p.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      )}
      <span
        className={`absolute right-3 top-3 rounded-full px-3 py-1 text-[11px] font-semibold ${
          p.category === "Web"
            ? "bg-cyan/20 text-cyan"
            : p.category === "AI"
              ? "bg-violet/20 text-violet"
              : "bg-cyan/15 text-cyan"
        }`}
      >
        {p.category}
      </span>
    </div>
  );
}

export default function Projects() {
  const [active, setActive] = useState("all");
  const shown = active === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === active);

  return (
    <section id="projects" className="section-pad scroll-mt-20 bg-[#0a0c14]">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="reveal text-center">
          <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
            FEATURED <span className="text-violet">PROJECTS</span>
          </h2>
          <p className="mt-5 text-muted-foreground">
            Showcasing my work in Web Development, AI, and Robotics.
          </p>
        </div>

        <div className="reveal mt-12 flex flex-wrap justify-center gap-3">
          {FILTERS.map((f) => {
            const on = active === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setActive(f.id)}
                className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all ${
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
          {shown.map((p) => (
            <article
              key={p.title}
              className="reveal glass-card group flex flex-col overflow-hidden p-0 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/30"
            >
              <Thumb p={p} />
              <div className="flex flex-1 flex-col p-6">
                <p className="text-[11px] font-semibold tracking-[0.1em] text-violet">
                  {p.kicker.toUpperCase()}
                </p>
                <h3 className="mt-2 text-xl font-bold">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {p.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-border bg-surface-2 px-2.5 py-1 text-xs text-foreground/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex items-center justify-between pt-6">
                  {p.live ? (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-cyan"
                    >
                      <ExternalLink className="h-4 w-4" /> Live Preview
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                      <ExternalLink className="h-4 w-4" /> Internal Demo
                    </span>
                  )}
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Github className="h-4 w-4" /> Code
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
