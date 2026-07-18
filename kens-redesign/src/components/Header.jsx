import { business } from "../data";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-asphalt text-concrete border-b-4 border-signyellow">
      <div className="max-w-6xl mx-auto px-5 py-3 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <span className="font-display font-semibold tracking-wide text-lg sm:text-xl uppercase">
            Ken's <span className="text-signyellow">Driving School</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7 font-body text-sm uppercase tracking-wide">
          <a href="#pricing" className="hover:text-signyellow transition-colors">Pricing</a>
          <a href="#areas" className="hover:text-signyellow transition-colors">Areas</a>
          <a href="#process" className="hover:text-signyellow transition-colors">The Process</a>
          <a href="#contact" className="hover:text-signyellow transition-colors">Contact</a>
        </nav>

        <a
          href={business.phoneHref}
          className="inline-flex items-center gap-2 bg-signyellow text-asphalt font-mono font-semibold text-sm px-3 py-2 rounded-sm hover:bg-white transition-colors"
        >
          {business.phoneDisplay}
        </a>
      </div>
    </header>
  );
}
