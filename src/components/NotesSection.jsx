import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { cards, featuredCount } from '../data/cards.js';

function NoteCard({ card }) {
  return (
    <Link
      to={`/note/${card.id}`}
      className="group flex flex-col items-center rounded-3xl border border-line bg-surface p-6 text-center shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-brand/60 hover:shadow-xl hover:shadow-brand/20"
    >
      <span className="rounded-full bg-brand-gradient p-1">
        <img
          src={card.photo}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-28 w-28 rounded-full border-4 border-surface object-cover object-top sm:h-32 sm:w-32"
        />
      </span>
      <h3 className="mt-4 font-display text-xl font-extrabold tracking-tight">{card.name}</h3>
      <p className="mt-1 min-h-[1.25rem] text-sm font-semibold text-brand">{card.role}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm font-semibold text-muted transition group-hover:border-brand/60 group-hover:text-ink">
        Open your note <span aria-hidden="true">&#10024;</span>
      </span>
    </Link>
  );
}

// Home: shows the first few cards plus search. /notes (all) shows everybody.
export default function NotesSection({ all = false }) {
  const [q, setQ] = useState('');
  const query = q.trim().toLowerCase();

  const list = useMemo(() => {
    if (query) return cards.filter((c) => `${c.name} ${c.role}`.toLowerCase().includes(query));
    return all ? cards : cards.slice(0, featuredCount);
  }, [query, all]);

  return (
    <section id="notes" className="scroll-mt-20 border-t border-line py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand">Thank-you notes</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            A note for <span className="text-brand-gradient">every one of you.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">Find your card and tap it to open your personal note.</p>
        </div>

        <div className="relative mx-auto mt-8 max-w-md">
          <svg className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" />
          </svg>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search your name, e.g. Nilesh"
            aria-label="Search by name"
            className="w-full rounded-full border border-line bg-surface py-3.5 pl-11 pr-11 text-base outline-none transition placeholder:text-muted focus:border-brand"
          />
          {q && (
            <button type="button" onClick={() => setQ('')} aria-label="Clear search" className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-muted hover:text-ink">
              &times;
            </button>
          )}
        </div>

        {query && (
          <p className="mt-4 text-center text-sm text-muted" aria-live="polite">
            {list.length ? `${list.length} ${list.length === 1 ? 'note' : 'notes'} found` : `No one found for "${q.trim()}". Try another spelling.`}
          </p>
        )}

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((c) => <NoteCard key={c.id} card={c} />)}
        </div>

        {!all && !query && cards.length > featuredCount && (
          <div className="mt-10 text-center">
            <Link to="/notes" className="inline-flex items-center rounded-full bg-brand-gradient px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-brand/40 transition hover:-translate-y-0.5">
              See more notes ({cards.length - featuredCount}+) &rarr;
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
