// const steps = [
//   { title: 'Add the person', text: 'Enter their name and email, write your note and upload the photo you share.' },
//   { title: 'Get their private link', text: 'A unique link is created for each person. It cannot be guessed from anyone else\'s.' },
//   { title: 'Send it by email', text: 'Email one person, or everyone who has not received theirs yet, from the dashboard.' },
//   { title: 'They open their page', text: 'Their name, your note and your photo together. Nothing else is shown.' },
// ];


const steps = [
  { title: 'Find your card', text: 'Look for your name in the Notes section, or type it in the search box.' },
  { title: 'Tap to open', text: 'Tap your card, then press "Open your note" on the envelope.' },
  { title: 'Read your note', text: 'See your name, my message and the photo we share together.' },
  { title: 'Stay in touch', text: 'Use the links in the footer to connect on LinkedIn, Instagram or email.' },
];


export default function HowItWorks() {
  return (
    <section className="border-y border-line bg-surface/60">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand">How it works</p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          From your list to their inbox in four steps
        </h2>

        <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, i) => (
            <li key={step.title} className="relative">
              {i < steps.length - 1 && (
                <span aria-hidden="true" className="absolute left-14 right-[-1.5rem] top-6 hidden border-t border-dashed border-line lg:block" />
              )}
              <span className="relative grid h-12 w-12 place-items-center rounded-full bg-brand-gradient font-display text-lg font-extrabold text-white shadow-lg shadow-brand/30">
                {i + 1}
              </span>
              <h3 className="mt-5 text-lg font-bold">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
