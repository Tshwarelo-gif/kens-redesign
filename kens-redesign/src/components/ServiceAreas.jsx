import { regions, business } from "../data";

export default function ServiceAreas() {
  return (
    <section id="areas" className="bg-concrete py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center max-w-xl mx-auto mb-4">
          <p className="font-mono text-route text-xs uppercase tracking-[0.25em] mb-3">Coverage</p>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl uppercase text-asphalt">
            One school. Every corner of Joburg.
          </h2>
        </div>
        <p className="text-center font-body text-asphalt/60 text-sm max-w-md mx-auto mb-12">
          Based in Alberton, on the road across all four regions. Don't see your suburb? It's
          probably still covered — ask us.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {regions.map((r) => (
            <div key={r.name} className="bg-white rounded-md border border-asphalt/10 p-5">
              <h3 className="font-display font-semibold uppercase text-route text-sm tracking-wide mb-3 pb-2 border-b border-asphalt/10">
                {r.name}
              </h3>
              <ul className="font-body text-sm text-asphalt/80 space-y-1.5">
                {r.suburbs.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href={business.whatsappHref}
            className="inline-block bg-asphalt text-signyellow font-body font-semibold text-sm px-6 py-3 rounded-sm hover:bg-asphalt2 transition-colors"
          >
            Check your area on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
