import type { Metadata } from "next";
import LetterAnimation from "@/component/ui/letter-animation";
import ScrollReveal from "@/component/ui/scroll-reveal";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Sarder Safa Bin Salam.",
};

const contactInfo = [
  {
    label: "Email",
    value: "ssafabin@gmail.com",
    href: "mailto:ssafabin@gmail.com",
  },
  {
    label: "Phone",
    value: "+88 0172 6936 807",
    href: "tel:+8801726936807",
  },
];

const socialLinks = [
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "GitHub", href: "https://github.com" },
];

export default function Contact() {
  return (
    <div className="mx-auto max-w-[1100px] px-8 py-16">
      <div className="max-w-4xl">
        <LetterAnimation
          text="Contact"
          className="text-[clamp(2.5rem,8vw,6rem)] font-bold leading-[0.9] tracking-tight text-white"
          variant="rotate"
        />
        <ScrollReveal delay={0.3}>
          <p className="mt-8 text-sm leading-relaxed text-white/40 max-w-xl">
            Get in touch for opportunities, collaboration, or just to say hello.
          </p>
        </ScrollReveal>
      </div>

      <div className="mt-20 space-y-6 max-w-3xl">
        {contactInfo.map((info) => (
          <ScrollReveal key={info.label}>
            <a
              href={info.href}
              className="group flex items-baseline justify-between py-5 px-6 border border-white/[0.04] rounded-xl transition-all duration-500 hover:border-accent/15 hover:bg-accent/[0.02]"
            >
              <span className="text-[10px] tracking-[0.25em] uppercase text-white/20 group-hover:text-accent/50 transition-colors duration-500 w-16 shrink-0">
                {info.label}
              </span>
              <span className="text-sm sm:text-base text-white/50 group-hover:text-white/80 transition-colors duration-500 text-right">
                {info.value}
              </span>
            </a>
          </ScrollReveal>
        ))}
      </div>

      <div className="mt-16">
        <ScrollReveal>
          <div className="flex items-center gap-6">
            <span className="text-[10px] tracking-[0.25em] uppercase text-white/15">
              Social
            </span>
            <span className="h-px w-8 bg-white/[0.04]" />
            <div className="flex items-center gap-6">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/30 hover:text-accent transition-all duration-300"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
