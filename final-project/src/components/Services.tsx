const services = [
  {
    number: "01",
    title: "Websites",
    description:
      "Custom-built sites for brands and restaurants — designed, animated, and engineered to load fast and hold attention.",
  },
  {
    number: "02",
    title: "Ad Creative",
    description:
      "Static and motion creative for paid social and display, built in systems so testing new variants is fast.",
  },
  {
    number: "03",
    title: "Video",
    description:
      "Brand films, product spots, and social-first video — shot, edited, and scored in-house.",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative px-6 md:px-12 py-24 md:py-32 z-10">
      <div className="max-w-7xl mx-auto">
        <p className="text-xs uppercase tracking-[0.25em] text-accent font-semibold mb-4">
          What we make
        </p>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-text-primary mb-16 max-w-2xl">
          Crafted digital touchpoints built for high consideration.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="group burgundy-glass rounded-2xl p-8 md:p-10 border border-border/80 hover:border-accent/50 transition-all duration-300 hover:-translate-y-1"
            >
              <span className="text-xs font-mono text-accent/80 block mb-6">
                {service.number}
              </span>
              <h3 className="text-xl font-semibold mb-4 text-text-primary group-hover:text-accent transition-colors">
                {service.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
