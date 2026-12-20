import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';
import { HeroLogo } from './Navbar.jsx';
import { site } from '../data/site.js';

const icons = {
  linkedin: <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11.5H3zM10 9.75h3.8v1.6h.06c.53-1 1.84-2.05 3.78-2.05 4.04 0 4.79 2.66 4.79 6.1v5.85h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75v5.29h-4z" fill="currentColor" stroke="none" />,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M3.5 7l8.5 6 8.5-6" /></>,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
};

function Social({ href, label, icon }) {
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel="noreferrer"
      aria-label={label}
      title={label}
      className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface text-muted transition hover:-translate-y-0.5 hover:border-brand/60 hover:text-brand"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {icons[icon]}
      </svg>
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3"><HeroLogo className="h-8" /><span className="h-6 w-px bg-line" /><Logo /></div>
          <p className="mt-3 max-w-xs text-sm text-muted">
           Six years of memories at {site.company}, and a heartfelt thank you to everyone who made them special.
          </p>
        </div>

        <nav className="flex flex-col gap-2 text-sm font-medium" aria-label="Footer">
          <span className="text-xs font-bold uppercase tracking-widest text-ink">Explore</span>
          <Link to="/" className="text-muted hover:text-ink">Home</Link>
          <Link to="/#gallery" className="text-muted hover:text-ink">Memories</Link>
          <Link to="/#notes" className="text-muted hover:text-ink">Thank-you notes</Link>
        </nav>

        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-ink">Let&rsquo;s stay connected</span>
          <div className="mt-3 flex gap-3">
            <Social href={site.linkedin} label="LinkedIn" icon="linkedin" />
            <Social href={site.instagram} label="Instagram" icon="instagram" />
            <Social href={`mailto:${site.email}`} label="Email me" icon="mail" />
            <Social href={`tel:${site.phone.replace(/\s/g, '')}`} label="Call me" icon="phone" />
          </div>
          <p className="mt-3 text-sm text-muted">{site.email}</p>
        </div>
      </div>

      {/* <p className="border-t border-line py-5 text-center text-sm text-muted">
        &copy; {new Date().getFullYear()} {site.sender} &middot; Made with <span className="text-brand">&#9829;</span>
      </p> */}


            {/* <p className="border-t border-line py-5 text-center text-sm text-muted">
        &copy; {new Date().getFullYear()} {site.sender} &middot; Made with <span className="text-brand">&#9829;</span> by{' '}
        <a
          href={site.developer.url}
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-ink underline-offset-4 transition hover:text-brand hover:underline"
        >
          {site.developer.name}
        </a>
      </p> */}



            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2 border-t border-line px-4 py-5 text-sm text-muted">
        <span>
          &copy; {new Date().getFullYear()} {site.sender} &middot; Made with <span className="text-brand">&#9829;</span> by
        </span>
        <a
          href={site.developer.url}
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-ink underline-offset-4 transition hover:text-brand hover:underline"
        >
          {site.developer.name}
        </a>
        <a
          href={site.developer.instagram}
          target="_blank"
          rel="noreferrer"
          aria-label={`Contact ${site.developer.name} on Instagram`}
          title="Contact on Instagram"
          className="grid h-8 w-8 place-items-center rounded-full border border-line text-muted transition hover:-translate-y-0.5 hover:border-brand/60 hover:text-brand"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {icons.instagram}
          </svg>
        </a>
      </div>

      
    </footer>
  );
}
