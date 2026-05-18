import content from "../content.json";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-100 text-neutral-800">
      <section className="max-w-3xl mx-auto px-6 pt-20 pb-12 text-center">
        <div className="text-6xl mb-6" aria-hidden>
          {content.emoji}
        </div>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-4 text-amber-900">
          {content.heading}
        </h1>
        <p className="text-lg md:text-xl text-neutral-700 max-w-xl mx-auto">
          {content.subheading}
        </p>
      </section>

      <section className="max-w-4xl mx-auto px-6 pb-16">
        <div className="grid gap-4 md:grid-cols-3">
          {content.facts.map((fact) => (
            <article
              key={fact.title}
              className="rounded-2xl bg-white/70 backdrop-blur p-6 shadow-sm border border-amber-100"
            >
              <h2 className="text-lg font-semibold text-amber-900 mb-2">
                {fact.title}
              </h2>
              <p className="text-sm text-neutral-700 leading-relaxed">
                {fact.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <footer className="text-center pb-10 text-sm text-amber-900/70">
        {content.footer}
      </footer>
    </main>
  );
}
