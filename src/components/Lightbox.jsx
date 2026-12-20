// import { useCallback, useEffect, useRef, useState } from 'react';

// const clamp = (s) => Math.min(5, Math.max(1, s));

// // Full-screen viewer: wheel / pinch / double-tap / buttons to zoom, drag to pan,
// // swipe or arrow keys to change photo, Esc to close.
// export default function Lightbox({ items, index, onClose, onChange }) {
//   const [z, setZ] = useState({ s: 1, x: 0, y: 0 });
//   const ptrs = useRef(new Map());
//   const g = useRef({ d: 0, x: 0, y: 0, sx: 0, moved: false, tap: 0 });
//   const item = items[index];
//   const isVideo = item.type === 'video';

//   const go = useCallback((d) => onChange((index + d + items.length) % items.length), [index, items.length, onChange]);
//   const zoom = (f) => setZ((p) => { const s = clamp(p.s * f); return s === 1 ? { s: 1, x: 0, y: 0 } : { ...p, s }; });

//   useEffect(() => setZ({ s: 1, x: 0, y: 0 }), [index]);
//   useEffect(() => {
//     const onKey = (e) => {
//       if (e.key === 'Escape') onClose();
//       else if (e.key === 'ArrowRight') go(1);
//       else if (e.key === 'ArrowLeft') go(-1);
//       else if (e.key === '+' || e.key === '=') zoom(1.3);
//       else if (e.key === '-') zoom(1 / 1.3);
//     };
//     const prev = document.body.style.overflow;
//     document.body.style.overflow = 'hidden';
//     window.addEventListener('keydown', onKey);
//     return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
//   }, [go, onClose]);

//   const dist = () => { const [a, b] = [...ptrs.current.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };

//   function down(e) {
//     e.currentTarget.setPointerCapture(e.pointerId);
//     ptrs.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
//     g.current.x = g.current.sx = e.clientX; g.current.y = e.clientY; g.current.moved = false;
//     if (ptrs.current.size === 2) g.current.d = dist();
//   }

//   function move(e) {
//     if (!ptrs.current.has(e.pointerId)) return;
//     ptrs.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
//     if (Math.abs(e.clientX - g.current.sx) > 6) g.current.moved = true;
//     if (ptrs.current.size === 2) {
//       const d = dist();
//       if (g.current.d) zoom(d / g.current.d);
//       g.current.d = d;
//     } else if (z.s > 1) {
//       const dx = e.clientX - g.current.x, dy = e.clientY - g.current.y;
//       const lim = (z.s - 1) * Math.min(window.innerWidth, window.innerHeight) * 0.6;
//       setZ((p) => ({ ...p, x: Math.max(-lim, Math.min(lim, p.x + dx)), y: Math.max(-lim, Math.min(lim, p.y + dy)) }));
//     }
//     g.current.x = e.clientX; g.current.y = e.clientY;
//   }
//   function up(e) {
//     const single = ptrs.current.size === 1;
//     ptrs.current.delete(e.pointerId);
//     if (!single) return;
//     const dx = e.clientX - g.current.sx;
//     if (z.s === 1 && Math.abs(dx) > 70) return go(dx < 0 ? 1 : -1);
//     if (!g.current.moved) {
//       const now = Date.now();
//       if (now - g.current.tap < 320) { setZ((p) => (p.s > 1 ? { s: 1, x: 0, y: 0 } : { s: 2.5, x: 0, y: 0 })); g.current.tap = 0; }
//       else g.current.tap = now;
//     }
//   }

//   const btn = 'grid h-11 w-11 place-items-center rounded-full bg-white/15 text-xl text-white backdrop-blur transition hover:bg-white/25';

//   return (
//     <div className="fixed inset-0 z-50 flex flex-col bg-black/95" role="dialog" aria-modal="true" aria-label="Photo viewer">
//       <div className="flex items-center justify-between gap-2 p-3 text-white">
//         <span className="px-2 text-sm font-semibold">{index + 1} / {items.length}</span>
//         <div className="flex gap-2">
//           {!isVideo && (
//             <>
//               <button type="button" className={btn} onClick={() => zoom(1 / 1.4)} aria-label="Zoom out">&minus;</button>
//               <button type="button" className={btn} onClick={() => zoom(1.4)} aria-label="Zoom in">+</button>
//             </>
//           )}
//           <button type="button" className={btn} onClick={onClose} aria-label="Close">&times;</button>
//         </div>
//       </div>

//       <div
//         className="relative min-h-0 flex-1 select-none overflow-hidden"
//         style={{ touchAction: 'none' }}
//         onWheel={(e) => !isVideo && zoom(e.deltaY < 0 ? 1.15 : 1 / 1.15)}
//         onPointerDown={isVideo ? undefined : down}
//         onPointerMove={isVideo ? undefined : move}
//         onPointerUp={isVideo ? undefined : up}
//         onPointerCancel={isVideo ? undefined : up}
//       >
//         {isVideo ? (
//           <video key={item.src} src={item.src} controls autoPlay playsInline className="h-full w-full object-contain" />
//         ) : (
//           <img
//             src={item.src}
//             alt={item.alt}
//             draggable="false"
//             className="h-full w-full object-contain"
//             style={{ transform: `translate(${z.x}px, ${z.y}px) scale(${z.s})`, cursor: z.s > 1 ? 'grab' : 'zoom-in' }}
//           />
//         )}
//         <button type="button" onClick={() => go(-1)} aria-label="Previous" className={`${btn} absolute left-3 top-1/2 -translate-y-1/2`}>&#8249;</button>
//         <button type="button" onClick={() => go(1)} aria-label="Next" className={`${btn} absolute right-3 top-1/2 -translate-y-1/2`}>&#8250;</button>
//       </div>
//       <p className="p-3 text-center text-xs text-white/60">
//         {isVideo ? 'Use the controls to play' : 'Pinch, scroll or double-tap to zoom · drag to move · swipe for next'}
//       </p>
//     </div>
//   );
// }




import { useCallback, useEffect, useRef, useState } from 'react';

const clamp = (s) => Math.min(5, Math.max(1, s));

// Full-screen viewer: wheel / pinch / double-tap / buttons to zoom, drag to pan,
// swipe or arrow keys to change photo, Esc to close.
export default function Lightbox({ items, index, onClose, onChange }) {
  const [z, setZ] = useState({ s: 1, x: 0, y: 0 });
  const ptrs = useRef(new Map());
  const g = useRef({ d: 0, x: 0, y: 0, sx: 0, moved: false, tap: 0 });
  const item = items[index];
  const isVideo = item.type === 'video';

  const go = useCallback((d) => onChange((index + d + items.length) % items.length), [index, items.length, onChange]);
  const zoom = (f) => setZ((p) => { const s = clamp(p.s * f); return s === 1 ? { s: 1, x: 0, y: 0 } : { ...p, s }; });

  useEffect(() => setZ({ s: 1, x: 0, y: 0 }), [index]);
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === '+' || e.key === '=') zoom(1.3);
      else if (e.key === '-') zoom(1 / 1.3);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [go, onClose]);

  const dist = () => { const [a, b] = [...ptrs.current.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };

  function down(e) {
    // FIX: let the ‹ › buttons receive their own clicks (pointer capture was stealing them)
    if (e.target.closest('button')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    ptrs.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    g.current.x = g.current.sx = e.clientX; g.current.y = e.clientY; g.current.moved = false;
    if (ptrs.current.size === 2) g.current.d = dist();
  }

  function move(e) {
    if (!ptrs.current.has(e.pointerId)) return;
    ptrs.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (Math.abs(e.clientX - g.current.sx) > 6) g.current.moved = true;
    if (ptrs.current.size === 2) {
      const d = dist();
      if (g.current.d) zoom(d / g.current.d);
      g.current.d = d;
    } else if (z.s > 1) {
      const dx = e.clientX - g.current.x, dy = e.clientY - g.current.y;
      const lim = (z.s - 1) * Math.min(window.innerWidth, window.innerHeight) * 0.6;
      setZ((p) => ({ ...p, x: Math.max(-lim, Math.min(lim, p.x + dx)), y: Math.max(-lim, Math.min(lim, p.y + dy)) }));
    }
    g.current.x = e.clientX; g.current.y = e.clientY;
  }

  function up(e) {
    const single = ptrs.current.size === 1;
    ptrs.current.delete(e.pointerId);
    if (!single) return;
    const dx = e.clientX - g.current.sx;
    if (z.s === 1 && Math.abs(dx) > 70) return go(dx < 0 ? 1 : -1);
    if (!g.current.moved) {
      const now = Date.now();
      if (now - g.current.tap < 320) { setZ((p) => (p.s > 1 ? { s: 1, x: 0, y: 0 } : { s: 2.5, x: 0, y: 0 })); g.current.tap = 0; }
      else g.current.tap = now;
    }
  }

  const btn = 'grid h-11 w-11 place-items-center rounded-full bg-white/15 text-xl text-white backdrop-blur transition hover:bg-white/25';

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black/95" role="dialog" aria-modal="true" aria-label="Photo viewer">
      <div className="flex items-center justify-between gap-2 p-3 text-white">
        <span className="px-2 text-sm font-semibold">{index + 1} / {items.length}</span>
        <div className="flex gap-2">
          {!isVideo && (
            <>
              <button type="button" className={btn} onClick={() => zoom(1 / 1.4)} aria-label="Zoom out">&minus;</button>
              <button type="button" className={btn} onClick={() => zoom(1.4)} aria-label="Zoom in">+</button>
            </>
          )}
          <button type="button" className={btn} onClick={onClose} aria-label="Close">&times;</button>
        </div>
      </div>

      <div
        className="relative min-h-0 flex-1 select-none overflow-hidden"
        style={{ touchAction: 'none' }}
        onWheel={(e) => !isVideo && zoom(e.deltaY < 0 ? 1.15 : 1 / 1.15)}
        onPointerDown={isVideo ? undefined : down}
        onPointerMove={isVideo ? undefined : move}
        onPointerUp={isVideo ? undefined : up}
        onPointerCancel={isVideo ? undefined : up}
      >
        {isVideo ? (
          <video key={item.src} src={item.src} controls autoPlay playsInline className="h-full w-full object-contain" />
        ) : (
          <img
            src={item.src}
            alt={item.alt}
            draggable="false"
            className="h-full w-full object-contain"
            style={{ transform: `translate(${z.x}px, ${z.y}px) scale(${z.s})`, cursor: z.s > 1 ? 'grab' : 'zoom-in' }}
          />
        )}
        <button type="button" onClick={() => go(-1)} aria-label="Previous" className={`${btn} absolute left-3 top-1/2 -translate-y-1/2`}>&#8249;</button>
        <button type="button" onClick={() => go(1)} aria-label="Next" className={`${btn} absolute right-3 top-1/2 -translate-y-1/2`}>&#8250;</button>
      </div>
      <p className="p-3 text-center text-xs text-white/60">
        {isVideo ? 'Use the controls to play' : 'Pinch, scroll or double-tap to zoom · drag to move · swipe for next'}
      </p>
    </div>
  );
}