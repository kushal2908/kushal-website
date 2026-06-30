import HeroSection from "./hero";
import ScrollReveal from "@/component/ui/scroll-reveal";
import CountUp from "@/component/ui/count-up";

const stats = [
  { from: 0, to: 5, label: "Years Experience", suffix: "+" },
  { from: 0, to: 15, label: "Projects Delivered", suffix: "+" },
  { from: 0, to: 8, label: "Technologies", suffix: "+" },
  { from: 0, to: 3, label: "Industries Served", suffix: "" },
];

const whatIDo = [
  {
    title: "Frontend Engineering",
    description:
      "Building responsive, performant UIs with React.js, Next.js, and TypeScript. Pixel-perfect from design token to production.",
  },
  {
    title: "Backend & APIs",
    description:
      "Designing RESTful APIs and server-side logic with Node.js, Express, Python & Django. Database modeling with Prisma.",
  },
  {
    title: "System Architecture",
    description:
      "Migrating legacy monoliths to modern stacks. Reducing response times by 70% while improving developer experience.",
  },
  {
    title: "Performance Tuning",
    description:
      "Diagnosing bottlenecks, optimizing renders, and implementing caching strategies for snappy, scalable applications.",
  },
];

function StatsSection() {
  return (
    <section className="border-t border-white/[0.03] py-20 px-8 lg:px-16">
      <div className="mx-auto max-w-[1100px]">
        <ScrollReveal direction="none">
          <span className="text-[10px] tracking-[0.25em] uppercase text-white/15 font-mono">
            02 &mdash; at a glance
          </span>
        </ScrollReveal>
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-0">
          {stats.map((stat, i) => (
            <CountUp
              key={stat.label}
              from={stat.from}
              to={stat.to}
              label={stat.label}
              suffix={stat.suffix}
              className={i < stats.length - 1 ? "lg:border-r border-white/[0.03] lg:pr-10" : ""}
              delay={0.3 + i * 0.15}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function WhatIDoSection() {
  return (
    <section className="py-20 px-8 lg:px-16">
      <div className="mx-auto max-w-[1100px]">
        <ScrollReveal direction="none">
          <span className="text-[10px] tracking-[0.25em] uppercase text-white/15 font-mono">
            03 &mdash; what I do
          </span>
        </ScrollReveal>
        <div className="mt-10 grid gap-px bg-white/[0.03] sm:grid-cols-2">
          {whatIDo.map((item) => (
            <ScrollReveal key={item.title}>
              <div className="bg-black p-8 lg:p-10 h-full transition-colors duration-500 hover:bg-white/[0.01]">
                <h3 className="text-sm font-medium text-white/70 mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-white/30 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <WhatIDoSection />
    </>
  );
}
