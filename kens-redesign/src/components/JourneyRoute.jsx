import { journey } from "../data";

export default function JourneyRoute() {
  return (
    <section id="process" className="bg-concrete py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center max-w-xl mx-auto mb-14">
          <p className="font-mono text-route text-xs uppercase tracking-[0.25em] mb-3">The route</p>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl uppercase text-asphalt">
            Four stops to your licence
          </h2>
        </div>

        {/* the road */}
        <div className="relative">
          <div
            className="hidden sm:block absolute top-8 left-0 right-0 h-2 bg-asphalt rounded-full"
            aria-hidden="true"
          />
          <div
            className="hidden sm:block absolute top-[34px] left-0 right-0 h-[3px]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to right, #F5B700 0px, #F5B700 28px, transparent 28px, transparent 52px)",
            }}
            aria-hidden="true"
          />

          <ol className="relative grid grid-cols-1 sm:grid-cols-4 gap-8 sm:gap-4">
            {journey.map((j) => (
              <li key={j.step} className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-asphalt border-4 border-signyellow flex items-center justify-center font-display font-semibold text-xl text-signyellow z-10">
                  {j.step}
                </div>
                <p className="font-body font-semibold text-asphalt mt-4">{j.label}</p>
                <p className="font-body text-sm text-asphalt/60 mt-1 max-w-[16ch]">{j.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
