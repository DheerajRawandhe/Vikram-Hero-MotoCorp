// import { useEffect, useRef, useState } from 'react';
// import Lightbox from './Lightbox.jsx';
// import { gallery } from '../data/site.js';

// const SLIDE_MS = 4500;
// const n = gallery.length;

// function Slide({ item, active, muted, vidRef, onEnd }) {
//   if (item.type === 'video') {
//     return (
//       <video
//         ref={active ? vidRef : null}
//         src={item.src}
//         muted={muted}
//         autoPlay
//         playsInline
//         preload="auto"
//         onEnded={onEnd}
//         onError={onEnd}
//         className="h-full w-full bg-black object-contain"
//       />
//     );
//   }
//   return (
//     <>
//       <img src={item.src} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl" />
//       <img src={item.src} alt={item.alt} draggable="false" className={`relative h-full w-full object-contain ${active ? 'kb' : ''}`} />
//     </>
//   );
// }

// export default function Gallery() {
//   const [idx, setIdx] = useState(0);
//   const [prev, setPrev] = useState(null);
//   const [playing, setPlaying] = useState(true);
//   const [held, setHeld] = useState(false);
//   const [visible, setVisible] = useState(false);
//   const [lb, setLb] = useState(null);
//   const [muted, setMuted] = useState(true);
//   const root = useRef(null);
//   const vid = useRef(null);
//   const press = useRef({ t: 0, x: 0, swiped: false });

//   const item = gallery[idx];
//   const running = playing && !held && visible && lb === null;

//   const goTo = (i) => {
//     const ni = ((i % n) + n) % n;
//     if (ni === idx) return;
//     setPrev(idx);
//     setIdx(ni);
//   };
//   const next = () => goTo(idx + 1);
//   const back = () => goTo(idx - 1);

//   // Only run while the section is on screen
//   useEffect(() => {
//     const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
//     io.observe(root.current);
//     return () => io.disconnect();
//   }, []);

//   // Preload the next two photos so changes are smooth
//   useEffect(() => {
//     [1, 2].forEach((k) => {
//       const it = gallery[(idx + k) % n];
//       if (it.type === 'image') new Image().src = it.src;
//     });
//   }, [idx]);

//   // Pause / resume the closing video together with the slideshow
//   useEffect(() => {
//     const v = vid.current;
//     if (!v) return;
//     if (running) v.play().catch(() => {});
//     else v.pause();
//   }, [running, idx]);

//   function down(e) {
//     press.current = { t: Date.now(), x: e.clientX, swiped: false };
//     setHeld(true);
//   }
//   function up(e) {
//     setHeld(false);
//     const dx = e.clientX - press.current.x;
//     if (Math.abs(dx) > 60) {
//       press.current.swiped = true;
//       dx < 0 ? next() : back();
//     }
//   }
//   function click() {
//     const p = press.current;
//     if (p.swiped || Date.now() - p.t > 350) return; // a hold or swipe is not a click
//     setLb(idx);
//   }

//   const ctrl = 'grid h-11 w-11 place-items-center rounded-full border border-line bg-surface text-lg transition hover:border-brand/60 hover:text-brand';

//   return (
//     <section id="gallery" ref={root} className="scroll-mt-20 border-t border-line py-16 sm:py-24">
//       <div className="mx-auto max-w-5xl px-4 sm:px-6">
//         <div className="text-center">
//           <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand">Memories</p>
//           <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
//            Six years, <span className="text-brand-gradient">one story.</span>
//           </h2>
//           <p className="mx-auto mt-3 max-w-xl text-muted">Tap a photo to zoom. Press and hold to pause. Swipe to move on.</p>
//         </div>

//         <div
//           className="relative mt-8 aspect-[4/3] cursor-zoom-in select-none overflow-hidden rounded-3xl border border-line bg-black shadow-2xl shadow-brand/20 sm:aspect-video"
//           style={{ touchAction: 'pan-y' }}
//           onPointerDown={down}
//           onPointerUp={up}
//           onPointerLeave={() => setHeld(false)}
//           onPointerCancel={() => setHeld(false)}
//           onClick={click}
//         >
//           {prev !== null && (
//             <div key={`p${prev}`} className="fx-out absolute inset-0" onAnimationEnd={(e) => e.target === e.currentTarget && setPrev(null)}>
//               <Slide item={gallery[prev]} active={false} muted />
//             </div>
//           )}
//           <div key={`c${idx}`} className="fx-in absolute inset-0">
//             <Slide item={item} active muted={muted} vidRef={vid} onEnd={next} />
//           </div>

//           {item.type === 'image' && (
//             <div className="absolute inset-x-0 bottom-0 h-1 bg-white/15">
//               <div
//                 key={`b${idx}`}
//                 className="h-full origin-left bg-brand-gradient"
//                 style={{ animation: `slideprog ${SLIDE_MS}ms linear forwards`, animationPlayState: running ? 'running' : 'paused' }}
//                 onAnimationEnd={next}
//               />
//             </div>
//           )}
//           {held && <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white">Paused</span>}
//         </div>

//         <div className="mt-5 flex items-center gap-3">
//           <button type="button" className={ctrl} onClick={back} aria-label="Previous photo">&#8249;</button>
//           <button type="button" className={ctrl} onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}>
//             {playing ? <span aria-hidden="true">&#10074;&#10074;</span> : <span aria-hidden="true">&#9654;</span>}
//           </button>
//           <button type="button" className={ctrl} onClick={next} aria-label="Next photo">&#8250;</button>
//           <input
//             type="range"
//             min="0"
//             max={n - 1}
//             value={idx}
//             onChange={(e) => goTo(Number(e.target.value))}
//             aria-label="Jump to photo"
//             className="mx-1 h-1 min-w-0 flex-1 cursor-pointer accent-[rgb(var(--brand))]"
//           />
//           <span className="w-14 text-right text-sm font-semibold tabular-nums text-muted">{idx + 1}/{n}</span>
//           {item.type === 'video' && (
//             <button type="button" className={ctrl} onClick={() => setMuted((m) => !m)} aria-label={muted ? 'Unmute video' : 'Mute video'}>
//               <span aria-hidden="true">{muted ? '\u{1F507}' : '\u{1F50A}'}</span>
//             </button>
//           )}
//         </div>
//       </div>

//       {lb !== null && <Lightbox items={gallery} index={lb} onClose={() => setLb(null)} onChange={setLb} />}
//     </section>
//   );
// }







// import { useEffect, useRef, useState } from 'react';
// import Lightbox from './Lightbox.jsx';
// import { gallery } from '../data/site.js';

// const SLIDE_MS = 4500; // time each photo stays on screen (4500 = 4.5 seconds)
// const n = gallery.length;

// function Slide({ item, active, muted, vidRef, onEnd }) {
//   if (item.type === 'video') {
//     return (
//       <video
//         ref={active ? vidRef : null}
//         src={item.src}
//         muted={muted}
//         autoPlay
//         playsInline
//         preload="auto"
//         onEnded={onEnd}
//         onError={onEnd}
//         // Keep the closing video at normal 1x speed on every laptop
//         onLoadedMetadata={(e) => { e.currentTarget.defaultPlaybackRate = 1; e.currentTarget.playbackRate = 1; }}
//         onRateChange={(e) => { if (e.currentTarget.playbackRate !== 1) e.currentTarget.playbackRate = 1; }}
//         className="h-full w-full bg-black object-contain"
//       />
//     );
//   }
//   return (
//     <>
//       <img src={item.src} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl" />
//       <img src={item.src} alt={item.alt} draggable="false" className={`relative h-full w-full object-contain ${active ? 'kb' : ''}`} />
//     </>
//   );
// }

// export default function Gallery() {
//   const [idx, setIdx] = useState(0);
//   const [prev, setPrev] = useState(null);
//   const [playing, setPlaying] = useState(true);
//   const [held, setHeld] = useState(false);
//   const [visible, setVisible] = useState(false);
//   const [lb, setLb] = useState(null);
//   const [muted, setMuted] = useState(true);
//   const root = useRef(null);
//   const vid = useRef(null);
//   const press = useRef({ t: 0, x: 0, swiped: false });
//   const bar = useRef(null); // progress bar element
//   const elapsed = useRef(0); // ms the current photo has been shown

//   const item = gallery[idx];
//   const running = playing && !held && visible && lb === null;

//   const goTo = (i) => {
//     const ni = ((i % n) + n) % n;
//     if (ni === idx) return;
//     elapsed.current = 0;
//     if (bar.current) bar.current.style.transform = 'scaleX(0)';
//     setPrev(idx);
//     setIdx(ni);
//   };
//   const next = () => goTo(idx + 1);
//   const back = () => goTo(idx - 1);

//   // Only run while the section is on screen
//   useEffect(() => {
//     const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
//     io.observe(root.current);
//     return () => io.disconnect();
//   }, []);

//   // Preload the next two photos so changes are smooth
//   useEffect(() => {
//     [1, 2].forEach((k) => {
//       const it = gallery[(idx + k) % n];
//       if (it.type === 'image') new Image().src = it.src;
//     });
//   }, [idx]);

//   // Pause / resume the closing video together with the slideshow
//   useEffect(() => {
//     const v = vid.current;
//     if (!v) return;
//     if (running) v.play().catch(() => {});
//     else v.pause();
//   }, [running, idx]);

//   // Slide timer driven by the real clock (same speed on every laptop)
//   useEffect(() => {
//     if (!running || item.type !== 'image') return;
//     let raf;
//     let last = performance.now();
//     const tick = (now) => {
//       elapsed.current += Math.min(now - last, 100); // cap so a lag spike cannot skip a photo
//       last = now;
//       if (bar.current) bar.current.style.transform = `scaleX(${Math.min(1, elapsed.current / SLIDE_MS)})`;
//       if (elapsed.current >= SLIDE_MS) { next(); return; }
//       raf = requestAnimationFrame(tick);
//     };
//     raf = requestAnimationFrame(tick);
//     return () => cancelAnimationFrame(raf);
//   }, [running, idx]); // eslint-disable-line react-hooks/exhaustive-deps

//   function down(e) {
//     press.current = { t: Date.now(), x: e.clientX, swiped: false };
//     setHeld(true);
//   }
//   function up(e) {
//     setHeld(false);
//     const dx = e.clientX - press.current.x;
//     if (Math.abs(dx) > 60) {
//       press.current.swiped = true;
//       dx < 0 ? next() : back();
//     }
//   }
//   function click() {
//     const p = press.current;
//     if (p.swiped || Date.now() - p.t > 350) return; // a hold or swipe is not a click
//     setLb(idx);
//   }

//   const ctrl = 'grid h-11 w-11 place-items-center rounded-full border border-line bg-surface text-lg transition hover:border-brand/60 hover:text-brand';

//   return (
//     <section id="gallery" ref={root} className="scroll-mt-20 border-t border-line py-16 sm:py-24">
//       <div className="mx-auto max-w-5xl px-4 sm:px-6">
//         <div className="text-center">
//           <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand">Memories</p>
//           <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
//             Six years, <span className="text-brand-gradient">one story.</span>
//           </h2>
//           <p className="mx-auto mt-3 max-w-xl text-muted">Tap a photo to zoom. Press and hold to pause. Swipe to move on.</p>
//         </div>

//         <div
//           className="relative mt-8 aspect-[4/3] cursor-zoom-in select-none overflow-hidden rounded-3xl border border-line bg-black shadow-2xl shadow-brand/20 sm:aspect-video"
//           style={{ touchAction: 'pan-y' }}
//           onPointerDown={down}
//           onPointerUp={up}
//           onPointerLeave={() => setHeld(false)}
//           onPointerCancel={() => setHeld(false)}
//           onClick={click}
//         >
//           {prev !== null && (
//             <div key={`p${prev}`} className="fx-out absolute inset-0" onAnimationEnd={(e) => e.target === e.currentTarget && setPrev(null)}>
//               <Slide item={gallery[prev]} active={false} muted />
//             </div>
//           )}
//           <div key={`c${idx}`} className="fx-in absolute inset-0">
//             <Slide item={item} active muted={muted} vidRef={vid} onEnd={next} />
//           </div>

//           {item.type === 'image' && (
//             <div className="absolute inset-x-0 bottom-0 h-1 bg-white/15">
//               <div ref={bar} className="h-full origin-left bg-brand-gradient" style={{ transform: 'scaleX(0)' }} />
//             </div>
//           )}
//           {held && <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white">Paused</span>}
//         </div>

//         <div className="mt-5 flex items-center gap-3">
//           <button type="button" className={ctrl} onClick={back} aria-label="Previous photo">&#8249;</button>
//           <button type="button" className={ctrl} onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}>
//             {playing ? <span aria-hidden="true">&#10074;&#10074;</span> : <span aria-hidden="true">&#9654;</span>}
//           </button>
//           <button type="button" className={ctrl} onClick={next} aria-label="Next photo">&#8250;</button>
//           <input
//             type="range"
//             min="0"
//             max={n - 1}
//             value={idx}
//             onChange={(e) => goTo(Number(e.target.value))}
//             aria-label="Jump to photo"
//             className="mx-1 h-1 min-w-0 flex-1 cursor-pointer accent-[rgb(var(--brand))]"
//           />
//           <span className="w-14 text-right text-sm font-semibold tabular-nums text-muted">{idx + 1}/{n}</span>
//           {item.type === 'video' && (
//             <button type="button" className={ctrl} onClick={() => setMuted((m) => !m)} aria-label={muted ? 'Unmute video' : 'Mute video'}>
//               <span aria-hidden="true">{muted ? '\u{1F507}' : '\u{1F50A}'}</span>
//             </button>
//           )}
//         </div>
//       </div>

//       {lb !== null && <Lightbox items={gallery} index={lb} onClose={() => setLb(null)} onChange={setLb} />}
//     </section>
//   );
// }



// ==============================================================



import { useEffect, useRef, useState } from 'react';
import Lightbox from './Lightbox.jsx';
import { gallery, site } from '../data/site.js';

const SLIDE_MS = 4500; // time each photo stays on screen (4500 = 4.5 seconds)
const n = gallery.length;

function Slide({ item, active, muted, vidRef, onEnd }) {
  if (item.type === 'video') {
    return (
      <video
        ref={active ? vidRef : null}
        src={item.src}
        muted={muted}
        autoPlay
        playsInline
        preload="auto"
        onEnded={onEnd}
        onError={onEnd}
        // Keep the closing video at normal 1x speed on every laptop
        onLoadedMetadata={(e) => { e.currentTarget.defaultPlaybackRate = 1; e.currentTarget.playbackRate = 1; }}
        onRateChange={(e) => { if (e.currentTarget.playbackRate !== 1) e.currentTarget.playbackRate = 1; }}
        className="h-full w-full bg-black object-contain"
      />
    );
  }
  return (
    <>
      <img src={item.src} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl" />
      <img src={item.src} alt={item.alt} draggable="false" className={`relative h-full w-full object-contain ${active ? 'kb' : ''}`} />
    </>
  );
}

export default function Gallery() {
  const [idx, setIdx] = useState(0);
  const [prev, setPrev] = useState(null);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(false);
  const [lb, setLb] = useState(null);
  const [muted, setMuted] = useState(true); // closing video sound
  // const [music, setMusic] = useState(true); // background music on/off
    const [music, setMusic] = useState(false); // starts muted; plays only after the visitor taps the music icon
  const root = useRef(null);
  const vid = useRef(null);
  const audio = useRef(null);
  const press = useRef({ t: 0, x: 0, swiped: false });
  const bar = useRef(null); // progress bar element
  const elapsed = useRef(0); // ms the current photo has been shown

  const item = gallery[idx];
  const running = playing && !held && visible && lb === null;
  const musicList = (Array.isArray(site.music) ? site.music : [site.music]).filter(Boolean);

  const goTo = (i) => {
    const ni = ((i % n) + n) % n;
    if (ni === idx) return;
    elapsed.current = 0;
    if (bar.current) bar.current.style.transform = 'scaleX(0)';
    setPrev(idx);
    setIdx(ni);
  };
  const next = () => goTo(idx + 1);
  const back = () => goTo(idx - 1);

  // Only run while the section is on screen
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  // Preload the next two photos so changes are smooth
  useEffect(() => {
    [1, 2].forEach((k) => {
      const it = gallery[(idx + k) % n];
      if (it.type === 'image') new Image().src = it.src;
    });
  }, [idx]);

  // Pause / resume the closing video together with the slideshow
  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    if (running) v.play().catch(() => {});
    else v.pause();
  }, [running, idx]);

  // Slide timer driven by the real clock (same speed on every laptop)
  useEffect(() => {
    if (!running || item.type !== 'image') return;
    let raf;
    let last = performance.now();
    const tick = (now) => {
      elapsed.current += Math.min(now - last, 100); // cap so a lag spike cannot skip a photo
      last = now;
      if (bar.current) bar.current.style.transform = `scaleX(${Math.min(1, elapsed.current / SLIDE_MS)})`;
      if (elapsed.current >= SLIDE_MS) { next(); return; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running, idx]); // eslint-disable-line react-hooks/exhaustive-deps

  // Background music. Plays while the photos are on screen and pauses during the closing video
  // (which has its own sound). Browsers block sound until the visitor interacts with the page,
  // so if autoplay is blocked it starts on the first tap / click / key press.
  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    a.volume = 0.35;
    if (!(music && visible && item.type === 'image')) { a.pause(); return; }
    const start = () => a.play().then(stop).catch(() => {});
    function stop() {
      window.removeEventListener('pointerdown', start);
      window.removeEventListener('keydown', start);
    }
    a.play().catch(() => {
      window.addEventListener('pointerdown', start);
      window.addEventListener('keydown', start);
    });
    return stop;
  }, [music, visible, item.type]);

  function down(e) {
    press.current = { t: Date.now(), x: e.clientX, swiped: false };
    setHeld(true);
  }
  function up(e) {
    setHeld(false);
    const dx = e.clientX - press.current.x;
    if (Math.abs(dx) > 60) {
      press.current.swiped = true;
      dx < 0 ? next() : back();
    }
  }
  function click() {
    const p = press.current;
    if (p.swiped || Date.now() - p.t > 350) return; // a hold or swipe is not a click
    setLb(idx);
  }

  const ctrl = 'grid h-11 w-11 place-items-center rounded-full border border-line bg-surface text-lg transition hover:border-brand/60 hover:text-brand';

  return (
    <section id="gallery" ref={root} className="scroll-mt-20 border-t border-line py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand">Memories</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Six years, <span className="text-brand-gradient">one story.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">Tap a photo to zoom. Press and hold to pause. Swipe to move on.</p>
        </div>

        <div
          className="relative mt-8 aspect-[4/3] cursor-zoom-in select-none overflow-hidden rounded-3xl border border-line bg-black shadow-2xl shadow-brand/20 sm:aspect-video"
          style={{ touchAction: 'pan-y' }}
          onPointerDown={down}
          onPointerUp={up}
          onPointerLeave={() => setHeld(false)}
          onPointerCancel={() => setHeld(false)}
          onClick={click}
        >
          {prev !== null && (
            <div key={`p${prev}`} className="fx-out absolute inset-0" onAnimationEnd={(e) => e.target === e.currentTarget && setPrev(null)}>
              <Slide item={gallery[prev]} active={false} muted />
            </div>
          )}
          <div key={`c${idx}`} className="fx-in absolute inset-0">
            <Slide item={item} active muted={muted} vidRef={vid} onEnd={next} />
          </div>

          {item.type === 'image' && (
            <div className="absolute inset-x-0 bottom-0 h-1 bg-white/15">
              <div ref={bar} className="h-full origin-left bg-brand-gradient" style={{ transform: 'scaleX(0)' }} />
            </div>
          )}
          {held && <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white">Paused</span>}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3 sm:flex-nowrap">
          <button type="button" className={ctrl} onClick={back} aria-label="Previous photo">&#8249;</button>
          <button type="button" className={ctrl} onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}>
            {playing ? <span aria-hidden="true">&#10074;&#10074;</span> : <span aria-hidden="true">&#9654;</span>}
          </button>
          <button type="button" className={ctrl} onClick={next} aria-label="Next photo">&#8250;</button>
          <input
            type="range"
            min="0"
            max={n - 1}
            value={idx}
            onChange={(e) => goTo(Number(e.target.value))}
            aria-label="Jump to photo"
            className="mx-1 h-1 min-w-0 flex-1 cursor-pointer accent-[rgb(var(--brand))]"
          />
          <span className="w-14 text-right text-sm font-semibold tabular-nums text-muted">{idx + 1}/{n}</span>

          {/* Closing video sound: mute / unmute */}
          {item.type === 'video' && (
            <button type="button" className={ctrl} onClick={() => setMuted((m) => !m)} aria-label={muted ? 'Unmute video' : 'Mute video'}>
              <span aria-hidden="true">{muted ? '\u{1F507}' : '\u{1F50A}'}</span>
            </button>
          )}

          {/* Background music: on / off */}
          {/* {musicList.length > 0 && (
            <button
              type="button"
              className={`${ctrl} !w-auto gap-2 px-4 text-sm font-semibold`}
              onClick={() => setMusic((m) => !m)}
              aria-label={music ? 'Turn music off' : 'Turn music on'}
              title={music ? 'Music on (tap to mute)' : 'Music off (tap to play)'}
            >
              <span aria-hidden="true">{music ? '\u{1F50A}' : '\u{1F507}'}</span>
              <span className="hidden sm:inline">{music ? 'Music on' : 'Music off'}</span>
            </button>
          )} */}


          {/* Background music: tap the icon to play / mute */}
          {musicList.length > 0 && (
            <button
              type="button"
              className={ctrl}
              onClick={() => setMusic((m) => !m)}
              aria-label={music ? 'Mute music' : 'Play music'}
              title={music ? 'Music on (tap to mute)' : 'Music off (tap to play)'}
            >
              <span aria-hidden="true">{music ? '\u{1F50A}' : '\u{1F507}'}</span>
            </button>
          )}

        </div>
      </div>

      {musicList.length > 0 && (
        <audio ref={audio} loop preload="none">
          {musicList.map((src) => <source key={src} src={src} />)}
        </audio>
      )}

      {lb !== null && <Lightbox items={gallery} index={lb} onClose={() => setLb(null)} onChange={setLb} />}
    </section>
  );
}

