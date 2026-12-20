// import { Link } from 'react-router-dom';
// import { demoPhoto } from '../../lib/demoPhoto.js';
// import { site } from '../../data/site.js';
// import { btnPrimary, btnSecondary } from '../../lib/ui.js';

// const perks = ['Private link for each person', 'Works on every phone', 'Light & dark mode'];

// export default function Hero() {
//   return (
//     <section className="relative isolate overflow-hidden">
//       <div className="aurora"><i /></div>
//       <div className="grid-fade absolute inset-0 -z-0" aria-hidden="true" />

//       <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-14 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-28">
//         <div>
//           <p className="inline-flex animate-rise items-center gap-2 rounded-full border border-line bg-surface/80 px-4 py-1.5 text-sm font-semibold text-muted">
//             <span className="h-2 w-2 rounded-full bg-accent" />
//             Personal farewell pages
//           </p>

//           <h1 className="mt-6 animate-rise font-display text-[2.6rem] font-extrabold leading-[1.04] tracking-tight [animation-delay:.08s] sm:text-6xl lg:text-[4.1rem]">
//             Say goodbye the way they&apos;ll{' '}
//             <span className="text-brand-gradient">remember.</span>
//           </h1>

//           <p className="mt-6 max-w-xl animate-rise text-lg leading-relaxed text-muted [animation-delay:.16s]">
//             One private link for every colleague, senior or friend. They open it and
//             see their own name, your heartfelt note and a photo of the two of you.
//           </p>

//           <div className="mt-9 flex animate-rise flex-col gap-3 [animation-delay:.24s] sm:flex-row">
//             <Link to="/#notes" className={btnPrimary}>Read the notes</Link>
//             <Link to="/#gallery" className={btnSecondary}>Watch the memories</Link>
//           </div>

//           <ul className="mt-9 flex animate-rise flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-muted [animation-delay:.32s]">
//             {perks.map((p) => (
//               <li key={p} className="flex items-center gap-2">
//                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgb(var(--brand))" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
//                   <path d="M5 12.5l4.5 4.5L19 7.5" />
//                 </svg>
//                 {p}
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Product preview */}
//         <div className="relative mx-auto w-full max-w-sm sm:max-w-md">
//           <div className="rotate-2 rounded-3xl border border-line bg-surface p-3.5 shadow-2xl shadow-brand/20 sm:p-4">
//             <div className="overflow-hidden rounded-2xl">
//               <img
//                 src={site.heroPhoto}
//                 alt={`${site.sender}`}
//                 onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = demoPhoto(0); }}
//                 className="aspect-[4/5] w-full object-cover object-[50%_15%]"
//               />
//             </div>
//             <div className="px-2 pb-2 pt-5">
//               <p className="font-serif leading-relaxed text-muted">
//                 Thank you for every chai break and every late-night fix. I will miss
//                 sitting next to you.
//               </p>
//               <p className="mt-3 font-script text-3xl text-brand">Vikram</p>
//             </div>
//           </div>
//           <p className="mt-10 text-center text-sm text-muted">Same page, a different person each time.</p>
//         </div>
//       </div>
//     </section>
//   );
// }


import { Link } from 'react-router-dom';
import { demoPhoto } from '../../lib/demoPhoto.js';
import { site } from '../../data/site.js';
import { btnPrimary, btnSecondary } from '../../lib/ui.js';

const perks = ['A personal note for everyone', 'Works on every phone', 'Light & dark mode'];

export default function Hero() {
  return (
    // On desktop the whole hero fits in one screen (screen height minus the 4rem navbar)
    <section className="relative isolate overflow-hidden lg:flex lg:min-h-[calc(100svh-4rem)] lg:items-center">
      <div className="aurora"><i /></div>
      <div className="grid-fade absolute inset-0 -z-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-8 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-6">
        <div>
          <p className="inline-flex animate-rise items-center gap-2 rounded-full border border-line bg-surface/80 px-4 py-1.5 text-sm font-semibold text-muted">
            <span className="h-2 w-2 rounded-full bg-accent" />
            Farewell &middot; {site.company}
          </p>

          {/* <h1 className="mt-4 animate-rise font-display text-[2.4rem] font-extrabold leading-[1.05] tracking-tight [animation-delay:.08s] sm:text-5xl lg:text-[3.6rem]">
            Say goodbye the way they&apos;ll{' '}
            <span className="text-brand-gradient">remember.</span>
          </h1>
           */}

          {/* <h1 className="mt-4 animate-rise font-display text-[2.4rem] font-extrabold leading-[1.05] tracking-tight [animation-delay:.08s] sm:text-5xl lg:text-[3.6rem]">
            A Ride I’ll Cherish Forever.{' '} 
           
            <span className="text-brand-gradient">Jan’21 - Dec’26</span>
          </h1> */}


<h1 className="mt-4 animate-rise font-display text-[2.4rem] font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.6rem]">
  A Ride I’ll Cherish Forever.
  <span className="block text-brand-gradient">
    Jan’21 - Dec’26
  </span>
</h1>


          <p className="mt-4 max-w-xl animate-rise text-lg leading-relaxed text-muted [animation-delay:.16s]">
           Thank You, Hero MotoCorp. Thank You, Everyone. 
           Grateful for the Unforgettable Journey, Countless Memories.
          </p>

          <div className="mt-6 flex animate-rise flex-col gap-3 [animation-delay:.24s] sm:flex-row">
            <Link to="/#notes" className={btnPrimary}>Read the notes</Link>
            <Link to="/#gallery" className={btnSecondary}>Watch the memories</Link>
          </div>

          <ul className="mt-6 flex animate-rise flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-muted [animation-delay:.32s]">
            {perks.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgb(var(--brand))" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* Photo card */}
        <div className="relative mx-auto w-full max-w-xs sm:max-w-sm">
          <div className="rotate-2 rounded-3xl border border-line bg-surface p-3 shadow-2xl shadow-brand/20 sm:p-3.5">
            <div className="overflow-hidden rounded-2xl bg-raised">
              <img
                src={site.heroPhoto}
                alt={site.sender}
                onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = demoPhoto(0); }}
                // className="h-[clamp(260px,46vh,470px)] w-full object-cover object-[50%_18%]"
                // className="h-[clamp(300px,54vh,560px)] w-full object-cover object-[50%_18%]"
                // className="h-[clamp(300px,54vh,560px)] w-full object-cover oobject-[100%_22%] sm:object-[88%_20%] lg:object-[50%_18%]"
                className="h-[clamp(300px,54vh,560px)] w-full object-cover object-[100%_22%] sm:object-[88%_20%] lg:object-[50%_18%]"
              />
            </div>
            <div className="px-2 pb-1.5 pt-4">
              {/* <p className="font-serif leading-relaxed text-muted">
                Thank you for every lesson, every journey and every memory. I will carry
                all of them with me.
              </p> */}

              <p className="font-serif leading-relaxed text-muted">
               From day one to today, Thank you for the guidance, support, milestones and memories that I will carry with me forever. Watch along as we rewind the best moments we shared together, Every Frame Tells a Story.
              </p>
              <p className="mt-2 font-script text-3xl text-brand">{site.sender}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}