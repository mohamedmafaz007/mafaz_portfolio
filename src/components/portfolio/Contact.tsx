import { useState, type FormEvent } from "react";
import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import { PROFILE } from "./data";

export default function Contact() {
  const [sending, setSending] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setSending(true);

    const subject = String(data.get("subject") ?? "Portfolio enquiry");
    const name = data.get("name");
    const email = data.get("email");
    const message = data.get("message");

    const whatsappText = `*Name:* ${name}\n*Email:* ${email}\n*Subject:* ${subject}\n\n*Message:*\n${message}`;
    const encodedText = encodeURIComponent(whatsappText);

    window.open(`https://wa.me/812481786?text=${encodedText}`, "_blank");

    toast.success("Opening WhatsApp…");
    setSending(false);
    form.reset();
  };

  const items = [
    { Icon: Mail, label: "EMAIL ME", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
    {
      Icon: Phone,
      label: "CALL ME",
      value: PROFILE.phone,
      href: `tel:${PROFILE.phone.replace(/\s/g, "")}`,
    },
    { Icon: MapPin, label: "LOCATION", value: PROFILE.location },
  ];

  return (
    <section id="contact" className="section-pad scroll-mt-20 bg-background">
      <div className="mx-auto grid max-w-[1280px] gap-16 px-6 lg:grid-cols-2">
        <div className="reveal">
          <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
            LET&apos;S <span className="text-cyan">CONNECT</span>
          </h2>
          <p className="mt-6 max-w-md text-lg text-muted-foreground">
            I&apos;m always open to discussing new projects, creative ideas or internships to be
            part of your visions.
          </p>

          <div className="mt-10 space-y-6">
            {items.map(({ Icon, label, value, href }) => (
              <div key={label} className="flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-xl border border-cyan/30 bg-cyan/10 text-cyan">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-bold tracking-[0.14em] text-muted-foreground">
                    {label}
                  </p>
                  {href ? (
                    <a href={href} className="text-base transition-colors hover:text-cyan">
                      {value}
                    </a>
                  ) : (
                    <p className="text-base">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-medium transition-colors hover:border-foreground/30"
            >
              <Github className="h-4 w-4" /> GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0a66c2] px-5 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
          </div>
        </div>

        <form onSubmit={onSubmit} className="reveal glass-card p-8">
          <h3 className="text-2xl font-bold">Send Message</h3>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="text-sm text-muted-foreground">
              Name
              <input
                name="name"
                required
                className="mt-2 h-12 w-full rounded-xl border border-input bg-surface-2/60 px-4 text-foreground outline-none transition-colors focus:border-cyan"
              />
            </label>
            <label className="text-sm text-muted-foreground">
              Email
              <input
                name="email"
                type="email"
                required
                className="mt-2 h-12 w-full rounded-xl border border-input bg-surface-2/60 px-4 text-foreground outline-none transition-colors focus:border-cyan"
              />
            </label>
          </div>
          <label className="mt-5 block text-sm text-muted-foreground">
            Subject
            <input
              name="subject"
              className="mt-2 h-12 w-full rounded-xl border border-input bg-surface-2/60 px-4 text-foreground outline-none transition-colors focus:border-cyan"
            />
          </label>
          <label className="mt-5 block text-sm text-muted-foreground">
            Message
            <textarea
              name="message"
              rows={6}
              required
              className="mt-2 w-full rounded-xl border border-input bg-surface-2/60 p-4 text-foreground outline-none transition-colors focus:border-cyan"
            />
          </label>
          <button
            type="submit"
            disabled={sending}
            className="mt-7 flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] text-base font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            Send via WhatsApp
          </button>
        </form>
      </div>

      <div className="mx-auto mt-24 max-w-[1280px] px-6">
        <div className="h-px w-full bg-border" />
        <p className="py-8 text-center text-sm text-muted-foreground">
          © 2026 {PROFILE.name.replace("MOHAMED MAFAZ", "Mohamed Mafaz")}. All rights reserved.
        </p>
      </div>
    </section>
  );
}
