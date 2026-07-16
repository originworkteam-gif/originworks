const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We learn the brand's world — its menu, its floor, its customer — before we open a design file.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "One direction, developed with conviction, not three watered-down options.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Site, ads, and film produced together so every format speaks with the same voice.",
  },
  {
    number: "04",
    title: "Launch",
    description:
      "Shipped, measured, and handed off with everything you need to keep running it.",
  },
];

export default function Process() {
  return (
    <section id="process" className="relative px-6 md:px-12 py-24 md:py-32 z-10">
      <div className="max-w-7xl mx-auto">
        <p className="text-xs uppercase tracking-[0.25em] text-accent font-semibold mb-4">
          How we work
        </p>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-text-primary max-w-2xl mb-16">
          Four stages. One thread from first sketch to launch.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div
              key={step.number}
              className="group burgundy-glass rounded-2xl p-8 border border-border/70 hover:border-accent/40 transition-all"
            >
              <span className="text-xs text-accent font-mono mb-4 block">
                {step.number}
              </span>
              <h3 className="text-lg font-semibold mb-3 text-text-primary group-hover:text-accent transition-colors">
                {step.title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
