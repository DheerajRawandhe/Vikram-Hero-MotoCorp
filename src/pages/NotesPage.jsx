import { Link } from 'react-router-dom';
import NotesSection from '../components/NotesSection.jsx';

export default function NotesPage() {
  return (
    <div>
      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        <Link to="/" className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold hover:border-brand/60">
          <span aria-hidden="true">&larr;</span> Back to home
        </Link>
      </div>
      <NotesSection all />
    </div>
  );
}
