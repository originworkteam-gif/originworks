export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-20 relative z-10"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent/90 mb-8 animate-fade-in px-4 py-1.5 rounded-full border border-accent/20 bg-accent/10 backdrop-blur-md">
        Websites · Ad Creative · Film
      </p>
      <h1 className="text-[clamp(2.5rem,7vw,5.5rem)] font-semibold leading-[1.05] tracking-tight max-w-4xl animate-fade-in-up">
        We build the way
        <br />
        <em className="font-serif italic font-normal text-accent font-serif tracking-normal">
          brands
        </em>{" "}
        get remembered.
      </h1>
      <p className="mt-8 max-w-lg text-base md:text-lg text-text-secondary leading-relaxed animate-fade-in-up animate-delay-200">
        A studio for brands and restaurants that want their digital presence to
        feel as considered as everything else they make.
      </p>
      <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 animate-fade-in-up animate-delay-300">
        <a
          href="#contact"
          className="bg-accent text-bg font-semibold rounded-full px-8 py-3.5 text-sm hover:bg-accent-hover transition-all shadow-lg shadow-accent/20"
        >
          Tell us what you&apos;re building
        </a>
        <a
          href="#work"
          className="text-text-secondary hover:text-text-primary text-sm font-medium px-6 py-3.5 rounded-full border border-border hover:border-border-light transition-colors"
        >
          Selected Work ↓
        </a>
      </div>
    </section>
  );
}
