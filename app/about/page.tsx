import type { Metadata } from "next";
import LetterAnimation from "@/component/ui/letter-animation";
import ScrollReveal from "@/component/ui/scroll-reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Sarder Safa Bin Salam - Software Engineer with React.js & Next.js expertise.",
};

const skillCategories = [
  {
    label: "Frontend",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Material UI",
      "HTML5",
      "CSS3",
    ],
  },
  {
    label: "Backend",
    skills: ["Node.js", "Express.js", "Python", "Django", "REST APIs"],
  },
  {
    label: "Database",
    skills: ["MongoDB", "MySQL", "Prisma"],
  },
  {
    label: "Testing & Tools",
    skills: ["Cypress", "Jest", "Git", "Docker", "Figma", "Vercel", "Jira"],
  },
];

const softSkills = [
  "Collaboration",
  "Problem-solving",
  "Attention to Detail",
  "Deadline-driven",
  "Cross-team Communication",
  "Agile Workflows",
];

const experiences = [
  {
    role: "Software Engineer",
    company: "Arogga LTD.",
    period: "March 2024 \u2014 Present",
    bullets: [
      "Built Arogga's internal ERP system using the React-Admin framework",
      "Developed and optimized key modules using React.js",
      "Orchestrated responsive user interfaces and integrated them with REST APIs",
      "Ensured consistent UX across ERP and public-facing platforms",
      "Developed website features using the Next.js framework",
      "Diagnosed and resolved performance bottlenecks",
    ],
    projects: ["Arogga ERP", "Arogga Website"],
  },
  {
    role: "Software Developer",
    company: "DataSoft Systems Bangladesh Limited",
    period: "March 2021 \u2014 March 2024",
    bullets: [
      "Developed responsive UI components using React.js, improving user engagement",
      "Translated Figma designs and wireframes into high-quality, reusable code",
      "Migrated a legacy Django app to React.js, reducing response time by 70%",
      "Built RESTful APIs with Django REST Framework",
      "Integrated Mobile Financial Services (MFS) into web applications",
      "Collaborated on Core Banking System (CBS) integration via Django REST APIs",
    ],
    projects: ["Remit365", "CPPS", "Landport System", "HRMS"],
  },
];

const education = [
  {
    degree: "BSc in Computer Science",
    school: "Independent University, Bangladesh",
    year: "2019",
  },
];

const interests = [
  {
    emoji: "BD",
    title: "Dhaka Based",
    desc: "Living and working in the heart of Bangladesh's tech scene.",
  },
  {
    emoji: "EN",
    title: "Bilingual",
    desc: "Native Bengali speaker with advanced English proficiency.",
  },
  {
    emoji: "BP",
    title: "Performance Geek",
    desc: "Obsessed with Lighthouse scores and Core Web Vitals.",
  },
  {
    emoji: "OP",
    title: "Open Source",
    desc: "Believer in community-driven development & shared knowledge.",
  },
];

function SectionMarker({ num, label }: { num: string; label: string }) {
  return (
    <div className="flex items-center gap-5 mb-12">
      <span className="text-[10px] font-mono tracking-[0.15em] text-accent/60">
        {num}
      </span>
      <span className="h-px flex-1 bg-white/[0.04]" />
      <span className="text-[10px] tracking-[0.25em] uppercase text-white/15">
        {label}
      </span>
    </div>
  );
}

export default function About() {
  return (
    <div className="mx-auto max-w-[1100px] px-8 py-28">
      <div className="max-w-4xl">
        <LetterAnimation
          text="About"
          className="text-[clamp(2.5rem,8vw,6rem)] font-bold leading-[0.9] tracking-tight text-white"
          variant="rotate"
        />
        <ScrollReveal delay={0.3}>
          <p className="mt-8 text-sm leading-relaxed text-white/40 max-w-2xl">
            Software Engineer with almost 5 years of React.js and Next.js
            expertise, building scalable, optimized web applications.
            Collaborates effectively in fast-paced environments.
          </p>
        </ScrollReveal>
      </div>

      <section className="mt-28">
        <ScrollReveal>
          <h2 className="text-xs tracking-[0.2em] uppercase text-white/20 mb-8">
            01 &mdash; Skills
          </h2>
        </ScrollReveal>
        <div className="space-y-2.5">
          {skillCategories.map((cat) => (
            <ScrollReveal key={cat.label}>
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 py-2 border-b border-white/[0.03]">
                <span className="text-[10px] tracking-[0.2em] uppercase text-accent/50 w-24 shrink-0">
                  {cat.label}
                </span>
                <span className="text-xs text-white/40 leading-relaxed">
                  {cat.skills.join(" \u2014 ")}
                </span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="mt-28">
        <SectionMarker num="02" label="Soft Skills" />
        <div className="flex flex-wrap gap-2">
          {softSkills.map((s, i) => (
            <ScrollReveal key={s} delay={i * 0.06}>
              <span className="inline-block border border-white/[0.06] rounded-lg px-4 py-2.5 text-xs text-white/35 tracking-wide transition-all duration-300 hover:border-accent/20 hover:text-accent/60">
                {s}
              </span>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="mt-28">
        <SectionMarker num="03" label="Experience" />
        <div className="space-y-16">
          {experiences.map((exp) => (
            <ScrollReveal key={`${exp.company}-${exp.role}`} distance={30}>
              <div className="group grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-6 lg:gap-12">
                <div className="lg:text-right">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-white/20 mb-1.5">
                    {exp.period}
                  </p>
                  <p className="text-sm font-medium text-accent/70">
                    {exp.company}
                  </p>
                </div>
                <div className="relative pl-6 lg:pl-0">
                  <div className="hidden lg:block absolute left-0 top-2 bottom-2 w-px bg-white/[0.04]" />
                  <div className="hidden lg:block absolute left-0 top-2 h-2 w-2 -translate-x-[5px] rounded-full border border-accent/30 bg-black" />
                  <h3 className="text-base font-medium text-white/80 mb-4 ml-3">
                    {exp.role}
                  </h3>
                  <ul className="space-y-2">
                    {exp.bullets.map((b) => (
                      <li
                        key={b}
                        className="text-sm text-white/35 leading-relaxed ml-3"
                      >
                        {b}
                      </li>
                    ))}
                  </ul>
                  {exp.projects && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {exp.projects.map((p) => (
                        <span
                          key={p}
                          className="px-2.5 py-1 text-[10px] tracking-wide text-white/25 border border-white/[0.04] rounded ml-3"
                        >
                          {p}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="mt-28">
        <SectionMarker num="04" label="Education" />
        <div className="space-y-0 divide-y divide-white/[0.03]">
          {education.map((edu) => (
            <ScrollReveal key={`${edu.degree}-${edu.school}`}>
              <div className="flex items-baseline justify-between py-5 gap-4 group hover:bg-white/[0.01] -mx-4 px-4 transition-colors duration-300 rounded-lg">
                <div>
                  <h3 className="text-sm font-medium text-white/70">
                    {edu.degree}
                  </h3>
                  <p className="text-xs text-white/30 mt-0.5">{edu.school}</p>
                </div>
                <span className="text-[10px] tracking-[0.15em] text-white/20 shrink-0">
                  {edu.year}
                </span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="mt-28">
        <SectionMarker num="05" label="Beyond Code" />
        <div className="grid gap-px  sm:grid-cols-2 lg:grid-cols-4">
          {interests.map((item) => (
            <ScrollReveal key={item.title}>
              <div className="bg-black p-8 h-full transition-colors duration-500 hover:bg-white/[0.04]">
                <span className="text-xs tracking-[0.15em] uppercase text-accent/40">
                  {item.emoji}
                </span>
                <h3 className="text-sm font-medium text-white/70 mt-3 mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-white/30 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
