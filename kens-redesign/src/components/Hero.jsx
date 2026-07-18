import { business } from "../data";

export default function Hero() {
  return (
    <section id="top" className="relative bg-asphalt text-concrete overflow-hidden">
      {/* lane-marking motif */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-3 opacity-70"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, #F5B700 0px, #F5B700 42px, transparent 42px, transparent 78px)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-5 pt-16 pb-20 sm:pt-24 sm:pb-28 text-center">
        <p className="font-mono text-signyellow text-xs sm:text-sm tracking-[0.25em] uppercase mb-5">
          Family-run since {business.founded} · Alberton &amp; Johannesburg
        </p>

        <h1 className="font-display font-semibold uppercase leading-[0.95] text-4xl sm:text-6xl md:text-7xl">
          Learn to drive
          <br />
          <span className="text-signyellow">without the stress.</span>
        </h1>

        <p className="font-body text-concrete2 max-w-xl mx-auto mt-6 text-base sm:text-lg">
          Patient instructors, dual-control cars, and a pick-up service that comes to you.
          Twenty-seven years of getting Johannesburg drivers road-ready — no unnecessary cost.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-9">
          <a
            href={business.whatsappHref}
            className="w-full sm:w-auto text-center bg-signyellow text-asphalt font-body font-semibold px-6 py-3 rounded-sm hover:bg-white transition-colors"
          >
            WhatsApp {business.whatsappDisplay}
          </a>
          <a
            href="#pricing"
            className="w-full sm:w-auto text-center border border-concrete2/40 text-concrete font-body font-semibold px-6 py-3 rounded-sm hover:border-signyellow hover:text-signyellow transition-colors"
          >
            See pricing
          </a>
        </div>
      </div>
    </section>
  );
}
