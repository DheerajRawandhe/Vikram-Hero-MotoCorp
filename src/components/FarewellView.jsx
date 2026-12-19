import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle.jsx';
import Logo, { LogoMark } from './Logo.jsx';
import { HeroLogo } from './Navbar.jsx';
import { burstConfetti } from '../lib/confetti.js';

const stars = Array.from({ length: 26 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  top: `${(i * 53) % 100}%`,
  size: 2 + (i % 3),
  delay: `${(i % 7) * 0.45}s`,
}));

function Background() {
  return (
    <>
      <div className="aurora"><i /></div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 hidden dark:block">
        {stars.map((s, i) => (
          <span
            key={i}
            className="absolute animate-twinkle rounded-full bg-white"
            style={{ left: s.left, top: s.top, width: s.size, height: s.size, animationDelay: s.delay }}
          />
        ))}
      </div>
    </>
  );
}

// Step 1: a closed envelope. Opening it is the little moment of surprise.
function Envelope({ first, onOpen }) {
  return (
    <div className="relative z-10 mx-auto flex min-h-[calc(100vh-5rem)] max-w-md flex-col items-center justify-center px-6 text-center">
      <div className="relative animate-float">
        <svg width="190" height="150" viewBox="0 0 190 150" fill="none" aria-hidden="true" className="drop-shadow-2xl">
          <defs>
            <linearGradient id="env" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#7c5cff" />
              <stop offset="1" stopColor="#d24bf0" />
            </linearGradient>
          </defs>
          <rect x="6" y="22" width="178" height="120" rx="16" fill="url(#env)" />
          <path d="M6 40l89 60 89-60" stroke="rgba(255,255,255,.55)" strokeWidth="3" strokeLinejoin="round" />
          <path d="M6 138l66-56M184 138l-66-56" stroke="rgba(255,255,255,.28)" strokeWidth="3" strokeLinecap="round" />
          <circle cx="95" cy="92" r="17" fill="#ffc15a" />
          <path d="M95 101c-6-4-9-7-9-11a4.6 4.6 0 0 1 9-1.5 4.6 4.6 0 0 1 9 1.5c0 4-3 7-9 11z" fill="#fff" />
        </svg>
      </div>

      <p className="mt-9 animate-rise text-sm font-bold uppercase tracking-[0.18em] text-brand">A note for you</p>
      <h1 className="mt-3 animate-rise font-display text-3xl font-extrabold leading-tight tracking-tight [animation-delay:.1s] sm:text-5xl">
        {first}, this one is <span className="text-brand-gradient">just for you.</span>
      </h1>
      <p className="mt-4 animate-rise text-muted [animation-delay:.2s]">
        Vikram wrote a few words and picked a photo for you.
      </p>
      <button
        type="button"
        onClick={onOpen}
        autoFocus
        className="mt-9 animate-rise rounded-full bg-brand-gradient px-9 py-4 text-base font-bold text-white shadow-xl shadow-brand/40 transition [animation-delay:.3s] hover:-translate-y-0.5 active:translate-y-0"
      >
        Open your note
      </button>
    </div>
  );
}

// The page a recipient sees. It only receives plain data, so the same
// component works for real links (/farewell/:token) and the /sample page.
export default function FarewellView({ name, message, photo, senderName, signOff = 'Best regards,', company = '' }) {
  const first = name;
  const [ratio, setRatio] = useState(0.85);
  const paragraphs = message.split(/\n+/).filter(Boolean);
  const [opened, setOpened] = useState(false);

  function open() {
    setOpened(true);
    window.scrollTo(0, 0);
    burstConfetti();
  }

  // Browser tab title follows the step
  useEffect(() => {
    document.title = opened ? `For ${first}` : `A note for ${first}`;
  }, [opened, first]);

  // One reveal sequence: photo develops, then the note follows line by line.
  const delay = (i) => ({ animationDelay: `${0.5 + i * 0.4}s` });

  return (
    <div className="relative isolate flex min-h-screen flex-col overflow-hidden">
      <Background />

      <header className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link to="/" className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3.5 py-2 text-sm font-semibold backdrop-blur hover:border-brand/60" aria-label="Back to home">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 11l9-8 9 8" /><path d="M5 10v10h5v-6h4v6h5V10" /></svg>
          <span className="hidden sm:inline">Back to home</span>
        </Link>
        <div className="flex items-center gap-3"><HeroLogo className="h-7" /><ThemeToggle /></div>
      </header>

      {!opened ? (
        <Envelope first={first} onOpen={open} />
      ) : (
        <>
          <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pb-10 pt-2 sm:px-6">
            <div className="animate-rise text-center" style={delay(-1)}>
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-4 py-1.5 text-sm font-semibold text-muted">
                <span className="text-accent" aria-hidden="true">&#10022;</span>
                {company ? `Farewell · ${company}` : 'A farewell note'}
              </p>
              <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight sm:text-6xl">
                Thank you, <span className="text-brand-gradient">{first}.</span>
              </h1>
            </div>

            <div className="mt-10 grid items-center gap-10 lg:mt-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
              {/* Polaroid */}
              <figure className="relative mx-auto w-full max-w-sm -rotate-2 animate-rise lg:max-w-md" style={delay(0)}>
                <span aria-hidden="true" className="absolute -top-3 left-1/2 z-10 h-7 w-24 -translate-x-1/2 rotate-2 rounded-sm bg-amber-200/80 shadow-sm" />
                <div className="rounded-sm border border-line bg-white p-3 pb-5 shadow-2xl shadow-black/30 sm:p-4 sm:pb-6">
                  <div className="mx-auto max-h-[62vh] overflow-hidden" style={{ aspectRatio: ratio }}>
                    <img
                      src={photo}
                      alt={`${first} with ${senderName}`}
                      onLoad={(e) => setRatio(Math.min(1.4, Math.max(0.7, e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)))}
                      className="h-full w-full animate-develop object-cover object-[50%_20%]"
                      style={{ animationDelay: '0.7s' }}
                    />
                  </div>
                  <figcaption className="mt-4 text-center font-script text-2xl font-bold text-[#2a2540] sm:text-3xl">
                    {first}
                  </figcaption>
                </div>
              </figure>

              {/* Letter */}
              <article className="relative rounded-3xl border border-line bg-surface/90 p-7 shadow-xl shadow-brand/10 backdrop-blur sm:p-10">
                <span aria-hidden="true" className="absolute -top-5 right-8 grid h-10 w-10 place-items-center rounded-full bg-brand-gradient text-lg text-white shadow-lg">&#9829;</span>
                <h2 className="animate-rise font-serif text-3xl font-semibold leading-tight sm:text-4xl" style={delay(1)}>
                  Dear {first},
                </h2>

                <div className="mt-5 space-y-4 font-serif text-lg leading-[1.8] sm:text-xl">
                  {paragraphs.map((p, i) => (
                    <p key={i} className="animate-rise" style={delay(i + 2)}>{p}</p>
                  ))}
                </div>

                <div className="mt-8 animate-rise" style={delay(paragraphs.length + 2)}>
                  <p className="font-serif text-lg italic text-muted">{signOff}</p>
                  <p className="font-script text-4xl font-bold text-brand sm:text-5xl">{senderName}</p>
                </div>
              </article>
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-3 text-center">
              <Link to="/#notes" className="rounded-full border border-line bg-surface px-6 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-brand/60">
                More notes
              </Link>
              <Link to="/" className="rounded-full border border-line bg-surface px-6 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-brand/60">
                &larr; Back to home
              </Link>
              <button
                type="button"
                onClick={() => burstConfetti({ count: 110 })}
                className="rounded-full border border-line bg-surface px-6 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-brand/60"
              >
                &#127881; Celebrate
              </button>
            </div>
          </main>

          <footer className="relative z-10 flex items-center justify-center gap-2 pb-8 text-sm text-muted">
            <LogoMark size={18} /> Made only for you
          </footer>
        </>
      )}
    </div>
  );
}
