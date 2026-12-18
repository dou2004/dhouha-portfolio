export default function Section({ id, title, description, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <header className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2
              id={`${id}-title`}
              className="font-display text-3xl font-bold tracking-tight sm:text-4xl"
            >
              {title}
            </h2>
            {description && <p className="mt-3 max-w-sm text-muted">{description}</p>}
          </div>
        </header>
        <div className="lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}
