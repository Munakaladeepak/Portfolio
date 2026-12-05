import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function WelcomeIntro({ onComplete }) {
  const overlayRef = useRef(null);
  const centerCardRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete,
    });

    tl.fromTo(
      centerCardRef.current,
      { scale: 0.68, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.65,
        ease: 'back.out(1.5)',
      },
    )
      .fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          ease: 'power2.inOut',
        },
        '-=0.2',
      )
      .to(
        centerCardRef.current,
        {
          scale: 1.08,
          opacity: 0,
          duration: 0.55,
          ease: 'power2.in',
        },
        '+=0.35',
      )
      .to(
        overlayRef.current,
        {
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
        },
        '-=0.35',
      );

    return () => {
      tl.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#FAF6F0] px-6 pointer-events-none no-print"
      aria-hidden="true"
    >
      <div
        ref={centerCardRef}
        className="text-center space-y-4 max-w-lg"
      >
        <p className="font-mono text-xs tracking-[0.32em] text-[#9E1B24] uppercase font-medium">
          Welcome
        </p>
        <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#241417]">
          Munakala <span className="text-[#9E1B24]">Deepak</span>
        </h2>
        <div
          ref={lineRef}
          className="mx-auto h-[2px] w-36 origin-center bg-[#9E1B24]"
        />
        <p className="font-mono text-xs tracking-[0.18em] text-[#6E5A58] uppercase">
          AI Engineer · Python Backend Developer
        </p>
      </div>
    </div>
  );
}
