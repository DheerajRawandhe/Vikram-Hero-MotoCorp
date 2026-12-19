// import { Link } from 'react-router-dom';
// import { btnSecondary } from '../../lib/ui.js';

// export default function FinalCta() {
//   return (
//     <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
//       <div className="relative isolate overflow-hidden rounded-[2rem] bg-brand-gradient px-6 py-14 text-center text-white sm:px-12 sm:py-20">
//         <div aria-hidden="true" className="absolute -left-10 -top-16 h-56 w-56 rounded-full bg-white/15 blur-2xl" />
//         <div aria-hidden="true" className="absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-amber-300/30 blur-3xl" />
//         <h2 className="relative mx-auto max-w-2xl font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
//           Some goodbyes deserve more than a group message.
//         </h2>
//         <p className="relative mx-auto mt-4 max-w-lg text-lg text-white/85">
//           Make it personal. It takes about a minute for each person.
//         </p>
//         <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
//           <Link
//             to="/#notes"
//             className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#2b1a8f] shadow-xl transition hover:-translate-y-0.5"
//           >
//             Read the notes
//           </Link>
//           <Link
//             to="/#gallery"
//             className={`${btnSecondary} !border-white/40 !bg-white/10 !text-white hover:!bg-white/20`}
//           >
//             Watch the memories
//           </Link>
//         </div>
//       </div>
//     </section>
//   );
// }


import { Link } from 'react-router-dom';
import { btnSecondary } from '../../lib/ui.js';

export default function FinalCta() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-brand-gradient px-6 py-14 text-center text-white sm:px-12 sm:py-20">
        <div aria-hidden="true" className="absolute -left-10 -top-16 h-56 w-56 rounded-full bg-white/15 blur-2xl" />
        <div aria-hidden="true" className="absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-amber-300/30 blur-3xl" />
        <h2 className="relative mx-auto max-w-2xl font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
          Five years. One heartfelt thank you.
        </h2>
        <p className="relative mx-auto mt-4 max-w-lg text-lg text-white/85">
          Thank you for every lesson, every laugh and every journey together.
        </p>
        <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/#notes"
            className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#2b1a8f] shadow-xl transition hover:-translate-y-0.5"
          >
            Read the notes
          </Link>
          <Link
            to="/#gallery"
            className={`${btnSecondary} !border-white/40 !bg-white/10 !text-white hover:!bg-white/20`}
          >
            Watch the memories
          </Link>
        </div>
      </div>
    </section>
  );
}