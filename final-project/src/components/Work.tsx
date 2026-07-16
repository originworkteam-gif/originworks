import Image from "next/image";

const projects = [
  {
    id: "brasserie",
    image: "/images/project-1.jpg",
    tag: "Website · 2026",
    title: "A digital dining room",
    client: "Brasserie Noir",
  },
  {
    id: "amaranth",
    image: "/images/project-2.jpg",
    tag: "Film · 2025",
    title: "Launch film for a fragrance house",
    client: "Amaranth & Co.",
  },
  {
    id: "forge",
    image: "/images/project-3.jpg",
    tag: "Ad Creative · 2025",
    title: "Performance-first ad system",
    client: "Forge Athletics",
  },
  {
    id: "saltstone",
    image: "/images/project-4.jpg",
    tag: "Website · 2024",
    title: "A menu you can taste before you order",
    client: "Salt & Stone",
  },
];

export default function Work() {
  return (
    <section id="work" className="relative px-6 md:px-12 py-24 md:py-32 z-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-16">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-accent font-semibold mb-4">
              Selected work
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-text-primary">
              Case studies
            </h2>
          </div>
          <p className="text-sm text-text-muted hidden md:block font-mono">
            <span>04</span> projects
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {projects.map((project) => (
            <div key={project.id} className="group cursor-pointer">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-5 bg-bg-card border border-border/60 group-hover:border-accent/40 transition-all">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-accent/90 mb-1.5 font-mono">
                  {project.tag}
                </p>
                <h3 className="text-lg font-semibold text-text-primary group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-text-secondary mt-1">
                  {project.client}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
