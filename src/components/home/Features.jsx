const features = [
  {

    icon: (
      <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3zM9 12l2.2 2.2L15.5 10" />
    ),
    // title: 'Private by design',
    // text: 'Every person gets a long random link. Nobody can guess it or open someone else\'s page.',
    title: 'A card for everyone',
text: 'Every colleague, senior and friend has their own card. Search your name and open it in one tap.',
  },
  {
    icon: <path d="M4 5h16v11H8l-4 4V5zM8 9h8M8 12.5h5" />,
    // title: 'Your words, not a template',
    // text: 'Write a different note for every person. Their name and your message are the whole page.',
    title: 'Words from the heart',
text: 'Each note is written separately for that person, about the moments we really shared.',
  },
  {
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <circle cx="9" cy="10.5" r="1.8" />
        <path d="M3.5 17l5-4.5 4 3.5 3-2.5 5 4" />
      </>
    ),
    // title: 'The photo you share',
    // text: 'Upload the picture of the two of you. It appears as a keepsake polaroid on their page.',
    title: 'The photo we share',
text: 'Your note comes with our photo together, framed like a keepsake polaroid.',
  },
];

export default function Features() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="max-w-2xl">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand">Why it feels personal</p>
        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          Small details that make people smile
        </h2>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {features.map((f) => (
          <article key={f.title} className="group rounded-3xl border border-line bg-surface p-7 transition hover:-translate-y-1 hover:border-brand/50 hover:shadow-xl hover:shadow-brand/10">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand/10 text-brand">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {f.icon}
              </svg>
            </span>
            <h3 className="mt-5 text-xl font-bold">{f.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{f.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
