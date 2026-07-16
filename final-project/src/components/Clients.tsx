const clients = ["Cinder & Wire", "Sable Media", "Anvil & Loom", "Obsidian Studio"];

export default function Clients() {
  return (
    <section
      id="clients"
      className="relative px-6 md:px-12 py-20 border-t border-b border-border/80 z-10 bg-bg-card/30 backdrop-blur-md"
    >
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-8 md:gap-16">
        {clients.map((client) => (
          <span
            key={client}
            className="text-sm md:text-base text-text-secondary font-medium tracking-widest uppercase hover:text-accent transition-colors cursor-default"
          >
            {client}
          </span>
        ))}
      </div>
    </section>
  );
}
