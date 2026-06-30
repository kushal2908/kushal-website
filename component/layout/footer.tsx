const socials = [
  { label: "GitHub", href: "https://github.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Email", href: "mailto:ssafabin@gmail.com" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.03] bg-black/50">
      <div className="mx-auto max-w-[1100px] px-8 py-10">
        <div className="flex flex-col items-center gap-5">
          <div className="flex items-center gap-8">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] tracking-[0.2em] uppercase text-white/25 hover:text-accent transition-all duration-300"
              >
                {s.label}
              </a>
            ))}
          </div>
          <p className="text-[9px] tracking-[0.2em] uppercase text-white/10">
            &copy; {new Date().getFullYear()} Sarder Safa Bin Salam
          </p>
        </div>
      </div>
    </footer>
  );
}
