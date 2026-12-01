import { useEffect, useRef, useState } from 'react';
import { enqueueBoxDraw } from './CursorField';

const PAGE_LOAD_TIME = performance.now();
const PRELOADER_SETTLE_MS = 820;

const OUTER_CLASS_RE =
  /^(?:(?:sm|md|lg|xl|2xl):)?(?:-?m[trblxy]?-|inline-block|block|hidden|col-span-|row-span-|w-|max-w-|min-w-|h-|self-|justify-self-)/;

function splitClasses(className = '') {
  const outer = [];
  const inner = [];
  for (const token of className.split(/\s+/).filter(Boolean)) {
    if (OUTER_CLASS_RE.test(token)) {
      outer.push(token);
    } else {
      inner.push(token);
    }
  }
  return { outerClass: outer.join(' '), innerClass: inner.join(' ') };
}

export default function WireframeBox({
  children,
  delay = 0,
  label = 'LAYER',
  onScroll = false,
  plain = false,
  className = '',
}) {
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  const queuedRef = useRef(false);
  const [phase, setPhase] = useState('idle'); // 'idle' | 'drawing' | 'sweeping' | 'done'
  const [dims, setDims] = useState('');

  const { outerClass, innerClass } = splitClasses(className);

  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;

    let cancelQueue = null;
    let delayTimer = null;
    let sweepTimer = null;
    let observer = null;

    const triggerQueue = () => {
      if (queuedRef.current) return;
      queuedRef.current = true;

      const enqueueNow = () => {
        cancelQueue = enqueueBoxDraw(outer, {
          onStart: (rect) => {
            setDims(`${Math.round(rect.width)} × ${Math.round(rect.height)}`);
            setPhase('drawing');
            if (innerRef.current) {
              innerRef.current.style.opacity = '1';
              innerRef.current.style.transform = 'scale(0.02)';
            }
          },
          onProgress: (p) => {
            if (innerRef.current) {
              const s = Math.max(0.02, p);
              innerRef.current.style.transform = `scale(${s}, ${s})`;
            }
          },
          onComplete: () => {
            if (innerRef.current) {
              innerRef.current.style.transform = 'scale(1, 1)';
            }
            setPhase('sweeping');
            sweepTimer = setTimeout(() => {
              setPhase('done');
            }, 180);
          },
        });
      };

      if (delay > 0) {
        delayTimer = setTimeout(enqueueNow, delay * 1000);
      } else {
        enqueueNow();
      }
    };

    const waitMs = Math.max(
      0,
      PRELOADER_SETTLE_MS - (performance.now() - PAGE_LOAD_TIME)
    );

    const startTimer = setTimeout(() => {
      if (!onScroll) {
        triggerQueue();
      } else {
        observer = new IntersectionObserver(
          (entries) => {
            if (entries[0]?.isIntersecting) {
              observer.disconnect();
              triggerQueue();
            }
          },
          { threshold: 0.08 }
        );
        observer.observe(outer);
      }
    }, waitMs);

    return () => {
      clearTimeout(startTimer);
      observer?.disconnect();
      clearTimeout(delayTimer);
      clearTimeout(sweepTimer);
      cancelQueue?.();
    };
  }, [delay, onScroll]);

  return (
    <div ref={outerRef} className={`relative ${outerClass}`}>
      <div
        ref={innerRef}
        style={{
          transformOrigin: 'top left',
          opacity: phase === 'idle' ? 0 : 1,
          transform: phase === 'idle' ? 'scale(0.02)' : 'scale(1, 1)',
        }}
        className={`relative h-full w-full transition-colors duration-200 ${
          phase === 'drawing'
            ? 'border border-[#38BDF8] bg-[#38BDF8]/10'
            : phase === 'sweeping'
            ? 'border border-[#38BDF8]/60 bg-[#38BDF8]/5'
            : plain
            ? 'border border-transparent bg-transparent'
            : 'border border-neutral-800/90 bg-[#111111]/95'
        } ${innerClass}`}
      >
        {/* Figma selection label, dimension badge & corner handles while drawing */}
        {phase === 'drawing' && (
          <>
            <span className="font-mono-tech pointer-events-none absolute -top-4.5 left-0 z-30 bg-[#0284C7] px-1.5 py-0.5 text-[9px] font-semibold tracking-wider text-white">
              {label}
            </span>
            {dims && (
              <span className="font-mono-tech pointer-events-none absolute right-0 -bottom-4.5 z-30 bg-[#0284C7] px-1.5 py-0.5 text-[9px] font-medium text-white">
                {dims}
              </span>
            )}
            <span className="pointer-events-none absolute -top-1 -left-1 z-30 h-2 w-2 border border-[#38BDF8] bg-[#0A0A0A]" />
            <span className="pointer-events-none absolute -top-1 -right-1 z-30 h-2 w-2 border border-[#38BDF8] bg-[#0A0A0A]" />
            <span className="pointer-events-none absolute -bottom-1 -left-1 z-30 h-2 w-2 border border-[#38BDF8] bg-[#0A0A0A]" />
            <span className="pointer-events-none absolute -bottom-1 -right-1 z-30 h-2 w-2 border border-[#38BDF8] bg-[#0A0A0A]" />
          </>
        )}

        {/* Subtle crimson corner ticks on finished cards */}
        {phase === 'done' && !plain && (
          <>
            <span className="pointer-events-none absolute -top-px -left-px h-2 w-2 border-t border-l border-[#E61919]" />
            <span className="pointer-events-none absolute -top-px -right-px h-2 w-2 border-t border-r border-[#E61919]" />
            <span className="pointer-events-none absolute -bottom-px -left-px h-2 w-2 border-b border-l border-[#E61919]" />
            <span className="pointer-events-none absolute -bottom-px -right-px h-2 w-2 border-b border-r border-[#E61919]" />
          </>
        )}

        {/* Content stays hidden during drag, then sweeps in right as the cursor releases */}
        <div
          className={`h-full transition-opacity duration-200 ${
            phase === 'done'
              ? 'opacity-100'
              : phase === 'sweeping'
              ? 'opacity-80'
              : 'opacity-0'
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}