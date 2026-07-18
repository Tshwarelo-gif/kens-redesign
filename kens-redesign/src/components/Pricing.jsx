import { pricing, business } from "../data";

export default function Pricing() {
  return (
    <section id="pricing" className="bg-asphalt py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center max-w-xl mx-auto mb-4">
          <p className="font-mono text-signyellow text-xs uppercase tracking-[0.25em] mb-3">Pricing</p>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl uppercase text-concrete">
            No forms. Just the price.
          </h2>
        </div>
        <p className="text-center font-body text-concrete2/70 text-sm max-w-md mx-auto mb-12">
          Sample layout — rates below are illustrative and will be confirmed with
          {" "}{business.name} before launch.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {pricing.map((tier) => (
            <div
              key={tier.tier}
              className={`rounded-md p-6 flex flex-col ${
                tier.featured
                  ? "bg-signyellow text-asphalt ring-4 ring-signyellow/30"
                  : "bg-asphalt2 text-concrete"
              }`}
            >
              {tier.featured && (
                <span className="font-mono text-[11px] uppercase tracking-wide mb-2 font-semibold">
                  Most popular
                </span>
              )}
              <h3 className="font-display font-semibold text-lg uppercase">{tier.tier}</h3>
              <p className="font-mono font-semibold text-3xl mt-4">{tier.price}</p>
              <p className={`font-body text-xs mt-1 ${tier.featured ? "text-asphalt/70" : "text-concrete2/60"}`}>
                {tier.unit}
              </p>
              <ul className="font-body text-sm mt-5 space-y-2 flex-1">
                {tier.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span aria-hidden="true">—</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href={business.whatsappHref}
                className={`mt-6 text-center font-body font-semibold text-sm px-4 py-2.5 rounded-sm transition-colors ${
                  tier.featured
                    ? "bg-asphalt text-signyellow hover:bg-asphalt2"
                    : "bg-signyellow text-asphalt hover:bg-white"
                }`}
              >
                Book this
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
