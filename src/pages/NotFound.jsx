import { Link } from 'react-router-dom';
import { btnPrimary } from '../lib/ui.js';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="font-display text-4xl font-bold">Page not found</h1>
      <p className="mt-3 text-muted">The address may be mistyped, or the page has moved.</p>
      <Link to="/" className={`${btnPrimary} mt-8`}>Go to home</Link>
    </section>
  );
}
