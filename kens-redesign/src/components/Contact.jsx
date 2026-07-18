import { business } from "../data";

export default function Contact() {
  return (
    <section id="contact" className="bg-asphalt py-16 sm:py-24 relative overflow-hidden">
      <div
        className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-3 opacity-50"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, #F5B700 0px, #F5B700 42px, transparent 42px, transparent 78px)",
        }}
        aria-hidden="true"
      />
      <div className="relative max-w-2xl mx-auto px-5 text-center">
        <p className="font-mono text-signyellow text-xs uppercase tracking-[0.25em] mb-3">Ready when you are</p>
        <h2 className="font-display font-semibold text-3xl sm:text-4xl uppercase text-concrete">
          Book your first lesson
        </h2>
        <p className="font-body text-concrete2/70 text-sm mt-4">
          One number, one team, no confusion about who's picking up the phone.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
          <a
            href={business.whatsappHref}
            className="w-full sm:w-auto text-center bg-signyellow text-asphalt font-body font-semibold px-6 py-3 rounded-sm hover:bg-white transition-colors"
          >
            WhatsApp {business.whatsappDisplay}
          </a>
          <a
            href={business.phoneHref}
            className="w-full sm:w-auto text-center border border-concrete2/40 text-concrete font-body font-semibold px-6 py-3 rounded-sm hover:border-signyellow hover:text-signyellow transition-colors"
          >
            Call {business.phoneDisplay}
          </a>
        </div>

        <div className="font-body text-concrete2/60 text-sm mt-8 space-y-1">
          <p>{business.email}</p>
          <p>{business.address}</p>
          <p>{business.hours}</p>
        </div>
      </div>
    </section>
  );
}
