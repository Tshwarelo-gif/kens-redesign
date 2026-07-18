const stats = [
  { value: "27 yrs", label: "Family owned, since 1998" },
  { value: "Code 8 / 10 / 14", label: "Light, medium, heavy vehicles" },
  { value: "We come to you", label: "Pick-up from home or work" },
  { value: "4 regions", label: "North, South, East & West Joburg" },
];

export default function TrustBar() {
  return (
    <section className="bg-concrete2 border-y border-asphalt/10">
      <div className="max-w-6xl mx-auto px-5 py-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
        {stats.map((s) => (
          <div key={s.label} className="text-center sm:text-left">
            <p className="font-display font-semibold text-2xl sm:text-3xl text-asphalt">{s.value}</p>
            <p className="font-body text-xs sm:text-sm text-asphalt/60 mt-1">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
