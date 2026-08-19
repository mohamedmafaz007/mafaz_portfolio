import {
  Brain,
  Cpu,
  LayoutDashboard,
  ShoppingCart,
  Smartphone,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { APPROACH, OFFERINGS } from "./data";

const ICONS: Record<string, LucideIcon> = {
  "shopping-cart": ShoppingCart,
  "layout-dashboard": LayoutDashboard,
  smartphone: Smartphone,
  brain: Brain,
  cpu: Cpu,
  wrench: Wrench,
};

export default function Offerings() {
  return (
    <section className="section-pad bg-[#0a0c14] pt-0">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="reveal text-center">
          <h3 className="text-3xl font-black tracking-tight sm:text-4xl">
            WHAT I CAN <span className="text-cyan">BUILD FOR YOU</span>
          </h3>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Ready to design, code, and deploy comprehensive software solutions for your business.
          </p>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {OFFERINGS.map((o) => {
            const Icon = ICONS[o.icon] ?? Wrench;
            return (
              <article
                key={o.title}
                className="reveal glass-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-violet/30"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl border border-cyan/30 bg-cyan/10 text-cyan">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="mt-6 text-[11px] tracking-[0.16em] text-violet">
                  {o.tag.toUpperCase()}
                </p>
                <h4 className="mt-2 text-lg font-bold">{o.title}</h4>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {o.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="reveal mt-24 text-center">
          <p className="text-[11px] tracking-[0.22em] text-cyan">STRUCTURED EXECUTION</p>
          <h3 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            My Development Approach
          </h3>
          <p className="mx-auto mt-4 max-w-3xl text-muted-foreground">
            Whether joining an ongoing project or building from scratch, I handle complete system
            architecture, frontend/backend engineering, API integration, and production deployment.
          </p>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-4">
          {APPROACH.map((a) => (
            <article key={a.number} className="reveal glass-card p-7">
              <span className="text-gradient-accent text-4xl font-black">{a.number}</span>
              <h4 className="mt-4 text-base font-bold">{a.title}</h4>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
