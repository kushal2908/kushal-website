import Link from "next/link";
import LetterAnimation from "@/component/ui/letter-animation";

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-8">
      <LetterAnimation
        text="404"
        className="text-[clamp(5rem,20vw,12rem)] font-bold leading-[0.8] tracking-tighter text-white/[0.04]"
        variant="rotate"
      />
      <p className="mt-6 text-sm text-white/25 tracking-wide">
        This page does not exist.
      </p>
      <Link
        href="/"
        className="relative inline-flex mt-10 border border-white/10 rounded-full px-8 py-3 text-sm font-medium text-white/40 tracking-wide transition-all duration-300 hover:border-accent/30 hover:text-accent"
      >
        Go Home
      </Link>
    </div>
  );
}
