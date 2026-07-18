const points = [
  {
    title: "Actually a family business",
    body: "Started in 1998 and still run by the same family — not a franchise, not a call centre.",
  },
  {
    title: "Dual-control Polo Vivos",
    body: "Modern, well-maintained cars that set learners apart on test day.",
  },
  {
    title: "Patient, not pushy",
    body: "Instructors who build confidence at your pace, especially for nervous first-timers.",
  },
  {
    title: "We come to you",
    body: "Pick-up from home or work — no extra travel cost added on top.",
  },
];

export default function WhyUs() {
  return (
    <section className="bg-white py-16 sm:py-24 border-t border-asphalt/10">
      <div className="max-w-6xl mx-auto px-5">
        <div className="max-w-xl mb-12">
          <p className="font-mono text-route text-xs uppercase tracking-[0.25em] mb-3">Why Ken's</p>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl uppercase text-asphalt">
            Reputation, not just a page
          </h2>
          <p className="font-body text-asphalt/60 text-sm mt-4">
            Reviews for Ken's Driving School already exist on Facebook and Google — this site
            links out to them rather than cherry-picking quotes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
          {points.map((pt) => (
            <div key={pt.title} className="flex gap-4">
              <div className="w-2 h-2 rounded-full bg-signyellow mt-2 shrink-0" aria-hidden="true" />
              <div>
                <h3 className="font-display font-semibold text-asphalt uppercase text-sm tracking-wide">
                  {pt.title}
                </h3>
                <p className="font-body text-asphalt/70 text-sm mt-1">{pt.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
