import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Green squeegee wipe transition between routes.
 * Sweeps a solid #25D366 curtain and squeegee blade across the viewport.
 */
export default function SqueegeeTransition() {
  const location = useLocation();
  const isFirstRender = useRef(true);
  const [phase, setPhase] = useState('idle'); // 'idle' | 'wiping'

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    setPhase('wiping');
    const scrollTimer = setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 240);

    const endTimer = setTimeout(() => {
      setPhase('idle');
    }, 620);

    return () => {
      clearTimeout(scrollTimer);
      clearTimeout(endTimer);
    };
  }, [location.pathname]);

  if (phase === 'idle') return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[100] pointer-events-none overflow-hidden"
    >
      <div
        className="absolute inset-y-0 left-0 w-full bg-[#25D366] border-r-4 border-[#10233F] flex items-center justify-end"
        style={{
          animation: 'squeegeeSweep 600ms cubic-bezier(0.77, 0, 0.175, 1) forwards',
        }}
      >
        {/* Squeegee blade & handle edge */}
        <div className="h-full w-4 bg-[#10233F] relative flex items-center">
          <div className="w-12 h-24 -ml-4 bg-[#10233F] rounded-sm border border-[#25D366] flex items-center justify-center">
            <div className="w-2 h-14 bg-[#25D366] rounded-full" />
          </div>
        </div>
      </div>
      <style>{`
        @keyframes squeegeeSweep {
          0% { transform: translateX(-105%); }
          45% { transform: translateX(0%); }
          55% { transform: translateX(0%); }
          100% { transform: translateX(105%); }
        }
      `}</style>
    </div>
  );
}
